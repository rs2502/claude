import "./fonts";
import React from "react";
import { AbsoluteFill, Audio, Easing, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { NOTE, TITLE, ZwickiA } from "./Zwicki";
import { At, FONT, FPS, LINE, Pt, SKIN, VO, clamp, io, pop, ramp } from "./wolli-kit";

/* Shared kit of the "Zwicki erklärt" reels: words, chapter colours, Zwicki with hands that reach for things, a person, end card with the note.
   All times are voice seconds (v); everything is drawn in video pixels, centred on x = 540. */
export const NAVY = "#14213D", HOT = "#E2412F", GREEN = "#2FB574", SUNNY = "#FFC933", inQ = Easing.in(Easing.quad);
export type W = [string, number, ("b" | "r")?];
export type Ph = { from: number; to: number; dark?: boolean; /* key words white with a dark outline, for orange and bright green */ pop?: boolean; lines: { size: number; n?: number; words: W[] }[] }; // n = size of the small words; dark = light text on a dark chapter
const Words: React.FC<{ ph: Ph[]; v: number }> = ({ ph, v }) => {
  const p = ph.find((q) => v >= q.from && v < q.to); if (!p) return null;
  const out = ramp(v, p.to - 0.09, p.to, inQ);
  return <div style={{ position: "absolute", left: 65, right: 65, top: 382, textAlign: "center", opacity: 1 - out, transform: `translateY(${-out * 20}px)` }}>{p.lines.map((l, i) => <div key={i} style={{ whiteSpace: "nowrap", lineHeight: `${l.size * 1.05}px`, height: l.size * 1.05 }}>{l.words.map(([t, at, kind], j) => {
    const k = at < 0 ? 1 : ramp(v, at - 0.05, at + 0.13), s = at < 0 || !kind ? 1 : 0.7 + 0.3 * pop(v, at - 0.05, 10);
    return <span key={j} style={{ display: "inline-block", marginLeft: j ? "0.24em" : 0, fontSize: kind ? l.size : l.n ?? 56, fontWeight: kind ? 900 : 700, letterSpacing: kind ? -l.size * 0.035 : 0, ...(p.pop && kind === "r" ? { WebkitTextStroke: `${Math.round(l.size * 0.16)}px ${NAVY}`, paintOrder: "stroke fill" } : {}), color: kind === "r" ? (p.pop ? "#fff" : p.dark ? SUNNY : HOT) : p.dark ? "#fff" : NAVY, opacity: k, transform: `translateY(${(1 - k) * 24}px) scale(${s})` }}>{t}</span>; })}</div>)}</div>;
};
export type Chapter = [at: number, colour: string, rays: string, top?: boolean]; // top: the colour spreads from the words, needed when light and dark text change
const Back: React.FC<{ bg: Chapter[]; v: number }> = ({ bg, v }) => <>{bg.filter(([at], i) => v >= at && !(bg[i + 1] && v > bg[i + 1][0] + 0.5)).map(([at, c, d, top]) => <g key={at}>
  <clipPath id={`bg${at}`}><circle cx={540} cy={top ? 440 : 1060} r={at < 0 ? 2000 : ramp(v, at, at + 0.45, io) * (top ? 1620 : 1400)} /></clipPath>
  <g clipPath={`url(#bg${at})`}><rect width={1080} height={1920} fill={c} /><g transform={`translate(540 1060) rotate(${v * 5})`}>{[...Array(12)].map((_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 0 L-190 -1700 H190 Z" fill={d} opacity={0.75} />)}</g></g></g>)}</>;

/* where Zwicki stands: [from, x, y, scale]; he hops to the next place */
export type Spot = [at: number, x: number, y: number, s: number];
export const where = (spots: Spot[], v: number) => { let i = 0; while (i < spots.length - 1 && spots[i + 1][0] <= v) i++; const b = spots[i], a = spots[Math.max(0, i - 1)], k = i ? ramp(v, b[0], b[0] + 0.42, io) : 1, m = (p: 1 | 2 | 3) => a[p] + (b[p] - a[p]) * k; return { x: m(1), y: m(2) - Math.sin(k * Math.PI) * 60, s: m(3), move: Math.sin(k * Math.PI) }; };
/* hand targets in video pixels with a blend 0..1 */
export const Actor: React.FC<{ v: number; env: number; x: number; y: number; s: number; rot?: number; left?: [Pt, number][]; right?: [Pt, number][]; mood?: "grin" | "sly" | "oops" | "calm"; look?: Pt; blink?: boolean; pinch?: number; kick?: number; asleep?: boolean; children?: React.ReactNode }> = ({ v, env, x, y, s, rot = 0, left = [], right = [], mood, look, blink, pinch = 0.3, kick = 0, asleep, children }) => {
  const c = Math.cos((-rot * Math.PI) / 180), n = Math.sin((-rot * Math.PI) / 180), loc = (p: Pt): Pt => { const a = (p[0] - x) / s, b = (p[1] - y) / s; return [a * c - b * n, a * n + b * c]; };
  const go = (b: Pt, t: [Pt, number][]) => t.reduce((p, [q, k]) => { if (k <= 0) return p; const l = loc(q); return [p[0] + (l[0] - p[0]) * k, p[1] + (l[1] - p[1]) * k] as Pt; }, b);
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ZwickiA v={v} env={asleep ? env * 0.4 : env} mood={mood} look={look} blink={asleep || blink} pinch={pinch} kick={kick} hands={[go([-188, -50 + Math.sin(v * 5) * 12], left), go([188, -50 - Math.sin(v * 5) * 12], right)]} />
    {children}{asleep && [0, 1, 2].map((i) => { const q = (v * 0.9 + i / 3) % 1; return <text key={i} x={70 + q * 70} y={-150 - q * 90} fontFamily={FONT} fontWeight={900} fontSize={34 + q * 34} fill="#fff" opacity={Math.sin(q * Math.PI)}>Z</text>; })}</g>;
};

/* a person in pyjamas, about 455 high, feet at 0/0; arms are hand targets; squat 0..1; squash presses the whole figure together */
export const Person: React.FC<{ v: number; lean?: number; hands?: [Pt, Pt]; squat?: number; squash?: number; cold?: number; mood?: "ok" | "oh" | "pain"; blink?: boolean; look?: Pt; feet?: [Pt, Pt]; cheeks?: number; c?: { top: string; stripe?: string; pants: string; hair: string }; children?: React.ReactNode }> = ({ v, feet, cheeks = 0, c = { top: "#4D7CF3", stripe: "#86A7FA", pants: "#4D7CF3", hair: "#7A4A2B" }, lean = 0, hands = [[-104, -150], [104, -150]], squat = 0, squash = 0, cold = 0, mood = "ok", blink, look = [0, 0], children }) => {
  const SK = cold > 0 ? `color-mix(in srgb, #7CCBF5 ${Math.round(cold * 100)}%, ${SKIN})` : SKIN;
  const hip = -150 + squat * 62, kn = squat * 46, B = c.top, ft = (s: number): Pt => feet ? feet[s < 0 ? 0 : 1] : [s * (46 + squat * 14), 0], leg = (s: number) => feet ? `M${s * 30} ${hip} Q${(s * 30 + ft(s)[0]) / 2 + 26} ${(hip + ft(s)[1]) / 2 - 6} ${ft(s)[0]} ${ft(s)[1] - 16}` : `M${s * 32} ${hip} Q${s * (34 + kn * 1.6)} ${hip / 2} ${s * (34 + squat * 14)} -16`;
  const arm = (i: number) => { const s = i ? 1 : -1, h = hands[i], y = hip - 128; return `M${s * 58} ${y} Q${(s * 58 + h[0]) / 2 + s * 20} ${(y + h[1]) / 2 + 8} ${h[0]} ${h[1]}`; };
  return <g transform={`scale(${1 + squash * 0.5} ${1 - squash})`} strokeLinecap="round" strokeLinejoin="round">
    {[-1, 1].map((s) => <g key={s}><path d={leg(s)} stroke={LINE} strokeWidth={60} fill="none" /><path d={leg(s)} stroke={c.pants} strokeWidth={42} fill="none" /><ellipse cx={ft(s)[0] + (feet ? 12 : 0)} cy={ft(s)[1] - 12} rx={38} ry={18} fill={SK} stroke={LINE} strokeWidth={9} /></g>)}{children}
    <g transform={`rotate(${lean} 0 ${hip})`}>
      <path d={`M-58 ${hip + 16} Q-76 ${hip - 80} -62 ${hip - 142} Q0 ${hip - 170} 62 ${hip - 142} Q76 ${hip - 80} 58 ${hip + 16} Z`} fill={B} stroke={LINE} strokeWidth={9} />
      {c.stripe && [-32, 0, 32].map((x) => <path key={x} d={`M${x} ${hip - 138} V${hip + 6}`} stroke={c.stripe} strokeWidth={8} />)}
      {[0, 1].map((i) => <g key={i}><path d={arm(i)} stroke={LINE} strokeWidth={42} fill="none" /><path d={arm(i)} stroke={B} strokeWidth={24} fill="none" /><circle cx={hands[i][0]} cy={hands[i][1]} r={21} fill={SK} stroke={LINE} strokeWidth={8} /></g>)}
      <g transform={`translate(0 ${hip - 228})`}>
        <path d="M-88 18 Q-104 -84 0 -88 Q104 -84 88 18 Q60 40 0 30 Q-60 40 -88 18 Z" fill={c.hair} stroke={LINE} strokeWidth={9} /><path d="M-72 -12 Q-74 74 0 78 Q74 74 72 -12 Q40 -24 22 -46 Q-16 -18 -72 -12 Z" fill={SK} stroke={LINE} strokeWidth={9} />
        {[-28, 28].map((x) => blink ? <path key={x} d={`M${x - 11} 14 Q${x} 22 ${x + 11} 14`} stroke={LINE} strokeWidth={7} fill="none" /> : mood === "pain" ? <path key={x} d={x < 0 ? "M-40 2 L-18 13 L-40 24" : "M40 2 L18 13 L40 24"} stroke={LINE} strokeWidth={7} fill="none" /> : <g key={x}><circle cx={x} cy={12} r={mood === "oh" ? 17 : 15} fill="#fff" stroke={LINE} strokeWidth={6} /><circle cx={x + look[0] * 6} cy={12 + look[1] * 6} r={8} fill={LINE} /></g>)}
        {cheeks > 0 && [-1, 1].map((s) => <ellipse key={s} cx={s * 50} cy={52} rx={28 * cheeks} ry={23 * cheeks} fill="#F2A08A" stroke={LINE} strokeWidth={6} />)}
        {cheeks > 0 ? <circle cy={56} r={8} fill={LINE} /> : mood === "ok" ? <path d="M-20 42 Q0 60 20 42" stroke={LINE} strokeWidth={8} fill="none" /> : mood === "oh" ? <ellipse cy={50} rx={11} ry={13 + Math.sin(v * 9) * 2} fill={LINE} /> : <path d="M-22 54 Q-11 40 0 50 Q11 58 22 46" stroke={LINE} strokeWidth={8} fill="none" />}
      </g></g></g>;
};

export const Clipboard: React.FC<{ v: number; at: number }> = ({ v, at }) => <><rect x={-120} y={-150} width={240} height={300} rx={24} fill="#C98B4E" stroke={LINE} strokeWidth={10} /><rect x={-94} y={-118} width={188} height={244} rx={8} fill="#fff" stroke={LINE} strokeWidth={7} /><rect x={-52} y={-172} width={104} height={46} rx={14} fill="#D5DBE6" stroke={LINE} strokeWidth={9} />
  {[-76, -42].map((y) => <path key={y} d={`M-66 ${y} H${y < -60 ? 66 : 30}`} stroke="#B9C2D0" strokeWidth={13} strokeLinecap="round" />)}<path d="M-52 44 L-14 84 L62 -6" stroke={GREEN} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - ramp(v, at, at + 0.3)} opacity={v > at ? 1 : 0} /></>;
/* "Und wo zwickt's bei dir?": three speech bubbles */
export const Asks: React.FC<{ v: number; end: number; items: [string, number][] }> = ({ v, end, items }) => <>{items.map(([t, at], i) => { const x = [268, 540, 812][i], y = [836, 748, 836][i]; return <At key={t} x={x} y={y + Math.sin(v * 4 + x) * 5} rot={[-7, 0, 7][i]} s={pop(v, at, 10) * (1 - ramp(v, end - 0.25, end, inQ))}><path d="M-16 44 L0 84 L30 44" fill="#fff" stroke={LINE} strokeWidth={8} strokeLinejoin="round" /><rect x={-132} y={-50} width={264} height={100} rx={50} fill="#fff" stroke={LINE} strokeWidth={8} /><path d="M-10 42 H24" stroke="#fff" strokeWidth={14} /><text textAnchor="middle" y={17} fontFamily={FONT} fontWeight={800} fontSize={48} fill={NAVY}>{t}</text></At>; })}</>;

const S: React.FC<{ at: number; src: string; vol: number; n?: number }> = ({ at, src, vol, n = 20 }) => <Sequence from={Math.max(0, Math.round((at + VO) * FPS))} durationInFrames={n}><Audio src={staticFile(src)} volume={vol} /></Sequence>;
/* wording outside the script; German unless a plan brings its own */
export type Lang = { /* banner with a thin white outline */ outline?: boolean; title: string; close: [string, string]; know: string; note: string };
const DE: Lang = { title: TITLE, close: ["Warum", "zwickt’s?"], know: "Gut zu wissen: ", note: `${NOTE[0]} ${NOTE[1]}` };
export const EN: Lang = { title: "TWINGEBERT EXPLAINS", close: ["Twingebert", "explains your body"], know: "Good to know: ", note: "General information only, not a substitute for a medical examination or treatment. If symptoms are severe, new or persistent, please see a doctor." };
/* German episodes of 02.01.2027 (briefing "Zwickbert erklärt") */
export const DE2: Lang = { outline: true, title: "ZWICKBERT ERKLÄRT", close: ["Zwickbert", "erklärt deinen Körper."], know: "Gut zu wissen: ", note: "Dieses Video dient der allgemeinen Information und ersetzt keine ärztliche Beratung. Bei anhaltenden oder unklaren Beschwerden bitte ärztlichen Rat einholen." };
export type ZPlan = { /* level of pops and whooshes, 1 = as usual */ soft?: number; /* the note stays in the background: smaller, lower, without the heavy frame */ quiet?: boolean; /* seconds of picture before the voice starts */ lead?: number; lang?: Lang; /* per chapter (number in bg): left and right edge of what is drawn; the chapter is then shrunk and centred into the free width */ fit?: { [chapter: number]: [number, number] }; vo: string; mouth: number[]; end: number; seconds: number; phrases: Ph[]; bg: Chapter[]; pops: number[]; whoosh: number[]; hits: [at: number, dur: number, shake: number][]; source?: { from: number; to: number; text: string; dark?: boolean; y?: number }[] };
export const ZwickiReel: React.FC<{ plan: ZPlan; guides?: boolean; scene: (v: number, env: number) => React.ReactNode }> = ({ plan, guides, scene }) => {
  const frame = useCurrentFrame(), ld = plan.lead ?? 0, v = frame / FPS - VO - ld, env = plan.mouth[frame - Math.round((VO + ld) * FPS)] ?? 0, E = plan.end, e = ramp(v, E, E + 0.35), L = plan.lang ?? DE;
  const Q = plan.bg[plan.bg.length - 1][0]; // question chapter: the note is already there and stays to the end
  const hit = plan.hits.reduce((a, [t, d, s]) => a + (v >= t && v < t + d ? (1 - (v - t) / d) * s : 0), 0);
  return <AbsoluteFill style={{ background: plan.bg[0][1], fontFamily: FONT, overflow: "hidden" }}>
    <Audio loop src={staticFile("full-music.mp3")} volume={(f) => 0.15 * interpolate(f, [(plan.seconds - 1.2) * FPS, plan.seconds * FPS], [1, 0], clamp)} />
    <Sequence from={Math.round((VO + ld) * FPS)}><Audio src={staticFile(plan.vo)} /></Sequence>
    {plan.whoosh.map((t) => <S key={t} at={t + ld} src="sfx-whoosh.mp3" vol={0.13 * (plan.soft ?? 1)} />)}{plan.pops.map((t) => <S key={t} at={t + ld} src="sfx-pop.mp3" vol={0.32 * (plan.soft ?? 1)} n={16} />)}<S at={E + 0.1 + ld} src="sfx-ding.mp3" vol={0.4} n={16} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><Back bg={plan.bg} v={v} /><g transform={`translate(${Math.sin(frame * 2.3) * hit} ${Math.cos(frame * 3.1) * hit})`}>{scene(v, env)}</g>
      {plan.source?.map((q) => <text key={q.text} x={540} y={q.y ?? 1400} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={Math.min(30, 790 / (q.text.length * 0.56))} fill={q.dark ? "#fff" : NAVY} opacity={ramp(v, q.from, q.from + 0.2) * (1 - ramp(v, q.to - 0.2, q.to))}>{q.text}</text>)}</svg>
    <div style={{ position: "absolute", left: 65, right: 65, top: 300, textAlign: "center", opacity: 1 - ramp(v, E - 0.3, E - 0.1) }}><span style={{ display: "inline-block", background: HOT, color: "#fff", fontWeight: 800, fontSize: 36, padding: "6px 26px", borderRadius: 30, ...(L.outline ? { fontSize: 40, padding: "4px 30px", boxShadow: "0 0 0 4px #fff" } : {}) }}>{L.title}</span></div>
    <Words ph={plan.phrases} v={v} />
    <div style={{ position: "absolute", left: 65, right: 65, top: 296, textAlign: "center", color: NAVY, opacity: e, fontSize: 118, fontWeight: 900, letterSpacing: -5, lineHeight: 1, whiteSpace: "nowrap" }}>{L.close[0]}<br /><span style={{ fontSize: Math.min(118, 1540 / L.close[1].length), letterSpacing: L.close[1].length > 13 ? -3 : -5 }}>{L.close[1]}</span></div>
    <div style={{ position: "absolute", left: 165, width: 750, top: plan.quiet ? 1215 : 1140, background: plan.quiet ? "rgba(255,250,235,0.93)" : "#fff", border: plan.quiet ? "none" : `7px solid ${LINE}`, borderRadius: 34, padding: plan.quiet ? "16px 26px" : "20px 28px", color: NAVY, boxSizing: "border-box", transform: `scale(${pop(v, Q + 0.3, 14)})`, fontSize: plan.quiet ? 29 : 32, lineHeight: 1.26, fontWeight: 600 }}><b style={{ fontWeight: 900, color: plan.quiet ? NAVY : HOT }}>{L.know}</b>{L.note}</div>
    {guides && <><div style={{ position: "absolute", left: 65, right: 65, top: 269, bottom: 480, outline: "3px dashed blue" }} /><div style={{ position: "absolute", left: 940, right: 0, top: 900, bottom: 200, outline: "3px dashed red" }} /></>}
  </AbsoluteFill>;
};
