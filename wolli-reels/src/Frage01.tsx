import React from "react";
import { Easing, interpolate } from "remotion";
import mouth from "./frage-mouth.json";
import { At, BONE, Bubble, CX, Chip, Cross, Dot, FLUID, LIME, LINE, RED, Reel, SHAPE, SKIN, Scene, Tube, clamp, hopTo, io, mix, pop, ramp, rnd, win, type Plan, type Pt, type Reach, type Spot } from "./wolli-kit";

/* Wolli erklärt 01: Warum knacken deine Gelenke? Wolli stands next to the graphics and takes part. */
const LOGO = 30.2, SECONDS = 34, S = 50;
export const FRAMES_01 = SECONDS * 30;
const inQ = Easing.in(Easing.cubic);
const L = 205, R = 800;
const gapAt = (v: number) => interpolate(v, [10.9, 12.4, 13.84, 13.94], [30, 76, 80, 96], { ...clamp, easing: io });
/* the joint while Wolli pulls: the right bone is held by a vice, so only the left one moves */
const JS = 0.9, JY = 1045, jointX = (v: number) => 690 - ((gapAt(v) - 30) / 2) * JS, boneEnd = (v: number) => jointX(v) - (327 + gapAt(v) / 2) * JS;
const stage = (v: number): Spot => {
  const p = hopTo(v, CX, [[1.85, 2.35, R], [5.72, 6.2, L], [14.4, 14.9, R], [23.55, 24.05, 195], [29.9, 30.35, CX + 48]]);
  const pull = ramp(v, 10.75, 11.1, io) * (1 - ramp(v, 13.84, 13.95)), back = ramp(v, 13.84, 14.0) * (1 - ramp(v, 14.2, 14.4, io));
  return { ...p, x: p.x - (boneEnd(10) - boneEnd(v)) * (v < 14.4 ? 1 : 0) * (v > 10 ? 1 : 0), lean: -9 * pull - 9 * back };
};
const lens = (v: number): Pt => [640 + Math.sin(v * 5) * 16 * (1 - ramp(v, 27.3, 27.5)), 985 + Math.cos(v * 4) * 8 * (1 - ramp(v, 27.3, 27.5))];
const reach = (v: number): Reach[] => { const [lx, ly] = lens(v); return [
  ...([-1, 1] as const).map((side) => ({ side, x: CX + side * 139, y: 1072, k: 1 - ramp(v, 1.75, 1.95, io) })), // opening: covers his ears
  { side: -1, x: 640, y: 1090, k: win(v, 2.9, 4.6) }, // grinding joint
  { side: 1, x: 455, y: 1085 + Math.sin(v * 5) * 10, k: win(v, 6.5, 8.1) }, // gas
  { side: 1, x: 395, y: 1030, k: win(v, 8.9, 9.9) }, // fluid
  { side: 1, x: boneEnd(v) + 34, y: JY + 6, k: win(v, 10.15, 13.8, 0.14) }, // grips and pulls the bone
  { side: -1, x: 575, y: 1060 + Math.sin(v * 6) * 6, k: win(v, 15.5, 17.3) }, // clock
  { side: -1, x: 600, y: 1075 + Math.sin(v * 5) * 8, k: win(v, 18.9, 21.0) }, // hands
  { side: 1, x: lx - 208 * 0.92, y: ly + 208 * 0.92, k: win(v, 26.1, 27.45, 0.25) }, // holds the magnifier
]; };
const plan: Plan = {
  seconds: SECONDS, logoAt: LOGO, vo: "frage-vo.mp3", mouth: mouth as number[], textDrop: 12, compact: true, stage, reach,
  poses: [[-1, "side"], [4.9, "no"], [5.8, "side"], [13.95, "fling"], [14.5, "side"], [22.3, "cheer"], [23.4, "side"], [28.7, "cheer"], [29.8, "side"], [30.3, "wave"]],
  blinks: [4.3, 7.0, 9.4, 15.2, 18.2, 20.6, 24.4, 27.0, 29.4, 32.2], worry: [[2.4, 4.85], [23.8, 26.1]], mood: [[-1, 1.9, "shock"]], strain: [[0.5, 0.72], [1.15, 1.35], [1.55, 1.75], [10.9, 13.84]],
  jumps: [[13.84, 0.5, 42], [22.3, 0.4, 24]],
  whoosh: [1.85, 5.75, 8.35, 14.45, 17.6, 23.6, 27.45, 30.0], pops: [4.9, 7.88, 12.3, 16.48, 22.35, 22.55, 26.64],
  cracks: [[0, 0.4], [0.5, 0.45], [1.15, 0.3], [1.55, 0.3], [13.84, 0.75], [18.6, 0.22], [19.25, 0.22], [19.9, 0.22], [20.5, 0.22]], hits: [[0.5, 0.25, 7, 0.02], [4.9, 0.3, 10, 0.03], [13.84, 0.4, 20, 0.05]],
  source: [{ from: 18.3, to: 23.6, text: "Selbstversuch: D. Unger, 1998", dx: -130 }],
  phrases: [
  { from: -1, to: 1.95, gap: 16, lines: [{ size: 66, words: [["Warum", -1], ["knacken", -1, "b"], ["deine", -1]] }, { size: 112, words: [["GELENKE?", -1, "r"]] }] },
  { from: 1.95, to: 4.86, lines: [{ size: S, words: [["Viele", 2], ["denken:", 2.32], ["da", 3.04], ["reibt", 3.16]] }, { size: 92, words: [["KNOCHEN", 3.52, "b"]] }, { size: 92, words: [["AUF", 3.92, "b"], ["KNOCHEN", 4.12, "r"]] }] },
  { from: 4.86, to: 5.72, lines: [{ size: 168, words: [["FALSCH!", 4.88, "r"]] }] },
  { from: 5.72, to: 8.31, lines: [{ size: S, words: [["Beim", 5.73], ["typischen", 6.04]] }, { size: 82, words: [["Fingerknacken", 6.4, "b"]] }, { size: 100, words: [["ist", 7.2], ["es", 7.4], ["GAS.", 7.88, "r"]] }] },
  { from: 8.31, to: 10.15, lines: [{ size: S, words: [["In", 8.32], ["deinem", 8.44], ["Gelenk", 8.72], ["ist", 9.04]] }, { size: 104, words: [["Flüssigkeit.", 9.2, "r"]] }] },
  { from: 10.15, to: 11.27, lines: [{ size: S, words: [["Ziehst", 10.16], ["du", 10.37], ["es", 10.48]] }, { size: 100, words: [["auseinander,", 10.68, "b"]] }] },
  { from: 11.27, to: 13.53, lines: [{ size: S, words: [["entsteht", 11.28], ["blitzschnell", 11.72], ["eine", 12.32]] }, { size: 132, words: [["Gasblase.", 12.56, "r"]] }] },
  { from: 13.53, to: 14.62, lines: [{ size: S, words: [["Und", 13.54], ["es", 13.68]] }, { size: 156, words: [["KNACKT!", 13.84, "r"]] }] },
  { from: 14.62, to: 17.66, lines: [{ size: S, words: [["Danach", 14.64], ["ist", 15.04], ["erst", 15.16], ["mal", 15.36]] }, { size: 92, words: [["Pause:", 15.52, "b"]] }, { size: 98, words: [["rund", 16.21], ["20 Minuten.", 16.48, "r"]] }] },
  { from: 17.66, to: 21.1, lines: [{ size: S, words: [["Ein", 17.68], ["Arzt", 17.92], ["hat", 18.24]] }, { size: 84, words: [["50 Jahre", 18.44, "b"], ["lang", 19.2]] }, { size: 80, words: [["nur", 19.39], ["an", 19.52], ["einer Hand", 19.76, "r"]] }, { size: S, words: [["geknackt.", 20.32]] }] },
  { from: 21.1, to: 23.73, lines: [{ size: 96, words: [["Arthrose?", 21.12, "b"]] }, { size: 96, words: [["In", 22.08], ["KEINER", 22.32, "r"]] }, { size: S, words: [["der", 22.64], ["beiden", 22.76], ["Hände!", 23.25]] }] },
  { from: 23.73, to: 26.14, lines: [{ size: 90, words: [["Tut", 23.75], ["es", 23.92], ["weh,", 24.08, "r"]] }, { size: S, words: [["oder", 24.69], ["wird", 24.85], ["das", 25.04], ["Gelenk", 25.2]] }, { size: 96, words: [["dick?", 25.7, "r"]] }] },
  { from: 26.14, to: 27.53, lines: [{ size: S, words: [["Dann", 26.16], ["lass", 26.32], ["es", 26.48]] }, { size: 132, words: [["abklären.", 26.64, "b"]] }] },
  { from: 27.53, to: 30.1, lines: [{ size: S, words: [["Bei", 27.55], ["anhaltenden", 27.72], ["Beschwerden", 28.24]] }, { size: 96, words: [["helfen wir dir", 28.77, "b"]] }, { size: 96, words: [["gerne weiter.", 29.36, "r"]] }] },
  ],
};

