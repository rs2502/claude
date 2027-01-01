import "./fonts";
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import mouth from "./frage-mouth.json";

/* "Wolli erklärt": one question per reel. The question mark on Wolli's head turns into whatever the answer needs.
   All times below are voice seconds (v); video time = v + VO. */
const FPS = 30, VO = 0.1;
export const FRAGE_FRAMES = 1020;
const END = FRAGE_FRAMES / FPS;
const RED = "#ED2937", LIME = "#B0D724", LINE = "#0b0b0b", TONGUE = "#EF4E48", BONE = "#F3E6C8", FLUID = "#43C6EE", SKIN = "#F4C7A4";
const FONT = "Montserrat, sans-serif";
const CX = 492; // centre of the safe zone (65..918)
const HERO_Y = 790, WOLLI_Y = 1150;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic), io = Easing.inOut(Easing.cubic);
const ramp = (v: number, a: number, b: number, e: (x: number) => number = ease) => interpolate(v, [a, b], [0, 1], { ...clamp, easing: e });
const pop = (v: number, at: number, damping = 11) => (v < at ? 0 : spring({ frame: (v - at) * FPS, fps: FPS, config: { damping, stiffness: 170 } }));
const LOGO_AT = 30.2;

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
  wave: { l1: 25, l2: 10, r1: 145, r2: 25, lean: 0 },
} satisfies Record<string, Pose>;
const POSES: [number, keyof typeof P][] = [
  [-1, "shrug"], [1.95, "think"], [4.9, "no"], [5.75, "idle"], [7.7, "up"], [8.45, "present"], [10.2, "grip"], [10.95, "pull"],
  [13.84, "jump"], [14.7, "idle"], [15.5, "think"], [16.45, "present"], [17.75, "pointL"], [21.1, "shrug"], [22.3, "up"],
  [23.8, "think"], [26.2, "present"], [27.6, "open"], [30.2, "wave"],
];
const poseAt = (v: number): Pose => {
  let i = 0;
  while (i < POSES.length - 1 && POSES[i + 1][0] <= v) i++;
  const a = P[POSES[i][1]], n = POSES[i + 1];
  if (!n) return a;
  const k = interpolate(v, [n[0] - 0.2, n[0]], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) }), b = P[n[1]];
  const m = (x: keyof Pose) => a[x] + (b[x] - a[x]) * k;
  return { l1: m("l1"), l2: m("l2"), r1: m("r1"), r2: m("r2"), lean: m("lean") };
};
const BLINKS = [1.5, 4.3, 7.0, 9.4, 12.2, 15.2, 18.2, 20.6, 24.4, 27.0, 29.4, 32.2];
const WORRY: [number, number][] = [[2.0, 4.85], [23.8, 26.1]];
const jumpH = (v: number) => (v > 13.84 && v < 14.34 ? Math.sin(((v - 13.84) / 0.5) * Math.PI) * 42 : 0) + (v > 22.3 && v < 22.7 ? Math.sin(((v - 22.3) / 0.4) * Math.PI) * 24 : 0);
const wolliXY = (v: number) => ({ x: CX + 48 * ramp(v, LOGO_AT - 0.3, LOGO_AT + 0.2, io), y: WOLLI_Y - jumpH(v) - Math.sin(v * 2.2) * 3 });
const hand = (p: Pose, side: 1 | -1, extra = 0) => {
  const r = (d: number) => (d * Math.PI) / 180, a1 = (side < 0 ? p.l1 : p.r1) + extra, a2 = side < 0 ? p.l2 : p.r2;
  const sx = side * 134, ex = sx + side * Math.sin(r(a1)) * 78, ey = 20 + Math.cos(r(a1)) * 78;
  return { sx, ex, ey, hx: ex + side * Math.sin(r(a1 + a2)) * 70, hy: ey + Math.cos(r(a1 + a2)) * 70 };
};

