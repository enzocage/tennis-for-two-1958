"""Rebuild the short audio excerpts and the file://-safe MP3 bank in sound.js.

Run with Python 3 and FFmpeg (including libmp3lame) from the project directory.
The source is the supplied local film, never downloaded or modified.
"""
import base64
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "Tennis for Two - The Original Video Game.mp4"
AUDIO = ROOT / "audio"
JS = ROOT / "sound.js"
SOURCE_URL = "https://www.youtube.com/watch?v=6PG2mdU_i8k"

# Milliseconds of the decoded AAC track, inclusive start, exclusive end.
# A contact and its immediately following relay can't be isolated by channel.
# Keep both in the same clip and gate the onset for an unaccepted press.
CLIPS = {
    "paddle1":   (9635, 9794),
    "paddle2":   (12555, 12774),
    "release1":  (9801, 9918),
    "release2":  (12810, 12941),
    "cross1":    (7012, 7252),
    "cross2":    (8725, 8917),
    "bounce1":   (7657, 7841),
    "bounce2":   (26621, 26796),
    "net":       (56508, 56721),
    "reset":     (23390, 23591),
    "switch":    (23178, 23288),
    "detent":    (14897, 14978),
    "room":      (55024, 55933),
}


def extract(name, start, end):
    dest = AUDIO / (name + ".mp3")
    duration = end - start
    fade = min(45, duration // 3)
    filters = [
        f"atrim=start={start}ms:end={end}ms", "asetpts=PTS-STARTPTS",
        "pan=mono|c0=0.5*c0+0.5*c1", "aformat=sample_rates=44100",
        "highpass=f=110" if name != "room" else "highpass=f=50",
        "afade=t=in:d=0.002",
        f"afade=t=out:st={duration - fade}ms:d={fade}ms",
    ]
    subprocess.run([
        "ffmpeg", "-v", "error", "-nostdin", "-y", "-i", str(SOURCE),
        "-map", "0:a:0", "-af", ",".join(filters), "-map_metadata", "-1",
        "-metadata", "artist=William Hunter",
        "-metadata", "album=Tennis for Two - The Original Video Game",
        "-metadata", f"title={name} ({start}-{end} ms)",
        "-metadata", "copyright=CC BY 3.0 https://creativecommons.org/licenses/by/3.0/",
        "-metadata", "comment=Excerpt, mono, filtered and faded. " + SOURCE_URL,
        "-codec:a", "libmp3lame", "-b:a", "160k", str(dest),
    ], check=True)
    # Keep the actual MP3 frames, but skip ID3 here. The downloadable files
    # retain all attribution metadata, as do the script header and audio notes.
    data = dest.read_bytes()
    if data.startswith(b"ID3"):
        size = 0
        for byte in data[6:10]:
            size = 128 * size + byte
        data = data[10 + size:]
    return [duration, base64.b64encode(data).decode("ascii")]


if __name__ == "__main__":
    AUDIO.mkdir(exist_ok=True)
    source = JS.read_text(encoding="utf-8")
    begin = "/* BEGIN AUDIO */"
    end = "/* END AUDIO */"
    left = source.index(begin) + len(begin)
    right = source.index(end, left)
    clips = {name: extract(name, *times) for name, times in CLIPS.items()}
    payload = ",\n".join(f"    {k}: {json.dumps(v)}" for k, v in clips.items())
    JS.write_text(source[:left] + "\n" + payload + "\n  " + source[right:],
                  encoding="utf-8", newline="\n")
