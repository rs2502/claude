import "./fonts";
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";

/* Shared kit of the "Wolli erklärt" reels: Wolli, the morphing question mark, the spoken words, end card, sound.
   All times are voice seconds (v); video time = v + VO. A reel passes its plan and draws its own hero object. */
export const FPS = 30, VO = 0.1;
export const RED = "#ED2937", LIME = "#B0D724", LINE = "#0b0b0b", TONGUE = "#EF4E48", BONE = "#F3E6C8", FLUID = "#43C6EE", SKIN = "#F4C7A4";
export const FONT = "Montserrat, sans-serif";
export const CX = 492; // centre of the safe zone (65..918)
export const HERO_Y = 790, WOLLI_Y = 1150;
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ease = Easing.out(Easing.cubic), io = Easing.inOut(Easing.cubic);
export const ramp = (v: number, a: number, b: number, e: (x: number) => number = ease) => interpolate(v, [a, b], [0, 1], { ...clamp, easing: e });
export const pop = (v: number, at: number, damping = 11) => (v < at ? 0 : spring({ frame: (v - at) * FPS, fps: FPS, config: { damping, stiffness: 170 } }));
/* ================= Wolli (same drawing and size as in WolliFull) ================= */
type Pose = { l1: number; l2: number; r1: number; r2: number; lean: number };
const P = {
  idle: { l1: 20, l2: 10, r1: 20, r2: 10, lean: 0 },
  shrug: { l1: 75, l2: 55, r1: 75, r2: 55, lean: 0 },
  think: { l1: 20, l2: 10, r1: 45, r2: 115, lean: -5 },
  no: { l1: 60, l2: -110, r1: 60, r2: -110, lean: 0 },
  up: { l1: 140, l2: 10, r1: 140, r2: 10, lean: 0 },
  present: { l1: 20, l2: 10, r1: 120, r2: 20, lean: 4 },
  grip: { l1: 118, l2: 32, r1: 118, r2: 32, lean: 0 },
  pull: { l1: 100, l2: 12, r1: 100, r2: 12, lean: 0 },
  jump: { l1: 150, l2: 0, r1: 150, r2: 0, lean: 0 },
  pointL: { l1: 125, l2: 20, r1: 25, r2: 10, lean: -4 },
  open: { l1: 115, l2: 0, r1: 115, r2: 0, lean: 0 },
  side: { l1: 6, l2: 4, r1: 6, r2: 4, lean: 0 }, // arms down, fits next to the frame edge
  cheer: { l1: 168, l2: 4, r1: 168, r2: 4, lean: 0 },
  fling: { l1: 6, l2: 4, r1: 168, r2: 4, lean: 0 },
  wave: { l1: 25, l2: 10, r1: 145, r2: 25, lean: 0 },
} satisfies Record<string, Pose>;
export type Foot = { dy: number; rot: number };
export type Spot = { x: number; y: number; lean?: number; feet?: [Foot, Foot] };
export type Reach = { side: 1 | -1; x: number; y: number; k: number }; // hand target in video pixels, k = 0..1 blend
/* Organic reels on Instagram and Facebook (1080x1920): top 14 %, bottom 25 % (name and caption), sides 6 %; the buttons only cover the lower right */
export const SAFE = { top: 269, bottom: 480, left: 65, right: 65 };
export const BUTTONS = { left: 940, top: 900 };
/* compact layout: text and scene are centred on x = 540; world = X0 + K * X, Y0 + K * Y */
const K = 0.84, X0 = 540 - K * CX, Y0 = 236, TEXT = { transform: "translate(48.5px, 24px) scale(1.06)", transformOrigin: "491.5px 282px" };
export type Plan = {
  compact?: boolean; // scene and text centred, everything, Wolli's feet included, inside SAFE
  textDrop?: number; // extra space between the label and the words
  stage?: (v: number) => Spot; // where Wolli stands; default: centre, below the graphic
  reach?: (v: number) => Reach[];
  strain?: [number, number][]; // squeezed eyes and trembling
  mood?: [from: number, to: number, kind: "shock" | "pain"][]; // shock: big eyes, round mouth; pain: drooping lids, mouth pulled down (also while talking)
  seconds: number; logoAt: number; vo: string; mouth: number[];
  poses: [number, keyof typeof P][]; blinks: number[]; worry: [number, number][]; jumps: [at: number, dur: number, height: number][];
  phrases: Phrase[]; source?: { from: number; to: number; text: string; dx?: number }[]; // dx moves the line away from Wolli's feet
  whoosh: number[]; pops: number[]; cracks?: [number, number][]; hits: [at: number, dur: number, shake: number, zoom: number][];
};
const poseAt = (plan: Plan, v: number): Pose => {
  const POSES = plan.poses;
  let i = 0;
  while (i < POSES.length - 1 && POSES[i + 1][0] <= v) i++;
  const a = P[POSES[i][1]], n = POSES[i + 1];
  if (!n) return a;
  const k = interpolate(v, [n[0] - 0.2, n[0]], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) }), b = P[n[1]];
  const m = (x: keyof Pose) => a[x] + (b[x] - a[x]) * k;
  const fold = (x: "l1" | "r1") => (Math.abs(a[x] - b[x]) > 150 ? Math.sin(k * Math.PI) * 120 : 0); // arms fold on the way up instead of sweeping out of the frame
  return { l1: m("l1"), l2: m("l2") + fold("l1"), r1: m("r1"), r2: m("r2") + fold("r1"), lean: m("lean") };
};
export const wolliXY = (plan: Plan, v: number) => ({
  x: plan.stage ? plan.stage(v).x : CX + 48 * ramp(v, plan.logoAt - 0.3, plan.logoAt + 0.2, io),
  y: (plan.stage ? plan.stage(v).y : WOLLI_Y) - Math.sin(v * 2.2) * 3 - plan.jumps.reduce((a, [at, d, h]) => a + (v > at && v < at + d ? Math.sin(((v - at) / d) * Math.PI) * h : 0), 0),
});
const hand = (p: Pose, side: 1 | -1, extra = 0) => {
  const r = (d: number) => (d * Math.PI) / 180, a1 = (side < 0 ? p.l1 : p.r1) + extra, a2 = side < 0 ? p.l2 : p.r2;
  const sx = side * 134, ex = sx + side * Math.sin(r(a1)) * 78, ey = 20 + Math.cos(r(a1)) * 78;
  return { sx, ex, ey, hx: ex + side * Math.sin(r(a1 + a2)) * 70, hy: ey + Math.cos(r(a1 + a2)) * 70 };
};

