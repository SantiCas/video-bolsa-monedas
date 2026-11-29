"""Chroma-key magenta backgrounds out of generated prop images -> trimmed transparent PNGs."""
import os
import sys
from PIL import Image, ImageFilter

B = "/Users/santiagocastro/.gemini/antigravity/brain/"
SRC = {
    "house": B + "e5f2d7ed-5178-45ae-b6ed-ac48599f486d/house_1795435986767.jpg",
    "moneybag": B + "8a9355fd-3447-4a7a-bc6a-c93eeae7396e/moneybag_1795435987600.jpg",
    "keys": B + "ebfeb4b6-8957-4aa0-9be4-302112e29ab2/keys_1795435986788.jpg",
    "stamp": B + "b5e49cc5-9e50-44f9-915e-fdde63956f2e/stamp_1795436001565.jpg",
    "shield": B + "3f379626-c867-41a3-a650-ce62769c129f/shield_1795436004058.jpg",
    "magnifier": B + "8a9de748-234c-490b-998b-8e39e7a4d417/magnifier_1795436005084.jpg",
    "camera": B + "6f52cbb1-db0e-4133-981f-7e32afc47c32/camera_1795436020243.jpg",
    "megaphone": B + "48775e06-b21d-4f95-9f5e-ac6dc7909300/megaphone_1795436021051.jpg",
    "phone": B + "72bc87c5-736a-410d-af0a-d0090a3dc94e/phone_1795436019752.jpg",
}
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "props")
os.makedirs(OUT, exist_ok=True)


def key(path: str, out: str):
    im = Image.open(path).convert("RGB")
    w, h = im.size
    px = im.load()
    alpha = Image.new("L", (w, h), 0)
    ap = alpha.load()
    res = Image.new("RGBA", (w, h))
    rp = res.load()
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            # magenta-ness: high r & b, low g
            m = min(r, b) - g
            if m > 90:
                a = 0
            elif m > 40:
                a = int(255 * (90 - m) / 50)
            else:
                a = 255
            if a < 255 and a > 0:
                # despill: pull r/b down toward g
                lim = max(g, int((r + b) / 2 * 0.0 + g))
                r = min(r, lim + 40)
                b = min(b, lim + 40)
            elif a == 255 and m > 10:
                r = min(r, g + 30)
                b = min(b, g + 30)
            rp[x, y] = (r, g, b, a)
            ap[x, y] = a
    # slight erode of alpha to kill fringe
    a = res.split()[3].filter(ImageFilter.MinFilter(3))
    res.putalpha(a)
    bb = a.point(lambda v: 255 if v > 30 else 0).getbbox()
    res = res.crop(bb)
    res.thumbnail((900, 900), Image.LANCZOS)
    res.save(out)
    print(os.path.basename(out), res.size)


for k, p in SRC.items():
    if len(sys.argv) > 1 and k not in sys.argv[1:]:
        continue
    key(p, os.path.join(OUT, k + ".png"))
