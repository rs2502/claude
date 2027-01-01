import React from "react";
import { Easing } from "remotion";
import mouth from "./frage-03-mouth.json";
import { CX, Chip, Dot, FONT, HERO_Y, LIME, LINE, RED, Reel, SHAPE, Tube, bez, io, mix, pop, ramp, resample, type Foot, type Plan, type Pt, type Reach, type Spot } from "./wolli-kit";

/* Wolli erklärt 03: Woher kommt Muskelkater? Opens an information gap (missing puzzle piece) instead of saying "wrong". */
const LOGO = 30.1, SECONDS = 34;
export const FRAMES_03 = SECONDS * 30;
const S = 50;
/* ---- where Wolli stands: next to the graphic, on alternating sides ---- */
const L = 235, R = 745, G = 1150; // left spot, right spot, ground
const MOVES: [from: number, to: number, x: number][] = [[6.6, 7.05, R], [12.4, 12.85, L], [14.1, 14.5, 292], [14.95, 15.3, L], [23.5, 23.95, L], [29.8, 30.25, CX + 48]];
const HILL = (x: number) => 960 + (x - 75) * 0.5; // surface of the slope
const STEP0 = 20.25, STEP = 0.8;
const walk = (v: number) => { const n = Math.min(3.999, Math.max(0, (v - STEP0) / STEP)), i = Math.floor(n), f = v < STEP0 ? 1 : Math.min(1, (n - i) / 0.55); return { i, f, p: v < STEP0 ? 0 : (i + io(f)) / 4, lift: Math.sin(f * Math.PI) * 30, brake: v > STEP0 && f >= 1 ? 1 - ((n - i) - 0.55) / 0.45 : 0 }; };
/* opening: stiff-legged down the stairs */
const TREAD = 1130, STEPH = 85;
const stairs = (v: number): Spot => { const d = ramp(v, 0.8, 1.35, io), off = ramp(v, 2.15, 2.65, io), t = Math.sin(v * 8), x = 785 - 190 * d, y = TREAD + STEPH * d - 244 - Math.sin(d * Math.PI) * 28;
  return { x: x + (L - x) * off, y: y + (G - y) * off - Math.sin(off * Math.PI) * 50, lean: (t * 4 - 5 * Math.sin(d * Math.PI)) * (1 - off), feet: [{ dy: -Math.max(0, t) * 12 * (1 - off), rot: 0 }, { dy: 0, rot: 0 }] }; };
