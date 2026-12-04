"""Writes the Pulli Labs logo files in brand/ (pure vector: the letters are outlines, so no font is needed to show them).

The name is set in Anek Tamil (SIL Open Font License), width 75, weight 800: the top bar's type. The script asks the Google Fonts
API for that instance, only the letters of the name, and keeps it in a temporary file (the font is not in the repository: the
logo files hold outlines only). Shaping is HarfBuzz's (kerning included), the outlines are fontTools'.
Run: pip install fonttools uharfbuzz && python3 tools/logo.py  (then npm run logo for the PNG files).
"""
import re
import tempfile
import urllib.request
from pathlib import Path

import uharfbuzz as hb
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parent.parent
BRAND = ROOT / "brand"
CSS = "https://fonts.googleapis.com/css2?family=Anek+Tamil:wdth,wght@75,800&text=PuliLabs%20"
INK, PAPER, TURMERIC = "#141412", "#f6f3ec", "#e09b00"
NAME = "Pulli Labs"

# The top bar: the mark is 28 px beside 24 px type with a 10 px gap. Everything below is in units of that type size (1 em).
MARK, GAP = 28 / 24, 10 / 24


def fetch_font():
    """The font file: an old browser's name makes the API answer with a TrueType file."""
    ask = lambda url: urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/4.0"}), timeout=30).read()
    found = re.search(r"url\((https://[^)]+)\)", ask(CSS).decode())
    if not found:
        raise SystemExit("Google Fonts did not answer with a font address.")
    path = Path(tempfile.gettempdir()) / "pulli-labs-logo-font.ttf"
    path.write_bytes(ask(found.group(1)))
    return path


FONT = fetch_font()


def mark(x, y, size, square, dot, round_corners=True):
    """The mark: a square (corners 14/64) with the turmeric dot (radius 13/64) in its centre."""
    r = 14 / 64 * size if round_corners else 0
    return (f'<rect x="{x:.2f}" y="{y:.2f}" width="{size:.2f}" height="{size:.2f}" rx="{r:.2f}" fill="{square}"/>'
            f'<circle cx="{x + size / 2:.2f}" cy="{y + size / 2:.2f}" r="{13 / 64 * size:.2f}" fill="{dot}"/>')


def name_path(em):
    """The name as one SVG path, em units high, baseline at y = 0; returns (path, width, cap height)."""
    font = TTFont(FONT)
    upm = font["head"].unitsPerEm
    blob = hb.Blob.from_file_path(str(FONT))
    hbfont = hb.Font(hb.Face(blob))
    buf = hb.Buffer()
    buf.add_str(NAME)
    buf.guess_segment_properties()
    hb.shape(hbfont, buf, {"kern": True, "liga": True})
    glyphs = font.getGlyphSet()
    order = font.getGlyphOrder()
    scale = em / upm
    pen = SVGPathPen(glyphs, ntos=lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
    x = 0
    for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
        name = order[info.codepoint]
        # Font units have y up; SVG has y down: flip, and move to the pen position.
        glyphs[name].draw(TransformPen(pen, (scale, 0, 0, -scale, (x + pos.x_offset) * scale, -pos.y_offset * scale)))
        x += pos.x_advance
    cap = font["OS/2"].sCapHeight * scale
    return pen.getCommands(), x * scale, cap


def svg(w, h, body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.2f} {h:.2f}" width="{w:.0f}" height="{h:.0f}" role="img">'
            f'<title>{title}</title>{body}</svg>\n')


def lockup(text_colour, square, dot):
    """Mark and name in one line, as in the top bar; the name's capitals are centred on the mark."""
    em = 100
    path, width, cap = name_path(em)
    m, gap = MARK * em, GAP * em
    pad = 0.1 * em
    h = m + 2 * pad
    base = pad + m / 2 + cap / 2
    body = mark(pad, pad, m, square, dot) + f'<path transform="translate({pad + m + gap:.2f} {base:.2f})" d="{path}" fill="{text_colour}"/>'
    return svg(pad + m + gap + width + pad, h, body, "Pulli Labs")


def main():
    BRAND.mkdir(exist_ok=True)
    files = {
        # The mark alone: the favicon's drawing (public/favicon.svg is the same).
        "pulli-labs-mark.svg": svg(64, 64, mark(0, 0, 64, INK, TURMERIC), "Pulli Labs"),
        # The mark on a dark background: a paper square, so it does not vanish into the dark.
        "pulli-labs-mark-on-dark.svg": svg(64, 64, mark(0, 0, 64, PAPER, TURMERIC), "Pulli Labs"),
        # A profile picture (WhatsApp, Google, social): the square fills the picture; the app crops it to a circle.
        "pulli-labs-avatar.svg": svg(64, 64, mark(0, 0, 64, INK, TURMERIC, round_corners=False), "Pulli Labs"),
        "pulli-labs-logo.svg": lockup(INK, INK, TURMERIC),
        "pulli-labs-logo-on-dark.svg": lockup(PAPER, PAPER, TURMERIC),
    }
    for name, text in files.items():
        (BRAND / name).write_text(text)
        print("wrote brand/" + name)


main()
