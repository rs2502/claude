#!/usr/bin/env python3
"""Measures the editing style of a video: cuts, camera moves, colours, loudness, speech tempo.

usage: analyze.py <video> <out-dir> [--crop X:Y:W:H] [--start S] [--end S] [--words whisper.json]

Writes style.json, overview.jpg (whole video) and cuts.jpg (before/after each cut). Needs ffmpeg + numpy.
--crop cuts away the app around the video in a screen recording. All times are seconds of the source file.
"""
import argparse
import json
import re
import subprocess
from pathlib import Path

import numpy as np

W, H = 72, 128  # analysis size; every aspect ratio is squeezed into it
FPS = 10


def run(cmd, **kw):
    r = subprocess.run(cmd, capture_output=True, **kw)
    if r.returncode:
        raise SystemExit(f"{cmd[0]} failed:\n{r.stderr.decode(errors='replace')[-1500:]}")
    return r


def probe(path):
    out = json.loads(run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", path]).stdout)
    v = next((s for s in out["streams"] if s["codec_type"] == "video"), None)
    if not v:
        raise SystemExit("no video stream")
    return out, v, any(s["codec_type"] == "audio" for s in out["streams"])


def histograms(rgb):
    q = (rgb >> 5).astype(np.int32)
    code = q[..., 0] * 64 + q[..., 1] * 8 + q[..., 2]
    return np.stack([np.bincount(c.ravel(), minlength=512) for c in code]) / (W * H)


def find_cuts(rgb):
    """A cut is a jump in content that is far above the motion around it."""
    f = rgb.astype(np.float32)
    # Colour histogram distance ignores motion inside a shot; pixel distance catches cuts between similar colours.
    hist = histograms(rgb)
    d_hist = np.abs(np.diff(hist, axis=0)).sum(1) / 2
    d_pix = np.abs(np.diff(f, axis=0)).mean((1, 2, 3)) / 255
    score = d_hist * 0.5 + np.minimum(d_pix * 4, 1) * 0.5
    cuts = []
    for i, s in enumerate(score):
        around = np.r_[score[max(0, i - 5):i], score[i + 1:i + 6]]
        base = np.median(around) if len(around) else 0
        if s > 0.22 and s > 3 * base + 0.05 and s == score[max(0, i - 2):i + 3].max():
            cuts.append(i + 1)
    return cuts


def find_dips(rgb, cuts):
    """Transitions through black or white: the picture loses its contrast for a moment and gets it back."""
    gray = rgb.astype(np.float32) @ np.array([0.299, 0.587, 0.114], np.float32)
    # App buttons, logos and other fixed overlays stay visible during a dip: only look where the picture moves.
    spread = gray.std(0)
    contrast = gray[:, spread >= np.percentile(spread, 60)].std(1)
    dips = []
    for i in range(3, len(contrast) - 3):
        before, after = contrast[max(0, i - 10):i].max(), contrast[i + 1:i + 11].max()
        low = contrast[i] == contrast[max(0, i - 5):i + 6].min() and contrast[i] < 0.72 * min(before, after)
        if low and min(before, after) > 8 and all(abs(i - c) > 5 for c in cuts) and (not dips or i - dips[-1] > 5):
            dips.append(i)
    return dips


def scale_between(a, b, scales, coords):
    """Zoom factor from a to b (>1 = closer), by trying scales and small shifts. None if nothing matches."""
    yy, xx = coords
    best = (1e9, 1.0)
    m = 14  # margin: keeps every sample inside the picture
    b_in = b[m:-m, m:-m]
    b_in = b_in - b_in.mean()
    ref = None
    for s in scales:
        ys, xs = (yy - H / 2) / s + H / 2, (xx - W / 2) / s + W / 2
        y0, x0 = np.clip(ys.astype(int), 0, H - 2), np.clip(xs.astype(int), 0, W - 2)
        fy, fx = ys - y0, xs - x0
        warped = (a[y0, x0] * (1 - fy) * (1 - fx) + a[y0 + 1, x0] * fy * (1 - fx)
                  + a[y0, x0 + 1] * (1 - fy) * fx + a[y0 + 1, x0 + 1] * fy * fx)
        for dy in range(-4, 5, 2):
            for dx in range(-4, 5, 2):
                w = warped[m + dy:H - m + dy, m + dx:W - m + dx]
                e = float(((w - w.mean() - b_in) ** 2).mean())
                if s == 1.0 and dy == dx == 0:
                    ref = e
                if e < best[0]:
                    best = (e, s)
    var = float((b_in ** 2).mean())
    if var < 15 or best[0] > 0.5 * var:
        return None
    # Only believe a zoom that explains the picture clearly better than standing still.
    return best[1] if ref is not None and best[0] < 0.8 * ref else 1.0


def camera(gray, cuts, t0):
    """Zoom moves inside shots, and punch-ins (hard jump in size of the same picture)."""
    coords = np.mgrid[0:H, 0:W].astype(np.float32)
    small = [0.94, 0.96, 0.98, 1.0, 1.02, 1.04, 1.06]
    step = 3
    moves, current = [], None
    edges = [0, *cuts, len(gray)]
    for a, b in zip(edges, edges[1:]):
        for i in range(a, b - step, step):
            s = scale_between(gray[i], gray[i + step], small, coords)
            kind = None if s is None or s == 1.0 else ("in" if s > 1 else "out")
            if current and current["kind"] == kind and current["end"] == i:
                current["end"], current["scale"] = i + step, current["scale"] * s
            else:
                if current:
                    moves.append(current)
                current = {"kind": kind, "start": i, "end": i + step, "scale": s} if kind else None
        if current:
            moves.append(current)
            current = None
    zooms = [{"start": round(t0 + m["start"] / FPS, 1), "end": round(t0 + m["end"] / FPS, 1), "direction": m["kind"],
              "scale": round(m["scale"], 2)} for m in moves if abs(m["scale"] - 1) >= 0.035]
    wide = [round(x, 2) for x in np.arange(0.6, 1.72, 0.05)]
    punches = []
    for c in cuts:
        s = scale_between(gray[c - 1], gray[c], wide, coords)
        if s and abs(s - 1) >= 0.08:
            punches.append({"t": round(t0 + c / FPS, 1), "scale": s})
    return zooms, punches


def palette(rgb):
    px = rgb[::max(1, len(rgb) // 60)].reshape(-1, 3).astype(np.float32)
    px = px[np.random.default_rng(0).choice(len(px), min(len(px), 20000), replace=False)]
    mx, mn = px.max(1), px.min(1)
    sat = np.where(mx > 0, (mx - mn) / np.maximum(mx, 1), 0)
    luma = px @ np.array([0.2126, 0.7152, 0.0722], np.float32)
    # k-means, seeded with the pixels farthest from each other
    k = 6
    centers = [np.median(px, 0)]
    for _ in range(k - 1):
        centers.append(px[np.min([((px - c) ** 2).sum(1) for c in centers], 0).argmax()])
    c = np.array(centers)
    for _ in range(12):
        lab = ((px[:, None] - c) ** 2).sum(2).argmin(1)
        c = np.array([px[lab == i].mean(0) if (lab == i).any() else c[i] for i in range(k)])
    share = np.bincount(lab, minlength=k) / len(px)
    hexa = lambda v: "#%02x%02x%02x" % tuple(int(round(x)) for x in v)
    main = [{"color": hexa(c[i]), "share": round(float(share[i]), 3)} for i in np.argsort(-share) if share[i] > 0]
    # Accents: saturated and bright, however small, grouped by hue
    vivid = (sat > 0.5) & (mx > 110)
    accents = []
    if vivid.any():
        p, m1, d = px[vivid], mx[vivid], (mx - mn)[vivid]
        r, g, b = p.T
        hue = np.where(m1 == r, ((g - b) / d) % 6, np.where(m1 == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
        bins = np.round(hue / 30).astype(int) % 12
        for i in np.argsort(-np.bincount(bins, minlength=12))[:4]:
            n = int((bins == i).sum())
            if n / len(px) > 0.0005:
                accents.append({"color": hexa(np.median(p[bins == i], 0)), "share": round(n / len(px), 4)})
    return {"main": main, "accents": accents, "mean_brightness_0_255": round(float(luma.mean())),
            "black_point_p2": round(float(np.percentile(luma, 2))), "white_point_p98": round(float(np.percentile(luma, 98))),
            "mean_saturation_0_1": round(float(sat.mean()), 2)}


def loudness(path, t0, dur):
    r = run(["ffmpeg", "-hide_banner", "-nostats", "-ss", str(t0), "-t", str(dur), "-i", path, "-vn",
             "-af", "ebur128=peak=true,silencedetect=noise=-35dB:d=0.35", "-f", "null", "-"])
    log = r.stderr.decode(errors="replace")
    tail = log[log.rfind("Summary:"):]
    num = lambda p: (lambda m: float(m.group(1)) if m else None)(re.search(p, tail))
    return {"integrated_lufs": num(r"I:\s+(-?[\d.]+) LUFS"), "range_lu": num(r"LRA:\s+(-?[\d.]+) LU"),
            "true_peak_db": num(r"Peak:\s+(-?[\d.]+) dBFS"), "pauses_over_0.35s": log.count("silence_end")}


def speech(words_file, t0, t1):
    data = json.loads(Path(words_file).read_text())
    words = [w for s in data["segments"] for w in s.get("words", []) if t0 <= w["start"] < t1]
    if not words:
        return None
    gaps = [b["start"] - a["end"] for a, b in zip(words, words[1:])]
    spoken = words[-1]["end"] - words[0]["start"]
    return {"words": len(words), "words_per_minute": round(len(words) / max(spoken, 0.1) * 60),
            "longest_gap_s": round(max(gaps, default=0), 2), "language": data.get("language")}


def sheet(path, vf, times, out, cols, width):
    """Contact sheet of exact times; the seconds are printed on each picture."""
    if not times:
        return
    cmd = ["ffmpeg", "-v", "error", "-y"]
    for t in times:
        cmd += ["-ss", f"{t:.3f}", "-i", path]
    label = lambda t: f"drawtext=text='{t:.1f}s':fontsize=20:fontcolor=yellow:box=1:boxcolor=black@0.8:x=4:y=4"
    parts = [f"[{i}:v:0]trim=end_frame=1,{vf}scale={width}:-2,setsar=1,{label(t)}[p{i}]" for i, t in enumerate(times)]
    rows = -(-len(times) // cols)
    joined = "".join(f"[p{i}]" for i in range(len(times)))
    graph = ";".join(parts) + f";{joined}concat=n={len(times)}:v=1:a=0,tile={cols}x{rows}[o]"
    run([*cmd, "-filter_complex", graph, "-map", "[o]", "-frames:v", "1", "-q:v", "3", str(out)])


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("video")
    ap.add_argument("out")
    ap.add_argument("--crop", help="X:Y:W:H in source pixels")
    ap.add_argument("--start", type=float, default=0)
    ap.add_argument("--end", type=float)
    ap.add_argument("--words", help="whisper JSON with word timestamps")
    a = ap.parse_args()
    out = Path(a.out)
    out.mkdir(parents=True, exist_ok=True)

    info, v, has_audio = probe(a.video)
    if "duration" not in info["format"]:
        raise SystemExit("not a video (no duration)")
    end = min(a.end or 1e9, float(info["format"]["duration"]))
    dur = end - a.start
    if dur < 1:
        raise SystemExit("less than one second to analyse")
    crop = ""
    if a.crop:
        x, y, w, h = map(int, a.crop.split(":"))
        crop = f"crop={w}:{h}:{x}:{y},"

    raw = run(["ffmpeg", "-v", "error", "-ss", str(a.start), "-t", str(dur), "-i", a.video, "-an",
               "-vf", f"{crop}fps={FPS},scale={W}:{H}:flags=area", "-pix_fmt", "rgb24", "-f", "rawvideo", "-"]).stdout
    rgb = np.frombuffer(raw, np.uint8).reshape(-1, H, W, 3)
    gray = rgb.astype(np.float32) @ np.array([0.299, 0.587, 0.114], np.float32)

    cuts = find_cuts(rgb)
    times = [round(a.start + c / FPS, 1) for c in cuts]
    shots = np.diff([0, *cuts, len(rgb)]) / FPS
    dips = find_dips(rgb, cuts)
    zooms, punches = camera(gray, cuts, a.start)
    result = {
        "file": Path(a.video).name,
        "source": {"width": v["width"], "height": v["height"], "fps": v["avg_frame_rate"], "crop": a.crop,
                   "start": a.start, "end": round(end, 2)},
        "cuts": {"count": len(cuts), "per_minute": round(len(cuts) / dur * 60, 1), "times": times,
                 "shot_seconds": {"median": round(float(np.median(shots)), 1), "shortest": round(float(shots.min()), 1),
                                  "longest": round(float(shots.max()), 1)}},
        "dips_through_black_or_white": [round(a.start + d / FPS, 1) for d in dips],
        "camera": {"zooms_in_shot": zooms, "punch_ins_at_cuts": punches},
        "colours": palette(rgb),
        "audio": loudness(a.video, a.start, dur) if has_audio else None,
        "speech": speech(a.words, a.start, end) if a.words else None,
    }
    (out / "style.json").write_text(json.dumps(result, indent=1, ensure_ascii=False))

    last = end - 0.15
    n = int(min(40, max(12, dur)))
    sheet(a.video, crop, [min(last, a.start + dur * (i + 0.5) / n) for i in range(n)], out / "overview.jpg", 8, 220)
    pick = times if len(times) <= 16 else [times[round(i * (len(times) - 1) / 15)] for i in range(16)]
    pairs = [t for c in pick for t in (max(a.start, c - 0.2), min(last, c + 0.2))]
    sheet(a.video, crop, pairs, out / "cuts.jpg", 8, 220)
    print(json.dumps(result, indent=1, ensure_ascii=False))


if __name__ == "__main__":
    main()