/* two-bone arm: bends the elbow so that the hand lands on (or points at) the target */
const reachArm = (a: ReturnType<typeof hand>, q: Reach, x: number, y: number, lean: number) => {
  const c = Math.cos((-lean * Math.PI) / 180), s = Math.sin((-lean * Math.PI) / 180), dx = (q.x - x) / 0.92, dy = (q.y - y) / 0.92;
  const gx = dx * c - dy * s - a.sx, gy = dx * s + dy * c - 20, L = Math.hypot(gx, gy) || 1, d = Math.min(146, Math.max(30, L)), ux = gx / L, uy = gy / L;
  const m = (d * d + 78 * 78 - 70 * 70) / (2 * d), h = Math.sqrt(Math.max(0, 78 * 78 - m * m));
  let nx = -uy, ny = ux; if (ny < 0) { nx = -nx; ny = -ny; } // elbow hangs down
  const w = (p: number, t: number) => p + (t - p) * q.k;
  return { sx: a.sx, ex: w(a.ex, a.sx + ux * m + nx * h), ey: w(a.ey, 20 + uy * m + ny * h), hx: w(a.hx, a.sx + ux * d), hy: w(a.hy, 20 + uy * d) };
};

export const Wolli: React.FC<{ plan: Plan; v: number; frame: number; gear?: React.ReactNode }> = ({ plan, v, frame, gear }) => {
  const p = poseAt(plan, v), { x, y } = wolliXY(plan, v);
  const env = plan.mouth[frame - Math.round(VO * FPS)] ?? 0, talking = env > 0.09;
  const strain = !!plan.strain?.some(([a, b]) => v > a && v < b);
  const mood = plan.mood?.find(([a, b]) => v > a && v < b)?.[2];
  const lean = p.lean + (plan.stage?.(v).lean ?? 0) + (p.l2 < -100 ? Math.sin(v * 34) * 7 : 0) + (strain ? Math.sin(v * 46) * 1.1 : 0);
  const blink = plan.blinks.some((b) => v > b && v < b + 0.12), worried = plan.worry.some(([a, b]) => v > a && v < b);
  const arms = [hand(p, -1), hand(p, 1, v > plan.logoAt ? Math.sin(v * 13) * 14 : 0)];
  for (const q of plan.reach?.(v) ?? []) if (q.k > 0) { const i = q.side < 0 ? 0 : 1; arms[i] = reachArm(arms[i], q, x, y, lean); }
  const feet = plan.stage?.(v).feet ?? [{ dy: 0, rot: 0 }, { dy: 0, rot: 0 }];
  return (
    <g transform={`translate(${x} ${y}) scale(0.92) rotate(${lean})`}>
      {[-55, 55].map((lx, i) => (
        <g key={i}>
          <path d={`M${lx} 130 V${250 + feet[i].dy}`} stroke={LINE} strokeWidth={34} strokeLinecap="round" />
          <path d={`M${lx} 130 V${250 + feet[i].dy}`} stroke={LIME} strokeWidth={20} strokeLinecap="round" />
          <ellipse transform={`rotate(${feet[i].rot} ${lx} ${256 + feet[i].dy})`} cx={lx + (i ? 20 : -20)} cy={256 + feet[i].dy} rx={34} ry={16} fill={LIME} stroke={LINE} strokeWidth={8} />
        </g>
      ))}
      <rect x={-140} y={-140} width={280} height={280} rx={62} fill={LIME} stroke={LINE} strokeWidth={9} />
      {gear}
      {arms.map((a, i) => {
        const d = `M${a.sx} 20 L${a.ex} ${a.ey} L${a.hx} ${a.hy}`;
        return (
          <g key={i}>
            <path d={d} stroke={LINE} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={d} stroke={LIME} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={a.hx + (i ? -12 : 12)} cy={a.hy - 6} r={9} fill={LIME} stroke={LINE} strokeWidth={6} />
            <circle cx={a.hx} cy={a.hy} r={20} fill={LIME} stroke={LINE} strokeWidth={7} />
          </g>
        );
      })}
      {[-42, 42].map((ex, i) => (
        strain ? <path key={i} d={i ? "M56 -32 L32 -20 L56 -8" : "M-56 -32 L-32 -20 L-56 -8"} stroke={LINE} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          : blink ? <path key={i} d={`M${ex - 13} -20 Q${ex} -12 ${ex + 13} -20`} stroke={LINE} strokeWidth={7} fill="none" strokeLinecap="round" />
          : <g key={i}><circle cx={ex} cy={-20} r={mood === "shock" ? 19 : mood === "pain" ? 15 : worried ? 10 : 12} fill={LINE} />
            {mood === "pain" && <path transform={`translate(${ex} -20) scale(${i ? 1 : -1} 1)`} d="M-18 -18 L18 -18 L18 3 Z" fill={LIME} />}</g>))}
      {mood === "shock" ? <g><ellipse cx={0} cy={54} rx={15 + env * 7} ry={17 + env * 15} fill={LINE} /><ellipse cx={0} cy={63 + env * 10} rx={8 + env * 4} ry={5 + env * 3} fill={TONGUE} /></g>
        : mood === "pain" ? (talking
          ? <g transform="translate(0 32)"><path d={`M-32 ${16 + env * 28} Q-30 0 0 0 Q30 0 32 ${16 + env * 28} Q0 ${8 + env * 24} -32 ${16 + env * 28} Z`} fill={LINE} stroke={LINE} strokeWidth={8} strokeLinejoin="round" /></g>
          : <path d="M-30 56 Q-20 38 -8 46 Q2 53 12 43 Q22 36 30 54" stroke={LINE} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />)
        : worried && !talking
        ? <path d="M-20 48 Q0 36 20 48" stroke={LINE} strokeWidth={8} fill="none" strokeLinecap="round" />
        : (() => {
          const o = talking ? 14 + env * 30 : 22, h = talking ? 30 + env * 6 : 32;
          return <g transform="translate(0 30)">
            <path d={`M${-h} 0 L${h} 0 Q${h - 2} ${o * 1.25} 0 ${o * 1.25} Q${-h + 2} ${o * 1.25} ${-h} 0 Z`} fill={LINE} stroke={LINE} strokeWidth={4} strokeLinejoin="round" />
            <ellipse cx={0} cy={o * 0.95} rx={h * 0.55} ry={Math.max(4, o * 0.3)} fill={TONGUE} />
          </g>;
        })()}
    </g>
  );
};

