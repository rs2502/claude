import React from "react";
import mouth from "./zwicki-08-en-mouth.json";
import words from "./zwicki-08-en-words.json";
import { At, LINE, io, pop, ramp, rnd } from "./wolli-kit";
import { HOT } from "./zwicki-kit";
import { Burger, Glass, K, Puffs, Raw, Say, YEL, timer } from "./zwicki-parts";
import { Leaf } from "./zwicki-props";
import { Arrow } from "./zwicki-stuff";
import { hop, mix } from "./Zwicki11scene";
import { Boy, Burst, Label, Mug2, Ouch, Pipe, Sc, Shade, cover, episode, jit, kick, line, wob } from "./zwicki-boy";

/* Episode 8 in English: why do you get hiccups? */
const T = timer(words as Raw);
const HICS = [-0.28, 0.55, 1.35, T("twitches"), T("big"), T("under"), T("Hic"), T("set"), T("hiccuped"), T("years"), T("proven") + 0.05];
const near = (v: number, d = 0.5) => HICS.reduce((a, t) => Math.max(a, hop(v, t, d, 1)), 0);
/* lungs with the breathing muscle below, p = 0 relaxed (dome) .. 1 pulled down flat */
export const Chest: React.FC<{ v: number; p: number; mad: boolean }> = ({ v, p, mad }) => { const y = 1230 + p * 76, g = 1 + p * 0.07; return <>
  {[-1, 1].map((q) => <g key={q} transform={`translate(${430 + q * 24} 1160) scale(${q * g} ${g})`}><path d="M12 -300 C70 -390 250 -260 262 -40 C268 60 150 70 30 40 C2 30 8 -200 12 -300 Z" fill="#FF9DB8" {...K} strokeWidth={13} /><path d="M60 -250 Q70 -140 130 -90 M70 -170 Q120 -170 160 -200" {...line(11, "#E0708F")} /></g>)}<Pipe d="M430 740 V910" w={46} c="#F7C6D3" />
  <path d={`M100 1385 C150 ${y - 60} 320 ${y - 70} 430 ${y - 70} C540 ${y - 70} 710 ${y - 60} 760 1385 C700 ${y + 120} 560 ${y + 80} 430 ${y + 80} C300 ${y + 80} 160 ${y + 120} 100 1385 Z`} fill="#E8505B" {...K} strokeWidth={14} /><Mug2 v={v} x={430} y={y - 10} s={0.95} mood={mad ? "pain" : "happy"} /></>; };
/* the throat with the vocal cords, c = 0 open .. 1 shut */
export const Throat: React.FC<{ v: number; c: number; flow: number }> = ({ v, c, flow }) => <>
  <path d="M170 735 H690 V1960 H170 Z" fill="#FFC4D3" /><path d="M250 735 H610 V1960 H250 Z" fill="#8A1F38" />{[250, 610].map((x) => <path key={x} d={`M${x} 735 V1960`} {...line(14)} />)}{[170, 690].map((x) => <path key={x} d={`M${x} 735 V1960`} {...line(14)} />)}
  <ellipse cx={430} cy={735} rx={260} ry={42} fill="#FFC4D3" {...K} strokeWidth={14} /><ellipse cx={430} cy={735} rx={180} ry={22} fill="#8A1F38" {...K} strokeWidth={11} />
  {flow > 0 && [...Array(7)].map((_, i) => { const q = (v * 1.5 + i / 7) % 1; return <Arrow key={i} x={330 + (i % 3) * 100} y={mix(800, c > 0.5 ? 960 : 1400, q)} r={90} s={0.72} c="#9FDCFF" o={flow * Math.sin(q * Math.PI)} />; })}
  {[-1, 1].map((q) => <g key={q} transform={`translate(${430 + q * 180} 1090) rotate(${q * mix(62, 0, c)})`}><path d={`M0 -52 L${-q * 178} -30 Q${-q * 196} 0 ${-q * 178} 30 L0 52 Z`} fill="#FFE3EA" {...K} strokeWidth={13} /></g>)}</>;
