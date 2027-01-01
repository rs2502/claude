import React from "react";
import mouth from "./zwicki-02-mouth.json";
import { At, BONE, Chip, FLUID, FONT, FPS, LINE, Pt, io, pop, ramp, rnd, win } from "./wolli-kit";
import { fitted } from "./zwicki-parts";
import { Actor, Asks, Clipboard, GREEN, HOT, NAVY, Person, Spot, ZPlan, ZwickiReel, inQ, where } from "./zwicki-kit";

/* Zwicki erklärt 02: Warum bist du morgens größer als abends? */
const END = 34.15;
export const ZWICKI02_FRAMES = 1203;
const STOMP = [0.02, 0.62, 1.44, 2.16];
const plan: ZPlan = {
  vo: "zwicki-02-vo.mp3", mouth: mouth as number[], end: END, seconds: ZWICKI02_FRAMES / FPS,
  bg: [[-9, "#CBB9FF", "#BEA9FC"], [2.84, "#FFC933", "#FFB61A"], [7.8, "#9FE8C8", "#87DCB7"], [11.96, "#FFC933", "#FFB61A"], [14.34, "#2F3590", "#383FA0", true], [16.5, "#12143C", "#191C4E"], [22.25, "#9BE3F2", "#84D8EA", true], [27.13, "#FFD2BF", "#FFC2AA"], [31.5, "#FFC933", "#FFB61A"]],
  fit: { 0: [242, 970], 1: [48, 996], 2: [332, 786], 3: [158, 916], 4: [68, 952], 5: [56, 948], 6: [58, 972], 7: [42, 974] },
  pops: [...STOMP, 4.72, 6.3, 9.4, 11.2, 20.96, 24.4, 28.16, 30.35, 32.1, 32.4, 32.7], whoosh: [2.84, 5.6, 7.75, 14.5, 16.5, 22.4, 27.1, 31.5, END - 0.1], hits: [...STOMP.map((t) => [t, 0.18, 7] as [number, number, number]), [4.72, 0.3, 12]],
  source: [{ from: 6.3, to: 7.8, text: "Im Schnitt 19 mm: Tyrrell u. a., 1985" }, { from: 19.3, to: 22.4, text: "Quelle: NASA", dark: true }],
  phrases: [
    { from: -1, to: 2.86, lines: [{ size: 56, words: [["Warum bist du morgens", -1]] }, { size: 156, words: [["größer", -1, "b"]] }, { size: 56, words: [["als abends?", -1]] }] },
    { from: 2.86, to: 4.32, lines: [{ size: 56, words: [["Alles", 2.96]] }, { size: 136, words: [["Einbildung?", 3.36, "b"]] }] },
    { from: 4.32, to: 5.6, lines: [{ size: 56, words: [["Von", 4.4]] }, { size: 180, words: [["WEGEN!", 4.72, "r"]] }] },
    { from: 5.6, to: 7.8, lines: [{ size: 104, words: [["Es", 5.63], ["sind", 5.76], ["1 bis 2", 6, "b"]] }, { size: 136, words: [["Zentimeter.", 6.64, "r"]] }] },
    { from: 7.8, to: 10.36, lines: [{ size: 56, n: 50, words: [["Zwischen", 7.84], ["deinen", 8.16], ["Wirbeln", 8.52], ["sitzen", 8.96]] }, { size: 116, words: [["Bandscheiben.", 9.4, "r"]] }] },
    { from: 10.36, to: 11.98, lines: [{ size: 56, words: [["Die", 10.37], ["sind", 10.48], ["wie", 10.72], ["kleine", 10.88]] }, { size: 136, words: [["Schwämme.", 11.2, "b"]] }] },
    { from: 11.98, to: 14.53, lines: [{ size: 56, n: 52, words: [["Tagsüber", 12], ["drückt", 12.64], ["dein", 12.88], ["Gewicht", 13.09]] }, { size: 106, words: [["Wasser", 13.48, "b"], ["heraus.", 13.88, "r"]] }] },
    { from: 14.53, to: 16.53, dark: true, lines: [{ size: 56, words: [["Nachts", 14.56], ["saugen", 15.12], ["sie", 15.44], ["sich", 15.56]] }, { size: 126, words: [["wieder", 15.76, "b"], ["voll.", 16, "r"]] }] },
    { from: 16.53, to: 17.66, dark: true, lines: [{ size: 56, words: [["Und", 16.56], ["im", 16.72]] }, { size: 166, words: [["Weltall?", 16.88, "r"]] }] },
    { from: 17.66, to: 19.18, dark: true, lines: [{ size: 56, words: [["Da", 17.68], ["drückt", 17.92], ["fast", 18.32]] }, { size: 166, words: [["nichts.", 18.56, "r"]] }] },
    { from: 19.18, to: 22.44, dark: true, lines: [{ size: 104, words: [["Astronauten", 19.2, "b"]] }, { size: 56, words: [["wachsen", 20.03], ["dort", 20.29], ["bis", 20.48], ["zu", 20.76]] }, { size: 106, words: [["5 Zentimeter!", 20.96, "r"]] }] },
    { from: 22.44, to: 24.38, lines: [{ size: 56, n: 52, words: [["Was", 22.48], ["tut", 22.68], ["deinen", 22.88], ["Bandscheiben", 23.12]] }, { size: 166, words: [["gut?", 23.72, "r"]] }] },
    { from: 24.38, to: 27.15, lines: [{ size: 120, words: [["Beweg", 24.4, "r"], ["dich,", 24.8, "r"]] }, { size: 56, words: [["und", 25.36], ["wechsle", 25.52], ["oft", 26], ["die", 26.24]] }, { size: 106, words: [["Haltung.", 26.36, "b"]] }] },
    { from: 27.15, to: 30.14, lines: [{ size: 56, words: [["Zieht", 27.19], ["der", 27.36], ["Schmerz", 27.52]] }, { size: 104, words: [["ins", 27.96], ["Bein,", 28.16, "r"]] }, { size: 92, words: [["oder", 28.8], ["wird", 28.96], ["etwas", 29.16], ["taub?", 29.52, "r"]] }] },
    { from: 30.14, to: 31.55, lines: [{ size: 56, words: [["Dann", 30.16], ["lass", 30.32], ["es", 30.48]] }, { size: 136, words: [["abklären.", 30.72, "b"]] }] },
    { from: 31.55, to: 33.15, lines: [{ size: 56, words: [["Und", 31.6], ["wo", 31.84]] }, { size: 120, words: [["zwickt’s", 32.08, "b"]] }, { size: 84, words: [["bei", 32.48], ["dir?", 32.64, "r"]] }] },
    { from: 33.15, to: END, lines: [{ size: 124, words: [["Schreib’s", 33.17, "b"]] }, { size: 124, words: [["mir!", 33.64, "r"]] }] },
  ],
};

