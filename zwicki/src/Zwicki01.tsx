import "./fonts";
import React from "react";
import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import mouth from "./zwicki-01-mouth.json";
import { NOTE, TITLE, ZwickiA } from "./Zwicki";
import { At, BONE, Bubble, Chip, Cross, FLUID, FONT, FPS, LINE, Pt, SKIN, VO, clamp, io, pop, ramp, rnd, win } from "./wolli-kit";

/* Zwicki erklärt 01: Warum knacken deine Gelenke? All times are voice seconds (v); everything is drawn in video pixels, centred on x = 540. */
const NAVY = "#14213D", HOT = "#E2412F", GREEN = "#2FB574", inQ = Easing.in(Easing.quad);
const END = 32.5; // in scene time
/* The scenes were timed on the first voice. Every word start of the current voice (NEW) is pinned to its scene time (OLD); a new voice only needs NEW and the mouth file. */
const OLD = [0.16, 0.64, 1.12, 1.4, 2.48, 2.8, 3.52, 3.72, 4.08, 4.56, 4.76, 6.08, 7.04, 7.4, 7.84, 8.56, 8.72, 8.96, 9.84, 9.96, 10.24, 10.64, 10.8, 11.92, 12.08, 12.24, 12.44, 13.04, 13.56, 14.16, 14.4, 15.36, 15.6, 15.76, 16.56, 17.04, 17.24, 17.44, 17.92, 18.32, 18.56, 18.96, 19.92, 20.16, 20.48, 20.72, 21.2, 21.56, 21.733, 21.96, 22.16, 22.48, 22.72, 23.547, 24.4, 24.64, 25.04, 25.16, 25.44, 26.234, 26.401, 26.641, 27.041, 27.361, 27.521, 27.681, 28.081, 28.641, 28.881, 29.041, 29.201, 30.081, 30.321, 30.521, 30.881, 31.201, 31.521, 31.921, 32.5];
const NEW = [0.16, 0.64, 1.04, 1.387, 2.32, 2.68, 3.28, 3.48, 3.8, 4.24, 4.48, 5.28, 6.16, 6.52, 6.88, 7.68, 7.96, 8.16, 8.88, 9.0, 9.24, 9.6, 9.8, 10.8, 10.96, 11.12, 11.32, 12.0, 12.44, 13.12, 13.4, 14.32, 14.48, 14.72, 15.52, 15.84, 15.96, 16.16, 16.32, 16.92, 17.16, 17.52, 18.36, 18.56, 19.0, 19.2, 19.68, 20.04, 20.213, 20.4, 20.68, 21.08, 21.28, 22.0, 23.04, 23.2, 23.52, 23.68, 23.96, 24.632, 24.8, 24.96, 25.48, 25.68, 25.92, 26.08, 26.48, 27.0, 27.2, 27.36, 27.56, 28.4, 28.64, 28.84, 29.2, 29.36, 29.88, 30.24, 30.95];
const last = (a: number[]) => a[a.length - 1];
const toScene = (t: number) => (t < NEW[0] ? t + OLD[0] - NEW[0] : t > last(NEW) ? t + last(OLD) - last(NEW) : interpolate(t, NEW, OLD));
const toVoice = (v: number) => (v < OLD[0] ? v + NEW[0] - OLD[0] : v > last(OLD) ? v + last(NEW) - last(OLD) : interpolate(v, OLD, NEW));
const SECONDS = 36.9;
export const ZWICKI01_FRAMES = Math.round(SECONDS * FPS);
const JX = 540, JY = 1236, JS = 1.05; // the joint; Zwicki stands on it
const gapAt = (v: number) => (v < 7 ? 4 : v > 26 ? 30 : interpolate(v, [12.35, 14.3, 15.74, 15.84], [30, 74, 80, 98], { ...clamp, easing: io }));
const CRACKS = [0, 0.62, 1.24, 1.8];
const since = (v: number) => { let last = -9; for (const h of CRACKS) if (v >= h - 0.1) last = h - 0.1; return v - last; };
const beat = (v: number) => (v > 20.75 && v < 23.4 ? (v * 2.6) % 1 : 1); // the doctor's experiment

