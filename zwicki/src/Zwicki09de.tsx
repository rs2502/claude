import React from "react";
import mouth from "./zwicki-09-de2-mouth.json";
import words from "./zwicki-09-de2-words.json";
import { At, SKIN, io, pop, ramp } from "./wolli-kit";
import { HOT } from "./zwicki-kit";
import { Heart, K, Note, Raw, YEL, timer } from "./zwicki-parts";
import { Snow, Waves } from "./zwicki-stuff";
import { hop, mix } from "./Zwicki11scene";
import { Cat, Cut, Phones } from "./Zwicki09en";
import { Boy, Burst, Label, Magnifier, Mug2, Pipe, Sc, Shade, Sparks, cover, episode, jit, kick, line, wob } from "./zwicki-boy";

/* Folge 9: Gänsehaut bei Musik. Startbild nach der Vorlage mit Lupe, dazu Kopfhörer und Staunen, die Haare stellen sich auf, die Kamera fährt durch die Lupe in die Haut. */
const T = timer(words as Raw), UP = -0.6;
const rise = (v: number) => ramp(v, UP, UP + 0.12) * (1 + 0.25 * kick(v, UP + 0.1, 5) * Math.cos(v * 34));
const Skin2: React.FC<{ v: number; k: number }> = ({ v, k }) => <><path d="M-240 20 Q-60 -70 240 -40 V240 H-240 Z" fill={SKIN} {...K} />{[...Array(15)].map((_, i) => { const x = -185 + (i % 5) * 92 + (i > 4 && i < 10 ? 40 : 0), y = -8 + Math.floor(i / 5) * 72 - (x + 185) * 0.09; return <g key={i}><g transform={`translate(${x} ${y}) rotate(${mix(-72, 4, k) + jit(v + i, 2) * k})`}><path d={`M0 0 q-4 -50 6 ${-78 - 22 * k}`} {...line(9, "#7A3E12")} /></g><ellipse cx={x} cy={y + 4} rx={14 + 12 * k} ry={9 + 10 * k} fill="#F7D3B4" stroke="#D99C74" strokeWidth={6} /></g>; })}</>;
/* Notenwirbel um den Jungen */
const Notes: React.FC<{ v: number }> = ({ v }) => <>{[...Array(7)].map((_, i) => { const q = (v * 0.7 + 0.1 + i / 7) % 1; return <Note key={i} x={[95, 150, 600, 660, 115, 640, 130][i] + wob(v + i, 5, 18)} y={1290 - q * 420} s={1.5 * Math.sin(q * Math.PI)} r={wob(v + i, 5, 15)} c={["#14213D", HOT, "#2F4BC9"][i % 3]} />; })}</>;
/* Junge mit Kopfhörern; k = Haare auf den Armen stehen auf */
const Fan: React.FC<{ v: number; x: number; k: number; shock: boolean; s?: number }> = ({ v, x, k, shock, s = 1.02 }) => <Boy v={v} x={x + (k > 0.5 ? jit(v, 3) : 0)} y={1430 - Math.abs(wob(v, 9, 16))} s={s} mood={shock ? "shock" : "happy"} look={[-0.6, 0.9]} tilt={wob(v, 9, shock ? 3 : 9)} lean={wob(v, 9, 3)} hat={Phones} arms={[[[-168, -250], [-226, -196]], [[168, -250], [226, -196]]]} over={<>{[-1, 1].map((q) => [0, 1, 2, 3, 4].map((i) => { const hx = q * (96 + i * 30), hy = [-262, -272, -268, -250, -226][i]; return <g key={`${q}${i}`} transform={`translate(${hx} ${hy}) rotate(${q * (mix(78, 8 + i * 9, k) + jit(v + i, 3) * k)})`}><path d={`M0 0 V${-34 - 26 * k}`} {...line(9, "#7A3E12")} /></g>; }))}</>} />;
const pulled = (v: number) => ramp(v, T("zieht") - 0.05, T("zusammen") + 0.25, io) * 0.35 + ramp(v, T("steht") - 0.05, T("auf") + 0.05, io) * 0.65;
const LX = 745, LY = 960;
const SCENES: Sc[] = [
  { at: -9, c: ["#8FD8FF", "#B4E6FF"], cam: (v) => [856, 780, 1 + 2.2 * ramp(v, T("An") - 0.34, T("An") - 0.02, (x) => x * x * x)], hero: (v) => ({ x: 838, s: 0.74, mood: "oops", look: [-0.8, -0.9], left: [[[LX - 4, LY + 265], 1]], right: [[[905, 1290 + wob(v, 4, 8)], 0.7]], pinch: 0.9, rot: wob(v, 9, 3) }),
    draw: (v) => { const k = Math.min(1.1, rise(v)); return <><Shade x={355} w={225} /><Notes v={v} /><Boy v={v} x={355 + jit(v, 3)} y={1430 - Math.abs(wob(v, 9, 12))} s={1.04} mood="shock" look={[0.8, 0.8]} tilt={wob(v, 9, 4)} hat={Phones} hands={[["grip", -10], ["grip", 190]]} arms={[[[-150, -186], [48, -196]], [[166, -196], [-58, -158]]]} over={<>{[[92, -246], [112, -226], [120, -198], [96, -218], [108, -176]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4 + 4 * k} fill="#F7D3B4" stroke="#D99C74" strokeWidth={5} />)}{[[92, -272, 20], [112, -256, 34], [128, -238, 48], [138, -216, 64], [142, -194, 80]].map(([x, y, r], i) => <path key={`h${i}`} transform={`translate(${x} ${y}) rotate(${mix(-40, r, k) + jit(v + i, 3) * k})`} d={`M0 0 V${-22 - 20 * k}`} {...line(8, "#7A3E12")} />)}</>} /></>; },
    top: (v) => { const y = LY + wob(v, 4, 6); return <><path d={`M${LX - 150} ${y + 40} L505 1212 L${LX - 70} ${y + 145} Z`} {...K} strokeWidth={22} fill="#FFC933" /><path d={`M${LX - 150} ${y + 40} L505 1212 L${LX - 70} ${y + 145} Z`} fill="#FFC933" /><g transform={`translate(${LX} ${y}) rotate(-2)`}><Magnifier id="m09d" r={172} h={110}><Skin2 v={v} k={Math.min(1.1, rise(v))} /></Magnifier></g></>; } },
  { at: T("An") - 0.12, c: ["#FFE08A", "#FFD56B"], cam: (v) => [500, 1180, 1.25 - 0.25 * ramp(v, T("An") - 0.1, T("Härchen"), io) + 0.12 * ramp(v, T("winziger") - 0.1, T("Muskel") + 0.1, io)], free: true, hero: (v) => { const m = v > T("sitzt"); return { x: 848, y: 1100, s: 0.6, look: [-0.8, 0.5], left: [[[m ? 715 : 640, m ? 1120 : 900], 1]], right: [[[932, 960], 1]], rot: wob(v, 5, 4) }; },
    draw: (v) => <><Cut v={v} k={0.04 + wob(v, 5, 0.03)} cold={0} /><Label v={v} at={T("Härchen") - 0.05} to={T("winziger") + 0.6} x={290} y={850} t="Härchen" /><Label v={v} at={T("Muskel") - 0.15} x={500} y={1400} f={54} t="winziger Muskel" bg={HOT} c="#fff" /></> },
  { at: T("Wird") - 0.1, c: ["#8FBFF5", "#A5CDF9"], cam: (v) => [470, 1180, 1 + 0.1 * ramp(v, T("zieht"), T("zusammen"), io) + 0.05 * kick(v, T("auf"), 4)], free: true, hero: (v) => { const u = v > T("steht"), a = ramp(v, T("steht"), T("steht") + 0.2); return { x: 848, y: 1090 - (u ? Math.abs(wob(v, 9, 40)) : 0), s: 0.6, mood: u ? "grin" : "oops", look: [-0.8, -0.3], rot: v < T("zieht") ? jit(v, 5) : 0, left: [[[745, 900], a]], right: [[[932, 900], a]] }; },
    draw: (v) => <><Cut v={v} k={pulled(v) * (1 + 0.16 * kick(v, T("auf") + 0.05) * Math.cos(v * 30))} cold={1} /><Snow v={v * 2} n={22} />{v > T("auf") && <><Burst v={v} x={470} y={1000} r={130} n={13} l={60} /><Sparks v={v} x={470} y={900} r0={120} r1={300} n={9} s={1.2} /></>}</> },
  { at: T("Tiere") - 0.1, c: ["#A6E8C6", "#8FDEB4"], cam: (v) => [400, 1200, 1 + 0.07 * ramp(v, T("macht"), T("Eindruck"), io)], free: true, hero: (v) => { const b = v > T("macht") - 0.1; return { x: 838 + (b ? 18 : 0), s: 0.7, mood: b ? "oops" : "grin", look: [-0.9, -0.5], left: [[[690, 1200 + wob(v, 9, 26)], b ? 0 : 1]], sq: b ? 0.16 : 0, rot: b ? 8 + jit(v, 3) : wob(v, 5, 3) }; },
    draw: (v) => { const w = ramp(v, T("plustern") - 0.05, T("auf", 2) + 0.1, io) * 0.6 + ramp(v, T("macht"), T("Eindruck") + 0.1, io) * 0.55, e = T("Eindruck"); return <><Shade x={400} w={260} /><g transform={`translate(${400 + jit(v, 5) * (v > e ? 1 : 0)} ${1430 - Math.abs(wob(v, 6, 8)) - hop(v, T("plustern"), 0.4, 60)}) scale(${1 + 0.1 * kick(v, T("plustern") + 0.2, 4)})`}><Cat v={v} p={w} /></g>{v > T("wärmt") - 0.1 && v < T("macht") && [[130, 1330, -50], [130, 1010, -20], [665, 1000, 25]].map(([x, y, q], i) => <Waves key={i} v={v} x={x} y={y} r={q} s={0.9} c="#FF7A3D" />)}<Label v={v} at={T("wärmt") - 0.1} to={T("macht") + 1.3} x={400} y={1395} f={54} t="warme Luft" bg="#FF7A3D" c="#fff" />{v > e - 0.05 && <Burst v={v} x={400} y={1150} r={345} n={20} l={56} c="#FFE34D" />}</>; } },
  { at: T("Und", 3) - 0.1, c: ["#FFD1DC", "#FFBFCE"], hero: (v) => ({ x: 820, s: 0.72, mood: "sly", look: [-0.9, -0.5], left: [[[690, 1130 + wob(v, 9, 8)], v < T("Sorry") ? 1 : 0]], right: [[[930, 1160 + wob(v, 15, 25)], v > T("Sorry") - 0.1 ? 1 : 0]], rot: wob(v, 12, 5) }),
    draw: (v) => <><Shade x={400} w={210} /><Boy v={v} x={400} y={1430} s={1.08} mood="shock" look={[0.9, 0.8]} tilt={wob(v, 5, 4)} arms={[[[-150, -190], [-110, -90]], [[150, -240], [246, -232 + jit(v, 2)]]]} over={<>{[150, 185, 215].map((x, i) => <path key={x} d={`M${x} ${-262 + i * 3} q${5 + wob(v + i, 6, 6)} -34 ${16 + wob(v + i, 6, 10)} -64`} {...line(10, "#7A3E12")} />)}</>} /><Label v={v} at={T("wenig") - 0.1} x={745} y={920} t="3 Haare" rot={7} /></> },
  { at: T("Aber") - 0.1, c: ["#FFE08A", "#FFD56B"], hero: (v) => { const b = T("starke"); return { x: 790, y: 1180 - Math.abs(wob(v, 7, 20)), s: 0.64, look: [-0.8, -0.2], left: [[[640, 900], ramp(v, b, b + 0.2)]], right: [[[928, 900], ramp(v, b, b + 0.2)]] }; },
    draw: (v) => { const k = ramp(v, T("reagieren") - 0.05, T("reagieren") + 0.35, io), b = T("starke"), beat = 1 + 0.1 * Math.max(0, Math.sin(v * 10)) + 0.22 * ramp(v, b, b + 0.15); return <><Pipe d="M300 1080 C300 1330 360 1400 560 1300 S 860 1240 900 1330" w={54} c={YEL} /><path d="M300 1080 C300 1330 360 1400 560 1300 S 860 1240 900 1330" {...line(26, "#fff")} strokeDasharray="44 120" strokeDashoffset={-v * 520} />
      {[440, 560, 680, 800, 920].map((x, i) => <g key={x} transform={`translate(${x} ${1318 - 8 * (i % 2)}) rotate(${mix(-62, 0, k) + jit(v + i, 2) * k})`}><path d={`M0 0 V${-104 - 24 * k}`} {...line(34)} /><path d={`M0 0 V${-104 - 24 * k}`} {...line(16, "#8A4A1C")} /></g>)}<path d={`M360 1440 Q380 1310 440 ${1316 - 16 * k} T560 1318 T680 1318 T800 1318 T960 1318 T1200 1318 V1960 H360 Z`} fill={SKIN} {...K} strokeWidth={13} />
      <At x={300} y={995} s={beat}><g transform="scale(3.3)"><Heart x={0} y={0} /></g><Mug2 v={v} x={0} y={-36} s={0.9} mood="happy" /></At><Label v={v} at={T("Nerven") - 0.05} x={225} y={1370} t="Nerven" f={50} bg={YEL} /></>; } },
  { at: T("Dein") - 0.1, c: ["#C9A7FF", "#B98EFB"], cam: (v) => [400, 1150, 1 + 0.08 * ramp(v, T("unter") - 0.2, T("Haut"), io)], free: true, hero: (v) => ({ x: 832, y: 1430 - Math.abs(wob(v, 9, 50)), s: 0.7, rot: wob(v, 9, 12), left: [[[745, 1120 + wob(v, 9, 50)], 1]], right: [[[928, 1120 - wob(v, 9, 50)], 1]], kick: wob(v, 9) }),
    draw: (v) => { const t = T("unter"), k = ramp(v, t - 0.05, t + 0.1) * (1 + 0.25 * kick(v, t + 0.1, 5) * Math.cos(v * 34)); return <><Shade x={390} w={210} /><Notes v={v} /><Fan v={v} x={390} k={k} shock={false} s={1.02} />{v > t && <Burst v={v} x={390} y={1150} r={290} n={18} l={44} />}</>; } },
];
void pop;
export const Zwicki09de = episode({ de: true, n: "09", words: words as Raw, mouth, last: ["#FFC933", "#FFB61A"], scenes: SCENES, script: `
*Warum *bekommst *du / *bei !Musik / !Gänsehaut?
An jedem *Härchen / sitzt ein / !winziger !Muskel.
Wird dir / !kalt,
*zieht er sich / !zusammen.
Und das *Haar / !steht !auf!
*Tiere mit *Fell / !plustern / sich so auf.
Das / !wärmt,
und macht ganz schön / !Eindruck!
Und / !du?
Zu *wenig / !Fell.
!Sorry!
Aber *dieselben / !Nerven
reagieren auch auf / !starke !Gefühle.
Dein / !Lieblingslied
geht dir also wirklich / !unter !die !Haut!
Zwick das / !Herz!
Dein *Körper hat / noch viel mehr / !Geheimnisse.
!Folge *mir!`,
  sfx: [["sparkle", -0.15, 0.6], ["up", -0.42, 0.6], ["boing", UP + 0.03, 0.8], ["tingle", UP + 0.1, 0.5], ["squeak", 1.55, 0.4], ["up", T("An") - 0.55, 0.6], ["boing", T("Härchen"), 0.35], ["squeak", T("winziger"), 0.35], ["freeze", T("kalt") - 0.2, 0.6], ["teeth", T("Wird"), 0.35], ["squeak", T("zieht"), 0.7], ["up", T("Haar"), 0.45], ["boing", T("auf"), 0.7], ["boing", T("Tiere"), 0.35], ["up", T("plustern") - 0.05, 0.5], ["thud", T("auf", 2), 0.6], ["exhale", T("wärmt") - 0.1, 0.4], ["thud", T("Eindruck"), 0.8], ["squeak", T("Eindruck") + 0.1, 0.4], ["down", T("wenig"), 0.4], ["boing", T("Fell", 2), 0.35], ["wrong", T("Sorry"), 0.3], ["tingle", T("Nerven"), 0.35], ["zap", T("reagieren"), 0.45], ["boing", T("reagieren") + 0.25, 0.5], ["thud", T("starke"), 0.6], ["thud", T("Gefühle"), 0.5], ["sparkle", T("Lieblingslied"), 0.5], ["boing", T("unter"), 0.6], ["tingle", T("Haut"), 0.4]],
  hits: [[UP, 0.35, 16], [T("zusammen"), 0.3, 12], [T("auf"), 0.35, 18], [T("Eindruck"), 0.4, 18], [T("starke"), 0.3, 12], [T("unter"), 0.3, 12]], pops: [T("Härchen"), T("Muskel"), T("wärmt"), T("wenig"), T("Nerven")] });
export const Cover09de = cover(["Gänsehaut", "bei Musik?"], { ...SCENES[0], draw: () => SCENES[0].draw(0.8, 0), hero: () => SCENES[0].hero(0.8), top: () => SCENES[0].top!(0.8) });