/* ---------- opening: Zwicki stamps the person smaller ---------- */
const PX = 400, PY = 1432, PS = 0.89, PH0 = 466 * 0.89;
const squash = (v: number) => STOMP.reduce((a, t) => a + 0.05 * ramp(v, t, t + 0.12) + (v > t ? 0.05 * Math.exp(-(v - t) * 11) * Math.cos((v - t) * 26) : 0), 0);
const jump = (v: number) => { const n = STOMP.find((t) => t > v); const p = [...STOMP].reverse().find((t) => t <= v); if (n === undefined) return 0; const a = p ?? n - 0.5, d = Math.min(0.5, n - a), k = (v - (n - d)) / d; return k > 0 ? Math.sin(k * Math.PI) * 36 : 0; };
const headTop = (v: number) => PY - PH0 * (1 - squash(v));

/* ---------- spine ---------- */
const VH = 72, SS = 1.35, SY = 1150, stackTop = (h: number) => 185 - 3 * VH - 2 * h;
const discH = (v: number) => 46 - (v > 11.25 && v < 11.95 ? Math.abs(Math.sin((v - 11.25) * 9)) * 13 : 0) - 25 * ramp(v, 12.8, 14.2, io) + 25 * ramp(v, 15.1, 16.2, io);
const Spine: React.FC<{ h: number; sponge: number; glow: number }> = ({ h, sponge, glow }) => { const w = 118 + (46 - h) * 0.9; return <g>
  {[0, 1].map((i) => { const y = 185 - VH * (i + 1) - h * (i + 1); return <g key={i}>{glow > 0 && <rect x={-w - 16} y={y - 13} width={w * 2 + 32} height={h + 26} rx={28} fill={HOT} opacity={glow} />}
    <rect x={-w} y={y - 3} width={w * 2} height={h + 6} rx={Math.min(20, h / 2)} fill="#59B7EA" stroke={LINE} strokeWidth={9} />
    {sponge > 0 && <g opacity={sponge}><rect x={-w} y={y - 3} width={w * 2} height={h + 6} rx={Math.min(20, h / 2)} fill="#F58FB0" stroke={LINE} strokeWidth={9} />{[...Array(9)].map((_, k) => <ellipse key={k} cx={-w + 26 + k * ((w * 2 - 52) / 8)} cy={y + h * (0.28 + 0.44 * rnd(k + i * 9))} rx={6 + rnd(k, 2) * 5} ry={(4 + rnd(k, 3) * 4) * (h / 46)} fill="#C95680" />)}</g>}</g>; })}
  {[0, 1, 2].map((i) => { const y = 185 - VH * (i + 1) - h * i; return <g key={i}><path d={`M100 ${y + 22} L168 ${y + 30} Q186 ${y + 40} 168 ${y + 52} L100 ${y + 50} Z`} fill={BONE} stroke={LINE} strokeWidth={9} strokeLinejoin="round" /><path d={`M-112 ${y} H112 Q96 ${y + VH / 2} 112 ${y + VH} H-112 Q-96 ${y + VH / 2} -112 ${y} Z`} fill={BONE} stroke={LINE} strokeWidth={10} strokeLinejoin="round" /><path d={`M-84 ${y + 17} H40`} stroke="#fff" strokeWidth={8} opacity={0.8} strokeLinecap="round" /></g>; })}</g>; };
