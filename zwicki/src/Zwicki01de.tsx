import React from "react";
import mouth from "./zwicki-01-de2-mouth.json";
import words from "./zwicki-01-de2-words.json";
import { At, Pt, SKIN, io, pop, ramp } from "./wolli-kit";
import { HOT, NAVY } from "./zwicki-kit";
import { K, Raw, Txt, YEL, timer } from "./zwicki-parts";
import { Leaf } from "./zwicki-props";
import { hop } from "./Zwicki11scene";
import { End, Joint } from "./Zwicki01en";
import { Boy, Burst, Label, Magnifier, Mood, Mug2, No, Sc, Shade, cover, episode, jit, kick, line, wob } from "./zwicki-boy";

/* Folge 1: Gelenke knacken. Der alte Arzt knackt von Anfang an nur mit einer Hand, die Auflösung kommt erst am Ende. */
const T = timer(words as Raw);
/* CB: der Junge knackt (Startbild nach der Vorlage), CR: danach der alte Arzt */
const CB = [-0.3, 0.35, 0.9], CR = [1.5, 1.85, 2.2], crack = (v: number, t: number[], f = 5) => t.reduce((a, q) => Math.max(a, kick(v, q, f)), 0);
/* große Hand von vorn, Handgelenk bei 0/0, Finger nach oben; curl je Finger 0 gestreckt .. 1 eingeknickt; snap = Funken am Fingergelenk */
const F: [number, number, number][] = [[-78, 118, -13], [-28, 146, -4], [26, 140, 4], [76, 108, 14]];
export const Paw: React.FC<{ v: number; curl?: number[]; snap?: number[]; face?: React.ComponentProps<typeof Mug2>["mood"]; flip?: boolean }> = ({ v, curl = [0, 0, 0, 0], snap = [0, 0, 0, 0], face, flip }) => {
  const fin = F.map(([x, l, r], i) => { const c = curl[i], a = (r * Math.PI) / 180, b = a + c * 2.1 * (i < 2 ? -1 : 1), m: Pt = [x + Math.sin(a) * l * 0.56, -176 - Math.cos(a) * l * 0.56], e: Pt = [m[0] + Math.sin(b) * l * 0.62, m[1] - Math.cos(b) * l * 0.62]; return { x, m, e, d: `M${x} -150 L${m} L${e}` }; });
  return <g transform={flip ? "scale(-1 1)" : undefined}><path d="M0 60 V-40" {...line(150)} /><path d="M0 70 V-40" {...line(122, "#fff")} /><path d="M66 -70 Q150 -96 160 -176" {...line(78)} />{fin.map((f) => <path key={f.x} d={f.d} {...line(74)} />)}<path d="M-112 -160 Q-112 -10 0 -6 Q112 -10 112 -160 Q108 -204 0 -204 Q-108 -204 -112 -160 Z" fill={SKIN} {...K} strokeWidth={26} /><path d="M60 -72 Q150 -96 160 -176" {...line(52, SKIN)} />{fin.map((f) => <path key={f.x} d={f.d} {...line(48, SKIN)} />)}<path d="M-104 -160 Q-104 -16 0 -14 Q104 -16 104 -160 Q100 -190 0 -190 Q-100 -190 -104 -160 Z" fill={SKIN} />
    {fin.map((f, i) => <path key={f.x} d={`M${f.m[0] - 13} ${f.m[1] + 4} h26`} {...line(7, snap[i] > 0.15 ? HOT : "#D99C74")} />)}{face && <g transform={flip ? "scale(-1 1)" : undefined}><Mug2 v={v} x={0} y={-112} s={0.82} mood={face} /></g>}
    {fin.map((f, i) => snap[i] > 0.08 && <g key={f.x}><circle cx={f.m[0]} cy={f.m[1]} r={44 * snap[i]} fill={YEL} opacity={0.75} /><Burst v={v} x={f.m[0]} y={f.m[1]} r={44 + (1 - snap[i]) * 40} n={10} l={16 + 44 * snap[i]} w={15} c={YEL} /></g>)}</g>;
};
/* der alte Arzt: linke Hand im Bild knackt Finger für Finger, die andere winkt nur */
const Doc: React.FC<{ v: number; t: number[]; mood?: Mood; k?: number }> = ({ v, t, mood = "grin", k = 1.02 }) => { const c = crack(v, t), sn = [0, 1, 2, 3].map((i) => t.reduce((a, q, j) => (j % 4 === i ? Math.max(a, kick(v, q, 3.2)) : a), 0)), cu = [0, 1, 2, 3].map((i) => t.reduce((a, q, j) => (j % 4 === i ? Math.max(a, ramp(v, q - 0.07, q + 0.03) * (1 - ramp(v, q + 0.75, q + 1))) : a), 0)); return <><Shade x={480} w={215} />
  <Boy v={v} x={480 + jit(v, 5) * c} y={1430} s={0.96} mood={mood} look={[-0.9, 0.2]} tilt={wob(v, 5, 3) - 3} hair="#D5DBE6" beard coat arms={[[[-170, -130], [-232, -200]], [[150, -120], [212, -150]]]} front={[false, false]} />
  <g transform={`translate(${262 + jit(v, 4) * c} ${1250 + c * 10}) rotate(${-7 + wob(v, 5, 3)}) scale(${k})`}><Paw v={v} curl={cu} snap={sn} /></g><g transform={`translate(684 1300) rotate(${8 + wob(v, 4, 5)}) scale(0.72)`}><Paw v={v} flip face="sleep" /></g></>; };