/* Wolli changes his place with little hops: start x, then [from, to, x]. Ground = WOLLI_Y. */
export const hopTo = (v: number, start: number, moves: [from: number, to: number, x: number][]): { x: number; y: number; feet: [Foot, Foot] } => {
  let x = start, hop = 0, tr = 0;
  for (const [a, b, to] of moves) { if (v < a) break; const k = ramp(v, a, b, io), from = x; x = from + (to - from) * k; if (v < b && Math.abs(to - from) > 100) { tr = Math.sin(k * Math.PI * 3); hop = Math.abs(tr) * 34; } }
  return { x, y: WOLLI_Y - hop, feet: [{ dy: -Math.max(0, tr) * 26, rot: 0 }, { dy: Math.min(0, tr) * 26, rot: 0 }] };
};
/* 0 -> 1 at a, back to 0 at b */
export const win = (v: number, a: number, b: number, e = 0.2) => ramp(v, a, a + e, io) * (1 - ramp(v, b, b + e, io));
/* draws in scene pixels instead of relative to the old hero centre */
export const Scene: React.FC<{ children: React.ReactNode }> = ({ children }) => <g transform={`translate(${-CX} ${-HERO_Y})`}>{children}</g>;
export const At: React.FC<{ x: number; y: number; s?: number; rot?: number; children: React.ReactNode }> = ({ x, y, s = 1, rot = 0, children }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>{children}</g>;

/* ================= the question mark: one tube that morphs ================= */
export type Pt = [number, number];
const N = 90;
export const resample = (pts: Pt[]): Pt[] => {
  const acc = [0];
  for (let i = 1; i < pts.length; i++) acc.push(acc[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return Array.from({ length: N }, (_, k) => {
    const d = (k / (N - 1)) * acc[acc.length - 1];
    let i = 1;
    while (i < pts.length - 1 && acc[i] < d) i++;
    const f = (d - acc[i - 1]) / (acc[i] - acc[i - 1] || 1);
    return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f] as Pt;
  });
};
export const bez = (a: Pt, b: Pt, c: Pt, d: Pt): Pt[] => Array.from({ length: 40 }, (_, i) => {
  const t = i / 39, u = 1 - t;
  return [0, 1].map((k) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]) as Pt;
});
export const arc = (cx: number, cy: number, r: number, from: number): Pt[] => Array.from({ length: 80 }, (_, i) => {
  const a = ((from + (i / 79) * 360) * Math.PI) / 180;
  return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as Pt;
});
export const SHAPE = {
  q: resample([...bez([-95, -85], [-95, -205], [105, -210], [105, -85]), ...bez([105, -85], [105, -5], [0, -5], [0, 85])]),
  line: resample([[-300, 0], [300, 0]]),
  ring: resample(arc(0, 0, 165, -90)),
  lens: resample([...arc(0, 0, 120, 45), [215, 215]]),
  check: resample([[-130, 15], [-40, 105], [140, -105]]),
};
export const mix = (a: Pt[], b: Pt[], k: number) => a.map((p, i) => [p[0] + (b[i][0] - p[0]) * k, p[1] + (b[i][1] - p[1]) * k] as Pt);
export const Tube: React.FC<{ pts: Pt[]; color: string; w?: number }> = ({ pts, color, w = 52 }) => {
  const d = "M" + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("L");
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={LINE} strokeWidth={w + 18} /><path d={d} stroke={color} strokeWidth={w} />
    <path d={d} stroke="#fff" opacity={0.38} strokeWidth={w * 0.18} transform={`translate(${-w * 0.17} ${-w * 0.17})`} />
  </g>;
};
export const Dot: React.FC<{ s: number; color: string }> = ({ s, color }) => <g transform={`translate(0 160) scale(${s})`}><circle r={33} fill={color} stroke={LINE} strokeWidth={9} /><circle cx={-9} cy={-10} r={7} fill="#fff" opacity={0.5} /></g>;
export const Bubble: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => r < 0.5 ? null : (
  <g transform={`translate(${x} ${y})`}><circle r={r} fill="#CFF2FF" fillOpacity={0.55} stroke="#EFFBFF" strokeWidth={Math.max(2.5, r * 0.09)} /><path d={`M${-r * 0.6} ${-r * 0.15} Q${-r * 0.5} ${-r * 0.6} ${-r * 0.1} ${-r * 0.64}`} stroke="#fff" strokeWidth={Math.max(3, r * 0.15)} fill="none" strokeLinecap="round" /></g>
);
export const rnd = (i: number, k = 1) => { const x = Math.sin(i * 127.1 * k + 31.7 * k) * 43758.5453; return x - Math.floor(x); };

export const Cross: React.FC<{ v: number; at: number }> = ({ v, at }) => <g fill="none" strokeLinecap="round">{["M-150 -140 L150 140", "M150 -140 L-150 140"].map((d, i) => {
  const o = 1 - ramp(v, at + i * 0.12, at + 0.16 + i * 0.12);
  return o < 1 && <g key={i}><path d={d} stroke={LINE} strokeWidth={52} pathLength={1} strokeDasharray="1 2" strokeDashoffset={o} /><path d={d} stroke={RED} strokeWidth={34} pathLength={1} strokeDasharray="1 2" strokeDashoffset={o} /></g>;
})}</g>;

export const Chip: React.FC<{ x: number; y: number; s: number; text: string; bg: string; color: string }> = ({ x, y, s, text, bg, color }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-88} y={-31} width={176} height={62} rx={31} fill={bg} stroke={LINE} strokeWidth={6} /><text textAnchor="middle" y={12} fontFamily={FONT} fontWeight={800} fontSize={35} fill={color}>{text}</text></g>
);
/* ================= words: everything spoken, word by word ================= */
type W = [text: string, at: number, kind?: "b" | "r"]; // b = big white, r = big red
export type Phrase = { align?: "left" | "center"; from: number; to: number; gap?: number; // gap = extra space between the lines
  lines: { size: number; words: W[] }[] };