const Drop: React.FC<{ x: number; y: number; s: number; o: number }> = ({ x, y, s, o }) => <path transform={`translate(${x} ${y}) scale(${s})`} opacity={o} d="M0 -24 C14 -4 18 4 18 12 A18 18 0 0 1 -18 12 C-18 4 -14 -4 0 -24 Z" fill={FLUID} stroke={LINE} strokeWidth={6} />;
const Sun: React.FC<{ v: number }> = ({ v }) => <g transform={`rotate(${v * 20})`}>{[...Array(8)].map((_, i) => <g key={i} transform={`rotate(${i * 45})`}><path d="M0 -66 V-86" stroke={LINE} strokeWidth={26} strokeLinecap="round" /><path d="M0 -66 V-86" stroke="#fff" strokeWidth={13} strokeLinecap="round" /></g>)}<circle r={47} fill="#fff" stroke={LINE} strokeWidth={9} /></g>;
const Moon: React.FC = () => <><path d="M22 -62 A64 64 0 1 0 62 22 A52 52 0 0 1 22 -62 Z" fill="#FFE9A8" stroke={LINE} strokeWidth={8} strokeLinejoin="round" /><circle cx={-22} cy={8} r={8} fill="#E0C36C" /><circle cx={2} cy={34} r={6} fill="#E0C36C" /></>;
const Stars: React.FC<{ v: number; n: number; o: number }> = ({ v, n, o }) => <g opacity={o}>{[...Array(n)].map((_, i) => <circle key={i} cx={30 + rnd(i) * 1020} cy={60 + rnd(i, 2) * 1800} r={(3 + rnd(i, 3) * 4) * (0.7 + 0.3 * Math.sin(v * 5 + i))} fill="#fff" />)}</g>;

