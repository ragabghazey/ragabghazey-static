"""Rebuild public/css/icons.css and the two subset fonts from the icons the site uses.

Usage:
    npm pack @fortawesome/fontawesome-free@6.5.1 && tar xzf fortawesome-fontawesome-free-6.5.1.tgz
    pip install fonttools brotli pyyaml
    python scripts/build_icon_font.py path/to/package

It scans app/, components/, lib/ and public/js/ for fa-* class names, so an icon
added anywhere in the code is picked up on the next run.
"""
import re
import sys
from pathlib import Path

import yaml
from fontTools import subset

ROOT = Path(__file__).resolve().parent.parent
FA = Path(sys.argv[1])
MODIFIERS = {"fa-spin", "fa-solid", "fa-brands", "fa-regular"}

used = set()
for folder in ("app", "components", "lib", "public/js"):
    for f in (ROOT / folder).rglob("*"):
        if f.suffix in {".ts", ".tsx", ".js"}:
            used |= set(re.findall(r"fa-[a-z0-9-]+", f.read_text(encoding="utf-8")))
used -= MODIFIERS

meta = yaml.safe_load((FA / "metadata/icons.yml").read_text(encoding="utf-8"))
# Font Awesome 5 names (fa-cogs, fa-university, ...) still used in the markup
for info in list(meta.values()):
    for alias in (info.get("aliases") or {}).get("names") or []:
        meta.setdefault(alias, info)
solid, brands, missing = {}, {}, []
for cls in sorted(used):
    info = meta.get(cls[3:])
    if not info:
        missing.append(cls)
        continue
    code = info["unicode"]
    (brands if "brands" in info["styles"] else solid)[cls] = code
if missing:
    sys.exit(f"Not in Font Awesome 6 Free: {missing}")

def build(src, dest, codes):
    opts = subset.Options()
    opts.flavor = "woff2"
    opts.layout_features = []
    font = subset.load_font(str(src), opts)
    sub = subset.Subsetter(opts)
    sub.populate(unicodes=[int(c, 16) for c in codes])
    sub.subset(font)
    subset.save_font(font, str(dest), opts)

fonts = ROOT / "public/fonts"
build(FA / "webfonts/fa-solid-900.ttf", fonts / "fa-solid-900-subset.woff2", solid.values())
build(FA / "webfonts/fa-brands-400.ttf", fonts / "fa-brands-400-subset.woff2", brands.values())

css_path = ROOT / "public/css/icons.css"
css = css_path.read_text(encoding="utf-8")
head = css[: re.search(r"^\.fa-[a-z0-9-]+:before", css, re.M).start()]
rules = "".join(f'.{c}:before {{ content: "\\{v}"; }}\n' for c, v in sorted({**solid, **brands}.items()))
head = re.sub(r"for the\s+\d+ glyphs", f"for the {len(solid) + len(brands)} glyphs", head)
css_path.write_text(head + rules, encoding="utf-8")
print(f"{len(solid)} solid + {len(brands)} brand icons")
