import React from "react";
import mouth from "./zwicki-06-en-mouth.json";
import words from "./zwicki-06-en-words.json";
import { io, pop, ramp } from "./wolli-kit";
import { HOT, NAVY } from "./zwicki-kit";
import { BigLeg, Bolt, K, Raw, Txt, YEL, timer } from "./zwicki-parts";
import { Moon, Stars } from "./zwicki-props";
import { hop, mix } from "./Zwicki11scene";
import { Boy, Burst, Label, Mug2, No, Ouch, Sc, Shade, Sparks, cover, episode, jit, kick, line, wob } from "./zwicki-boy";

/* Episode 6 in English: why does your calf suddenly cramp? */
const T = timer(words as Raw);
export const Jar: React.FC<{ v: number }> = ({ v }) => <><rect x={-150} y={-190} width={300} height={430} rx={54} fill="#fff" {...K} strokeWidth={15} /><path d="M-143 -60 H143 V150 H-143 Z" fill="#35B58A" {...K} strokeWidth={11} /><rect x={-170} y={-270} width={340} height={104} rx={26} fill="#2F7DE1" {...K} strokeWidth={15} />{[-100, -50, 0, 50, 100].map((x) => <path key={x} d={`M${x} -250 V-186`} {...line(9)} />)}<Txt y={10} s={140} c="#fff">Mg</Txt><Txt y={112} s={42} c="#fff">MAGNESIUM</Txt><Mug2 v={v} x={0} y={-112} s={0.5} mood="happy" /></>;
/* the leg lies on the floor; f = tilt of the foot, c = cramp 0..1 */
export const Leg: React.FC<{ v: number; f: number; c: number; y?: number; s?: number; mood?: React.ComponentProps<typeof Mug2>["mood"] }> = ({ v, f, c, y = 1290, s = 1.16, mood }) => <g transform={`translate(${205 + jit(v, 6) * c} ${y}) scale(${s})`}><BigLeg f={f} bulge={c * 74 + jit(v, 4) * c} sore={c * 0.75} len={960}>{null}</BigLeg><Mug2 v={v} x={330} y={12 + c * 26} s={0.72 + 0.2 * c} mood={mood ?? (c > 0.4 ? "pain" : "happy")} /></g>;
const pull = (v: number) => ramp(v, T("Pull") - 0.05, T("toward") + 0.2, io);
const SCENES: Sc[] = [
  { at: -9, c: ["#E5332E", "#F04A42"], hero: (v) => ({ x: 838, s: 0.7, mood: "oops", look: [-0.9, -0.2], left: [[[738, 1290 + jit(v, 3)], 1]], right: [[[922, 1195 + jit(v, 5)], 1]], rot: -5 }),
    draw: (v) => <><Shade x={430} w={320} y={1428} /><Boy v={v} x={480 + jit(v, 4)} y={1428} s={1.04} mood="pain" hip={[0, 108]} lean={-6} tilt={jit(v, 1.6) - 3} legUp={[true, true]} legs={[[[-130, -62], [-262, -52], 84, -1], [[104, -124], [128, -22], 0, 1]]} arms={[[[-176, -170], [-196, -88]], [[20, -128], [-128, -92]]]} /><Sparks v={v} x={270} y={1330} r0={110} r1={225} n={10} s={1.35} /><Ouch v={v} x={465} y={845} w={262} s={1.8} c={YEL} /></> },
  { at: T("Not") - 0.12, c: ["#A6E8C6", "#8FDEB4"], hero: (v) => ({ x: 812, s: 0.76, mood: v > T("Often") ? "sly" : "grin", look: [-0.9, -0.6], left: [[[665, 1120 + wob(v, 9, 12)], v < T("not", 2) - 0.1 ? 1 : 0]], right: [[[930, 1160 + wob(v, 16, 28)], v > T("not", 2) - 0.1 ? 1 : 0]] }),
    draw: (v) => <><Shade x={400} w={220} /><g transform={`translate(400 ${1180 - hop(v, T("magnesium"), 0.4, 60)}) rotate(${wob(v, 8, 5)}) scale(1.02)`}><Jar v={v} /></g><No v={v} at={T("not", 2) - 0.05} x={400} y={1160} r={240} /></> },
  { at: T("Nobody") - 0.1, c: ["#FFE08A", "#FFD56B"], hero: (v) => ({ x: 510, s: 1.42, mood: "oops", look: [0.2, -0.9], rot: wob(v, 4, 5), left: [[[250, 1130 + wob(v, 5, 18)], 1]], right: [[[770, 1130 + wob(v, 5, 18)], 1]] }),
    draw: (v) => <><Shade x={510} w={250} />{[[190, 940, -16, 230], [830, 900, 14, 260], [520, 790, 4, 170]].map(([x, y, r, f], i) => <g key={i} transform={`translate(${x} ${y + wob(v + i, 4, 14)}) rotate(${r + wob(v + i, 3, 9)}) scale(${pop(v, T("Nobody") + i * 0.14, 10)})`}><Txt s={f} c={[HOT, NAVY, "#2F4BC9"][i]}>?</Txt></g>)}</> },
  { at: T("Most") - 0.1, c: ["#FFC36B", "#FFB650"], hero: (v) => { const c = v > T("locks"); return { x: 805, y: 1180 - (c ? hop(v, T("locks"), 0.5, 120) : 0), s: 0.6, mood: c ? "oops" : "grin", look: [-0.8, 0.5], kick: c ? wob(v, 24) : 0 }; },
    draw: (v) => { const fire = ramp(v, T("fire") - 0.1, T("fire") + 0.2), c = ramp(v, T("locks") - 0.08, T("locks") + 0.1) * 0.7 + ramp(v, T("tight") - 0.08, T("tight") + 0.08) * 0.3; return <><Leg v={v} f={mix(0, -24, c)} c={c} />{fire > 0 && [...Array(7)].map((_, i) => { const q = (v * 2.3 + i / 7) % 1; return <Bolt key={i} x={mix(230 + (i % 3) * 180, 560, q)} y={mix(985, 1270, q)} s={1.7 * Math.sin(q * Math.PI) * fire} r={-10} c={YEL} />; })}{c > 0.3 && <Burst v={v} x={588} y={1330} r={225} n={18} l={54} />}<Label v={v} at={T("nerves") - 0.05} to={T("locks") - 0.1} x={480} y={900} t="Nerve signals" bg={YEL} /></>; } },
  { at: T("In") - 0.1, c: ["#27306B", "#323D80"], hero: (v) => ({ x: 830, y: 1428, s: 0.6, mood: v > T("already") ? "oops" : "grin", look: [-0.9, -0.7], left: [[[740, 1215], v > T("calf", 2) ? 1 : 0]] }),
    draw: (v) => { const d = ramp(v, T("toes") - 0.1, T("down") + 0.1, io), sh = ramp(v, T("already") - 0.05, T("short") + 0.1, io); return <><g opacity={0.9}><Stars v={v} /></g><g transform={`translate(215 830) rotate(${wob(v, 2, 6)}) scale(1.35)`}><Moon /></g><path d="M-60 1345 H1140 V1960 H-60 Z" fill="#F4F6FF" {...K} strokeWidth={14} /><Leg v={v} f={mix(0, -56, d)} c={sh * 0.45} y={1236} s={1.05} mood={sh > 0.5 ? "oh" : "sleep"} /><path d="M700 1110 Q900 1060 1160 1090 V1420 Q900 1390 690 1420 Q650 1260 700 1110 Z" fill="#6E8BFF" {...K} strokeWidth={14} /><Label v={v} at={T("down") - 0.05} to={T("calf", 2)} x={290} y={1440} t="Toes down" /><Label v={v} at={T("short") - 0.25} x={440} y={1440} t="Already short" bg={HOT} c="#fff" /></>; } },
  { at: T("What") - 0.1, c: ["#9FD8FF", "#86CCFC"], hero: (v) => { const p = pull(v), go = ramp(v, T("go") - 0.1, T("go") + 0.1); return { x: mix(640, 700, p), y: 1232 - hop(v, T("go"), 0.5, 120), s: 0.66, mood: go ? "grin" : p > 0.1 ? "sly" : "oops", look: [-0.9, 0], rot: p * 15 * (1 - go), sq: wob(v, 9, 0.03) * p, left: [[[mix(330, 430, p), mix(1100, 1050, p)], go ? 0 : p > 0 ? 1 : 0]], right: [[[mix(350, 445, p), mix(1150, 1096, p)], go ? 0 : p > 0 ? 1 : 0]] }; },
    draw: (v) => { const p = pull(v), c = 1 - 0.45 * ramp(v, T("stretch"), T("calf", 3) + 0.2) - 0.55 * ramp(v, T("lets"), T("go") + 0.15), f = mix(-30, 24, p); return <><Leg v={v} f={f} c={c} mood={v > T("go") - 0.05 ? "happy" : v > T("stretch") ? "oh" : "pain"} />{p > 0 && v < T("go") && <path d={`M${mix(120, 285, p)} ${mix(1075, 1052, p)} L${mix(340, 440, p)} ${mix(1120, 1070, p)}`} {...line(40)} />}{p > 0 && v < T("go") && <path d={`M${mix(120, 285, p)} ${mix(1075, 1052, p)} L${mix(340, 440, p)} ${mix(1120, 1070, p)}`} {...line(20, "#FFC933")} />}{v > T("go") && <Burst v={v} x={588} y={1330} r={200 + 60 * ramp(v, T("go"), T("go") + 0.3)} n={18} l={50} c="#fff" />}</>; } },
];
void kick;
export const Zwicki06en = episode({ n: "06", words: words as Raw, mouth, last: ["#FFC933", "#FFB61A"], scenes: SCENES, script: `
~*Why *does *your / *calf *suddenly / !cramp?
Not enough / !magnesium?
Often that’s / !not *it!
*Nobody *knows / the exact !cause.
Most likely, / your *nerves
!fire / !too !much,
and the *muscle / !locks !up !tight.
~In *bed, / your *toes / point !down,
~so your *calf is / already !short.
What / !helps?
!Pull your *toes / toward you,
and !stretch / your *calf.
*Hold it till / it !lets !go!
Pinch that / !heart!
Your body’s got / more !secrets.
!Follow *me!`,
  sfx: [["zap", -0.33, 0.8], ["squeak", -0.1, 0.4], ["zap", T("calf"), 0.5], ["zap", T("cramp"), 0.7], ["boing", T("magnesium"), 0.45], ["tingle", T("enough"), 0.25], ["wrong", T("not", 2) - 0.05, 0.55], ["down", T("Nobody"), 0.45], ["boing", T("exact"), 0.3], ["zap", T("nerves"), 0.4], ["zap", T("fire"), 0.6], ["zap", T("too"), 0.6], ["zap", T("much"), 0.6], ["squeak", T("locks") - 0.05, 0.7], ["thud", T("locks"), 0.7], ["thud", T("tight"), 0.9], ["snore", T("In"), 0.6], ["down", T("toes"), 0.4], ["squeak", T("already"), 0.4], ["thud", T("short"), 0.5], ["up", T("Pull"), 0.5], ["squeak", T("toward"), 0.4], ["sponge", T("stretch"), 0.45], ["exhale", T("Hold") + 0.3, 0.6], ["boing", T("go"), 0.65], ["sparkle", T("go") + 0.05, 0.5]],
  hits: [[-0.33, 0.4, 14], [T("not", 2) - 0.05, 0.3, 14], [T("locks"), 0.35, 20], [T("tight"), 0.35, 20]], pops: [T("nerves"), T("down"), T("short")] });
export const Cover06en = cover(["Calf", "cramp?"], SCENES[0], ["#fff", YEL]);
