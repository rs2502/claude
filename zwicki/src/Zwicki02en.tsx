import React from "react";
import mouth from "./zwicki-02-en-mouth.json";
import words from "./zwicki-02-en-words.json";
import { BONE, io, pop, ramp, rnd } from "./wolli-kit";
import { HOT, NAVY } from "./zwicki-kit";
import { K, Raw, YEL, timer } from "./zwicki-parts";
import { Moon, Stars, Sun } from "./zwicki-props";
import { Arrow, Drop } from "./zwicki-stuff";
import { hop, mix } from "./Zwicki11scene";
import { Boy, Burst, Label, Mug2, Sc, Shade, cover, episode, jit, kick, line, wob } from "./zwicki-boy";

/* Episode 2 in English: why are you taller in the morning? */
const T = timer(words as Raw);
export const Ruler: React.FC<{ h?: number }> = ({ h = 640 }) => <><rect x={-62} y={-26} width={124} height={34} rx={14} fill="#3A4157" {...K} strokeWidth={11} /><rect x={-36} y={-h} width={72} height={h - 22} rx={12} fill="#FFF6D6" {...K} strokeWidth={12} />{[...Array(Math.floor((h - 60) / 46))].map((_, i) => <path key={i} d={`M30 ${-54 - i * 46} H${i % 2 ? 4 : -12}`} {...line(8)} />)}</>;
/* three bones with two sponges between them, standing; p = pressed flat 0..1 */
export const Spine: React.FC<{ v: number; p: number; mood?: React.ComponentProps<typeof Mug2>["mood"]; drops?: -1 | 0 | 1; lying?: boolean }> = ({ v, p, mood, drops = 0, lying }) => { const h = 178 - p * 92, w = 190 + p * 52, bone = (y: number) => <g key={y} transform={`translate(0 ${y})`}><path d="M-206 -66 Q-168 0 -206 66 Q0 86 206 66 Q168 0 206 -66 Q0 -86 -206 -66 Z" fill={BONE} {...K} strokeWidth={15} /><path d="M-120 -20 Q0 -4 120 -20" {...line(9, "#D9C9A0")} /></g>; const y0 = -66, y1 = y0 - 66 - h, y2 = y1 - 66 - h; void y2;
  return <>{[y0, y1 - 66].map((y) => y).map((_, i) => { const c = i ? -132 - h - 66 - h / 2 - 66 : -132 - h / 2; return <g key={i} transform={`translate(0 ${c})`}><rect x={-w} y={-h / 2 - 10} width={w * 2} height={h + 20} rx={h * 0.42} fill={`color-mix(in srgb, #FFC400 ${p * 45}%, #FFE14D)`} {...K} strokeWidth={15} />{[...Array(9)].map((_, j) => <ellipse key={j} cx={-w * 0.84 + (j * w * 1.68) / 8} cy={(rnd(j + i * 9) - 0.5) * h * 0.66} rx={9 + rnd(j, 2) * 9} ry={(7 + rnd(j, 3) * 7) * (1 - p * 0.4)} fill="#E0A400" />)}<g transform={lying ? "rotate(-90)" : undefined}><Mug2 v={v} x={0} y={-4} s={lying ? 0.72 : 1 - p * 0.34} mood={mood ?? (p > 0.35 ? "pain" : "happy")} /></g>
      {drops !== 0 && [...Array(8)].map((_, j) => { const q = (v * 1.1 + j / 8) % 1, d = j % 2 ? 1 : -1, r = drops > 0 ? q : 1 - q; return <g key={`d${j}`} transform={`translate(${d * (w + 10 + r * 130)} ${(j % 3) * 18 - 18 + (lying ? 0 : 90 * r * r)}) scale(${1.25 * Math.sin(q * Math.PI)})`}><Drop x={0} y={0} /></g>; })}</g>; })}
    {[-66, -66 - 132 - h, -66 - 264 - h * 2].map(bone)}</>; };
