import React from "react";
import { Easing } from "remotion";
import mouth from "./frage-02-mouth.json";
import { At, BONE, CX, Chip, Cross, Dot, FLUID, FONT, LIME, LINE, RED, Reel, SHAPE, Scene, Tube, arc, hopTo, io, mix, pop, ramp, resample, rnd, win, type Plan, type Reach, type Spot } from "./wolli-kit";

/* Wolli erklärt 02: Warum bist du morgens größer als abends? */
const T = { logo: 29.3, seconds: 33.2 };
export const FRAMES_02 = Math.round(T.seconds * 30);
const S = 50;
const L = 175, R = 800; // left and right spot
const SP = { x: 625, s: 1.3, y: 1382 - 185 * 1.3 }; // spine, stands on the ground
/* Wolli himself is the weight: he hops onto the spine and presses the water out */
const stage = (v: number): Spot => {
  const p = hopTo(v, CX, [[2.45, 2.95, R], [5.85, 6.3, L], [22.25, 22.75, R], [29.0, 29.45, CX]]);
  const on = ramp(v, 12.3, 12.75, io) * (1 - ramp(v, 14.5, 14.95, io)), air = on > 0 && on < 1 ? Math.sin(on * Math.PI) * 45 : 0;
  const top = SP.y + stackTop(discH(v)) * SP.s - 244, bounce = on === 1 ? Math.abs(Math.sin((v - 12.75) * 7)) * 12 : 0;
  if (v < 2.45) { const d = tall(v); return { x: CX, y: p.y - d * 0.92, feet: [{ dy: d, rot: 0 }, { dy: d, rot: 0 }] }; }
  const space = win(v, 16.75, 22.0, 0.35);
  return { x: p.x + (SP.x - p.x) * on + (42 + Math.sin(v * 1.1) * 8) * space, y: p.y + (top - p.y) * on - air - bounce - (62 + Math.sin(v * 1.9) * 26) * space, lean: Math.sin(v * 1.4) * 9 * space,
    feet: space > 0 ? [{ dy: Math.sin(v * 3) * 9 * space, rot: 12 * space }, { dy: -Math.sin(v * 3) * 9 * space, rot: -12 * space }] : p.feet };
};
/* opening: the legs are a bit longer in the morning than in the evening */
const tall = (v: number) => (32 - 50 * ramp(v, 1.3, 1.95, io)) * (1 - ramp(v, 2.25, 2.42, io));
const reach = (v: number): Reach[] => [
  { side: 1, x: 404, y: 1138, k: win(v, 6.35, 7.85) }, // holds the ruler
  { side: 1, x: 432, y: 1185 + Math.sin(v * 5) * 8, k: win(v, 9.2, 10.9) }, // discs
  { side: 1, x: 440, y: 1140, k: win(v, 11.2, 12.1) }, // squeezes the sponge
  { side: 1, x: 432, y: 1120 + Math.sin(v * 5) * 10, k: win(v, 15.2, 16.3) },
];
const plan: Plan = {
  seconds: T.seconds, logoAt: T.logo, vo: "frage-02-vo.mp3", mouth: mouth as number[], textDrop: 12, compact: true, stage, reach,
  poses: [[-1, "side"], [5.22, "no"], [6.0, "side"], [12.5, "cheer"], [13.0, "side"], [14.9, "side"], [17.0, "cheer"], [22.3, "side"], [24.1, "cheer"], [24.5, "side"], [25.05, "cheer"], [25.45, "side"], [25.95, "cheer"], [26.6, "side"], [27.8, "cheer"], [28.9, "side"], [29.4, "wave"]],
  blinks: [1.6, 4.5, 7.4, 9.9, 12.0, 15.1, 18.3, 21.0, 23.3, 27.0, 28.9, 31.6], worry: [[3.1, 5.1], [13.0, 14.5]],
  jumps: [[24.05, 0.45, 30], [25.0, 0.45, 30], [25.95, 0.45, 30]],
  whoosh: [2.6, 6.0, 8.05, 16.5, 22.25, 26.45, 29.15], pops: [1.9, 3.0, 5.2, 7.12, 9.48, 11.28, 13.76, 15.92, 20.84, 24.05, 25.05],
  hits: [[5.2, 0.3, 10, 0.03], [20.84, 0.25, 0, 0.03]],
  source: [{ from: 6.4, to: 8.1, text: "Im Schnitt 19 mm: Tyrrell u. a., 1985", dx: 130 }, { from: 19.2, to: 22.3, text: "Quelle: NASA" }],
  phrases: [
    { from: -1, to: 2.6, gap: 12, lines: [{ size: S, words: [["Warum bist du morgens", -1]] }, { size: 116, words: [["größer", -1, "b"]] }, { size: S, words: [["als abends?", -1]] }] },
    { from: 2.6, to: 5.18, lines: [{ size: S, words: [["Viele", 2.64], ["denken:", 2.96], ["das", 3.6], ["ist", 3.84], ["doch", 4.04]] }, { size: 126, words: [["Einbildung.", 4.24, "b"]] }] },
    { from: 5.18, to: 6.03, lines: [{ size: 168, words: [["FALSCH!", 5.2, "r"]] }] },
    { from: 6.03, to: 8.09, lines: [{ size: 92, words: [["Es", 6.05], ["sind", 6.16], ["1 bis 2", 6.48, "b"]] }, { size: 120, words: [["Zentimeter.", 7.12, "r"]] }] },
    { from: 8.09, to: 10.42, lines: [{ size: S, words: [["Zwischen", 8.11], ["deinen", 8.44], ["Wirbeln", 8.72], ["sitzen", 9.12]] }, { size: 102, words: [["Bandscheiben.", 9.48, "r"]] }] },
    { from: 10.42, to: 12.12, lines: [{ size: S, words: [["Die", 10.44], ["sind", 10.52], ["wie", 10.8], ["kleine", 10.96]] }, { size: 116, words: [["Schwämme.", 11.28, "b"]] }] },
    { from: 12.12, to: 14.6, lines: [{ size: S, words: [["Tagsüber", 12.16], ["drückt", 12.64], ["dein", 12.93], ["Gewicht", 13.09]] }, { size: 98, words: [["Wasser", 13.44, "b"], ["heraus.", 13.76, "r"]] }] },
    { from: 14.6, to: 16.55, lines: [{ size: S, words: [["Nachts", 14.64], ["saugen", 15.04], ["sie", 15.36], ["sich", 15.49]] }, { size: 112, words: [["wieder", 15.68, "b"], ["voll.", 15.92, "r"]] }] },
    { from: 16.55, to: 17.72, lines: [{ size: S, words: [["Und", 16.61], ["im", 16.72]] }, { size: 156, words: [["Weltall?", 16.84, "b"]] }] },
    { from: 17.72, to: 19.13, lines: [{ size: S, words: [["Da", 17.76], ["drückt", 17.88], ["fast", 18.16]] }, { size: 156, words: [["nichts.", 18.48, "r"]] }] },
    { from: 19.13, to: 22.32, lines: [{ size: 88, words: [["Astronauten", 19.16, "b"]] }, { size: S, words: [["wachsen", 19.88], ["dort", 20.2], ["bis", 20.4], ["zu", 20.68]] }, { size: 92, words: [["5 Zentimeter!", 20.84, "r"]] }] },
    { from: 22.32, to: 24.02, lines: [{ size: S, words: [["Was", 22.37], ["tut", 22.48], ["deinen", 22.64], ["Bandscheiben", 22.88]] }, { size: 150, words: [["gut?", 23.36, "r"]] }] },
    { from: 24.02, to: 26.52, lines: [{ size: 104, words: [["Beweg dich,", 24.05, "r"]] }, { size: S, words: [["und", 24.88], ["wechsle", 25.04], ["oft", 25.48], ["die", 25.64]] }, { size: 92, words: [["Haltung.", 25.76, "b"]] }] },
    { from: 26.52, to: 29.1, lines: [{ size: S, words: [["Bei", 26.56], ["anhaltenden", 26.72], ["Beschwerden", 27.28]] }, { size: 96, words: [["helfen wir dir", 27.84, "b"]] }, { size: 96, words: [["gerne weiter.", 28.44, "r"]] }] },
  ],
};

