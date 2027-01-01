import "./fonts";
import React from "react";
import { AbsoluteFill } from "remotion";
import { Body, Claw, Face, LUMP, Limb, aim } from "./Zwicki";
import { FONT, LINE } from "./wolli-kit";

/* Draft: Zwickbert as explorer of the body. Same lump, face and movement as ZwickiA; new are glasses, head lamp, golden pincers, trainers and a backpack.
   No white coat, no doctor's title and no red cross (protected emblem), the backpack carries a heart instead. */
const CORAL = "#FF6652", CORAL_D = "#E2412F", GOLD = "#FFC233", TEAL = "#17A8A0", BLUE = "#2F74D0", NAVY = "#14213D", HOT = "#E2402F";
const HEART = "M0 92 C-176 -22 -122 -140 0 -62 C122 -140 176 -22 0 92 Z";
const J = { stroke: LINE, strokeLinejoin: "round", strokeLinecap: "round" } as const;
type P2 = [number, number];
/* colours of the equipment: bunt = first draft, ruhig = everything dark blue, only the pincers golden, pur = glasses and lamp only, no backpack */
type Kit = { claw: string; shoe: string; strap: string; pack: string; pocket: string; stripe?: string; heart: string; bag: boolean; coat?: boolean };
const KITS = { bunt: { claw: GOLD, shoe: TEAL, strap: TEAL, pack: BLUE, pocket: "#4C8DE3", stripe: "#FFD93B", heart: HOT, bag: true }, ruhig: { claw: GOLD, shoe: "#34436B", strap: "#34436B", pack: "#34436B", pocket: "#465887", heart: HOT, bag: true }, pur: { claw: CORAL, shoe: "#34436B", strap: "", pack: "", pocket: "", heart: "", bag: false }, kittel: { claw: CORAL, shoe: "#34436B", strap: "", pack: "", pocket: "", heart: HOT, bag: false, coat: true } } satisfies Record<string, Kit>;

const Shoe: React.FC<{ x: number; y: number; s: number; c: string }> = ({ x, y, s, c }) => <g transform={`translate(${x} ${y}) scale(${s} 1)`} {...J}>
  <path d="M-26 8 V-20 Q-26 -32 -12 -30 L10 -28 Q16 -10 38 -6 Q54 -2 52 12 Z" fill={c} strokeWidth={8} />
  <path d="M28 -9 Q52 -6 52 12 H24 Q20 0 28 -9 Z" fill="#fff" strokeWidth={6} /><path d="M-30 8 H55 Q58 24 44 24 H-20 Q-32 24 -30 8 Z" fill="#fff" strokeWidth={8} /><path d="M2 -18 L16 -24 M9 -6 L23 -13" stroke="#fff" strokeWidth={6} /></g>;
const Pack: React.FC<{ x: number; s?: number; k: Kit }> = ({ x, s = 1, k }) => <g transform={`translate(${x} 22) scale(${s})`} {...J}>
  <path d="M-30 -98 Q-30 -124 0 -124 Q30 -124 30 -98" fill="none" strokeWidth={24} /><path d="M-30 -98 Q-30 -124 0 -124 Q30 -124 30 -98" fill="none" stroke={k.pocket} strokeWidth={9} />
  <rect x={-92} y={-98} width={184} height={196} rx={46} fill={k.pack} strokeWidth={10} />{k.stripe && <path d="M-92 14 H92" stroke={k.stripe} strokeWidth={15} strokeLinecap="butt" />}<rect x={-92} y={-98} width={184} height={196} rx={46} fill="none" strokeWidth={10} />
  <rect x={-58} y={36} width={116} height={48} rx={17} fill={k.pocket} strokeWidth={7} /><circle cy={-42} r={37} fill="#fff" strokeWidth={7} /><path transform="translate(0 -38) scale(0.235)" d={HEART} fill={k.heart} stroke="none" /></g>;