const pr = (v: number) => ramp(v, T("weight") - 0.05, T("squeezes") + 0.35, io);
const topY = (v: number) => 1420 - (396 + 2 * (178 - pr(v) * 92)) * 0.84;
const SCENES: Sc[] = [
  { at: -9, c: ["#8FF5CC", "#AEFADB"], hero: (v) => ({ x: 818, s: 0.74, mood: "grin", look: [-0.5, -0.9], left: [[[728, 1130 + wob(v, 9, 14)], 1]], right: [[[930, 1330], 0.6]], rot: wob(v, 5, 4) }),
    draw: (v) => { const st = 0.05 + 0.05 * Math.sin(v * 5), top = 1430 - (566 + st * 260) * 0.89; return <><Shade x={430} w={205} /><g transform="translate(150 1430)"><Ruler h={630} /></g><path d={`M196 ${top - 8} H430`} {...line(11)} strokeDasharray="4 24" /><Boy v={v} x={430} y={1430} s={0.89} mood="happy" stretch={st} arms={[[[-166, -214], [-88, -154]], [[166, -214], [88, -154]]]} /><Arrow x={592} y={815 + wob(v, 5, 12)} r={-90} s={0.95} c={HOT} /><g transform="translate(800 860)"><clipPath id="sun02"><path d="M-190 -190 H190 V0 H-190 Z" /></clipPath><g clipPath="url(#sun02)"><g transform={`translate(0 ${10 - wob(v, 2, 6)}) scale(1.15)`}><Sun v={v} /></g></g><path d="M-130 0 H130" {...line(13)} /></g></>; } },
  { at: T("Between") - 0.12, c: ["#FFB8A8", "#FFA694"], hero: (v) => { const on = ramp(v, T("All") - 0.1, T("day") + 0.1, io), j = v > T("weight") ? hop(v, T("weight") - 0.35, 0.35, 90) : 0; return { x: mix(820, 390, on), y: mix(1430, topY(v) + 4, on) - Math.sin(on * Math.PI) * 200 - j, s: mix(0.7, 0.56, on), mood: on > 0.5 ? "grin" : "sly", look: on > 0.5 ? [0, 0.9] : [-0.9, -0.3], left: [[[680, 1230], v > T("little") && on === 0 ? 1 : 0]], sq: on === 1 ? 0.05 + wob(v, 9, 0.07) : 0 }; },
    draw: (v) => { const p = pr(v) + (v > T("weight") ? wob(v, 9, 0.05) : 0); return <><Shade x={390} w={250} /><g transform="translate(390 1420) scale(0.84)"><Spine v={v} p={Math.max(0, p)} drops={v > T("squeezes") ? 1 : 0} /></g><Label v={v} at={T("sponges") - 0.05} to={T("All") - 0.1} x={790} y={930} t="Sponges" bg={YEL} /><Label v={v} at={T("water") - 0.05} x={800} y={1380} t="Water" bg="#2F7DE1" c="#fff" /></>; } },
  { at: T("You", 2) - 0.08, c: ["#FFD56B", "#FFE08A"], hero: (v) => ({ x: 815, s: 0.74, mood: "oops", look: [-0.9, -0.3], left: [[[720, 1150 + 90 * ramp(v, T("shrink"), T("shrink") + 0.4)], 1]] }),
    draw: (v) => { const st = mix(0.12, -0.2, ramp(v, T("shrink") - 0.05, T("shrink") + 0.3, io)) + kick(v, T("shrink") + 0.3, 7) * wob(v, 30, 0.05); return <><Shade x={430} w={210} /><g transform="translate(150 1430)"><Ruler h={640} /></g><Boy v={v} x={430} y={1430} s={1} mood="shock" look={[-0.4, 0.8]} stretch={st} sq={st < 0 ? 0.08 : 0} arms={[[[-166, -214], [-110, -120]], [[166, -214], [110, -120]]]} /><Arrow x={640} y={900 + wob(v, 12, 20)} r={90} s={1.3} c={HOT} /></>; } },
  { at: T("At") - 0.1, c: ["#27306B", "#323D80"], hero: (v) => ({ x: 835, y: 1428, s: 0.58, mood: "calm", blink: true, rot: wob(v, 2, 5) }),
    draw: (v) => { const p = mix(1, 0, ramp(v, T("soak") - 0.05, T("again") + 0.2, io)), lie = ramp(v, T("you", 3) - 0.1, T("down") + 0.05, io); return <><g opacity={0.9}><Stars v={v} /></g><g transform={`translate(820 800) rotate(${wob(v, 2, 6)}) scale(1.35)`}><Moon /></g><path d="M-60 1345 H1140 V1960 H-60 Z" fill="#6E8BFF" {...K} strokeWidth={14} /><g transform={`translate(${mix(400, 92, lie)} ${mix(1340, 1095, lie)}) rotate(${90 * lie}) scale(0.84)`}><Spine v={v} p={p} mood="sleep" lying={lie > 0.5} drops={v > T("soak") && v < T("again") + 0.5 ? -1 : 0} /></g></>; } },
  { at: T("By") - 0.1, c: ["#A6E8C6", "#8FDEB4"], hero: (v) => ({ x: 818, y: 1430 - hop(v, T("taller", 2), 0.5, 130), s: 0.74, mood: "grin", look: [-0.5, -0.9], left: [[[728, 1130 + wob(v, 9, 14)], 1]] }),
    draw: (v) => { const g = ramp(v, T("almost") - 0.1, T("inch") + 0.2, io), st = mix(-0.12, 0.1, g), y0 = 1430 - (566 - 0.12 * 260) * 0.94, y1 = 1430 - (566 + 0.1 * 260) * 0.94; return <><Shade x={420} w={210} /><g transform="translate(150 1430)"><Ruler h={660} /></g>{[y0, mix(y0, y1, g)].map((y, i) => <path key={i} d={`M196 ${y} H${i ? 660 : 620}`} {...line(11, i ? HOT : NAVY)} strokeDasharray="4 24" />)}<Boy v={v} x={420} y={1430} s={0.94} mood="happy" stretch={st} arms={[[[-166, -214], [-88, -154]], [[166, -214], [88, -154]]]} /><Label v={v} at={T("inch") - 0.1} x={765} y={885} t="1 inch" bg={HOT} c="#fff" /></>; }, },
  { at: T("In", 2) - 0.1, c: ["#1B1E4F", "#262A66"], hero: (v) => ({ x: 800 + wob(v, 1.6, 20), y: 1395 + wob(v, 2, 30), s: 0.66, rot: wob(v, 1.3, 26), mood: "grin", look: [-0.9, -0.5], kick: wob(v, 5) }),
    draw: (v) => { const g = ramp(v, T("grow") - 0.1, T("two") + 0.1, io); return <><Stars v={v} n={44} /><circle cx={860} cy={790} r={82} fill="#FF9F5A" {...K} strokeWidth={12} /><path d="M745 815 Q860 860 975 765" {...line(24, "#FFE0A8")} /><g transform={`rotate(${wob(v, 1.4, 7)} 400 1100)`}><Boy v={v} x={400} y={1400 + wob(v, 2, 20)} s={0.9} mood="happy" stretch={g * 0.28 - 0.04} arms={[[[-166, -270], [-216, -330 + wob(v, 3, 24)]], [[166, -270], [216, -330 - wob(v, 3, 24)]]]} legs={[[[-62, -82], [-86 + wob(v, 3, 12), -26], 14, -1], [[62, -82], [86 + wob(v, 3, 12), -26], -14, 1]]} hat={<><circle cy={-430} r={262} fill="#CFF1FF" opacity={0.28} /><circle cy={-430} r={262} {...line(38)} /><circle cy={-430} r={262} {...line(17, "#fff")} /><path d="M-190 -520 A210 210 0 0 1 -90 -622" {...line(20, "#fff")} /></>} /></g><Label v={v} at={T("two") - 0.05} x={780} y={1000} t="2 inches" bg={YEL} /></>; } },
  { at: T("Back") - 0.1, c: ["#9FD8FF", "#86CCFC"], hero: (v) => ({ x: 815, y: 1400 - hop(v, T("Earth") + 0.05, 0.45, 110), s: 0.72, mood: "oops", look: [-0.9, -0.2] }),
    draw: (v) => { const f = ramp(v, T("Back") - 0.1, T("Earth") + 0.05, (x) => x * x), st = mix(0.1, -0.16, ramp(v, T("gone") - 0.1, T("again", 2) + 0.05, io)); return <><path d="M-80 1420 Q480 1340 1160 1420 V1960 H-80 Z" fill="#5CC96B" {...K} strokeWidth={14} /><Boy v={v} x={410} y={mix(1330, 1420, f)} s={0.96} mood={v > T("gone") ? "shock" : "grin"} look={[0, 0.8]} stretch={st} sq={kick(v, T("Earth") + 0.05, 7) * 0.2} arms={[[[-166, -250], [-206, -260 - (1 - f) * 90]], [[166, -250], [206, -260 - (1 - f) * 90]]]} />{kick(v, T("Earth") + 0.05, 4) > 0.1 && <Burst v={v} x={410} y={1420} r={190} n={12} l={56} />}{v > T("gone") - 0.1 && <Arrow x={665} y={960 + wob(v, 12, 20)} r={90} s={1.3} c={HOT} />}</>; } },
];
void jit; void pop;
export const Zwicki02en = episode({ n: "02", words: words as Raw, mouth, last: ["#FFC933", "#FFB61A"], scenes: SCENES, script: `
*Why *are *you / *taller *in *the / !morning?
Between the bones / of your *spine
sit little *cushions, / like !sponges.
All *day, / your *weight
!squeezes / *water / out of them.
You / !shrink!
~At *night, / you lie !down,
~and they !soak / *it *up again.
By *morning, / you’re almost / an !inch !taller!
~In *space, / astronauts
~*grow up to / !two !inches.
Back on *Earth, / it’s !gone *again!
Pinch that / !heart!
Your body’s got / more !secrets.
!Follow *me!`,
  sfx: [["up", -0.3, 0.6], ["sparkle", 0.1, 0.4], ["boing", T("taller"), 0.5], ["sparkle", T("morning"), 0.4], ["squeak", T("little"), 0.35], ["sponge", T("sponges"), 0.6], ["boing", T("day"), 0.4], ["thud", T("weight"), 0.8], ["squeak", T("squeezes"), 0.5], ["sponge", T("water"), 0.75], ["sponge", T("them"), 0.5], ["down", T("shrink"), 0.7], ["snore", T("At"), 0.55], ["boing", T("lie"), 0.35], ["sponge", T("soak"), 0.75], ["sponge", T("again"), 0.5], ["up", T("almost"), 0.55], ["sparkle", T("inch"), 0.5], ["boing", T("taller", 2), 0.5], ["tingle", T("In", 2), 0.35], ["up", T("grow"), 0.6], ["sparkle", T("two"), 0.5], ["down", T("Back"), 0.4], ["thud", T("Earth") + 0.05, 1], ["down", T("gone"), 0.55], ["squeak", T("again", 2), 0.5]],
  hits: [[T("weight"), 0.35, 18], [T("shrink"), 0.35, 10], [T("Earth") + 0.05, 0.4, 24]], pops: [T("sponges"), T("water"), T("inch"), T("two")] });
export const Cover02en = cover(["Taller by", "morning?"], SCENES[0]);
