import React from "react";
import mouth from "./zwicki-09-en-mouth.json";
import words from "./zwicki-09-en-words.json";
import { At, SKIN, io, ramp } from "./wolli-kit";
import { HOT } from "./zwicki-kit";
import { Heart, K, Note, Raw, YEL, timer } from "./zwicki-parts";
import { Snow, Waves, blend } from "./zwicki-stuff";
import { hop, mix } from "./Zwicki11scene";
import { Boy, Burst, Label, Magnifier, Mug2, Ouch, Pipe, Sc, Shade, cover, episode, fluffy, jit, kick, line, wob } from "./zwicki-boy";

/* Episode 9 in English: why do you get goosebumps? */
const T = timer(words as Raw);
export const Shiver: React.FC<{ v: number; x: number; y: number; d?: number }> = ({ v, x, y, d = 1 }) => <>{[0, 1].map((i) => <path key={i} d={`M${x + i * 34 * d + jit(v + i, 5)} ${y} q-16 18 0 36 t0 36 t0 36`} {...line(11)} />)}</>;
/* skin with bumps and hairs, seen through the magnifier */
export const Skin: React.FC<{ v: number }> = ({ v }) => <><path d="M-240 20 Q-60 -70 240 -40 V240 H-240 Z" fill={SKIN} {...K} />{[...Array(15)].map((_, i) => { const x = -185 + (i % 5) * 92 + (i > 4 && i < 10 ? 40 : 0), y = -8 + Math.floor(i / 5) * 72 - (x + 185) * 0.09; return <g key={i}><path d={`M${x} ${y} q${6 + jit(v + i, 3)} -42 ${16 + jit(v + i, 4)} -78`} {...line(8, "#7A3E12")} /><ellipse cx={x} cy={y + 4} rx={25} ry={18} fill="#F7D3B4" stroke="#D99C74" strokeWidth={6} /></g>; })}</>;
/* cut through the skin: hair k = 0 lying down .. 1 upright, pulled by the muscle */
export const Cut: React.FC<{ v: number; k: number; cold: number }> = ({ v, k, cold }) => {
  const C = blend("#FFCDB0", "#BFD9F2", cold), D = blend("#F2A07F", "#94B5DC", cold), a = mix(-50, 2, k), b = -74 * k, hair = (x: number, s: number, w = 26) => <g transform={`translate(${x} 1262) scale(${s})`}><g transform={`rotate(${a + jit(v, k > 0.5 ? 1.5 : 0)})`}><path d={`M${-w / 2} 50 Q${-w / 2} -240 -5 -480 Q0 -492 5 -480 Q${w / 2} -240 ${w / 2} 50 Q0 84 ${-w / 2} 50 Z`} fill="#8A4A1C" {...K} strokeWidth={11} /></g></g>;
  const top = (x: number) => 1100 + b * Math.max(0, 1 - Math.abs(x - 470) / 130);
  return <>{hair(190, 0.72, 22)}{hair(840, 0.72, 22)}<path d={`M-60 1100 H330 C400 1100 400 ${1100 + b} 470 ${1100 + b} C540 ${1100 + b} 540 1100 610 1100 H1140 V1960 H-60 Z`} fill={C} {...K} strokeWidth={13} /><path d="M-60 1470 H1140 V1960 H-60 Z" fill={D} />
    {hair(470, 1, 44)}<path d={`M${430} ${top(440) + 8} Q440 1270 470 1322 Q500 1270 ${512} ${top(500) + 8}`} {...line(16, "#D9775A")} />
    <g transform={`translate(0 ${jit(v, 3) * k})`}><Pipe d={`M492 1318 Q${mix(640, 600, k)} ${mix(1340, 1270, k)} ${mix(770, 690, k)} ${mix(1152, 1140, k)}`} w={mix(84, 128, k)} c="#E8505B" /><Mug2 v={v} x={mix(626, 594, k)} y={mix(1266, 1236, k)} s={mix(0.72, 0.9, k)} mood={k > 0.15 && k < 0.95 ? "pain" : k >= 0.95 ? "mad" : "happy"} /></g></>;
};
export const Cat: React.FC<{ v: number; p: number }> = ({ v, p }) => <g transform={`scale(${1 + p * 0.16})`}>
  <g transform={`translate(190 -120) rotate(${-25 + wob(v, 5, 9)})`}><g transform="translate(90 -110)"><path d={fluffy(54, 150, 17, 14 + 40 * p, v)} fill="#F4A64A" {...K} strokeWidth={10} /></g></g>
  <g transform="translate(0 -190)"><path d={fluffy(186, 176, 30, 14 + 52 * p, v)} fill="#FFB95C" {...K} strokeWidth={11} /><ellipse cy={50} rx={104} ry={92} fill="#FFE3B8" /></g>
  {[-1, 1].map((q) => <path key={q} d={`M${q * 58} -436 L${q * 138} -520 L${q * 150} -392 Z`} fill="#FFB95C" {...K} strokeWidth={11} />)}<g transform="translate(0 -370)"><path d={fluffy(150, 112, 26, 10 + 34 * p, v)} fill="#FFB95C" {...K} strokeWidth={11} />{[-1, 1].map((q) => <path key={q} d={`M${q * 62} 30 l${q * 120} -16 M${q * 62} 46 l${q * 116} 12`} {...line(7)} />)}<Mug2 v={v} x={0} y={-12} s={0.95} mood={p > 0.6 ? "mad" : "happy"} /><path d="M-13 18 H13 L0 32 Z" fill="#F26D7E" {...K} strokeWidth={6} /></g>
  {[-1, 1].map((q) => <ellipse key={q} cx={q * 84} cy={-14} rx={58} ry={30} fill="#FFE3B8" {...K} />)}</g>;
