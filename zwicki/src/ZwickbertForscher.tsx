import "./fonts";
import React from "react";
import { AbsoluteFill } from "remotion";
import { Body, Claw, Face, LUMP, Limb, ZwickiA, aim } from "./Zwicki";
import { FONT, LINE } from "./wolli-kit";

/* Draft: Zwickbert as explorer of the body. Same lump, face and movement as ZwickiA; new are glasses, head lamp, golden pincers, trainers and a backpack.
   No white coat, no doctor's title and no red cross (protected emblem), the backpack carries a heart instead. */
const CORAL = "#FF6652", CORAL_D = "#E2412F", GOLD = "#FFC233", TEAL = "#17A8A0", BLUE = "#2F74D0", NAVY = "#14213D", HOT = "#E2402F";
const HEART = "M0 92 C-176 -22 -122 -140 0 -62 C122 -140 176 -22 0 92 Z";
const J = { stroke: LINE, strokeLinejoin: "round", strokeLinecap: "round" } as const;
type P2 = [number, number];

const Shoe: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s} 1)`} {...J}>
  <path d="M-26 8 V-20 Q-26 -32 -12 -30 L10 -28 Q16 -10 38 -6 Q54 -2 52 12 Z" fill={TEAL} strokeWidth={8} />
  <path d="M28 -9 Q52 -6 52 12 H24 Q20 0 28 -9 Z" fill="#fff" strokeWidth={6} /><path d="M-30 8 H55 Q58 24 44 24 H-20 Q-32 24 -30 8 Z" fill="#fff" strokeWidth={8} /><path d="M2 -18 L16 -24 M9 -6 L23 -13" stroke="#fff" strokeWidth={6} /></g>;
const Pack: React.FC<{ x: number; s?: number }> = ({ x, s = 1 }) => <g transform={`translate(${x} 22) scale(${s})`} {...J}>
  <path d="M-30 -98 Q-30 -124 0 -124 Q30 -124 30 -98" fill="none" strokeWidth={24} /><path d="M-30 -98 Q-30 -124 0 -124 Q30 -124 30 -98" fill="none" stroke={TEAL} strokeWidth={9} />
  <rect x={-92} y={-98} width={184} height={196} rx={46} fill={BLUE} strokeWidth={10} /><path d="M-92 14 H92" stroke="#FFD93B" strokeWidth={15} strokeLinecap="butt" /><rect x={-92} y={-98} width={184} height={196} rx={46} fill="none" strokeWidth={10} />
  <rect x={-58} y={36} width={116} height={48} rx={17} fill="#4C8DE3" strokeWidth={7} /><circle cy={-42} r={37} fill="#fff" strokeWidth={7} /><path transform="translate(0 -38) scale(0.235)" d={HEART} fill={HOT} stroke="none" /></g>;

/* turn -1 .. 1 = looks to the left / right, back = seen from behind, lamp 0 .. 1 = brightness */
export const Forscher: React.FC<Body & { turn?: number; back?: boolean; lamp?: number }> = ({ env = 0, mood = "grin", look = [0, 0], blink = false, hands = [[-196, -64], [196, -64]], pinch = 0.25, kick = 0, v = 0, turn = 0, back = false, lamp = 1 }) => {
  const id = React.useId().replace(/:/g, ""), fx = turn * 30;
  const arm = (i: number) => { const h = hands[i], f: P2 = [i ? 120 : -120, 26], mx = (f[0] + h[0]) / 2 + (i ? 20 : -20), my = (f[1] + h[1]) / 2 + 14; return <g key={i}><Limb d={`M${f[0]} ${f[1]} Q${mx} ${my} ${h[0]} ${h[1]}`} color={CORAL} /><Claw x={h[0]} y={h[1]} rot={aim([mx, my], h)} k={pinch} color={GOLD} /></g>; };
  const behind = (i: number) => (i ? hands[1][0] < -135 : hands[0][0] > 135);
  return <g><clipPath id={id}><path d={LUMP} /></clipPath>
    {[-1, 1].map((s) => { const dx = s * kick * 22, dy = -Math.abs(kick) * (s > 0 ? 16 : 4); return <g key={s}><Limb d={`M${s * 46} 110 L${s * 46 + dx} ${180 + dy}`} color={CORAL} /><Shoe x={s * 50 + dx} y={182 + dy} s={turn ? Math.sign(turn) : s} /></g>; })}
    {!back && lamp > 0 && <><circle cx={fx} cy={-112} r={104} fill="#FFF7C2" opacity={0.35 * lamp} /><circle cx={fx} cy={-112} r={72} fill="#FFF7C2" opacity={0.55 * lamp} /></>}
    {[-1, 0, 1].map((s) => <path key={s} d={`M${s * 15} -126 Q${s * 22 + Math.sin(v * 6) * 5} -160 ${s * 40 + Math.sin(v * 6) * 8} ${-186 + Math.abs(s) * 14}`} {...J} strokeWidth={13} fill="none" />)}
    {!back && <Pack x={-turn * 92} s={turn ? 0.94 : 1.0} />}{!back && !turn && <rect x={-164} y={-64} width={328} height={166} rx={50} fill={BLUE} {...J} strokeWidth={10} />}
    {[0, 1].filter((i) => back || behind(i)).map(arm)}
    <path d={LUMP} fill={CORAL} {...J} strokeWidth={10} />
    {[[-70, 92, 9], [84, 78, 12], [-90, 66, 13]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill={CORAL_D} opacity={0.55} />)}
    <g clipPath={`url(#${id})`}>{/* head band, straps */}
      {[LINE, "#3B4358"].map((c, i) => <path key={c} d="M-160 -62 Q0 -140 160 -62" stroke={c} strokeWidth={i ? 21 : 37} fill="none" />)}
      {!back && [-1, 1].map((s) => [LINE, TEAL].map((c, i) => <path key={c + s} d={`M${s * 138 + fx * 0.4} -40 Q${s * 88 + fx * 0.4} 40 ${s * 116 + fx * 0.4} 130`} stroke={c} strokeWidth={i ? 15 : 30} fill="none" />))}</g>
    <path d={LUMP} fill="none" {...J} strokeWidth={10} />
    {back ? <Pack x={0} s={0.98} /> : <g transform={`translate(${fx} 0)`}>
      {[-1, 1].map((s) => <circle key={s} cx={s * 51} cy={-28} r={45} fill="#FFB3A6" />)}<Face y={-28} gap={51} r={31} env={env} mood={mood} look={look} blink={blink} lid={CORAL} my={46} />
      {/* glasses */}{[-1, 1].map((s) => <g key={s}><circle cx={s * 51} cy={-28} r={46} fill="none" stroke={NAVY} strokeWidth={10} /></g>)}<path d="M-9 -34 Q0 -42 9 -34" stroke={NAVY} strokeWidth={12} fill="none" />
      {/* lamp */}<circle cy={-108} r={31} fill="#C9D1DC" {...J} strokeWidth={8} /><circle cy={-108} r={19} fill={lamp > 0 ? "#FFF0A0" : "#8B95A5"} stroke={LINE} strokeWidth={5} /><path d="M-9 -113 q3 -7 9 -8" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" /></g>}
    {!back && [0, 1].filter((i) => !behind(i)).map(arm)}</g>;
};

const T: React.FC<{ x: number; y: number; s: number; c?: string; children: React.ReactNode }> = ({ x, y, s, c = NAVY, children }) => <text x={x} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={s} letterSpacing={-s * 0.02} fill={c}>{children}</text>;
const Panel: React.FC<{ x: number; y: number; w: number; h: number; c: string; d: string; id: string; cy?: number; children: React.ReactNode }> = ({ x, y, w, h, c, d, id, cy = h / 2, children }) => <g transform={`translate(${x} ${y})`}><clipPath id={id}><rect width={w} height={h} rx={38} /></clipPath><g clipPath={`url(#${id})`}><rect width={w} height={h} fill={c} /><g transform={`translate(${w / 2} ${cy})`}>{[...Array(12)].map((_, i) => <path key={i} transform={`rotate(${i * 30 + 8})`} d="M0 0 L-110 -900 H110 Z" fill={d} opacity={0.75} />)}</g>{children}</g></g>;
/* sheet for the comparison, 1080 x 1350 */
export const ForscherBlatt: React.FC = () => <AbsoluteFill style={{ background: "#fff" }}><svg width={1080} height={1350}>
  <Panel id="p1" x={30} y={30} w={500} h={690} c="#FFC933" d="#FFB61A"><T x={250} y={92} s={54}>Jetzt</T><ellipse cx={250} cy={612} rx={150} ry={16} fill={NAVY} opacity={0.16} /><g transform="translate(250 398) scale(1.06)"><ZwickiA env={0.5} look={[0.1, 0]} hands={[[-172, -76], [172, -76]]} /></g></Panel>
  <Panel id="p2" x={550} y={30} w={500} h={690} c="#A6E8C6" d="#8FDEB4"><T x={250} y={92} s={54} c={HOT}>Körperforscher</T><ellipse cx={250} cy={618} rx={150} ry={16} fill={NAVY} opacity={0.16} /><g transform="translate(250 398) scale(1.06)"><Forscher env={0.5} look={[0.1, 0]} hands={[[-178, -76], [178, -76]]} /></g></Panel>
  <Panel id="p3" x={30} y={740} w={500} h={280} c="#FFD1E0" d="#FFC1D5"><path transform="translate(118 138) scale(0.95)" d={HEART} fill={HOT} {...J} strokeWidth={12} /><g transform="translate(345 138) scale(0.56)"><Forscher mood="sly" env={0.4} look={[-0.9, -0.1]} pinch={0.95} hands={[[-252, -30], [180, -80]]} /></g></Panel>
  <Panel id="p4" x={550} y={740} w={500} h={280} c="#5A1626" d="#6B1C2E"><path d="M0 48 Q250 0 500 48 V-20 H0 Z M0 246 Q250 212 500 246 V300 H0 Z" fill="#EF6E78" {...J} strokeWidth={9} /><path d="M180 86 L520 10 V250 Z" fill="#FFF3A6" opacity={0.42} /><g transform="translate(160 142) scale(0.5)"><Forscher turn={1} env={0.3} mood="oops" look={[0.9, 0]} kick={0.9} hands={[[-172, 20], [188, -60]]} /></g></Panel>
  <Panel id="p5" x={30} y={1040} w={500} h={280} c="#9FD8FF" d="#88CBF8"><g transform="translate(132 138) scale(0.52)"><Forscher turn={-1} env={0.5} look={[-0.7, 0]} hands={[[-184, -76], [150, 84]]} /></g><g transform="translate(372 138) scale(0.52)"><Forscher back hands={[[-168, 76], [180, -80]]} /></g></Panel>
  <Panel id="p6" x={550} y={1040} w={500} h={280} c="#FFF3DC" d="#FFE9C4"><T x={250} y={56} s={32}>So klein im Feed:</T>{[[135, 0], [365, 1]].map(([x, n]) => <g key={x}><circle cx={x} cy={166} r={84} fill={n ? "#A6E8C6" : "#FFC933"} /><g transform={`translate(${x} ${n ? 166 : 168}) scale(0.34)`}>{n ? <Forscher env={0.4} hands={[[-166, -70], [166, -70]]} /> : <ZwickiA env={0.4} hands={[[-166, -70], [166, -70]]} />}</g></g>)}</Panel>
</svg></AbsoluteFill>;