const PUFF: [number, number, number][] = [[-120, 5, 62], [-62, -58, 68], [22, -72, 76], [98, -38, 66], [130, 20, 56], [62, 42, 62], [-36, 46, 64]];
const R0 = 190, UNIT = 140, RY = 1236; // ruler: zero, one centimetre, height
/* keep moving: [time, lean, squat, left hand, right hand] */
const MOVES: [number, number, number, Pt, Pt][] = [[22, 9, 0.12, [-96, -130], [96, -130]], [24.4, 0, 0, [-120, -440], [120, -440]], [24.95, -20, 0, [-130, -160], [40, -490]], [25.5, 20, 0, [-40, -490], [130, -160]], [26.05, 0, 0, [-165, -285], [165, -285]], [26.4, 0, 1, [-170, -250], [170, -250]], [26.85, 0, 0, [-120, -440], [120, -440]]];
const move = (v: number) => { let i = 0; while (i < MOVES.length - 1 && MOVES[i + 1][0] <= v) i++; const b = MOVES[i], a = MOVES[Math.max(0, i - 1)], k = ramp(v, b[0], b[0] + 0.3, io), m = (x: number, y: number) => x + (y - x) * k; return { lean: m(a[1], b[1]), squat: m(a[2], b[2]), hands: [[m(a[3][0], b[3][0]), m(a[3][1], b[3][1])], [m(a[4][0], b[4][0]), m(a[4][1], b[4][1])]] as [Pt, Pt] }; };

const SPOTS: Spot[] = [[-9, PX, 0, 0.64], [2.8, 300, 1130, 1.02], [5.55, R0 + UNIT, 931, 1], [7.75, 540, 810, 0.85], [14.45, 205, 1215, 0.92], [16.5, 240, 1040, 0.84], [22.35, 290, 1140, 0.95], [27.1, 262, 1190, 0.9], [31.5, 540, 1150, 1.15], [END - 0.1, 540, 828, 1.22]];
const BLINKS = [3.9, 7.2, 9.0, 11.0, 17.3, 20.5, 23.5, 25.3, 28.9, 31.2, 33.0, 36, 38.2];

