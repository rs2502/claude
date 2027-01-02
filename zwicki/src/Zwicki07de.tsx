import mouth from "./zwicki-07-de2-mouth.json";
import words from "./zwicki-07-de2-words.json";
import { io, pop, ramp } from "./wolli-kit";
import { HOT, NAVY } from "./zwicki-kit";
import { Burger, K, Puffs, Raw, Txt, timer } from "./zwicki-parts";
import { mix } from "./Zwicki11scene";
import { Belly, Jab, Runner, Sweat, Wind, stride } from "./Zwicki07en";
import { Boy, Burst, Label, No, Sc, Shade, Sparks, cover, episode, kick, line, wob } from "./zwicki-boy";

/* Folge 7: Seitenstechen. Er rennt los und greift sich nach einem Augenblick an die Seite. */
const T = timer(words as Raw), AU = 0.3;
const SCENES: Sc[] = [
  { at: -9, c: ["#7BD912", "#96E33D"], cam: (v) => [380, 1230, 1 + 0.1 * ramp(v, AU, AU + 0.5, io) + 0.05 * kick(v, T("Seitenstechen"), 4)], free: true,
    hero: (v) => { const a = v > AU; return { x: 846, y: 1430 - Math.abs(wob(v, 13, 40)), s: 0.7, rot: a ? -4 : 8, mood: a ? "oops" : "grin", look: a ? [-0.9, -0.2] : [0.5, -0.2], kick: Math.sin(v * 24) * 1.5, left: [[[a ? 700 : 745, a ? 1230 : 1270 + wob(v, 13, 30)], 1]], right: [[[932, 1220 - wob(v, 13, 30)], 1]] }; },
    draw: (v) => { const a = v > AU; return <><Shade x={405} w={220} /><Wind v={v} x={20} y={930} /><Runner v={v} x={400} y={1420} s={0.97} mood={a ? "pain" : "grin"} side={a} go={a ? 0.8 : 1} />{a && <><Jab v={v} x={334} y={1242} s={1.1 + 0.5 * kick(v, AU, 4)} /><Burst v={v} x={350} y={1242} r={84} n={12} l={30 + 40 * kick(v, AU, 3)} c="#fff" /></>}<Sweat v={v} x={440} y={925} /></>; } },
  { at: T("Ganz") - 0.1, c: ["#FFE08A", "#FFD56B"], hero: (v) => ({ x: 510, s: 1.42, mood: v > T("niemand") - 0.1 ? "oops" : "sly", look: [0.2, -0.9], rot: wob(v, 4, 5), left: [[[250, 1130 + wob(v, 5, 18)], 1]], right: [[[770, 1130 + wob(v, 5, 18)], 1]] }),
    draw: (v) => <><Shade x={510} w={250} />{[[190, 940, -16, 230], [830, 900, 14, 260], [520, 800, 4, 170]].map(([x, y, r, f], i) => <g key={i} transform={`translate(${x} ${y + wob(v + i, 4, 14)}) rotate(${r + wob(v + i, 3, 9)}) scale(${pop(v, T("Ganz") + i * 0.14, 10)})`}><Txt s={f} c={[HOT, NAVY, "#2F4BC9"][i]}>?</Txt></g>)}</> },
  { at: T("Dabei") - 0.1, c: ["#9FD8FF", "#86CCFC"], hero: (v) => ({ x: 888, y: 1430 - Math.abs(wob(v, 11, 26)), s: 0.5, rot: 6, mood: v > T("sieben") ? "oops" : "grin", kick: Math.sin(v * 22) * 1.4, look: [-0.8, -0.4] }),
    draw: (v) => <>{[...Array(10)].map((_, i) => { const r = Math.floor(i / 5), x = 145 + (i % 5) * 140 + r * 20, y = 1080 + r * 325, hurt = i < 7 && v > T("sieben") + i * 0.09, e = pop(v, T("Dabei") - 0.05 + i * 0.05, 12); return <g key={i} transform={`translate(${x} ${y}) scale(${e})`}>{hurt && <circle cy={-165} r={100} fill={HOT} opacity={0.28} />}<Runner v={v + i * 0.13} x={0} y={0} s={0.41} mood={hurt ? "pain" : "happy"} side={hurt} />{hurt && <Jab v={v + i} x={-38} y={-88} s={0.55} />}</g>; })}</>, top: (v) => <Label v={v} at={T("zehn") - 0.05} x={866} y={1040} t="7/10" f={52} bg={HOT} c="#fff" rot={4} /> },
  { at: T("Ein") - 0.1, c: ["#FFD1DC", "#FFBFCE"], cam: (v) => [400, 1180, 1 + 0.13 * ramp(v, T("dünne") - 0.1, T("Haut") + 0.2, io) + 0.08 * ramp(v, T("wird") - 0.1, T("gereizt") + 0.1, io)], free: true,
    hero: (v) => { const run = v > T("Beim", 2) - 0.1, g = v > T("gereizt") - 0.05; return { x: 862, y: 1430 - (run ? Math.abs(wob(v, 9, 60)) : 0), s: 0.64, mood: run ? "oops" : "sly", look: [-0.9, -0.4], left: [[[735, 1180 + wob(v, 5, 12)], run && !g ? 0 : 1]], kick: run ? wob(v, 18) : 0 }; },
    draw: (v) => { const run = ramp(v, T("Laufen", 2) - 0.15, T("Laufen", 2) + 0.15), red = ramp(v, T("wird") - 0.2, T("gereizt") + 0.1), g = T("gereizt"); return <><Belly v={v} run={run} red={red} />{v > T("wird") && [[150, 1010], [650, 1010], [660, 1340], [140, 1340], [400, 920]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={60 + 14 * wob(v + i, 20, 1)} fill={HOT} opacity={0.4 * red} /><Burst v={v + i} x={x} y={y} r={54} n={10} l={30 + 26 * kick(v, g, 3)} w={14} c="#FFE34D" /></g>)}{v > g && <Sparks v={v} x={400} y={1170} r0={220} r1={400} n={12} s={1.5} />}<Label v={v} at={T("Haut") - 0.1} x={400} y={1395} f={54} t="dünne Haut" /></>; } },
  { at: T("Was") - 0.1, c: ["#A6E8C6", "#8FDEB4"], hero: (v) => ({ x: 830, s: 0.7, look: [-0.9, -0.4], sq: wob(v, 4, 0.04), left: [[[720, 1230], v > T("Hand") - 0.1 ? 1 : 0]], kick: v < T("werden") + 0.3 ? Math.sin(v * 20) : 0 }),
    draw: (v) => { const go = 1 - ramp(v, T("Langsamer"), T("werden") + 0.4, io), out = ramp(v, T("ausatmen") - 0.1, T("ausatmen") + 0.1) * (1 - ramp(v, T("Hand") - 0.25, T("Hand") - 0.05)), press = v > T("drauf") - 0.05; return <><Shade x={400} w={215} />{go > 0.2 && <Wind v={v} x={20} y={950} n={4} />}<Runner v={v} f={11} go={go} x={390} y={1428} s={1.08} mood={out > 0.3 ? "puff" : press ? "happy" : "pain"} side />{out > 0 && <g opacity={out} transform="translate(560 1068) scale(1.9)"><Puffs v={v} x={0} y={0} dx={95} /></g>}{press ? <Burst v={v} x={310} y={1246} r={54} n={10} l={30} w={13} c="#fff" /> : <Jab v={v} x={316} y={1230} s={1.05 * (1 - 0.6 * ramp(v, T("ausatmen"), T("drauf")))} />}</>; } },
  { at: T("bitte") - 0.1, c: ["#FFE08A", "#FFD56B"], hero: (v) => ({ x: 842, s: 0.66, mood: "oops", look: [-0.9, -0.4], right: [[[932, 1190 + wob(v, 15, 28)], 1]], left: [[[745, 1190 + wob(v, 15, 28)], 1]] }),
    draw: (v) => <><Shade x={385} w={215} /><g transform={`translate(0 ${-Math.abs(wob(v, 9, 26))})`}><Boy v={v} x={385} y={1430} s={1.06} mood="puff" puff={0.6} look={[0.2, 0.8]} tilt={wob(v, 9, 5)} arms={[[[-196, -210], [-176, -130]], [[196, -210], [176, -130]]]} front={[false, false]} legs={[stride(-34, v * 9), stride(34, v * 9 + Math.PI)]} over={<g transform={`scale(${1 + wob(v, 18, 0.02)} ${1 - wob(v, 18, 0.03)})`}><ellipse cy={-176} rx={156} ry={112} fill="#35B58A" {...K} />{[-214, -164].map((y) => <path key={y} d={`M-138 ${y} Q0 ${y + 44} 138 ${y}`} {...line(14, "#fff")} />)}<g transform="translate(0 -128) scale(0.42)"><Burger /></g></g>} /></g><No v={v} at={T("vollem") - 0.05} x={385} y={1150} r={238} /></> },
];
void mix;
export const Zwicki07de = episode({ de: true, n: "07", words: words as Raw, mouth, last: ["#FFC933", "#FFB61A"], scenes: SCENES, script: `
^*Warum *bekommst *du / *beim *Laufen / !Seitenstechen?
Ganz / !ehrlich?
Das weiß / !niemand / so *genau!
Dabei kennen es etwa / !sieben *von !zehn / *Läufern.
Ein / !möglicher / *Grund:
die *dünne !Haut / in deinem *Bauch.
Beim Laufen / !hüpft *alles,
und sie wird / !gereizt.
Was / !hilft?
!Langsamer / werden,
tief / !ausatmen
und die *Hand / !drauf !drücken.
Und bitte *nicht / mit !vollem !Bauch / losrennen!
Zwick das / !Herz!
Dein *Körper hat / noch viel mehr / !Geheimnisse.
!Folge *mir!`,
  sfx: [["steps", -0.45, 0.8], ["zap", AU - 0.02, 1], ["squeak", AU + 0.05, 0.5], ["exhale", 0.75, 0.3], ["zap", T("Seitenstechen"), 0.6], ["boing", T("Seitenstechen") + 0.4, 0.3], ["down", T("Ganz"), 0.45], ["boing", T("niemand"), 0.45], ["squeak", T("genau"), 0.3], ["steps", T("Dabei"), 0.45], ["hammer", T("sieben"), 0.45], ["zap", T("zehn"), 0.4], ["sparkle", T("möglicher"), 0.35], ["squeak", T("Haut"), 0.45], ["steps", T("Beim", 2), 0.5], ["boing", T("hüpft"), 0.65], ["boing", T("alles"), 0.55], ["sponge", T("alles") + 0.25, 0.45], ["zap", T("wird"), 0.5], ["zap", T("gereizt"), 0.8], ["tingle", T("gereizt"), 0.4], ["down", T("Langsamer"), 0.5], ["exhale", T("ausatmen") - 0.05, 0.9], ["squeak", T("drauf"), 0.55], ["sparkle", T("drücken"), 0.35], ["boing", T("bitte"), 0.45], ["bump", T("vollem"), 0.75], ["wrong", T("vollem") + 0.1, 0.45], ["steps", T("losrennen"), 0.4]],
  hits: [[AU, 0.4, 20], [T("zehn"), 0.3, 12], [T("hüpft"), 0.8, 10], [T("gereizt"), 0.45, 20], [T("vollem"), 0.35, 18]], pops: [T("Ganz"), T("zehn"), T("Haut")] });
export const Cover07de = cover(["Seiten-", "stechen?"], { ...SCENES[0], draw: () => SCENES[0].draw(0.7, 0), hero: () => SCENES[0].hero(0.7) });