const S = 50;
const Words: React.FC<{ plan: Plan; v: number }> = ({ plan, v }) => {
  const ph = plan.phrases.find((p) => v >= p.from && v < p.to);
  if (!ph) return null;
  const out = ramp(v, ph.to - 0.1, ph.to, Easing.in(Easing.quad));
  return <div style={{ position: "absolute", left: 65, width: 853, top: 352 + (plan.textDrop ?? 0), textAlign: ph.align ?? "center", paddingLeft: ph.align === "left" ? 18 : 0, opacity: 1 - out, transform: `translateY(${-out * 24}px)`, fontFamily: FONT }}>
    {ph.lines.map((l, i) => <div key={i} style={{ whiteSpace: "nowrap", marginTop: i ? ph.gap ?? 0 : 0, height: l.size * 1.06, lineHeight: `${l.size * 1.06}px` }}>
      {l.words.map(([text, at, kind], j) => {
        const k = at < 0 ? 1 : ramp(v, at - 0.05, at + 0.13), s = at < 0 || !kind ? 1 : 0.7 + 0.3 * pop(v, at - 0.05, 10);
        return <span key={j} style={{ display: "inline-block", marginLeft: j ? "0.24em" : 0, fontSize: kind ? l.size : S, fontWeight: kind ? 900 : 600, letterSpacing: kind ? -l.size * 0.035 : 0, color: kind === "r" ? RED : "#fff",
          opacity: k, transform: `translateY(${(1 - k) * 26}px) scale(${s})`, textShadow: "0 4px 18px rgba(0,10,30,.85)" }}>{text}</span>;
      })}
    </div>)}
  </div>;
};

