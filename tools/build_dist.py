"""Create the static FTP folder and a reproducible, flat-root ZIP without source media."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / 'dist'
ZIP = ROOT / 'tennis-for-two-ftp.zip'
APP = """
index.html style.css finish.css app.js physics.js ai.js instrument.js
display.js controls.js icon.svg bench.svg texture.svg sound.js
circuit.js circuit.css archive.html archive.js archive.css analyse.html analyse.css
""".split()
MEDIA = """
archive/dumont.jpg archive/hunter-08.jpg archive/hunter-16.jpg archive/hunter-50.jpg
archive/hunter-messreihe.jpg archive/mega-28.jpg archive/mega-42.jpg
archive/schaltplan.png archive/t42-128.jpg archive/t42-85.jpg archive/t42_05.jpg
audio/README.md audio/bounce1.mp3 audio/bounce2.mp3 audio/cross1.mp3 audio/cross2.mp3
audio/detent.mp3 audio/net.mp3 audio/paddle1.mp3 audio/paddle2.mp3
audio/release1.mp3 audio/release2.mp3 audio/reset.mp3 audio/room.mp3 audio/switch.mp3
""".split()


def build():
    files = sorted(APP + MEDIA)
    if DIST.resolve() != DIST or ZIP.resolve() != ZIP:
        raise ValueError("Check output paths for links")
    extra = {p.relative_to(DIST).as_posix() for p in DIST.rglob('*') if p.is_file()} - set(files)
    if extra:
        raise ValueError(f"Unlisted files in dist. Review before uploading: {sorted(extra)}")
    for name in files:
        src, dst = ROOT / name, DIST / name
        if not src.is_file() or src.resolve() != src or dst.resolve() != dst:
            raise ValueError(f"Missing file or unexpected link: {name}")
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
