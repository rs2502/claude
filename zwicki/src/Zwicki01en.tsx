import React from "react";
import mouth from "./zwicki-01-en-mouth.json";
import words from "./zwicki-01-en-words.json";
import { At, BONE, io, pop, ramp } from "./wolli-kit";
import { HOT } from "./zwicki-kit";
import { Arm, Clock, K, Raw, YEL, timer } from "./zwicki-parts";
import { Leaf } from "./zwicki-props";
import { hop, mix } from "./Zwicki11scene";
import { Boy, Burst, Label, Mug2, No, Sc, Shade, cover, episode, jit, kick, line, wob } from "./zwicki-boy";

/* Episode 1 in English: why do your knuckles crack? */
const T = timer(words as Raw);
const CR = [-0.3, 0.62, 1.3], crack = (v: number, t = CR) => t.reduce((a, q) => Math.max(a, kick(v, q, 5)), 0);
/* end of a bone; the head is at 0/0, the shaft goes to the left */
export const End: React.FC<{ face?: React.ReactNode }> = ({ face }) => <><path d="M-1100 0 H-60" {...line(182)} /><circle cx={-26} cy={-62} r={98} fill={BONE} {...K} strokeWidth={28} /><circle cx={-26} cy={62} r={98} fill={BONE} {...K} strokeWidth={28} /><path d="M-1100 0 H-60" {...line(154, BONE)} /><circle cx={-26} cy={-62} r={99} fill={BONE} /><circle cx={-26} cy={62} r={99} fill={BONE} />{face}</>;
/* the joint, g = gap, b = bubble */
export const Joint: React.FC<{ v: number; g: number; b: number; snap: number }> = ({ v, g, b, snap }) => { const y = 1120, w = 250 + g * 130; return <><path d={`M${430 - w} ${y - 190} Q430 ${y - 280 + g * 50} ${430 + w} ${y - 190} V${y + 190} Q430 ${y + 280 - g * 50} ${430 - w} ${y + 190} Z`} fill="#8ED8FF" {...K} strokeWidth={34} /><path d={`M${430 - w} ${y - 190} Q430 ${y - 280 + g * 50} ${430 + w} ${y - 190} V${y + 190} Q430 ${y + 280 - g * 50} ${430 - w} ${y + 190} Z`} {...line(14, "#FF9DB8")} />
  <clipPath id="jc01"><path d={`M-200 600 H1300 V1700 H-200 Z`} /></clipPath><g clipPath="url(#jc01)"><g transform={`translate(${352 - g * 105 + jit(v, 5) * snap} ${y})`}><End face={<Mug2 v={v} x={-40} y={-10} s={0.72} mood={snap > 0.3 ? "oh" : "happy"} look={[0.8, 0]} />} /></g><g transform={`translate(${508 + g * 105 + jit(v, 6) * snap} ${y}) scale(-1 1)`}><End /></g></g>
  {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={430 + wob(v + i * 2, 2, 26)} cy={y - 190 + i * 92 + wob(v + i, 3, 12)} rx={9} ry={13} fill="#fff" opacity={0.85} />)}
  {b > 0 && <g transform={`translate(430 ${y}) scale(${b * (1 + wob(v, 9, 0.04))})`}><circle r={104} fill="#E9F9FF" {...K} strokeWidth={13} /><path d="M-62 -34 A72 72 0 0 1 -14 -72" {...line(16, "#fff")} /><Mug2 v={v} x={0} y={0} s={0.86} mood="awake" /></g>}{snap > 0.06 && <Burst v={v} x={430} y={y} r={150 + (1 - snap) * 130} n={18} l={90} w={19} c={YEL} />}</>; };
