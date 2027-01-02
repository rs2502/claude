import React from "react";
import mouth from "./zwicki-03-de2-mouth.json";
import words from "./zwicki-03-de2-words.json";
import { At, Pt, io, pop, ramp } from "./wolli-kit";
import { HOT } from "./zwicki-kit";
import { Bolt, Clock, K, Raw, YEL, timer } from "./zwicki-parts";
import { Leaf } from "./zwicki-props";
import { hop, mix } from "./Zwicki11scene";
import { Acid, Bell, Fibres } from "./Zwicki03en";
import { stride } from "./Zwicki07en";
import { Boy, Burst, Label, Mug2, No, Ouch, Sc, Shade, cover, episode, jit, kick, line, wob } from "./zwicki-boy";

/* Folge 3: Muskelkater. Startbild nach der Vorlage mit Hantel. Auf der Treppe geht nichts mehr; Zwickbert repariert später die Fasern. */
const T = timer(words as Raw);
const Stairs = <><path d="M-60 1345 H470 V1420 H760 V1496 H1140 V1960 H-60 Z" fill="#F6E3C0" {...K} strokeWidth={14} /><path d="M-60 1362 H456 M484 1438 H746 M774 1514 H1140" {...line(13, "#fff")} /></>;
const ZAP = [-0.3, 0.5, 1.36, 1.86, 2.2], au = (v: number) => ZAP.reduce((a, q) => Math.max(a, kick(v, q, 4)), 0);
const Hammer: React.FC<{ x: number; y: number; a: number }> = ({ x, y, a }) => <g transform={`translate(${x} ${y}) rotate(${a})`}><path d="M0 30 V-130" {...line(38)} /><path d="M0 30 V-130" {...line(18, "#C98B4E")} /><rect x={-82} y={-186} width={150} height={74} rx={16} fill="#8C97B2" {...K} strokeWidth={12} /></g>;
const beat = (v: number, t: number) => Math.sin((v - t) * 15);
const SCENES: Sc[] = [
  { at: -9, c: ["#FF8A00", "#FF9E1F"], hero: (v) => { const f = Math.max(0, wob(v, 8, 1)); return { x: 842, s: 0.74 + f * 0.03, mood: "grin", look: [-0.6, -0.6], left: [[[736, 1226 - f * 28], 1]], right: [[[934, 1226 - f * 28], 1]], pinch: 0.3 }; },
    draw: (v) => { const a = au(v); return <><Shade x={420} w={225} /><Shade x={160} w={120} /><g transform="translate(165 1368) rotate(-8) scale(0.95)"><Bell /></g><Boy v={v} x={420 + jit(v, 3 + 6 * a)} y={1430} s={1.04} mood="pain" tilt={6 + jit(v, 1.5)} skin={["#F2C7A3", "#FF7B66"]} hands={[["grip", -14], ["fist", 110]]} arms={[[[-128, -160], [92, -214]], [[152, -176], [96, -86]]]} />{[[622, 1072, 30], [634, 1158, 62]].map(([x, y, r], i) => <Bolt key={i} x={x + jit(v + i, 4)} y={y} s={1.35 + 0.2 * Math.sin(v * 15 + i * 2) + a * 0.3} r={r} c={HOT} />)}</>; } },
  { at: T("Heute") - 0.12, c: ["#2C9BE0", "#49AEEA"], hero: (v) => { const a = au(v); return { x: 838, y: 1500 - hop(v, 1.36, 0.4, 110) - hop(v, 2.2, 0.4, 70), s: 0.7, mood: "oops", look: [-0.9, -0.6], left: [[[758, 1330], 1]], right: [[[918, 1330], 1]], kick: a * wob(v, 30) }; },
    cam: (v) => [420, 1400, 1 + 0.1 * ramp(v, 1.2, 1.9, io)],
    draw: (v) => { const a = au(v), d = ramp(v, -0.5, 0.08, io) * (1 - 0.35 * ramp(v, 0.25, 0.8, io)) + 0.3 * ramp(v, 1.1, 1.28, io) * (1 - ramp(v, 1.5, 1.8)), f: Pt = [mix(96, 206, d), mix(-64, 42, Math.min(1, d))]; return <>{Stairs}<Shade x={300} w={150} y={1350} /><Boy v={v} x={320 + jit(v, 4 + 6 * a)} y={1345} s={0.8} mood="pain" lean={7} tilt={6 + jit(v, 1 + 2 * a)} legs={[[[-58, -84], [-50, -22], 0, 1], [[mix(112, 140, d), mix(-130, -76, d)], f, 8, 1]]} arms={[[[-128, -180], [-62, -96]], [[150, -176], [92, -98]]]} />
      {[[262, 1262], [420, 1262]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={44 + 26 * a} fill={HOT} opacity={0.3 + 0.3 * a} /><Burst v={v + i} x={x + (i ? 24 : -24)} y={y} r={58 + 16 * a} n={9} l={22 + 44 * a} w={14} c="#fff" /></g>)}<Ouch v={v} x={335} y={880} w={215} s={1.45} c="#fff" /></>; } },
  { at: T("Milchsäure") - 0.3, c: ["#CDB2FF", "#DCC8FF"], hero: (v) => { const g = v > T("Meist") - 0.05; return { x: 815, s: 0.74, mood: v > T("Die") - 0.1 ? "sly" : "oops", look: [-0.8, -0.7], left: [[[738, 1130], g ? 1 : 0]], right: [[[880, 1130], g ? 1 : 0]] }; },
    draw: (v) => { const l = 0.85 * (1 - ramp(v, T("Meist"), T("Stunde") + 0.3, io)), no = v < T("Meist") - 0.05; return <><Shade x={390} w={225} /><g transform={`translate(390 ${1140 + wob(v, 8, 5)}) rotate(${wob(v, 8, 4)}) scale(1.1)`}><Acid v={v} lvl={l} mood={no ? "mad" : l > 0.3 ? "oh" : "sleep"} /></g>{no && <No v={v} at={T("Die") - 0.04} x={390} y={1145} r={240} />}</>; },
    top: (v) => <><g transform={`translate(808 ${1000 + wob(v, 7, 6)}) scale(${pop(v, T("Meist") - 0.1, 10) * 1.45})`}><Clock k={ramp(v, T("Meist"), T("Stunde") + 0.3, io) * 0.999} /></g><Label v={v} at={T("Stunde") - 0.05} x={390} y={1400} t="1 Stunde" bg={YEL} /></> },
  { at: T("Vermutlich") - 0.1, c: ["#9FD8FF", "#86CCFC"], free: true, cam: (v) => [430, 1090, 1 + 0.1 * ramp(v, T("winzige"), T("Schäden"), io) + 0.2 * ramp(v, T("Dein") - 0.1, T("repariert"), io) - 0.2 * ramp(v, T("Dabei") - 0.2, T("Dabei") + 0.2, io)],
    hero: (v) => { const t = T("repariert"), fix = v > t - 0.25, n = beat(v, t); return { x: fix ? 800 : 832, y: 1428, s: 0.74, mood: fix ? "grin" : "oops", look: [-0.8, -0.5], left: fix && v < T("Dabei") ? [[[650, 1180 + n * 55], 1]] : [[[710, 1190], v > T("winzige") ? 1 : 0]], right: [[[930, 1200], 1]], rot: fix ? n * 4 : 0 }; },
    draw: (v) => { const te = ramp(v, T("winzige") - 0.05, T("Schäden") + 0.1); return <><Fibres v={v} tear={te} fix={ramp(v, T("repariert") - 0.1, T("Dabei"))} red={ramp(v, T("Dabei"), T("empfindlich") + 0.1)} />{te > 0 && v < T("Dein") && [[300, 860], [565, 1040], [300, 1200]].map(([x, y], i) => <Burst key={i} v={v + i} x={x} y={y} r={88} n={11} l={34} c="#FFE34D" />)}{v > T("empfindlich") - 0.1 && <Mug2 v={v} x={350 + jit(v, 5)} y={1010} s={1.45} mood="pain" />}</>; },
    top: (v) => { const t = T("repariert"); return v > t - 0.2 && v < T("Dabei") ? <Hammer x={650} y={1180 + beat(v, t) * 55} a={-40 + beat(v, t) * 28} /> : null; } },
  { at: T("Am") - 0.1, c: ["#FFD1DC", "#FFBFCE"], hero: (v) => ({ x: 800, s: 0.74, mood: "oops", look: [-0.9, -0.7], right: [[[930, 1180 + wob(v, 9, 14)], 1]], left: [[[690, 1210], v > T("ein") ? 1 : 0]] }),
    draw: (v) => { const d = v < T("bis") ? 0 : v < T("drei") ? 1 : 2, at = [T("ein"), T("bis"), T("drei")]; return <><Shade x={370} w={200} /><At x={370} y={1130 + wob(v, 5, 8)} s={2.15 * (1 + kick(v, at[d], 9) * 0.16)} rot={-4 + jit(v, 1.5) * (d ? 1 : 0)}><Leaf n={String(d + 1)} top="TAG" f={150} /></At>{v > at[0] && [0, 1, 2].slice(0, d + 1).map((i) => <Bolt key={i} x={650 + i * 105} y={900 - wob(v + i, 13, 10)} s={(1.6 + i * 0.3) * pop(v, at[i] - 0.05, 9)} r={20} c={HOT} />)}</>; } },
  { at: T("Was") - 0.1, c: ["#A6E8C6", "#8FDEB4"], hero: (v) => ({ x: 815, y: 1430 - Math.abs(wob(v, 8, 30)), s: 0.7, mood: "grin", look: [-0.8, -0.5], kick: wob(v, 15), right: [[[925, 1190], 1]] }),
    draw: (v) => { const p = v * 7, go = v > T("Locker") - 0.1; return <><Shade x={390} w={215} /><Boy v={v} x={390} y={1428 - Math.abs(Math.sin(p)) * 14} s={1.03} mood={go ? "happy" : "pain"} look={[0.6, 0]} lean={3} legs={go ? [stride(-26, p), stride(30, p + Math.PI)] : undefined} arms={[[[-136, -200], [-104 - Math.sin(p) * 46, -140]], [[150, -200], [130 - Math.sin(p) * 46, -150]]]} /></>; } },
  { at: T("Und") - 0.1, c: ["#FFE08A", "#FFD56B"], hero: (v) => { const n = beat(v, T("Geduld")); return { x: 800, y: 1428, s: 0.74, mood: "grin", look: [-0.8, -0.3], left: [[[655, 1120 + n * 50], 1]], right: [[[930, 1200], 1]], rot: n * 4 }; },
    draw: (v) => <><Fibres v={v} tear={1} fix={1} red={0} /><Mug2 v={v} x={340} y={1010} s={1.45} mood="happy" /></>,
    top: (v) => { const t = T("Geduld"), k = pop(v, T("Hier") - 0.15, 10); return <>{v < T("gebaut") + 0.4 && <Hammer x={655} y={1120 + beat(v, t) * 50} a={-40 + beat(v, t) * 28} />}<g transform={`translate(390 1330) rotate(${-2 + wob(v, 5, 1.5)}) scale(${k})`}><path d="M-210 60 V120 M210 60 V120" {...line(34)} /><rect x={-275} y={-58} width={550} height={120} rx={20} fill="#fff" {...K} strokeWidth={13} /><clipPath id="bar03"><rect x={-269} y={-52} width={538} height={108} rx={15} /></clipPath><g clipPath="url(#bar03)">{[-300, 250].map((x) => [0, 1].map((i) => <path key={`${x}${i}`} d={`M${x + i * 62 - 20} 70 l44 -130 h34 l-44 130 Z`} fill={HOT} />))}</g><text y={22} textAnchor="middle" fontWeight={900} fontSize={58} letterSpacing={-1} fill="#14213D">Baustelle</text></g></>; } },
];
export const Zwicki03de = episode({ de: true, n: "03", words: words as Raw, mouth, last: ["#FFC933", "#FFB61A"], scenes: SCENES, script: `
^*Gestern *trainiert. / *Heute *tut / !alles !weh?!
!Milchsäure?
Die ist / !längst !weg!
Meist schon nach / !einer !Stunde.
*Vermutlich stecken / !winzige !Schäden
in deinen / !Muskelfasern.
Dein Körper / !repariert *sie.
Dabei wird der Muskel / !empfindlich.
Am *schlimmsten ist es / meist nach
!ein !bis !drei / *Tagen.
Was / !hilft?
!Locker / *bewegen.
Und / !Geduld:
*Hier wird noch / !gebaut!
Zwick das / !Herz!
Dein *Körper hat / noch viel mehr / !Geheimnisse.
!Folge *mir!`,
  sfx: [["thud", -0.42, 0.7], ["zap", -0.32, 0.9], ["squeak", -0.2, 0.5], ["zap", 0.48, 0.6], ["steps", 1.2, 0.4], ["zap", 1.36, 0.7], ["boing", 1.4, 0.4], ["zap", 1.86, 0.5], ["zap", 2.18, 0.7], ["tingle", T("Milchsäure"), 0.45], ["sponge", T("Milchsäure") + 0.5, 0.35], ["wrong", T("Die") - 0.04, 0.55], ["down", T("Meist"), 0.5], ["hammer", T("einer"), 0.3], ["squeak", T("winzige"), 0.4], ["bump", T("Schäden"), 0.6], ["zap", T("Muskelfasern"), 0.45], ["hammer", T("repariert") - 0.1, 0.7], ["hammer", T("repariert") + 0.4, 0.7], ["squeak", T("sie"), 0.4], ["hammer", T("sie") + 0.2, 0.7], ["zap", T("empfindlich"), 0.7], ["boing", T("ein"), 0.45], ["zap", T("ein"), 0.35], ["boing", T("bis"), 0.45], ["zap", T("drei"), 0.6], ["bump", T("drei"), 0.45], ["steps", T("Locker") - 0.1, 0.5], ["boing", T("bewegen"), 0.3], ["hammer", T("Geduld"), 0.6], ["thud", T("Hier"), 0.5], ["hammer", T("gebaut"), 0.7], ["sparkle", T("gebaut") + 0.3, 0.4]],
  hits: [[0.08, 0.35, 20], [2.2, 0.3, 14], [T("Die") - 0.04, 0.3, 14], [T("Schäden"), 0.35, 14], [T("repariert"), 0.5, 8], [T("empfindlich"), 0.35, 16], [T("drei"), 0.3, 12]], pops: [T("Stunde"), T("Hier") - 0.1] });
export const Cover03de = cover(["Muskel-", "kater?"], SCENES[0], ["#14213D", "#fff"]);
