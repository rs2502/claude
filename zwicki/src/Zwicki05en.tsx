import React from "react";
import mouth from "./zwicki-05-en-mouth.json";
import words from "./zwicki-05-en-words.json";
import { BONE, SKIN, io, pop, ramp } from "./wolli-kit";
import { HOT } from "./zwicki-kit";
import { Arm, Bolt, Clock, K, Raw, YEL, timer } from "./zwicki-parts";
import { hop, mix } from "./Zwicki11scene";
import { Boy, Burst, Label, Mug2, No, Ouch, Pipe, Sc, Shade, Sparks, cover, episode, jit, kick, line, wob } from "./zwicki-boy";

/* Episode 5 in English: why does hitting your funny bone hurt so much? */
const T = timer(words as Raw);
export const Table: React.FC<{ y?: number; w?: number }> = ({ y = 1180, w = 205 }) => <><path d={`M${w - 62} ${y + 40} V1432`} {...line(64)} /><path d={`M${w - 62} ${y + 40} V1430`} {...line(42, "#A85A24")} /><rect x={-60} y={y} width={w + 60} height={64} rx={12} fill="#C87436" {...K} strokeWidth={12} /></>;
export const Star: React.FC<{ v: number; x: number; y: number; s?: number }> = ({ v, x, y, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(${wob(v, 13, 6)}) scale(${s * (1 + 0.12 * Math.sin(v * 19))})`}>{[[HOT, 1], ["#FF9A3D", 0.55]].map(([c, k]) => <path key={c} d={[...Array(22)].map((_, i) => { const a = (i / 22) * Math.PI * 2, r = (i % 2 ? 62 : 118 + 22 * ((i / 2) % 3)) * (k as number); return `${i ? "L" : "M"}${Math.cos(a) * r} ${Math.sin(a) * r}`; }).join(" ") + "Z"} fill={c as string} {...K} strokeWidth={9} />)}</g>;
export const Bone: React.FC = () => <g><path d="M-190 0 H190" {...line(112)} />{[-1, 1].map((q) => [-1, 1].map((w) => <circle key={`${q}${w}`} cx={q * 214} cy={w * 50} r={70} fill={BONE} {...K} strokeWidth={15} />))}<path d="M-206 0 H206" {...line(86, BONE)} /></g>;
/* the elbow very close: bone, nerve and thin skin; b = pushed up by the table edge 0..1 */
export const Elbow: React.FC<{ v: number; b: number }> = ({ v, b }) => { const y = 1310 - b * 118, n = `M-80 940 C120 960 250 ${y - 40} 420 ${y} C590 ${y - 40} 760 960 1160 880`; return <>
  <path d={`M-80 620 C60 800 260 860 420 860 C600 860 800 780 1160 560 V980 C820 1120 620 ${1400 - b * 70} 420 ${1400 - b * 80} C230 ${1400 - b * 70} 60 1160 -80 1060 Z`} fill={SKIN} {...K} strokeWidth={15} />
  <path d="M-80 760 C100 860 260 930 420 930 C600 930 800 860 1160 700" {...line(200)} /><ellipse cx={420} cy={1020} rx={160} ry={126} fill={BONE} {...K} strokeWidth={28} /><path d="M-80 760 C100 860 260 930 420 930 C600 930 800 860 1160 700" {...line(172, BONE)} />
  <Pipe d={n} w={74 - b * 10} c={YEL} o={12} /><path d={n} {...line(13, "#FFF3A8")} transform="translate(0 -18)" /><Mug2 v={v} x={420} y={y - 6} s={0.82} mood={b > 0.3 ? "pain" : "awake"} look={[wob(v, 3), 0.6]} /></>; };
const armP = (v: number, go: number) => ({ sh: [1160, 1330] as [number, number], el: [560 + jit(v, 5) * go, 1290] as [number, number], ha: [330 + jit(v, 8) * go, 1010] as [number, number] });
const SCENES: Sc[] = [
  { at: -9, c: ["#FFC400", "#FFD43A"], hero: (v) => { const h = Math.abs(wob(v, 7, 1)); return { x: 832, y: 1430 - 80 * h, s: 0.72, mood: "oops", look: [-0.8, -0.3], left: [[[745, 1200 - 80 * h], 1]], right: [[[925, 1190 - 80 * h], 1]], kick: h * 1.5 }; },
    draw: (v) => <><Shade x={480} w={200} /><Table /><Star v={v} x={192} y={1196} s={1.05} /><Boy v={v} x={480 + jit(v, 3)} y={1430} s={1.02} mood="pain" tilt={jit(v, 1.5) - 3} arms={[[[-266, -226], [-262 + jit(v, 4), -380]], [[168, -200], [88, -150]]]} /><Bolt x={200 + jit(v, 4)} y={1108} s={1.15} r={10} /><Sparks v={v} x={236} y={1060} r0={70} r1={150} n={7} s={0.9} /><Ouch v={v} x={480} y={805} w={258} s={1.7} /></> },
  { at: T("Surprise") - 0.12, c: ["#9FD8FF", "#86CCFC"], hero: (v) => ({ x: 815, s: 0.76, mood: v > T("It's") ? "sly" : "grin", look: [-0.8, -0.8], y: 1430 - hop(v, T("Surprise"), 0.5, 180), right: [[[930, 1160 + wob(v, 16, 26)], v > T("not") - 0.1 ? 1 : 0]], left: [[[700, 1150], v < T("not") - 0.1 ? 1 : 0]] }),
    draw: (v) => <><Shade x={400} w={230} /><g transform={`translate(400 ${1110 + wob(v, 5, 12)}) rotate(${-24 + wob(v, 6, 5)}) scale(${pop(v, T("Surprise") - 0.05, 9) * 1.12})`}><Bone /><Mug2 v={v} x={0} y={-4} s={0.62} mood="happy" /></g><No v={v} at={T("not") - 0.05} x={400} y={1110} r={230} /></> },
  { at: T("It's", 2) - 0.1, c: ["#C9A7FF", "#B98EFB"], hero: (v) => ({ x: 815, s: 0.76, mood: "oops", look: [-0.9, -0.3], left: [[[735, 1180], 1]], right: [[[915, 1180], 1]], sq: kick(v, T("nerve"), 5) * 0.2 }),
    draw: (v) => { const d = `M390 1420 C${300 + wob(v, 8, 30)} 1300 ${520 + wob(v, 8, 30)} 1240 400 1100`, k = pop(v, T("It's", 2) - 0.05, 8); return <><Sparks v={v} x={400} y={1010} r0={190} r1={380} n={14} s={1.5} /><g transform={`translate(0 ${(1 - k) * 700})`}><Pipe d={d} w={94} c={YEL} /><g transform={`translate(400 1010) rotate(${wob(v, 9, 7)})`}>{[...Array(9)].map((_, i) => <path key={i} transform={`rotate(${i * 40 + 20})`} d={`M0 -120 Q${wob(v + i, 9, 24)} -170 0 -206`} {...line(44)} />)}{[...Array(9)].map((_, i) => <path key={`y${i}`} transform={`rotate(${i * 40 + 20})`} d={`M0 -120 Q${wob(v + i, 9, 24)} -170 0 -206`} {...line(22, YEL)} />)}<circle r={142} fill={YEL} {...K} strokeWidth={14} /><Mug2 v={v} x={0} y={-16} s={1.4} mood="awake" look={[wob(v, 7), wob(v, 5)]} /></g></g></>; } },
  { at: T("At") - 0.1, c: ["#A6E8C6", "#8FDEB4"], hero: (v) => { const hit = v > T("squashed") - 0.1; return { x: 845, y: 1430 - (hit ? hop(v, T("squashed"), 0.5, 120) : 0), s: 0.64, mood: hit ? "oops" : "grin", look: [-0.9, -0.4], left: [[[690, 1300 + wob(v, 5, 10)], v > T("under") && !hit ? 1 : 0]], kick: hit ? wob(v, 20) : 0 }; },
    draw: (v) => { const b = ramp(v, T("Bump") - 0.02, T("Bump") + 0.08) * 0.25 + ramp(v, T("squashed") - 0.1, T("squashed") + 0.15, io) * 0.75; return <><g transform={`translate(0 ${kick(v, T("Bump"), 6) * jit(v, 20)})`}><Elbow v={v} b={b} /><g transform={`translate(0 ${mix(560, 10 - b * 100, ramp(v, T("Bump") - 0.35, T("Bump"), (x) => x * x))})`}><path d="M-80 1400 H540 V2300 H-80 Z" fill="#C87436" {...K} strokeWidth={15} /><path d="M-80 1470 H540" {...line(9, "#8E4A1B")} /></g></g>{b > 0.1 && <Burst v={v} x={420} y={1250} r={210} n={14} c="#FFE34D" l={60} />}<Label v={v} at={T("elbow") - 0.05} to={T("runs")} x={420} y={790} t="Elbow" /><Label v={v} at={T("skin") - 0.05} to={T("Bump") - 0.05} x={420} y={1435} t="Thin skin" /><Label v={v} at={T("bone", 3) - 0.1} x={420} y={905} t="Bone" /></>; } },
  { at: T("Zap") - 0.1, c: ["#5B2BD9", "#6E40E6"], hero: (v) => ({ x: 825, y: 1265 - Math.abs(wob(v, 11, 30)), s: 0.56, mood: "oops", look: [-0.9, -0.2], rot: jit(v, 5), left: [[[690, 1000], v > T("little") ? 1 : 0]], kick: wob(v, 22) }),
    draw: (v) => { const go = 1, f = ((v - T("Zap")) * 1.5) % 1.2, l = ramp(v, T("little") - 0.1, T("little") + 0.1); return <g transform="translate(300 1430) scale(1.25) translate(-300 -1370)"><Arm {...armP(v, go)} nerve={1} flash={f} little={l} /><Sparks v={v} x={560} y={1330} r0={100} r1={300} n={12} s={1.4} k={1 - ramp(v, T("way"), T("into"))} />{l > 0 && <Burst v={v} x={247} y={897} r={70} n={12} c="#FFE34D" l={44} />}<Star v={v} x={585} y={1372} s={0.9 * (1 - ramp(v, T("shoots"), T("all")))} /></g>; }, top: (v) => <Label v={v} at={T("finger") - 0.15} x={430} y={710} t="Little finger" bg={YEL} /> },
  { at: T("What") - 0.1, c: ["#FFB8A8", "#FFA694"], hero: (v) => ({ x: 812, s: 0.72, look: [-0.8, -0.8], left: [[[730, 1130], v > T("wait") ? 1 : 0]], right: [[[865, 1130], v > T("wait") ? 1 : 0]], rot: wob(v, 6, 4) }),
    draw: (v) => { const m = v > T("Move") ? 1 : 0, ok = v > T("wait") - 0.1, a = wob(v, 7, 46) * m * (1 - ramp(v, T("fast"), T("fast") + 0.2)); return <><Shade x={400} w={210} /><Boy v={v} x={400} y={1430 - hop(v, T("over"), 0.45, 70)} s={1.06} mood={ok ? "happy" : "pain"} tilt={wob(v, 5, 3)} arms={[[[-164, -230], [-206 + a, -322 - Math.abs(a) * 0.3]], [[168, -200], [88, -150]]]} />{m > 0 && !ok && [-1, 1].map((q) => <path key={q} d={`M${182 + q * 76} 1010 q${q * 26} 40 0 84`} {...line(13, "#fff")} />)}{!ok && <Sparks v={v} x={205} y={1160} r0={70} r1={160} n={8} s={1} />}</>; },
    top: (v) => <g transform={`translate(797 ${1000 + wob(v, 6, 6)}) scale(${pop(v, T("wait") - 0.05, 10) * 1.4})`}><Clock k={ramp(v, T("wait"), T("fast") + 0.1, (x) => x)} /></g> },
];
export const Zwicki05en = episode({ n: "05", words: words as Raw, mouth, last: ["#FFB61A", "#FFC433"], scenes: SCENES, script: `
*Why *does *hitting / *your *funny *bone / !hurt !so !much?
!Surprise!
It’s *not / a !bone.
It’s a / !nerve!
At your / *elbow,
it runs *right / !under !the !skin,
with *hardly / any !padding.
!Bump *it,
and it gets / !squashed / against the *bone.
~!Zap!
~The *shock / shoots all the way
~into your / !little !finger.
What / !helps?
*Move your arm / !gently,
and wait / a !moment.
It’s usually / over !fast.
Pinch that / !heart!
Your body’s got / more !secrets.
!Follow *me!`,
  sfx: [["bump", -0.33, 0.9], ["zap", -0.2, 0.8], ["tingle", 0.1, 0.35], ["zap", T("bone"), 0.5], ["zap", T("so"), 0.5], ["boing", T("Surprise"), 0.6], ["sparkle", T("Surprise") + 0.1, 0.4], ["wrong", T("not") - 0.05, 0.55], ["up", T("It's", 2), 0.45], ["zap", T("nerve"), 0.6], ["squeak", T("elbow"), 0.3], ["tingle", T("runs"), 0.3], ["squeak", T("skin"), 0.35], ["bump", T("Bump"), 1], ["thud", T("Bump") + 0.02, 0.7], ["squeak", T("squashed"), 0.7], ["zap", T("against"), 0.5], ["zap", T("Zap"), 1], ["tingle", T("shock"), 0.45], ["zap", T("shoots"), 0.6], ["zap", T("way"), 0.5], ["zap", T("little"), 0.75], ["boing", T("finger"), 0.35], ["squeak", T("Move"), 0.35], ["down", T("gently"), 0.3], ["hammer", T("wait"), 0.35], ["sparkle", T("fast"), 0.45]],
  hits: [[-0.33, 0.45, 20], [T("not") - 0.05, 0.3, 14], [T("Bump"), 0.4, 26], [T("squashed"), 0.4, 14], [T("Zap"), 0.6, 24], [T("little"), 0.4, 14]], pops: [T("elbow"), T("skin"), T("finger") - 0.1, T("wait")] });
export const Cover05en = cover(["Funny", "bone!"], SCENES[0]);
