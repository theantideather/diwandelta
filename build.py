"""Build the Diwan Delta site.

  python3 build.py

Reads src/ and writes the finished pages into site/:
  site/index.html   English
  site/ar.html      Arabic (made from the English page by src/make_ar.py)
  site/delta.css, delta.js, boot.js, vendor/   copied as they are
  site/drawing-en.svg, drawing-ar.svg          the technical drawing (src/drawing.py)

site/media/ holds the images, films, fonts and datasheets. The build never touches it:
drop a new file in there and point the page at it.
"""
from pathlib import Path
import shutil
import subprocess
import sys

ROOT = Path(__file__).resolve().parent
SRC, SITE = ROOT / "src", ROOT / "site"

subprocess.run([sys.executable, str(SRC / "drawing.py")], check=True)
subprocess.run([sys.executable, str(SRC / "make_ar.py")], check=True)

(SITE / "vendor").mkdir(parents=True, exist_ok=True)
for f in ("delta.css", "delta.js", "boot.js", "drawing-en.svg", "drawing-ar.svg"):
    shutil.copy2(SRC / f, SITE / f)
for f in (SRC / "vendor").iterdir():
    shutil.copy2(f, SITE / "vendor" / f.name)

MARK = ('<svg viewBox="2 0 52 52" fill="none" stroke="currentColor" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
        '<path d="M10 46V24c0-10 8-16 18-16s18 6 18 16v22"/><path d="M19 46V27c0-5 4-9 9-9s9 4 9 9v19"/><path d="M6 46h44"/></svg>')
for src, out, lang in (("index.src.html", "index.html", "en"), ("ar.src.html", "ar.html", "ar")):
    page = (SRC / src).read_text()
    drawing = (SRC / f"drawing-{lang}.svg").read_text()
    (SITE / out).write_text(page.replace("<!--DRAWING-->", drawing).replace("<!--MARK-->", MARK))

print("built", SITE / "index.html", "and", SITE / "ar.html")