const Wolli: React.FC<{ v: number; frame: number }> = ({ v, frame }) => {
  const p = poseAt(v), { x, y } = wolliXY(v);
  const env = (mouth as number[])[frame - Math.round(VO * FPS)] ?? 0, talking = env > 0.09;
  const shake = v > 4.9 && v < 5.6 ? Math.sin(v * 34) * 7 : 0;
  const strain = v > 10.9 && v < 13.84;
  const lean = p.lean + shake + (strain ? Math.sin(v * 46) * 1.1 : 0);
  const blink = BLINKS.some((b) => v > b && v < b + 0.12), worried = WORRY.some(([a, b]) => v > a && v < b);
  const arms = [hand(p, -1), hand(p, 1, v > 30.2 ? Math.sin(v * 13) * 14 : 0)];
  const doc = pop(v, 17.72, 12) * (1 - ramp(v, 23.6, 23.8));
  return (
    <g transform={`translate(${x} ${y}) scale(0.92) rotate(${lean})`}>
      {[-55, 55].map((lx, i) => (
        <g key={i}>
          <path d={`M${lx} 130 V250`} stroke={LINE} strokeWidth={34} strokeLinecap="round" />
          <path d={`M${lx} 130 V250`} stroke={LIME} strokeWidth={20} strokeLinecap="round" />
          <ellipse cx={lx + (i ? 20 : -20)} cy={256} rx={34} ry={16} fill={LIME} stroke={LINE} strokeWidth={8} />
        </g>
      ))}
      <rect x={-140} y={-140} width={280} height={280} rx={62} fill={LIME} stroke={LINE} strokeWidth={9} />
      {doc > 0.01 && (
        <g>
          <path d="M-138 -84 Q0 -104 138 -84" stroke={LINE} strokeWidth={26} fill="none" opacity={Math.min(1, doc)} />
          <g transform={`translate(0 -98) scale(${doc})`}><circle r={34} fill="#E8EEF4" stroke={LINE} strokeWidth={8} /><circle r={9} fill={LINE} /><path d="M-18 -10 Q-12 -20 -2 -22" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" /></g>
        </g>
      )}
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
      {[-42, 42].map((ex, i) => (strain
        ? <path key={i} d={i ? "M56 -32 L32 -20 L56 -8" : "M-56 -32 L-32 -20 L-56 -8"} stroke={LINE} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        : blink ? <path key={i} d={`M${ex - 13} -20 Q${ex} -12 ${ex + 13} -20`} stroke={LINE} strokeWidth={7} fill="none" strokeLinecap="round" />
          : <circle key={i} cx={ex} cy={-20} r={worried ? 10 : 12} fill={LINE} />))}
      {worried && !talking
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

/* ================= the question mark: one tube that morphs ================= */
type Pt = [number, number];
const N = 90;
const resample = (pts: Pt[]): Pt[] => {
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
const bez = (a: Pt, b: Pt, c: Pt, d: Pt): Pt[] => Array.from({ length: 40 }, (_, i) => {
  const t = i / 39, u = 1 - t;
  return [0, 1].map((k) => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k]) as Pt;
});
const arc = (cx: number, cy: number, r: number, from: number): Pt[] => Array.from({ length: 80 }, (_, i) => {
  const a = ((from + (i / 79) * 360) * Math.PI) / 180;
  return [cx + Math.cos(a) * r, cy + Math.sin(a) * r] as Pt;
});
const SHAPE = {
  q: resample([...bez([-95, -85], [-95, -205], [105, -210], [105, -85]), ...bez([105, -85], [105, -5], [0, -5], [0, 85])]),
  line: resample([[-300, 0], [300, 0]]),
  ring: resample(arc(0, 0, 165, -90)),
  lens: resample([...arc(0, 0, 120, 45), [215, 215]]),
  check: resample([[-130, 15], [-40, 105], [140, -105]]),
};
const mix = (a: Pt[], b: Pt[], k: number) => a.map((p, i) => [p[0] + (b[i][0] - p[0]) * k, p[1] + (b[i][1] - p[1]) * k] as Pt);
const Tube: React.FC<{ pts: Pt[]; color: string; w?: number }> = ({ pts, color, w = 52 }) => {
  const d = "M" + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("L");
  return <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={LINE} strokeWidth={w + 18} /><path d={d} stroke={color} strokeWidth={w} />
    <path d={d} stroke="#fff" opacity={0.38} strokeWidth={w * 0.18} transform={`translate(${-w * 0.17} ${-w * 0.17})`} />
  </g>;
};
const Dot: React.FC<{ s: number; color: string }> = ({ s, color }) => <g transform={`translate(0 160) scale(${s})`}><circle r={33} fill={color} stroke={LINE} strokeWidth={9} /><circle cx={-9} cy={-10} r={7} fill="#fff" opacity={0.5} /></g>;
const Bubble: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => r < 0.5 ? null : (
  <g transform={`translate(${x} ${y})`}><circle r={r} fill="#CFF2FF" fillOpacity={0.55} stroke="#EFFBFF" strokeWidth={Math.max(2.5, r * 0.09)} /><path d={`M${-r * 0.6} ${-r * 0.15} Q${-r * 0.5} ${-r * 0.6} ${-r * 0.1} ${-r * 0.64}`} stroke="#fff" strokeWidth={Math.max(3, r * 0.15)} fill="none" strokeLinecap="round" /></g>
);
const rnd = (i: number, k = 1) => { const x = Math.sin(i * 127.1 * k + 31.7 * k) * 43758.5453; return x - Math.floor(x); };

/* ================= the joint ================= */
const Bone: React.FC<{ side: 1 | -1; gap: number; red?: number }> = ({ side, gap, red = 0 }) => (
  <g transform={`translate(${(side * gap) / 2} 0) scale(${-side} 1)`}>
    <path d="M-310 -40 L-150 -40 C-115 -40 -112 -84 -68 -84 C-20 -84 0 -46 0 0 C0 46 -20 84 -68 84 C-112 84 -115 40 -150 40 L-310 40 Q-327 40 -327 24 L-327 -24 Q-327 -40 -310 -40 Z" fill={BONE} stroke={LINE} strokeWidth={10} strokeLinejoin="round" />
    <path d="M-38 -74 C-10 -60 -2 -30 -2 0 C-2 30 -10 60 -38 74 C-22 40 -22 -40 -38 -74 Z" fill={red > 0 ? RED : "#9CCBE6"} opacity={red > 0 ? red : 1} />
    <path d="M-300 -20 L-165 -20" stroke="#fff" strokeWidth={9} opacity={0.6} strokeLinecap="round" />
  </g>
);
const Joint: React.FC<{ v: number }> = ({ v }) => {
  const grind = v < 5.8;
  const gap = grind ? 4 : v < 23.7 ? interpolate(v, [10.9, 12.4], [30, 76], { ...clamp, easing: io }) : 30;
  const sick = v > 23.7;
  const rub = grind && v > 3.2 && v < 4.85 ? Math.sin(v * 26) * 13 : 0;
  const fluid = grind ? 0 : sick ? 1 : ramp(v, 9.0, 10.0, io);
  const pain = sick ? 0.55 + 0.35 * Math.sin(v * 9) : 0;
  const swell = sick ? 1 + 0.32 * ramp(v, 25.1, 25.9, io) : 1;
  const bub = pop(v, 12.3, 9) * 46;
  return <g>
    {sick && <ellipse rx={190 * swell} ry={134 * swell} fill={RED} opacity={pain * 0.4} />}
    {!grind && <ellipse rx={(118 + gap / 2) * swell} ry={124 * swell} fill={sick ? "#F58A80" : FLUID} fillOpacity={0.24} stroke={sick ? "#FF9C93" : "#8FE0FA"} strokeWidth={7} />}
    {!grind && <clipPath id="cap"><rect x={-240} y={170 - 340 * fluid} width={480} height={360} /></clipPath>}
    {!grind && <g clipPath="url(#cap)"><ellipse rx={(114 + gap / 2) * swell} ry={120 * swell} fill={sick ? "#F2665C" : FLUID} opacity={0.72} /></g>}
    <g transform={`translate(0 ${rub})`}><Bone side={-1} gap={gap} red={grind || sick ? 0.9 : 0} /></g>
    <g transform={`translate(0 ${-rub})`}><Bone side={1} gap={gap} red={grind || sick ? 0.9 : 0} /></g>
    {!grind && !sick && <Bubble x={0} y={0} r={bub} />}
    {!grind && !sick && v > 12.3 && [0, 1, 2, 3].map((i) => <Bubble key={i} x={(rnd(i) - 0.5) * 60} y={(i % 2 ? 1 : -1) * (62 + rnd(i, 2) * 30)} r={pop(v, 12.45 + i * 0.1) * (7 + rnd(i, 3) * 7)} />)}
    {grind && rub !== 0 && [0, 1, 2, 3, 4, 5].map((i) => { const k = (v * 3 + i / 6) % 1, a = (i / 6) * Math.PI * 2 + 0.5; return <path key={i} d={`M${Math.cos(a) * (100 + k * 50)} ${Math.sin(a) * (110 + k * 30)} l${Math.cos(a) * 22} ${Math.sin(a) * 22}`} stroke={RED} strokeWidth={9} strokeLinecap="round" opacity={1 - k} />; })}
  </g>;
};
const Cross: React.FC<{ v: number; at: number }> = ({ v, at }) => <g fill="none" strokeLinecap="round">{["M-150 -140 L150 140", "M150 -140 L-150 140"].map((d, i) => {
  const o = 1 - ramp(v, at + i * 0.12, at + 0.16 + i * 0.12);
  return o < 1 && <g key={i}><path d={d} stroke={LINE} strokeWidth={52} pathLength={1} strokeDasharray="1 2" strokeDashoffset={o} /><path d={d} stroke={RED} strokeWidth={34} pathLength={1} strokeDasharray="1 2" strokeDashoffset={o} /></g>;
})}</g>;

/* ================= hands ================= */
const Hand: React.FC<{ flip?: boolean; bend?: number }> = ({ flip, bend = 0 }) => {
  const f = [[-54, -26, -66, -112], [-18, -34, -21, -142], [18, -34, 22, -134], [53, -24, 64, -100]];
  const lines = [...f.map(([a, b, c, d], i) => `M${a} ${b} L${c + (i === 1 ? bend : 0)} ${d + Math.abs(i === 1 ? bend * 0.6 : 0)}`), "M52 52 L112 2"];
  return <g transform={flip ? "scale(-1 1)" : undefined} strokeLinecap="round" fill="none">
    {lines.map((d) => <path key={d} d={d} stroke={LINE} strokeWidth={50} />)}
    <rect x={-76} y={-46} width={152} height={144} rx={46} fill={SKIN} stroke={LINE} strokeWidth={18} />
    {lines.map((d) => <path key={"f" + d} d={d} stroke={SKIN} strokeWidth={32} />)}
    <rect x={-70} y={-40} width={140} height={132} rx={42} fill={SKIN} />
    <path d="M-38 22 Q0 40 34 20" stroke="#D99C74" strokeWidth={6} />
  </g>;
};
const Chip: React.FC<{ x: number; y: number; s: number; text: string; bg: string; color: string }> = ({ x, y, s, text, bg, color }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-88} y={-31} width={176} height={62} rx={31} fill={bg} stroke={LINE} strokeWidth={6} /><text textAnchor="middle" y={12} fontFamily={FONT} fontWeight={800} fontSize={35} fill={color}>{text}</text></g>
);
const Hands: React.FC<{ v: number }> = ({ v }) => {
  const year = Math.round(interpolate(v, [18.35, 20.9], [1, 50], clamp));
  const cracking = v > 18.3 && v < 21.0, beat = (v * 3.2) % 1;
  const ok = (i: number) => pop(v, 22.35 + i * 0.2, 9);
  return <>{[-1, 1].map((side, i) => {
    const s = pop(v, i ? 17.95 : 17.8, 12);
    return <g key={side} transform={`translate(${side * 185} 20) scale(${0.85 * s})`}>
      <Hand flip={side > 0} bend={!i && cracking ? Math.sin(beat * Math.PI) * 26 : 0} />
      {!i && cracking && [-60, -25, 10].map((a) => <path key={a} d={`M${-21 + Math.sin((a * Math.PI) / 180) * 42} ${-142 - Math.cos((a * Math.PI) / 180) * 42} l${Math.sin((a * Math.PI) / 180) * 24} ${-Math.cos((a * Math.PI) / 180) * 24}`} stroke={RED} strokeWidth={9} strokeLinecap="round" opacity={1 - beat} />)}
      <Chip x={0} y={148} s={pop(v, 18.4 + i * 0.95)} text={i ? "nie" : `Jahr ${year}`} bg={i ? "#fff" : RED} color={i ? LINE : "#fff"} />
      <g transform={`translate(0 26) scale(${ok(i)})`}><circle r={52} fill={LIME} stroke={LINE} strokeWidth={9} /><path d="M-22 2 L-6 19 L24 -16" stroke={LINE} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
    </g>;
  })}</>;
};

/* ================= hero: which object is on stage ================= */
const Hero: React.FC<{ v: number }> = ({ v }) => {
  const head = wolliXY(v).y - WOLLI_Y;
  const wob = Math.sin(v * 3) * 4;
  const toLine = ramp(v, 2.55, 3.0, io);
  const show = (a: number, b: number) => v >= a && v < b;
  return (
    <g transform={`translate(${CX} ${HERO_Y})`}>
      {show(-1, 3.1) && <g transform={`translate(0 ${head * (1 - toLine)}) rotate(${wob * (1 - toLine)} 0 190) translate(0 ${19 * (1 - toLine)}) scale(${0.9 + 0.1 * toLine})`} opacity={1 - ramp(v, 3.0, 3.1)}>
        <Tube pts={mix(SHAPE.q, SHAPE.line, toLine)} color={toLine > 0.5 ? BONE : RED} w={52 + toLine * 20} /><Dot s={1 - ramp(v, 2.45, 2.65)} color={RED} />
      </g>}
      {show(2.9, 5.95) && <g opacity={ramp(v, 2.95, 3.1)} transform={`scale(${1 - ramp(v, 5.7, 5.95, Easing.in(Easing.cubic))})`}><Joint v={v} /><Cross v={v} at={4.9} /></g>}
      {/* a question mark made of gas */}
      {show(5.9, 8.75) && <g transform={`translate(0 ${head + 19}) scale(0.9)`}>{[...Array(32)].map((_, i) => {
        const q = i < 29 ? SHAPE.q[Math.round((i / 28) * (N - 1))] : ([(i - 30) * 16, 156 + (i % 2) * 12] as Pt);
        const k = ramp(v, 5.95 + i * 0.03, 6.75 + i * 0.03), out = ramp(v, 8.3 + rnd(i) * 0.1, 8.7, Easing.in(Easing.quad));
        const sx = (rnd(i, 2) - 0.5) * 620, sy = 230 + rnd(i, 3) * 80;
        return <g key={i} opacity={Math.min(1, k * 3) * (1 - out)}><Bubble x={sx + (q[0] - sx) * k + Math.sin(v * 4 + i) * 4} y={Math.min(185, sy + (q[1] - sy) * k) - out * 60 + Math.cos(v * 3 + i * 2) * 4} r={(17 + rnd(i, 4) * 15) * (v > 7.85 ? 1 + 0.18 * (1 - ramp(v, 7.9, 8.2)) : 1)} /></g>;
      })}</g>}
      {show(8.45, 14.6) && <g transform={`scale(${pop(v, 8.5, 13) * (1 - ramp(v, 14.35, 14.6, Easing.in(Easing.cubic)))})`}><Joint v={v} /></g>}
      {/* the crack */}
      {show(13.84, 14.55) && <g opacity={1 - ramp(v, 14.2, 14.55)}>{[...Array(14)].map((_, i) => { const a = (i / 14) * Math.PI * 2, k = ramp(v, 13.84, 14.25), r = 130 + k * (i % 2 ? 90 : 60); return <path key={i} d={`M${Math.cos(a) * r * 1.25} ${Math.sin(a) * r * 0.78} l${Math.cos(a) * 50 * (1 - k * 0.5)} ${Math.sin(a) * 36 * (1 - k * 0.5)}`} stroke={i % 2 ? RED : "#fff"} strokeWidth={15} strokeLinecap="round" />; })}</g>}
      {/* timer */}
      {show(14.6, 17.8) && (() => {
        const k = ramp(v, 14.95, 15.4, io), sweep = ramp(v, 16.1, 17.2, io) * 120, h = (d: number, r: number) => `${Math.sin((d * Math.PI) / 180) * r} ${-Math.cos((d * Math.PI) / 180) * r}`;
        return <g transform={`translate(0 ${head * (1 - k)}) scale(${0.92 * pop(v, 14.62, 13) * (1 - ramp(v, 17.5, 17.78, Easing.in(Easing.cubic)))})`}>
          <circle r={165} fill="#fff" opacity={ramp(k, 0.88, 1)} />
          {sweep > 1 && <path d={`M0 0 L0 -138 A138 138 0 0 1 ${h(sweep, 138)} Z`} fill={LIME} />}
          {k > 0.95 && [...Array(12)].map((_, i) => <path key={i} d={`M${h(i * 30, 112)} L${h(i * 30, 130)}`} stroke={LINE} strokeWidth={i % 3 ? 6 : 11} strokeLinecap="round" />)}
          <Tube pts={mix(SHAPE.q, SHAPE.ring, k)} color={RED} w={52 - 16 * k} /><Dot s={1 - ramp(v, 14.9, 15.1)} color={RED} />
          {k > 0.95 && <><path d={`M0 0 L${h(sweep, 102)}`} stroke={LINE} strokeWidth={14} strokeLinecap="round" /><circle r={14} fill={LINE} /></>}
        </g>;
      })()}
      {show(17.75, 23.8) && <g opacity={1 - ramp(v, 23.6, 23.8)}><Hands v={v} /></g>}
      {show(23.7, 27.7) && <g transform={`scale(${pop(v, 23.72, 13) * (1 - ramp(v, 27.4, 27.65, Easing.in(Easing.cubic)))})`}><Joint v={v} /></g>}
      {/* magnifier -> tick */}
      {show(26.1, 30.3) && (() => {
        const inn = ramp(v, 26.15, 26.6), k = ramp(v, 27.5, 27.95, io);
        return <g transform={`translate(${(1 - inn) * 420 + Math.sin(v * 5) * 14 * (1 - k)} ${(1 - inn) * -120}) scale(${(1 - ramp(v, 29.95, 30.25, Easing.in(Easing.cubic))) * (k > 0 ? 1 + 0.15 * k : 0.86)})`} opacity={inn}>
          <circle r={120} fill="#DDF4FF" opacity={0.28 * (1 - ramp(k, 0, 0.12))} /><Tube pts={mix(SHAPE.lens, SHAPE.check, k)} color={k > 0.5 ? LIME : RED} w={36 + 22 * k} />
        </g>;
      })()}
    </g>
  );
};
/* ropes from Wolli's hands to the bones while pulling */
const Ropes: React.FC<{ v: number }> = ({ v }) => {
  if (v < 10.2 || v > 13.9) return null;
  const p = poseAt(v), { x, y } = wolliXY(v), gap = interpolate(v, [10.9, 12.4], [30, 76], { ...clamp, easing: io }), o = ramp(v, 10.2, 10.35) * (1 - ramp(v, 13.8, 13.9));
  return <g opacity={o} fill="none" strokeLinecap="round">{([-1, 1] as const).map((s) => { const a = hand(p, s), d = `M${x + a.hx * 0.92} ${y + a.hy * 0.92} L${CX + s * (278 + gap / 2)} ${HERO_Y + 46}`;
    return <g key={s}><path d={d} stroke={LINE} strokeWidth={20} /><path d={d} stroke="#E0A458" strokeWidth={10} />
      <rect x={CX + s * (278 + gap / 2) - 13} y={HERO_Y - 48} width={26} height={96} rx={10} fill="#E0A458" stroke={LINE} strokeWidth={7} /></g>; })}</g>;
};

/* ================= words: everything spoken, word by word ================= */
type W = [text: string, at: number, kind?: "b" | "r"]; // b = big white, r = big red
type Phrase = { from: number; to: number; lines: { size: number; words: W[] }[] };
const S = 50;
const PHRASES: Phrase[] = [
  { from: -1, to: 1.95, lines: [{ size: 72, words: [["Warum", -1], ["knacken", -1, "b"], ["deine", -1]] }, { size: 134, words: [["GELENKE?", -1, "r"]] }] },
  { from: 1.95, to: 4.86, lines: [{ size: S, words: [["Viele", 2], ["denken:", 2.32], ["da", 3.04], ["reibt", 3.16]] }, { size: 92, words: [["KNOCHEN", 3.52, "b"]] }, { size: 92, words: [["AUF", 3.92, "b"], ["KNOCHEN", 4.12, "r"]] }] },
  { from: 4.86, to: 5.72, lines: [{ size: 168, words: [["FALSCH!", 4.88, "r"]] }] },
  { from: 5.72, to: 8.31, lines: [{ size: S, words: [["Beim", 5.73], ["typischen", 6.04]] }, { size: 82, words: [["Fingerknacken", 6.4, "b"]] }, { size: 100, words: [["ist", 7.2], ["es", 7.4], ["GAS.", 7.88, "r"]] }] },
  { from: 8.31, to: 10.15, lines: [{ size: S, words: [["In", 8.32], ["deinem", 8.44], ["Gelenk", 8.72], ["ist", 9.04]] }, { size: 104, words: [["Flüssigkeit.", 9.2, "r"]] }] },
  { from: 10.15, to: 11.27, lines: [{ size: S, words: [["Ziehst", 10.16], ["du", 10.37], ["es", 10.48]] }, { size: 100, words: [["auseinander,", 10.68, "b"]] }] },
  { from: 11.27, to: 13.53, lines: [{ size: S, words: [["entsteht", 11.28], ["blitzschnell", 11.72], ["eine", 12.32]] }, { size: 132, words: [["Gasblase.", 12.56, "r"]] }] },
  { from: 13.53, to: 14.62, lines: [{ size: S, words: [["Und", 13.54], ["es", 13.68]] }, { size: 156, words: [["KNACKT!", 13.84, "r"]] }] },
  { from: 14.62, to: 17.66, lines: [{ size: S, words: [["Danach", 14.64], ["ist", 15.04], ["erst", 15.16], ["mal", 15.36]] }, { size: 92, words: [["Pause:", 15.52, "b"]] }, { size: 98, words: [["rund", 16.21], ["20 Minuten.", 16.48, "r"]] }] },
  { from: 17.66, to: 21.1, lines: [{ size: S, words: [["Ein", 17.68], ["Arzt", 17.92], ["hat", 18.24]] }, { size: 84, words: [["50 Jahre", 18.44, "b"], ["lang", 19.2]] }, { size: 80, words: [["nur", 19.39], ["an", 19.52], ["einer Hand", 19.76, "r"]] }, { size: S, words: [["geknackt.", 20.32]] }] },
  { from: 21.1, to: 23.73, lines: [{ size: 96, words: [["Arthrose?", 21.12, "b"]] }, { size: 96, words: [["In", 22.08], ["KEINER", 22.32, "r"]] }, { size: S, words: [["der", 22.64], ["beiden", 22.76], ["Hände!", 23.25]] }] },
  { from: 23.73, to: 26.14, lines: [{ size: 90, words: [["Tut", 23.75], ["es", 23.92], ["weh,", 24.08, "r"]] }, { size: S, words: [["oder", 24.69], ["wird", 24.85], ["das", 25.04], ["Gelenk", 25.2]] }, { size: 96, words: [["dick?", 25.7, "r"]] }] },
  { from: 26.14, to: 27.53, lines: [{ size: S, words: [["Dann", 26.16], ["lass", 26.32], ["es", 26.48]] }, { size: 132, words: [["abklären.", 26.64, "b"]] }] },
  { from: 27.53, to: 30.1, lines: [{ size: S, words: [["Bei", 27.55], ["anhaltenden", 27.72], ["Beschwerden", 28.24]] }, { size: 96, words: [["helfen wir dir", 28.77, "b"]] }, { size: 96, words: [["gerne weiter.", 29.36, "r"]] }] },
];
const Words: React.FC<{ v: number }> = ({ v }) => {
  const ph = PHRASES.find((p) => v >= p.from && v < p.to);
  if (!ph) return null;
  const out = ramp(v, ph.to - 0.1, ph.to, Easing.in(Easing.quad));
  return <div style={{ position: "absolute", left: 65, width: 853, top: 352, textAlign: "center", opacity: 1 - out, transform: `translateY(${-out * 24}px)`, fontFamily: FONT }}>
    {ph.lines.map((l, i) => <div key={i} style={{ whiteSpace: "nowrap", height: l.size * 1.06, lineHeight: `${l.size * 1.06}px` }}>
      {l.words.map(([text, at, kind], j) => {
        const k = at < 0 ? 1 : ramp(v, at - 0.05, at + 0.13), s = at < 0 || !kind ? 1 : 0.7 + 0.3 * pop(v, at - 0.05, 10);
        return <span key={j} style={{ display: "inline-block", marginLeft: j ? "0.24em" : 0, fontSize: kind ? l.size : S, fontWeight: kind ? 900 : 600, letterSpacing: kind ? -l.size * 0.035 : 0, color: kind === "r" ? RED : "#fff",
          opacity: k, transform: `translateY(${(1 - k) * 26}px) scale(${s})`, textShadow: "0 4px 18px rgba(0,10,30,.85)" }}>{text}</span>;
      })}
    </div>)}
  </div>;
};

const EndCard: React.FC<{ v: number }> = ({ v }) => {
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
export const WolliFrage: React.FC<{ guides?: boolean }> = ({ guides }) => {
  const frame = useCurrentFrame(), v = frame / FPS - VO;
  const hit = (at: number, d: number) => (v >= at && v < at + d ? 1 - (v - at) / d : 0);
  const shake = hit(4.9, 0.3) * 10 + hit(13.84, 0.4) * 20;
  const zoom = 1 + hit(4.9, 0.3) * 0.03 + hit(13.84, 0.4) * 0.05;
  const tagOut = ramp(v, LOGO_AT - 0.3, LOGO_AT - 0.1);
  return (
    <AbsoluteFill style={{ background: "#00102a" }}>
      <Audio src={staticFile("full-music.mp3")} volume={(f) => 0.16 * interpolate(f, [(END - 1.2) * FPS, END * FPS], [1, 0], clamp)} />
      <Sequence from={Math.round(VO * FPS)}><Audio src={staticFile("frage-vo.mp3")} /></Sequence>
      {[2.55, 8.35, 14.45, 17.6, 23.6, 27.45, 30.0].map((s) => <Sfx key={s} at={s} src="sfx-whoosh.mp3" volume={0.14} />)}
      {[4.9, 7.88, 12.3, 16.48, 22.35, 22.55, 26.64].map((s) => <Sfx key={s} at={s} src="sfx-pop.mp3" volume={0.35} frames={16} />)}
      {[0.5, 13.84].map((s) => <Sfx key={s} at={s} src="sfx-crack.wav" volume={s > 1 ? 0.75 : 0.45} frames={11} />)}
      {[18.6, 19.25, 19.9, 20.5].map((s) => <Sfx key={s} at={s} src="sfx-crack.wav" volume={0.22} frames={11} />)}
      <Sfx at={LOGO_AT} src="sfx-ding.mp3" volume={0.5} frames={16} />
      <AbsoluteFill style={{ transform: `translate(${Math.sin(frame * 2.3) * shake}px, ${Math.cos(frame * 3.1) * shake}px) scale(${zoom})`, transformOrigin: `${CX}px ${HERO_Y}px` }}>
        <Img src={staticFile("bg-v2.jpg")} style={{ position: "absolute", width: 1220, height: 2169, left: -10 + 48 * ramp(v, LOGO_AT - 0.3, LOGO_AT + 0.2, io), top: -185 }} />
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><Hero v={v} /><Wolli v={v} frame={frame} /><Ropes v={v} /></svg>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 65, width: 853, top: 282, display: "flex", justifyContent: "center", opacity: 1 - tagOut }}>
        <div style={{ background: RED, color: "#fff", fontFamily: FONT, fontWeight: 800, fontSize: 34, padding: "6px 24px", borderRadius: 30 }}>WOLLI ERKLÄRT</div>
      </div>
      <Words v={v} />
      {v > 18.3 && v < 23.7 && <div style={{ position: "absolute", left: 65, width: 853, top: 1412, textAlign: "center", fontFamily: FONT, fontWeight: 600, fontSize: 24, lineHeight: 1, color: "rgba(255,255,255,.75)" }}>Selbstversuch: D. Unger, 1998</div>}
      <EndCard v={v} />
      {guides && <div style={{ position: "absolute", left: 65, top: 269, width: 853, height: 1171, outline: "3px dashed yellow" }} />}
    </AbsoluteFill>
  );
};
