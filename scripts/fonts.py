"""Subset the reference fonts to Latin plus Polish and write WOFF2.

Input:  design-reference/assets/fonts/*.ttf (Inter and Inter Tight, SIL OFL)
Output: src/assets/fonts/*.woff2

Run with: npm run fonts   (needs: pip install fonttools brotli)
Check every weight with the sentence "Zażółć gęślą jaźń" on /styleguide/.
"""
from pathlib import Path
from fontTools import subset

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "design-reference" / "assets" / "fonts"
OUT = ROOT / "src" / "assets" / "fonts"

# Basic Latin, Latin-1, the Polish letters, typographic quotes and spaces, euro and pound signs.
UNICODES = (
    "U+0020-007E,U+00A0-00FF,"
    "U+0104-0107,U+0118-0119,U+0141-0144,U+015A-015B,U+0179-017C,"
    "U+2009,U+200B,U+2010-2011,U+2013,U+2018-201A,U+201C-201E,U+2022,U+2026,U+202F,U+2032-2033,"
    "U+20AC,U+2122,U+2212"
)
FEATURES = ["kern", "liga", "calt", "ccmp", "locl", "mark", "mkmk", "tnum", "case"]


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for ttf in sorted(SRC.glob("*.ttf")):
        opts = subset.Options()
        opts.flavor = "woff2"
        opts.layout_features = FEATURES
        opts.hinting = False
        opts.name_IDs = ["*"]
        opts.name_languages = ["*"]
        opts.notdef_outline = True
        font = subset.load_font(str(ttf), opts)
        sub = subset.Subsetter(opts)
        sub.populate(unicodes=subset.parse_unicodes(UNICODES))
        sub.subset(font)
        dest = OUT / (ttf.stem + ".woff2")
        subset.save_font(font, str(dest), opts)
        print(f"{dest.relative_to(ROOT)}  {ttf.stat().st_size // 1024} KB -> {dest.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
