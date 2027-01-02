import React from "react";
import { At, BONE, FONT, FPS, LINE, Pt, SKIN, io, pop, ramp, rnd } from "./wolli-kit";
import { Actor, Asks, Chapter, GREEN, HOT, NAVY, Ph, Spot, W, ZPlan, inQ, where } from "./zwicki-kit";

/* Props and helpers for the Zwicki episodes 03 and later. Times are voice seconds, everything is drawn in video pixels. */
export const K = { stroke: LINE, strokeWidth: 9, strokeLinejoin: "round", strokeLinecap: "round" } as const;
export const YEL = "#FFD21F", MUS = "#E8505B", FLOOR = 1425;
export type Raw = [string, number][];
const clean = (s: string) => s.replace(/[^\p{L}\p{N}']/gu, "").toLowerCase();
/* time of the n-th occurrence of a spoken word */
export const timer = (raw: Raw) => (w: string, n = 1) => { const f = raw.filter(([t]) => clean(t) === clean(w))[n - 1]; if (!f) throw new Error(`word not spoken: ${w} ${n}`); return f[1]; };
/* script: one phrase per line, "/" starts a new text line, *word big, !word big and red, word=3 stands for three spoken words, ~ at the start = light text, ^ = key words white with a dark outline */
const phrases = (raw: Raw, script: string, end: number): Ph[] => {
  let i = 0; const out: Ph[] = [];
  script.trim().split("\n").forEach((row, r) => {
    let t = row.trim(); const dark = t.startsWith("~"); const pop = t.startsWith("^"); if (dark || pop) t = t.slice(1);
    const from = r ? raw[i][1] - 0.03 : -9;
    const ls = t.split("/").map((l) => l.trim().split(/\s+/).map((tok): W => { const m = tok.match(/^([*!]?)(.*?)(?:=(\d+))?$/)!, at = raw[i][1]; if (!m[3] && clean(m[2].replace("’", "'")) !== clean(raw[i][0])) throw new Error(`${m[2]} is not ${raw[i][0]}`); i += +(m[3] ?? 1); return [m[2], r ? at : -1, m[1] ? (m[1] === "!" ? "r" : "b") : undefined]; }));
    const bigs = ls.filter((l) => l.some((w) => w[2])).length, cap = bigs > 1 ? 104 : ls.length > 2 ? 138 : 158;
    out.push({ from, to: end, dark, pop, lines: ls.map((l) => { const len = (k: boolean) => l.filter((w) => !!w[2] === k).reduce((a, w) => a + w[0].length + 0.6, 0), b = len(true), n = len(false); if (!b) return { size: Math.min(56, 900 / (0.6 * n)), n: Math.min(56, 900 / (0.6 * n)), words: l }; return { size: Math.min(cap, (905 - n * 56 * 0.6) / (0.65 * b)), words: l }; }) });
  });
  if (i !== raw.length) throw new Error(`${raw.length - i} spoken words without text`);
  return out.map((p, k) => ({ ...p, to: out[k + 1]?.from ?? end }));
};
export const plan = (n: number, raw: Raw, mouth: number[], end: number, script: string, bg: Chapter[], more: Partial<ZPlan> = {}): ZPlan => ({ vo: `zwicki-${String(n).padStart(2, "0")}-vo.mp3`, mouth, end, seconds: Math.round((end + 2.45) * FPS) / FPS, phrases: phrases(raw, script, end), bg, pops: [], hits: [], ...more, whoosh: [...bg.slice(1).map((b) => b[0]), end - 0.1] });
const WIDE: [number, number] = [80, 935];
/* puts every chapter into the free width, see ZPlan.fit; feet stay on the floor */
export const fitted = (p: ZPlan, scene: (v: number, env: number) => React.ReactNode) => {
  const t = p.bg.map((_, i) => { const e = p.fit?.[i]; if (!e) return [1, 0]; const k = Math.min(1, (WIDE[1] - WIDE[0]) / (e[1] - e[0])); return [k, (WIDE[0] + WIDE[1]) / 2 - (k * (e[0] + e[1])) / 2]; });
  return (v: number, env: number) => { const i = p.bg.reduce((m, b, j) => (v >= b[0] ? j : m), 0), q = ramp(v, p.bg[i][0], p.bg[i][0] + 0.35, io), a = t[Math.max(0, i - 1)], k = a[0] + (t[i][0] - a[0]) * q, x = a[1] + (t[i][1] - a[1]) * q; return <g transform={`translate(${x} ${1425 * (1 - k)}) scale(${k})`}>{scene(v, env)}</g>; };
};
/* chapters with a source line are lifted, so that the line stays free under the feet */
export const lifted = (p: ZPlan, inner: (v: number, env: number) => React.ReactNode) => { const scene = fitted(p, inner); return (v: number, env: number) => { const l = (p.source ?? []).reduce((m, q) => { const i = p.bg.filter((b) => b[0] <= q.from + 0.01).length, a = p.bg[i - 1][0] + 0.1, b = (p.bg[i]?.[0] ?? 99) + 0.1; return Math.max(m, ramp(v, a, a + 0.3, io) * (1 - ramp(v, b, b + 0.3, io))); }, 0); return <g transform={`translate(0 ${-46 * l})`}>{scene(v, env)}</g>; }; };
export const Tag: React.FC<{ x: number; y: number; s: number; text: string; bg: string; color: string; f?: number }> = ({ x, y, s, text, bg, color, f = 46 }) => { const w = text.length * f * 0.64 + 56; return <At x={x} y={y} s={s}><rect x={-w / 2} y={-f * 0.85} width={w} height={f * 1.7} rx={f * 0.85} fill={bg} {...K} /><Txt s={f} c={color}>{text}</Txt></At>; };
export const show = (v: number, a: number, b: number) => v >= a && v < b;
/* a scene that pops in and shrinks out; wide ones (ground across the whole frame) slide in and out from below instead */
export const G: React.FC<{ v: number; a: number; b: number; x?: number; y?: number; wide?: boolean; children: React.ReactNode }> = ({ v, a, b, x = 540, y = 1180, wide, children }) => !show(v, a, b) ? null : wide ? <g transform={`translate(0 ${1300 * ((a < 0 ? 0 : 1 - ramp(v, a - 0.05, a + 0.3, io)) + ramp(v, b - 0.2, b, inQ))})`}>{children}</g> : <At x={x} y={y} s={(a < 0 ? 1 : pop(v, a, 15)) * (1 - ramp(v, b - 0.2, b, inQ))}><g transform={`translate(${-x} ${-y})`}>{children}</g></At>;
/* free width for everything drawn: 80 px on the left, the Instagram buttons from x = 940 on the right. fit() shrinks a drawing by k, feet stay on the floor, and moves its point x = from to x = to */
export const fit = (k: number, from: number, to: number) => ({ p: ([x, y]: Pt): Pt => [to + k * (x - from), FLOOR - k * (FLOOR - y)], t: `translate(${to - k * from} ${FLOOR * (1 - k)}) scale(${k})` });
export const on = (s: number, floor = FLOOR) => floor - 205 * s;
type Reach = [Pt, number][];
type Span<T> = [number, number, T];
const pick = <T,>(l: Span<T>[], v: number, d: T) => l.find(([a, b]) => v >= a && v < b)?.[2] ?? d;
/* Zwicki for a whole episode: places, moods and looks as lists; the last two places (question and end card) are added here */
export const Hero: React.FC<{ v: number; env: number; end: number; ask: number; spots: Spot[]; hands?: (p: { x: number; y: number; s: number }) => { left?: Reach; right?: Reach }; moods?: Span<"grin" | "sly" | "oops">[]; looks?: Span<Pt>[]; rot?: number; dy?: number; dx?: number; pinch?: number; kick?: number; children?: React.ReactNode }> = ({ v, env, end, ask, spots, hands, moods = [], looks = [], rot = 0, dy = 0, dx = 0, pinch = 0.3, kick = 0, children }) => {
  const w = where([...spots, [ask, 540, 968, 0.74], [end - 0.1, 540, 828, 1.22]], v), p = { x: w.x + dx, y: w.y + dy, s: w.s }, h = hands?.(p) ?? {};
  return <Actor v={v} env={env} {...p} rot={rot + Math.sin(v * 3) * 2} left={h.left} right={[...(h.right ?? []), [[p.x + 190, p.y - 150 + Math.sin(v * 13) * 16], ramp(v, end + 0.5, end + 0.8)]]} mood={pick(moods, v, "grin")} look={pick(looks, v, [0, 0.1])} blink={v > 2.6 && (v % 2.35) < 0.11} pinch={pinch} kick={kick + w.move * Math.sin(v * 24)}>{children}</Actor>;
};
export const Close: React.FC<{ v: number; ask: number; end: number; items: [string, string, string] }> = ({ v, ask, end, items }) => show(v, ask, end + 0.1) ? <Asks v={v} end={end} items={items.map((t, i) => [t, ask + 0.4 + i * 0.28])} /> : null;

/* ---------- props ---------- */
export const Txt: React.FC<{ x?: number; y?: number; s: number; c?: string; children: React.ReactNode }> = ({ x = 0, y = 0, s, c = NAVY, children }) => <text x={x} y={y + s * 0.36} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={s} fill={c}>{children}</text>;
export const Cross: React.FC<{ v: number; at: number; r?: number }> = ({ v, at, r = 120 }) => <>{[LINE, HOT].map((c, i) => <g key={c} stroke={c} strokeWidth={i ? 30 : 48} strokeLinecap="round">{[[-r, -r, r, r, 0], [r, -r, -r, r, 0.12]].map(([a, b, c2, d, t]) => { const k = ramp(v, at + t, at + t + 0.14); return k > 0 ? <path key={a} d={`M${a} ${b} L${a + (c2 - a) * k} ${b + (d - b) * k}`} /> : null; })}</g>)}</>;
export const Bolt: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = YEL }) => <path transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} d="M6 -40 L-20 6 H-2 L-8 40 L22 -8 H4 Z" fill={c} stroke={LINE} strokeWidth={7} strokeLinejoin="round" />;
export const Rays: React.FC<{ x: number; y: number; k: number; r?: number; n?: number; c?: string }> = ({ x, y, k, r = 70, n = 9, c = HOT }) => k <= 0 || k >= 1 ? null : <>{[...Array(n)].map((_, i) => { const a = (i / n) * Math.PI * 2, d = r + k * 60; return <path key={i} d={`M${x + Math.cos(a) * d} ${y + Math.sin(a) * d} l${Math.cos(a) * 46} ${Math.sin(a) * 46}`} stroke={i % 2 ? "#fff" : c} strokeWidth={16} strokeLinecap="round" opacity={1 - k} />; })}</>;
export const Zzz: React.FC<{ v: number; x: number; y: number; c?: string }> = ({ v, x, y, c = NAVY }) => <>{[0, 1, 2].map((i) => { const q = (v * 0.7 + i / 3 + 1) % 1; return <text key={i} x={x - q * 90} y={y - q * 110} fontFamily={FONT} fontWeight={900} fontSize={44 + q * 44} fill={c} opacity={Math.sin(q * Math.PI)}>Z</text>; })}</>;
export const Phone: React.FC<{ v: number; t?: string }> = ({ v, t = "112" }) => <g transform={`rotate(${Math.sin(v * 40) * 2.5})`}><rect x={-100} y={-175} width={200} height={350} rx={34} fill={NAVY} {...K} /><rect x={-80} y={-145} width={160} height={290} rx={16} fill="#fff" /><Txt y={-62} s={t === "112" ? 84 : 70} c={HOT}>{t}</Txt><circle cy={72} r={46} fill={GREEN} {...K} strokeWidth={7} /><path d="M-20 62 Q-16 94 20 92 L24 78 L8 72 L2 78 Q-6 74 -8 66 L-2 60 L-8 48 Z" fill="#fff" /></g>;
export const Quest: React.FC<{ v: number; c?: string }> = ({ v, c = "#fff" }) => <g transform={`rotate(${Math.sin(v * 5) * 7})`}>{[0, 1].map((i) => <text key={i} textAnchor="middle" y={160} fontFamily={FONT} fontWeight={900} fontSize={470} fill={c} stroke={i ? "none" : LINE} strokeWidth={34} strokeLinejoin="round">?</text>)}</g>;
export const Burger: React.FC = () => <><path d="M-110 -10 Q-108 -96 0 -98 Q108 -96 110 -10 Z" fill="#E9A04B" {...K} />{[[-50, -52], [-8, -72], [40, -56], [66, -30], [-20, -38]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx={9} ry={5} fill="#FFF0CF" />)}<path d="M-120 2 Q-90 30 -60 6 Q-30 30 0 6 Q30 30 60 6 Q90 30 120 2 L116 -12 H-116 Z" fill="#6CCB5F" {...K} strokeWidth={7} /><rect x={-112} y={20} width={224} height={32} rx={16} fill="#7B4327" {...K} /><path d="M-108 54 H108 Q108 92 70 92 H-70 Q-108 92 -108 54 Z" fill="#E9A04B" {...K} /></>;
/* a glass, base at 0/0; level 0..1 */
export const Glass: React.FC<{ v: number; level: number; c: string; fizz?: boolean; w?: number; h?: number }> = ({ v, level, c, fizz, w = 100, h = 290 }) => { const y = -14 - (h - 50) * level, q = w * 0.82; return <><path d={`M${-w} ${-h} H${w} L${q} 0 H${-q} Z`} fill="#fff" fillOpacity={0.55} {...K} strokeWidth={11} />{level > 0.02 && <path d={`M${-q - 0.18 * w * level + 9} ${y} Q0 ${y + Math.sin(v * 6) * 9} ${q + 0.18 * w * level - 9} ${y} L${q - 8} -9 H${-q + 8} Z`} fill={c} />}
  {fizz && [...Array(12)].map((_, i) => { const k = (v * 0.9 + rnd(i)) % 1; return <circle key={i} cx={(rnd(i, 2) - 0.5) * q * 1.5} cy={-20 + (y + 16) * k} r={6 + rnd(i, 3) * 7} fill="#fff" stroke={LINE} strokeWidth={4} opacity={1 - k ** 4} />; })}</>; };
