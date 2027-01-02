import mouth from "./zwicki-06-de2-mouth.json";
import words from "./zwicki-06-de2-words.json";
import { io, pop, ramp } from "./wolli-kit";
import { HOT, NAVY } from "./zwicki-kit";
import { Bolt, K, Raw, Txt, YEL, timer } from "./zwicki-parts";
import { Moon, Stars } from "./zwicki-props";
import { hop, mix } from "./Zwicki11scene";
import { Jar, Leg } from "./Zwicki06en";
import { Boy, Burst, Label, No, Ouch, Sc, Shade, Sparks, cover, episode, jit, kick, line, wob } from "./zwicki-boy";

/* Folge 6: Wadenkrampf. Startbild nach der Vorlage, die Dose fällt erst bei „Fehlt dir“ herein. Zwickbert prüft die Magnesium-Dose und glaubt ihr nicht. */
const T = timer(words as Raw);
const pull = (v: number) => ramp(v, T("Zieh") - 0.05, T("dir", 2), io);
const ZAP = [-0.3, 0.14, 0.62, 1.72], au = (v: number) => ZAP.reduce((a, q) => Math.max(a, kick(v, q, 4)), 0);
const SCENES: Sc[] = [
  { at: -9, c: ["#E5332E", "#F04A42"], hero: (v) => { const p = ramp(v, T("Fehlt") - 0.15, T("Fehlt") + 0.1); return { x: 848, y: 1430, s: 0.74, mood: p > 0.5 ? "sly" : "oops", look: p > 0.5 ? [-0.3, -0.9] : [-0.9, -0.1], left: [[[mix(728, 776, p), mix(1275, 1160, p) + (1 - p) * wob(v, 14, 12)], 1]], right: [[[mix(905, 918, p), mix(1190, 1160, p) + (1 - p) * jit(v, 5)], 1]], rot: p > 0.5 ? wob(v, 4, 3) : -6 }; },
    draw: (v) => { const a = au(v); return <><Shade x={420} w={330} y={1428} /><Boy v={v} x={455 + jit(v, 4 + 6 * a)} y={1428 - 24 * a} s={1.16} mood="pain" hip={[0, 108]} lean={-6} tilt={jit(v, 2) - 3} legUp={[true, true]} legs={[[[-130, -62], [-250, -52], 84, -1], [[104, -124], [122, -22], 0, 1]]} hands={[["grip", 80], ["grip", 168]]} arms={[[[-176, -170], [-190, -104]], [[20, -128], [-108, -86]]]} />{[[112, 1205, -35], [196, 1165, -12], [345, 1405, 150]].map(([x, y, r], i) => <Bolt key={i} x={x + jit(v + i, 5)} y={y} s={1.25 + 0.2 * Math.sin(v * 15 + i * 2) + a * 0.35} r={r} c={YEL} />)}<Ouch v={v} x={440} y={835} w={268} s={1.8} c={YEL} /></>; },
    top: (v) => { const p = ramp(v, T("Fehlt") - 0.15, T("Fehlt") + 0.12, io); return p > 0 && <g transform={`translate(848 ${mix(560, 1000, p) + wob(v, 5, 6) - hop(v, T("Magnesium"), 0.4, 60)}) rotate(${wob(v, 4, 7)}) scale(${0.58 * Math.min(1, p * 2)})`}><Jar v={v} /></g>; } },
  { at: T("Nicht") - 0.12, c: ["#A6E8C6", "#8FDEB4"], hero: (v) => ({ x: 820, s: 0.76, mood: "sly", look: [-0.9, -0.6], right: [[[932, 1150 + wob(v, 17, 32)], 1]], left: [[[715, 1190], 1]], rot: wob(v, 17, 5) }),
    draw: (v) => <><Shade x={400} w={220} /><g transform={`translate(400 ${1180 - hop(v, T("Nicht"), 0.4, 50)}) rotate(${wob(v, 8, 5)}) scale(1.02)`}><Jar v={v} /></g><No v={v} at={T("unbedingt") - 0.03} x={400} y={1160} r={240} /></> },
  { at: T("Älteren") - 0.1, c: ["#FFD1DC", "#FFBFCE"], hero: (v) => { const k = v > T("half") - 0.1; return { x: 832, s: 0.7, mood: k ? "oops" : "grin", look: [-0.9, -0.5], left: [[[k ? 740 : 752, k ? 1170 + wob(v, 8, 12) : 1240], 1]], right: [[[925, 1170 + wob(v, 8, 12)], 1]] }; },
    draw: (v) => { const a = kick(v, T("half"), 3); return <><Shade x={380} w={205} /><Boy v={v} x={380 + jit(v, 4) * a} y={1430} s={1.02} mood={v > T("half") - 0.1 ? "pain" : "happy"} look={[0.7, -0.2]} tilt={wob(v, 4, 4)} hair="#D5DBE6" beard arms={[[[-164, -200], [-118, -90]], [[176, -210], [232, -290]]]} /><g transform={`translate(632 ${1040 + wob(v, 5, 5)}) rotate(${10 + wob(v, 5, 4)}) scale(0.44)`}><Jar v={v} /></g><Label v={v} at={T("kaum") - 0.05} x={560} y={860} f={60} t="Hilft kaum!" bg={HOT} c="#fff" rot={-4} /></>; } },
  { at: T("Die") - 0.1, c: ["#FFE08A", "#FFD56B"], hero: (v) => ({ x: 510, s: 1.42, mood: "oops", look: [0.2, -0.9], rot: wob(v, 4, 5), left: [[[250, 1130 + wob(v, 5, 18)], 1]], right: [[[770, 1130 + wob(v, 5, 18)], 1]] }),
    draw: (v) => <><Shade x={510} w={250} />{[[190, 940, -16, 230], [830, 900, 14, 260], [520, 800, 4, 170]].map(([x, y, r, f], i) => <g key={i} transform={`translate(${x} ${y + wob(v + i, 4, 14)}) rotate(${r + wob(v + i, 3, 9)}) scale(${pop(v, T("Die") + i * 0.14, 10)})`}><Txt s={f} c={[HOT, NAVY, "#2F4BC9"][i]}>?</Txt></g>)}</> },
  { at: T("Vermutlich") - 0.1, c: ["#FFEBB5", "#FFE29B"], cam: (v) => [330, 1260, 1 + 0.1 * ramp(v, T("zu") - 0.1, T("viel") + 0.3, io)], free: true, hero: (v) => { const c = v > T("viel") - 0.1; return { x: 838, y: 1170 - (c ? hop(v, T("viel"), 0.5, 120) : 0), s: 0.6, mood: c ? "oops" : "grin", look: [-0.8, 0.5], kick: c ? wob(v, 24) : 0 }; },
    draw: (v) => { const fire = ramp(v, T("feuern") - 0.1, T("feuern") + 0.2), c = ramp(v, T("zu") - 0.08, T("zu") + 0.1) * 0.6 + ramp(v, T("viel") - 0.05, T("viel") + 0.12) * 0.65; return <><Leg v={v} f={mix(0, -26, c)} c={c} />{fire > 0 && [...Array(9)].map((_, i) => { const q = (v * 2.5 + i / 9) % 1; return <Bolt key={i} x={mix(230 + (i % 3) * 180, 560, q)} y={mix(960, 1270, q)} s={1.9 * Math.sin(q * Math.PI) * fire} r={-10} c={YEL} />; })}{c > 0.3 && <Burst v={v} x={588} y={1330} r={235} n={18} l={64} />}<Label v={v} at={T("Nerven") - 0.1} x={400} y={905} f={54} t="Nervensignale" bg={YEL} /></>; } },
  { at: T("Nachts") - 0.1, c: ["#27306B", "#323D80"], hero: (v) => { const z = v > T("zack") - 0.05; return { x: 838, y: 1428 - hop(v, T("zack"), 0.5, 190), s: 0.6, mood: z ? "oops" : "grin", look: [-0.9, -0.7], left: [[[745, 1215], v > T("Wade") && !z ? 1 : 0]], kick: z ? wob(v, 26) : 0 }; },
    draw: (v) => { const d = ramp(v, T("nach") - 0.1, T("unten") + 0.2, io), sh = ramp(v, T("schon") - 0.05, T("verkürzt") + 0.2, io), z = ramp(v, T("zack") - 0.03, T("zack") + 0.07); return <><g opacity={0.9}><Stars v={v} /></g><g transform={`translate(215 850) rotate(${wob(v, 2, 6)}) scale(1.3)`}><Moon /></g><path d="M-60 1345 H1140 V1960 H-60 Z" fill="#F4F6FF" {...K} strokeWidth={14} /><g transform="translate(62 0)"><Leg v={v} f={mix(0, -56, d)} c={sh * 0.4 + z * 0.85} y={1236 - 40 * kick(v, T("zack"), 5)} s={1.05} mood={z ? "pain" : sh > 0.5 ? "oh" : "sleep"} />{z > 0 && <><Burst v={v} x={552} y={1290} r={225} n={18} l={80} c="#FFE34D" /><Sparks v={v} x={552} y={1280} r0={180} r1={420} n={14} s={1.9} /></>}</g><g transform={`translate(${30 + 40 * z} ${-50 * kick(v, T("zack"), 4)})`}><path d="M700 1110 Q900 1060 1160 1090 V1420 Q900 1390 690 1420 Q650 1260 700 1110 Z" fill="#6E8BFF" {...K} strokeWidth={14} /></g><Label v={v} at={T("verkürzt") - 0.05} x={420} y={1440} f={56} t="Schon verkürzt" bg={HOT} c="#fff" /></>; } },
  { at: T("Was") - 0.1, c: ["#9FD8FF", "#86CCFC"], hero: (v) => { const p = pull(v), g = T("los"), go = ramp(v, g - 0.1, g + 0.1); return { x: mix(640, 700, p), y: 1232 - hop(v, g, 0.5, 120) - hop(v, T("Ahh"), 0.4, 60), s: 0.66, mood: go ? "grin" : p > 0.02 ? "sly" : "oops", look: [-0.9, 0], rot: p * 15 * (1 - go), sq: wob(v, 9, 0.03) * p, left: [[[mix(330, 430, p), mix(1100, 1050, p)], go ? 0 : p > 0 ? 1 : 0]], right: [[[mix(350, 445, p), mix(1150, 1096, p)], go ? 0 : p > 0 ? 1 : 0]] }; },
    draw: (v) => { const p = pull(v), c = 1.1 - 0.5 * ramp(v, T("langsam"), T("dir", 2) + 0.2) - 0.6 * ramp(v, T("lässt"), T("los") + 0.25), f = mix(-30, 24, p), d = `M${mix(120, 285, p)} ${mix(1075, 1052, p)} L${mix(340, 440, p)} ${mix(1120, 1070, p)}`; return <><Leg v={v} f={f} c={Math.max(0, c)} mood={v > T("los") - 0.05 ? "happy" : v > T("langsam") ? "oh" : "pain"} />{p > 0 && v < T("los") - 0.08 && <><path d={d} {...line(40)} /><path d={d} {...line(20, "#FFC933")} /></>}{c > 0.9 && <Burst v={v} x={588} y={1330} r={235} n={18} l={50} c={HOT} />}{v > T("los") && <><Burst v={v} x={588} y={1330} r={200 + 60 * ramp(v, T("los"), T("los") + 0.3)} n={18} l={50} c="#fff" /><Label v={v} at={T("los") + 0.1} x={590} y={1415} f={56} t="Entspannt" bg="#2FB87A" c="#fff" /></>}</>; } },
];
export const Zwicki06de = episode({ de: true, n: "06", words: words as Raw, mouth, last: ["#FFC933", "#FFB61A"], scenes: SCENES, script: `
~!Wadenkrampf? / *Fehlt dir wirklich / *Magnesium?
Nicht / !unbedingt!
*Älteren *Menschen / half es in Studien / !kaum.
Die genaue *Ursache / ist oft / !unklar.
*Vermutlich / !feuern
die *Nerven / !zu !viel.
~Nachts zeigt / dein *Fuß oft / nach !unten.
~Die *Wade ist / schon !verkürzt,
~und / !zack!
Was / !hilft?
Zieh die *Zehen / !langsam / zu dir.
Und die *Wade / !lässt !los.
!Ahh!
Zwick das / !Herz!
Dein *Körper hat / noch viel mehr / !Geheimnisse.
!Folge *mir!`,
  sfx: [["zap", -0.33, 1], ["squeak", -0.25, 0.6], ["zap", 0.12, 0.7], ["tingle", 0.35, 0.35], ["zap", 0.62, 0.6], ["boing", T("Fehlt") + 0.05, 0.45], ["zap", 1.7, 0.5], ["boing", T("Magnesium"), 0.5], ["tingle", T("Magnesium") + 0.3, 0.3], ["wrong", T("unbedingt") - 0.05, 0.6], ["boing", T("Nicht"), 0.4], ["squeak", T("half"), 0.35], ["down", T("kaum"), 0.5], ["down", T("Die"), 0.4], ["boing", T("unklar"), 0.35], ["zap", T("feuern"), 0.5], ["zap", T("Nerven"), 0.6], ["squeak", T("zu") - 0.05, 0.7], ["thud", T("viel"), 0.9], ["zap", T("viel") + 0.1, 0.6], ["snore", T("Nachts") - 0.05, 0.6], ["down", T("nach"), 0.4], ["squeak", T("schon"), 0.45], ["zap", T("zack") - 0.03, 1], ["thud", T("zack"), 1], ["squeak", T("zack") + 0.15, 0.6], ["up", T("Zieh"), 0.5], ["squeak", T("langsam"), 0.4], ["sponge", T("dir", 2), 0.45], ["boing", T("los"), 0.6], ["exhale", T("Ahh") - 0.1, 0.8], ["sparkle", T("los") + 0.1, 0.5]],
  hits: [[-0.33, 0.4, 18], [T("unbedingt") - 0.05, 0.3, 14], [T("viel"), 0.4, 22], [T("zack"), 0.5, 28]], pops: [T("kaum"), T("Nerven"), T("verkürzt"), T("los") + 0.1] });
export const Cover06de = cover(["Waden-", "krampf?"], SCENES[0], ["#fff", YEL]);