/* ---------- words ---------- */
type W = [string, number, ("b" | "r")?];
type Ph = { from: number; to: number; lines: { size: number; words: W[] }[] };
const N = 56;
const PH: Ph[] = [
  { from: -1, to: 2.42, lines: [{ size: 78, words: [["Warum", -1], ["knacken", -1, "b"], ["deine", -1]] }, { size: 150, words: [["GELENKE?", -1, "b"]] }] },
  { from: 2.42, to: 5.95, lines: [{ size: N, words: [["Viele", 2.48], ["denken:", 2.8], ["da", 3.52], ["reibt", 3.72]] }, { size: 98, words: [["KNOCHEN", 4.08, "b"]] }, { size: 98, words: [["AUF", 4.56, "b"], ["KNOCHEN", 4.76, "r"]] }] },
  { from: 5.95, to: 6.98, lines: [{ size: 180, words: [["FALSCH!", 6.08, "r"]] }] },
  { from: 6.98, to: 9.78, lines: [{ size: N, words: [["Beim", 7.04], ["typischen", 7.4]] }, { size: 96, words: [["Fingerknacken", 7.84, "b"]] }, { size: 112, words: [["ist", 8.56], ["es", 8.72], ["GAS.", 8.96, "r"]] }] },
  { from: 9.78, to: 11.86, lines: [{ size: N, words: [["In", 9.84], ["deinem", 9.96], ["Gelenk", 10.24], ["ist", 10.64]] }, { size: 116, words: [["Flüssigkeit.", 10.8, "r"]] }] },
  { from: 11.86, to: 13.02, lines: [{ size: N, words: [["Zieh", 11.92], ["ich", 12.08], ["es", 12.24]] }, { size: 112, words: [["auseinander,", 12.44, "b"]] }] },
  { from: 13.02, to: 15.34, lines: [{ size: N, words: [["entsteht", 13.04], ["blitzschnell", 13.56], ["eine", 14.16]] }, { size: 140, words: [["Gasblase.", 14.4, "r"]] }] },
  { from: 15.34, to: 16.52, lines: [{ size: N, words: [["Und", 15.36], ["es", 15.6]] }, { size: 176, words: [["KNACKT!", 15.76, "r"]] }] },
  { from: 16.52, to: 19.88, lines: [{ size: N, words: [["Danach", 16.56], ["ist", 17.04], ["erst", 17.24], ["mal", 17.44]] }, { size: 98, words: [["Pause:", 17.92, "b"]] }, { size: 104, words: [["rund", 18.32], ["20 Minuten.", 18.56, "r"]] }] },
  { from: 19.88, to: 23.52, lines: [{ size: N, words: [["Ein", 19.92], ["Arzt", 20.16], ["hat", 20.48]] }, { size: 92, words: [["50 Jahre", 20.72, "b"], ["lang", 21.56]] }, { size: 88, words: [["nur", 21.73], ["an", 21.96], ["einer Hand", 22.16, "r"]] }, { size: N, words: [["geknackt.", 22.72]] }] },
  { from: 23.52, to: 26.2, lines: [{ size: 104, words: [["Arthrose?", 23.55, "b"]] }, { size: 104, words: [["In", 24.4], ["KEINER", 24.64, "r"]] }, { size: N, words: [["der", 25.04], ["beiden", 25.16], ["Hände!", 25.44]] }] },
  { from: 26.2, to: 28.62, lines: [{ size: 98, words: [["Tut", 26.23], ["es", 26.4], ["weh,", 26.64, "r"]] }, { size: N, words: [["oder", 27.04], ["wird", 27.36], ["das", 27.52], ["Gelenk", 27.68]] }, { size: 104, words: [["dick?", 28.08, "r"]] }] },
  { from: 28.62, to: 30.02, lines: [{ size: N, words: [["Dann", 28.64], ["lass", 28.88], ["es", 29.04]] }, { size: 136, words: [["abklären.", 29.2, "b"]] }] },
  { from: 30.02, to: 31.47, lines: [{ size: N, words: [["Und", 30.08], ["wo", 30.32]] }, { size: 120, words: [["zwickt’s", 30.52, "b"]] }, { size: 84, words: [["bei", 30.88], ["dir?", 31.2, "r"]] }] },
  { from: 31.47, to: END, lines: [{ size: 124, words: [["Schreib’s", 31.52, "b"]] }, { size: 124, words: [["mir!", 31.92, "r"]] }] },
];
const Words: React.FC<{ v: number }> = ({ v }) => {
  const p = PH.find((q) => v >= q.from && v < q.to); if (!p) return null;
  const out = ramp(v, p.to - 0.09, p.to, inQ);
  return <div style={{ position: "absolute", left: 65, right: 65, top: 382, textAlign: "center", color: NAVY, opacity: 1 - out, transform: `translateY(${-out * 20}px)` }}>{p.lines.map((l, i) => <div key={i} style={{ whiteSpace: "nowrap", lineHeight: `${l.size * 1.05}px`, height: l.size * 1.05 }}>{l.words.map(([t, at, kind], j) => {
    const k = at < 0 ? 1 : ramp(v, at - 0.05, at + 0.13), s = at < 0 || !kind ? 1 : 0.7 + 0.3 * pop(v, at - 0.05, 10);
    return <span key={j} style={{ display: "inline-block", marginLeft: j ? "0.24em" : 0, fontSize: kind ? l.size : N, fontWeight: kind ? 900 : 700, letterSpacing: kind ? -l.size * 0.035 : 0, color: kind === "r" ? HOT : NAVY, opacity: k, transform: `translateY(${(1 - k) * 24}px) scale(${s})` }}>{t}</span>; })}</div>)}</div>;
};

