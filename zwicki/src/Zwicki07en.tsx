import React from "react";
import mouth from "./zwicki-07-en-mouth.json";
import words from "./zwicki-07-en-words.json";
import { Pt, SKIN, io, pop, ramp } from "./wolli-kit";
import { HOT, NAVY } from "./zwicki-kit";
import { Burger, K, Puffs, Raw, Txt, timer } from "./zwicki-parts";
import { Drop, Stomach } from "./zwicki-stuff";
import { mix } from "./Zwicki11scene";
import { Boy, Burst, Label, Limb, Mood, No, Sc, Shade, cover, episode, line, wob } from "./zwicki-boy";

/* Episode 7 in English: why do you get a side stitch when you run? */
const T = timer(words as Raw);
/* one leg of a runner; p = phase of the step */
export const stride = (hx: number, p: number): Limb => { const a = Math.sin(p) * 1.2 + 0.1, b = a - Math.max(0, -Math.cos(p)) * 1.25 - 0.15, k: Pt = [hx + Math.sin(a) * 74, -142 + Math.cos(a) * 74], f: Pt = [k[0] + Math.sin(b) * 62, k[1] + Math.cos(b) * 62]; return [k, f, (-b * 180) / Math.PI * 0.8, 1]; };
/* side: the hand that presses on the hurting side */
export const Runner: React.FC<{ v: number; x: number; y: number; s: number; f?: number; mood: Mood; side?: boolean; lean?: number; go?: number; hands?: React.ComponentProps<typeof Boy>["hands"] }> = ({ v, x, y, s, f = 11, mood, side, lean = 13, go = 1, hands }) => { const p = v * f, q = (a: Limb, b: Limb): Limb => [[mix(b[0][0], a[0][0], go), mix(b[0][1], a[0][1], go)], [mix(b[1][0], a[1][0], go), mix(b[1][1], a[1][1], go)], (a[2] ?? 0) * go, 1]; return <Boy v={v} x={x} y={y - Math.abs(Math.sin(p)) * 34 * go * s} s={s} mood={mood} lean={lean * go} tilt={-4 * go + wob(v, f, 3) * go} look={[0.6, 0]} legs={[q(stride(-22, p), [[-46, -80], [-50, -22]]), q(stride(26, p + Math.PI), [[46, -80], [52, -22]])]} front={[true, true]} hands={hands} arms={[side ? [[-150, -196], [-74, -168]] : [[-130, -210 + Math.sin(p) * 30], [-90 - Math.sin(p) * 70, -160 - Math.sin(p) * 30]], [[160, -210 - Math.sin(p) * 26 * go], [170 - Math.sin(p) * 40 * go, -292 + 40 * (1 - go)]]]} />; };
export const Wind: React.FC<{ v: number; x: number; y: number; n?: number; w?: number }> = ({ v, x, y, n = 6, w = 420 }) => <>{[...Array(n)].map((_, i) => { const q = (v * 2.2 + i * 0.37) % 1; return <path key={i} d={`M${x + w - q * w - 60} ${y + ((i * 173) % 460)} h${-90 - 50 * (i % 3)}`} {...line(13, "#fff")} opacity={Math.sin(q * Math.PI)} />; })}</>;
export const Jab: React.FC<{ v: number; x: number; y: number; s?: number }> = ({ v, x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s * (1 + 0.16 * Math.sin(v * 17))})`}>{[-38, -12, 14, 40].map((a, i) => <path key={a} transform={`rotate(${a})`} d={`M-30 -11 L${-118 - 22 * (i % 2)} 0 L-30 11 Z`} fill={HOT} {...K} strokeWidth={8} />)}</g>;
export const Sweat: React.FC<{ v: number; x: number; y: number }> = ({ v, x, y }) => <>{[[-230, 20, -50], [-196, -50, -30], [215, -30, 40], [240, 40, 55]].map(([a, b, r], i) => { const q = (v * 1.7 + i * 0.3) % 1; return <g key={i} transform={`translate(${x + a * (1 + q * 0.14)} ${y + b - q * 20}) rotate(${r}) scale(${1.15 * Math.sin(q * Math.PI)})`}><Drop x={0} y={0} /></g>; })}</>;
/* a belly cut open: stomach inside, the thin lining all around */
export const Belly: React.FC<{ v: number; run: number; red: number }> = ({ v, run, red }) => { const b = Math.abs(Math.sin(v * 9)) * run, sh = Math.sin(v * 18) * 12 * run, d = `M400 ${920 + sh} C600 ${905 + sh} ${690 + sh} 1010 ${685 - sh} 1180 C${680 - sh} 1370 560 1440 400 1440 C240 1440 ${120 + sh} 1370 ${115 + sh} 1180 C${110 - sh} 1010 200 ${905 + sh} 400 ${920 + sh} Z`; return <>
  <path d="M20 780 Q400 700 780 780 Q820 1180 700 1960 H100 Q-20 1180 20 780 Z" fill={SKIN} {...K} strokeWidth={15} /><path d="M20 780 Q400 700 780 780 Q792 850 788 905 Q400 800 12 905 Q8 850 20 780 Z" fill="#35B58A" {...K} strokeWidth={15} /><path d="M16 842 Q400 744 786 842" {...line(20, "#fff")} /><path d="M62 1530 Q400 1600 742 1530 L730 1960 H76 Z" fill="#3C6FD1" {...K} strokeWidth={15} /><path d={d} {...line(74)} style={{ fill: "#B5374A" }} /><path d={d} {...line(50, red ? `color-mix(in srgb, #E5342B ${red * 100}%, #FFD9C9)` : "#FFD9C9")} /><path d={d} {...line(9, "#fff")} strokeDasharray="60 46" opacity={0.75} />
  <g transform={`translate(${400 + sh} ${1185 - b * 60}) rotate(${wob(v, 9, 7) * run}) scale(0.98 ${0.98 - 0.1 * (1 - b) * run})`}><Stomach v={v} mood={run > 0.5 ? "pain" : "ok"} /></g></>; };
