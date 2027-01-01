import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile } from "remotion";
import data from "./map-real.json";

/* Closing scene of every dark reel, modelled on the "3D Maps" reference: a flat street map wipes in from the top,
   tilts into 3D, houses grow out of the ground, the pin drops on the practice, the town name lands in huge letters and
   a colour wave runs through the houses. Then the name makes room for logo, number and address.
   The map is the real one: north is up, real footprints, woods, Bürgerpark, railway and street names (tools/map-real.py).
   Identical in every reel; only `t` (seconds since MAP_LEAD before "Dein Team") comes from the reel. Wolli stands in front, left.
   Map data: OpenStreetMap (ODbL) - the "© OpenStreetMap" credit must stay visible. */
type MapData = { target: number; buildings: number[][]; roads: number[][]; streams: number[][]; rail: number[][]; water: number[][]; wood: number[][]; park: number[][] };
const D = data as unknown as MapData;
type RGB = [number, number, number];
const FPS = 30, F = 1150, NEAR = 25;
export const MAP_LEAD = 1.26; // the map starts this long before "Dein Team"
export const MAP_SOUND = { rise: 0.75, pin: 1.9, name: 2.05, logo: 3.5 }; // whoosh, pop, ding, pop
const PIN: [number, number] = [785, 1130];
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const WOOD: RGB = [18, 62, 62], PARK: RGB = [26, 82, 74], RAIL: RGB = [120, 134, 160];
const FOG: RGB = [5, 15, 34], GROUND: RGB = [13, 32, 60], WATER: RGB = [70, 176, 230], ROOF: RGB = [176, 200, 224], WALL: RGB = [92, 122, 158];
const ROADS: RGB[] = [[70, 98, 136], [150, 172, 200], [232, 234, 236]];
const WAVE: RGB = [255, 104, 84], LIME: RGB = [176, 215, 36];

// street names lie on the ground: [text, x, y, direction in degrees, letter height in m, colour] - metres east/north of the practice
const NAMES: [string, number, number, number, number, string][] = [
  ["Am Bürgerpark", 4, -39, 14.5, 17, "#fff"], ["Homfelder Straße", 124, -72, 96, 15, "#fff"],
];
type House = { b: number[]; x: number; y: number; h: number; hit: boolean; far: number; sign: number };
const HOUSES: House[] = D.buildings.map((b, i) => {
  const n = (b.length - 1) / 2; let x = 0, y = 0, area = 0;
  for (let j = 0; j < n; j++) { const a = 1 + j * 2, e = 1 + ((j + 1) % n) * 2; x += b[a] / n; y += b[a + 1] / n; area += b[a] * b[e + 1] - b[e] * b[a + 1]; }
  return { b, x, y, h: b[0] * 1.5, hit: i === D.target, far: Math.hypot(x, y), sign: Math.sign(area) || 1 };
});