const stage = (v: number): Spot => {
  if (v < 2.65) return stairs(v);
  const on = ramp(v, 19.65, 20.1, io) * (1 - ramp(v, 23.5, 23.95, io));
  let x = L, hop = 0, tr = 0;
  for (const [a, b, to] of MOVES) { if (v < a) break; const k = ramp(v, a, b, io), from = x; x = from + (to - from) * k; if (v < b && Math.abs(to - from) > 100) { tr = Math.sin(k * Math.PI * 3); hop = Math.abs(tr) * 34; } }
  const feet: [Foot, Foot] = [{ dy: -Math.max(0, tr) * 26, rot: 0 }, { dy: Math.min(0, tr) * 26, rot: 0 }];
  if (on <= 0) return { x, y: G - hop, feet };
  const w = walk(v), hx = 330 + w.p * 320, left = w.i % 2 === 1;
  const air = on < 1 ? Math.sin(on * Math.PI) * 50 : 0;
  feet[0] = { dy: on * (-27 - (left ? w.lift : 0)), rot: 26 * on }; feet[1] = { dy: on * (27 - (left ? 0 : w.lift)), rot: 26 * on };
  return { x: x + (hx - x) * on, y: G - hop + (HILL(hx) - 244 - G + hop) * on - air - w.lift * 0.35 * on, feet };
};
/* ---- graphics: positions in video pixels ---- */
const PZ = { x: 658, y: 980, s: 1.25 }, SLOT: Pt = [PZ.x - 132 * PZ.s, PZ.y + 56 * PZ.s];
const CAL = { x: 345, y: 1010, s: 1.6 }, FIB = { x: 650, y: 1035 };
const pieceAt = (v: number): Pt => { const k = ramp(v, 14.12, 14.55, io); return [168 + (SLOT[0] - 168) * k, 948 + (SLOT[1] - 948) * k - Math.sin(k * Math.PI) * 95]; };
const win = (v: number, a: number, b: number, e = 0.2) => ramp(v, a, a + e, io) * (1 - ramp(v, b, b + e, io));
const reach = (v: number): Reach[] => {
  const [px, py] = pieceAt(v), flip = ramp(v, 11.3, 11.75, io), out: Reach[] = [
    ...([-1, 1] as const).map((side) => { const w = stairs(v); return { side, x: w.x + side * 172, y: w.y + 62 + Math.sin(v * 9 + side) * 9, k: 1 - ramp(v, 2.1, 2.35, io) }; }), // opening: arms stiff, balancing
    { side: 1, x: 455, y: 1075, k: win(v, 3.4, 4.6) }, // flask
    { side: 1, x: 425, y: 1100 + Math.sin(v * 9) * 8, k: win(v, 5.1, 6.5) }, // gap in the puzzle
    { side: -1, x: 535, y: 1055 + Math.sin(v * 6) * 6, k: win(v, 7.9, 9.4) }, // clock
    { side: -1, x: 540, y: 1262 - 250 * flip, k: win(v, 11.0, 11.8) }, // tears off the page
    { side: -1, x: px - 35, y: py + 86, k: win(v, 12.95, 14.15, 0.15) }, { side: 1, x: px - 40, y: py + 40, k: win(v, 14.2, 14.62, 0.18) }, // holds and places the piece
    { side: 1, x: 440, y: 1120, k: win(v, 15.3, 16.5) }, // fibres
    { side: 1, x: 450, y: 1060, k: win(v, 23.95, 24.5) }, // question mark
  ];
  const t = PATCH.find((q) => v < q + 0.16); // plaster: reach out at every throw
  if (v > 16.7 && v < 18.2) { const d = t === undefined ? 9 : Math.abs(v - t); out.push({ side: 1, x: 405 + 55 * Math.max(0, 1 - d / 0.12), y: 1095 + 85 * Math.max(0, 1 - d / 0.12), k: win(v, 16.72, 18.0) }); }
  if (v > 26.2) out.push({ side: 1, x: 455, y: 1050, k: win(v, 26.4, 27.1) });
  return out;
};
const PATCH = [17.0, 17.2, 17.4, 17.6, 17.8];
const plan: Plan = {
  seconds: SECONDS, logoAt: LOGO, vo: "frage-03-vo.mp3", mouth: mouth as number[], textDrop: 12, compact: true, stage, reach,
  poses: [[-1, "side"], [9.5, "side"], [11.9, "side"], [14.25, "side"], [14.7, "cheer"], [15.25, "side"], [18.85, "cheer"], [19.7, "shrug"], [23.6, "side"], [24.75, "cheer"], [26.2, "side"], [28.7, "cheer"], [29.75, "side"], [30.3, "wave"]],
  blinks: [4.2, 6.5, 9.0, 13.0, 16.2, 19.0, 21.5, 24.2, 27.0, 29.2, 32.3], mood: [[-1, 2.15, "pain"]], strain: [[0.8, 1.4]], worry: [[4.75, 5.7], [10.9, 12.5]],
  jumps: [[14.15, 0.5, 62], [18.85, 0.45, 30], [24.7, 0.4, 26], [25.15, 0.4, 26], [25.6, 0.4, 26]],
  whoosh: [2.35, 4.65, 6.75, 9.6, 12.55, 16.7, 19.75, 23.6, 27.2, 29.95], pops: [1.35, 5.76, 9.16, 14.55, 17.15, 17.35, 17.55, 17.75, 17.95, 18.8, 26.48],
  cracks: [[14.96, 0.3], [15.12, 0.25], [15.3, 0.25]], hits: [[11.92, 0.3, 9, 0.03], [14.96, 0.3, 6, 0.02]],
  source: [{ from: 20, to: 23.6, text: "Bergab-Versuch: Schwane u. a., 1983" }],
  phrases: [
    { from: -1, to: 2.36, align: "left", gap: 2, lines: [{ size: S, words: [["Woher kommt", -1]] }, { size: S, words: [["eigentlich", -1]] }, { size: 126, words: [["Muskel-", -1, "b"]] }, { size: 126, words: [["kater?", -1, "b"]] }] },
    { from: 2.36, to: 4.66, lines: [{ size: S, words: [["Viele", 2.4], ["sagen:", 2.72], ["von", 3.39], ["der", 3.48]] }, { size: 122, words: [["Milchsäure.", 3.6, "b"]] }] },
    { from: 4.66, to: 6.77, lines: [{ size: S, words: [["Aber", 4.72], ["dabei", 4.92], ["fehlt", 5.24], ["ein", 5.56]] }, { size: 130, words: [["Puzzleteil.", 5.76, "r"]] }] },
    { from: 6.77, to: 9.64, lines: [{ size: S, words: [["Die", 6.8], ["Milchsäure", 6.92], ["ist", 7.6], ["nach", 7.73], ["etwa", 7.92]] }, { size: 96, words: [["einer Stunde", 8.24, "b"]] }, { size: 96, words: [["wieder", 8.88, "b"], ["weg.", 9.16, "r"]] }] },
    { from: 9.64, to: 12.6, lines: [{ size: S, words: [["Der", 9.68], ["Muskelkater", 9.84], ["kommt", 10.64], ["aber", 10.92]] }, { size: S, words: [["erst", 11.08], ["am", 11.28]] }, { size: 108, words: [["nächsten Tag!", 11.52, "r"]] }] },
    { from: 12.6, to: 14.36, lines: [{ size: S, words: [["Was", 12.64], ["steckt", 12.88], ["also", 13.12]] }, { size: 140, words: [["dahinter?", 13.36, "b"]] }] },
    { from: 14.36, to: 16.74, lines: [{ size: 102, words: [["Winzige", 14.4, "b"], ["Risse", 14.96, "r"]] }, { size: S, words: [["in", 15.32], ["den", 15.44]] }, { size: 100, words: [["Muskelfasern.", 15.6, "b"]] }] },
    { from: 16.74, to: 18.13, lines: [{ size: S, words: [["Dein", 16.76], ["Körper", 16.96]] }, { size: 108, words: [["repariert sie,", 17.28, "b"]] }] },
    { from: 18.13, to: 19.81, lines: [{ size: S, words: [["und", 18.16], ["der", 18.28], ["Muskel", 18.4]] }, { size: 108, words: [["passt sich an.", 18.8, "r"]] }] },
    { from: 19.81, to: 21.85, lines: [{ size: S, words: [["Besonders", 19.84], ["oft", 20.24], ["passiert", 20.56], ["das", 20.88]] }, { size: 122, words: [["beim", 21], ["Bremsen,", 21.2, "r"]] }] },
    { from: 21.85, to: 23.68, lines: [{ size: S, words: [["zum", 21.87], ["Beispiel", 22], ["beim", 22.4]] }, { size: 110, words: [["Bergabgehen.", 22.64, "b"]] }] },
    { from: 23.68, to: 24.63, lines: [{ size: S, words: [["Was", 23.72]] }, { size: 160, words: [["hilft?", 23.92, "r"]] }] },
    { from: 24.63, to: 27.25, lines: [{ size: 78, words: [["Lockere Bewegung", 24.68, "r"]] }, { size: S, words: [["und", 25.76], ["ein", 25.92], ["bisschen", 26.13]] }, { size: 100, words: [["Geduld.", 26.48, "b"]] }] },
    { from: 27.25, to: 29.9, lines: [{ size: S, words: [["Bei", 27.28], ["anhaltenden", 27.48], ["Beschwerden", 28.08]] }, { size: 96, words: [["helfen wir dir", 28.56, "b"]] }, { size: 96, words: [["gerne weiter.", 29.2, "r"]] }] },
  ],
};
const inQ = Easing.in(Easing.cubic);
const MUSCLE = "#E4574F", DARK = "#A92C2C", ACID = "#F5E27A", FUR = "#F2A03D";
const show = (v: number, a: number, b: number) => v >= a && v < b;
const io2 = (v: number, a: number, b: number) => pop(v, a, 13) * (1 - ramp(v, b - 0.22, b, inQ)); // pop in, shrink out

