import React from "react";
import mouth from "./zwicki-04-de2-mouth.json";
import words from "./zwicki-04-de2-words.json";
import { SKIN, io, pop, ramp, rnd } from "./wolli-kit";
import { HOT } from "./zwicki-kit";
import { Bolt, Clock, K, Raw, YEL, Zzz, timer } from "./zwicki-parts";
import { Sun } from "./zwicki-props";
import { hop, mix } from "./Zwicki11scene";
import { Sit, Stool, Toes } from "./Zwicki04en";
import { Boy, Burst, Label, Mug2, No, Ouch, Pipe, Sc, Shade, Sparks, cover, episode, jit, kick, line, wob } from "./zwicki-boy";

/* Folge 4: eingeschlafener Fuß. Startbild nach der Vorlage, dann schnarcht der Fuß, dann wecken ihn die Impulse. */
const T = timer(words as Raw);
const WAKE = T("Nein") - 0.02;
/* Schlafmütze für den großen Zeh */
const Cap: React.FC<{ v: number }> = ({ v }) => <g transform={`translate(202 -318) rotate(${14 + wob(v, 3, 3)})`}><path d="M-84 20 Q-70 -110 20 -128 Q120 -130 136 -36 Q96 -72 84 20 Z" fill="#5B6FE0" {...K} strokeWidth={12} /><path d="M-54 -50 Q0 -66 70 -44" {...line(13, "#fff")} /><circle cx={138} cy={-22} r={26} fill="#fff" {...K} strokeWidth={10} /><rect x={-96} y={4} width={192} height={40} rx={20} fill="#fff" {...K} strokeWidth={11} /></g>;
const Ant: React.FC<{ v: number; x: number; y: number; r: number; s?: number }> = ({ v, x, y, r, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{[-16, 0, 16].map((q, i) => <path key={q} d={`M${q} 0 L${q + wob(v + i * 0.1, 40, 8)} 24 M${q} 0 L${q - wob(v + i * 0.1, 40, 8)} -24`} {...line(6)} />)}<ellipse cx={-25} rx={20} ry={15} fill="#7A2A18" {...K} strokeWidth={6} /><circle r={11} fill="#7A2A18" {...K} strokeWidth={6} /><circle cx={24} r={15} fill="#7A2A18" {...K} strokeWidth={6} /><circle cx={29} cy={-5} r={5} fill="#fff" /><path d="M34 -8 l12 -12 M36 2 l15 -3" {...line(5)} /></g>;
const press = (v: number, a: number, b: number) => ramp(v, a, b, io);
const Nerve: React.FC<{ v: number; p: number; sig?: number }> = ({ v, p, sig }) => { const d = `M-60 1290 H300 C400 1290 420 ${1290 + 82 * p} 520 ${1290 + 82 * p} S640 1290 740 1290 H1140`; return <>
  <Pipe d={d} w={130 - p * 14} c={YEL} /><path d={d} {...line(24, "#FFF3A8")} transform="translate(0 -30)" opacity={0.8} />
  {sig !== undefined && [0, 1, 2, 3].map((i) => { const t0 = sig + i * 0.22, x = mix(-120, 400 - i * 92, ramp(v, t0, t0 + 0.5)); return v > t0 && <g key={i} transform={`translate(${x + jit(v + i, 5)} ${1290 + (i ? 0 : 14)}) scale(${1 + kick(v, sig + 0.9, 6) * 0.25})`}><circle r={46} fill="#fff" {...K} /><path d="M6 -32 L-18 4 H-2 L-8 32 L18 -6 H4 Z" fill={HOT} {...K} strokeWidth={6} /></g>; })}
  {sig !== undefined && (() => { const q = ramp(v, sig + 1, sig + 1.7, (x) => x); return q > 0 && q < 1 && <g transform={`translate(${mix(640, 1000, q)} 1290) scale(0.55)`}><circle r={46} fill="#fff" {...K} /><path d="M6 -32 L-18 4 H-2 L-8 32 L18 -6 H4 Z" fill={HOT} {...K} strokeWidth={6} /></g>; })()}
  <g transform={`translate(0 ${mix(-420, 0, p) + wob(v, 12, 5)})`}><Pipe d="M1190 820 L560 1190 L-120 720" w={226} c={SKIN} o={13} /><Pipe d="M1190 820 L840 1024" w={270} c="#3C6FD1" o={13} /><path d="M520 1216 q46 26 96 -8" {...line(13, "#D99C74")} /></g>
  {sig === undefined && <Mug2 v={v} x={210} y={1270} s={0.92} mood={p > 0.4 ? "pain" : "happy"} />}</>; };
const SCENES: Sc[] = [
  { at: -9, c: ["#0BC9BA", "#2ADACB"], hero: (v) => ({ x: 818, s: 0.76, blink: true, mood: "oops", look: [0, 0.3], left: [[[784, 1316], 1]], right: [[[932, 1290 + wob(v, 4, 10)], 1]], rot: wob(v, 4, 5) }),
    draw: (v) => <><Sit v={v} q={1} mood="shock" big hands={[["grip", -35], ["grip", 165]]} />{[[130, 1030, -40], [104, 1150, -75], [240, 980, -5], [120, 1275, -105]].map(([x, y, r], i) => <Bolt key={i} x={x + jit(v + i, 5)} y={y + wob(v + i, 9, 6)} s={1.35 + 0.35 * Math.sin(v * 14 + i * 2)} r={r} c={YEL} />)}<Ouch v={v} x={505} y={815} w={275} s={1.8} /></> },
  { at: T("Fuß") - 0.1, c: ["#5B6FE0", "#6F82EA"], cam: (v) => [420, 1060, 1 + 0.13 * ramp(v, 1.2, 1.9, io) + 0.05 * kick(v, WAKE, 4)], free: true,
    hero: (v) => { const w = v > WAKE, j = ramp(v, WAKE, WAKE + 0.35, io); return { x: mix(806, 866, j), y: 1430 - hop(v, WAKE, 0.45, 210) - hop(v, WAKE + 0.5, 0.35, 90), s: 0.68, mood: w ? "oops" : "sly", look: [-0.9, -0.5], kick: w ? wob(v, 30) : 0, left: [[[722, 1120 + wob(v, 5, 8)], w ? 0 : 1]], right: [[[928, 1200], w ? 1 : 0]], rot: w ? 10 + jit(v, 3) : -6 }; },
    draw: (v) => { const w = v > WAKE, b = 1 + 0.03 * wob(v, 5, 1); return <><Shade x={410} w={215} />{w && <><Burst v={v} x={420} y={1080} r={345} c="#fff" n={18} l={74} /><Sparks v={v * 1.4} x={420} y={1080} r0={230} r1={470} n={16} s={1.9} /></>}<g transform={`translate(${410 + (w ? jit(v, 11) : 0)} ${1150 - hop(v, WAKE, 0.4, 100)}) scale(${w ? 1 : b} ${w ? 1 : 2 - b})`}><Toes v={v} numb={w ? 0 : 0.75} wig={w ? 1.3 : 0.05} mood={w ? "awake" : "sleep"} />{!w && <Cap v={v} />}</g>{!w && <><Zzz v={v} x={700} y={900} c="#fff" /><Zzz v={v + 0.5} x={190} y={850} c="#fff" /><Zzz v={v + 0.25} x={770} y={1030} c="#fff" /></>}</>; } },
  { at: T("Meistens") - 0.1, c: ["#C9BDFF", "#BAABFC"], hero: (v) => { const on = v > T("klemmst"); return { x: 800, s: 0.76, mood: "oops", look: [-0.8, -0.8], sq: 0.05 + wob(v, 14, 0.05), y: 1430 - hop(v, T("klemmst") + 0.1, 0.4, 90), left: [[[690, 1210 + jit(v, 5)], on ? 1 : 0]], right: [[[905, 1160 + jit(v, 5)], on ? 1 : 0]] }; },
    draw: (v) => <><Nerve v={v} p={press(v, T("klemmst") - 0.1, T("klemmst") + 0.2)} /><Label v={v} at={T("Nerv") - 0.05} x={250} y={1406} f={54} t="Nerv" bg={YEL} /></> },
  { at: T("Zum") - 0.1, c: ["#FFE08A", "#FFD56B"], hero: (v) => ({ x: 812, s: 0.72, mood: "sly", look: [-0.9, -0.3], left: [[[670, 1260 + wob(v, 9, 10)], v > T("überschlagenen") - 0.1 ? 1 : 0]], right: [[[930, 1180], 1]] }),
    draw: (v) => <Sit v={v} q={ramp(v, T("überschlagenen") - 0.05, T("überschlagenen") + 0.4, io)} mood="happy" /> },
  { at: T("Dann") - 0.1, c: ["#C9BDFF", "#BAABFC"], hero: (v) => ({ x: 800, s: 0.76, mood: "oops", look: [-0.9, -0.1], sq: 0.05 + wob(v, 14, 0.05), left: [[[690, 1210 + jit(v, 5)], 1]], right: [[[905, 1160 + jit(v, 5)], 1]] }),
    draw: (v) => <><Nerve v={v} p={1} sig={T("Dann")} /><Label v={v} at={T("kaum") - 0.05} x={262} y={960} t="STAU!" bg={HOT} c="#fff" rot={-6} f={70} /></> },
  { at: T("Der") - 0.1, c: ["#B9C4E8", "#A9B6E0"], hero: (v) => ({ x: 842, y: 1430, s: 0.7, mood: "sly", look: [-0.9, -0.4], left: [[[676 - Math.max(0, wob(v, 12, 44)), 1100], 1]], pinch: 0.9 }),
    draw: (v) => <><Shade x={410} w={200} /><g transform="translate(400 1150) scale(0.98)"><Toes v={v} numb={1} wig={0.08} mood="sleep" /></g><Zzz v={v} x={740} y={930} c="#fff" /></>, top: (v) => <Label v={v} at={T("wird") - 0.05} x={420} y={1395} f={66} t="TAUB" bg="#8C97B2" c="#fff" /> },
  { at: T("Stehst") - 0.1, c: ["#FF9F2E", "#FFAF45"], cam: (v) => [420, 1100, 1 + 0.12 * ramp(v, T("funkt") - 0.1, T("wild") + 0.2, io)], free: true, hero: (v) => { const f = v > T("funkt") - 0.05; return { x: 850, y: 1430 - Math.abs(wob(v, 13, f ? 80 : 10)), s: 0.68, mood: "oops", look: [-0.5, -0.9], kick: Math.sin(v * 30), rot: f ? jit(v, 6) : 0, left: [[[740, 1130], f ? 1 : 0]], right: [[[930, 1110], f ? 1 : 0]] }; },
    draw: (v) => { const a = ramp(v, T("auf") - 0.05, T("auf") + 0.05), f = v > T("funkt") - 0.05; return <><Shade x={410} w={200} />{f && <Burst v={v} x={420} y={1130} r={310} c="#fff" n={18} l={60} />}<g transform={`translate(${400 + jit(v, 10) * a} ${1150 - hop(v, T("auf") - 0.05, 0.4, 100)})`}><Toes v={v} numb={1 - a} wig={a ? 1.2 : 0.08} mood={a ? "awake" : "sleep"} /></g><Sparks v={v * 1.5} x={420} y={1130} r0={230} r1={430} n={20} s={2} k={f ? 1 : 0} /></>; } },
  { at: T("Und") - 0.1, c: ["#FFF0B8", "#FFE699"], cam: (v) => [420, 1100, 1 + 0.1 * ramp(v, T("kribbelt"), T("Ameisen"), io)], free: true, hero: (v) => ({ x: 850, y: 1430 - Math.abs(wob(v, 17, 40)), s: 0.68, mood: "oops", look: [-0.7, 0.6], kick: Math.sin(v * 34) * 1.4, rot: wob(v, 17, 8), right: [[[930, 1150], 1]] }),
    draw: (v) => <><Shade x={410} w={200} /><g transform={`translate(${400 + jit(v, 6)} 1150)`}><Toes v={v} wig={1.2} mood="awake" />{[...Array(17)].map((_, i) => { const t0 = T("kribbelt") - 0.1 + i * 0.05, q = (rnd(i) + v * (0.5 + rnd(i, 2) * 0.3)) * Math.PI * 2, R = i % 3 ? 1 : 0.62; return v > t0 && <Ant key={i} v={v} x={30 + Math.cos(q) * 200 * R} y={20 + Math.sin(q) * 250 * R} r={(q * 180) / Math.PI + 90} s={pop(v, t0, 11) * 1.25} />; })}</g></>,
    top: (v) => <Label v={v} at={T("kribbelt") - 0.05} x={400} y={1400} f={60} t="KRIBBELN" bg={YEL} /> },
  { at: T("Was") - 0.1, c: ["#A6E8C6", "#8FDEB4"], hero: (v) => { const c = v > T("kurz") - 0.1; return { x: 830, s: 0.7, look: [-0.9, c ? -0.8 : 0.3], rot: wob(v, 7, 5), kick: c ? 0 : wob(v, 12), left: [[[752, 1130], c ? 1 : 0]], right: [[[905, 1130], c ? 1 : 0]] }; },
    draw: (v) => { const go = ramp(v, T("Füße") - 0.1, T("Füße") + 0.15), a = v * 9; return <><Shade x={430} w={250} /><Boy v={v} x={450} y={1430} s={0.92} mood={go > 0.5 ? "happy" : "pain"} look={[-0.8, 0.7]} tilt={wob(v, 4, 3)} hip={[10, -72]} shoe="#2F4B9B" behind={Stool} legUp={[true, false]} legs={[[[-120, -180], [-218 + Math.cos(a) * 24 * go, -120 + Math.sin(a) * 24 * go], 18 + Math.sin(a) * 26 * go, -1], [[70, -186], [64, -22], 0, 1]]} arms={[[[-150, -280], [-100, -196]], [[120, -250], [124, -190]]]} />
      {go > 0 && <g transform={`translate(232 1312) rotate(${(v * 260) % 360})`}><path d="M118 0 A118 118 0 1 1 -20 -116" {...line(30)} opacity={go} /><path d="M118 0 A118 118 0 1 1 -20 -116" {...line(14, "#fff")} opacity={go} /><path d="M-24 -150 L26 -118 L-22 -84 Z" fill="#fff" {...K} strokeWidth={9} opacity={go} /></g>}</>; },
    top: (v) => <g transform={`translate(828 ${1005 + wob(v, 9, 7)}) scale(${pop(v, T("kurz") - 0.05, 10) * 1.35})`}><Clock k={ramp(v, T("kurz"), T("warten") + 0.5, (x) => x)} /></g> },
  { at: T("Meist", 1) - 0.1, c: ["#9FD8FF", "#86CCFC"], hero: (v) => ({ x: 838, y: 1430 - Math.abs(wob(v, 8, 50)), s: 0.7, mood: "grin", look: [-0.8, -0.5], left: [[[750, 1100 + wob(v, 14, 30)], v > T("Guten") - 0.1 ? 1 : 0]], kick: wob(v, 15) }),
    draw: (v) => { const g = v > T("Guten") - 0.15; return <><g transform={`translate(800 ${mix(1120, 860, ramp(v, T("Meist"), T("vorbei"), io))}) scale(1.1)`}><Sun v={v} /></g><Shade x={410} w={200} /><g transform={`translate(400 ${1150 - hop(v, T("Guten"), 0.45, 80) - hop(v, T("Fuß", 3), 0.4, 60)})`}><Toes v={v} wig={g ? 1 : 0.5} mood="happy" /></g></>; } },
];
void No;
export const Zwicki04de = episode({ de: true, n: "04", words: words as Raw, mouth, last: ["#FFC933", "#FFB61A"], scenes: SCENES, script: `
^*Schläft *dein *Fuß / !wirklich?
!Nein!
Meistens / !klemmst du einen / *Nerv ab.
Zum Beispiel mit / !überschlagenen / *Beinen.
Dann kommt / !kaum noch ein / *Signal durch:
Der *Fuß / wird !taub.
Stehst du *auf,
^funkt der *Nerv / !wild / durcheinander.
Und es / !kribbelt
wie *tausend / !Ameisen!
Was / !hilft?
*Füße / !kreisen,
kurz / !warten.
Meist ist der *Spuk / schnell !vorbei.
Guten *Morgen, / !Fuß!
Zwick das / !Herz!
Dein *Körper hat / noch viel mehr / !Geheimnisse.
!Folge *mir!`,
  sfx: [["exhale", -0.42, 0.7], ["tingle", -0.25, 0.7], ["zap", -0.3, 0.5], ["snore", T("Fuß") - 0.1, 1], ["zap", WAKE - 0.02, 1], ["boing", WAKE + 0.03, 0.55], ["tingle", WAKE + 0.15, 0.6], ["zap", WAKE + 0.45, 0.5], ["thud", T("klemmst") + 0.1, 0.8], ["squeak", T("klemmst") + 0.15, 0.55], ["boing", T("Nerv"), 0.3], ["up", T("überschlagenen") - 0.1, 0.4], ["bump", T("überschlagenen") + 0.35, 0.35], ["hammer", T("kaum"), 0.35], ["thud", T("noch"), 0.55], ["snore", T("Der") - 0.05, 0.6], ["squeak", T("taub"), 0.35], ["boing", T("auf"), 0.6], ["zap", T("funkt"), 0.9], ["tingle", T("funkt") + 0.05, 0.5], ["zap", T("wild"), 0.7], ["zap", T("durcheinander") + 0.25, 0.6], ["tingle", T("kribbelt") - 0.05, 0.9], ["steps", T("tausend") - 0.1, 0.4], ["tingle", T("Ameisen"), 0.7], ["squeak", T("Füße"), 0.45], ["up", T("kreisen"), 0.4], ["hammer", T("warten"), 0.3], ["sparkle", T("vorbei"), 0.45], ["boing", T("Guten"), 0.5], ["sparkle", T("Fuß", 3), 0.4]],
  hits: [[WAKE, 0.45, 24], [T("klemmst") + 0.1, 0.4, 20], [T("funkt"), 1.4, 12], [T("kribbelt"), 0.5, 8]], pops: [T("Nerv"), T("kaum"), T("wird"), T("kribbelt"), T("kurz")] });
export const Cover04de = cover(["Fuß ein-", "geschlafen?"], SCENES[0]);