const scene = (v: number, env: number) => {
  const show = (a: number, b: number) => v >= a && v < b;
  const open = v < 2.8, out = ramp(v, 2.55, 2.86, inQ), w = where(SPOTS, v), h = discH(v), spineTop = SY + stackTop(h) * SS;
  let { x, y } = w, rot = Math.sin(v * 3) * 2.2;
  const openY = headTop(v) - 205 * 0.64 - jump(v) + 6;
  if (open) { x = PX; y = openY; rot = Math.sin(v * 9) * 3; }
  else if (v < 3.3) y = openY + (w.y - openY) * ramp(v, 2.8, 3.22, io) + (w.y - SPOTS[1][2]) * 0;
  const onSpine = v > 8.2 && v < 14.45; if (onSpine) y = spineTop - 205 * 0.85 + 6;
  const press = win(v, 12.5, 14.3), asleep = v > 14.95 && v < 16.45, space = v > 16.85 && v < 22.35;
  if (press > 0.05) rot = Math.sin(v * 38) * 1.4 * press;
  if (asleep) rot = -8 + Math.sin(v * 2.5) * 2;
  if (space) { rot = Math.sin(v * 1.4) * 9; y += Math.sin(v * 1.9) * 16; }
  const mv = move(v), dance = win(v, 24.4, 27.0);
  if (dance > 0) { rot = mv.lean * dance; y += mv.squat * 34; }
  const gripK = win(v, 5.95, 7.7), cm = ramp(v, 6.1, 6.5, io) + ramp(v, 6.55, 7.0, io), pinchLeg = win(v, 27.5, 30.05), grow = ramp(v, 20.3, 21.5, io);
  const right: [Pt, number][] = [[[R0 + 14 + UNIT * 2, RY - 92], gripK], [[540, 940], win(v, 4.55, 4.95, 0.12)], [[x + 150, spineTop + 8], press], [[x + 128, y + 96], space ? 1 : 0], [[330, 1390], asleep ? 1 : 0], [[520, 1384], pinchLeg], [[x + mv.hands[1][0] * 1.22, y + (mv.hands[1][1] + 250) * 0.9], dance], [[x + 190, y - 150 + Math.sin(v * 13) * 16], ramp(v, END + 0.5, END + 0.8)]];
  const left: [Pt, number][] = [[[R0 - 14, RY - 92], gripK], [[x - 150, spineTop + 8], press], [[x - 128, y + 96], space ? 1 : 0], [[120, 1385], asleep ? 1 : 0], [[170, 1290], pinchLeg], [[x + mv.hands[0][0] * 0.95, y + (mv.hands[0][1] + 250) * 0.9], dance]];
  const mood = open || show(4.4, 5.5) || show(12.4, 14.4) || show(27.5, 29.4) ? "sly" : show(17.7, 19.1) || show(29.5, 30.1) ? "oops" : "grin";
  const look: Pt = open ? [0, 0.15] : show(3, 5.5) || show(20.2, 24.2) || show(30.2, 31.4) ? [0.8, -0.2] : show(5.9, 7.6) || show(8.6, 14.2) ? [0, 0.75] : show(27.4, 30) ? [0.8, 0.5] : [0, 0.1];
  const helmet = pop(v, 16.8, 12) * (1 - ramp(v, 22.1, 22.4)), rim = (i: number) => 185 - VH * (1 + (i % 4 > 1 ? 1 : 0)) - h * (i % 4 > 1 ? 1.5 : 0.5);
  const spineS = pop(v, 7.85, 17) * (1 - ramp(v, 16.25, 16.5, inQ)), grabbed = { x: 600, s: 1.15 };
  return <>
    {show(14.6, 16.9) && <Stars v={v} n={22} o={ramp(v, 14.9, 15.2)} />}{show(16.8, 22.75) && <Stars v={v} n={60} o={ramp(v, 16.9, 17.2) * (1 - ramp(v, 22.4, 22.7))} />}
    {show(-1, 2.9) && <g transform={`translate(0 ${out * 1300})`}>
      <rect x={672} y={950} width={54} height={484} rx={8} fill="#FFD45C" stroke={LINE} strokeWidth={10} />{[...Array(13)].map((_, i) => <path key={i} d={`M678 ${978 + i * 36} h${i % 5 ? 16 : 30}`} stroke={LINE} strokeWidth={i % 5 ? 5 : 8} />)}
      <path d={`M${PX + 105} ${PY - PH0} H800`} stroke={LINE} strokeWidth={9} strokeDasharray="4 19" strokeLinecap="round" /><Chip x={835} y={PY - PH0} s={1.2} text="morgens" bg="#fff" color={NAVY} />
      {v > 1.9 && <g opacity={ramp(v, 1.95, 2.1)}><path d={`M${PX + 115} ${PY - PH0 * 0.8} H730`} stroke={HOT} strokeWidth={11} strokeLinecap="round" /></g>}<Chip x={835} y={PY - PH0 * 0.8 + 12} s={1.2 * pop(v, 2.1, 11)} text="abends" bg={HOT} color="#fff" />
      <At x={PX} y={PY} s={PS}><Person v={v} squash={squash(v)} mood="oh" look={[0, -0.8]} hands={[[-112 - Math.sin(v * 12) * 6, -215], [112 + Math.sin(v * 12) * 6, -215]]} /></At></g>}
    {/* thought cloud that Zwicki pops */}
    {show(2.95, 5.3) && (() => { const b = ramp(v, 4.72, 5.15), s = 1.5 * pop(v, 3.05, 14); return <At x={700} y={900}>
      {b < 0.25 && <At x={0} y={0} s={s * (1 + b)}>{PUFF.map(([a, c, r]) => <circle key={a} cx={a} cy={c} r={r} fill="#fff" stroke={LINE} strokeWidth={18} />)}{PUFF.map(([a, c, r]) => <circle key={"f" + a} cx={a} cy={c} r={r} fill="#fff" />)}<ellipse cy={-12} rx={120} ry={60} fill="#fff" />
        <text textAnchor="middle" y={42} fontFamily={FONT} fontWeight={900} fontSize={150} fill={NAVY} transform={`rotate(${Math.sin(v * 7) * 7})`}>?</text><circle cx={-168} cy={92} r={19} fill="#fff" stroke={LINE} strokeWidth={8} /></At>}
      {b >= 0.25 && [...Array(14)].map((_, i) => { const a = (i / 14) * Math.PI * 2, d = 130 + b * 170; return <circle key={i} cx={Math.cos(a) * d * 1.1} cy={Math.sin(a) * d * 0.8} r={(1 - b) * (26 + rnd(i) * 20)} fill="#fff" stroke={LINE} strokeWidth={7 * (1 - b)} />; })}</At>; })()}
    {/* ruler */}
    {show(5.55, 7.85) && <At x={540} y={RY} s={pop(v, 5.62, 20) * (1 - ramp(v, 7.6, 7.82, inQ))}><rect x={-388} y={-94} width={776} height={188} rx={22} fill="#fff" stroke={LINE} strokeWidth={12} /><rect x={-350} y={-87} width={Math.max(0, UNIT * cm)} height={174} fill={GREEN} />
      {[...Array(51)].map((_, i) => <path key={i} d={`M${-350 + i * 14} -87 v${i % 10 ? (i % 5 ? 32 : 50) : 72}`} stroke={LINE} strokeWidth={i % 10 ? 4 : 8} />)}{[0, 1, 2, 3, 4, 5].map((n) => <text key={n} x={-350 + n * UNIT + (n ? 0 : 18)} y={60} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={58} fill={LINE}>{n}</text>)}</At>}
    {/* spine: sponges, day, night */}
    {show(7.8, 16.55) && <>
      <At x={868} y={770} s={pop(v, 12.1) * (1 - ramp(v, 14.35, 14.5))}><Sun v={v} /></At><At x={850} y={780} s={1.3 * pop(v, 14.75) * (1 - ramp(v, 16.25, 16.5))}><Moon /></At>
      <g transform={`translate(${v > 14.4 ? 60 * ramp(v, 14.45, 14.9, io) : 0} 0)`}><At x={540} y={SY + 185 * SS * (1 - spineS)} s={SS * spineS}>
        {v > 12.6 && <path d={`M-190 ${stackTop(46)} H235`} stroke={v > 14.55 ? "#fff" : NAVY} strokeWidth={7} strokeDasharray="4 18" strokeLinecap="round" opacity={ramp(v, 12.8, 13.1)} />}
        <Spine h={h} sponge={ramp(v, 11.1, 11.35)} glow={show(9.4, 10.35) ? 0.5 + 0.5 * Math.sin((v - 9.4) * 12) : 0} />
        {show(12.9, 14.6) && [...Array(18)].map((_, i) => { const k = (v - 12.95 - rnd(i) * 0.95) / 0.7, d = i % 2 ? 1 : -1; return k > 0 && k < 1 && <Drop key={i} x={d * (140 + k * 125)} y={rim(i) - 30 * k + 70 * k * k} s={0.95 + rnd(i, 2) * 0.4} o={1 - k ** 3} />; })}
        {show(15, 16.4) && [...Array(16)].map((_, i) => { const k = (v - 15.05 - rnd(i) * 0.75) / 0.55, d = i % 2 ? 1 : -1; return k > 0 && k < 1 && <Drop key={i} x={d * (d > 0 ? 250 - k * 130 : 215 - k * 95)} y={rim(i) - 20 * (1 - k)} s={(0.95 + rnd(i, 2) * 0.4) * (1 - 0.4 * k)} o={Math.min(1, k * 4)} />; })}</At></g></>}
    {/* space */}
    {show(16.7, 22.6) && (() => { const o = 1 - ramp(v, 22.2, 22.42, inQ), up = ramp(v, 17.7, 18.2, io), H = 34 + 26 * grow, a = (3 * VH + 2 * H) / 2; return <>
      <At x={690 - 440 * up} y={1010 + 300 * up} s={1.5 * pop(v, 16.85, 14) * o * (1 - 0.52 * up)}><clipPath id="earth"><circle r={130} /></clipPath><circle r={130} fill="#2F8FD8" stroke="#fff" strokeWidth={7} /><g clipPath="url(#earth)" fill="#5CCB6B" transform={`translate(${Math.sin(v * 0.8) * 14} 0)`}><path d="M-120 -70 Q-60 -130 0 -80 Q20 -40 -30 -20 Q-70 30 -110 0 Z" /><path d="M20 10 Q80 -30 120 20 Q100 90 50 100 Q10 70 20 10 Z" /><path d="M-60 60 Q-30 50 -20 90 L-60 120 Z" /></g></At>
      {v > 17.7 && <At x={650} y={1050 + Math.sin(v * 1.7) * 9} rot={Math.sin(v * 1.3) * 3} s={1.25 * pop(v, 17.85, 14) * o}><g transform={`scale(-1 1) translate(0 ${a - 185})`}><Spine h={H} sponge={1} glow={0} /></g></At>}
      {grow > 0 && <g opacity={o}><path d={`M868 ${1050 - a * 1.25} V${1050 + a * 1.25} M836 ${1082 - a * 1.25} L868 ${1050 - a * 1.25} L900 ${1082 - a * 1.25} M836 ${1018 + a * 1.25} L868 ${1050 + a * 1.25} L900 ${1018 + a * 1.25}`} stroke="#FFC933" strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" /><Chip x={850} y={1050} s={1.05 * pop(v, 20.96, 11)} text="+ 5 cm" bg={HOT} color="#fff" /></g>}</>; })()}
    {/* moving */}
    {show(22.4, 27.3) && <At x={755} y={1410} s={1.12 * pop(v, 22.5, 15) * (1 - ramp(v, 27.0, 27.2, inQ))}><Person v={v} lean={mv.lean} squat={mv.squat} hands={mv.hands} mood={v > 24.4 ? "ok" : "oh"} look={v > 24.4 ? [0, 0] : [-0.8, 0.2]} blink={show(25.2, 25.32)} /></At>}
    {/* leg */}
    {show(27.15, 31.7) && <At x={grabbed.x} y={1410} s={grabbed.s * pop(v, 27.2, 16) * (1 - ramp(v, 31.3, 31.5, inQ))}>
      <Person v={v} mood={v < 30.2 ? "pain" : "ok"} lean={v < 30.2 ? -4 + Math.sin(v * 20) * 0.8 : 0} look={[0.6, -0.5]} hands={v < 30.2 ? [[-84, -190], [104, -150]] : [[-104, -150], [104, -150]]}>
        {v < 30.5 && <g opacity={1 - ramp(v, 30.2, 30.45)}>{[["#fff", 31], [HOT, 19]].map(([c, q]) => <path key={c} d="M-26 -176 L-48 -136 L-20 -112 L-48 -78 L-26 -56 L-40 -30" stroke={c as string} strokeWidth={(q as number) + Math.sin(v * 16) * 3} fill="none" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - ramp(v, 27.9, 28.4)} opacity={v > 27.9 ? 1 : 0} />)}</g>}</Person>
      {show(29.4, 30.5) && [...Array(9)].map((_, i) => <circle key={i} cx={-118 + (i % 3) * 30 + Math.sin(v * 30 + i) * 3} cy={-60 + Math.floor(i / 3) * 30} r={9 * (0.5 + 0.5 * Math.sin(v * 18 + i * 2))} fill={NAVY} />)}</At>}
    {show(30.2, 31.7) && <At x={858} y={850} rot={5} s={0.84 * pop(v, 30.35, 12) * (1 - ramp(v, 31.3, 31.5, inQ))}><Clipboard v={v} at={30.72} /></At>}
    {show(31.9, END + 0.1) && <Asks v={v} end={END} items={[["Hüfte?", 32.1], ["Kopf?", 32.4], ["Fuß?", 32.7]]} />}
    <Actor v={v} env={env} x={x} y={y} s={w.s} rot={rot} left={left} right={right} mood={mood} look={look} asleep={asleep} blink={!open && BLINKS.some((b) => v > b && v < b + 0.12)} pinch={Math.max(0.3, 0.8 * gripK, 0.7 * pinchLeg, 0.6 * press)} kick={open ? 0 : w.move * Math.sin(v * 24) + (space ? Math.sin(v * 2.4) * 0.8 : 0)}>
      {helmet > 0.01 && <g transform={`scale(${helmet})`}><circle r={188} cy={-22} fill="#CFEBFF" fillOpacity={0.16} stroke={LINE} strokeWidth={20} /><circle r={188} cy={-22} fill="none" stroke="#EEF5FB" strokeWidth={11} /><path d="M-144 -82 Q-116 -146 -60 -168" stroke="#fff" strokeWidth={13} opacity={0.8} fill="none" strokeLinecap="round" /></g>}</Actor>
  </>;
};
export const Zwicki02: React.FC<{ guides?: boolean }> = ({ guides }) => <ZwickiReel plan={plan} guides={guides} scene={fitted(plan, scene)} />;