const Cat: React.FC<{ v: number }> = ({ v }) => <g strokeLinejoin="round" strokeLinecap="round">
  <path d="M-62 -18 L-58 -84 L-20 -58 H20 L58 -84 L62 -18 Q66 50 0 52 Q-66 50 -62 -18 Z" fill={FUR} stroke={LINE} strokeWidth={10} />
  <path d="M-10 -52 V-34 M10 -52 V-34" stroke="#B9661A" strokeWidth={8} />
  {Math.sin(v * 2.1) > 0.97 ? <path d="M-34 -8 h20 M14 -8 h20" stroke={LINE} strokeWidth={7} /> : <><circle cx={-24} cy={-8} r={8} fill={LINE} /><circle cx={24} cy={-8} r={8} fill={LINE} /></>}
  <path d="M-8 12 H8 L0 20 Z" fill={RED} stroke={LINE} strokeWidth={4} /><path d="M0 21 Q-4 33 -16 30 M0 21 Q4 33 16 30" stroke={LINE} strokeWidth={6} fill="none" />
  <path d="M-40 16 L-84 8 M-40 26 L-82 32 M40 16 L84 8 M40 26 L82 32" stroke="#fff" strokeWidth={5} />
</g>;
const Dumbbell: React.FC = () => <g stroke={LINE} strokeWidth={9} strokeLinejoin="round"><rect x={-60} y={-11} width={120} height={22} fill="#C6D0DB" />{[-1, 1].map((s) => <g key={s}><rect x={s * 56 - 15} y={-48} width={30} height={96} rx={9} fill="#5B6675" /><rect x={s * 84 - 11} y={-32} width={22} height={64} rx={8} fill={RED} /></g>)}</g>;
const Flask: React.FC<{ v: number; level: number }> = ({ v, level }) => <g strokeLinejoin="round">
  <clipPath id="fl"><path d="M-34 -160 V-60 L-122 110 Q-136 150 -92 152 H92 Q136 150 122 110 L34 -60 V-160 Z" /></clipPath>
  <path d="M-34 -160 V-60 L-122 110 Q-136 150 -92 152 H92 Q136 150 122 110 L34 -60 V-160 Z" fill="#CFEBFF" fillOpacity={0.22} />
  <g clipPath="url(#fl)"><path d={`M-150 ${160 - 200 * level + Math.sin(v * 5) * 5} Q-60 ${145 - 200 * level} 0 ${160 - 200 * level} T150 ${160 - 200 * level - Math.sin(v * 5) * 5} V170 H-150 Z`} fill={ACID} opacity={level > 0.02 ? 1 : 0} />
    {[...Array(6)].map((_, i) => { const k = (v * 0.55 + i / 6) % 1, y = 140 - k * 190; return y > 168 - 200 * level && <circle key={i} cx={-60 + i * 24 + Math.sin(v * 3 + i) * 6} cy={y} r={7 + (i % 3) * 3} fill="#fff" opacity={0.75} />; })}</g>
  <path d="M-34 -160 V-60 L-122 110 Q-136 150 -92 152 H92 Q136 150 122 110 L34 -60 V-160" fill="none" stroke={LINE} strokeWidth={22} /><path d="M-34 -160 V-60 L-122 110 Q-136 150 -92 152 H92 Q136 150 122 110 L34 -60 V-160" fill="none" stroke="#EEF5FB" strokeWidth={9} />
  <rect x={-50} y={-176} width={100} height={26} rx={12} fill="#EEF5FB" stroke={LINE} strokeWidth={8} />