export const Phones = <><path d="M-176 -420 C-196 -690 196 -690 176 -420" {...line(44)} /><path d="M-176 -420 C-196 -690 196 -690 176 -420" {...line(22, "#8B5CF6")} />{[-1, 1].map((q) => <rect key={q} x={q * 176 - 38} y={-480} width={76} height={126} rx={34} fill="#8B5CF6" {...K} strokeWidth={11} />)}</>;
const pulled = (v: number) => ramp(v, T("pulls") - 0.05, T("tight") + 0.1, io) * 0.35 + ramp(v, T("stands") - 0.05, T("up") + 0.05, io) * 0.65;
const SCENES: Sc[] = [
  { at: -9, c: ["#8FD8FF", "#B4E6FF"], hero: (v) => ({ x: 800, s: 0.72, mood: "oops", look: [-0.7, -0.9], left: [[[724, 1262 + wob(v, 4, 6)], 1]], right: [[[872, 1260], 0.7]], pinch: 0.9 }),
    draw: (v) => <><Shade x={345} w={225} /><Boy v={v} x={345 + jit(v, 7)} y={1430} s={1.02} mood="pain" tilt={jit(v, 1.5)} arms={[[[-142, -206], [44, -236]], [[142, -196], [-46, -192]]]} /><Shiver v={v} x={78} y={1180} /><Shiver v={v} x={570} y={1275} d={-1} /><Shiver v={v} x={110} y={1320} /><Ouch v={v} x={345} y={800} w={232} s={1.7} /></>,
    top: (v) => <g transform={`translate(742 ${985 + wob(v, 4, 6)}) rotate(-3)`}><Magnifier id="m09" r={178} h={110} rot={4}><Skin v={v} /></Magnifier></g> },
  { at: T("Every") - 0.12, c: ["#FFE08A", "#FFD56B"], hero: (v) => ({ x: 838, y: 1100 - hop(v, 3.9, 0.35, 60), s: 0.62, look: [-0.8, 0.5], left: [[[v > T("its") ? 700 : 620, v > T("its") ? 1120 : 900], 1]], rot: wob(v, 5, 4) }),
    draw: (v) => <><Cut v={v} k={0.04 + wob(v, 5, 0.03)} cold={0} /><Label v={v} at={T("hair") - 0.05} x={300} y={800} t="Hair" /><Label v={v} at={T("muscle") - 0.1} x={500} y={1405} t="Tiny muscle" bg={HOT} c="#fff" /></> },
  { at: T("When") - 0.1, c: ["#8FBFF5", "#A5CDF9"], hero: (v) => ({ x: 838, y: 1100 - (v > T("stands") ? Math.abs(wob(v, 9, 40)) : 0), s: 0.62, mood: v > T("stands") ? "grin" : "oops", look: [-0.8, -0.3], rot: v < T("pulls") ? jit(v, 5) : 0, left: [[[700, 940], ramp(v, T("stands"), T("stands") + 0.2)]], right: [[[925, 940], ramp(v, T("stands"), T("stands") + 0.2)]] }),
    draw: (v) => <><Cut v={v} k={pulled(v) * (1 + 0.1 * kick(v, T("up") + 0.05) * Math.cos(v * 30))} cold={1} /><Snow v={v * 2} n={22} />{v > T("up") && <Burst v={v} x={470} y={1000} r={120} n={11} />}</> },
  { at: T("Furry") - 0.1, c: ["#A6E8C6", "#8FDEB4"], hero: (v) => { const b = v > T("look"); return { x: 812 + (b ? 20 : 0), s: 0.72, mood: b ? "oops" : "grin", look: [-0.9, -0.5], left: [[[650, 1200 + wob(v, 9, 26)], b ? 0 : 1]], sq: b ? 0.16 : 0, rot: b ? 8 + jit(v, 3) : wob(v, 5, 3) }; },
    draw: (v) => { const w = ramp(v, T("traps") - 0.1, T("traps") + 0.25, io) * 0.5 + ramp(v, T("look"), T("bigger") + 0.1, io) * 0.5; return <><Shade x={400} w={260} /><g transform={`translate(400 ${1430 - Math.abs(wob(v, 6, 8))})`}><Cat v={v} p={w} /></g>{v > T("traps") && [[120, 1330, -50], [130, 1010, -20], [655, 1000, 25]].map(([x, y, q], i) => <g key={i} opacity={ramp(v, T("warm") - 0.2 + i * 0.1, T("warm") + i * 0.1)}><Waves v={v} x={x} y={y} r={q} s={0.9} c="#FF7A3D" /></g>)}<Label v={v} at={T("warm") - 0.05} to={T("look")} x={400} y={1395} t="Warm air" bg="#FF7A3D" c="#fff" /></>; } },
  { at: T("You", 2) - 0.1, c: ["#FFD1DC", "#FFBFCE"], hero: (v) => ({ x: 806, s: 0.72, mood: "sly", look: [-0.9, -0.5], left: [[[690, 1130 + wob(v, 9, 8)], v < T("Sorry") ? 1 : 0]], right: [[[925, 1160 + wob(v, 15, 25)], v > T("Sorry") - 0.1 ? 1 : 0]], rot: wob(v, 12, 5) }),
    draw: (v) => <><Shade x={400} w={210} /><Boy v={v} x={400} y={1430} s={1.08} mood="shock" look={[0.9, 0.8]} tilt={wob(v, 5, 4)} arms={[[[-150, -190], [-110, -90]], [[150, -240], [246, -232 + jit(v, 2)]]]} over={<>{[150, 185, 215].map((x, i) => <path key={x} d={`M${x} ${-262 + i * 3} q${5 + wob(v + i, 6, 6)} -34 ${16 + wob(v + i, 6, 10)} -64`} {...line(10, "#7A3E12")} />)}</>} /><Label v={v} at={T("enough") - 0.1} x={750} y={905} t="3 hairs" rot={7} /></> },
  { at: T("But") - 0.1, c: ["#C9A7FF", "#B98EFB"], hero: (v) => ({ x: 810, y: 1430 - Math.abs(wob(v, 9, 50)), s: 0.72, rot: wob(v, 9, 12), left: [[[715, 1120 + wob(v, 9, 50)], 1]], right: [[[920, 1120 - wob(v, 9, 50)], 1]], kick: wob(v, 9) }),
    draw: (v) => <><Shade x={400} w={210} /><Boy v={v} x={400} y={1430 - Math.abs(wob(v, 9, 16))} s={1.08} mood="happy" tilt={wob(v, 9, 9)} lean={wob(v, 9, 3)} hat={Phones} arms={[[[-160, -240], [-172, -330 + wob(v, 9, 30)]], [[160, -240], [172, -330 - wob(v, 9, 30)]]]} />{[...Array(7)].map((_, i) => { const q = (v * 0.55 + i / 7) % 1; return <Note key={i} x={[90, 160, 660, 740, 120, 860, 700][i] + wob(v + i, 5, 20)} y={1250 - q * 520} s={1.5 * Math.sin(q * Math.PI)} r={wob(v + i, 5, 15)} c={["#14213D", HOT, "#2F4BC9"][i % 3]} />; })}</> },
  { at: T("The", 2) - 0.1, c: ["#FFB8A8", "#FFA694"], hero: (v) => ({ x: 780, y: 1180 - Math.abs(wob(v, 7, 20)), s: 0.66, look: [-0.8, -0.2], left: [[[620, 900], ramp(v, T("big"), T("big") + 0.2)]], right: [[[920, 900], ramp(v, T("big"), T("big") + 0.2)]] }),
    draw: (v) => { const k = ramp(v, T("react") - 0.05, T("react") + 0.35, io), beat = 1 + 0.1 * Math.max(0, Math.sin(v * 10)) + 0.25 * ramp(v, T("big"), T("big") + 0.15); return <><Pipe d="M300 1080 C300 1330 360 1400 560 1300 S 860 1240 900 1330" w={54} c={YEL} /><path d="M300 1080 C300 1330 360 1400 560 1300 S 860 1240 900 1330" {...line(26, "#fff")} strokeDasharray="44 120" strokeDashoffset={-v * 520} />
      {[440, 560, 680, 800, 920].map((x, i) => <g key={x} transform={`translate(${x} ${1318 - 8 * (i % 2)}) rotate(${mix(-62, 0, k) + jit(v + i, 2) * k})`}><path d="M0 0 V-104" {...line(34)} /><path d="M0 0 V-104" {...line(16, "#8A4A1C")} /></g>)}<path d={`M360 1440 Q380 1310 440 ${1316 - 16 * k} T560 1318 T680 1318 T800 1318 T960 1318 T1200 1318 V1960 H360 Z`} fill={SKIN} {...K} strokeWidth={13} />
      <At x={290} y={985} s={beat}><g transform="scale(3.5)"><Heart x={0} y={0} /></g><Mug2 v={v} x={0} y={-36} s={0.95} mood="happy" /></At><Label v={v} at={T("nerves") - 0.05} x={220} y={1375} t="Nerve" bg={YEL} /></>; } },
];
export const Zwicki09en = episode({ n: "09", words: words as Raw, mouth, last: ["#FFC933", "#FFB61A"], scenes: SCENES, script: `
*Why *do *you *get / !goosebumps?
Every tiny *hair / has its own / !tiny !muscle.
When you’re / !cold,
it *pulls / !tight,
and the hair / !stands !up!
*Furry *animals / love that !trick.
It traps / !warm !air,
and makes them / look !bigger.
!You?
Not enough / !fur. *Sorry!
But !music / can do it *too.
The same *nerves / react to / !big !feelings.
Pinch that / !heart!
Your body’s got / more !secrets.
!Follow *me!`,
  sfx: [["teeth", -0.3, 0.55], ["teeth", 1.1, 0.35], ["zap", -0.25, 0.3], ["boing", T("hair"), 0.35], ["squeak", T("tiny", 2), 0.3], ["freeze", T("cold") - 0.2, 0.6], ["squeak", T("pulls"), 0.7], ["up", T("hair", 2), 0.4], ["boing", T("up"), 0.6], ["boing", T("animals"), 0.35], ["exhale", T("warm") - 0.1, 0.45], ["up", T("makes"), 0.35], ["thud", T("bigger"), 0.7], ["down", T("enough"), 0.4], ["boing", T("fur"), 0.35], ["wrong", T("Sorry"), 0.25], ["sparkle", T("music"), 0.5], ["hammer", T("can"), 0.3], ["sparkle", T("The", 2) + 0.1, 0.35], ["tingle", T("nerves"), 0.35], ["zap", T("react"), 0.45], ["boing", T("react") + 0.25, 0.5], ["thud", T("big"), 0.6], ["thud", T("feelings"), 0.5]],
  hits: [[T("tight"), 0.3, 12], [T("up"), 0.35, 16], [T("bigger"), 0.35, 16], [T("big"), 0.3, 12]], pops: [T("hair"), T("muscle"), T("warm"), T("enough"), T("nerves")] });
export const Cover09en = cover(["Goose-", "bumps?"], SCENES[0]);
