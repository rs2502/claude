import React from "react";
import mouth from "./zwicki-08-de2-mouth.json";
import words from "./zwicki-08-de2-words.json";
import { At, io, pop, ramp, rnd } from "./wolli-kit";
import { HOT } from "./zwicki-kit";
import { Burger, Glass, K, Puffs, Raw, Say, YEL, timer } from "./zwicki-parts";
import { Leaf } from "./zwicki-props";
import { blend } from "./zwicki-stuff";
import { hop, mix } from "./Zwicki11scene";
import { Chest, Throat } from "./Zwicki08en";
import { Boy, Burst, Label, No, Ouch, Sc, Shade, cover, episode, jit, kick, line, wob } from "./zwicki-boy";

/* Folge 8: Schluckauf. Mit jedem Hicks wird er älter, von 1 bis 68 Jahre. */
const T = timer(words as Raw);
const OLD = [-0.62, 0.3, 0.9, 1.5, 2.05], HICS = [...OLD, T("tatsächlich") + 0.1, T("passiert"), T("entsteht"), T("Schluckauf", 2), T("überhaupt"), T("zuckt"), T("große"), T("Lunge"), T("Hicks"), T("Sprudel") + 0.1, T("kein") - 0.05];
const near = (v: number, d = 0.45) => HICS.reduce((a, t) => Math.max(a, hop(v, t, d, 1)), 0);
const age = (v: number) => OLD.reduce((a, t) => a + ramp(v, t, t + 0.14), 0) / 5, YEARS = [1, 12, 27, 45, 68];
const Hopper: React.FC<{ v: number; x: number; s: number; a?: number; amp?: number }> = ({ v, x, s, a = 0, amp = 90 }) => { const h = near(v), A = amp * s; return <><Shade x={x} w={(200 - 60 * h) * s} /><Boy v={v} x={x} y={1430 - A * h} s={s} hands={[["open", 180], ["open", 0]]} mood="puff" puff={h} look={[0.4, -0.5]} hair={a > 0 ? blend("#E88A25", "#D5DBE6", a) : undefined} beard={a > 0.5} sq={(1 - h) * 0.03 - h * 0.03} arms={[[[-150, -286 + 40 * a], [-226, -250 - 50 * h]], [[150, -286 + 40 * a], [226, -250 - 50 * h]]]} legs={[[[-58 - 12 * h, -84], [-76 - 20 * h, -24], 16 * h, -1], [[58 + 12 * h, -84], [76 + 20 * h, -24], -16 * h, 1]]} /><Puffs v={v} x={x + 180 * s} y={1430 - 355 * s - A * h} dx={90} />
  {[-1, 1].map((q) => [0, 1, 2].map((i) => [0, 1].map((j) => <path key={`${q}${i}${j}`} transform={`translate(${x + q * 128 * s} ${1430 - 245 * s - A * h + i * 38 * s}) rotate(${q * (12 * (i - 1))})`} d={`M0 0 h${q * 44}`} {...(j ? line(10, YEL) : line(22))} />)))}</>; };
