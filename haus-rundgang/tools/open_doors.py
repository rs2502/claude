#!/usr/bin/env python3
"""Makes the interior doors of a house walkable in the viewer.

    python3 open_doors.py plan.json nav.json [--radius 0.2] [--skip d_garage,...]

The starter kit's nav.json keeps every interior door shut, so only the furnished
rooms can be reached. This cuts a gap into the collision boxes at each interior
door and cased opening from plan.json, adds a room zone for every conditioned
room that has none yet, and writes nav.json back in place."""
import argparse, json

ap = argparse.ArgumentParser()
ap.add_argument("plan"); ap.add_argument("nav")
ap.add_argument("--radius", type=float, default=0.2, help="player radius in metres (kit default 0.24)")
ap.add_argument("--skip", default="d_garage", help="comma-separated opening ids to keep shut")
a = ap.parse_args()
plan = json.load(open(a.plan)); nav = json.load(open(a.nav))
skip = set(filter(None, a.skip.split(",")))
walls = {w["id"]: w for w in plan["walls"]}

def cut(boxes, gap):
    """Subtract rectangle gap from every box; a wall box crossed by the gap splits in two."""
    gx0, gy0, gx1, gy1 = gap; out = []
    for b in boxes:
        x0, y0, x1, y1 = b
        if x1 <= gx0 or x0 >= gx1 or y1 <= gy0 or y0 >= gy1: out.append(b); continue
        pieces = [[x0, y0, gx0, y1], [gx1, y0, x1, y1], [max(x0, gx0), y0, min(x1, gx1), gy0], [max(x0, gx0), gy1, min(x1, gx1), y1]]
        out += [[round(v, 3) for v in p] for p in pieces if p[2] - p[0] > 1e-3 and p[3] - p[1] > 1e-3]
    return out

boxes = nav["boxes"]; opened = []
for o in plan["openings"]:
    w = walls[o["wall"]]
    if o["type"] not in ("door", "opening") or w["kind"] != "interior" or o["id"] in skip: continue
    t = w["thickness"] / 2 + 0.06
    horiz = abs(w["start"][1] - w["end"][1]) < 1e-9
    c = w["start"][1] if horiz else w["start"][0]
    gap = [o["lo"], c - t, o["hi"], c + t] if horiz else [c - t, o["lo"], c + t, o["hi"]]
    boxes = cut(boxes, gap); opened.append(o["id"])
nav["boxes"] = boxes
nav["radius"] = a.radius

names = {"Primary Bedroom": "PRIMARY BEDROOM", "Primary Bath": "PRIMARY BATH", "Walk-in Closet": "WALK-IN CLOSET",
         "Laundry": "LAUNDRY", "Mud Hall": "MUD HALL", "Bedroom 2": "BEDROOM 2", "Bedroom 3": "BEDROOM 3", "Bath 2": "BATH 2"}
have = {z["name"] for z in nav["zones"]}; added = []
for r in plan["rooms"]:
    n = names.get(r["name"], r["name"].upper())
    if not r["conditioned"] or n in have or r["name"] in ("Great Room", "Entry", "Hall"): continue
    xs = [p[0] for p in r["polygon"]]; ys = [p[1] for p in r["polygon"]]
    nav["zones"].append({"name": n, "r": [min(xs), min(ys), max(xs), max(ys)]}); added.append(n)

json.dump(nav, open(a.nav, "w"), separators=(",", ":"))
print("opened:", ", ".join(opened)); print("zones added:", ", ".join(added)); print("radius:", a.radius, "boxes:", len(boxes))