/* white coat: the back part hangs behind the body, two open front parts leave face and belly free */
const CoatBack: React.FC = () => <path d="M-126 10 Q-150 90 -146 134 Q0 158 146 134 Q150 90 126 10 Z" fill="#D9E2EC" {...J} strokeWidth={10} />;
const CoatFront: React.FC<{ dx: number; back: boolean }> = ({ dx, back }) => back ? <g {...J}><path d="M-120 -24 Q0 16 120 -24 Q152 60 148 136 Q0 162 -148 136 Q-152 60 -120 -24 Z" fill="#fff" strokeWidth={10} /><path d="M0 90 V148 M-46 62 H46" fill="none" strokeWidth={7} /></g> : <g {...J}>{[-1, 1].map((s) => { const e = (x: number) => s * x + dx * (x < 120 ? 1 : 0); return <g key={s}>
  <path d={`M${s * 122} -22 Q${s * 154} 62 ${s * 148} 136 Q${e(112)} 150 ${e(66)} 146 Q${e(70)} 104 ${e(84)} 62 Q${e(98)} 18 ${s * 122} -22 Z`} fill="#fff" strokeWidth={10} />
  <path d={`M${s * 122} -22 Q${e(92)} 8 ${e(70)} 52 L${e(92)} 66 L${e(88)} 82 L${e(108)} 60 Q${s * 126} 20 ${s * 122} -22 Z`} fill="#EEF3F8" strokeWidth={7} />
  <path d={`M${e(90)} 92 H${s * 130} V116 Q${e(110)} 124 ${e(90)} 116 Z`} fill="#fff" strokeWidth={6} />{s > 0 && <path transform={`translate(${e(110)} 104) scale(0.1)`} d={HEART} fill={HOT} stroke="none" />}</g>; })}</g>;
