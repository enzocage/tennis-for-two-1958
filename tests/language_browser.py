"""Regression test for the packaged site. Run with Python, Playwright and Chrome."""
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Thread
from zipfile import ZipFile

from playwright.sync_api import expect, sync_playwright


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


@contextmanager
def packaged_site():
    with TemporaryDirectory() as folder:
        zip_path = Path(__file__).resolve().parents[1] / "tennis-for-two-ftp.zip"
        with ZipFile(zip_path) as package:
            package.extractall(folder)
        with ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, directory=folder)) as server:
            worker = Thread(target=server.serve_forever, daemon=True)
            worker.start()
            try:
                yield f"http://127.0.0.1:{server.server_port}/"
            finally:
                server.shutdown()
                worker.join()


def check(page, url):
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(url)
    globe = page.locator("#language")
    menu = page.locator("#languages")
    reader = page.frame_locator("#history iframe")

    def choose(code):
        globe.tap()
        expect(menu).to_be_visible()
        page.locator(f'#languageList [lang="{code}"]').tap()
        expect(menu).to_be_hidden()
        expect(globe.locator("span")).to_have_text(code.upper())
        expect(page.locator("html")).to_have_attribute("lang", "zh-Hans" if code == "zh" else code)

    # The pressed animation used to move the button out from under the pointer.
    for width, height in [(320, 568), (390, 844), (740, 360), (1280, 720)]:
        page.set_viewport_size({"width": width, "height": height})
        box = globe.bounding_box()
        page.mouse.click(box["x"] + box["width"] / 2, box["y"] + 1, delay=50)
        expect(menu).to_be_visible()
        page.keyboard.press("Escape")
        expect(menu).to_be_hidden()

    page.keyboard.press("l")
    expect(menu).to_be_visible()
    page.keyboard.press("l")
    expect(menu).to_be_hidden()
    page.set_viewport_size({"width": 390, "height": 844})
    for code in "zh es it ru ko ar hi tr id nl pt ja de en fr".split():
        choose(code)
    page.reload()
    expect(globe.locator("span")).to_have_text("FR")

    page.locator("[data-tab=history]").tap()
    expect(reader.locator("html")).to_have_attribute("lang", "fr")
    reader.locator(".edition").tap()
    expect(reader.locator("html")).to_have_attribute("lang", "de")
    reader.locator("#gesamtanalyse").tap()
    expect(reader.locator("#einleitung")).to_be_attached()
    expect(reader.locator("html")).to_have_attribute("lang", "de")
    reader.locator("h1").tap()
    page.keyboard.press("l")
    expect(menu).to_be_visible()
    page.locator('#languageList [lang="fr"]').tap()
    expect(reader.locator("html")).to_have_attribute("lang", "fr")

    # An older, slower download must never replace a more recent selection.
    pending = []
    page.route("**/book-ja.js*", lambda route: pending.append(route), times=1)
    choose("ja")
    expect(reader.locator(".edition")).to_have_attribute("aria-busy", "true")
    choose("zh")
    expect(reader.locator("html")).to_have_attribute("lang", "zh-Hans")
    with page.expect_response("**/book-ja.js*"):
        pending.pop().continue_()
    frame = page.locator("#history iframe").element_handle().content_frame()
    frame.wait_for_function("!!window.TennisBooks.ja", timeout=5000)
    expect(reader.locator("html")).to_have_attribute("lang", "zh-Hans")

    page.route("**/book-es.js*", lambda route: route.abort(), times=1)
    choose("es")
    expect(reader.locator(".edition")).to_have_text("↻ ES")
    reader.locator(".edition").tap()
    expect(reader.locator("html")).to_have_attribute("lang", "es")
    assert not errors, errors


if __name__ == "__main__":
    with packaged_site() as url, sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome", headless=True)
        try:
            check(browser.new_page(has_touch=True, is_mobile=True, reduced_motion="reduce"), url)
            print("Language controls and archive switching passed")
        finally:
            browser.close()