const SCENES: Sc[] = [
  { at: -9, c: ["#7BEA00", "#97F22E"], hero: (v) => ({ x: 820, y: 1430 - Math.abs(wob(v, 13, 40)), s: 0.72, rot: 8, mood: "oops", look: [0.5, -0.2], kick: Math.sin(v * 24) * 1.5, left: [[[720, 1270 + wob(v, 13, 30)], 1]], right: [[[925, 1220 - wob(v, 13, 30)], 1]] }),
    draw: (v) => <><Shade x={405} w={220} /><Wind v={v} x={20} y={930} /><Runner v={v} x={400} y={1420} s={0.97} mood="pain" side /><Jab v={v} x={334} y={1242} s={1.1} /><Sweat v={v} x={440} y={905} /></> },
  { at: T("Honestly") - 0.1, c: ["#FFE08A", "#FFD56B"], hero: (v) => ({ x: 510, s: 1.42, mood: v > T("Nobody") ? "oops" : "sly", look: [0.2, -0.9], rot: wob(v, 4, 5), left: [[[250, 1130 + wob(v, 5, 18)], 1]], right: [[[770, 1130 + wob(v, 5, 18)], 1]] }),
    draw: (v) => <><Shade x={510} w={250} />{[[190, 940, -16, 230], [830, 900, 14, 260], [520, 790, 4, 170]].map(([x, y, r, f], i) => <g key={i} transform={`translate(${x} ${y + wob(v + i, 4, 14)}) rotate(${r + wob(v + i, 3, 9)}) scale(${pop(v, T("Honestly") + i * 0.14, 10)})`}><Txt s={f} c={[HOT, NAVY, "#2F4BC9"][i]}>?</Txt></g>)}</> },
  { at: T("But") - 0.1, c: ["#9FD8FF", "#86CCFC"], hero: (v) => ({ x: 876, y: 1430 - Math.abs(wob(v, 11, 26)), s: 0.5, rot: 6, kick: Math.sin(v * 22) * 1.4, look: [-0.8, -0.4] }),
    draw: (v) => <>{[...Array(10)].map((_, i) => { const r = Math.floor(i / 5), x = 125 + (i % 5) * 142 + r * 20, y = 1080 + r * 325, hurt = i < 7 && v > T("seven") + i * 0.09, e = pop(v, T("But") - 0.05 + i * 0.05, 12); return <g key={i} transform={`translate(${x} ${y}) scale(${e})`}>{hurt && <circle cy={-165} r={100} fill={HOT} opacity={0.28} />}<Runner v={v + i * 0.13} x={0} y={0} s={0.41} mood={hurt ? "pain" : "happy"} side={hurt} />{hurt && <Jab v={v + i} x={-38} y={-88} s={0.55} />}</g>; })}</>, top: (v) => <Label v={v} at={T("ten") - 0.05} x={872} y={1030} t="7/10" f={58} bg={HOT} c="#fff" rot={4} /> },
  { at: T("The") - 0.1, c: ["#FFB8A8", "#FFA694"], hero: (v) => { const run = v > T("run") - 0.1; return { x: 838, y: 1430 - (run ? Math.abs(wob(v, 9, 60)) : 0), s: 0.66, mood: run ? "oops" : "sly", look: [-0.9, -0.4], left: [[[715, 1180 + wob(v, 5, 12)], run ? 0 : 1]], kick: run ? wob(v, 18) : 0 }; },
    draw: (v) => { const run = ramp(v, T("run", 2) - 0.1, T("run", 2) + 0.2); return <><Belly v={v} run={run} red={ramp(v, T("gets", 1) - 0.2, T("irritated") + 0.1)} />{v > T("irritated") && [[150, 1010], [650, 1010], [660, 1340], [140, 1340]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><Burst v={v + i} x={0} y={0} r={50} n={9} l={36} w={13} c="#FFE34D" /></g>)}<Label v={v} at={T("lining") - 0.1} x={400} y={1425} t="Thin lining" /></>; } },
  { at: T("What") - 0.1, c: ["#A6E8C6", "#8FDEB4"], hero: (v) => ({ x: 812, s: 0.72, look: [-0.9, -0.4], sq: wob(v, 4, 0.04), left: [[[700, 1230], v > T("press") ? 1 : 0]], kick: v < T("down") ? Math.sin(v * 20) : 0 }),
    draw: (v) => { const go = 1 - ramp(v, T("Slow"), T("down") + 0.3, io), out = ramp(v, T("breathe") - 0.1, T("breathe") + 0.2) * (1 - ramp(v, T("deeply") + 0.5, T("deeply") + 0.8)), press = v > T("press"); return <><Shade x={400} w={215} />{go > 0.2 && <Wind v={v} x={20} y={950} n={4} />}<Runner v={v} f={mix(7, 11, 1)} go={go} x={390} y={1428} s={1.08} mood={out > 0.3 ? "puff" : press ? "happy" : "pain"} side />{out > 0 && <g opacity={out} transform="translate(560 1068) scale(1.9)"><Puffs v={v} x={0} y={0} dx={95} /></g>}{press ? <Burst v={v} x={310} y={1246} r={54} n={10} l={30} w={13} c="#fff" /> : <Jab v={v} x={316} y={1230} s={1.05 * (1 - 0.6 * ramp(v, T("out"), T("deeply") + 0.4))} />}</>; } },
  { at: T("And", 3) - 0.1, c: ["#FFC36B", "#FFB650"], hero: (v) => ({ x: 838, s: 0.66, mood: "oops", look: [-0.9, -0.4], right: [[[930, 1190 + wob(v, 15, 28)], 1]], left: [[[735, 1190 + wob(v, 15, 28)], 1]] }),
    draw: (v) => <><Shade x={375} w={215} /><g transform={`translate(0 ${-Math.abs(wob(v, 9, 26))})`}><Boy v={v} x={375} y={1430} s={1.06} mood="puff" puff={0.6} look={[0.2, 0.8]} tilt={wob(v, 9, 5)} arms={[[[-196, -210], [-176, -130]], [[196, -210], [176, -130]]]} front={[false, false]} legs={[stride(-34, v * 9), stride(34, v * 9 + Math.PI)]} over={<g transform={`scale(${1 + wob(v, 18, 0.02)} ${1 - wob(v, 18, 0.03)})`}><ellipse cy={-176} rx={156} ry={112} fill="#35B58A" {...K} />{[-214, -164].map((y) => <path key={y} d={`M-138 ${y} Q0 ${y + 44} 138 ${y}`} {...line(14, "#fff")} />)}<g transform="translate(0 -128) scale(0.42)"><Burger /></g></g>} /></g><No v={v} at={T("full") - 0.05} x={375} y={1150} r={238} /></> },
];