</g>;
const Clock: React.FC<{ turn: number }> = ({ turn }) => { const a = (turn * 2 * Math.PI), h = (k: number, r: number) => `${Math.sin(k) * r} ${-Math.cos(k) * r}`; return <g>
  <circle r={112} fill="#fff" stroke={LINE} strokeWidth={40} /><circle r={112} fill="none" stroke={RED} strokeWidth={24} />
  {turn > 0.002 && (turn > 0.995 ? <circle r={92} fill={LIME} /> : <path d={`M0 0 L0 -92 A92 92 0 ${turn > 0.5 ? 1 : 0} 1 ${h(a, 92)} Z`} fill={LIME} />)}
  {[...Array(12)].map((_, i) => <path key={i} d={`M${h(i * Math.PI / 6, 76)} L${h(i * Math.PI / 6, 88)}`} stroke={LINE} strokeWidth={i % 3 ? 5 : 9} strokeLinecap="round" />)}
  <path d={`M0 0 L${h(a, 66)}`} stroke={LINE} strokeWidth={11} strokeLinecap="round" /><circle r={11} fill={LINE} /></g>; };

/* ---- puzzle 3 x 2, the lower middle piece is missing ---- */
const PS = 132, X0 = -198, Y0 = -142;
const edge = (p: Pt, q: Pt, n: Pt | null): string => {
  if (!n) return `L${q[0]} ${q[1]}`;
  const d: Pt = [q[0] - p[0], q[1] - p[1]], at = (f: number, o: number) => `${p[0] + d[0] * f + n[0] * o} ${p[1] + d[1] * f + n[1] * o}`;
  return `L${at(0.39, 0)} C${at(0.43, 8)} ${at(0.28, 32)} ${at(0.5, 32)} C${at(0.72, 32)} ${at(0.57, 8)} ${at(0.61, 0)} L${q[0]} ${q[1]}`;
};
const VERT = [[1, -1], [-1, 1]], HOR = [1, -1, 1]; // direction of the knobs between columns / rows
const piece = (c: number, r: number) => {
  const x = X0 + c * PS, y = Y0 + r * PS, a: Pt = [x, y], b: Pt = [x + PS, y], e: Pt = [x + PS, y + PS], f: Pt = [x, y + PS];
  return `M${x} ${y}` + edge(a, b, r ? [0, HOR[c]] : null) + edge(b, e, c < 2 ? [VERT[r][c], 0] : null) + edge(e, f, r ? null : [0, HOR[c]]) + edge(f, a, c ? [VERT[r][c - 1], 0] : null) + "Z";
};
const Picture: React.FC = () => <g><rect x={-240} y={-190} width={480} height={380} fill="#DDEBF7" />
  <path d="M-230 -10 H230" stroke="#F8F3E4" strokeWidth={52} /><path d="M-230 -10 H230" stroke={LINE} strokeWidth={6} opacity={0.15} />
  <path d="M-180 -10 C-110 -130 110 -130 180 -10 C110 110 -110 110 -180 -10 Z" fill={MUSCLE} stroke={LINE} strokeWidth={9} />
  {[-62, -32, 0, 32, 62].map((k) => <path key={k} d={`M-160 -10 C-90 ${-10 + k * 1.25} 90 ${-10 + k * 1.25} 160 -10`} stroke={DARK} strokeWidth={6} fill="none" />)}</g>;