const D4 = [T("nur"), T("eine", 2), T("Hand"), T("geknackt", 2)], D6 = [T("ganz"), T("schön"), T("hartnäckig"), T("hartnäckig") + 0.35], CL = [T("davon"), T("Arthrose"), T("bekommen")];
const ears = (v: number, x: number, c: number) => ({ x, mood: "oops" as const, look: [-0.9, -0.3] as Pt, left: [[[x - 104, 1262], 1]] as [Pt, number][], right: [[[x + 104, 1262], 1]] as [Pt, number][], sq: c * 0.16, kick: c * wob(v, 30) });
const SCENES: Sc[] = [
  { at: -9, c: ["#7B22D1", "#9238E6"], hero: (v) => ({ ...ears(v, 838, crack(v, CB)), y: 1430 - 46 * crack(v, CB, 9), s: 0.76 }),
    draw: (v) => { const c = crack(v, CB), cy = 1216; return <><Shade x={410} w={225} /><Boy v={v} x={410 + jit(v, 7) * c} y={1430} s={1.04} mood="shock" look={[0, 0.9]} tilt={wob(v, 4, 2)} hands={[["fist", 0], ["grip", 180]]} arms={[[[-176, -196], [-30 - c * 16, -204]], [[176, -196], [30 + c * 16, -208]]]} />
      <Burst v={v} x={410} y={cy} r={88 + c * 26} n={12} l={22 + 44 * c} w={15} c={YEL} />{[-1, 1].map((q) => [-26, 4].map((a) => [0, 1].map((j) => <path key={`${q}${a}${j}`} transform={`translate(${410 + q * 232} 1120) rotate(${q > 0 ? a : 180 - a})`} d={`M${8 + c * 22} 0 h${44 + c * 24}`} {...(j ? line(12, YEL) : line(26))} />)))}</>; } },
  { at: T("Finger") - 0.12, c: ["#2B62D9", "#3F78EA"], hero: (v) => ({ ...ears(v, 862, crack(v, CR)), y: 1430 - 46 * crack(v, CR, 9), s: 0.72 }), draw: (v) => <Doc v={v} t={CR} /> },
  { at: T("Hat") - 0.1, c: ["#5B2BD9", "#6E40E6"], cam: (v) => [405, 1010, 1 + 0.16 * ramp(v, T("Hat"), T("Arthrose"), io)], free: true, hero: (v) => ({ ...ears(v, 836, crack(v, CL)), s: 0.66 }),
    draw: (v) => { const s = crack(v, CL, 3.4), c = CL.reduce((a, q) => Math.max(a, ramp(v, q - 0.1, q) * (1 - ramp(v, q + 0.16, q + 0.3))), 0); return <g transform={`translate(${430 + jit(v, 7) * s} 1620) rotate(-5) scale(2.02)`}><Paw v={v} curl={[0.05, c, 0.05, 0.05]} snap={[0, s, 0, 0]} /></g>; } },
  { at: T("Erst") - 0.1, c: ["#9FD8FF", "#86CCFC"], free: true, cam: (v) => [380, 815, 1 + 1.5 * ramp(v, T("In") - 0.5, T("In") + 0.1, (x) => x * x)], hero: (v) => ({ x: 838, s: 0.7, mood: "sly", look: [-0.9, -0.5], left: [[[612, 1235], 1]], right: [[[925, 1180 + wob(v, 9, 14)], 1]], rot: wob(v, 5, 4) }),
    draw: (v) => <><g transform="translate(360 1640) rotate(-4) scale(1.95)"><Paw v={v} curl={[0, 0.06 + wob(v, 7, 0.06), 0, 0]} /></g><g transform={`translate(${360 + wob(v, 5, 12)} ${1040 + wob(v, 4, 8)}) rotate(-42)`}><Magnifier id="m01" r={222} h={120}><g transform="rotate(42) scale(0.86)"><path d="M-400 -150 H400 V150 H-400 Z" fill={SKIN} /><g transform="scale(0.72) translate(-430 -1120)"><Joint v={v} g={0} b={0} snap={0} /></g></g></Magnifier></g></> },
  { at: T("In") - 0.1, c: ["#FFD1DC", "#FFBFCE"], cam: (v) => [430, 1120, 1 + 0.14 * ramp(v, T("Ziehst"), T("Gasblase"), io) + 0.06 * crack(v, [T("knack")], 3)], free: true,
    hero: (v) => { const p = ramp(v, T("Ziehst") - 0.1, T("Finger", 2) + 0.1), s = v > T("Gasblase"); return { x: 850, y: 1430 - hop(v, T("Gasblase"), 0.5, 170) - hop(v, T("knack"), 0.45, 120), s: 0.62, mood: s ? "oops" : "grin", look: [-0.9, -0.6], left: [[[715, 1160], s ? 0 : p]], right: [[[750, 1110], s ? 0 : p]], rot: s ? 0 : p * 14 }; },
    draw: (v) => { const t = T("Gasblase"), g = ramp(v, T("Ziehst") - 0.05, t - 0.1, io) * 0.45 + ramp(v, t - 0.06, t + 0.04) * 0.55, snap = Math.max(kick(v, t, 3.2), kick(v, T("knack"), 3)); return <><Joint v={v} g={g} b={pop(v, t - 0.04, 9)} snap={snap} /><Label v={v} at={T("Flüssigkeit") - 0.05} to={T("Ziehst") + 0.5} x={430} y={1390} t="Flüssigkeit" bg="#2F7DE1" c="#fff" /><Label v={v} at={t - 0.05} x={430} y={1380} t="Gasblase" /></>; } },
  { at: T("Da", 2) - 0.1, c: ["#A6E8C6", "#8FDEB4"], hero: (v) => { const no = v > T("kein") - 0.1; return { x: 836, s: 0.7, mood: no ? "sly" : "oops", look: [-0.9, -0.5], right: [[[930, 1180 + wob(v, 16, 28)], no ? 1 : 0]] }; },
    draw: (v) => { const no = v > T("kein") - 0.05, r = no ? 0 : wob(v, 15, 44); return <><g transform={`translate(${400 + r} 960) rotate(8)`}><End face={<Mug2 v={v} x={-30} y={-10} s={0.76} mood={no ? "happy" : "pain"} />} /></g><g transform={`translate(${410 - r} 1215) rotate(-6) scale(-1 1)`}><End /></g>{!no && <Burst v={v} x={410} y={1085} r={70} n={12} l={50} c="#FFE34D" />}<No v={v} at={T("kein") - 0.05} x={410} y={1090} r={250} /></>; } },
  { at: T("Und", 2) - 0.1, c: ["#7B22D1", "#9238E6"], hero: (v) => ({ ...(v > T("nur") - 0.1 ? ears(v, 862, crack(v, D4)) : { x: 858, mood: "sly" as const, look: [-0.9, -0.5] as Pt }), s: 0.7 }),
    draw: (v) => { const k = ramp(v, T("Der", 2) - 0.1, T("geknackt", 2) + 0.2, io); return <><Doc v={v} t={D4} />{k > 0 && <At x={830} y={880} s={1.15 * pop(v, T("Der", 2) - 0.1, 10)} rot={4 + jit(v, k < 1 ? 3 : 0)}><Leaf n={String(Math.round(k * 50))} top="JAHRE" f={120} /></At>}</>; } },
  { at: T("Ergebnis") - 0.1, c: ["#FFE08A", "#FFD56B"], hero: (v) => ({ x: 870, y: 1430 - Math.abs(wob(v, 8, 50)), s: 0.6, mood: "grin", look: [-0.9, -0.5], kick: wob(v, 16) }),
    draw: (v) => <>{[272, 578].map((x, i) => <g key={x}><g transform={`translate(${x} 1400) rotate(${wob(v, 8, 4) * (i ? -1 : 1)}) scale(1.06)`}><Paw v={v} flip={!i} face="happy" curl={[0, 0, 0, 0].map((_, j) => 0.06 + wob(v + j, 12, 0.06))} /></g><g transform={`translate(${x} 930) scale(${pop(v, T(i ? "Hand" : "keiner", i ? 2 : 1) - 0.05, 9) * 1.1})`}><circle r={66} fill="#2FB87A" {...K} strokeWidth={12} /><path d="M-28 2 L-6 24 L32 -22" {...line(18, "#fff")} /></g></g>)}</> },
  { at: T("Das") - 0.1, c: ["#9FD8FF", "#86CCFC"], hero: (v) => { const e = v > T("ganz") - 0.1; return { ...(e ? ears(v, 862, crack(v, D6)) : { x: 858, mood: "sly" as const, look: [-0.9, -0.5] as Pt, left: [[[761, 1120], 1]] as [Pt, number][], right: [[[931, 1120], 1]] as [Pt, number][] }), s: 0.7 }; },
    draw: (v) => <Doc v={v} t={D6} mood={v > T("Aber") ? "happy" : "grin"} />, top: (v) => <g transform={`translate(812 1000) rotate(${5 + wob(v, 5, 3)}) scale(${pop(v, T("nur", 2) - 0.1, 10) * (1 - ramp(v, T("ganz") - 0.3, T("ganz") - 0.15))})`}><path d="M0 60 V200" {...line(34)} /><path d="M0 60 V200" {...line(15, "#C98B4E")} /><rect x={-165} y={-92} width={330} height={176} rx={26} fill="#fff" {...K} strokeWidth={12} /><Txt y={-12} s={40} c={HOT}>Kein Beweis</Txt><Txt y={48} s={38} c={NAVY}>für alle!</Txt></g> },
];
export const Zwicki01de = episode({ de: true, n: "01", words: words as Raw, mouth, last: ["#FFC933", "#FFB61A"], scenes: SCENES, script: `
~*50=1 *Jahre *lang / !Finger !geknackt!
~Hat er davon / !Arthrose / bekommen?
Erst mal: / Was *knackt / da überhaupt?
In deinem *Gelenk / ist !Flüssigkeit.
*Ziehst du / am !Finger,
entsteht *blitzschnell / eine !Gasblase.
Und / !knack!
Da reibt also / !kein !Knochen / auf *Knochen.
~Und der / !Arzt?
~Der hat nur / !eine !Hand / geknackt.
Ergebnis: / In !keiner !Hand / *Arthrose!
Das war zwar / nur *ein *einziger / !Mensch.
Aber ganz schön / !hartnäckig!
Zwick das / !Herz!
Dein *Körper hat / noch viel mehr / !Geheimnisse.
!Folge *mir!`,
  sfx: [...[...CB, ...CR, ...CL, ...D4, ...D6].map((t): [string, number, number] => ["knuckle", t - 0.02, 1]), ["squeak", 0, 0.35], ["boing", T("Finger") - 0.1, 0.3], ["down", T("bekommen") + 0.3, 0.3], ["up", T("Was"), 0.4], ["sponge", T("Flüssigkeit"), 0.55], ["up", T("Ziehst"), 0.5], ["squeak", T("Finger", 2), 0.4], ["knuckle", T("Gasblase") - 0.05, 1], ["boing", T("Gasblase"), 0.5], ["knuckle", T("knack"), 1], ["thud", T("knack"), 0.5], ["squeak", T("reibt"), 0.45], ["wrong", T("kein") - 0.04, 0.55], ["boing", T("Arzt"), 0.35], ["sparkle", T("keiner"), 0.45], ["sparkle", T("Hand", 2), 0.35], ["boing", T("Arthrose", 2), 0.5], ["down", T("einziger"), 0.3]],
  hits: [[-0.3, 0.3, 14], [T("Arthrose"), 0.35, 16], [T("Gasblase"), 0.4, 24], [T("knack"), 0.35, 20], [T("kein") - 0.05, 0.3, 14], [T("hartnäckig"), 0.3, 12]], pops: [T("Flüssigkeit"), T("Gasblase"), T("keiner"), T("Hand", 2), T("nur", 2)] });
export const Cover01de = cover(["Finger", "geknackt!"], SCENES[0], ["#fff", YEL]);
