import React from "react";
import mouth from "./zwicki-02-de2-mouth.json";
import words from "./zwicki-02-de2-words.json";
import { io, pop, ramp } from "./wolli-kit";
import { HOT, NAVY } from "./zwicki-kit";
import { K, Raw, Txt, YEL, timer } from "./zwicki-parts";
import { Moon, Stars, Sun } from "./zwicki-props";
import { Arrow } from "./zwicki-stuff";
import { hop, mix } from "./Zwicki11scene";
import { Ruler, Spine } from "./Zwicki02en";
import { Boy, Burst, Label, No, Sc, Shade, Sparks, cover, episode, jit, kick, line, wob } from "./zwicki-boy";

/* Folge 2: morgens größer. Startbild nach der Vorlage (Messlatte, Sonne, Zwickbert zeigt), der Junge schrumpft sofort. */
const T = timer(words as Raw);
const TOP = 782, shrink = (v: number) => ramp(v, 0.05, 0.3, io) * 0.4 + ramp(v, 0.42, 0.62, io) * 0.3 + ramp(v, 0.76, 1, io) * 0.3;
const pr = (v: number) => ramp(v, T("Gewicht") - 0.15, T("Wasser") + 0.2, io), topY = (v: number) => 1420 - (396 + 2 * (178 - pr(v) * 92)) * 0.84;
const Mark: React.FC<{ y: number; c?: string; x1?: number }> = ({ y, c = HOT, x1 = 920 }) => <><path d={`M130 ${y} H${x1}`} {...line(24)} strokeDasharray="26 40" /><path d={`M130 ${y} H${x1}`} {...line(11, c)} strokeDasharray="26 40" /></>;
const Can: React.FC = () => <><rect x={-82} y={-110} width={164} height={210} rx={22} fill="#C9D1DC" {...K} strokeWidth={13} /><path d="M-82 -66 H82 V62 H-82 Z" fill="#2FA55B" {...K} strokeWidth={10} /><Txt y={12} s={39} c="#fff">SPINAT</Txt><path d="M-70 -112 Q-90 -190 -30 -176 Q0 -226 34 -178 Q92 -190 70 -112 Z" fill="#4CC46A" {...K} strokeWidth={11} /></>;
const SCENES: Sc[] = [
  { at: -9, c: ["#8FF5CC", "#AEFADB"], hero: (v) => { const a = ramp(v, 0.1, 0.5); return { x: 818, s: 0.76, mood: a > 0.5 ? "oops" : "grin", look: [-0.9, mix(-0.9, -0.1, shrink(v))], left: [[[mix(722, 700, a), mix(1120, 1190, a) + wob(v, 9, 12)], 1]], right: [[[930, 1330], 0.6]], rot: wob(v, 5, 4) }; },
    draw: (v) => { const k = shrink(v), land = Math.max(kick(v, 0.3, 9), kick(v, 0.62, 9), kick(v, 1, 9)), s = mix(0.95, 0.62, k), up = k > 0.35; return <><Shade x={430} w={mix(215, 140, k)} /><g transform="translate(150 1430)"><Ruler h={735} /></g><path d={`M206 ${TOP} H640`} {...line(12)} strokeDasharray="2 27" />
      <Boy v={v} x={430 + jit(v, 5) * (k > 0 && k < 1 ? 1 : 0)} y={1430} s={s} mood="shock" look={[0.1, -1]} sq={land * 0.22} tilt={k >= 1 ? wob(v, 9, 4) : 0} hands={up ? [["open", -100], ["open", -80]] : [["fist", 20], ["fist", 160]]} arms={up ? [[[-160, -260], [-196, -356 + wob(v, 20, 14)]], [[160, -260], [196, -356 - wob(v, 20, 14)]]] : [[[-172, -214], [-88, -150]], [[172, -214], [88, -150]]]} />
      {k > 0.02 && <Arrow x={622} y={mix(880, 950, k) + wob(v, 14, 12)} r={90} s={1.1 * Math.min(1, k * 3)} c={HOT} />}{land > 0.1 && <Burst v={v} x={430} y={1420} r={150} n={12} l={44 * land} />}
      <g transform="translate(822 965)"><clipPath id="sun02d"><path d="M-190 -190 H190 V0 H-190 Z" /></clipPath><g clipPath="url(#sun02d)"><g transform={`translate(0 ${6 - wob(v, 2, 6)}) scale(1.1)`}><Sun v={v} /></g></g><path d="M-108 0 H108" {...line(13)} /></g></>; },
    top: () => <g transform={`translate(790 ${TOP}) rotate(3)`}><rect x={-142} y={-42} width={284} height={82} rx={41} fill="#fff" {...K} strokeWidth={10} /><Txt y={2} s={42} c={NAVY}>heute früh</Txt></g> },
  { at: T("Bis") - 0.1, c: ["#FFE08A", "#FFD56B"], cam: (v) => [260, 870, 1 + 0.26 * ramp(v, T("fehlen") - 0.1, T("bis", 2), io)], free: true, hero: (v) => ({ x: 838, s: 0.7, mood: "oops", look: [-0.9, -0.8], left: [[[735, 1085], ramp(v, T("fehlen"), T("fehlen") + 0.2)]], rot: wob(v, 6, 4) }),
    draw: (v) => { const g = ramp(v, T("Abend") - 0.1, T("dir"), io), st = mix(0.1, -0.06, g), y0 = 1430 - (566 + 0.1 * 260) * 0.96 - 20, y1 = y0 + 0.16 * 260 * 0.96; return <><Shade x={400} w={210} /><g transform="translate(140 1430)"><Ruler h={735} /></g><Boy v={v} x={400} y={1430} s={0.96} mood="shock" look={[0, -1]} stretch={st} arms={[[[-166, -214], [-110, -120]], [[166, -214], [110, -120]]]} /><Mark y={y0 - 76} x1={640} /><Mark y={mix(y0, y1, g) - 76} x1={640} c="#2F7DE1" /></>; },
    top: (v) => <><Label v={v} at={T("ein") - 0.05} x={722} y={890} f={54} t="1–2 cm" bg={HOT} c="#fff" rot={4} /></> },
  { at: T("Schuld") - 0.1, c: ["#C9BDFF", "#BAABFC"], hero: (v) => { const t0 = T("Tagsüber"), on = ramp(v, t0 - 0.1, t0 + 0.35, io), j = hop(v, T("Gewicht") - 0.38, 0.35, 120) + hop(v, T("Wasser") - 0.1, 0.3, 70); return { x: mix(826, 390, on), y: mix(1430, topY(v) + 4, on) - Math.sin(on * Math.PI) * 200 - j, s: mix(0.7, 0.56, on), mood: on > 0.5 ? "grin" : "sly", look: on > 0.5 ? [0, 0.9] : [-0.9, -0.3], left: [[[665, 1225], v > T("Bandscheiben") - 0.1 && on === 0 ? 1 : 0]], sq: on === 1 ? 0.05 + wob(v, 9, 0.07) : 0 }; },
    draw: (v) => { const p = pr(v) + (v > T("Gewicht") ? wob(v, 9, 0.05) : 0); return <><Shade x={390} w={250} /><g transform="translate(390 1420) scale(0.84)"><Spine v={v} p={Math.max(0, p)} drops={v > T("Wasser") - 0.2 ? 1 : 0} /></g><Label v={v} at={T("Bandscheiben") - 0.05} to={T("Kleine") - 0.05} x={745} y={930} f={44} t="Bandscheibe" bg={YEL} /><Label v={v} at={T("Schwämme") - 0.05} to={T("Tagsüber") + 0.1} x={735} y={930} f={46} pad={120} t="Schwamm" bg={YEL} /><Label v={v} at={T("Wasser") - 0.05} x={800} y={1375} t="Wasser" bg="#2F7DE1" c="#fff" /></>; } },
  { at: T("Nachts") - 0.1, c: ["#27306B", "#323D80"], hero: (v) => ({ x: 835, y: 1428, s: 0.58, mood: "calm", blink: true, rot: wob(v, 2, 5) }),
    draw: (v) => { const p = mix(1, 0, ramp(v, T("saugen") - 0.05, T("voll") + 0.2, io)); return <><g opacity={0.9}><Stars v={v} /></g><g transform={`translate(820 800) rotate(${wob(v, 2, 6)}) scale(1.35)`}><Moon /></g><path d="M-60 1345 H1140 V1960 H-60 Z" fill="#6E8BFF" {...K} strokeWidth={14} /><g transform="translate(92 1095) rotate(90) scale(0.84)"><Spine v={v} p={p} mood="sleep" lying drops={v > T("saugen") && v < T("voll") + 0.3 ? -1 : 0} /></g></>; } },
  { at: T("Und") - 0.1, c: ["#FFD1DC", "#FFBFCE"], hero: (v) => ({ x: 826, y: 1430 - hop(v, T("Originalgröße"), 0.5, 130) - hop(v, T("Originalgröße") + 0.5, 0.4, 80), s: 0.72, mood: "grin", look: [-0.5, -0.9], left: [[[728, 1120 + wob(v, 12, 20)], 1]], right: [[[925, 1120 - wob(v, 12, 20)], 1]] }),
    draw: (v) => { const g = ramp(v, T("Wieder", 2) - 0.1, T("Originalgröße") + 0.1, io), st = mix(-0.14, 0.1, g) + kick(v, T("Originalgröße") + 0.1, 6) * wob(v, 30, 0.04), y = 1430 - (566 + 0.1 * 260) * 0.9 - 84; return <><Shade x={430} w={205} /><g transform="translate(160 1430)"><Ruler h={670} /></g><Mark y={y} x1={690} /><Boy v={v} x={430} y={1430} s={0.9} mood="happy" stretch={st} arms={[[[-166, -214], [-88, -154]], [[166, -214], [88, -154]]]} /><g transform="translate(800 900)"><clipPath id="sun02d"><path d="M-190 -190 H190 V0 H-190 Z" /></clipPath><g clipPath="url(#sun02d)"><g transform={`translate(0 ${mix(150, 8, ramp(v, T("Und"), T("Wieder", 2)))}) scale(1.1)`}><Sun v={v} /></g></g><path d="M-120 0 H120" {...line(13)} /></g>{g >= 1 && <Sparks v={v} x={430} y={1000} r0={230} r1={360} n={10} s={0.9} />}</>; } },
  { at: T("Im") - 0.1, c: ["#1B1E4F", "#262A66"], hero: (v) => { const sp = v > T("Ganz") - 0.1; return { x: 805 + wob(v, 1.6, 14), y: 1400 + wob(v, 2, 22), s: 0.64, rot: wob(v, 1.3, sp ? 8 : 22), mood: sp ? "sly" : "grin", look: [-0.9, -0.5], kick: wob(v, 5), left: [[[735, 1145], sp ? 1 : 0]], right: [[[868, 1145], sp ? 1 : 0]] }; },
    draw: (v) => { const g = ramp(v, T("wachsen") - 0.1, T("fünf") + 0.1, io); return <><Stars v={v} n={44} /><circle cx={866} cy={760} r={70} fill="#FF9F5A" {...K} strokeWidth={12} /><path d="M766 782 Q866 822 966 738" {...line(22, "#FFE0A8")} /><g transform={`rotate(${wob(v, 1.4, 7)} 400 1100)`}><Boy v={v} x={385} y={1400 + wob(v, 2, 16)} s={0.84} mood="happy" stretch={g * 0.28 - 0.04} arms={[[[-166, -270], [-216, -330 + wob(v, 3, 24)]], [[166, -270], [216, -330 - wob(v, 3, 24)]]]} legs={[[[-62, -82], [-86 + wob(v, 3, 12), -26], 14, -1], [[62, -82], [86 + wob(v, 3, 12), -26], -14, 1]]} hat={<><circle cy={-430} r={262} fill="#CFF1FF" opacity={0.28} /><circle cy={-430} r={262} {...line(38)} /><circle cy={-430} r={262} {...line(17, "#fff")} /><path d="M-190 -520 A210 210 0 0 1 -90 -622" {...line(20, "#fff")} /></>} /></g></>; },
    top: (v) => <><Label v={v} at={T("fünf") - 0.05} to={T("Ganz") - 0.05} x={765} y={955} t="bis zu 5 cm" f={42} bg={YEL} />{v > T("Ganz") - 0.1 && <g transform={`translate(${800 + jit(v, 2)} 1040) rotate(${wob(v, 4, 7)}) scale(${pop(v, T("Ganz") - 0.1, 10)})`}><Can /><g transform="scale(0.6)"><No v={v} at={T("ohne") - 0.05} x={0} y={-10} r={220} /></g></g>}</> },
];
export const Zwicki02de = episode({ de: true, n: "02", words: words as Raw, mouth, last: ["#FFC933", "#FFB61A"], scenes: SCENES, script: `
*Du !schrumpfst / *jeden *Tag!
Bis zum *Abend / fehlen dir
!ein !bis !zwei / *Zentimeter.
Schuld sind deine / !Bandscheiben:
Kleine / !Schwämme / zwischen den *Wirbeln.
*Tagsüber drückt / dein !Gewicht
das *Wasser / !raus.
~*Nachts saugen / sie sich wieder / !voll.
Und !morgens?
Wieder / !Originalgröße!
~Im *Weltall wachsen / !Astronauten
~sogar um bis zu / !fünf / *Zentimeter.
~Ganz ohne / !Spinat!
Zwick das / !Herz!
Dein *Körper hat / noch viel mehr / !Geheimnisse.
!Folge *mir!`,
  sfx: [["sparkle", -0.35, 0.45], ["down", 0.05, 0.9], ["squeak", 0.42, 0.7], ["boing", 0.3, 0.5], ["boing", 0.62, 0.5], ["thud", 1, 0.7], ["squeak", 1.2, 0.35], ["down", T("fehlen"), 0.45], ["boing", T("ein"), 0.4], ["squeak", T("Bandscheiben"), 0.35], ["sponge", T("Schwämme"), 0.6], ["boing", T("Tagsüber"), 0.45], ["thud", T("Gewicht"), 0.8], ["squeak", T("das"), 0.5], ["sponge", T("Wasser"), 0.75], ["sponge", T("raus"), 0.5], ["snore", T("Nachts") - 0.05, 0.55], ["sponge", T("saugen"), 0.75], ["sponge", T("voll"), 0.5], ["up", T("Wieder", 2) - 0.1, 0.6], ["sparkle", T("Originalgröße") + 0.1, 0.5], ["boing", T("Originalgröße"), 0.5], ["tingle", T("Im"), 0.3], ["up", T("wachsen"), 0.6], ["sparkle", T("fünf"), 0.5], ["bump", T("Ganz"), 0.35], ["wrong", T("ohne"), 0.4], ["squeak", T("Spinat"), 0.45]],
  hits: [[1, 0.3, 14], [T("Gewicht"), 0.35, 18]], pops: [T("ein"), T("Bandscheiben"), T("Schwämme"), T("Wasser"), T("fünf"), T("Ganz")] });
export const Cover02de = cover(["Du", "schrumpfst!"], { ...SCENES[0], draw: () => SCENES[0].draw(1.3, 0), hero: () => SCENES[0].hero(1.3) });