const Piece: React.FC<{ c: number; r: number }> = ({ c, r }) => <g><clipPath id={`p${c}${r}`}><path d={piece(c, r)} /></clipPath><g clipPath={`url(#p${c}${r})`}><Picture /></g><path d={piece(c, r)} fill="none" stroke={LINE} strokeWidth={9} strokeLinejoin="round" /></g>;
const Puzzle: React.FC<{ v: number }> = ({ v }) => { // the lower left piece is missing
  const gx = X0 + PS * 0.5, gy = Y0 + PS * 1.5, pulse = 1 + 0.12 * Math.sin(v * 8);
  return <g>{[[0, 0], [1, 0], [2, 0], [1, 1], [2, 1]].map(([c, r]) => <Piece key={c + "-" + r} c={c} r={r} />)}
    {v < 14.55 && <><path d={piece(0, 1)} fill="#031a33" stroke={RED} strokeWidth={9} strokeDasharray="18 13" strokeDashoffset={-v * 40} strokeLinejoin="round" />
      <text textAnchor="middle" y={44} fontFamily={FONT} fontWeight={900} fontSize={82} fill={RED} transform={`translate(${gx} ${gy}) scale(${pulse * (1 - ramp(v, 14.3, 14.48))})`}>?</text></>}
  </g>;
};
/* ---- muscle fibres: tear, get patched, grow stronger ---- */
const TEARS: [number, number, number][] = [[0, -95, 14.96], [1, 110, 15.12], [2, -20, 15.3], [3, 150, 15.45], [3, -165, 15.6]];
const Fibres: React.FC<{ v: number }> = ({ v }) => {
  const heal = ramp(v, 18.3, 18.8, io), strong = pop(v, 18.8, 9), h = 84 + 20 * strong, step = 112 + 12 * strong;
  return <g>{[0, 1, 2, 3].map((i) => { const y = (i - 1.5) * step, pull = v < 16.7 && v > 14.9 ? Math.sin(v * 30 + i) * 2 : 0; return <g key={i} transform={`translate(${pull} ${y})`}>
      <rect x={-250} y={-h / 2} width={500} height={h} rx={h / 2} fill={MUSCLE} stroke={LINE} strokeWidth={11} />
      {[...Array(11)].map((_, k) => <path key={k} d={`M${-200 + k * 40} ${-h / 2 + 9} V${h / 2 - 9}`} stroke={DARK} strokeWidth={6} opacity={0.55} />)}
      <path d={`M-212 ${-h * 0.25} H212`} stroke="#fff" strokeWidth={9} opacity={0.35} strokeLinecap="round" />
    </g>; })}
    {TEARS.map(([i, x, t], k) => { const o = pop(v, t, 9) * (1 - heal); return o > 0.02 && <path key={k} transform={`translate(${x} ${(i - 1.5) * step}) scale(${1.45 * o} 1.45)`} d="M-15 -33 L3 -14 L-9 2 L8 17 L-6 33 L17 33 L26 16 L10 0 L24 -15 L12 -33 Z" fill="#031a33" stroke="#FFD9D5" strokeWidth={4} strokeLinejoin="round" />; })}
    {strong > 0 && [-110, 110].map((x) => <g key={x} opacity={Math.min(1, strong)} transform={`translate(${x} ${-318 - Math.abs(Math.sin(v * 5)) * 14}) scale(${strong})`}><path d="M0 44 V-34 M-25 -10 L0 -38 L25 -10" stroke={LINE} strokeWidth={32} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M0 44 V-34 M-25 -10 L0 -38 L25 -10" stroke={LIME} strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>)}
  </g>;
};
const Plasters: React.FC<{ v: number }> = ({ v }) => <>{[4, 2, 0, 1, 3].map((n, k) => {
  const [i, x] = TEARS[n], f = ramp(v, PATCH[k], PATCH[k] + 0.17, Easing.linear), s = 1.3 * (1 + 0.25 * Math.sin(f * Math.PI)) * pop(v, k ? PATCH[k] - 0.04 : 16.75, 14) * (1 - ramp(v, 18.45, 18.75, inQ));
  const a: Pt = f > 0 ? [460, 1180] : [405, 1095], tx = FIB.x + x, ty = FIB.y + (i - 1.5) * 112;
  return s > 0.01 && <g key={n} transform={`translate(${a[0] + (tx - a[0]) * f} ${a[1] + (ty - a[1]) * f - Math.sin(f * Math.PI) * 60}) scale(${s}) rotate(${(n % 2 ? 24 : -24) + (1 - f) * -200 * (k ? 1 : 0.2)})`}><rect x={-60} y={-21} width={120} height={42} rx={21} fill="#F4C7A4" stroke={LINE} strokeWidth={8} /><rect x={-20} y={-17} width={40} height={34} fill="#FBE6D4" />{[[-8, -6], [8, -6], [-8, 7], [8, 7]].map(([p, q]) => <circle key={p + "," + q} cx={p} cy={q} r={3.5} fill="#C98E63" />)}</g>;
})}</>;
/* ---- calendar: today training, tomorrow sore ---- */
const Calendar: React.FC<{ v: number }> = ({ v }) => {
  const k = ramp(v, 11.3, 11.75, io), page = (name: string, body: React.ReactNode, head: string) => <g><rect x={-130} y={-105} width={260} height={270} rx={22} fill="#fff" stroke={LINE} strokeWidth={11} /><path d="M-125 -50 V-83 Q-125 -100 -108 -100 H108 Q125 -100 125 -83 V-50 Z" fill={head} /><text y={-60} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={36} fill="#fff">{name}</text><g transform="translate(0 56)">{body}</g></g>;
  return <g>{page("MORGEN", <g transform={`scale(${1.05 * pop(v, 11.6, 8)})`}><Cat v={v} /></g>, RED)}
    {k < 1 && <g transform={`translate(0 -105) scale(1 ${1 - k}) translate(0 105)`}>{page("HEUTE", <g transform={`rotate(${Math.sin(v * 6) * 9})`}><Dumbbell /></g>, "#2F6FB0")}</g>}
    {[-98, 98].map((x) => <path key={x} d={`M${x} -130 V-92`} stroke={LINE} strokeWidth={17} strokeLinecap="round" />)}
  </g>;
};
/* ---- downhill: Wolli walks it himself ---- */
const Hill: React.FC<{ v: number }> = ({ v }) => {
  const k = ramp(v, 19.75, 20.1) * (1 - ramp(v, 23.5, 23.8, inQ)), w = walk(v), x = stage(v).x, fx = x + (w.i % 2 === 1 ? -51 : 51);
  return <g transform={`translate(0 ${(1 - k) * 520})`} opacity={Math.min(1, k * 3)}>
    <path d={`M75 ${HILL(75)} L905 ${HILL(905)} V1390 H75 Z`} fill="#8A623D" stroke={LINE} strokeWidth={12} strokeLinejoin="round" />
    {[[150, 1120], [210, 1270], [330, 1190], [460, 1265]].map(([a, b]) => <ellipse key={a} cx={a} cy={b} rx={24} ry={14} fill="#6E4C2D" />)}
    <path d={`M82 ${HILL(82) + 17} L894 ${HILL(894) + 13}`} stroke="#3F9B57" strokeWidth={26} /><path d={`M75 ${HILL(75)} L905 ${HILL(905)}`} stroke={LINE} strokeWidth={12} strokeLinecap="round" />
    {w.brake > 0 && [0, 1, 2].map((q) => <path key={q} d={`M${fx + 66 + (1 - w.brake) * 22} ${HILL(fx + 66) - 58 + q * 26} l34 ${(q - 1) * 10 + 10}`} stroke={RED} strokeWidth={13} strokeLinecap="round" opacity={w.brake} />)}
    <g transform={`translate(770 690) rotate(26.5) scale(${1.2 * pop(v, 20.2)})`}><path d="M-75 0 H52 M18 -34 L56 0 L18 34" stroke={LINE} strokeWidth={36} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M-75 0 H52 M18 -34 L56 0 L18 34" stroke="#fff" strokeWidth={19} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
  </g>;
};
const HEART = resample([...bez([0, 140], [-60, 80], [-165, 30], [-150, -60]), ...bez([-150, -60], [-135, -150], [-25, -140], [0, -60]), ...bez([0, -60], [25, -140], [135, -150], [150, -60]), ...bez([150, -60], [165, 30], [60, 80], [0, 140])]);
const RING = resample(Array.from({ length: 80 }, (_, i) => { const a = (i / 79) * Math.PI * 2 + Math.PI / 2; return [Math.cos(a) * 135, Math.sin(a) * 135] as Pt; }));

const At: React.FC<{ x: number; y: number; s?: number; rot?: number; children: React.ReactNode }> = ({ x, y, s = 1, rot = 0, children }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>{children}</g>;
const hero = (v: number) => {
  return <g transform={`translate(${-CX} ${-HERO_Y})`}>
    {show(v, -1, 2.6) && <g opacity={1 - ramp(v, 2.2, 2.55, io)}><rect x={-320} y={-400} width={1700} height={2900} fill="#0E7F88" /><rect x={-320} y={1385} width={1700} height={1100} fill="#0A5F68" /></g>}
    {show(v, -1, 2.6) && <g transform={`translate(0 ${ramp(v, 2.2, 2.55, inQ) * 620})`}>
      <path d={STAIRS} fill="#F2B33D" stroke={LINE} strokeWidth={12} strokeLinejoin="round" />
      {[[930, 1030, TREAD - STEPH], [725, 930, TREAD], [520, 725, TREAD + STEPH], [315, 520, TREAD + 2 * STEPH]].map(([p, q, y]) => <path key={p} d={`M${p - 8} ${y + 12} H${q}`} stroke="#FFE3A0" strokeWidth={17} strokeLinecap="round" />)}</g>}
    {show(v, 2.4, 4.72) && <At x={650} y={1104} s={1.8 * ramp(v, 2.62, 2.9) * (1 - ramp(v, 4.5, 4.72, inQ))} rot={Math.sin(v * 3) * 2}><Flask v={v} level={0.72} /></At>}
    {show(v, 4.68, 6.85) && <At x={PZ.x} y={PZ.y} s={PZ.s * io2(v, 4.72, 6.8)}><Puzzle v={v} /></At>}
    {show(v, 6.85, 9.7) && <><At x={238} y={1196} s={1.2 * io2(v, 6.95, 9.7)}><Flask v={v} level={0.72 * (1 - ramp(v, 7.9, 9.3, io))} /></At><At x={470} y={818} s={1.15 * io2(v, 7.05, 9.7)}><Clock turn={ramp(v, 7.9, 9.2, io)} /></At><Chip x={470} y={985} s={1.15 * pop(v, 8.35, 10) * (1 - ramp(v, 9.5, 9.68))} text="1 Std." bg={RED} color="#fff" /></>}
    {show(v, 9.64, 12.65) && <At x={CAL.x + (v > 11.9 && v < 12.3 ? Math.sin(v * 60) * 7 : 0)} y={CAL.y} s={CAL.s * io2(v, 9.7, 12.6)}><Calendar v={v} /></At>}
    {show(v, 12.6, 15.0) && <g opacity={1 - ramp(v, 14.78, 14.96)}><At x={PZ.x} y={PZ.y} s={PZ.s * pop(v, 12.75, 13) * (1 + 0.5 * ramp(v, 14.7, 14.96, inQ))}><Puzzle v={v} />{v >= 14.55 && <Piece c={0} r={1} />}</At>
      {v < 14.55 && (() => { const [x, y] = pieceAt(v); return <At x={x} y={y} s={PZ.s * pop(v, 12.95, 12)} rot={-10 * (1 - ramp(v, 14.12, 14.5, io))}><g transform={`translate(${-(X0 + PS / 2)} ${-(Y0 + PS * 1.5)})`}><Piece c={0} r={1} /></g></At>; })()}</g>}
    {show(v, 14.8, 19.85) && <g opacity={ramp(v, 14.8, 14.95)}><At x={FIB.x} y={FIB.y} s={(0.7 + 0.3 * ramp(v, 14.8, 15.0)) * (1 - ramp(v, 19.55, 19.8, inQ))}><Fibres v={v} /></At></g>}
    {show(v, 19.7, 23.85) && <Hill v={v} />}
    {show(v, 23.65, 30.15) && (() => { const a = ramp(v, 24.6, 25.0, io), b = ramp(v, 26.3, 26.65, io), c = ramp(v, 27.2, 27.6, io);
      const pts = c > 0 ? mix(RING, SHAPE.check, c) : b > 0 ? mix(HEART, RING, b) : mix(SHAPE.q, HEART, a), beat = a >= 1 && b === 0 ? 1 + 0.09 * Math.max(0, Math.sin(v * 11)) : 1, ang = (v - 26.5) * 5;
      return <At x={655} y={985} s={1.5 * pop(v, 23.85, 12) * beat * (1 - ramp(v, 29.7, 29.95, inQ))} rot={Math.sin(v * 3) * 4 * (1 - a)}>
        {b > 0.97 && c < 0.03 && <><circle r={135} fill="#fff" /><path d={`M0 0 L${Math.sin(ang) * 84} ${-Math.cos(ang) * 84} M0 0 L${Math.sin(ang / 12) * 56} ${-Math.cos(ang / 12) * 56}`} stroke={LINE} strokeWidth={14} strokeLinecap="round" /><circle r={13} fill={LINE} /></>}
        <Tube pts={pts} color={c > 0.5 ? LIME : RED} w={50 - 14 * b * (1 - c)} /><Dot s={1 - ramp(v, 24.55, 24.7)} color={RED} /></At>; })()}
  </g>;
};
const STAIRS = `M1030 1392 V${TREAD - STEPH} H925 V${TREAD} H720 V${TREAD + STEPH} H515 V${TREAD + 2 * STEPH} H310 V1392 Z`;
/* the "Kater" clings to Wolli's leg */
const ClingCat: React.FC<{ v: number }> = ({ v }) => { const w = stairs(v), o = 1 - ramp(v, 2.1, 2.3, inQ), wag = Math.sin(v * 9) * 16; return <At x={w.x + 128} y={w.y + 172} s={0.92 * o} rot={-8 + Math.sin(v * 8) * 5}>
  <path d={`M30 62 Q95 ${70 + wag} 92 ${8 + wag}`} stroke={LINE} strokeWidth={34} fill="none" strokeLinecap="round" /><path d={`M30 62 Q95 ${70 + wag} 92 ${8 + wag}`} stroke={FUR} strokeWidth={18} fill="none" strokeLinecap="round" />
  <ellipse cx={2} cy={52} rx={50} ry={44} fill={FUR} stroke={LINE} strokeWidth={10} />
  {[18, 70].map((y) => <g key={y}><path d={`M-20 ${y} H-92`} stroke={LINE} strokeWidth={36} strokeLinecap="round" /><path d={`M-20 ${y} H-92`} stroke={FUR} strokeWidth={20} strokeLinecap="round" /></g>)}
  <g transform="translate(6 -18)"><Cat v={v} /></g></At>; };
const front = (v: number) => show(v, -1, 2.35) ? <ClingCat v={v} /> : show(v, 16.72, 18.8) ? <Plasters v={v} /> : null;
export const Frage03: React.FC<{ guides?: boolean }> = ({ guides }) => <Reel plan={plan} guides={guides} hero={hero} front={front} />;