const SCENES: Sc[] = [
  { at: -9, c: ["#CDB2FF", "#DCC8FF"], hero: (v) => ({ x: 808, y: 1430 - 90 * near(v), s: 0.72, mood: "oops", look: [-0.7, -0.7], left: [[[706, 1200 - 90 * near(v)], 1]], right: [[[918, 1200 - 90 * near(v)], 1]], kick: near(v) * 1.4 }),
    draw: (v) => { const h = near(v); return <><Shade x={420} w={200 - 60 * h} /><Boy v={v} x={420} y={1430 - 90 * h} s={1} mood="puff" puff={h} look={[0.1, -0.5]} sq={(1 - h) * 0.03 - h * 0.03} arms={[[[-150, -286], [-226, -250 - 50 * h]], [[150, -286], [226, -250 - 50 * h]]]} legs={[[[-58 - 12 * h, -84], [-76 - 20 * h, -24], 16 * h, -1], [[58 + 12 * h, -84], [76 + 20 * h, -24], -16 * h, 1]]} /><Puffs v={v} x={600} y={1075 - 90 * h} dx={90} />{[-1, 1].map((q) => [0, 1, 2].map((i) => <path key={`${q}${i}`} transform={`translate(${420 + q * 128} ${1185 - 90 * h + i * 38}) rotate(${q * (12 * (i - 1))})`} d={`M0 0 h${q * 44}`} {...line(22)} />))}{[-1, 1].map((q) => [0, 1, 2].map((i) => <path key={`${q}${i}y`} transform={`translate(${420 + q * 128} ${1185 - 90 * h + i * 38}) rotate(${q * (12 * (i - 1))})`} d={`M0 0 h${q * 44}`} {...line(10, YEL)} />))}<Ouch v={v} x={420} y={830} w={262} s={1.75} /></>; } },
  { at: T("Your") - 0.1, c: ["#A6E8C6", "#8FDEB4"], hero: (v) => ({ x: 812, y: 1430 - 110 * near(v, 0.4), s: 0.72, mood: near(v, 0.4) > 0 ? "oops" : "grin", look: [-0.9, -0.3], left: [[[700, 1240 - 110 * near(v, 0.4)], 1]], kick: near(v) * 1.5 }),
    draw: (v) => { const h = near(v, 0.4); return <><g transform={`translate(${h * jit(v, 9)} 0)`}><Chest v={v} p={h} mad={h > 0.05} /></g>{h > 0.1 && [-1, 1].map((q) => <path key={q} d={`M${430 + q * 350} 1250 l${q * 30} -34 l${q * 4} 44 l${q * 34} -30`} {...line(15, HOT)} />)}<Label v={v} at={T("diaphragm") - 0.05} x={430} y={1400} t="Diaphragm" bg={HOT} c="#fff" /><Label v={v} at={T("lungs") - 0.1} x={430} y={955} t="Lungs" /></>; } },
  { at: T("You", 2) - 0.1, c: ["#BFE8FF", "#A9DEFC"], hero: (v) => { const c = v > T("slam"); return { x: 812, s: 0.72, mood: c ? "oops" : "grin", look: [-0.9, -0.6], y: 1430 - hop(v, T("slam") + 0.02, 0.45, 170) - hop(v, T("Hic"), 0.45, 150), left: [[[725, 1130], c ? 0 : 1]], rot: c ? 0 : wob(v, 8, 6) }; },
    draw: (v) => { const c = ramp(v, T("slam") - 0.02, T("slam") + 0.07), h = hop(v, T("Hic"), 0.45, 1); return <><g transform={`translate(${kick(v, T("slam") + 0.05, 6) * jit(v, 16)} 0)`}><Throat v={v} c={c - h * 0.35} flow={ramp(v, T("suck") - 0.15, T("suck")) * (1 - c)} /></g>{between2(v, T("slam") + 0.05, 0.6) && <Burst v={v} x={430} y={1090} r={190} n={16} c={YEL} />}<Label v={v} at={T("vocal") - 0.05} x={430} y={1275} t="Vocal cords" />{v > T("Hic") - 0.05 && <Say x={430} y={850} s={pop(v, T("Hic") - 0.05, 8) * 1.9} t="HIC!" />}</>; } },
  { at: T("Eating") - 0.1, c: ["#FFE08A", "#FFD56B"], hero: (v) => ({ x: 830, y: 1430 - 120 * near(v, 0.4), s: 0.66, mood: near(v) > 0 ? "oops" : "grin", look: [-0.9, -0.6], rot: wob(v, 9, 5), right: [[[925, 1200], 1]] }),
    draw: (v) => { const n = v < T("too") - 0.1 ? 0 : Math.min(3, 1 + Math.floor((v - T("too") + 0.1) / 0.3)), g = pop(v, T("fizzy") - 0.25, 11); return <><Shade x={280} w={200} /><Shade x={585} w={130} /><g transform={`translate(280 ${1225 + 60 * kick(v, T("too") - 0.1 + (n - 1) * 0.3, 14) * (n ? 1 : 0)}) rotate(${wob(v, 12, 3)})`}><mask id="bite08"><rect x={-300} y={-300} width={600} height={600} fill="#fff" />{[[175, -70, 92], [140, 70, 100], [40, -130, 96]].slice(0, n).map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#000" />)}</mask><g mask="url(#bite08)"><g transform="scale(1.75)"><Burger /></g></g>{n > 0 && [...Array(8)].map((_, i) => { const t = (v - T("too")) % 0.5; return <circle key={i} cx={120 + rnd(i) * 200 * t * 3} cy={-60 + (rnd(i, 2) - 0.5) * 160 + 500 * t * t} r={9} fill="#E9A04B" {...K} strokeWidth={5} opacity={v < T("or") ? 1 : 0} />; })}</g><g transform={`translate(585 1430) scale(${g * 1.4}) rotate(${near(v) * 5})`}><Glass v={v} level={0.85} c="#8A4B2A" fizz /></g><g opacity={g}>{[...Array(9)].map((_, i) => { const q = (v * 1.1 + rnd(i)) % 1; return <circle key={i} cx={495 + rnd(i, 2) * 180} cy={1010 - q * 170} r={10 + rnd(i, 3) * 14} fill="#fff" {...K} strokeWidth={6} opacity={1 - q ** 3} />; })}</g></>; } },
  { at: T("One") - 0.1, c: ["#FFB08F", "#FFA07B"], hero: (v) => ({ x: 812, y: 1430 - 100 * near(v), s: 0.7, mood: "oops", look: [-0.9, -0.5], kick: near(v) }),
    draw: (v) => { const k = ramp(v, T("hiccuped"), T("sixty-eight") + 0.55, io), h = Math.max(near(v), v > T("for") ? Math.abs(wob(v, 8, 0.8)) : 0); return <><Shade x={290} w={170 - 50 * h} /><Boy v={v} x={290} y={1430 - 80 * h} s={0.98} mood="puff" puff={h} look={[0.8, -0.4]} hair="#D5DBE6" arms={[[[-140, -260], [-190, -230 - 60 * h]], [[140, -260], [190, -230 - 60 * h]]]} beard over={undefined} /><At x={680} y={960 + wob(v, 5, 6)} s={1.5 * pop(v, T("man"), 12)} rot={3 + jit(v, k > 0 && k < 1 ? 3 : 0)}><Leaf n={String(Math.round(k * 68))} top="YEARS" f={120} /></At>{k > 0 && k < 1 && [...Array(7)].map((_, i) => { const q = (v * 1.8 + i / 7) % 1; return <rect key={i} transform={`translate(${680 + (rnd(i) - 0.5) * 420 * q} ${900 + 330 * q * q - 160 * q}) rotate(${q * 300 + i * 40})`} x={-32} y={-38} width={64} height={76} rx={8} fill="#fff" {...K} strokeWidth={7} opacity={1 - q ** 3} />; })}</>; } },
  { at: T("Hold") - 0.1, c: ["#9FD8FF", "#86CCFC"], hero: (v) => ({ x: 812, y: 1430 - 100 * hop(v, T("proven") + 0.05, 0.5, 1), s: 0.72, mood: v > T("no") ? "sly" : "grin", look: [-0.9, -0.5], right: [[[925, 1180 + wob(v, 14, 24)], v > T("no") - 0.1 ? 1 : 0]] }),
    draw: (v) => { const r = ramp(v, T("breath"), T("but"), (x) => x), h = hop(v, T("proven") + 0.05, 0.5, 1); return <><Shade x={400} w={210 - 60 * h} /><Boy v={v} x={400 + jit(v, 5) * r * (h ? 0 : 1)} y={1430 - 130 * h} s={1.06} mood="puff" puff={h ? 0 : 0.4 + r * 1.2} flush={h ? 0.2 : r * 0.75} look={[0.5, -0.2]} arms={[[[-150, -240], h ? [-210, -330] : [-30, -374]], [[150, -240], [h ? 210 : 130, h ? -330 : -150]]]} />{v > T("proven") && <Say x={610} y={860} s={pop(v, T("proven") + 0.08, 8) * 1.5} t="HIC!" />}<Label v={v} at={T("trick") - 0.05} x={440} y={1395} t="NOT PROVEN" bg={HOT} c="#fff" rot={-4} f={66} /></>; } },
];
function between2(v: number, a: number, d: number) { return v >= a && v < a + d; }
void LINE;
export const Zwicki08en = episode({ n: "08", words: words as Raw, mouth, last: ["#FFC933", "#FFB61A"], scenes: SCENES, script: `
*Why *do *you / !get !hiccups?
Your *diaphragm / !twitches!
That’s the big / *breathing *muscle / under your !lungs.
You *suck / in !air,
then your / *vocal *cords / slam !shut.
!Hic!
*Eating / !too !fast
or *fizzy *drinks / can !set !it !off.
One man / *hiccuped for
!sixty-eight / *years!
Hold your / !breath?
Many *swear / by it,
but no *trick / is really !proven.
Pinch that / !heart!
Your body’s got / more !secrets.
!Follow *me!`,
  sfx: [["hic", -0.3, 0.9], ["boing", -0.25, 0.35], ["hic2", 0.53, 0.55], ["thud", 1.0, 0.35], ["hic", 1.33, 0.5], ["squeak", T("twitches") - 0.1, 0.6], ["boing", T("twitches"), 0.6], ["boing", T("big"), 0.35], ["boing", T("under"), 0.35], ["sparkle", T("lungs"), 0.25], ["exhale", T("suck") - 0.1, 0.6], ["thud", T("slam"), 1], ["bump", T("slam") + 0.02, 0.9], ["hic", T("Hic") - 0.05, 1], ["squeak", T("too"), 0.35], ["sponge", T("fast"), 0.5], ["tingle", T("fizzy") - 0.1, 0.35], ["hic2", T("set"), 0.7], ["hic", T("hiccuped"), 0.6], ["hic2", T("for"), 0.4], ["hammer", T("sixty-eight") - 0.1, 0.5], ["hic", T("years"), 0.7], ["exhale", T("Hold"), 0.35], ["up", T("breath"), 0.3], ["squeak", T("swear"), 0.3], ["wrong", T("trick"), 0.35], ["hic", T("proven") + 0.4, 1], ["boing", T("proven") + 0.45, 0.4]],
  hits: [[-0.28, 0.3, 10], [T("twitches"), 0.4, 18], [T("slam"), 0.4, 26], [T("Hic"), 0.35, 18], [T("years"), 0.3, 12], [T("proven") + 0.05, 0.35, 14]], pops: [T("diaphragm"), T("lungs"), T("vocal"), T("fizzy"), T("trick")] });
export const Cover08en = cover(["Got", "hiccups?"], SCENES[0]);
