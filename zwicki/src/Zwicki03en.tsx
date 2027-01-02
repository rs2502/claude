import React from "react";
import mouth from "./zwicki-03-en-mouth.json";
import words from "./zwicki-03-en-words.json";
import { At, io, pop, ramp } from "./wolli-kit";
import { HOT } from "./zwicki-kit";
import { Bolt, Clock, K, Raw, Txt, YEL, timer } from "./zwicki-parts";
import { Leaf } from "./zwicki-props";
import { hop, mix } from "./Zwicki11scene";
import { stride } from "./Zwicki07en";
import { Boy, Burst, Label, Mug2, No, Ouch, Sc, Shade, cover, episode, jit, kick, line, wob } from "./zwicki-boy";

/* Episode 3 in English: why do muscles hurt the next day? */
const T = timer(words as Raw);
/* dumbbell, centre 0/0; w = size of the discs */
export const Bell: React.FC<{ w?: number }> = ({ w = 1 }) => <><path d="M-70 0 H70" {...line(40)} /><path d="M-70 0 H70" {...line(20, "#C9D1DC")} />{[-1, 1].map((q) => <g key={q}><rect x={q * 84 - 24} y={-58 * w} width={48} height={116 * w} rx={17} fill="#3A4157" {...K} strokeWidth={11} /><rect x={q * 128 - 18} y={-38 * w} width={36} height={76 * w} rx={13} fill="#565F7A" {...K} strokeWidth={11} /></g>)}</>;
/* muscle fibres very close. tear 0..1, fix 0..1 (plasters), red 0..1 */
export const Fibres: React.FC<{ v: number; tear: number; fix: number; red: number }> = ({ v, tear, fix, red }) => <><path d="M-60 790 H1140 V1460 H-60 Z" fill={`color-mix(in srgb, #FF5A48 ${red * 55}%, #FFC2B5)`} {...K} strokeWidth={15} />{[0, 1, 2, 3].map((i) => { const y = 870 + i * 165, w = wob(v + i, 4, 7), cut = 260 + (i * 290) % 560; return <g key={i}><path d={`M-80 ${y} Q280 ${y + w * 2} 540 ${y} T1160 ${y}`} {...line(150)} /><path d={`M-80 ${y} Q280 ${y + w * 2} 540 ${y} T1160 ${y}`} {...line(122, ["#E8505B", "#F0646C"][i % 2])} /><path d={`M-80 ${y - 30} Q280 ${y + w * 2 - 30} 540 ${y - 30} T1160 ${y - 30}`} {...line(13, "#FFA3A3")} strokeDasharray="120 46" />
    {tear > 0 && <path d={`M${cut - 14} ${y - 64} L${cut + 22 * tear} ${y - 28} L${cut - 20 * tear} ${y + 6} L${cut + 18 * tear} ${y + 34} L${cut - 6} ${y + 64} L${cut + 30 * tear} ${y + 36} L${cut + 34 * tear + 8} ${y + 4} L${cut + 52 * tear} ${y - 30} Z`} fill="#6B1530" {...K} strokeWidth={9} opacity={tear} />}
    {fix > i * 0.25 && <g transform={`translate(${cut + 10} ${y}) rotate(${-24 + i * 14}) scale(${Math.min(1, (fix - i * 0.25) * 6)})`}><rect x={-92} y={-32} width={184} height={64} rx={32} fill="#FFD9A0" {...K} strokeWidth={11} /><rect x={-34} y={-32} width={68} height={64} fill="#FFF3DC" {...K} strokeWidth={8} />{[-66, 66].map((x) => [-12, 12].map((z) => <circle key={`${x}${z}`} cx={x} cy={z} r={5} fill="#C98B4E" />))}</g>}</g>; })}</>;
