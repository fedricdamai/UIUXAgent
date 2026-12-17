"""Lift the ADI logo off the original post's blue background into a transparent PNG."""
import sys
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
im = Image.open(src).convert("RGB").crop((148, 148, 352, 224))
w, h = im.size
# Background: average of the crop's corners.
corners = [im.getpixel(p) for p in [(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)]]
bg = [sum(c[i] for c in corners) / 4 for i in range(3)]
res = Image.new("RGBA", im.size)
for y in range(h):
    for x in range(w):
        p = im.getpixel((x, y))
        # Alpha = how far the pixel can be pushed from bg toward a valid colour.
        a = 0.0
        for i in range(3):
            if p[i] > bg[i]:
                a = max(a, (p[i] - bg[i]) / (255 - bg[i]))
            elif p[i] < bg[i]:
                a = max(a, (bg[i] - p[i]) / bg[i])
        a = min(1.0, a * 1.05)
        if a < 0.14:
            res.putpixel((x, y), (0, 0, 0, 0))
            continue
        c = tuple(int(max(0, min(255, (p[i] - (1 - a) * bg[i]) / a))) for i in range(3))
        res.putpixel((x, y), c + (int(a * 255),))
res = res.resize((w * 2, h * 2), Image.LANCZOS) if False else res
res.save(out)
print("bg", bg, "size", res.size)
