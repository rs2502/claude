import React from "react";
import mouth from "./zwicki-05-de2-mouth.json";
import words from "./zwicki-05-de2-words.json";
import { Pt, io, pop, ramp } from "./wolli-kit";
import { HOT } from "./zwicki-kit";
import { Arm, Bolt, Clock, K, Note, Raw, YEL, timer } from "./zwicki-parts";
import { hop, mix } from "./Zwicki11scene";
import { Bone, Elbow, Star, Table } from "./Zwicki05en";
import { Boy, Burst, Label, Mug2, No, Ouch, Pipe, Sc, Shade, Sparks, cover, episode, jit, kick, line, wob } from "./zwicki-boy";

/* Folge 5: Musikantenknochen. Der Stoß kommt im ersten Bild, der Blitz läuft bis in den kleinen Finger. */
const T = timer(words as Raw);
const armP = (v: number, go: number) => ({ sh: [1160, 1330] as Pt, el: [560 + jit(v, 5) * go, 1290] as Pt, ha: [330 + jit(v, 8) * go, 1010] as Pt });
/* große Aufnahme: Arm, Tischkante und Blitz bis in den kleinen Finger */
const Shock: React.FC<{ v: number; at: number; table?: boolean }> = ({ v, at, table }) => { const f = 0.56 + ((v - at) * 1.2) % 0.62, l = ramp(v, at + 0.55, at + 0.7); return <g transform="translate(300 1430) scale(1.25) translate(-300 -1370)">{table && <g transform="translate(0 64)"><path d="M440 1330 H1200 V1420 H440 Z" fill="#C87436" {...K} strokeWidth={13} /><path d="M520 1420 V2000 H590 V1420" fill="#A85A24" {...K} strokeWidth={13} /></g>}<Arm {...armP(v, 1)} nerve={1} flash={f} little={l} /><Sparks v={v} x={560} y={1330} r0={100} r1={300} n={12} s={1.4} k={1 - 0.6 * ramp(v, at + 0.6, at + 1)} />{l > 0 && <Burst v={v} x={247} y={897} r={70} n={12} c={table ? "#fff" : "#FFE34D"} l={44} />}<Star v={v} x={585} y={1372} s={0.9 * (table ? 1 : 1 - ramp(v, at + 0.7, at + 1.1))} /></g>; };
const SCENES: Sc[] = [
  { at: -9, c: ["#FFC400", "#FFD43A"], cam: (v) => [330, 1100, 1 + 0.17 * ramp(v, 0.25, 0.9, io)], free: true, hero: (v) => { const h = Math.abs(wob(v, 9, 1)); return { x: 852, y: 1430 - 70 * h, s: 0.68, mood: "oops", look: [-0.9, -0.3], left: [[[715, 1180 - 70 * h], 1]], right: [[[932, 1170 - 70 * h], 1]], kick: h * 1.5 }; },
    draw: (v) => { const b = kick(v, -0.3, 5), q = (v + 0.35) * 1.5 % 1, z: Pt = [mix(212, 200, q), mix(1180, 1010, q)]; return <g transform="translate(34 0)"><Shade x={480} w={200} /><Table /><Star v={v} x={192} y={1196} s={1.1 + b * 0.3} /><Boy v={v} x={480 + jit(v, 5)} y={1430 - hop(v, -0.3, 0.4, 40)} s={1.02} mood="pain" tilt={jit(v, 2) - 5} arms={[[[-266, -226], [-262 + jit(v, 5), -380]], [[168, -200], [88, -150]]]} /><Bolt x={200 + jit(v, 5)} y={1108} s={1.25} r={10} /><circle cx={z[0]} cy={z[1]} r={30} fill="#fff" opacity={0.85 * Math.sin(q * Math.PI)} /><Burst v={v} x={212} y={1040} r={56} n={10} l={34} c="#fff" /><Sparks v={v} x={236} y={1060} r0={70} r1={165} n={9} s={1} /><Ouch v={v} x={490} y={815} w={250} s={1.7} /></g>; } },
  { at: T("gar") - 0.08, c: ["#9FD8FF", "#86CCFC"], hero: (v) => ({ x: 836, s: 0.72, mood: "sly", look: [-0.9, -0.7], right: [[[930, 1150 + wob(v, 18, 30)], 1]], rot: wob(v, 18, 5) }),
    draw: (v) => <><Shade x={400} w={230} /><g transform={`translate(400 ${1110 + wob(v, 5, 12)}) rotate(${-24 + wob(v, 6, 5)}) scale(1.12)`}><Bone /><Mug2 v={v} x={0} y={-4} s={0.62} mood="happy" /></g>{[[150, 900, -12], [660, 880, 12]].map(([x, y, r], i) => <Note key={i} x={x} y={y + wob(v + i, 8, 14)} s={1.5} r={r + wob(v + i, 7, 8)} />)}<No v={v} at={T("kein") - 0.03} x={400} y={1110} r={232} /></> },
  { at: T("Autsch") - 0.12, c: ["#FF7A3D", "#FF8C55"], cam: (v) => [420, 1150, 1 + 0.1 * kick(v, T("Autsch"), 3)], free: true, hero: (v) => ({ x: 862, y: 1150 - Math.abs(wob(v, 13, 60)), s: 0.56, mood: "oops", look: [-0.9, 0.1], rot: jit(v, 7), left: [[[790, 930], 1]], right: [[[935, 940], 1]], kick: wob(v, 26) }), draw: (v) => <Shock v={v} at={T("Autsch") - 0.15} table /> },
  { at: T("Das") - 0.1, c: ["#C9A7FF", "#B98EFB"], cam: (v) => [400, 1080, 1 + 0.12 * ramp(v, T("Nerv"), T("Ellennerv") + 0.2, io)], free: true, hero: (v) => ({ x: 845, s: 0.72, mood: "sly", look: [-0.9, -0.5], left: [[[680, 1060 + wob(v, 9, 14)], 1]], right: [[[935, 1180], 1]], sq: kick(v, T("Nerv"), 5) * 0.2 }),
    draw: (v) => { const d = `M390 1420 C${300 + wob(v, 8, 30)} 1300 ${520 + wob(v, 8, 30)} 1240 400 1100`, k = pop(v, T("Das") - 0.05, 8); return <><Sparks v={v} x={400} y={1010} r0={190} r1={380} n={14} s={1.5} /><g transform={`translate(0 ${(1 - k) * 700})`}><Pipe d={d} w={94} c={YEL} /><g transform={`translate(400 1010) rotate(${wob(v, 9, 7)}) scale(${1 + 0.1 * kick(v, T("Nerv"), 5)})`}>{[YEL].map(() => [...Array(18)].map((_, i) => <path key={i} transform={`rotate(${(i % 9) * 40 + 20})`} d={`M0 -120 Q${wob(v + (i % 9), 9, 24)} -170 0 -206`} {...(i < 9 ? line(44) : line(22, YEL))} />))}<circle r={142} fill={YEL} {...K} strokeWidth={14} /><Mug2 v={v} x={0} y={-16} s={1.4} mood="awake" look={[wob(v, 7), wob(v, 5)]} /></g></g><Label v={v} at={T("Ellennerv") - 0.05} x={400} y={1330} f={60} t="Ellennerv" /></>; } },
  { at: T("Am") - 0.1, c: ["#A6E8C6", "#8FDEB4"], cam: (v) => [420, 1230, 1 + 0.2 * ramp(v, T("direkt") - 0.1, T("Haut") + 0.3, io) - 0.08 * ramp(v, T("Stößt") - 0.1, T("Stößt") + 0.2, io)], free: true, hero: (v) => { const hit = v > T("Stößt") - 0.05; return { x: 862, y: 1430 - (hit ? hop(v, T("dich"), 0.5, 130) + hop(v, T("gedrückt"), 0.4, 80) : 0), s: 0.62, mood: hit ? "oops" : "sly", look: [-0.9, -0.5], left: [[[600, 1235 + wob(v, 7, 10)], v > T("liegt") && !hit ? 1 : 0]], right: [[[935, 1200], 1]], kick: hit ? wob(v, 20) : 0 }; },
    draw: (v) => { const t = T("dich"), e = T("gedrückt"), b = ramp(v, t - 0.02, t + 0.08) * 0.25 + ramp(v, e - 0.25, e + 0.05, io) * 0.75; return <><g transform={`translate(0 ${kick(v, t, 6) * jit(v, 20)})`}><Elbow v={v} b={b} /><g transform={`translate(0 ${mix(560, 10 - b * 100, ramp(v, t - 0.35, t, (x) => x * x))})`}><path d="M-80 1400 H540 V2300 H-80 Z" fill="#C87436" {...K} strokeWidth={15} /><path d="M-80 1470 H540" {...line(9, "#8E4A1B")} /></g></g>{b > 0.1 && <Burst v={v} x={420} y={1250} r={210} n={14} c="#FFE34D" l={60} />}<Label v={v} at={T("Ellenbogen") - 0.05} to={T("direkt") + 0.5} x={420} y={830} f={54} t="Ellenbogen" /><Label v={v} at={T("Haut") - 0.05} to={t - 0.1} x={400} y={1410} f={54} t="dünne Haut" /><Label v={v} at={T("Knochen", 2) - 0.1} x={420} y={930} f={54} t="Knochen" /></>; } },
  { at: T("Und") - 0.1, c: ["#5B2BD9", "#6E40E6"], cam: (v) => [300, 1000, 1 + 0.14 * ramp(v, T("bis"), T("kleinen"), io)], free: true, hero: (v) => ({ x: 845, y: 1230 - Math.abs(wob(v, 11, 30)), s: 0.56, mood: "oops", look: [-0.9, -0.2], rot: jit(v, 5), left: [[[620, 950], v > T("kleinen") - 0.1 ? 1 : 0]], kick: wob(v, 22) }),
    draw: (v) => <Shock v={v} at={T("Blitz")} />, top: (v) => <Label v={v} at={T("kleinen") - 0.1} x={470} y={815} f={50} t="kleiner Finger" bg={YEL} /> },
  { at: T("Was") - 0.1, c: ["#FFE9B8", "#FFDFA0"], hero: (v) => ({ x: 830, s: 0.7, look: [-0.8, -0.8], left: [[[752, 1130], v > T("kurz") - 0.1 ? 1 : 0]], right: [[[905, 1130], v > T("kurz") - 0.1 ? 1 : 0]], rot: wob(v, 6, 4) }),
    draw: (v) => { const m = v > T("Arm") - 0.05 ? 1 : 0, ok = v > T("kurz") - 0.1, a = wob(v, 7, 46) * m * (1 - ramp(v, T("Meist"), T("Meist") + 0.2)); return <><Shade x={400} w={210} /><Boy v={v} x={400} y={1430 - hop(v, T("vorbei"), 0.45, 80)} s={1.06} mood={ok ? "happy" : "pain"} tilt={wob(v, 5, 3)} arms={[[[-164, -230], [-206 + a, -322 - Math.abs(a) * 0.3]], [[168, -200], [88, -150]]]} />{m > 0 && !ok && [-1, 1].map((q) => <path key={q} d={`M${182 + q * 76} 1010 q${q * 26} 40 0 84`} {...line(13, "#fff")} />)}{!ok && <Sparks v={v} x={205} y={1160} r0={70} r1={160} n={8} s={1} />}</>; },
    top: (v) => <g transform={`translate(828 ${1005 + wob(v, 6, 6)}) scale(${pop(v, T("kurz") - 0.05, 10) * 1.35})`}><Clock k={ramp(v, T("kurz"), T("vorbei"), (x) => x)} /></g> },
  { at: T("Nur") - 0.1, c: ["#9FD8FF", "#86CCFC"], hero: (v) => { const n = v > T("leider") - 0.1; return { x: 820, y: 1430, s: 0.74, mood: n ? "oops" : "grin", look: [-0.9, n ? 0.5 : -0.6], left: [[[n ? 738 : 640, n ? 1300 : 1190 + wob(v, 12, 20)], 1]], right: [[[n ? 905 : 930, n ? 1300 : 1120 - wob(v, 12, 24)], 1]], rot: n ? 6 : wob(v, 12, 7) }; },
    draw: (v) => { const n = ramp(v, T("keine") - 0.1, T("raus") + 0.25, (x) => x * x); return <><Shade x={380} w={210} /><Boy v={v} x={370} y={1430} s={1.02} mood={n > 0 ? "shock" : "happy"} look={[0.9, 0.4]} tilt={wob(v, 12, 5) * (1 - n)} arms={[[[-164, -200], [-88, -154]], [[240, -270 + wob(v, 12, 14) * (1 - n)], [110, -300]]]} />{[[690, 960, 1.9, HOT], [800, 890, 1.5, "#2F4BC9"], [600, 850, 1.3, "#14213D"]].map(([x, y, s, c], i) => <Note key={i} x={x as number} y={(y as number) + wob(v + i, 12, 18) * (1 - n) + n * (470 - (y as number) + 960)} s={(s as number) * pop(v, T("Musik") - 0.1 + i * 0.08, 10)} r={wob(v + i, 9, 12) * (1 - n) + n * (80 + i * 30)} c={c as string} />)}</>; } },
];
export const Zwicki05de = episode({ de: true, n: "05", words: words as Raw, mouth, last: ["#FFB61A", "#FFC433"], scenes: SCENES, script: `
Dein / !Musikantenknochen / *ist *gar !kein !Knochen!
^!Autsch!
Das ist / ein !Nerv:
der / !Ellennerv.
Am / !Ellenbogen
liegt er *direkt / !unter !der !Haut.
Fast / !ohne !Polster!
!Stößt *du *dich,
wird er an den *Knochen / !gedrückt.
~Und der !Blitz / schießt bis
~in den / !kleinen !Finger.
Was / !hilft?
Arm *locker / !bewegen,
kurz / !warten.
Meist ist es / schnell !vorbei.
Nur !Musik / kommt leider
!keine !raus!
Zwick das / !Herz!
Dein *Körper hat / noch viel mehr / !Geheimnisse.
!Folge *mir!`,
  sfx: [["bump", -0.35, 1], ["zap", -0.25, 0.9], ["tingle", 0.1, 0.5], ["zap", 0.55, 0.55], ["boing", T("gar"), 0.5], ["wrong", T("kein") - 0.05, 0.6], ["bump", T("Autsch") - 0.14, 0.9], ["zap", T("Autsch") - 0.05, 0.9], ["tingle", T("Autsch") + 0.35, 0.6], ["up", T("Das") - 0.05, 0.45], ["zap", T("Nerv"), 0.6], ["boing", T("Ellennerv"), 0.35], ["squeak", T("Ellenbogen"), 0.3], ["tingle", T("direkt"), 0.3], ["squeak", T("Haut"), 0.35], ["boing", T("Polster"), 0.35], ["bump", T("dich") - 0.02, 1], ["thud", T("dich"), 0.7], ["squeak", T("gedrückt") - 0.15, 0.7], ["zap", T("gedrückt"), 0.5], ["zap", T("Blitz"), 1], ["tingle", T("schießt"), 0.5], ["zap", T("schießt") + 0.1, 0.6], ["zap", T("kleinen"), 0.8], ["boing", T("Finger"), 0.35], ["squeak", T("Arm"), 0.35], ["down", T("bewegen"), 0.3], ["hammer", T("warten"), 0.35], ["sparkle", T("vorbei"), 0.45], ["sparkle", T("Musik"), 0.5], ["down", T("keine"), 0.6], ["thud", T("raus") + 0.2, 0.5]],
  hits: [[-0.33, 0.45, 22], [T("kein") - 0.05, 0.3, 14], [T("Autsch") - 0.12, 0.5, 26], [T("dich"), 0.4, 26], [T("gedrückt"), 0.4, 14], [T("Blitz"), 0.6, 24], [T("kleinen"), 0.4, 14]], pops: [T("Ellennerv"), T("Haut"), T("kleinen") - 0.1, T("kurz")] });
export const Cover05de = cover(["Musikanten-", "knochen!"], SCENES[0]);
