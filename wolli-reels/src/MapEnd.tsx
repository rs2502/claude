import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, Easing, interpolate, spring } from "remotion";
import data from "./map-data.json";

/* 3D map for the end of every reel: flies over Bruchhausen-Vilsen, houses rise, the pin drops on the practice.
   Identical in every reel. Only `t` (seconds since the start of the end frame) comes from the reel.
   Map data: OpenStreetMap (ODbL) - the "© OpenStreetMap" credit must stay visible. */
type MapData = { target: number; buildings: number[][]; roads: number[][]; water: number[][]; streams: number[][]; green: number[][] };
const D = data as MapData;
const FPS = 30, F = 1150, NEAR = 25;
export const PIN: [number, number] = [205, 1190]; // the tip of the pin on screen, free space left of Wolli
export const PIN_AT = 1.15; // seconds after the start: pin lands (pop sound here)
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
type RGB = [number, number, number];
type Theme = { fog: RGB; ground: RGB; green: RGB; water: RGB; roads: RGB[]; roof: RGB; wall: RGB; hit: RGB; credit: string };
const THEMES: Record<"dark" | "light", Theme> = {
  dark: { fog: [3, 16, 40], ground: [9, 30, 62], green: [12, 48, 66], water: [40, 150, 205], roads: [[48, 80, 122], [92, 132, 182], [196, 216, 240]],
    roof: [112, 146, 190], wall: [58, 88, 132], hit: [176, 215, 36], credit: "rgba(255,255,255,.7)" },
  light: { fog: [243, 241, 237], ground: [224, 219, 209], green: [212, 226, 196], water: [128, 196, 226], roads: [[245, 243, 239], [255, 255, 255], [250, 212, 150]],
    roof: [252, 251, 249], wall: [172, 164, 152], hit: [176, 215, 36], credit: "rgba(20,20,20,.7)" },
};

const draw = (c: CanvasRenderingContext2D, t: number, th: Theme) => {
  const fly = interpolate(t, [0, 1.9], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const dist = 1600 - 1120 * fly - 12 * Math.max(0, t - 1.9);
  const head = 0.85 + 0.9 * fly + 0.05 * Math.max(0, t - 0.5);
  const pitch = 0.95 - 0.3 * fly;
  const sh = Math.sin(head), ch = Math.cos(head), sp = Math.sin(pitch), cp = Math.cos(pitch);
  // camera space: x right, y down, z forward; the practice always sits at PIN
  const cam = (x: number, y: number, z: number): RGB => {
    const rx = x * ch + y * sh, f = -x * sh + y * ch;
    return [rx, f * -sp - z * cp, dist + f * cp - z * sp];
  };
  const scr = (p: RGB): [number, number] => [PIN[0] + (F * p[0]) / p[2], PIN[1] + (F * p[1]) / p[2]];
  const mix = (col: RGB, z: number, shade = 1) => {
    const k = Math.min(1, Math.max(0, (z - dist * 0.9) / (dist * 0.8 + 750)));
    return `rgb(${col.map((v, i) => Math.min(255, Math.round(v * shade * (1 - k) + th.fog[i] * k))).join(",")})`;
  };
  c.fillStyle = `rgb(${th.fog.join(",")})`;
  c.fillRect(0, 0, 1080, 1920);
  const horizon = Math.max(0, PIN[1] - F * Math.tan(pitch));
  const g = c.createLinearGradient(0, horizon, 0, 1920);
  g.addColorStop(0, `rgb(${th.fog.join(",")})`); g.addColorStop(0.55, `rgb(${th.ground.join(",")})`); g.addColorStop(1, `rgb(${th.ground.join(",")})`);
  c.fillStyle = g; c.fillRect(0, horizon, 1080, 1920);
  // clips a polygon against the near plane, then fills it
  const poly = (pts: RGB[], fill: string) => {
    const out: RGB[] = [];
    pts.forEach((a, i) => {
      const b = pts[(i + 1) % pts.length];
      if (a[2] >= NEAR) out.push(a);
      if ((a[2] >= NEAR) !== (b[2] >= NEAR)) { const k = (NEAR - a[2]) / (b[2] - a[2]); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, NEAR]); }
    });
    if (out.length < 3) return;
    c.beginPath(); out.forEach((p, i) => { const [x, y] = scr(p); if (i) c.lineTo(x, y); else c.moveTo(x, y); });
    c.closePath(); c.fillStyle = fill; c.fill();
  };
  const flat = (p: number[], from = 0) => { const o: RGB[] = []; for (let i = from; i < p.length; i += 2) o.push(cam(p[i], p[i + 1], 0)); return o; };
  const mid = (ps: RGB[]) => ps.reduce((a, p) => a + p[2], 0) / ps.length;
  D.green.forEach((p) => { const q = flat(p); poly(q, mix(th.green, Math.max(dist, mid(q)))); });
  D.water.forEach((p) => { const q = flat(p); poly(q, mix(th.water, Math.max(dist, mid(q)))); });
  c.lineCap = "round";
  const line = (p: number[], w: number, col: RGB) => {
    const q = flat(p, 1);
    for (let i = 0; i < q.length - 1; i++) {
      let a = q[i], b = q[i + 1];
      if (a[2] < NEAR && b[2] < NEAR) continue;
      if (a[2] < NEAR || b[2] < NEAR) {
        const k = (NEAR - a[2]) / (b[2] - a[2]); const m: RGB = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, NEAR];
        if (a[2] < NEAR) a = m; else b = m;
      }
      const z = (a[2] + b[2]) / 2, [x1, y1] = scr(a), [x2, y2] = scr(b);
      c.strokeStyle = mix(col, z); c.lineWidth = Math.max(1, (w * F) / z);
      c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    }
  };
  D.streams.forEach((p) => line(p, p[0] * 2, th.water));
  [0, 1, 2].forEach((k) => D.roads.forEach((p) => { if (p[0] === k) line(p, [3, 6, 9][k], th.roads[k]); }));
  // houses rise in a wave that starts at the practice
  D.buildings.map((b, i) => ({ b, i, z: cam(b[1], b[2], 0)[2] })).filter((e) => e.z > NEAR).sort((a, b) => b.z - a.z).forEach(({ b, i, z }) => {
    const hit = i === D.target;
    const wait = Math.hypot(b[1], b[2]) / 1700;
    const up = interpolate(t, [0.25 + wait, 0.85 + wait], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.3)) });
    if (up <= 0) return;
    const h = b[0] * 1.7 * up * (hit ? 1.25 : 1), n = (b.length - 1) / 2;
    let area = 0;
    for (let j = 0; j < n; j++) { const a = 1 + j * 2, e = 1 + ((j + 1) % n) * 2; area += b[a] * b[e + 1] - b[e] * b[a + 1]; }
    const walls: { z: number; q: RGB[]; s: number }[] = [], roof: RGB[] = [];
    for (let j = 0; j < n; j++) {
      const a = 1 + j * 2, e = 1 + ((j + 1) % n) * 2;
      const p1 = cam(b[a], b[a + 1], 0), p2 = cam(b[e], b[e + 1], 0), p3 = cam(b[e], b[e + 1], h), p4 = cam(b[a], b[a + 1], h);
      roof.push(p4);
      const len = Math.hypot(b[e] - b[a], b[e + 1] - b[a + 1]) || 1;
      walls.push({ z: p1[2] + p2[2], q: [p1, p2, p3, p4], s: 0.88 + 0.22 * ((b[e + 1] - b[a + 1]) / len) * Math.sign(area) });
    }
    const zc = hit ? 0 : z;
    walls.sort((a, e) => e.z - a.z).forEach((w) => poly(w.q, mix(hit ? th.hit : th.wall, zc, hit ? w.s * 0.72 : w.s)));
    poly(roof, mix(hit ? th.hit : th.roof, zc));
  });
};

