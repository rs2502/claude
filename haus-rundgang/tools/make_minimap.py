#!/usr/bin/env python3
"""Draws the viewer minimap (minimap.png) from plan.json + nav.json.

    python3 make_minimap.py plan.json nav.json minimap.png

plan.json is the traced plan from the starter kit (make_plan.py), nav.json the viewer's
navigation file. The image covers nav.json -> minimap.world and is drawn at 2x the
minimap size so it stays sharp on Retina screens. Needs Pillow."""
import json, sys
from PIL import Image, ImageDraw, ImageFont

plan_p, nav_p, out_p = sys.argv[1:4]
plan = json.load(open(plan_p)); nav = json.load(open(nav_p))
x0, y0, x1, y1 = nav["minimap"]["world"]
SS = 4                                                     # supersample, scaled down at the end
W, H = nav["minimap"]["w"] * 2, nav["minimap"]["h"] * 2
sx, sy = W * SS / (x1 - x0), H * SS / (y1 - y0)
def P(x, y): return ((x - x0) * sx, (y1 - y) * sy)

BG, INK, MID, LIGHT, FAINT, WATER = (246, 240, 230), (28, 20, 16), (120, 110, 98), (186, 176, 160), (228, 219, 204), (186, 222, 224)
im = Image.new("RGB", (W * SS, H * SS), BG); d = ImageDraw.Draw(im)
def rect(r, **kw):
    a, b = P(r[0], r[3]), P(r[2], r[1]); d.rectangle([a, b], **kw)

site = plan["site"]
rect(site["lawn"], fill=(222, 226, 204))
rect(site["patio"], fill=FAINT, outline=LIGHT, width=2 * SS)
rect([site["pool"][0] - 0.3, site["pool"][1] - 0.3, site["pool"][2] + 0.3, site["pool"][3] + 0.3], fill=FAINT)
rect(site["pool"], fill=WATER, outline=MID, width=2 * SS)
for r in plan["rooms"]:                                     # floor tint inside the house
    if r["conditioned"]:
        xs = [p[0] for p in r["polygon"]]; ys = [p[1] for p in r["polygon"]]
        rect([min(xs), min(ys), max(xs), max(ys)], fill=(252, 248, 241))
for f in plan["fixtures"]:                                  # furniture, faint
    if f["type"] == "rect" and f.get("detail") != "rug": rect(f["rect"], outline=LIGHT, width=SS)

wallmap = {w["id"]: w for w in plan["walls"]}
def wall_rect(w):
    (a, b), (c, e) = w["start"], w["end"]; t = w["thickness"] / 2
    if abs(b - e) < 1e-9: return [min(a, c) - w["ext_start"], b - t, max(a, c) + w["ext_end"], b + t]
    return [a - t, min(b, e) - w["ext_start"], a + t, max(b, e) + w["ext_end"]]
for w in plan["walls"]: rect(wall_rect(w), fill=INK)
for o in plan["openings"]:
    w = wallmap[o["wall"]]; t = w["thickness"] / 2 + 0.01
    horiz = abs(w["start"][1] - w["end"][1]) < 1e-9
    r = [o["lo"], w["start"][1] - t, o["hi"], w["start"][1] + t] if horiz else [w["start"][0] - t, o["lo"], w["start"][0] + t, o["hi"]]
    rect(r, fill=(150, 200, 214) if o["type"] in ("window", "slider") else BG)

try: font = ImageFont.truetype("DejaVuSans-Bold.ttf", 9 * SS)
except OSError:
    try: font = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 9 * SS)
    except OSError: font = ImageFont.load_default()
labels = {"Great Room": "GREAT ROOM", "Entry": "ENTRY", "Primary Bedroom": "PRIMARY", "Bedroom 2": "BED 2", "Bedroom 3": "BED 3",
          "2-Car Garage": "GARAGE", "Covered Patio": "PATIO"}
for r in plan["rooms"]:
    if r["name"] in labels: d.text(P(*r["label"]), labels[r["name"]], font=font, fill=MID, anchor="mm")
d.text(P(10.0, -6.2), "POOL", font=font, fill=MID, anchor="mm")

im.resize((W, H), Image.LANCZOS).save(out_p, optimize=True)
print("wrote", out_p, W, "x", H)