/* ---------- background: a new colour for every chapter ---------- */
const BG: [number, string, string][] = [[-9, "#FFC933", "#FFB61A"], [6.95, "#9BE3F2", "#84D8EA"], [16.5, "#FFC933", "#FFB61A"], [19.85, "#9FE8C8", "#87DCB7"], [26.15, "#FFD2BF", "#FFC2AA"], [30.0, "#FFC933", "#FFB61A"]];
const Back: React.FC<{ v: number }> = ({ v }) => <>{BG.filter(([at], i) => v >= at && !(BG[i + 1] && v > BG[i + 1][0] + 0.5)).map(([at, c, d]) => <g key={at}>
  <clipPath id={`bg${at}`}><circle cx={540} cy={1060} r={at < 0 ? 2000 : ramp(v, at, at + 0.45, io) * 1400} /></clipPath>
  <g clipPath={`url(#bg${at})`}><rect width={1080} height={1920} fill={c} /><g transform={`translate(540 1060) rotate(${v * 5})`}>{[...Array(12)].map((_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 0 L-190 -1700 H190 Z" fill={d} opacity={0.75} />)}</g></g></g>)}</>;

/* ---------- the joint ---------- */
const Bone: React.FC<{ side: 1 | -1; gap: number; red: number }> = ({ side, gap, red }) => <g transform={`translate(${(side * gap) / 2} 0) scale(${-side} 1)`}>
  <path d="M-310 -40 L-150 -40 C-115 -40 -112 -84 -68 -84 C-20 -84 0 -46 0 0 C0 46 -20 84 -68 84 C-112 84 -115 40 -150 40 L-310 40 Q-327 40 -327 24 L-327 -24 Q-327 -40 -310 -40 Z" fill={BONE} stroke={LINE} strokeWidth={10} strokeLinejoin="round" />
  <path d="M-38 -74 C-10 -60 -2 -30 -2 0 C-2 30 -10 60 -38 74 C-22 40 -22 -40 -38 -74 Z" fill={red > 0 ? HOT : "#7DB9DC"} opacity={red > 0 ? red : 1} /><path d="M-300 -20 L-165 -20" stroke="#fff" strokeWidth={9} opacity={0.7} strokeLinecap="round" /></g>;
const Joint: React.FC<{ v: number }> = ({ v }) => {
  const grind = v < 7, sick = v > 26, gap = gapAt(v), rub = grind && v > 3.6 && v < 5.9 ? Math.sin(v * 24) * 13 : 0;
  const fill = grind ? 0 : sick ? 1 : ramp(v, 10.7, 11.4, io), swell = sick ? 1 + 0.3 * ramp(v, 27.7, 28.4, io) + 0.02 * Math.sin(v * 9) : 1, rx = (116 + gap / 2) * swell, ry = 122 * swell;
  return <g>
    {!grind && <><ellipse rx={rx} ry={ry} fill="#fff" fillOpacity={0.55} /><clipPath id="cap"><rect x={-260} y={170 - 340 * fill} width={520} height={380} /></clipPath><g clipPath="url(#cap)"><ellipse rx={rx} ry={ry} fill={sick ? "#FF7A66" : FLUID} opacity={0.85} /></g><ellipse rx={rx} ry={ry} fill="none" stroke={LINE} strokeWidth={9} /></>}
    <g transform={`translate(0 ${rub})`}><Bone side={-1} gap={gap} red={grind || sick ? 0.95 : 0} /></g><g transform={`translate(0 ${-rub})`}><Bone side={1} gap={gap} red={grind || sick ? 0.95 : 0} /></g>
    {!grind && !sick && <><Bubble x={0} y={0} r={pop(v, 14.3, 9) * 47} />{[0, 1, 2, 3].map((i) => <Bubble key={i} x={(rnd(i) - 0.5) * 60} y={(i % 2 ? 1 : -1) * (64 + rnd(i, 2) * 26)} r={pop(v, 14.5 + i * 0.1) * (8 + rnd(i, 3) * 7)} />)}</>}
    {rub !== 0 && [0, 1, 2, 3, 4, 5].map((i) => { const k = (v * 3 + i / 6) % 1, a = (i / 6) * Math.PI * 2 + 0.5; return <path key={i} d={`M${Math.cos(a) * (100 + k * 50)} ${Math.sin(a) * (110 + k * 30)} l${Math.cos(a) * 24} ${Math.sin(a) * 24}`} stroke={HOT} strokeWidth={10} strokeLinecap="round" opacity={1 - k} />; })}
    {sick && [-150, -118, -62, -30, 40, 90, 140].map((a, i) => { const q = (v * 1.6 + i * 0.37) % 1, c = Math.cos((a * Math.PI) / 180), s = Math.sin((a * Math.PI) / 180); return <path key={a} d={`M${c * (rx + 24 + q * 26)} ${s * (ry + 22 + q * 20)} l${c * 34} ${s * 34}`} stroke={HOT} strokeWidth={13} strokeLinecap="round" opacity={1 - q} />; })}
  </g>;
};

/* ---------- hand ---------- */
const Hand: React.FC<{ tip: Pt; arm?: number; sw?: number }> = ({ tip, arm = 0, sw = 10 }) => { const l = [`M-53 -24 L${tip[0]} ${tip[1]}`, "M-18 -34 L-22 -134", "M18 -34 L21 -142", "M54 -26 L66 -112", "M-50 50 L-92 22"]; return <g strokeLinecap="round" fill="none">
  {arm > 0 && <rect x={-56} y={40} width={112} height={arm} fill={SKIN} stroke={LINE} strokeWidth={sw} />}
  {l.map((d) => <path key={d} d={d} stroke={LINE} strokeWidth={32 + sw} />)}<rect x={-76} y={-46} width={152} height={144} rx={46} fill={SKIN} stroke={LINE} strokeWidth={sw} />
  {l.map((d) => <path key={"f" + d} d={d} stroke={SKIN} strokeWidth={32} />)}<rect x={-71} y={-41} width={142} height={134} rx={42} fill={SKIN} />{arm > 0 && <rect x={-51} y={60} width={102} height={arm - 20} fill={SKIN} />}
  <path d="M-34 22 Q0 40 38 20" stroke="#D99C74" strokeWidth={5} /></g>; };
const Burst: React.FC<{ x: number; y: number; q: number; r?: number }> = ({ x, y, q, r = 78 }) => <>{q < 1 && [-80, -48, -16, 16, 48].map((a, i) => { const s = Math.sin((a * Math.PI) / 180), c = -Math.cos((a * Math.PI) / 180), d = r + q * 46; return <path key={a} d={`M${x + s * d} ${y + c * d} l${s * r * 0.7} ${c * r * 0.7}`} stroke={i % 2 ? "#fff" : HOT} strokeWidth={r * 0.22} strokeLinecap="round" opacity={1 - q} />; })}</>;

/* ---------- opening hand ---------- */
const HX = 694, HY = 1150, HS = 2.8;
const opening = (v: number) => { const yank = Math.max(0, 1 - since(v) / 0.32), tip: Pt = [-86 - yank * 30, -92 + yank * 20]; return { yank, tip, tw: [HX + tip[0] * HS, HY + tip[1] * HS] as Pt }; };
/* ---------- experiment ---------- */
const E1 = 462, E2 = 815, EY = 1000, ES = 1.24;
const exTip = (v: number): Pt => { const y = Math.max(0, 1 - beat(v) / 0.5); return [-72 - y * 24, -110 + y * 16]; };
/* ---------- magnifier ---------- */
const lens = (v: number): Pt => [548 + Math.sin(v * 2.4) * 8, 985 + Math.cos(v * 2) * 6];

/* ---------- Zwicki: where he stands ---------- */
type Spot = { at: number; x: number; y: number; s: number };
const ON: [number, number, number] = [540, 905, 1.02];
const SPOTS: Spot[] = ([[-9, 236, 1160, 1.02], [2.25, ...ON], [6.85, 212, 1150, 1], [9.65, ...ON], [16.45, 262, 1110, 1.05], [19.8, 196, 1050, 0.98], [26.1, ...ON], [28.5, 320, 905, 1.02], [30.0, 540, 1150, 1.15], [END - 0.1, 540, 828, 1.22]] as [number, number, number, number][]).map(([at, x, y, s]) => ({ at, x, y, s }));
const where = (v: number) => { let i = 0; while (i < SPOTS.length - 1 && SPOTS[i + 1].at <= v) i++; const b = SPOTS[i], a = SPOTS[Math.max(0, i - 1)], k = i ? ramp(v, b.at, b.at + 0.42, io) : 1, m = (p: "x" | "y" | "s") => a[p] + (b[p] - a[p]) * k; return { x: m("x"), y: m("y") - Math.sin(k * Math.PI) * 60, s: m("s"), move: Math.sin(k * Math.PI) }; };
const BLINKS = [5.0, 8.3, 11.5, 14.1, 17.3, 21.3, 24.2, 27.3, 29.8, 31.3, 34.2, 36.4];
const Zwicki: React.FC<{ v: number; env: number }> = ({ v, env }) => {
  const o = opening(v), open = v < 2.25, w = where(v);
  const pulling = win(v, 12.3, 15.7, 0.15), jump = v > 15.76 && v < 16.3 ? Math.sin(((v - 15.76) / 0.54) * Math.PI) * 58 : 0, asleep = v > 17.95 && v < 19.55;
  const rub = v > 3.6 && v < 5.9 ? Math.sin(v * 24) : 0;
  let { x, y } = w; let rot = Math.sin(v * 3) * 2.2;
  if (open) { x = 236 - o.yank * 26; y = o.tw[1] + 262 + o.yank * 16; rot = Math.sin(v * 7) * 4 - o.yank * 8; }
  if (rub) rot = rub * 4;
  if (pulling > 0.05) rot = Math.sin(v * 40) * 1.3 * pulling;
  if (asleep) rot = 9 + Math.sin(v * 2.5) * 2;
  y -= jump + 36 * ramp(v, 27.7, 28.4, io) * (1 - ramp(v, 30, 30.3));
  const c = Math.cos((-rot * Math.PI) / 180), n = Math.sin((-rot * Math.PI) / 180), loc = (p: Pt): Pt => { const a = (p[0] - x) / w.s, b = (p[1] - y) / w.s; return [a * c - b * n, a * n + b * c]; };
  const L0: Pt = [-188, -50 + Math.sin(v * 5) * 12], R0: Pt = [188, -50 - Math.sin(v * 5) * 12];
  const grip = (side: 1 | -1): Pt => [JX + side * (gapAt(v) / 2 + 205) * JS, JY - 34 - side * (v < 7 ? rub * 13 : 0)];
  const onJoint = Math.max(win(v, 3.3, 5.85), win(v, 11.9, 15.72, 0.12)), e = exTip(v), [lx, ly] = lens(v);
  const R: [Pt, number][] = [[grip(1), onJoint], [[lx - 168, ly + 142], win(v, 7.2, 9.55)], [[520, 1130], win(v, 17.9, 19.6)], [[E1 + e[0] * ES - 6, EY + e[1] * ES + 22], win(v, 20.5, 23.5)], [[E1 + 20, 890], win(v, 24.5, 25.9)], [[x + 190, y - 150 + Math.sin(v * 13) * 16], win(v, 33, 38.4)]];
  const LL: [Pt, number][] = [[grip(-1), onJoint], [[x - 120, y + 205], win(v, 17.9, 19.6)], [[x - 92, y + 132], Math.max(win(v, 6.9, 9.6), win(v, 19.9, 26.0))]];
  const mixP = (b: Pt, t: [Pt, number][]): Pt => t.reduce((p, [q, k]) => { if (k <= 0) return p; const l = loc(q); return [p[0] + (l[0] - p[0]) * k, p[1] + (l[1] - p[1]) * k] as Pt; }, b);
  const hands: [Pt, Pt] = open ? [loc([o.tw[0] - 34, o.tw[1] + 46]), loc([o.tw[0] + 26, o.tw[1] + 84])] : [mixP(L0, LL), mixP(R0, R)];
  const mood = open || (v > 2.9 && v < 5.9) || (v > 11.8 && v < 15.7) || (v > 20.4 && v < 23.5) ? "sly" : (v > 15.76 && v < 16.5) || (v > 26.3 && v < 28.6) ? "oops" : "grin";
  const look: Pt = open ? [0.15, 0.1] : (v > 7.2 && v < 9.6) ? [0.8, -0.3] : v > 20.4 && v < 23.5 ? [0.8, -0.4] : (v > 3.3 && v < 5.9) || (v > 10.6 && v < 15.7) || (v > 26.3 && v < 28.5) ? [0, 0.75] : v > 28.7 && v < 29.9 ? [0.8, 0] : [0, 0.1];
  const gear = pop(v, 20.1, 12) * (1 - ramp(v, 25.9, 26.1));
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${w.s})`}>
    <ZwickiA v={v} hang={open} env={asleep ? env * 0.4 : env} mood={mood} look={look} blink={asleep || (!open && BLINKS.some((b) => v > b && v < b + 0.12))} hands={hands} pinch={open ? 0.55 : Math.max(0.3, 0.75 * onJoint, 0.75 * win(v, 20.5, 23.5))} kick={open ? Math.sin(v * 11) : w.move * Math.sin(v * 24)} />
    {gear > 0.01 && <g><path d="M-112 -82 Q0 -122 112 -82" stroke={LINE} strokeWidth={22} fill="none" strokeLinecap="round" opacity={Math.min(1, gear)} /><g transform={`translate(0 -112) scale(${gear})`}><circle r={33} fill="#E8EEF4" stroke={LINE} strokeWidth={8} /><circle r={9} fill={LINE} /></g></g>}
    {asleep && [0, 1, 2].map((i) => { const q = ((v - 17.95) * 0.9 + i / 3) % 1; return <text key={i} x={70 + q * 70} y={-150 - q * 90} fontFamily={FONT} fontWeight={900} fontSize={34 + q * 34} fill={NAVY} opacity={Math.sin(q * Math.PI)}>Z</text>; })}
  </g>;
};

/* ---------- scenes ---------- */
const Scenes: React.FC<{ v: number }> = ({ v }) => {
  const show = (a: number, b: number) => v >= a && v < b, o = opening(v), out = ramp(v, 2.15, 2.42, inQ), [lx, ly] = lens(v);
  const h = (d: number, r: number) => `${Math.sin((d * Math.PI) / 180) * r} ${-Math.cos((d * Math.PI) / 180) * r}`, sweep = ramp(v, 18.3, 19.4, io) * 120;
  return <>
    {show(-1, 2.45) && <g transform={`translate(0 ${out * 1500})`}><At x={HX} y={HY} s={HS} rot={Math.sin(v * 30) * o.yank * 1.6}><Hand tip={o.tip} arm={420} /></At>{v < 2.2 && <Burst x={o.tw[0]} y={o.tw[1]} q={Math.min(1, since(v) / 0.4)} />}</g>}
    {show(2.3, 7.0) && <At x={JX} y={JY} s={JS * pop(v, 2.35, 18) * (1 - ramp(v, 6.75, 6.98, inQ))}><Joint v={v} /><Cross v={v} at={6.08} /></At>}
    {show(6.95, 9.8) && <><g transform={`translate(0 ${(1 - ramp(v, 6.98, 7.35) + ramp(v, 9.5, 9.78, inQ)) * 1100})`}><At x={712} y={1180} s={2.35}><Hand tip={[-70, -112]} arm={420} /></At></g>
      <At x={lx} y={ly} s={pop(v, 7.3, 13) * (1 - ramp(v, 9.5, 9.75, inQ))}>
        <path d="M-96 82 L-176 150" stroke={LINE} strokeWidth={52} strokeLinecap="round" /><path d="M-100 86 L-176 150" stroke={HOT} strokeWidth={32} strokeLinecap="round" />
        <clipPath id="lens"><circle r={138} /></clipPath><circle r={138} fill="#fff" />
        <g clipPath="url(#lens)"><rect x={-140} y={-140} width={280} height={280} fill={FLUID} opacity={0.75} /><g transform="rotate(90) scale(0.95)"><Bone side={-1} gap={104} red={0} /><Bone side={1} gap={104} red={0} /></g>
          {[...Array(9)].map((_, i) => <Bubble key={i} x={(i - 4) * 27 + Math.sin(v * 4 + i) * 5} y={(rnd(i) - 0.5) * 44 + Math.cos(v * 3 + i * 2) * 5} r={pop(v, 7.9 + i * 0.1) * (11 + rnd(i, 2) * 9) * (1 + 0.35 * win(v, 8.95, 9.2, 0.12))} />)}</g>
        <circle r={138} fill="none" stroke={LINE} strokeWidth={36} /><circle r={138} fill="none" stroke={HOT} strokeWidth={20} /></At></>}
    {show(9.7, 16.6) && <At x={JX} y={JY} s={JS * pop(v, 9.75, 18) * (1 - ramp(v, 16.3, 16.55, inQ))}><Joint v={Math.max(v, 7.1)} /></At>}
    {show(15.76, 16.5) && <At x={JX} y={JY}>{[...Array(14)].map((_, i) => { const a = (i / 14) * Math.PI * 2, k = ramp(v, 15.76, 16.2), r = 140 + k * (i % 2 ? 90 : 60); return Math.abs(Math.sin(a)) > 0.4 && <path key={i} d={`M${Math.cos(a) * r * 1.2} ${Math.sin(a) * r} l${Math.cos(a) * 54} ${Math.sin(a) * 42}`} stroke={i % 2 ? HOT : "#fff"} strokeWidth={18} strokeLinecap="round" opacity={1 - ramp(v, 16.1, 16.45)} />; })}</At>}
    {show(16.5, 19.95) && <At x={690} y={1060} s={pop(v, 16.6, 13) * (1 - ramp(v, 19.65, 19.9, inQ))}>
      <circle r={222} fill={HOT} stroke={LINE} strokeWidth={11} /><circle r={186} fill="#fff" stroke={LINE} strokeWidth={9} />{sweep > 1 && <path d={`M0 0 L0 -176 A176 176 0 0 1 ${h(sweep, 176)} Z`} fill="#FFC933" />}
      {[...Array(12)].map((_, i) => <path key={i} d={`M${h(i * 30, 142)} L${h(i * 30, 164)}`} stroke={LINE} strokeWidth={i % 3 ? 8 : 14} strokeLinecap="round" />)}<path d="M0 0 V-130" stroke={LINE} strokeWidth={10} strokeLinecap="round" opacity={0.3} /><path d={`M0 0 L${h(sweep, 134)}`} stroke={LINE} strokeWidth={17} strokeLinecap="round" /><circle r={17} fill={LINE} /></At>}
    {show(19.85, 26.3) && (() => { const s = (i: number) => pop(v, 20.2 + i * 0.14, 12) * (1 - ramp(v, 25.95, 26.2, inQ)), t = exTip(v), b = beat(v), yr = Math.round(interpolate(v, [20.8, 23.1], [1, 50], clamp)); return <>
      <At x={E1} y={EY} s={ES * s(0)}><Hand tip={t} arm={0} /></At><At x={E2} y={EY} s={ES * s(1)}><g transform="scale(-1 1)"><Hand tip={[-66, -112]} /></g></At>
      {b < 1 && <Burst x={E1 + t[0] * ES} y={EY + t[1] * ES} q={Math.min(1, b / 0.7)} r={46} />}
      <Chip x={E1} y={EY + 200} s={1.35 * pop(v, 20.8) * (1 - ramp(v, 25.95, 26.15))} text={`Jahr ${yr}`} bg={HOT} color="#fff" /><Chip x={E2} y={EY + 200} s={1.35 * pop(v, 22.1) * (1 - ramp(v, 25.95, 26.15))} text="nie" bg="#fff" color={LINE} />
      {[E1, E2].map((x, i) => <At key={x} x={x} y={EY + 30} s={1.2 * pop(v, 24.64 + i * 0.5, 9) * (1 - ramp(v, 25.95, 26.15))}><circle r={52} fill={GREEN} stroke={LINE} strokeWidth={9} /><path d="M-22 2 L-6 19 L24 -16" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /></At>)}
      <text x={540} y={1366} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill={NAVY} opacity={win(v, 20.9, 25.9)}>Selbstversuch: D. Unger, 1998</text></>; })()}
    {show(26.15, 30.2) && <At x={JX} y={JY} s={JS * pop(v, 26.2, 18) * (1 - ramp(v, 29.85, 30.1, inQ))}><Joint v={Math.max(v, 26.1)} /></At>}
    {show(28.6, 30.2) && <At x={740} y={890} s={pop(v, 28.75, 12) * (1 - ramp(v, 29.85, 30.1, inQ))} rot={5}><rect x={-120} y={-150} width={240} height={300} rx={24} fill="#C98B4E" stroke={LINE} strokeWidth={10} /><rect x={-94} y={-118} width={188} height={244} rx={8} fill="#fff" stroke={LINE} strokeWidth={7} /><rect x={-52} y={-172} width={104} height={46} rx={14} fill="#D5DBE6" stroke={LINE} strokeWidth={9} />
      {[-76, -42].map((y) => <path key={y} d={`M-66 ${y} H${y < -60 ? 66 : 30}`} stroke="#B9C2D0" strokeWidth={13} strokeLinecap="round" />)}<path d="M-52 44 L-14 84 L62 -6" stroke={GREEN} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - ramp(v, 29.2, 29.5)} opacity={v > 29.2 ? 1 : 0} /></At>}
    {show(30.3, END + 0.1) && ([["Knie?", 250, 836, -7, 30.55], ["Nacken?", 540, 772, 0, 30.8], ["Rücken?", 830, 836, 7, 31.05]] as [string, number, number, number, number][]).map(([t, x, y, r, at]) => <At key={t} x={x} y={y + Math.sin(v * 4 + x) * 5} rot={r} s={pop(v, at, 10) * (1 - ramp(v, END - 0.25, END, inQ))}><path d="M-16 44 L0 84 L30 44" fill="#fff" stroke={LINE} strokeWidth={8} strokeLinejoin="round" /><rect x={-132} y={-50} width={264} height={100} rx={50} fill="#fff" stroke={LINE} strokeWidth={8} /><path d="M-10 42 H24" stroke="#fff" strokeWidth={14} /><text textAnchor="middle" y={17} fontFamily={FONT} fontWeight={800} fontSize={48} fill={NAVY}>{t}</text></At>)}
  </>;
};

const S: React.FC<{ at: number; src: string; vol: number; n?: number }> = ({ at, src, vol, n = 20 }) => <Sequence from={Math.max(0, Math.round((toVoice(at) + VO) * FPS))} durationInFrames={n}><Audio src={staticFile(src)} volume={vol} /></Sequence>;
export const Zwicki01: React.FC<{ guides?: boolean }> = ({ guides }) => {
  const frame = useCurrentFrame(), v = toScene(frame / FPS - VO), env = (mouth as number[])[frame - Math.round(VO * FPS)] ?? 0, e = ramp(v, END, END + 0.35), fk = 1 - ramp(v, 30, 30.35, io); // fk: drawings a little smaller, free of the Instagram buttons
  const hit = ([[6.08, 0.3, 10], [15.76, 0.4, 20]] as Pt3[]).reduce((a, [t, d, s]) => a + (v >= t && v < t + d ? (1 - (v - t) / d) * s : 0), 0);
  return <AbsoluteFill style={{ background: "#FFC933", fontFamily: FONT, overflow: "hidden" }}>
    <Audio loop src={staticFile("full-music.mp3")} volume={(f) => 0.15 * interpolate(f, [(SECONDS - 1.2) * FPS, SECONDS * FPS], [1, 0], clamp)} />
    <Sequence from={Math.round(VO * FPS)}><Audio src={staticFile("zwicki-01-vo.mp3")} /></Sequence>
    {CRACKS.map((t, i) => <S key={t} at={t - 0.1} src="sfx-crack.wav" vol={i ? 0.24 : 0.36} n={11} />)}<S at={15.76} src="sfx-crack.wav" vol={0.75} n={11} />{[21, 21.55, 22.1, 22.65, 23.1].map((t) => <S key={t} at={Math.ceil(t * 2.6) / 2.6} src="sfx-crack.wav" vol={0.18} n={11} />)}
    {[2.25, 6.85, 9.65, 16.45, 19.8, 26.1, 30.0, END - 0.1].map((t) => <S key={t} at={t} src="sfx-whoosh.mp3" vol={0.13} />)}
    {[6.08, 8.96, 14.3, 18.0, 24.64, 25.14, 28.8, 30.55, 30.8, 31.05].map((t) => <S key={t} at={t} src="sfx-pop.mp3" vol={0.32} n={16} />)}<S at={END + 0.1} src="sfx-ding.mp3" vol={0.4} n={16} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><Back v={v} /><g transform={`translate(${Math.sin(frame * 2.3) * hit} ${Math.cos(frame * 3.1) * hit})`}><g transform={`translate(${31 * fk} ${86 * fk}) scale(${1 - 0.06 * fk})`}><Scenes v={v} /><Zwicki v={v} env={env} /></g></g></svg>
    <div style={{ position: "absolute", left: 65, right: 65, top: 300, textAlign: "center", opacity: 1 - ramp(v, END - 0.3, END - 0.1) }}><span style={{ display: "inline-block", background: HOT, color: "#fff", fontWeight: 800, fontSize: 36, padding: "6px 26px", borderRadius: 30 }}>{TITLE}</span></div>
    <Words v={v} />
    <div style={{ position: "absolute", left: 65, right: 65, top: 296, textAlign: "center", color: NAVY, opacity: e, fontSize: 118, fontWeight: 900, letterSpacing: -5, lineHeight: 1, whiteSpace: "nowrap" }}>Warum<br />zwickt’s?</div>
    <div style={{ position: "absolute", left: 145, width: 790, top: 1140, background: "#fff", border: `7px solid ${LINE}`, borderRadius: 34, padding: "22px 30px", color: NAVY, boxSizing: "border-box", transform: `scale(${pop(v, END + 0.3, 14)})`, fontSize: 34, lineHeight: 1.26, fontWeight: 600 }}><b style={{ fontWeight: 900, color: HOT }}>Gut zu wissen: </b>{NOTE[0]} {NOTE[1]}</div>
    {guides && <><div style={{ position: "absolute", left: 65, right: 65, top: 269, bottom: 480, outline: "3px dashed blue" }} /><div style={{ position: "absolute", left: 940, right: 0, top: 900, bottom: 200, outline: "3px dashed red" }} /></>}
  </AbsoluteFill>;
};
type Pt3 = [number, number, number];