export const MapEnd: React.FC<{ t: number; theme: "dark" | "light" }> = ({ t, theme }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const th = THEMES[theme];
  useLayoutEffect(() => { const c = ref.current?.getContext("2d"); if (c && t >= 0) draw(c, t, th); }, [t, th]);
  if (t < 0) return null;
  const drop = interpolate(t, [PIN_AT - 0.3, PIN_AT], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const squash = t < PIN_AT ? 1 : spring({ frame: (t - PIN_AT) * FPS, fps: FPS, config: { damping: 7, stiffness: 190 }, from: 0.8, to: 1 });
  const fog = th.fog.join(",");
  return (
    <AbsoluteFill style={{ opacity: interpolate(t, [0, 0.35], [0, 1], clamp) }}>
      <canvas ref={ref} width={1080} height={1920} style={{ position: "absolute", inset: 0 }} />
      {/* calm sky behind the logo */}
      <AbsoluteFill style={{ background: `linear-gradient(180deg, rgb(${fog}) 0%, rgba(${fog},.94) 34%, rgba(${fog},.6) 43%, rgba(${fog},0) 54%)` }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {[0, 0.8, 1.6, 2.4].map((d) => {
          const r = interpolate(t, [PIN_AT + d, PIN_AT + d + 0.9], [0, 1], clamp);
          return r > 0 && r < 1 ? <ellipse key={d} cx={PIN[0]} cy={PIN[1]} rx={20 + 110 * r} ry={11 + 60 * r} fill="none" stroke="#ED2937" strokeWidth={7 * (1 - r)} opacity={1 - r} /> : null;
        })}
        {drop > 0 && (
          <g transform={`translate(${PIN[0]} ${PIN[1] - (1 - drop) * 190}) scale(${2 - squash} ${squash})`} opacity={Math.min(1, drop * 4)}>
            <ellipse cx={0} cy={2} rx={20} ry={8} fill="rgba(0,0,0,.35)" />
            <path d="M0 0 C-14 -42 -58 -70 -58 -116 A58 58 0 1 1 58 -116 C58 -70 14 -42 0 0 Z" fill="#ED2937" stroke="#fff" strokeWidth={6} />
            <circle cx={0} cy={-116} r={23} fill="#fff" />
          </g>
        )}
      </svg>
      <div style={{ position: "absolute", left: 65, top: 1275, fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: 24, color: th.credit }}>© OpenStreetMap</div>
    </AbsoluteFill>
  );
};
