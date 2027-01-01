import React from "react";
import { Easing } from "remotion";
import mouth from "./frage-03-mouth.json";
import { Chip, Dot, FONT, LIME, LINE, RED, Reel, SHAPE, Tube, bez, io, mix, pop, ramp, resample, type Plan, type Pt, wolliXY } from "./wolli-kit";

/* Wolli erklärt 03: Woher kommt Muskelkater? Opens an information gap (missing puzzle piece) instead of saying "wrong". */
const LOGO = 30.1, SECONDS = 34;
export const FRAMES_03 = SECONDS * 30;
const S = 50;
const plan: Plan = {
  seconds: SECONDS, logoAt: LOGO, vo: "frage-03-vo.mp3", mouth: mouth as number[],
  poses: [[-1, "shrug"], [2.45, "present"], [4.75, "think"], [5.75, "pointL"], [6.85, "idle"], [7.7, "present"], [9.1, "open"], [9.8, "idle"], [10.9, "think"], [12.7, "shrug"], [14.4, "up"], [15.0, "present"],
    [16.8, "pointL"], [18.2, "open"], [18.85, "up"], [19.9, "present"], [22.0, "pointL"], [23.75, "shrug"], [24.7, "up"], [25.1, "open"], [25.5, "up"], [26.1, "think"], [27.3, "open"], [30.1, "wave"]],
  blinks: [1.5, 4.2, 6.5, 9.0, 13.0, 16.2, 19.0, 21.5, 24.2, 27.0, 29.2, 32.3], worry: [[4.75, 5.7], [10.9, 12.5]],
  jumps: [[14.5, 0.45, 34], [18.85, 0.45, 30], [24.7, 0.4, 26], [25.15, 0.4, 26], [25.6, 0.4, 26]],
  whoosh: [2.35, 4.65, 6.75, 9.6, 12.55, 16.7, 19.75, 23.6, 27.2, 29.95], pops: [5.76, 9.16, 14.6, 17.3, 17.5, 17.7, 18.8, 26.48],
  cracks: [[14.96, 0.3], [15.12, 0.25], [15.3, 0.25]], hits: [[11.92, 0.3, 9, 0.03], [14.96, 0.3, 6, 0.02]],
  source: [{ from: 20, to: 23.6, text: "Bergab-Versuch: Schwane u. a., 1983" }],
  phrases: [
    { from: -1, to: 2.36, lines: [{ size: S, words: [["Woher kommt eigentlich", -1]] }, { size: 116, words: [["Muskelkater?", -1, "r"]] }] },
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
const Puzzle: React.FC<{ v: number; fit: number }> = ({ v, fit }) => {
  const P = (c: number, r: number, t?: string) => <g key={c + "-" + r} transform={t}><clipPath id={`p${c}${r}`}><path d={piece(c, r)} /></clipPath><g clipPath={`url(#p${c}${r})`}><Picture /></g><path d={piece(c, r)} fill="none" stroke={LINE} strokeWidth={9} strokeLinejoin="round" /></g>;
  const gx = X0 + PS * 1.5, gy = Y0 + PS * 1.5, pulse = 1 + 0.12 * Math.sin(v * 8);
  return <g>{[[0, 0], [1, 0], [2, 0], [0, 1], [2, 1]].map(([c, r]) => P(c, r))}
    {fit < 1 && <><path d={piece(1, 1)} fill="#031a33" stroke={RED} strokeWidth={9} strokeDasharray="18 13" strokeDashoffset={-v * 40} strokeLinejoin="round" />
      <text x={gx} y={gy + 36} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={96} fill={RED} transform={`translate(${gx} ${gy}) scale(${pulse * (1 - ramp(fit, 0.5, 0.9))}) translate(${-gx} ${-gy})`}>?</text></>}
    {fit > 0 && P(1, 1, `translate(${(1 - fit) * 300} ${(1 - fit) * -60}) rotate(${(1 - fit) * 50} ${gx} ${gy})`)}
  </g>;
};
/* ---- muscle fibres: tear, get patched, grow stronger ---- */
const TEARS: [number, number, number][] = [[0, -95, 14.96], [1, 110, 15.12], [2, -20, 15.3], [3, 150, 15.45], [3, -165, 15.6]];
const Fibres: React.FC<{ v: number }> = ({ v }) => {
  const heal = ramp(v, 18.3, 18.8, io), strong = pop(v, 18.8, 9), h = 56 + 16 * strong, step = 74 + 9 * strong;
  return <g>{[0, 1, 2, 3].map((i) => { const y = (i - 1.5) * step, pull = v < 16.7 && v > 14.9 ? Math.sin(v * 30 + i) * 2 : 0; return <g key={i} transform={`translate(${pull} ${y})`}>
      <rect x={-300} y={-h / 2} width={600} height={h} rx={h / 2} fill={MUSCLE} stroke={LINE} strokeWidth={10} />
      {[...Array(15)].map((_, k) => <path key={k} d={`M${-262 + k * 37.5} ${-h / 2 + 8} V${h / 2 - 8}`} stroke={DARK} strokeWidth={5} opacity={0.55} />)}
      <path d={`M-270 ${-h * 0.24} H270`} stroke="#fff" strokeWidth={7} opacity={0.35} strokeLinecap="round" />
    </g>; })}
    {TEARS.map(([i, x, t], k) => { const o = pop(v, t, 9) * (1 - heal), y = (i - 1.5) * step; return <g key={k} transform={`translate(${x} ${y})`}>
      {o > 0.02 && <path transform={`scale(${o} 1)`} d="M-15 -33 L3 -14 L-9 2 L8 17 L-6 33 L17 33 L26 16 L10 0 L24 -15 L12 -33 Z" fill="#031a33" stroke="#FFD9D5" strokeWidth={4} strokeLinejoin="round" />}
      {v > 17.2 && (() => { const s = pop(v, 17.25 + k * 0.1, 10) * (1 - ramp(v, 18.45, 18.75, inQ)); return s > 0.01 && <g transform={`scale(${s}) rotate(${k % 2 ? 24 : -24})`}><rect x={-60} y={-21} width={120} height={42} rx={21} fill="#F4C7A4" stroke={LINE} strokeWidth={8} /><rect x={-20} y={-17} width={40} height={34} fill="#FBE6D4" />{[[-8, -6], [8, -6], [-8, 7], [8, 7]].map(([a, b]) => <circle key={a + "," + b} cx={a} cy={b} r={3.5} fill="#C98E63" />)}</g>; })()}
    </g>; })}
    {strong > 0 && [-1, 1].map((s) => <g key={s} opacity={Math.min(1, strong)} transform={`translate(${s * 348} ${-Math.abs(Math.sin(v * 5)) * 14}) scale(${strong})`}><path d="M0 44 V-34 M-25 -10 L0 -38 L25 -10" stroke={LINE} strokeWidth={32} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M0 44 V-34 M-25 -10 L0 -38 L25 -10" stroke={LIME} strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>)}
  </g>;
};
/* ---- calendar: today training, tomorrow sore ---- */
const Calendar: React.FC<{ v: number }> = ({ v }) => {
  const k = ramp(v, 11.3, 11.75, io), page = (name: string, body: React.ReactNode, head: string) => <g><rect x={-130} y={-105} width={260} height={270} rx={22} fill="#fff" stroke={LINE} strokeWidth={11} /><path d="M-125 -50 V-83 Q-125 -100 -108 -100 H108 Q125 -100 125 -83 V-50 Z" fill={head} /><text y={-60} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} fill="#fff">{name}</text><g transform="translate(0 56)">{body}</g></g>;
  return <g>{page("MORGEN", <g transform={`scale(${1.05 * pop(v, 11.6, 8)})`}><Cat v={v} /></g>, RED)}
    {k < 1 && <g transform={`translate(0 -105) scale(1 ${1 - k}) translate(0 105)`}>{page("HEUTE", <g transform={`rotate(${Math.sin(v * 6) * 9})`}><Dumbbell /></g>, "#2F6FB0")}</g>}
    {[-70, 70].map((x) => <path key={x} d={`M${x} -130 V-92`} stroke={LINE} strokeWidth={17} strokeLinecap="round" />)}
    {v > 11.9 && [...Array(8)].map((_, i) => { const a = (i / 8) * Math.PI * 2 + 0.4, q = (v * 2.2 + (i % 2) * 0.5) % 1; return <path key={i} d={`M${Math.cos(a) * (190 + q * 30)} ${30 + Math.sin(a) * (165 + q * 12)} l${Math.cos(a) * 30} ${Math.sin(a) * 18}`} stroke={RED} strokeWidth={11} strokeLinecap="round" opacity={(1 - q) * (Math.abs(Math.cos(a)) > 0.5 ? 1 : 0)} />; })}
  </g>;
};
/* ---- downhill ---- */
const Boot: React.FC = () => <g strokeLinejoin="round"><path d="M-46 -104 H26 L28 -52 Q84 -46 90 -12 V6 H-50 Z" fill="#B8733A" stroke={LINE} strokeWidth={10} /><path d="M-56 4 H94 V22 H-56 Z" fill="#3B424C" stroke={LINE} strokeWidth={9} /><path d="M-52 -106 H32 V-84 H-52 Z" fill="#F4C7A4" stroke={LINE} strokeWidth={9} /><path d="M6 -70 H30 M10 -50 H38" stroke="#fff" strokeWidth={8} strokeLinecap="round" /></g>;
const Hill: React.FC<{ v: number }> = ({ v }) => {
  const st = (v - 20.1) / 0.85, n = Math.min(3.999, Math.max(0, st)), i = Math.floor(n), f = Math.min(1, (n - i) / 0.5), p = (i + io(f)) / 4, lift = Math.sin(f * Math.PI) * 30, brake = f >= 1 ? 1 - ((n - i) - 0.5) / 0.5 : 0, x = -250 + p * 380, y = -72 + (x + 250) * 0.44;
  return <g><path d="M-345 -108 L345 178 Q350 190 330 190 H-330 Q-345 190 -345 172 Z" fill={LIME} stroke={LINE} strokeWidth={11} strokeLinejoin="round" /><path d="M-318 -66 V160 H240 Z" fill="#8FB11A" opacity={0.55} />
    <g transform={`translate(${x} ${y - lift}) rotate(${23 - 8 * Math.sin(f * Math.PI)})`}><Boot />
      {brake > 0 && [0, 1, 2].map((q) => <path key={q} d={`M${112 + (1 - brake) * 22} ${-26 + q * 22} l30 ${(q - 1) * 9}`} stroke={RED} strokeWidth={11} strokeLinecap="round" opacity={brake} />)}</g>
    <g transform={`translate(215 -75) rotate(24) scale(${pop(v, 20.1)})`}><path d="M-75 0 H52 M18 -34 L56 0 L18 34" stroke={LINE} strokeWidth={36} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M-75 0 H52 M18 -34 L56 0 L18 34" stroke="#fff" strokeWidth={19} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
  </g>;
};
const HEART = resample([...bez([0, 140], [-60, 80], [-165, 30], [-150, -60]), ...bez([-150, -60], [-135, -150], [-25, -140], [0, -60]), ...bez([0, -60], [25, -140], [135, -150], [150, -60]), ...bez([150, -60], [165, 30], [60, 80], [0, 140])]);
const RING = resample(Array.from({ length: 80 }, (_, i) => { const a = (i / 79) * Math.PI * 2 + Math.PI / 2; return [Math.cos(a) * 135, Math.sin(a) * 135] as Pt; }));

const hero = (v: number) => {
  const head = wolliXY(plan, v).y - 1150;
  const q = (k: number) => `translate(0 ${(head + 19) * (1 - k)}) rotate(${Math.sin(v * 3) * 4 * (1 - k)} 0 190) scale(${0.9 + 0.1 * k})`;
  return <>
    {show(v, -1, 2.45) && (() => { const o = 1 - ramp(v, 2.2, 2.42, inQ); return <><g transform={`translate(-275 -20) scale(${0.95 * o}) rotate(${Math.sin(v * 5) * 10})`}><Dumbbell /></g><g transform={`translate(275 ${-10 - Math.abs(Math.sin(v * 4)) * 10}) scale(${0.95 * o})`}><Cat v={v} /></g>
      <g transform={`scale(${o})`}><g transform={q(0)}><Tube pts={SHAPE.q} color={RED} /><Dot s={1} color={RED} /></g></g></>; })()}
    {show(v, 2.4, 4.72) && <g transform={`scale(${io2(v, 2.45, 4.72)}) rotate(${Math.sin(v * 3) * 3})`}><Flask v={v} level={0.72} /></g>}
    {show(v, 4.68, 6.85) && <g transform={`translate(0 15) scale(${io2(v, 4.72, 6.85)})`}><Puzzle v={v} fit={0} /></g>}
    {show(v, 6.8, 9.7) && <g transform={`scale(${io2(v, 6.85, 9.7)})`}><g transform="translate(-165 10) scale(0.92)"><Flask v={v} level={0.72 * (1 - ramp(v, 7.9, 9.3, io))} /></g><g transform="translate(185 10)"><Clock turn={ramp(v, 7.9, 9.2, io)} /></g></g>}
    {show(v, 9.64, 12.65) && <g transform={`translate(0 5) scale(${io2(v, 9.7, 12.65)})`}><Calendar v={v} /></g>}
    {show(v, 12.6, 15.0) && <g transform={`translate(0 15) scale(${pop(v, 12.65, 13) * (1 + 1.1 * ramp(v, 14.68, 14.96, inQ))})`} opacity={1 - ramp(v, 14.78, 14.96)}><Puzzle v={v} fit={ramp(v, 14.22, 14.6, io)} /></g>}
    {show(v, 14.8, 19.85) && <g transform={`scale(${0.94 * (0.6 + 0.4 * ramp(v, 14.8, 15.0)) * (1 - ramp(v, 19.62, 19.85, inQ))})`} opacity={ramp(v, 14.8, 14.95)}><Fibres v={v} /></g>}
    {show(v, 19.8, 23.75) && <g transform={`scale(${io2(v, 19.85, 23.75)})`}><Hill v={v} /></g>}
    {show(v, 23.65, 30.15) && (() => { const a = ramp(v, 24.6, 25.0, io), b = ramp(v, 26.3, 26.65, io), c = ramp(v, 27.2, 27.6, io);
      const pts = c > 0 ? mix(RING, SHAPE.check, c) : b > 0 ? mix(HEART, RING, b) : mix(SHAPE.q, HEART, a), beat = a >= 1 && b === 0 ? 1 + 0.09 * Math.max(0, Math.sin(v * 11)) : 1, ang = (v - 26.5) * 5;
      return <g transform={`scale(${pop(v, 23.7, 12) * beat * (1 - ramp(v, 29.85, 30.1, inQ))})`}><g transform={q(a)}>
        {b > 0.97 && c < 0.03 && <><circle r={135} fill="#fff" /><path d={`M0 0 L${Math.sin(ang) * 84} ${-Math.cos(ang) * 84} M0 0 L${Math.sin(ang / 12) * 56} ${-Math.cos(ang / 12) * 56}`} stroke={LINE} strokeWidth={14} strokeLinecap="round" /><circle r={13} fill={LINE} /></>}
        <Tube pts={pts} color={c > 0.5 ? LIME : RED} w={52 - 14 * b * (1 - c)} /><Dot s={1 - ramp(v, 24.55, 24.7)} color={RED} /></g></g>; })()}
  </>;
};
const front = (v: number) => show(v, 8.3, 9.7) ? <g transform="translate(677 958)"><Chip x={0} y={0} s={pop(v, 8.35, 10) * (1 - ramp(v, 9.5, 9.68))} text="1 Std." bg={RED} color="#fff" /></g> : null;
export const Frage03: React.FC<{ guides?: boolean }> = ({ guides }) => <Reel plan={plan} guides={guides} hero={hero} front={front} />;