/* ================= the joint ================= */
const Bone: React.FC<{ side: 1 | -1; gap: number; red?: number }> = ({ side, gap, red = 0 }) => (
  <g transform={`translate(${(side * gap) / 2} 0) scale(${-side} 1)`}>
    <path d="M-310 -40 L-150 -40 C-115 -40 -112 -84 -68 -84 C-20 -84 0 -46 0 0 C0 46 -20 84 -68 84 C-112 84 -115 40 -150 40 L-310 40 Q-327 40 -327 24 L-327 -24 Q-327 -40 -310 -40 Z" fill={BONE} stroke={LINE} strokeWidth={10} strokeLinejoin="round" />
    <path d="M-38 -74 C-10 -60 -2 -30 -2 0 C-2 30 -10 60 -38 74 C-22 40 -22 -40 -38 -74 Z" fill={red > 0 ? RED : "#9CCBE6"} opacity={red > 0 ? red : 1} />
    <path d="M-300 -20 L-165 -20" stroke="#fff" strokeWidth={9} opacity={0.6} strokeLinecap="round" />
  </g>
);
const Joint: React.FC<{ v: number }> = ({ v }) => {
  const grind = v < 5.8;
  const gap = grind ? 4 : v < 23.7 ? gapAt(v) : 30;
  const sick = v > 23.7;
  const rub = grind && v > 3.2 && v < 4.85 ? Math.sin(v * 26) * 13 : 0;
  const fluid = grind ? 0 : sick ? 1 : ramp(v, 9.0, 10.0, io);
  const pain = sick ? 0.55 + 0.35 * Math.sin(v * 9) : 0;
  const swell = sick ? 1 + 0.32 * ramp(v, 25.1, 25.9, io) : 1;
  const bub = pop(v, 12.3, 9) * 46;
  return <g>
    {sick && <ellipse rx={190 * swell} ry={134 * swell} fill={RED} opacity={pain * 0.4} />}
    {!grind && <ellipse rx={(118 + gap / 2) * swell} ry={124 * swell} fill={sick ? "#F58A80" : FLUID} fillOpacity={0.24} stroke={sick ? "#FF9C93" : "#8FE0FA"} strokeWidth={7} />}
    {!grind && <clipPath id="cap"><rect x={-240} y={170 - 340 * fluid} width={480} height={360} /></clipPath>}
    {!grind && <g clipPath="url(#cap)"><ellipse rx={(114 + gap / 2) * swell} ry={120 * swell} fill={sick ? "#F2665C" : FLUID} opacity={0.72} /></g>}
    <g transform={`translate(0 ${rub})`}><Bone side={-1} gap={gap} red={grind || sick ? 0.9 : 0} /></g>
    <g transform={`translate(0 ${-rub})`}><Bone side={1} gap={gap} red={grind || sick ? 0.9 : 0} /></g>
    {!grind && !sick && <Bubble x={0} y={0} r={bub} />}
    {!grind && !sick && v > 12.3 && [0, 1, 2, 3].map((i) => <Bubble key={i} x={(rnd(i) - 0.5) * 60} y={(i % 2 ? 1 : -1) * (62 + rnd(i, 2) * 30)} r={pop(v, 12.45 + i * 0.1) * (7 + rnd(i, 3) * 7)} />)}
    {grind && rub !== 0 && [0, 1, 2, 3, 4, 5].map((i) => { const k = (v * 3 + i / 6) % 1, a = (i / 6) * Math.PI * 2 + 0.5; return <path key={i} d={`M${Math.cos(a) * (100 + k * 50)} ${Math.sin(a) * (110 + k * 30)} l${Math.cos(a) * 22} ${Math.sin(a) * 22}`} stroke={RED} strokeWidth={9} strokeLinecap="round" opacity={1 - k} />; })}
  </g>;
};
/* ================= hands ================= */
const Hand: React.FC<{ flip?: boolean; bend?: number }> = ({ flip, bend = 0 }) => {
  const f = [[-54, -26, -66, -112], [-18, -34, -21, -142], [18, -34, 22, -134], [53, -24, 64, -100]];
  const lines = [...f.map(([a, b, c, d], i) => `M${a} ${b} L${c + (i === 1 ? bend : 0)} ${d + Math.abs(i === 1 ? bend * 0.6 : 0)}`), "M52 52 L112 2"];
  return <g transform={flip ? "scale(-1 1)" : undefined} strokeLinecap="round" fill="none">
    {lines.map((d) => <path key={d} d={d} stroke={LINE} strokeWidth={50} />)}
    <rect x={-76} y={-46} width={152} height={144} rx={46} fill={SKIN} stroke={LINE} strokeWidth={18} />
    {lines.map((d) => <path key={"f" + d} d={d} stroke={SKIN} strokeWidth={32} />)}
    <rect x={-70} y={-40} width={140} height={132} rx={42} fill={SKIN} />
    <path d="M-38 22 Q0 40 34 20" stroke="#D99C74" strokeWidth={6} />
  </g>;
};
const Hands: React.FC<{ v: number }> = ({ v }) => {
  const year = Math.round(interpolate(v, [18.35, 20.9], [1, 50], clamp));
  const cracking = v > 18.3 && v < 21.0, beat = (v * 3.2) % 1;
  const ok = (i: number) => pop(v, 22.35 + i * 0.2, 9);
  return <>{[-1, 1].map((side, i) => {
    const s = pop(v, i ? 17.95 : 17.8, 12);
    return <g key={side} transform={`translate(${side * 172} 0) scale(${1.05 * s})`}>
      <Hand flip={side > 0} bend={!i && cracking ? Math.sin(beat * Math.PI) * 26 : 0} />
      {!i && cracking && [-60, -25, 10].map((a) => <path key={a} d={`M${-21 + Math.sin((a * Math.PI) / 180) * 42} ${-142 - Math.cos((a * Math.PI) / 180) * 42} l${Math.sin((a * Math.PI) / 180) * 24} ${-Math.cos((a * Math.PI) / 180) * 24}`} stroke={RED} strokeWidth={9} strokeLinecap="round" opacity={1 - beat} />)}
      <Chip x={0} y={148} s={pop(v, 18.4 + i * 0.95)} text={i ? "nie" : `Jahr ${year}`} bg={i ? "#fff" : RED} color={i ? LINE : "#fff"} />
      <g transform={`translate(0 26) scale(${ok(i)})`}><circle r={52} fill={LIME} stroke={LINE} strokeWidth={9} /><path d="M-22 2 L-6 19 L24 -16" stroke={LINE} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
    </g>;
  })}</>;
};