/* lower leg seen from the side, ankle at 0/0, knee to the right, toes up; f < 0 points the foot; bulge swells the calf */
export const BigLeg: React.FC<{ f?: number; bulge?: number; len?: number; numb?: number; sore?: number; cloth?: string; face?: boolean; children?: React.ReactNode }> = ({ f = 0, bulge = 0, len = 800, numb = 0, sore = 0, cloth, face, children }) => {
  const b = 84 + bulge, skin = numb > 0 ? `color-mix(in srgb, #AEB6C4 ${numb * 100}%, ${SKIN})` : SKIN;
  return <><path d={`M${len} -82 C440 -82 200 -62 0 -44 L0 48 C110 58 170 ${b - 20} 300 ${b} C420 ${b} 500 86 ${len} 88 Z`} fill={SKIN} {...K} strokeWidth={10} />
    {sore > 0 && <ellipse cx={310} cy={b - 52} rx={140} ry={38 + bulge * 0.2} fill={HOT} opacity={sore} />}
    <path d={`M150 34 Q230 ${b - 42} 360 ${b - 36}`} stroke="#D99C74" strokeWidth={6} fill="none" strokeLinecap="round" />{children}
    <g transform={`rotate(${f})`}><path d="M44 -34 L26 -120 Q24 -208 -18 -214 Q-62 -212 -62 -150 L-70 34 Q-70 88 -18 88 Q34 84 46 44 Z" fill={skin} {...K} strokeWidth={10} /><path d="M-60 -150 Q-42 -140 -30 -152" stroke="#D99C74" strokeWidth={6} fill="none" strokeLinecap="round" /><ellipse cx={-20} cy={-190} rx={15} ry={12} fill="#fff" opacity={0.75} />
      {face && <g stroke={LINE} strokeWidth={8} fill="none" strokeLinecap="round"><path d="M-46 -82 Q-36 -70 -26 -82 M-8 -82 Q2 -70 12 -82" /><ellipse cx={-16} cy={-46} rx={9} ry={11} fill={LINE} /></g>}</g>
    <ellipse cx={14} cy={2} rx={34} ry={37} fill={skin} />
    {cloth && <path d={`M${len - 70} -98 Q${len - 84} 0 ${len - 70} 104 L${len + 30} 108 V-104 Z`} fill={cloth} {...K} strokeWidth={10} />}</>;
};
/* bent arm: shoulder, elbow, hand; nerve 0..1 drawn along the outside, flash = pulse position */
export const Arm: React.FC<{ sh: Pt; el: Pt; ha: Pt; xray?: number; nerve?: number; flash?: number; numb?: number; little?: number; ring?: number; spread?: number }> = ({ sh, el, ha, xray = 0, nerve = 0, flash = -1, numb = 0, little = 0, ring = 0, spread = 1 }) => {
  const u = (a: Pt, b: Pt): Pt => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]; }, f = u(el, ha), up = u(el, sh), o = u([0, 0], [-(f[0] + up[0]), -(f[1] + up[1])]);
  const add = (p: Pt, a: Pt, k: number, b: Pt = [0, 0], m = 0): Pt => [p[0] + a[0] * k + b[0] * m, p[1] + a[1] * k + b[1] * m], str = (p: Pt) => `${p[0]} ${p[1]}`, rot = (Math.atan2(f[1], f[0]) * 180) / Math.PI + 90;
  const d = `M${str(sh)} L${str(el)} L${str(ha)}`, n1 = add(sh, o, 34), a = add(el, up, 120, o, 42), e = add(el, o, 66), b = add(el, f, 120, o, 42), n2 = add(ha, f, -30, o, 26), dn = `M${str(n1)} L${str(a)} Q${str(e)} ${str(b)} L${str(n2)}`;
  const fin = [[-52, -26, -84, -96 * spread], [-26, -56, -36, -142], [6, -60, 10, -152], [38, -50, 50, -134]] as const, G2 = "#AEB6C4";
  const fingers = <g transform={`translate(${str(ha)}) rotate(${rot})`} fill="none" strokeLinecap="round">{fin.map(([x, y, q, w]) => <path key={x} d={`M${x} ${y} L${q} ${w}`} stroke={LINE} strokeWidth={48} />)}<path d="M52 20 L104 -30" stroke={LINE} strokeWidth={50} /><circle r={80} fill={SKIN} {...K} strokeWidth={10} /><path d="M50 20 L104 -30" stroke={SKIN} strokeWidth={34} />
    {fin.map(([x, y, q, w], i) => <path key={x} d={`M${x * 0.8} ${y * 0.7} L${q} ${w}`} stroke={i === 0 && little > 0 ? YEL : i < 2 && numb > 0 ? G2 : SKIN} strokeWidth={32} />)}{ring > 0 && <path d="M-34 -62 L-43 -138" stroke={YEL} strokeWidth={15} opacity={ring} />}</g>;
  return <><g fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={d} stroke={LINE} strokeWidth={166} /></g>{fingers}<g fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={`M${str(sh)} L${str(el)} L${str(add(ha, f, -20))}`} stroke={SKIN} strokeWidth={146} />
    {xray > 0 && <g opacity={xray}>{[[sh, add(el, up, 30)], [add(el, f, 30), add(ha, f, -60)]].map(([p, q], i) => <g key={i}><path d={`M${str(p)} L${str(q)}`} stroke={LINE} strokeWidth={64} /><path d={`M${str(p)} L${str(q)}`} stroke={BONE} strokeWidth={47} /></g>)}</g>}
    {nerve > 0 && [LINE, YEL].map((c, i) => <path key={c} d={dn} stroke={c} strokeWidth={i ? 17 : 31} pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - nerve} />)}
    {flash > 0 && flash < 1.15 && <path d={dn} stroke="#fff" strokeWidth={25} pathLength={1} strokeDasharray="0.14 3" strokeDashoffset={-flash} />}</g></>;
};
export const Note: React.FC<{ x: number; y: number; s?: number; r?: number; c?: string }> = ({ x, y, s = 1, r = 0, c = NAVY }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M10 0 V-78 L58 -92 V-16" fill="none" stroke={c} strokeWidth={12} strokeLinejoin="round" /><ellipse cx={-5} cy={3} rx={18} ry={13} fill={c} /><ellipse cx={43} cy={-13} rx={18} ry={13} fill={c} /></g>;
export const Heart: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => <path transform={`translate(${x} ${y}) scale(${s})`} opacity={o} d="M0 40 C-60 0 -52 -46 -22 -46 C-8 -46 0 -34 0 -26 C0 -34 8 -46 22 -46 C52 -46 60 0 0 40 Z" fill={HOT} {...K} strokeWidth={7} />;
export const Say: React.FC<{ x: number; y: number; s: number; t: string; r?: number; c?: string }> = ({ x, y, s, t, r = -7, c = HOT }) => { const w = t.length * 34 + 50; return <At x={x} y={y} s={s} rot={r}><path d={`M${w * 0.35} 40 L${w * 0.62} 96 L${w * 0.1} 48 Z`} fill="#fff" {...K} /><rect x={-w / 1.55} y={-62} width={w * 1.29} height={120} rx={60} fill="#fff" {...K} /><Txt s={82} c={c}>{t}</Txt></At>; };
export const Clock: React.FC<{ k: number }> = ({ k }) => <><circle r={92} fill="#fff" {...K} strokeWidth={12} />{[...Array(12)].map((_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -76 V-64" stroke={LINE} strokeWidth={7} />)}<path d={`M0 0 L0 -58 A58 58 0 ${k > 0.5 ? 1 : 0} 1 ${Math.sin(k * 6.28) * 58} ${-Math.cos(k * 6.28) * 58} Z`} fill={YEL} opacity={k > 0.02 && k < 0.99 ? 1 : 0} />{k >= 0.99 && <circle r={58} fill={YEL} />}<path transform={`rotate(${k * 360})`} d="M0 8 V-60" stroke={HOT} strokeWidth={12} strokeLinecap="round" /><circle r={9} fill={LINE} /></>;
export const Puffs: React.FC<{ v: number; x: number; y: number; dx?: number }> = ({ v, x, y, dx = 120 }) => <>{[0, 1, 2].map((i) => { const k = (v * 1.1 + i / 3) % 1; return <circle key={i} cx={x + dx * k} cy={y - 18 * k} r={12 + 24 * k} fill="#fff" {...K} strokeWidth={6} opacity={1 - k ** 3} />; })}</>;
export const OUT = { jog: { top: "#FF9F1C", pants: "#2B3A67", hair: "#2A1B14" }, tee: { top: "#35B58A", pants: "#3C4C7A", hair: "#D98C3A" }, knit: { top: "#9B6BF2", stripe: "#B995FF", pants: "#2F3F6B", hair: "#3B2418" }, red: { top: "#F26D9B", pants: "#35507A", hair: "#5B2E1C" } };
export const Brain: React.FC = () => <><path d="M-104 20 C-130 -30 -96 -82 -52 -78 C-36 -110 30 -112 48 -82 C98 -86 126 -36 104 8 C112 50 70 72 40 60 C10 84 -36 80 -50 60 C-84 68 -108 48 -104 20 Z" fill="#FF9DB8" {...K} strokeWidth={10} /><path d="M0 -94 V66 M-60 -40 Q-30 -50 -28 -18 M-74 16 Q-44 4 -34 30 M40 -50 Q34 -18 66 -22 M34 30 Q50 6 78 18" stroke="#C9567B" strokeWidth={9} fill="none" strokeLinecap="round" /></>;
