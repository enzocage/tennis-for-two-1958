"""Build the FTP folder and flat ZIP with the attributed game sound bank."""
from hashlib import sha256
from pathlib import Path
import re
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / 'dist'
ZIP = ROOT / 'tennis-for-two-ftp.zip'
APP = """
index.html style.css finish.css console.css languages.js lab-text.js reader.js app.js physics.js ai.js instrument.js
display.js controls.js icon.svg bench.svg texture.svg sound.js
circuit.js circuit.css archive.html archive.js archive.css analyse.html analyse.css
scoring.js referee.js referee-panel.js referee-audio.js referee.css umpire.svg
QUELLEN.md TON.md
""".split()


def build():
    files = sorted(APP + [f"book-{code}.js" for code in "de en zh es fr pt it ru ja ko ar hi tr id nl".split()])
    if DIST.resolve() != DIST or ZIP.resolve() != ZIP:
        raise ValueError("Check output paths for links")
    extra = {p.relative_to(DIST).as_posix() for p in DIST.rglob('*') if p.is_file()} - set(files)
    if extra:
        raise ValueError(f"Unlisted files in dist. Review before uploading: {sorted(extra)}")
    for name in files:
        src, dst = ROOT / name, DIST / name
        if not src.is_file() or src.resolve() != src or dst.resolve() != dst:
            raise ValueError(f"Missing file or unexpected link: {name}")
        data = src.read_text(encoding="utf-8")
        # Allow only the 13 credited Hunter sound clips. Leave the generic
        # media guard in place everywhere else, including the rest of sound.js.
        if name == 'sound.js':
            before, _, bank = data.partition('/* BEGIN AUDIO */')
            bank, end, after = bank.partition('/* END AUDIO */')
            if not end or sha256(bank.encode()).hexdigest() != '113e62ee81e6620d5f6258015b73fdbbce142a8f5ffd0fdb032827d87bdadae6':
                raise ValueError('Missing or changed audio bank. Check clips against TON.md.')
            data = before + after
        if re.search(r'data:(?:audio|video|image)/|;base64,|[A-Za-z0-9+/]{1024,}', data, re.I):
            raise ValueError(f"Embedded media or binary payload: {name}")
        if name == 'archive.js':
            # Only the on-demand button handler may set a remote iframe URL.
            data = data.replace('frame.src = "https://www.youtube-nocookie.com/embed/"', '', 1)
        if re.search(r'(?:src\s*=\s*["\x27]|url\(["\x27]?)(?:https?:)?//', data, re.I):
            raise ValueError(f"Check automatic external resource in {name}")
        if re.search(r'(?:audio/|archive/)[^\s"\x27]+\.(?:mp3|jpg|png|mp4)\b', data, re.I):
            raise ValueError(f"Local reference to historical media: {name}")
    for name in files:
        dst = DIST / name
        dst.parent.mkdir(parents=True, exist_ok=True)
        dst.write_bytes((ROOT / name).read_bytes())
    with ZipFile(ZIP, 'w') as package:
        for name in files:
            entry = ZipInfo(name)
            entry.create_system = 3
            entry.external_attr = 0o100644 << 16
            package.writestr(entry, (DIST / name).read_bytes(), compress_type=ZIP_DEFLATED)
    with ZipFile(ZIP) as package:
        if package.namelist() != files or any(package.read(f) != (ROOT / f).read_bytes() for f in files):
            raise ValueError("ZIP verification failed")
    print(f"Verified {len(files)} files in {DIST} and {ZIP.name} ({ZIP.stat().st_size} bytes)")


if __name__ == '__main__':
    build()