const BURST = Array.from({ length: 32 }, (_, i) => { const a = (i / 32) * Math.PI * 2, r = i % 2 ? 0.74 : 0.93 + rnd(i) * 0.07; return `${i ? "L" : "M"}${(Math.cos(a) * 520 * r).toFixed(0)} ${(Math.sin(a) * 385 * r).toFixed(0)}`; }).join("") + "Z";
const LENS = SHAPE.lens.map(([x, y]) => [-x, y] as Pt); // handle points to Wolli
const hero = (v: number) => {
  const show = (a: number, b: number) => v >= a && v < b;
  return <Scene>
    {/* opening: comic burst, two giant hands crack their fingers */}
    {show(-1, 2.15) && (() => { const o = 1 - ramp(v, 1.85, 2.1, inQ), t = (v + 0.2) * 2.4; return <>
      <At x={CX} y={985} s={o * (1 + 0.03 * Math.sin(v * 15))}><path d={BURST} fill="#C41F2C" stroke={LINE} strokeWidth={13} strokeLinejoin="round" /><path d={BURST} transform="scale(0.8)" fill="#F4A52B" /></At>
      {([-1, 1] as const).map((side, i) => { const q = (t + i * 0.5) % 1, bend = Math.sin(Math.min(1, q * 1.6) * Math.PI) * 34; return <At key={side} x={CX + side * 335} y={975 + Math.sin(v * 22 + i) * 3} s={1.58 * o} rot={side * (5 - bend * 0.12)}>
        <Hand flip={side > 0} bend={bend} />
        {[-62, -36, -10, 16, 42].map((a) => { const c = Math.cos((a * Math.PI) / 180), n = Math.sin((a * Math.PI) / 180), r = 48 + q * 22; return <path key={a} d={`M${side * 21 + n * r} ${-142 - c * r} l${n * 26} ${-c * 26}`} stroke="#fff" strokeWidth={11} strokeLinecap="round" opacity={1 - q * 0.9} />; })}
      </At>; })}</>; })()}
    {/* bone on bone */}
    {show(2.1, 5.95) && <g><At x={315} y={1020} s={0.95 * pop(v, 2.15, 18) * (1 - ramp(v, 5.65, 5.9, inQ))}><Joint v={v} /><Cross v={v} at={4.9} /></At></g>}
    {/* a question mark made of gas */}
    {show(5.9, 8.75) && <At x={695} y={975} s={1.4}>{[...Array(32)].map((_, i) => {
      const q = i < 29 ? SHAPE.q[Math.round((i / 28) * 89)] : ([(i - 30) * 16, 156 + (i % 2) * 12] as Pt);
      const k = ramp(v, 6.1 + i * 0.03, 6.85 + i * 0.03), out = ramp(v, 8.15 + rnd(i) * 0.1, 8.5, Easing.in(Easing.quad)), sx = (rnd(i, 2) - 0.5) * 330, sy = 230 + rnd(i, 3) * 40;
      return <g key={i} opacity={Math.min(1, k * 3) * (1 - out)}><Bubble x={sx + (q[0] - sx) * k + Math.sin(v * 4 + i) * 4} y={Math.min(190, sy + (q[1] - sy) * k) - out * 60 + Math.cos(v * 3 + i * 2) * 4} r={(17 + rnd(i, 4) * 15) * (v > 7.85 ? 1 + 0.18 * (1 - ramp(v, 7.9, 8.2)) : 1)} /></g>;
    })}</At>}
    {/* fluid, pull, crack */}
    {show(8.4, 14.65) && (() => { const s = pop(v, 8.45, 22) * (1 - ramp(v, 14.3, 14.55, inQ)), vice = ramp(v, 9.9, 10.2) * (1 - ramp(v, 14.3, 14.5, inQ)); return <>
      {vice > 0 && <g transform={`translate(0 ${(1 - vice) * 260})`} opacity={vice}><rect x={942} y={1050} width={46} height={336} fill="#5B6675" stroke={LINE} strokeWidth={10} /><rect x={910} y={1362} width={108} height={30} rx={10} fill="#3E4754" stroke={LINE} strokeWidth={10} /></g>}
      <At x={jointX(v)} y={JY} s={JS * s}><Joint v={v} /></At>
      {vice > 0 && <g opacity={vice}><rect x={931} y={JY - 66} width={68} height={132} rx={14} fill="#8A96A6" stroke={LINE} strokeWidth={10} /><circle cx={965} cy={JY} r={15} fill="#3E4754" stroke={LINE} strokeWidth={6} /></g>}</>; })()}
    {show(13.84, 14.55) && <At x={jointX(v)} y={JY}><g opacity={1 - ramp(v, 14.2, 14.55)}>{[...Array(14)].map((_, i) => { const a = (i / 14) * Math.PI * 2, k = ramp(v, 13.84, 14.25), r = 130 + k * (i % 2 ? 90 : 60); return Math.abs(Math.sin(a)) > 0.4 && <path key={i} d={`M${Math.cos(a) * r * 1.2} ${Math.sin(a) * r} l${Math.cos(a) * 54 * (1 - k * 0.5)} ${Math.sin(a) * 46 * (1 - k * 0.5)}`} stroke={i % 2 ? RED : "#fff"} strokeWidth={17} strokeLinecap="round" />; })}</g></At>}
    {/* question mark -> timer */}
    {show(14.6, 17.8) && (() => {
      const k = ramp(v, 15.0, 15.45, io), sweep = ramp(v, 16.1, 17.2, io) * 120, h = (d: number, r: number) => `${Math.sin((d * Math.PI) / 180) * r} ${-Math.cos((d * Math.PI) / 180) * r}`;
      return <At x={310} y={1000} s={1.35 * pop(v, 14.72, 14) * (1 - ramp(v, 17.5, 17.75, inQ))}>
        <circle r={165} fill="#fff" opacity={ramp(k, 0.88, 1)} />
        {sweep > 1 && <path d={`M0 0 L0 -138 A138 138 0 0 1 ${h(sweep, 138)} Z`} fill={LIME} />}
        {k > 0.95 && [...Array(12)].map((_, i) => <path key={i} d={`M${h(i * 30, 112)} L${h(i * 30, 130)}`} stroke={LINE} strokeWidth={i % 3 ? 6 : 11} strokeLinecap="round" />)}
        <Tube pts={mix(SHAPE.q, SHAPE.ring, k)} color={RED} w={52 - 16 * k} /><Dot s={1 - ramp(v, 14.95, 15.15)} color={RED} />
        {k > 0.95 && <><path d={`M0 0 L${h(sweep, 102)}`} stroke={LINE} strokeWidth={14} strokeLinecap="round" /><circle r={14} fill={LINE} /></>}
      </At>; })()}
    {show(17.75, 23.75) && <g opacity={1 - ramp(v, 23.5, 23.7)}><At x={300} y={1010}><Hands v={v} /></At></g>}
    {show(23.7, 27.7) && <At x={665} y={1000} s={0.95 * pop(v, 23.9, 22) * (1 - ramp(v, 27.3, 27.55, inQ))}><Joint v={Math.max(v, 23.71)} /></At>}
  </Scene>;
};
/* magnifier -> tick; drawn behind Wolli's hand but over the joint */
const glass = (v: number) => { if (v < 26.0 || v > 30.1) return null; const inn = ramp(v, 26.05, 26.4), k = ramp(v, 27.5, 27.95, io), [x, y] = lens(v);
  return <Scene><g opacity={inn}><At x={x - (1 - inn) * 260} y={y + (1 - inn) * 120} s={(1 - ramp(v, 29.7, 29.95, inQ)) * (0.92 + 0.53 * k)}><circle r={120} fill="#DDF4FF" opacity={0.28 * (1 - ramp(k, 0, 0.12))} /><Tube pts={mix(LENS, SHAPE.check, k)} color={k > 0.5 ? LIME : RED} w={36 + 14 * k} /></At></g></Scene>; };
/* Wolli plays the doctor */
const mirror = (v: number) => { const d = pop(v, 17.72, 12) * (1 - ramp(v, 23.5, 23.7)); return d < 0.01 ? null : <g>
  <path d="M-138 -84 Q0 -104 138 -84" stroke={LINE} strokeWidth={26} fill="none" opacity={Math.min(1, d)} />
  <g transform={`translate(0 -98) scale(${d})`}><circle r={34} fill="#E8EEF4" stroke={LINE} strokeWidth={8} /><circle r={9} fill={LINE} /><path d="M-18 -10 Q-12 -20 -2 -22" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" /></g></g>; };
export const Frage01: React.FC<{ guides?: boolean }> = ({ guides }) => <Reel plan={plan} guides={guides} hero={(v) => <>{hero(v)}{glass(v)}</>} gear={mirror} />;