const EndCard: React.FC<{ v: number; LOGO_AT: number }> = ({ v, LOGO_AT }) => {
  const p = ramp(v, LOGO_AT, LOGO_AT + 0.45);
  if (p <= 0) return null;
  return <>
    <Img src={staticFile("logo-white.png")} style={{ position: "absolute", left: 260, top: 290, width: 560, opacity: p, transform: `scale(${0.9 + 0.1 * p})`, filter: "drop-shadow(0 6px 20px rgba(0,0,0,.5))" }} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 770, display: "flex", justifyContent: "center", transform: `scale(${pop(v, LOGO_AT + 0.6, 10)})` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20, background: LIME, color: "#031124", fontFamily: FONT, fontWeight: 800, fontSize: 54, padding: "16px 40px", borderRadius: 28, boxShadow: "0 12px 30px rgba(0,0,0,.35)" }}>
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#031124" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>
        04252 9384343
      </div>
    </div>
  </>;
};

const Sfx: React.FC<{ at: number; src: string; volume: number; frames?: number }> = ({ at, src, volume, frames = 20 }) => (
  <Sequence from={Math.max(0, Math.round((at + VO) * FPS))} durationInFrames={frames}><Audio src={staticFile(src)} volume={volume} /></Sequence>
);
export const Reel: React.FC<{ plan: Plan; guides?: boolean; behind?: (v: number) => React.ReactNode; hero: (v: number) => React.ReactNode; front?: (v: number) => React.ReactNode; gear?: (v: number) => React.ReactNode }> = ({ plan, guides, behind, hero, front, gear }) => {
  const frame = useCurrentFrame(), v = frame / FPS - VO, END = plan.seconds, LOGO_AT = plan.logoAt;
  const sum = (k: 2 | 3) => plan.hits.reduce((a, h) => a + (v >= h[0] && v < h[0] + h[1] ? (1 - (v - h[0]) / h[1]) * h[k] : 0), 0);
  const shake = sum(2), zoom = 1 + sum(3);
  return (
    <AbsoluteFill style={{ background: "#00102a" }}>
      <Audio loop src={staticFile("full-music.mp3")} volume={(f) => 0.16 * interpolate(f, [(END - 1.2) * FPS, END * FPS], [1, 0], clamp)} />
      <Sequence from={Math.round(VO * FPS)}><Audio src={staticFile(plan.vo)} /></Sequence>
      {plan.whoosh.map((s) => <Sfx key={s} at={s} src="sfx-whoosh.mp3" volume={0.14} />)}
      {plan.pops.map((s) => <Sfx key={s} at={s} src="sfx-pop.mp3" volume={0.35} frames={16} />)}
      {(plan.cracks ?? []).map(([s, vol]) => <Sfx key={s} at={s} src="sfx-crack.wav" volume={vol} frames={11} />)}
      <Sfx at={LOGO_AT} src="sfx-ding.mp3" volume={0.5} frames={16} />
      <AbsoluteFill style={{ transform: `translate(${Math.sin(frame * 2.3) * shake}px, ${Math.cos(frame * 3.1) * shake}px) scale(${zoom})`, transformOrigin: plan.compact ? `540px ${Y0 + K * HERO_Y}px` : `${CX}px ${HERO_Y}px` }}>
        <Img src={staticFile("bg-v2.jpg")} style={{ position: "absolute", ...(plan.compact ? { width: 1427, height: 2538, top: -448 } : { width: 1220, height: 2169, top: -185 }), left: plan.compact ? -46 : -10 + 48 * ramp(v, LOGO_AT - 0.3, LOGO_AT + 0.2, io) }} />
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><g transform={plan.compact ? `translate(${X0} ${Y0}) scale(${K})` : undefined}>{behind?.(v)}<g transform={`translate(${CX} ${HERO_Y})`}>{hero(v)}</g><Wolli plan={plan} v={v} frame={frame} gear={gear?.(v)} />{front?.(v)}</g></svg>
      </AbsoluteFill>
      <AbsoluteFill style={plan.compact ? TEXT : undefined}>
      <div style={{ position: "absolute", left: 65, width: 853, top: 282, display: "flex", justifyContent: "center", opacity: 1 - ramp(v, LOGO_AT - 0.3, LOGO_AT - 0.1) }}>
        <div style={{ background: RED, color: "#fff", fontFamily: FONT, fontWeight: 800, fontSize: 34, padding: "6px 24px", borderRadius: 30 }}>WOLLI ERKLÄRT</div>
      </div>
      <Words plan={plan} v={v} />
      </AbsoluteFill>
      {plan.source?.map((q) => v > q.from && v < q.to && <div key={q.text} style={{ position: "absolute", left: (plan.compact ? 113.5 : 65) + (q.dx ?? 0), width: 853, top: plan.compact ? 1371 : 1412, textAlign: "center", fontFamily: FONT, fontWeight: 600, fontSize: 24, lineHeight: 1, color: plan.compact ? "#fff" : "rgba(255,255,255,.75)" }}>{q.text}</div>)}
      <AbsoluteFill style={plan.compact ? { transform: "translateY(70px)" } : undefined}><EndCard v={v} LOGO_AT={LOGO_AT} /></AbsoluteFill>
      {guides && <div style={{ position: "absolute", left: SAFE.left, top: SAFE.top, width: 1080 - SAFE.left - SAFE.right, height: 1920 - SAFE.top - SAFE.bottom, outline: "3px dashed yellow" }} />}
      {guides && <div style={{ position: "absolute", left: BUTTONS.left, top: BUTTONS.top, right: 0, bottom: 200, outline: "3px dashed red" }} />}
    </AbsoluteFill>
  );
};