export const Hand: React.FC<{ v: number; x: number; f?: number; mood: React.ComponentProps<typeof Mug2>["mood"]; flip?: boolean; r?: number }> = ({ v, x, mood, flip, r = 0 }) => <g transform={`translate(${x} 1200) rotate(${r}) scale(${flip ? -1.42 : 1.42} 1.42)`}><Arm sh={[0, 700]} el={[0, 400]} ha={[0, 0]} /><g transform={`scale(${flip ? -1 : 1} 1)`}><Mug2 v={v} x={0} y={-10} s={0.66} mood={mood} /></g></g>;
const SCENES: Sc[] = [
  { at: -9, c: ["#7B22D1", "#9238E6"], hero: (v) => ({ x: 822, s: 0.74, mood: "oops", look: [-0.9, -0.3], left: [[[748, 1290], 1]], right: [[[896, 1290], 1]], sq: crack(v) * 0.14 }),
    draw: (v) => { const c = crack(v); return <><Shade x={410} w={215} /><Boy v={v} x={410 + jit(v, 7) * c} y={1430} s={1.0} mood="shock" look={[0, 0.9]} tilt={wob(v, 4, 2)} arms={[[[-176, -196], [-24 - c * 20, -236]], [[176, -196], [24 + c * 20, -228]]]} /><Burst v={v} x={410} y={1196} r={52 + c * 50} n={10} l={34 + c * 34} w={16} c={YEL} />{[-1, 1].map((q) => [-28, 0, 28].map((a) => <path key={`${q}${a}`} transform={`translate(${410 + q * 205} 1190) rotate(${q > 0 ? a : 180 + a})`} d={`M${18 + c * 22} 0 h${40 + c * 24}`} {...line(24)} />))}{[-1, 1].map((q) => [-28, 0, 28].map((a) => <path key={`y${q}${a}`} transform={`translate(${410 + q * 205} 1190) rotate(${q > 0 ? a : 180 + a})`} d={`M${18 + c * 22} 0 h${40 + c * 24}`} {...line(11, YEL)} />))}</>; } },
  { at: T("Bones") - 0.12, c: ["#9FD8FF", "#86CCFC"], hero: (v) => ({ x: 830, s: 0.7, mood: v > T("Nope") - 0.1 ? "sly" : "oops", look: [-0.9, -0.5], right: [[[930, 1180 + wob(v, 16, 28)], v > T("Nope") - 0.1 ? 1 : 0]] }),
    draw: (v) => { const r = wob(v, 15, 44) * (v < T("Nope") ? 1 : 0); return <><g transform={`translate(${400 + r} 960) rotate(8)`}><End face={<Mug2 v={v} x={-30} y={-10} s={0.76} mood={v < T("Nope") ? "pain" : "happy"} />} /></g><g transform={`translate(${410 - r} 1215) rotate(-6) scale(-1 1)`}><End /></g>{r !== 0 && <Burst v={v} x={410} y={1085} r={70} n={12} l={50} c="#FFE34D" />}<No v={v} at={T("Nope") - 0.04} x={410} y={1090} r={250} /></>; } },
  { at: T("Your", 2) - 0.1, c: ["#FFD1DC", "#FFBFCE"], hero: (v) => { const p = ramp(v, T("Pull") - 0.1, T("on") + 0.1), s = v > T("pops"); return { x: 845 + (s ? 0 : p * 10), y: 1430 - hop(v, T("pops"), 0.5, 170), s: 0.64, mood: s ? "oops" : "grin", look: [-0.9, -0.6], left: [[[700, 1160], s ? 0 : p]], right: [[[735, 1110], s ? 0 : p]], rot: s ? 0 : p * 12 }; },
    draw: (v) => { const g = ramp(v, T("Pull") - 0.05, T("gas") - 0.1, io) * 0.45 + ramp(v, T("pops") - 0.06, T("pops") + 0.04) * 0.55, snap = Math.max(kick(v, T("pops"), 3.2), kick(v, T("crack", 2), 4)); return <><Joint v={v} g={g} b={pop(v, T("pops") - 0.04, 9)} snap={snap} /><Label v={v} at={T("slippery") - 0.05} to={T("Pull") - 0.05} x={430} y={1400} t="Slippery fluid" bg="#2F7DE1" c="#fff" /><Label v={v} at={T("bubble") - 0.05} x={430} y={1400} t="Gas bubble" /></>; } },
  { at: T("Then") - 0.1, c: ["#FFE08A", "#FFD56B"], hero: (v) => ({ x: 815, s: 0.76, mood: v > T("can") ? "grin" : "sly", look: [-0.9, -0.6], left: [[[668, 1120], 1]], right: [[[925, 1190 + wob(v, 9, 12)], 1]], sq: wob(v, 9, 0.04) }),
    draw: (v) => <><Shade x={390} w={210} /><g transform={`translate(390 ${1120 + wob(v, 9, 6)}) rotate(${wob(v, 9, 3)}) scale(3.1)`}><Clock k={ramp(v, T("about"), T("again"), io) / 3} /></g><Label v={v} at={T("twenty") - 0.05} x={390} y={1415} t="20 minutes" bg={HOT} c="#fff" f={70} /></> },
  { at: T("Is", 2) - 0.1, c: ["#A6E8C6", "#8FDEB4"], hero: (v) => ({ x: 830, s: 0.68, mood: "oops", look: [-0.9, -0.6], kick: crack(v, [T("cracked"), T("one", 2), T("hand")]) * wob(v, 30), left: [[[762, 1305], v > T("cracked") - 0.1 ? 1 : 0]], right: [[[898, 1305], v > T("cracked") - 0.1 ? 1 : 0]] }),
    draw: (v) => { const doc = v > T("One") - 0.05, c = crack(v, [T("cracked"), T("one", 2), T("hand"), T("fifty"), T("years")]), k = ramp(v, T("for", 2), T("years"), io); return <><Shade x={320} w={200} /><g transform={doc ? `translate(0 ${-hop(v, T("One") - 0.05, 0.35, 70)})` : undefined}><Boy v={v} x={320} y={1430} s={1.02} mood={doc ? "grin" : "shock"} look={doc ? [0.8, 0.1] : [0, 0.9]} tilt={wob(v, 5, 3)} hair={doc ? "#D5DBE6" : undefined} beard={doc} coat={doc} arms={doc ? [[[-150, -190], [-96, -110]], [[176, -210], [206, -330]]] : [[[-170, -200], [-40, -236]], [[170, -200], [40, -236]]]} /></g>{doc && <Burst v={v} x={530} y={1094} r={48 + c * 40} n={11} l={30 + c * 40} w={15} c={YEL} />}{k > 0 && <At x={750} y={955} s={1.4} rot={4 + jit(v, 2)}><Leaf n={`${Math.round(k * 50)}+`} top="YEARS" f={92} /></At>}</>; } },
  { at: T("No", 1) - 0.1, c: ["#FFC36B", "#FFB650"], hero: (v) => ({ x: 850, y: 1430 - Math.abs(wob(v, 8, 50)), s: 0.6, mood: "grin", look: [-0.9, -0.5], kick: wob(v, 16) }),
    draw: (v) => <><Hand v={v} x={225} mood="happy" r={wob(v, 8, 4)} /><Hand v={v} x={570} mood="happy" flip r={-wob(v, 8, 4)} /><g>{[225, 570].map((x, i) => <g key={x} transform={`translate(${x} 1420) scale(${pop(v, T(i ? "either" : "arthritis") - 0.05, 9)})`}><circle r={66} fill="#2FB87A" {...K} strokeWidth={12} /><path d="M-28 2 L-6 24 L32 -22" {...line(18, "#fff")} /></g>)}</g></> },
];
void mix;
export const Zwicki01en = episode({ n: "01", words: words as Raw, mouth, last: ["#FFC933", "#FFB61A"], scenes: SCENES, script: `
~*Why *do *your / *knuckles / !crack?
*Bones / rubbing together?
!Nope!
Your *joint is filled / with !slippery !fluid.
*Pull / on it,
and a !gas !bubble / pops up / in a *flash.
That’s the !crack / you *hear!
Then it needs about / !twenty !minutes
before it can / !crack *again.
Is it !bad / for you?
One *doctor / cracked just
!one !hand / for over
!fifty / *years.
No !arthritis / in *either!
Pinch that / !heart!
Your body’s got / more !secrets.
!Follow *me!`,
  sfx: [["knuckle", -0.3, 1], ["knuckle", 0.62, 0.9], ["knuckle", 1.3, 0.9], ["squeak", T("rubbing"), 0.45], ["teeth", T("together") - 0.1, 0.4], ["wrong", T("Nope") - 0.04, 0.55], ["sponge", T("slippery"), 0.55], ["up", T("Pull"), 0.5], ["squeak", T("on"), 0.35], ["knuckle", T("pops") - 0.05, 1], ["boing", T("pops"), 0.5], ["knuckle", T("crack", 2), 1], ["hammer", T("needs"), 0.35], ["hammer", T("twenty"), 0.4], ["sparkle", T("again"), 0.35], ["knuckle", T("crack", 3), 0.7], ["down", T("bad"), 0.35], ["boing", T("doctor"), 0.35], ["knuckle", T("cracked"), 1], ["knuckle", T("one", 2), 1], ["knuckle", T("hand"), 1], ["knuckle", T("fifty"), 0.9], ["knuckle", T("years"), 1], ["sparkle", T("arthritis"), 0.45], ["boing", T("either"), 0.5]],
  hits: [[-0.3, 0.3, 14], [T("Nope") - 0.04, 0.3, 14], [T("pops"), 0.4, 24], [T("crack", 2), 0.35, 16], [T("cracked"), 0.25, 10], [T("years"), 0.3, 12]], pops: [T("slippery"), T("bubble"), T("twenty"), T("arthritis"), T("either")] });
export const Cover01en = cover(["Knuckles", "crack?"], SCENES[0], ["#fff", YEL]);