const SCENES: Sc[] = [
  { at: -9, c: ["#CDB2FF", "#DCC8FF"], hero: (v) => { const a = age(v), h = near(v); return { x: 818, y: 1430 - 70 * h, s: 0.72 + 0.03 * a, mood: "oops", look: [-0.8, -0.6], left: [[[mix(708, 752, a), mix(1195, 1275, a) - 70 * h], 1]], right: [[[mix(930, 888, a), mix(1195, 1275, a) - 70 * h], 1]], kick: h * 1.4, sq: -0.12 * a * h }; },
    draw: (v) => { const n = OLD.filter((t) => v >= t).length, k = OLD[Math.max(0, n - 1)]; return <><Hopper v={v} x={400} s={0.97} amp={88} a={Math.max(0.001, age(v))} />{near(v) > 0.15 && [-46, 0, 46].map((q) => <path key={q} d={`M${400 + q} ${1400 - 20 * near(v)} l${q * 0.25} ${-46 * near(v)}`} {...line(13)} />)}<At x={805} y={895} s={1.16 * (1 + 0.22 * kick(v, k, 7))} rot={4 + jit(v, 3) * kick(v, k, 4)}><Leaf n={String(YEARS[Math.max(0, n - 1)])} top={n > 1 ? "JAHRE" : "JAHR"} f={120} /></At>{[...Array(6)].map((_, i) => { const q = (v - k) * 2.2, d = i % 2 ? 1 : -1; return q > 0 && q < 1 && <rect key={i} transform={`translate(${805 + d * (135 + (60 + rnd(i) * 130) * q)} ${900 + i * 22 + 330 * q * q - 190 * q}) rotate(${q * 300 + i * 40})`} x={-30} y={-36} width={60} height={72} rx={8} fill="#fff" {...K} strokeWidth={7} opacity={1 - q ** 3} />; })}</>; } },
  { at: T("Das") - 0.1, c: ["#FFE08A", "#FFD56B"], cam: (v) => [380, 1150, 1 + 0.08 * ramp(v, T("Das"), T("passiert"), io)], free: true, hero: (v) => ({ x: 838, y: 1430 - 120 * near(v), s: 0.74, mood: "oops", look: [-0.9, -0.5], left: [[[770, 1290 - 120 * near(v)], 1]], right: [[[905, 1290 - 120 * near(v)], 1]], kick: near(v) }),
    draw: (v) => <><Hopper v={v} x={380} s={0.98} a={1} /><Label v={v} at={T("tatsächlich") - 0.1} x={775} y={930} f={54} t="1922–1990" /></> },
  { at: T("Aber") - 0.1, c: ["#9FD8FF", "#86CCFC"], hero: (v) => ({ x: 812, y: 1430 - 90 * near(v), s: 0.72, mood: "sly", look: [-0.8, -0.6], left: [[[706, 1200 - 90 * near(v)], 1]], right: [[[918, 1180 - 90 * near(v)], 1]], kick: near(v) * 1.4 }),
    draw: (v) => <><Hopper v={v} x={410} s={1} /><Ouch v={v} x={415} y={845} w={255} s={1.6} /></> },
  { at: T("Dein") - 0.1, c: ["#A6E8C6", "#8FDEB4"], cam: (v) => [430, 860, 1 + 0.08 * ramp(v, T("Zwerchfell"), T("zuckt"), io) - 0.07 * ramp(v, T("Das", 2) - 0.1, T("große"), io)], free: true, hero: (v) => ({ x: 845, y: 1430 - 110 * near(v, 0.4), s: 0.68, mood: near(v, 0.4) > 0 ? "oops" : "grin", look: [-0.9, -0.3], left: [[[735, 1240 - 110 * near(v, 0.4)], 1]], kick: near(v) * 1.5 }),
    draw: (v) => { const h = near(v, 0.4); return <><g transform={`translate(${h * jit(v, 12)} 0)`}><Chest v={v} p={h * 1.15} mad={h > 0.05} /></g>{h > 0.1 && [-1, 1].map((q) => <path key={q} d={`M${430 + q * 350} 1250 l${q * 30} -34 l${q * 4} 44 l${q * 34} -30`} {...line(15, HOT)} />)}<Label v={v} at={T("Zwerchfell") - 0.05} x={268} y={1430} f={44} t="Zwerchfell" bg={HOT} c="#fff" /><Label v={v} at={T("unter") - 0.05} x={430} y={960} t="Lunge" /></>; } },
  { at: T("Du") - 0.1, c: ["#BFE8FF", "#A9DEFC"], cam: (v) => [430, 1090, 1 + 0.14 * ramp(v, T("Stimmbänder") - 0.1, T("knallen"), io) + 0.06 * kick(v, T("zu"), 4)], free: true, hero: (v) => { const c = v > T("zu") - 0.05; return { x: 850, s: 0.68, mood: c ? "oops" : "grin", look: [-0.9, -0.6], y: 1430 - hop(v, T("zu"), 0.4, 170) - hop(v, T("Hicks"), 0.45, 150), left: [[[755, 1130], c ? 0 : 1]], rot: c ? 0 : wob(v, 8, 6) }; },
    draw: (v) => { const z = T("zu"), c = ramp(v, z - 0.06, z + 0.03), h = hop(v, T("Hicks"), 0.45, 1); return <><g transform={`translate(${kick(v, z + 0.02, 6) * jit(v, 16)} 0)`}><Throat v={v} c={c - h * 0.35} flow={ramp(v, T("saugst") - 0.15, T("saugst")) * (1 - c)} /></g>{v > z && v < z + 0.6 && <Burst v={v} x={430} y={1090} r={190} n={16} c={YEL} />}<Label v={v} at={T("Stimmbänder") - 0.05} x={430} y={1275} f={54} t="Stimmbänder" />{v > T("Hicks") - 0.05 && <Say x={430} y={900} s={pop(v, T("Hicks") - 0.05, 8) * 1.6} t="HICKS!" />}</>; } },
  { at: T("Auslöser") - 0.1, c: ["#FFE08A", "#FFD56B"], hero: (v) => ({ x: 842, y: 1430 - 120 * near(v, 0.4), s: 0.64, mood: near(v) > 0 ? "oops" : "grin", look: [-0.9, -0.6], rot: wob(v, 9, 5), right: [[[930, 1200], 1]] }),
    draw: (v) => { const e = T("hastiges"), n = v < e - 0.1 ? 0 : Math.min(3, 1 + Math.floor((v - e + 0.1) / 0.3)), g = pop(v, T("Sprudel") - 0.25, 11); return <><Shade x={295} w={200} /><Shade x={600} w={130 * Math.min(1, g)} /><g transform={`translate(295 ${1225 + 60 * kick(v, e - 0.1 + (n - 1) * 0.3, 14) * (n ? 1 : 0)}) rotate(${wob(v, 12, 3)})`}><mask id="bite08d"><rect x={-300} y={-300} width={600} height={600} fill="#fff" />{[[175, -70, 92], [140, 70, 100], [40, -130, 96]].slice(0, n).map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#000" />)}</mask><g mask="url(#bite08d)"><g transform="scale(1.75)"><Burger /></g></g>{n > 0 && [...Array(8)].map((_, i) => { const t = (v - e) % 0.5; return <circle key={i} cx={120 + rnd(i) * 200 * t * 3} cy={-60 + (rnd(i, 2) - 0.5) * 160 + 500 * t * t} r={9} fill="#E9A04B" {...K} strokeWidth={5} opacity={v < T("oder") ? 1 : 0} />; })}</g><g transform={`translate(600 1430) scale(${g * 1.4}) rotate(${near(v) * 5})`}><Glass v={v} level={0.85} c="#8A4B2A" fizz /></g><g opacity={g}>{[...Array(9)].map((_, i) => { const q = (v * 1.1 + rnd(i)) % 1; return <circle key={i} cx={510 + rnd(i, 2) * 180} cy={1010 - q * 150} r={10 + rnd(i, 3) * 14} fill="#fff" {...K} strokeWidth={6} opacity={1 - q ** 3} />; })}</g></>; } },
  { at: T("Luft", 2) - 0.1, c: ["#FFD1DC", "#FFBFCE"], hero: (v) => { const t = T("kein") - 0.05, n = v > T("Sicher") - 0.1; return { x: 830, y: 1430 - 110 * hop(v, t, 0.5, 1), s: 0.7, mood: n ? "sly" : "grin", look: [-0.9, -0.5], right: [[[930, 1180 + wob(v, 14, 24)], n ? 1 : 0]] }; },
    draw: (v) => { const t = T("kein") - 0.05, r = ramp(v, T("Luft", 2), T("bewiesen"), (x) => x), h = hop(v, t, 0.5, 1), b = v > t; return <><Shade x={400} w={210 - 60 * h} /><Boy v={v} x={400 + jit(v, 6) * r * (b ? 0 : 1)} y={1430 - 130 * h} s={1.06} mood="puff" puff={b ? h * 0.6 : 0.4 + r * 1.2} flush={b ? 0.15 : r * 0.75} look={[0.5, -0.2]} arms={[[[-150, -240], h ? [-210, -330] : b ? [-130, -150] : [-30, -374]], [[150, -240], [h ? 210 : 130, h ? -330 : -150]]]} />{b && <Say x={600} y={890} s={pop(v, t + 0.03, 8) * 1.3} t="HICKS!" />}</>; } },
];
void No;
export const Zwicki08de = episode({ de: true, n: "08", words: words as Raw, mouth, last: ["#FFC933", "#FFB61A"], scenes: SCENES, script: `
!68=1 !Jahre / *Schluckauf?!
Das ist / !tatsächlich / *passiert!
Aber *wie *entsteht / !Schluckauf / überhaupt?
Dein / !Zwerchfell / *zuckt.
Das ist der große / !Atemmuskel / unter der *Lunge.
Du !saugst / *Luft *ein,
und die *Stimmbänder / !knallen !zu.
!Hicks!
Auslöser sind oft / *hastiges !Essen
oder / !Sprudel.
Luft / !anhalten?
Darauf / *schwören !viele.
*Sicher *bewiesen / ist aber !kein !Trick.
Zwick das / !Herz!
Dein *Körper hat / noch viel mehr / !Geheimnisse.
!Folge *mir!`,
  sfx: [["hic", -0.45, 1], ["boing", -0.4, 0.35], ["hic2", 0.28, 0.9], ["hammer", 0.32, 0.3], ["hic", 0.88, 0.8], ["hammer", 0.92, 0.3], ["hic2", 1.48, 0.8], ["hic", 2.03, 0.9], ["thud", 2.4, 0.3], ["hic2", T("tatsächlich") + 0.08, 0.6], ["sparkle", T("Das"), 0.3], ["hic", T("passiert"), 0.6], ["hic2", T("entsteht"), 0.6], ["hic", T("Schluckauf", 2), 0.6], ["hic2", T("überhaupt"), 0.5], ["squeak", T("zuckt") - 0.1, 0.6], ["boing", T("zuckt"), 0.7], ["boing", T("große"), 0.35], ["boing", T("Lunge"), 0.35], ["exhale", T("saugst") - 0.1, 0.6], ["thud", T("zu") - 0.03, 1], ["bump", T("zu"), 0.9], ["hic", T("Hicks") - 0.03, 1], ["squeak", T("hastiges"), 0.35], ["sponge", T("Essen"), 0.5], ["tingle", T("Sprudel") - 0.15, 0.4], ["hic2", T("Sprudel") + 0.08, 0.8], ["exhale", T("Luft", 2), 0.35], ["up", T("anhalten"), 0.35], ["squeak", T("schwören"), 0.3], ["hic", T("kein") - 0.06, 1], ["boing", T("kein"), 0.45]],
  hits: [[-0.3, 0.3, 12], [2.05, 0.3, 14], [T("zuckt"), 0.4, 20], [T("zu"), 0.4, 28], [T("Hicks"), 0.35, 18], [T("kein") - 0.05, 0.35, 16]], pops: [T("tatsächlich"), T("Zwerchfell"), T("unter"), T("Stimmbänder"), T("Sprudel")] });
export const Cover08de = cover(["68 Jahre", "Schluckauf?!"], { ...SCENES[0], draw: () => SCENES[0].draw(2.2, 0), hero: () => SCENES[0].hero(2.2) });