export const Acid: React.FC<{ v: number; lvl: number; mood: React.ComponentProps<typeof Mug2>["mood"] }> = ({ v, lvl, mood }) => <><clipPath id="ac3"><path d="M-62 -210 V-90 L-196 176 Q-216 232 -150 232 H150 Q216 232 196 176 L62 -90 V-210 Z" /></clipPath><path d="M-62 -210 V-90 L-196 176 Q-216 232 -150 232 H150 Q216 232 196 176 L62 -90 V-210 Z" fill="#F2FBFF" /><g clipPath="url(#ac3)"><path d={`M-240 ${232 - lvl * 300 + wob(v, 9, 8)} Q-60 ${232 - lvl * 300 - wob(v, 9, 14)} 240 ${232 - lvl * 300 + wob(v, 9, 8)} V300 H-240 Z`} fill="#9BE22D" />{[...Array(7)].map((_, i) => { const q = (v * 0.9 + i / 7) % 1; return <circle key={i} cx={-110 + i * 37} cy={220 - q * lvl * 290} r={8 + (i % 3) * 5} fill="#D9FF8A" opacity={lvl > 0.05 ? 1 - q : 0} />; })}</g><path d="M-62 -210 V-90 L-196 176 Q-216 232 -150 232 H150 Q216 232 196 176 L62 -90 V-210" {...line(17)} /><path d="M-84 -210 H84" {...line(34)} /><path d="M-84 -210 H84" {...line(13, "#F2FBFF")} /><Mug2 v={v} x={0} y={96} s={1.05} mood={mood} /></>;
const SCENES: Sc[] = [
  { at: -9, c: ["#FF8A00", "#FF9E1F"], hero: (v) => { const f = Math.max(0, wob(v, 8, 1)); return { x: 820, s: 0.72 + f * 0.03, mood: "grin", look: [-0.5, -0.5], left: [[[706, 1236 - f * 24], 1]], right: [[[934, 1236 - f * 24], 1]], pinch: 0.3 }; },
    draw: (v) => <><Shade x={430} w={215} /><Shade x={150} w={110} /><g transform="translate(155 1376) rotate(-8) scale(0.84)"><Bell /></g><Boy v={v} x={430} y={1430} s={0.99} mood="pain" tilt={5 + jit(v, 1.5)} skin={["#F2C7A3", "#FF7B66"]} front={[true, true]} arms={[[[-120, -166], [104, -222]], [[142, -176], [96, -94]]]} />{[[602, 1116, 30], [640, 1180, 62], [610, 1244, 95]].map(([x, y, r], i) => <Bolt key={i} x={x + jit(v + i, 4)} y={y} s={1.35 + 0.25 * Math.sin(v * 15 + i * 2)} r={r} c={HOT} />)}<Ouch v={v} x={430} y={845} w={256} s={1.6} /></> },
  { at: T("Lactic") - 0.12, c: ["#CDB2FF", "#DCC8FF"], hero: (v) => { const g = v > T("That's") - 0.05; return { x: 815, s: 0.74, mood: v > T("Nope") - 0.1 ? "sly" : "oops", look: [-0.8, -0.7], left: [[[738, 1130], g ? 1 : 0]], right: [[[880, 1130], g ? 1 : 0]] }; },
    draw: (v) => { const l = 0.85 * (1 - ramp(v, T("gone"), T("hour") + 0.3, io)), no = v < T("That's") - 0.05; return <><Shade x={390} w={225} /><g transform={`translate(390 ${1160 + wob(v, 8, 5)}) rotate(${wob(v, 8, 4)}) scale(1.13)`}><Acid v={v} lvl={l} mood={no ? "mad" : l > 0.3 ? "oh" : "sleep"} /></g>{no && <No v={v} at={T("Nope") - 0.04} x={390} y={1165} r={240} />}</>; }, top: (v) => <g transform={`translate(808 ${1000 + wob(v, 7, 6)}) scale(${pop(v, T("That's") - 0.1, 10) * 1.45})`}><Clock k={ramp(v, T("gone"), T("hour") + 0.3, io) * 0.999} /></g> },
  { at: T("Most") - 0.1, c: ["#9FD8FF", "#86CCFC"], hero: (v) => { const fix = v > T("starts") - 0.2, n = Math.sin((v - T("starts")) * 15); return { x: fix ? 790 : 830, y: 1428, s: 0.74, mood: fix ? "grin" : "oops", look: [-0.8, -0.5], left: fix && v < T("makes") ? [[[650, 1180 + n * 55], 1]] : [[[710, 1190], v > T("tiny") ? 1 : 0]], right: [[[930, 1200], 1]], rot: fix ? n * 4 : 0 }; },
    draw: (v) => { const te = ramp(v, T("tiny") - 0.05, T("damage") + 0.1); return <><Fibres v={v} tear={te} fix={ramp(v, T("starts"), T("repairs") + 0.6)} red={ramp(v, T("makes"), T("sore") + 0.1)} />{te > 0 && v < T("starts") && [[300, 860], [565, 1040], [300, 1200]].map(([x, y], i) => <Burst key={i} v={v + i} x={x} y={y} r={88} n={11} l={34} c="#FFE34D" />)}{v > T("sore") - 0.05 && <Mug2 v={v} x={430} y={1085} s={2.1} mood="pain" />}</>; },
    top: (v) => v > T("starts") - 0.15 && v < T("makes") ? <g transform={`translate(${650} ${1180 + Math.sin((v - T("starts")) * 15) * 55}) rotate(${-40 + Math.sin((v - T("starts")) * 15) * 28})`}><path d="M0 30 V-130" {...line(38)} /><path d="M0 30 V-130" {...line(18, "#C98B4E")} /><rect x={-82} y={-186} width={150} height={74} rx={16} fill="#8C97B2" {...K} strokeWidth={12} /></g> : null },
  { at: T("It", 1) - 0.1, c: ["#FFD1DC", "#FFBFCE"], hero: (v) => ({ x: 800, s: 0.74, mood: "oops", look: [-0.9, -0.7], right: [[[930, 1180 + wob(v, 9, 14)], 1]], left: [[[690, 1210], v > T("one") ? 1 : 0]] }),
    draw: (v) => { const d = v < T("to", 1) ? 0 : v < T("three") ? 1 : 2, at = [T("one"), T("to"), T("three")][d]; return <><Shade x={370} w={200} /><At x={370} y={1130 + wob(v, 5, 8)} s={2.15 * (1 + kick(v, at, 9) * 0.16)} rot={-4 + jit(v, 1.5) * (d ? 1 : 0)}><Leaf n={String(d + 1)} top="DAY" f={150} /></At>{v > T("one") && [0, 1, 2].slice(0, d + 1).map((i) => <Bolt key={i} x={650 + i * 105} y={900 - wob(v + i, 13, 10)} s={(1.6 + i * 0.3) * pop(v, [T("one"), T("to"), T("three")][i] - 0.05, 9)} r={20} c={HOT} />)}</>; } },
  { at: T("What") - 0.1, c: ["#A6E8C6", "#8FDEB4"], hero: (v) => { const u = v > T("build") - 0.1; return { x: 815, y: 1430 - Math.abs(wob(v, u ? 7 : 8, 30)), s: 0.7, mood: "grin", look: [-0.8, -0.5], kick: u ? 0 : wob(v, 15), right: [[[925, 1190], 1]] }; },
    draw: (v) => { const u = v > T("build") - 0.1, n = v < T("up") ? 0 : v < T("slowly") ? 1 : v < T("next", 2) ? 2 : 3, lift = (1 + Math.sin(v * 7)) / 2, p = v * 7; return <><Shade x={390} w={215} />{u ? <><Boy v={v} x={390} y={1430} s={1.0} mood="happy" tilt={wob(v, 7, 2)} arms={[[[-186, mix(-190, -290, lift)], [-208, mix(-262, -400, lift)]], [[186, mix(-190, -290, lift)], [208, mix(-262, -400, lift)]]]} />{[-1, 1].map((q) => <g key={q} transform={`translate(${390 + q * 210} ${1430 + mix(-262, -400, lift)}) rotate(${q * 8}) scale(${0.44 + n * 0.1 + kick(v, [T("build"), T("up"), T("slowly"), T("next", 2)][n], 8) * 0.14})`}><Bell w={0.8 + n * 0.22} /></g>)}</> : <Boy v={v} x={390} y={1428 - Math.abs(Math.sin(p)) * 14} s={1.03} mood={v > T("Keep") ? "happy" : "pain"} look={[0.6, 0]} lean={3} legs={v > T("Keep") ? [stride(-26, p), stride(30, p + Math.PI)] : undefined} arms={[[[-136, -200], [-104 - Math.sin(p) * 46, -140]], [[150, -200], [130 - Math.sin(p) * 46, -150]]]} />}</>; } },
];
void Txt; void YEL; void Label; void hop;
export const Zwicki03en = episode({ n: "03", words: words as Raw, mouth, last: ["#FFC933", "#FFB61A"], scenes: SCENES, script: `
*Why *do *muscles / *hurt *the / !next !day?
*Lactic / !acid?
!Nope!
That’s !gone / after about / an *hour.
Most likely,
it’s !tiny !damage / inside the / *muscle *fibers.
Your body starts / the !repairs,
and that makes / the muscle !sore.
It usually *peaks / after !one
to !three / *days.
What / !helps?
Keep *moving / !gently,
and *build up / !slowly / next time.
Pinch that / !heart!
Your body’s got / more !secrets.
!Follow *me!`,
  sfx: [["zap", -0.3, 0.7], ["squeak", 0, 0.35], ["zap", T("hurt"), 0.6], ["thud", T("day"), 0.45], ["tingle", T("Lactic"), 0.45], ["sponge", T("acid"), 0.35], ["wrong", T("Nope") - 0.04, 0.55], ["down", T("gone"), 0.5], ["hammer", T("about"), 0.3], ["squeak", T("tiny"), 0.4], ["bump", T("damage"), 0.6], ["zap", T("inside"), 0.45], ["zap", T("fibers"), 0.35], ["hammer", T("starts"), 0.7], ["hammer", T("repairs"), 0.7], ["squeak", T("makes"), 0.35], ["zap", T("sore"), 0.7], ["boing", T("one"), 0.45], ["zap", T("one"), 0.35], ["boing", T("to"), 0.45], ["zap", T("three"), 0.6], ["bump", T("three"), 0.45], ["steps", T("Keep") - 0.1, 0.45], ["up", T("build"), 0.4], ["thud", T("up"), 0.35], ["thud", T("slowly"), 0.4], ["sparkle", T("time"), 0.4]],
  hits: [[T("Nope") - 0.04, 0.3, 14], [T("damage"), 0.35, 14], [T("repairs"), 0.5, 8], [T("sore"), 0.35, 16], [T("three"), 0.3, 12]] });
export const Cover03en = cover(["Sore", "muscles?"], SCENES[0]);