export const Zwicki07en = episode({ n: "07", words: words as Raw, mouth, last: ["#FFC933", "#FFB61A"], scenes: SCENES, script: `
*Why *do *you *get / *a *side *stitch / !when !you !run?
!Honestly?
*Nobody *knows / for !sure.
But about / !seven in !ten
*runners / get it.
The main / !suspect:
a *thin *lining / inside your / !belly.
When you / !run,
everything / !bounces,
and the *lining / gets !irritated.
What / !helps?
!Slow / *down,
*breathe *out / !deeply,
and !press / your *hand / on the spot.
And *don’t *run / on a !full !belly!
Pinch that / !heart!
Your body’s got / more !secrets.
!Follow *me!`,
  sfx: [["steps", -0.3, 0.55], ["zap", T("side"), 0.45], ["exhale", T("when") - 0.1, 0.3], ["zap", T("run"), 0.4], ["down", T("Honestly"), 0.45], ["boing", T("Nobody"), 0.35], ["wrong", T("sure"), 0.3], ["steps", T("But"), 0.45], ["hammer", T("seven"), 0.45], ["zap", T("ten"), 0.35], ["sparkle", T("suspect"), 0.35], ["squeak", T("lining"), 0.4], ["steps", T("run", 2) - 0.1, 0.5], ["boing", T("everything"), 0.5], ["boing", T("bounces"), 0.6], ["sponge", T("bounces") + 0.3, 0.45], ["zap", T("gets"), 0.45], ["zap", T("irritated"), 0.6], ["tingle", T("irritated"), 0.3], ["down", T("Slow"), 0.5], ["exhale", T("breathe"), 0.9], ["squeak", T("press"), 0.55], ["sparkle", T("spot"), 0.35], ["boing", T("run", 3), 0.45], ["bump", T("full"), 0.75], ["wrong", T("full") + 0.1, 0.4]],
  hits: [[T("ten"), 0.3, 12], [T("bounces"), 0.9, 10], [T("irritated"), 0.4, 16], [T("full"), 0.35, 18]], pops: [T("Honestly"), T("ten"), T("lining")] });
export const Cover07en = cover(["Side", "stitch?"], SCENES[0]);