/* turn -1 .. 1 = looks to the left / right, back = seen from behind, lamp 0 .. 1 = brightness */
export const Forscher: React.FC<Body & { turn?: number; back?: boolean; lamp?: number; kit?: keyof typeof KITS }> = ({ env = 0, mood = "grin", look = [0, 0], blink = false, hands = [[-196, -64], [196, -64]], pinch = 0.25, kick = 0, v = 0, turn = 0, back = false, lamp = 1, kit = "ruhig" }) => {
  const q: Kit = KITS[kit];
  const id = React.useId().replace(/:/g, ""), fx = turn * 30;
  const arm = (i: number) => { const h = hands[i], f: P2 = [i ? 120 : -120, 26], mx = (f[0] + h[0]) / 2 + (i ? 20 : -20), my = (f[1] + h[1]) / 2 + 14; return <g key={i}><Limb d={`M${f[0]} ${f[1]} Q${mx} ${my} ${h[0]} ${h[1]}`} color={CORAL} />{q.coat && (() => { const l = (a: number, b: number, k: number) => a + (b - a) * k, K = 0.66, a: P2 = [l(f[0], mx, K), l(f[1], my, K)], b: P2 = [l(mx, h[0], K), l(my, h[1], K)], e: P2 = [l(a[0], b[0], K), l(a[1], b[1], K)], d = `M${f[0]} ${f[1]} Q${a[0]} ${a[1]} ${e[0]} ${e[1]}`; return [[LINE, 54], ["#fff", 36]].map(([c, w]) => <path key={c} d={d} stroke={c as string} strokeWidth={w as number} strokeLinecap="round" fill="none" />); })()}<Claw x={h[0]} y={h[1]} rot={aim([mx, my], h)} k={pinch} color={q.claw} /></g>; };
  const behind = (i: number) => (i ? hands[1][0] < -135 : hands[0][0] > 135);
  return <g><clipPath id={id}><path d={LUMP} /></clipPath>{q.coat && <CoatBack />}
    {[-1, 1].map((s) => { const dx = s * kick * 22, dy = -Math.abs(kick) * (s > 0 ? 16 : 4); return <g key={s}><Limb d={`M${s * 46} 110 L${s * 46 + dx} ${180 + dy}`} color={CORAL} /><Shoe c={q.shoe} x={s * 50 + dx} y={182 + dy} s={turn ? Math.sign(turn) : s} /></g>; })}
    {!back && lamp > 0 && <><circle cx={fx} cy={-112} r={104} fill="#FFF7C2" opacity={0.35 * lamp} /><circle cx={fx} cy={-112} r={72} fill="#FFF7C2" opacity={0.55 * lamp} /></>}
    {[-1, 0, 1].map((s) => <path key={s} d={`M${s * 15} -126 Q${s * 22 + Math.sin(v * 6) * 5} -160 ${s * 40 + Math.sin(v * 6) * 8} ${-186 + Math.abs(s) * 14}`} {...J} strokeWidth={13} fill="none" />)}
    {q.bag && !back && turn !== 0 && <Pack k={q} x={-turn * 92} s={0.94} />}{q.bag && !back && !turn && <rect x={-164} y={-64} width={328} height={166} rx={50} fill={q.pack} {...J} strokeWidth={10} />}
    {[0, 1].filter((i) => back || behind(i)).map(arm)}
    <path d={LUMP} fill={CORAL} {...J} strokeWidth={10} />
    {[[-70, 92, 9], [84, 78, 12], [-90, 66, 13]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill={CORAL_D} opacity={0.55} />)}
    <g clipPath={`url(#${id})`}>{/* head band, straps */}
      {[LINE, "#3B4358"].map((c, i) => <path key={c} d="M-160 -62 Q0 -140 160 -62" stroke={c} strokeWidth={i ? 21 : 37} fill="none" />)}
      {q.bag && !back && [-1, 1].map((s) => [LINE, q.strap].map((c, i) => <path key={c + s} d={`M${s * 138 + fx * 0.4} -40 Q${s * 88 + fx * 0.4} 40 ${s * 116 + fx * 0.4} 130`} stroke={c} strokeWidth={i ? 15 : 30} fill="none" />))}</g>
    <path d={LUMP} fill="none" {...J} strokeWidth={10} />
    {q.coat && <CoatFront dx={fx * 0.5} back={back} />}
    {back ? q.bag && <Pack k={q} x={0} s={0.98} /> : <g transform={`translate(${fx} 0)`}>
      {[-1, 1].map((s) => <circle key={s} cx={s * 51} cy={-28} r={45} fill="#FFB3A6" />)}<Face y={-28} gap={51} r={31} env={env} mood={mood} look={look} blink={blink} lid={CORAL} my={46} />
      {/* glasses */}{[-1, 1].map((s) => <g key={s}><circle cx={s * 51} cy={-28} r={46} fill="none" stroke={NAVY} strokeWidth={10} /></g>)}<path d="M-9 -34 Q0 -42 9 -34" stroke={NAVY} strokeWidth={12} fill="none" />
      {/* lamp */}<circle cy={-108} r={31} fill="#C9D1DC" {...J} strokeWidth={8} /><circle cy={-108} r={19} fill={lamp > 0 ? "#FFF0A0" : "#8B95A5"} stroke={LINE} strokeWidth={5} /><path d="M-9 -113 q3 -7 9 -8" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" /></g>}
    {!back && [0, 1].filter((i) => !behind(i)).map(arm)}</g>;
};

const T: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode }> = ({ x, y, s, c = NAVY, children }) => <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={s} letterSpacing={-s * 0.02} fill={c}>{children}</text>;
const Panel: React.FC<{ x: number; y: number; w: number; h: number; c: string; d: string; id: string; cy?: number; children: React.ReactNode }> = ({ x, y, w, h, c, d, id, cy = h / 2, children }) => <g transform={`translate(${x} ${y})`}><clipPath id={id}><rect width={w} height={h} rx={38} /></clipPath><g clipPath={`url(#${id})`}><rect width={w} height={h} fill={c} /><g transform={`translate(${w / 2} ${cy})`}>{[...Array(12)].map((_, i) => <path key={i} transform={`rotate(${i * 30 + 8})`} d="M0 0 L-110 -900 H110 Z" fill={d} opacity={0.75} />)}</g>{children}</g></g>;
/* sheet for the comparison of the colours, 1080 x 1350 */
export const ForscherBlatt: React.FC = () => <AbsoluteFill style={{ background: "#fff" }}><svg width={1080} height={1350}>
  {(["pur", "kittel"] as const).map((k, i) => { const x = 20 + i * 525, n = i + 1; return <g key={k}>
    <Panel id={`a${n}`} x={x} y={20} w={515} h={640} c="#9FD8FF" d="#88CBF8"><T x={257} y={84} s={50}>{["Ganz pur", "Mit Kittel"][i]}</T><ellipse cx={257} cy={572} rx={146} ry={15} fill={NAVY} opacity={0.15} /><g transform="translate(257 372) scale(1)"><Forscher kit={k} env={0.5} look={[0.1, 0]} hands={[[-186, -76], [186, -76]]} /></g></Panel>
    <Panel id={`b${n}`} x={x} y={672} w={515} h={324} c="#FFC933" d="#FFB61A"><path transform="translate(140 158) scale(0.82)" d={HEART} fill={HOT} {...J} strokeWidth={13} /><g transform="translate(345 164) scale(0.62)"><Forscher kit={k} mood="sly" env={0.4} look={[-0.9, -0.1]} pinch={0.95} hands={[[-240, -50], [180, -84]]} /></g></Panel>
    <Panel id={`c${n}`} x={x} y={1008} w={515} h={322} c="#5A1626" d="#6B1C2E"><path d="M-20 42 Q257 0 540 42 V-20 H-20 Z M-20 288 Q257 256 540 288 V350 H-20 Z" fill="#EF6E78" {...J} strokeWidth={9} /><path d="M166 98 L530 20 V272 Z" fill="#FFF3A6" opacity={0.42} /><g transform="translate(150 162) scale(0.56)"><Forscher kit={k} turn={1} env={0.3} look={[0.9, 0]} kick={0.9} hands={[[-176, 20], [188, -60]]} /></g></Panel></g>; })}
</svg></AbsoluteFill>;