const inQ = Easing.in(Easing.cubic);
const PUFFS: [number, number, number][] = [[-120, 5, 62], [-62, -58, 68], [22, -72, 76], [98, -38, 66], [130, 20, 56], [62, 42, 62], [-36, 46, 64]];
const CYCLE = resample(arc(0, 10, 135, -60).slice(0, 66));

const Sun: React.FC<{ x: number; y: number; s: number; v: number }> = ({ x, y, s, v }) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${v * 14})`}>
  {[...Array(8)].map((_, i) => <g key={i} transform={`rotate(${i * 45})`}><path d="M0 -64 V-82" stroke={LINE} strokeWidth={24} strokeLinecap="round" /><path d="M0 -64 V-82" stroke="#FFC93C" strokeWidth={12} strokeLinecap="round" /></g>)}
  <circle r={45} fill="#FFC93C" stroke={LINE} strokeWidth={8} /></g>;
const Moon: React.FC<{ x: number; y: number; s: number; v: number }> = ({ x, y, s, v }) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(v * 2) * 6})`}>
  <path d="M22 -62 A64 64 0 1 0 62 22 A52 52 0 0 1 22 -62 Z" fill="#DCE6F5" stroke={LINE} strokeWidth={8} strokeLinejoin="round" /><circle cx={-22} cy={8} r={8} fill="#AFC0D8" /><circle cx={2} cy={34} r={6} fill="#AFC0D8" /></g>;
