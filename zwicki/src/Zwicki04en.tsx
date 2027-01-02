import React from "react";
import mouth from "./zwicki-04-en-mouth.json";
import words from "./zwicki-04-en-words.json";
import { SKIN, io, pop, ramp } from "./wolli-kit";
import { HOT } from "./zwicki-kit";
import { Clock, K, Raw, YEL, Zzz, timer } from "./zwicki-parts";
import { Vessel, blend } from "./zwicki-stuff";
import { hop, mix } from "./Zwicki11scene";
import { Boy, Burst, Label, Mug2, No, Ouch, Pipe, Sc, Shade, Sparks, cover, episode, jit, kick, line, wob } from "./zwicki-boy";

/* Episode 4 in English: why does your foot fall asleep? */
const T = timer(words as Raw);
export const Stool = <><path d="M-120 -170 L-146 -4 M130 -170 L150 -4 M30 -170 L34 -14" {...line(44)} /><path d="M-120 -170 L-146 -4 M130 -170 L150 -4 M30 -170 L34 -14" {...line(25, "#B9692B")} /><rect x={-172} y={-196} width={350} height={44} rx={20} fill="#D98A3D" {...K} /></>;
/* q = 1 crossed, 0 both feet on the floor */
export const Sit: React.FC<{ v: number; q: number; mood: "shock" | "happy"; hands?: React.ComponentProps<typeof Boy>["hands"]; /* foot held further out, hands at the ankle */ big?: boolean }> = ({ v, q, mood, hands, big }) => <><Shade x={490} w={250} /><Boy v={v} x={500} y={1430} s={0.92} mood={mood} look={[-0.9, 0.8]} tilt={wob(v, 5, 3) - 5 * q} lean={wob(v, 5, 1)} hip={[10, -72]} shoe="#2F4B9B" behind={Stool} hands={hands} legUp={[false, q > 0.3]} legs={[[[-76, -186], [-70, -22], 0, -1], [[mix(70, 96, q), mix(-186, -186, q)], [mix(64, big ? -276 : -222, q), mix(-22, big ? -272 : -246, q) + jit(v, 3) * q], mix(0, 84, q), q > 0.5 ? -1 : 1]]} arms={[[[mix(-120, -150, q), -290 + 30 * (1 - q)], [mix(-120, big ? -150 : -168, q), mix(-190, big ? -232 : -262, q)]], [[mix(120, 90, q), mix(-250, -280, q)], [mix(124, big ? -92 : -116, q), mix(-190, big ? -196 : -214, q)]]]} /></>;
/* the sole of a big foot; numb 0..1 turns it grey */
export const Toes: React.FC<{ v: number; numb?: number; wig?: number; mood: "sleep" | "awake" | "happy" }> = ({ v, numb = 0, wig = 1, mood }) => { const C = blend(SKIN, "#AEB6C4", numb); return <g transform={`rotate(${wob(v, 6, 4 * wig)})`}>{[[-168, -196, 46], [-92, -250, 52], [-2, -276, 56], [94, -272, 62], [202, -236, 84]].map(([x, y, r], i) => <g key={i} transform={`rotate(${Math.sin(v * 15 + i * 1.3) * 13 * wig} ${x * 0.6} -60)`}><ellipse cx={x} cy={y} rx={r} ry={r * 1.22} fill={C} {...K} strokeWidth={13} /><ellipse cx={x} cy={y - r * 0.5} rx={r * 0.5} ry={r * 0.36} fill="#fff" opacity={0.8} /></g>)}<path d="M-206 -130 C-220 -250 250 -290 262 -120 C272 20 180 60 176 190 C172 330 -100 330 -110 190 C-116 70 -196 20 -206 -130 Z" fill={C} {...K} strokeWidth={14} /><Mug2 v={v} x={30} y={-60} s={1.3} mood={mood} look={[wob(v, 20), wob(v, 17)]} /></g>; };
const foot = (v: number, awake: number) => <g transform={`translate(${410 + jit(v, 9) * awake} ${1140 - hop(v, T("wakes") - 0.05, 0.4, 90)}) scale(1.02)`}><Toes v={v} numb={1 - awake} wig={awake ? 1 : 0.12} mood={awake ? "awake" : "sleep"} /></g>;
const SCENES: Sc[] = [
  { at: -9, c: ["#12DCCB", "#35EADB"], hero: (v) => ({ x: 808, blink: true, mood: "oops", left: [[[775, 1322], 1]], right: [[[930, 1290 + wob(v, 4, 8)], 1]], rot: wob(v, 4, 4) }),
    draw: (v) => <><Sit v={v} q={1} mood="shock" /><Sparks v={v} x={262} y={1200} r0={70} r1={190} n={12} s={1.2} /><Ouch v={v} x={505} y={815} w={275} s={1.8} /></> },
  { at: T("Bad") - 0.12, c: ["#FFD1DC", "#FFBFCE"], hero: (v) => ({ x: 790, s: 0.74, mood: v > T("Mostly") ? "sly" : "oops", look: [-0.8, -0.7], right: [[[930, 1150 + wob(v, 16, 30)], 1]] }),
    draw: (v) => <><g transform="translate(520 1040) scale(1.72)"><Vessel v={v} wide={0.55} speed={v > T("Mostly") ? 1.4 : 0.6} /></g><No v={v} at={T("not") - 0.05} x={480} y={1040} r={205} /></> },
  { at: T("You're") - 0.1, c: ["#C9BDFF", "#BAABFC"], hero: (v) => ({ x: 800, s: 0.78, mood: "oops", look: [-0.8, -0.8], sq: 0.05 + wob(v, 14, 0.05), left: [[[690, 1210 + jit(v, 5)], 1]], right: [[[905, 1160 + jit(v, 5)], 1]] }),
    draw: (v) => { const p = ramp(v, T("squashing") - 0.1, T("squashing") + 0.2, io), d = `M-60 1290 H${300} C${400} 1290 ${420} ${1290 + 82 * p} 520 ${1290 + 82 * p} S ${640} 1290 740 1290 H1140`; return <>
      <Pipe d={d} w={130 - p * 14} c={YEL} /><path d={d} {...line(24, "#FFF3A8")} transform="translate(0 -30)" opacity={0.8} />
      {[0, 1, 2, 3].map((i) => { const t0 = T("signals") - 1 + i * 0.26, x = mix(-120, 400 - i * 92, ramp(v, t0, t0 + 0.55)); return v > t0 && <g key={i} transform={`translate(${x + jit(v + i, 4)} ${1290 - (i ? 0 : -14)}) scale(${1 + kick(v, T("stuck"), 6) * 0.25})`}><circle r={46} fill="#fff" {...K} /><path d="M6 -32 L-18 4 H-2 L-8 32 L18 -6 H4 Z" fill={HOT} {...K} strokeWidth={6} /></g>; })}
      <g transform={`translate(0 ${mix(-420, 0, p) + wob(v, 12, 5)})`}><Pipe d="M1190 820 L560 1190 L-120 720" w={226} c={SKIN} o={13} /><Pipe d="M1190 820 L840 1024" w={270} c="#3C6FD1" o={13} /><path d="M520 1216 q46 26 96 -8" {...line(13, "#D99C74")} /></g>
      {v < T("signals") - 1 && <Mug2 v={v} x={210} y={1270} s={0.92} mood="pain" />}<Label v={v} at={T("nerve") - 0.05} x={270} y={1406} f={50} t="Nerve" bg={YEL} to={T("its") - 0.1} /><Label v={v} at={T("stuck") - 0.05} x={262} y={945} t="STUCK!" bg={HOT} c="#fff" rot={-6} f={66} /></>; } },
  { at: T("your", 3) - 0.1, c: ["#B9C4E8", "#A9B6E0"], hero: (v) => ({ x: 838, y: 1430, s: 0.72, mood: "sly", look: [-0.9, -0.4], left: [[[672 - Math.max(0, wob(v, 12, 44)), 1090], 1]], pinch: 0.9 }),
    draw: (v) => <><Shade x={420} w={200} />{foot(v, 0)}<Zzz v={v} x={760} y={960} c="#fff" /><Zzz v={v + 0.5} x={250} y={880} c="#fff" /></> },
  { at: T("Stand") - 0.1, c: ["#FF9F2E", "#FFAF45"], hero: (v) => ({ x: 822, y: 1430 - Math.abs(wob(v, 13, 70)), s: 0.72, mood: "oops", look: [-0.5, -0.9], kick: Math.sin(v * 30), rot: jit(v, 6) * ramp(v, T("fires"), T("fires") + 0.2), left: [[[690, 1130], v > T("fires") ? 1 : 0]], right: [[[925, 1110], v > T("fires") ? 1 : 0]] }),
    draw: (v) => { const w = v > T("wakes") ? 1 : 0, f = v > T("fires") - 0.05; return <><Shade x={420} w={200} />{f && <Burst v={v} x={440} y={1070} r={350} c="#fff" n={18} l={70} />}{foot(v, w)}<Sparks v={v * 1.3} x={440} y={1080} r0={250} r1={520} n={18} s={1.75} k={f ? 1 : 0} /></>; } },
  { at: T("What") - 0.1, c: ["#A6E8C6", "#8FDEB4"], hero: (v) => ({ x: 808, look: [-0.9, -0.2], rot: wob(v, 4, 3), left: [[[680, 1250 + wob(v, 9, 12)], v > T("Uncross") - 0.2 ? 1 : 0]], right: [[[930, 1170 + wob(v, 11, 16)], 1]] }),
    draw: (v) => { const q = 1 - ramp(v, T("Uncross") + 0.05, T("Uncross") + 0.45, io); return <><Sit v={v} q={q} mood={q > 0.5 ? "shock" : "happy"} /><Sparks v={v} x={262} y={1200} r0={70} r1={180} n={9} s={1.1} k={q} /></>; } },
  { at: T("wiggle") - 0.12, c: ["#FFE08A", "#FFD56B"], hero: (v) => ({ x: 800, s: 0.74, mood: "grin", look: [-0.7, -0.8], left: [[[730, 1120], v > T("give") ? 1 : 0]], right: [[[860, 1120], v > T("give") ? 1 : 0]], rot: wob(v, 8, 4) }),
    draw: (v) => <><Shade x={400} w={200} /><g transform="translate(390 1150) scale(0.98)"><Toes v={v} mood="happy" /></g></>, top: (v) => <g transform={`translate(796 ${985 + wob(v, 9, 7)}) scale(${pop(v, T("give") - 0.05, 10) * 1.45})`}><Clock k={ramp(v, T("give"), T("minute") + 0.55, (x) => x)} /></g> },
];
export const Zwicki04en = episode({ n: "04", words: words as Raw, mouth, last: ["#FFC933", "#FFB61A"], scenes: SCENES, script: `
*Why *does *your / *foot *fall / !asleep?
Bad *blood / !flow?
Mostly / !not!
You’re !squashing / a *nerve.
Cross your / *legs,
and its *signals / get !stuck.
Your foot / goes !numb.
Stand *up, / and the nerve / !wakes !up!
It *fires / !wildly / in all directions.
That’s the / !tingling!
What / !helps?
!Uncross / your *legs,
!wiggle / your *toes,
and give it / a !minute.
Pinch that / !heart!
Your body’s got / more !secrets.
!Follow *me!`,
  sfx: [["tingle", -0.3, 0.3], ["zap", -0.25, 0.4], ["exhale", 0.5, 0.3], ["sponge", T("blood"), 0.3], ["wrong", T("not") - 0.05, 0.4], ["thud", T("squashing") + 0.1, 0.8], ["squeak", T("squashing") + 0.15, 0.55], ["zap", T("signals") - 0.2, 0.25], ["hammer", T("signals") + 0.1, 0.35], ["thud", T("stuck"), 0.6], ["snore", T("your", 3) - 0.05, 0.65], ["boing", T("wakes"), 0.6], ["zap", T("up", 2), 0.5], ["tingle", T("fires") - 0.1, 0.4], ["zap", T("fires"), 0.6], ["zap", T("wildly"), 0.5], ["zap", T("directions"), 0.5], ["tingle", T("That's"), 0.35], ["zap", T("tingling") + 0.1, 0.5], ["down", T("Uncross"), 0.25], ["thud", T("Uncross") + 0.42, 0.55], ["squeak", T("wiggle"), 0.45], ["boing", T("toes"), 0.4], ["hammer", T("give") + 0.2, 0.3]],
  hits: [[T("not") - 0.05, 0.35, 16], [T("squashing") + 0.1, 0.4, 20], [T("stuck"), 0.3, 12], [T("fires"), 1.6, 12], [T("tingling"), 0.4, 14]], pops: [T("nerve"), T("stuck"), T("give")] });
export const Cover04en = cover(["Foot", "asleep?"], SCENES[0]);
