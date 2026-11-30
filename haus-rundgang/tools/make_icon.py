#!/usr/bin/env python3
"""Draws the app icon (floor plan + orange 'you are here' dot) into the Xcode asset catalog.
    python3 tools/make_icon.py"""
import json, os
from PIL import Image, ImageDraw, ImageFilter
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "HausRundgang", "Assets.xcassets", "AppIcon.appiconset")
os.makedirs(OUT, exist_ok=True)
S = 4096; k = S / 1024
IV, INK, OR = (246, 240, 230, 255), (28, 20, 16, 255), (220, 101, 48, 255)
im = Image.new("RGBA", (S, S), (0, 0, 0, 0))
# shadow + squircle body on the macOS icon grid (824 px body in a 1024 canvas)
m, r = 100 * k, 185 * k
sh = Image.new("RGBA", (S, S), (0, 0, 0, 0)); ImageDraw.Draw(sh).rounded_rectangle([m, m + 18 * k, S - m, S - m + 18 * k], r, fill=(0, 0, 0, 90))
im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(22 * k)))
d = ImageDraw.Draw(im); d.rounded_rectangle([m, m, S - m, S - m], r, fill=IV)
# floor plan: x 0..15, y 0..16.4 (north up), scaled into the body
x0, y0, sc = 262 * k, 230 * k, 34 * k
def P(x, y): return (x0 + x * sc, y0 + (16.4 - y) * sc)
def wall(a, b, c, e, w=0.42):
    A, B = P(a, b), P(c, e); h = w * sc / 2
    d.rectangle([min(A[0], B[0]) - h, min(A[1], B[1]) - h, max(A[0], B[0]) + h, max(A[1], B[1]) + h], fill=INK)
for seg in [(0, 0, 5.4, 0), (14.3, 0, 15, 0), (15, 0, 15, 16.4), (0, 0, 0, 16.4), (0, 16.4, 6.4, 16.4), (8.8, 16.4, 15, 16.4),
            (5, 0, 5, 3.3), (5, 4.6, 5, 8), (0, 5, 5, 5), (0, 8, 6.4, 8), (6.4, 8, 6.4, 16.4), (8.8, 8, 8.8, 11.2), (8.8, 12.6, 8.8, 16.4),
            (8.8, 8, 15, 8), (8.8, 12.6, 15, 12.6), (10.8, 8, 10.8, 12.6), (0, 9.6, 6.4, 9.6)]:
    wall(*seg)
# glazing along the back
d.rectangle([P(5.6, 0)[0], P(5.6, 0)[1] - 0.12 * sc, P(14.2, 0)[0], P(14.2, 0)[1] + 0.12 * sc], fill=(150, 200, 214, 255))
# view cone + dot in the great room
cx, cy = P(9.6, 4.2); R = 5.2 * sc
cone = Image.new("RGBA", (S, S), (0, 0, 0, 0)); cd = ImageDraw.Draw(cone)
cd.pieslice([cx - R, cy - R, cx + R, cy + R], 205, 285, fill=(220, 101, 48, 120))
im.alpha_composite(cone.filter(ImageFilter.GaussianBlur(6 * k)))
d = ImageDraw.Draw(im)
d.ellipse([cx - 1.45 * sc, cy - 1.45 * sc, cx + 1.45 * sc, cy + 1.45 * sc], fill=(220, 101, 48, 70))
d.ellipse([cx - 0.95 * sc, cy - 0.95 * sc, cx + 0.95 * sc, cy + 0.95 * sc], fill=OR, outline=INK, width=int(0.32 * sc))
icon = im.resize((1024, 1024), Image.LANCZOS)
images = []
for size in (16, 32, 128, 256, 512):
    for scale in (1, 2):
        px = size * scale; name = f"icon_{size}x{size}{'@2x' if scale == 2 else ''}.png"
        icon.resize((px, px), Image.LANCZOS).save(os.path.join(OUT, name))
        images.append({"idiom": "mac", "size": f"{size}x{size}", "scale": f"{scale}x", "filename": name})
json.dump({"images": images, "info": {"version": 1, "author": "xcode"}}, open(os.path.join(OUT, "Contents.json"), "w"), indent=2)
json.dump({"info": {"version": 1, "author": "xcode"}}, open(os.path.join(os.path.dirname(OUT), "Contents.json"), "w"), indent=2)
print("icons written to", OUT)