const Drop: React.FC<{ x: number; y: number; s: number; o: number }> = ({ x, y, s, o }) => <path transform={`translate(${x} ${y}) scale(${s})`} opacity={o} d="M0 -24 C14 -4 18 4 18 12 A18 18 0 0 1 -18 12 C-18 4 -14 -4 0 -24 Z" fill={FLUID} stroke={LINE} strokeWidth={6} />;

/* three vertebrae with two discs; h = disc height, sponge = 0..1, glow = 0..1. The foot of the stack stays at y = 185. */
const VH = 72;
const stackTop = (h: number) => 185 - 3 * VH - 2 * h;
const Spine: React.FC<{ h: number; sponge: number; glow: number; wet: number }> = ({ h, sponge, glow, wet }) => {
  const w = 118 + (46 - h) * 0.9; // a pressed disc bulges
  return <g>
    {[0, 1].map((i) => { const y = 185 - VH * (i + 1) - h * (i + 1); return <g key={i}>
      {glow > 0 && <rect x={-w - 12} y={y - 10} width={w * 2 + 24} height={h + 20} rx={26} fill={RED} opacity={glow * 0.6} />}
      <rect x={-w} y={y - 3} width={w * 2} height={h + 6} rx={Math.min(20, h / 2)} fill="#7FC4E8" stroke={LINE} strokeWidth={9} />
      {sponge > 0 && <g opacity={sponge}><rect x={-w} y={y - 3} width={w * 2} height={h + 6} rx={Math.min(20, h / 2)} fill={wet > 0.5 ? "#F6C945" : "#E9B93A"} stroke={LINE} strokeWidth={9} />
        {[...Array(9)].map((_, k) => <ellipse key={k} cx={-w + 26 + k * ((w * 2 - 52) / 8)} cy={y + h * (0.28 + 0.44 * rnd(k + i * 9))} rx={6 + rnd(k, 2) * 5} ry={(4 + rnd(k, 3) * 4) * (h / 46)} fill="#B9851B" />)}</g>}
    </g>; })}
    {[0, 1, 2].map((i) => { const y = 185 - VH * (i + 1) - h * i; return <g key={i}>
      <path d={`M100 ${y + 22} L168 ${y + 30} Q186 ${y + 40} 168 ${y + 52} L100 ${y + 50} Z`} fill={BONE} stroke={LINE} strokeWidth={9} strokeLinejoin="round" />
      <path d={`M-112 ${y} H112 Q96 ${y + VH / 2} 112 ${y + VH} H-112 Q-96 ${y + VH / 2} -112 ${y} Z`} fill={BONE} stroke={LINE} strokeWidth={10} strokeLinejoin="round" />
      <path d={`M-84 ${y + 17} H40`} stroke="#fff" strokeWidth={8} opacity={0.65} strokeLinecap="round" /></g>; })}
  </g>;
};
const Ruler: React.FC<{ v: number }> = ({ v }) => {
  const s = pop(v, 6.1, 24) * (1 - ramp(v, 7.9, 8.1, inQ)), one = 112, f = ramp(v, 6.5, 6.9, io) + ramp(v, 6.95, 7.4, io);
  return <g transform={`scale(${s})`}>
    <rect x={-310} y={-75} width={620} height={150} rx={18} fill="#FFD45C" stroke={LINE} strokeWidth={11} />
    <rect x={-280} y={-69} width={one * f} height={138} fill={LIME} />
    {[...Array(51)].map((_, i) => <path key={i} d={`M${-280 + i * 11.2} -69 v${i % 10 ? (i % 5 ? 26 : 40) : 58}`} stroke={LINE} strokeWidth={i % 10 ? 3 : 6} />)}
    {[0, 1, 2, 3, 4, 5].map((n) => <text key={n} x={-280 + n * one + (n === 5 ? -14 : n ? 0 : 16)} y={46} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill={LINE}>{n}</text>)}
    {f > 0.05 && <path d={`M${-280 + one * f} -84 V6`} stroke={RED} strokeWidth={12} strokeLinecap="round" />}
  </g>;
};
const discH = (v: number) => 46 - (v > 11.35 && v < 12.2 ? Math.abs(Math.sin((v - 11.35) * 7.4)) * 12 : 0) - 24 * ramp(v, 12.95, 14.1, io) + 24 * ramp(v, 15.1, 16.1, io);