const draw = (c: CanvasRenderingContext2D, t: number, heading: number) => {
  const tilt = interpolate(t, [0.75, 1.75], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const dist = 1080 - 470 * tilt - 8 * t;
  const head = heading + 0.12 * tilt + 0.012 * t; // starts north up like every map
  const pitch = 1.52 - 0.87 * tilt;
  const sh = Math.sin(head), ch = Math.cos(head), sp = Math.sin(pitch), cp = Math.cos(pitch);
  // camera space: x right, y down, z forward; the practice always sits at PIN
  const cam = (x: number, y: number, z: number): RGB => {
    const rx = x * ch + y * sh, f = -x * sh + y * ch;
    return [rx, f * -sp - z * cp, dist + f * cp - z * sp];
  };
  const scr = (p: RGB): [number, number] => [PIN[0] + (F * p[0]) / p[2], PIN[1] + (F * p[1]) / p[2]];
  const fogAt = (z: number) => tilt * Math.min(1, Math.max(0, (z - dist * 1.1) / 1500));
  const mix = (col: RGB, z: number, shade = 1) => { const k = fogAt(z); return `rgb(${col.map((v, i) => Math.round(Math.min(255, v * shade) * (1 - k) + FOG[i] * k)).join(",")})`; };
  c.fillStyle = `rgb(${FOG.join(",")})`; c.fillRect(0, 0, 1080, 1920);
  const horizon = PIN[1] - F * Math.tan(pitch), top = Math.max(0, horizon);
  const g = c.createLinearGradient(0, top, 0, 1920), sky = FOG.map((v, i) => Math.round(GROUND[i] + (v - GROUND[i]) * tilt));
  g.addColorStop(0, `rgb(${sky.join(",")})`); g.addColorStop(0.5, `rgb(${GROUND.join(",")})`); g.addColorStop(1, `rgb(${GROUND.join(",")})`);
  c.fillStyle = g; c.fillRect(0, top, 1080, 1920);
  // ground areas: cut at the near plane, fogged along the distance
  const flat = (p: number[]) => { const o: RGB[] = []; for (let i = 0; i < p.length; i += 2) o.push(cam(p[i], p[i + 1], 0)); return o; };
  const cut = (pts: RGB[]) => {
    const out: RGB[] = [];
    pts.forEach((a, i) => {
      const b = pts[(i + 1) % pts.length];
      if (a[2] >= NEAR) out.push(a);
      if ((a[2] >= NEAR) !== (b[2] >= NEAR)) { const k = (NEAR - a[2]) / (b[2] - a[2]); out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, NEAR]); }
    });
    return out;
  };
  const path = (pts: RGB[]) => { c.beginPath(); pts.forEach((p, i) => { const [x, y] = scr(p); if (i) c.lineTo(x, y); else c.moveTo(x, y); }); c.closePath(); };
  const poly = (raw: RGB[], col: RGB) => {
    const pts = cut(raw); if (pts.length < 3) return;
    const zs = pts.map((p) => p[2]), ys = pts.map((p) => scr(p)[1]);
    const zFar = Math.max(...zs), zNear = Math.min(...zs), yFar = Math.min(...ys), yNear = Math.max(...ys);
    if (yNear < 0 || yFar > 1920) return;
    const grad = c.createLinearGradient(0, yFar, 0, Math.max(yFar + 1, yNear));
    for (let i = 0; i <= 6; i++) grad.addColorStop(i / 6, mix(col, 1 / ((1 / zFar) * (1 - i / 6) + (1 / zNear) * (i / 6))));
    path(pts); c.fillStyle = grad; c.fill();
  };
  c.lineCap = "round"; c.lineJoin = "round";
  const line = (p: number[], w: number, col: RGB) => {
    for (let i = 1; i < p.length - 3; i += 2) {
      let a = cam(p[i], p[i + 1], 0), b = cam(p[i + 2], p[i + 3], 0);
      if (a[2] < NEAR && b[2] < NEAR) continue;
      if (a[2] < NEAR || b[2] < NEAR) {
        const k = (NEAR - a[2]) / (b[2] - a[2]); const m: RGB = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, NEAR];
        if (a[2] < NEAR) a = m; else b = m;
      }
      const z = (a[2] + b[2]) / 2, [x1, y1] = scr(a), [x2, y2] = scr(b);
      c.strokeStyle = mix(col, z); c.lineWidth = Math.max(1.2, (w * F) / z);
      c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    }
  };
  D.wood.forEach((p) => poly(flat(p), WOOD));
  D.park.forEach((p) => poly(flat(p), PARK));
  D.water.forEach((p) => poly(flat(p), WATER));
  D.streams.forEach((p) => line(p, p[0] === 2 ? 3.5 : 1.8, WATER));
  D.rail.forEach((p) => { line([0, ...p], 5, RAIL); line([0, ...p], 2, GROUND); });
  [0, 1, 2].forEach((k) => D.roads.forEach((p) => { if (p[0] === k) line(p, [1.6, 7, 11][k], ROADS[k]); }));
  // rings of colour run outwards from the pin
  const glow = (far: number) => Math.max(...[MAP_SOUND.pin, MAP_SOUND.pin + 2.2].map((s) => (t < s ? 0 : Math.max(0, 1 - Math.abs(far - (t - s) * 620) / 130))));
  NAMES.forEach(([text, x, y, deg, size, col]) => {
    const a = (deg * Math.PI) / 180, o = cam(x, y, 0); if (o[2] < 120) return;
    const [ox, oy] = scr(o), [ax, ay] = scr(cam(x + Math.cos(a), y + Math.sin(a), 0)), [bx, by] = scr(cam(x + Math.sin(a), y - Math.cos(a), 0));
    c.save(); c.setTransform(ax - ox, ay - oy, bx - ox, by - oy, ox, oy);
    c.font = `800 ${size}px Montserrat, sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.globalAlpha = 1 - fogAt(o[2]);
    c.lineWidth = size * 0.28; c.strokeStyle = "rgba(6,18,38,.9)"; c.strokeText(text, 0, 0); c.fillStyle = col; c.fillText(text, 0, 0); c.restore();
  });
  HOUSES.map((b) => ({ b, z: cam(b.x, b.y, 0)[2] })).filter((e) => e.z > 60).sort((a, b) => b.z - a.z).forEach(({ b, z }) => {
    const wait = 1.2 + b.far / 2200;
    const up = interpolate(t, [wait, wait + 0.5], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.4)) });
    const k = b.hit ? 0 : glow(b.far), tint = (col: RGB): RGB => (b.hit ? LIME : (col.map((v, i) => v + (WAVE[i] - v) * k) as RGB));
    const n = (b.b.length - 1) / 2, lo: RGB[] = [], hi: RGB[] = [];
    for (let j = 0; j < n; j++) { const x = b.b[1 + j * 2], y = b.b[2 + j * 2]; lo.push(cam(x, y, 0)); hi.push(cam(x, y, b.h * up)); }
    if (lo.every((q) => q[2] < NEAR)) return;
    const face = (raw: RGB[], fill: string) => { const pts = cut(raw); if (pts.length < 3) return; path(pts); c.fillStyle = fill; c.strokeStyle = fill; c.lineWidth = 0.8; c.fill(); c.stroke(); };
    if (up > 0) lo.map((q, i) => ({ i, z: q[2] + lo[(i + 1) % n][2] })).sort((a, e) => e.z - a.z).forEach(({ i }) => {
      const j = (i + 1) % n, dx = b.b[1 + j * 2] - b.b[1 + i * 2], dy = b.b[2 + j * 2] - b.b[2 + i * 2];
      face([lo[i], lo[j], hi[j], hi[i]], mix(tint(WALL), z, (b.hit || k > 0 ? 0.78 : 1) * (0.92 + 0.22 * b.sign * (dy / (Math.hypot(dx, dy) || 1)))));
    });
    // before they rise the houses are already on the flat map, a little darker
    const flatRoof = ROOF.map((v, i) => v * (0.45 + 0.55 * Math.min(1, up)) + GROUND[i] * 0.3 * (1 - Math.min(1, up))) as RGB;
    face(hi, mix(b.hit ? LIME : tint(flatRoof), z));
  });
};

export const MapCanvas: React.FC<{ t: number; heading?: number }> = ({ t, heading = 0 }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = ref.current?.getContext("2d"); if (c) draw(c, t, heading); }, [t, heading]);
  return <canvas ref={ref} width={1080} height={1920} style={{ position: "absolute", inset: 0 }} />;
};

const popIn = (t: number, from: number, damping = 12) => spring({ frame: (t - from) * FPS, fps: FPS, config: { damping, stiffness: 170 } });

export const MapOutro: React.FC<{ t: number }> = ({ t }) => {
  if (t < 0) return null;
  const { pin, name, logo } = MAP_SOUND;
  const wipe = interpolate(t, [0, 0.55], [-12, 112], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const mask = wipe >= 112 ? undefined : `linear-gradient(180deg, #000 ${wipe - 12}%, transparent ${wipe}%)`;
  const drop = interpolate(t, [pin - 0.35, pin], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
  const squash = t < pin ? 1 : spring({ frame: (t - pin) * FPS, fps: FPS, config: { damping: 7, stiffness: 190 }, from: 0.78, to: 1 });
  const leave = interpolate(t, [logo - 0.2, logo + 0.05], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const lp = interpolate(t, [logo, logo + 0.4], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  return (
    <AbsoluteFill style={{ maskImage: mask, WebkitMaskImage: mask }}>
      <MapCanvas t={t} />
      {/* calm night sky behind the town name and the logo, once the map has tilted */}
      <AbsoluteFill style={{ opacity: interpolate(t, [1.2, 1.8], [0, 1], clamp), background: `linear-gradient(180deg, rgb(${FOG.join(",")}) 32%, rgba(${FOG.join(",")},0) 41%)` }} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {drop > 0 && (
          <g transform={`translate(${PIN[0]} ${PIN[1] - (1 - drop) * 520}) scale(${2 - squash} ${squash})`} opacity={Math.min(1, drop * 5)}>
            <ellipse cx={0} cy={2} rx={26} ry={9} fill="rgba(0,0,0,.45)" />
            <path d="M0 0 C-16 -50 -72 -88 -72 -146 A72 72 0 1 1 72 -146 C72 -88 16 -50 0 0 Z" fill="#ED2937" />
            <circle cx={0} cy={-146} r={29} fill="#fff" />
          </g>
        )}
      </svg>
      {/* the town name, as big as the safe zone allows */}
      {t >= name - 0.1 && leave < 1 && (
        <div style={{ position: "absolute", left: 65, width: 853, top: 285, textAlign: "center", fontFamily: "Anton, sans-serif", fontSize: 152, lineHeight: 1.16, color: "#EFECE3", opacity: Math.min(1, popIn(t, name) * 1.5) * (1 - leave),
          transform: `translateY(${-40 * leave}px) scale(${0.8 + 0.2 * Math.min(1, popIn(t, name, 14))})`, textShadow: "0 8px 30px rgba(0,8,24,.6)", whiteSpace: "nowrap" }}>BRUCHHAUSEN-<br />VILSEN</div>
      )}
      <Img src={staticFile("logo-white.png")} style={{ position: "absolute", left: 260, top: 275, width: 520, opacity: lp, transform: `scale(${0.9 + 0.1 * lp})`, filter: "drop-shadow(0 6px 20px rgba(0,0,0,.6))" }} />
      <div style={{ position: "absolute", left: 0, right: 40, top: 700, display: "flex", justifyContent: "center", transform: `scale(${popIn(t, logo + 0.3, 10)})` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20, background: "#B0D724", color: "#031124", fontFamily: "Montserrat, sans-serif", fontWeight: 800, fontSize: 54, padding: "14px 40px", borderRadius: 28, boxShadow: "0 12px 30px rgba(0,0,0,.45)" }}>
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#031124" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>
          04252 9384343
        </div>
      </div>
      <div style={{ position: "absolute", left: 65, width: 853, top: 1335, display: "flex", justifyContent: "center", transform: `scale(${Math.min(1.03, popIn(t, logo + 0.5, 16))})` }}>
        <div style={{ background: "#fff", color: "#031124", fontFamily: "Montserrat, sans-serif", fontWeight: 800, fontSize: 35, padding: "14px 30px", whiteSpace: "nowrap", borderRadius: 24, boxShadow: "0 12px 30px rgba(0,0,0,.45)" }}>Am Bürgerpark 6, Bruchhausen-Vilsen</div>
      </div>
      <div style={{ position: "absolute", left: 65, top: 1412, fontFamily: "Montserrat, sans-serif", fontWeight: 600, fontSize: 24, color: "rgba(255,255,255,.75)" }}>© OpenStreetMap</div>
    </AbsoluteFill>
  );
};