const hero = (v: number) => {
  const show = (a: number, b: number) => v >= a && v < b;
  return <Scene>
    {/* opening: morning on the left, evening on the right, Wolli at the measuring pole */}
    {show(-1, 2.75) && (() => { const o = ramp(v, 2.35, 2.72, inQ), d = tall(v), y0 = 1011 - 32 * 0.92, y = 1011 - d * 0.92, gap = ramp(v, 1.5, 1.9) * (1 - o); return <>
      <g transform={`translate(${-760 * o} 0)`}><rect x={-320} y={-400} width={CX + 320} height={2800} fill="#DB6E17" /><circle cx={130} cy={800} r={260} fill="#F08A24" /><circle cx={130} cy={800} r={185} fill="#F9A83A" /><rect x={-320} y={1385} width={CX + 320} height={1100} fill="#A84F0C" /><Sun x={130} y={800} s={1.45} v={v} /></g>
      <g transform={`translate(${860 * o} 0)`}><rect x={CX} y={-400} width={1000} height={2800} fill="#1B2158" />{[...Array(16)].map((_, i) => <circle key={i} cx={CX + 40 + rnd(i) * 520} cy={-60 + rnd(i, 2) * 1250} r={3 + rnd(i, 3) * 4} fill="#fff" opacity={0.5 + 0.5 * Math.sin(v * 4 + i)} />)}<rect x={CX} y={1385} width={1000} height={1100} fill="#10143A" /><Moon x={865} y={800} s={1.6} v={v} /></g>
      <g transform={`translate(0 ${o * 900})`}>
        <rect x={662} y={720} width={44} height={672} rx={8} fill="#FFD45C" stroke={LINE} strokeWidth={10} />{[...Array(19)].map((_, i) => <path key={i} d={`M667 ${754 + i * 34} h${i % 5 ? 15 : 27}`} stroke={LINE} strokeWidth={i % 5 ? 5 : 8} />)}
        {gap > 0 && <g opacity={gap}><path d={`M300 ${y0} H655`} stroke="#fff" strokeWidth={8} strokeDasharray="5 19" strokeLinecap="round" /><path d={`M318 ${y0 + 4} V${y + 2}`} stroke="#fff" strokeWidth={13} strokeLinecap="round" /><path d={`M298 ${y - 16} L318 ${y + 4} L338 ${y - 16}`} stroke="#fff" strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
        <rect x={352} y={y - 24} width={372} height={26} rx={8} fill={RED} stroke={LINE} strokeWidth={9} /></g></>; })()}
    {/* thought cloud, crossed out */}
    {show(2.95, 6.1) && <At x={330} y={930} s={1.4 * (1 - ramp(v, 5.8, 6.0, inQ))}>
      <g transform={`translate(${190 * (1 - ramp(v, 3.0, 3.4))} ${70 * (1 - ramp(v, 3.0, 3.4))}) scale(${pop(v, 3.0, 15)})`}>{PUFFS.map(([x, y, c]) => <circle key={x} cx={x} cy={y} r={c} fill="#fff" stroke={LINE} strokeWidth={20} />)}{PUFFS.map(([x, y, c]) => <circle key={"f" + x} cx={x} cy={y} r={c} fill="#fff" />)}<ellipse cx={0} cy={-12} rx={120} ry={60} fill="#fff" /></g>
      {[0, 1, 2].map((i) => <circle key={i} cx={(i - 1) * 64} cy={-15 + Math.sin(v * 7 - i) * 8} r={17 * pop(v, 3.5 + i * 0.12)} fill={LINE} />)}
      <circle cx={196} cy={92} r={19 * pop(v, 2.98)} fill="#fff" stroke={LINE} strokeWidth={8} /><circle cx={236} cy={122} r={11 * pop(v, 2.95)} fill="#fff" stroke={LINE} strokeWidth={7} />
      <Cross v={v} at={5.22} /></At>}
    {show(6.05, 8.12) && <At x={687} y={1065} s={0.94}><Ruler v={v} /></At>}
    {/* spine: discs, sponges, day (Wolli presses), night */}
    {show(8.1, 16.65) && (() => { const h = discH(v), s = pop(v, 8.15, 16) * (1 - ramp(v, 16.4, 16.62, inQ)), rim = (i: number) => 185 - VH * (1 + (i % 4 > 1 ? 1 : 0)) - h * (i % 4 > 1 ? 1.5 : 0.5); return <>
      <At x={912} y={735} s={0.95 * pop(v, 12.2) * (1 - ramp(v, 14.55, 14.75))}><Sun x={0} y={0} s={1} v={v} /></At><At x={912} y={735} s={1.05 * pop(v, 14.75)}><g opacity={1 - ramp(v, 16.35, 16.55)}><Moon x={0} y={0} s={1} v={v} /></g></At>
      <At x={SP.x} y={SP.y} s={SP.s * s}>
        {v > 12.9 && <g opacity={ramp(v, 12.9, 13.2)}><path d={`M-215 ${stackTop(46)} H270`} stroke="#fff" strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round" /></g>}
        <Spine h={h} sponge={ramp(v, 11.2, 11.45)} glow={show(9.45, 10.9) ? 0.5 + 0.5 * Math.sin((v - 9.45) * 11) : 0} wet={h / 46} />
        {show(13.1, 14.9) && [...Array(16)].map((_, i) => { const t0 = 13.1 + rnd(i) * 1.0, k = (v - t0) / 0.7, d = i % 2 ? 1 : -1; return k > 0 && k < 1 && <Drop key={i} x={d * (140 + k * 130)} y={rim(i) - 30 * k + 70 * k * k} s={0.85 + rnd(i, 2) * 0.4} o={1 - k ** 3} />; })}
        {show(14.9, 16.4) && [...Array(14)].map((_, i) => { const t0 = 14.95 + rnd(i) * 0.75, k = (v - t0) / 0.6, d = i % 2 ? 1 : -1; return k > 0 && k < 1 && <Drop key={i} x={d * (270 - k * 150)} y={rim(i) - 20 * (1 - k)} s={(0.85 + rnd(i, 2) * 0.4) * (1 - 0.4 * k)} o={Math.min(1, k * 4)} />; })}
      </At></>; })()}
    {/* space: Wolli floats next to the growing spine */}
    {show(16.55, 22.4) && (() => { const o = ramp(v, 16.6, 16.9) * (1 - ramp(v, 22.05, 22.3)), up = ramp(v, 17.75, 18.2, io), grow = ramp(v, 19.9, 21.1, io), h = 40 + 24 * grow, a = 0.55 + 0.45 * grow; return <g opacity={o}>
      {[...Array(34)].map((_, i) => <circle key={i} cx={rnd(i) * 990} cy={660 + rnd(i, 2) * 700} r={(3 + rnd(i, 3) * 4) * (0.7 + 0.3 * Math.sin(v * 5 + i))} fill="#fff" />)}
      <At x={670 - 350 * up} y={985 - 255 * up} s={1.6 * pop(v, 16.8, 14) * (1 - 0.64 * up)}>
        <clipPath id="earth"><circle r={130} /></clipPath><circle r={130} fill="#2F8FD8" stroke={LINE} strokeWidth={11} />
        <g clipPath="url(#earth)" fill={LIME} transform={`translate(${Math.sin(v * 0.8) * 14} 0)`}><path d="M-120 -70 Q-60 -130 0 -80 Q20 -40 -30 -20 Q-70 30 -110 0 Z" /><path d="M20 10 Q80 -30 120 20 Q100 90 50 100 Q10 70 20 10 Z" /><path d="M-60 60 Q-30 50 -20 90 L-60 120 Z" /></g></At>
      {v > 17.75 && <At x={575} y={1010 + Math.sin(v * 1.7) * 9} rot={Math.sin(v * 1.3) * 3} s={1.2 * pop(v, 17.9, 14)}><g transform={`translate(0 ${24 * grow})`}><Spine h={h} sponge={1} glow={0} wet={1} /></g></At>}
      {grow > 0 && <g opacity={ramp(v, 19.9, 20.1)}><path d={`M840 ${1035 - 215 * a} V${1035 + 215 * a} M810 ${1065 - 215 * a} L840 ${1035 - 215 * a} L870 ${1065 - 215 * a} M810 ${1005 + 215 * a} L840 ${1035 + 215 * a} L870 ${1005 + 215 * a}`} stroke={RED} strokeWidth={19} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <Chip x={890} y={1035} s={1.0 * pop(v, 20.84, 12)} text="+ 5 cm" bg={RED} color="#fff" /></g>}
    </g>; })()}
    {/* question mark -> keep changing -> tick */}
    {show(22.3, 29.2) && (() => { const a = ramp(v, 24.0, 24.45, io), b = ramp(v, 26.5, 26.95, io), turn = (v - 24.4) * 150 * (v > 24.4 ? 1 : 0) * (1 - b), col = b > 0.5 || a > 0.5 ? LIME : RED;
      const pts = b > 0 ? mix(CYCLE, SHAPE.check, b) : mix(SHAPE.q, CYCLE, a), e = pts[pts.length - 1];
      return <At x={320} y={985} s={1.45 * pop(v, 22.55, 14) * (1 - ramp(v, 28.9, 29.15, inQ))} rot={Math.sin(v * 3) * 4 * (1 - a)}><g transform={`rotate(${b > 0 ? ((26.5 - 24.4) * 150 % 360) * (1 - b) : turn} 0 ${10 * a})`}>
        <Tube pts={pts} color={col} w={50} /><Dot s={1 - ramp(v, 23.95, 24.1)} color={RED} />
        {a > 0.95 && b < 0.05 && <path transform={`translate(${e[0]} ${e[1]}) rotate(${-60 + 360 * 65 / 79 + 90})`} d="M-12 -58 L74 0 L-12 58 Z" fill={LIME} stroke={LINE} strokeWidth={10} strokeLinejoin="round" />}
      </g></At>; })()}
  </Scene>;
};
const helmet = (v: number) => { const s = pop(v, 16.85, 12) * (1 - ramp(v, 22.1, 22.35)); return s < 0.01 ? null : <g transform={`scale(${s})`}>
  <circle r={196} fill="#CFEBFF" fillOpacity={0.16} stroke={LINE} strokeWidth={20} /><circle r={196} fill="none" stroke="#EEF5FB" strokeWidth={10} /><path d="M-150 -62 Q-120 -130 -62 -152" stroke="#fff" strokeWidth={13} opacity={0.8} fill="none" strokeLinecap="round" /></g>; };

export const Frage02: React.FC<{ guides?: boolean }> = ({ guides }) => <Reel plan={plan} guides={guides} hero={hero} gear={helmet} />;
