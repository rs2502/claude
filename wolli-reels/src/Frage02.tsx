import React from "react";
import { Easing } from "remotion";
import mouth from "./frage-02-mouth.json";
import { BONE, Chip, Cross, Dot, FLUID, FONT, LIME, LINE, RED, Reel, SHAPE, Tube, arc, io, mix, pop, ramp, resample, rnd, type Plan, type Pt, wolliXY } from "./wolli-kit";

/* Wolli erklärt 02: Warum bist du morgens größer als abends? */
const T = { logo: 29.3, seconds: 33.2 };
export const FRAMES_02 = Math.round(T.seconds * 30);
const S = 50;
const plan: Plan = {
  seconds: T.seconds, logoAt: T.logo, vo: "frage-02-vo.mp3", mouth: mouth as number[],
  poses: [[-1, "shrug"], [2.65, "think"], [5.22, "no"], [6.15, "up"], [8.15, "present"], [10.5, "pointL"], [12.2, "idle"], [12.95, "shrug"], [14.7, "open"], [16.0, "up"], [16.9, "open"], [19.2, "jump"], [22.4, "think"],
    [24.05, "up"], [24.55, "open"], [25.05, "wave"], [25.5, "pointL"], [25.95, "jump"], [26.6, "open"], [29.3, "wave"]],
  blinks: [1.6, 4.5, 7.4, 9.9, 12.0, 15.1, 18.3, 21.0, 23.3, 27.0, 28.9, 31.6], worry: [[2.7, 5.1], [13.0, 14.5]],
  jumps: [[16.85, 5.3, 26], [24.05, 0.45, 30], [25.0, 0.45, 30], [25.95, 0.45, 30]],
  whoosh: [2.6, 6.0, 8.05, 16.5, 22.25, 26.45, 29.15], pops: [5.2, 7.12, 9.48, 11.28, 13.76, 15.92, 20.84, 24.05, 25.05],
  hits: [[5.2, 0.3, 10, 0.03], [20.84, 0.25, 0, 0.03]],
  source: [{ from: 6.4, to: 8.1, text: "Im Schnitt 19 mm: Tyrrell u. a., 1985" }, { from: 19.2, to: 22.3, text: "Quelle: NASA" }],
  phrases: [
    { from: -1, to: 2.6, lines: [{ size: S, words: [["Warum bist du morgens", -1]] }, { size: 134, words: [["größer", -1, "r"]] }, { size: S, words: [["als abends?", -1]] }] },
    { from: 2.6, to: 5.18, lines: [{ size: S, words: [["Viele", 2.64], ["denken:", 2.96], ["das", 3.6], ["ist", 3.84], ["doch", 4.04]] }, { size: 126, words: [["Einbildung.", 4.24, "b"]] }] },
    { from: 5.18, to: 6.03, lines: [{ size: 168, words: [["FALSCH!", 5.2, "r"]] }] },
    { from: 6.03, to: 8.09, lines: [{ size: 92, words: [["Es", 6.05], ["sind", 6.16], ["1 bis 2", 6.48, "b"]] }, { size: 120, words: [["Zentimeter.", 7.12, "r"]] }] },
    { from: 8.09, to: 10.42, lines: [{ size: S, words: [["Zwischen", 8.11], ["deinen", 8.44], ["Wirbeln", 8.72], ["sitzen", 9.12]] }, { size: 102, words: [["Bandscheiben.", 9.48, "r"]] }] },
    { from: 10.42, to: 12.12, lines: [{ size: S, words: [["Die", 10.44], ["sind", 10.52], ["wie", 10.8], ["kleine", 10.96]] }, { size: 128, words: [["Schwämme.", 11.28, "b"]] }] },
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
const CLOUD = resample(Array.from({ length: 120 }, (_, i) => { const a = (i / 119) * Math.PI * 2 - 2.6; return [150 * Math.cos(a), 78 * Math.sin(a) - 15] as Pt; }));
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
  const s = pop(v, 6.1, 13) * (1 - ramp(v, 7.9, 8.1, inQ)), one = 112, f = ramp(v, 6.5, 6.9, io) + ramp(v, 6.95, 7.4, io);
  return <g transform={`scale(${s})`}>
    <rect x={-310} y={-75} width={620} height={150} rx={18} fill="#FFD45C" stroke={LINE} strokeWidth={11} />
    <rect x={-280} y={-69} width={one * f} height={138} fill={LIME} />
    {[...Array(51)].map((_, i) => <path key={i} d={`M${-280 + i * 11.2} -69 v${i % 10 ? (i % 5 ? 26 : 40) : 58}`} stroke={LINE} strokeWidth={i % 10 ? 3 : 6} />)}
    {[0, 1, 2, 3, 4, 5].map((n) => <text key={n} x={-280 + n * one + (n === 5 ? -14 : n ? 0 : 16)} y={46} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill={LINE}>{n}</text>)}
    {f > 0.05 && <path d={`M${-280 + one * f} -84 V6`} stroke={RED} strokeWidth={12} strokeLinecap="round" />}
  </g>;
};
const discH = (v: number) => 46 - 24 * ramp(v, 12.95, 14.1, io) + 24 * ramp(v, 15.1, 16.1, io);

const hero = (v: number) => {
  const head = wolliXY(plan, v).y - 1150, show = (a: number, b: number) => v >= a && v < b;
  const q = (k: number, wob = Math.sin(v * 3) * 4) => `translate(0 ${(head + 19) * (1 - k)}) rotate(${wob * (1 - k)} 0 190) scale(${0.9 + 0.1 * k})`;
  return <>
    {/* question mark between sun and moon -> thought cloud, crossed out */}
    {show(-1, 6.1) && (() => { const k = ramp(v, 3.3, 3.85, io), out = 1 - ramp(v, 5.9, 6.08, inQ), side = 1 - ramp(v, 2.55, 2.8, inQ); return <>
      <Sun x={-290} y={-30} s={side * (1 + 0.14 * pop(v, 0.72) * (1 - ramp(v, 1.1, 1.3)))} v={v} /><Moon x={290} y={-30} s={side * (1 + 0.14 * pop(v, 1.84) * (1 - ramp(v, 2.2, 2.4)))} v={v} />
      <g transform={`scale(${out})`}><g transform={q(k)}>
        <Tube pts={mix(SHAPE.q, CLOUD, k)} color={k > 0.5 ? "#DCE6F5" : RED} w={52 - 34 * k} /><Dot s={1 - ramp(v, 3.25, 3.4)} color={RED} />
        {v > 3.68 && <g transform={`scale(${0.55 + 0.45 * pop(v, 3.68, 12)})`} opacity={ramp(v, 3.68, 3.76)}>{PUFFS.map(([x, y, c]) => <circle key={x} cx={x} cy={y} r={c} fill="#fff" stroke={LINE} strokeWidth={20} />)}{PUFFS.map(([x, y, c]) => <circle key={"f" + x} cx={x} cy={y} r={c} fill="#fff" />)}<ellipse cx={0} cy={-12} rx={120} ry={60} fill="#fff" /></g>}
        {[0, 1, 2].map((i) => <circle key={i} cx={(i - 1) * 64} cy={-15 + Math.sin(v * 7 - i) * 8} r={17 * pop(v, 3.95 + i * 0.12)} fill={LINE} />)}
        <circle cx={60} cy={128} r={20 * pop(v, 3.9)} fill="#fff" stroke={LINE} strokeWidth={8} /><circle cx={32} cy={172} r={12 * pop(v, 4.0)} fill="#fff" stroke={LINE} strokeWidth={7} />
      </g><Cross v={v} at={5.22} /></g></>; })()}
    {show(6.05, 8.12) && <Ruler v={v} />}
    {/* spine: discs, sponges, day, night */}
    {show(8.1, 16.65) && (() => { const h = discH(v), s = pop(v, 8.15, 13) * (1 - ramp(v, 16.4, 16.62, inQ)), top = stackTop(h); return <g transform={`scale(${s})`}>
      {v > 12.9 && <g opacity={ramp(v, 12.9, 13.2)}><path d={`M-260 ${stackTop(46)} H260`} stroke="#fff" strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round" /></g>}
      <Spine h={h} sponge={ramp(v, 11.2, 11.45)} glow={show(9.45, 10.9) ? 0.5 + 0.5 * Math.sin((v - 9.45) * 11) : 0} wet={h / 46} />
      {show(12.4, 15.0) && <g transform={`translate(0 ${top - 8 - (1 - ramp(v, 12.5, 12.9, inQ)) * 90 - ramp(v, 14.65, 14.95) * 90})`} opacity={ramp(v, 12.45, 12.65) * (1 - ramp(v, 14.7, 14.95))}>
        <path d="M-62 0 L-46 -62 H46 L62 0 Z" fill="#5B6675" stroke={LINE} strokeWidth={9} strokeLinejoin="round" /><text y={-17} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={38} fill="#fff">kg</text></g>}
      <Sun x={-310} y={-60} s={pop(v, 12.2) * (1 - ramp(v, 14.55, 14.75))} v={v} /><Moon x={-310} y={-60} s={pop(v, 14.7)} v={v} />
      {show(13.1, 14.9) && [...Array(14)].map((_, i) => { const t0 = 13.15 + rnd(i) * 1.0, k = (v - t0) / 0.7, d = i % 2 ? 1 : -1, y0 = 185 - VH * (1 + (i % 4 > 1 ? 1 : 0)) - h * (i % 4 > 1 ? 1.5 : 0.5); return k > 0 && k < 1 && <Drop key={i} x={d * (135 + k * 130)} y={y0 - 30 * k + 110 * k * k} s={0.75 + rnd(i, 2) * 0.4} o={1 - k ** 3} />; })}
      {show(14.9, 16.4) && [...Array(14)].map((_, i) => { const t0 = 14.95 + rnd(i) * 0.75, k = (v - t0) / 0.6, d = i % 2 ? 1 : -1, y0 = 185 - VH * (1 + (i % 4 > 1 ? 1 : 0)) - h * (i % 4 > 1 ? 1.5 : 0.5); return k > 0 && k < 1 && <Drop key={i} x={d * (270 - k * 150)} y={y0 - 20 * (1 - k)} s={(0.75 + rnd(i, 2) * 0.4) * (1 - 0.4 * k)} o={Math.min(1, k * 4)} />; })}
    </g>; })()}
    {/* space */}
    {show(16.55, 22.4) && (() => { const o = ramp(v, 16.6, 16.9) * (1 - ramp(v, 22.15, 22.38)), up = ramp(v, 17.75, 18.2, io), grow = ramp(v, 19.9, 21.1, io), h = 40 + 24 * grow; return <g opacity={o}>
      {[...Array(26)].map((_, i) => <circle key={i} cx={(rnd(i) - 0.5) * 820} cy={(rnd(i, 2) - 0.5) * 370} r={(2 + rnd(i, 3) * 4) * (0.7 + 0.3 * Math.sin(v * 5 + i))} fill="#fff" />)}
      <g transform={`translate(${-285 * up} ${-95 * up}) scale(${pop(v, 16.8, 12) * (1 - 0.55 * up)})`}>
        <clipPath id="earth"><circle r={130} /></clipPath><circle r={130} fill="#2F8FD8" stroke={LINE} strokeWidth={11} />
        <g clipPath="url(#earth)" fill={LIME} transform={`translate(${Math.sin(v * 0.8) * 14} 0)`}><path d="M-120 -70 Q-60 -130 0 -80 Q20 -40 -30 -20 Q-70 30 -110 0 Z" /><path d="M20 10 Q80 -30 120 20 Q100 90 50 100 Q10 70 20 10 Z" /><path d="M-60 60 Q-30 50 -20 90 L-60 120 Z" /></g></g>
      {v > 17.75 && <g transform={`translate(0 ${-14 + Math.sin(v * 1.7) * 7}) rotate(${Math.sin(v * 1.3) * 4}) scale(${0.8 * pop(v, 17.9, 13)})`}>
        <g transform={`translate(0 ${24 * grow})`}><Spine h={h} sponge={1} glow={0} wet={1} /></g>
      </g>}
      {grow > 0 && <g opacity={ramp(v, 19.9, 20.1)} transform="translate(-35 0)"><path d={`M235 ${-20 - 125 * (0.55 + 0.45 * grow)} V${-20 + 155 * (0.55 + 0.45 * grow)} M209 ${6 - 125 * (0.55 + 0.45 * grow)} L235 ${-20 - 125 * (0.55 + 0.45 * grow)} L261 ${6 - 125 * (0.55 + 0.45 * grow)} M209 ${-46 + 155 * (0.55 + 0.45 * grow)} L235 ${-20 + 155 * (0.55 + 0.45 * grow)} L261 ${-46 + 155 * (0.55 + 0.45 * grow)}`} stroke={RED} strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <Chip x={325} y={-5} s={0.95 * pop(v, 20.84, 9)} text="+ 5 cm" bg={RED} color="#fff" /></g>}
    </g>; })()}
    {/* question mark -> keep changing -> tick */}
    {show(22.3, 29.35) && (() => { const a = ramp(v, 24.0, 24.45, io), b = ramp(v, 26.5, 26.95, io), turn = (v - 24.4) * 150 * (v > 24.4 ? 1 : 0) * (1 - b), col = b > 0.5 || a > 0.5 ? LIME : RED;
      const pts = b > 0 ? mix(CYCLE, SHAPE.check, b) : mix(SHAPE.q, CYCLE, a), e = pts[pts.length - 1];
      return <g transform={`scale(${pop(v, 22.35, 12) * (1 - ramp(v, 29.0, 29.3, inQ))})`}><g transform={q(a)}><g transform={`rotate(${b > 0 ? ((26.5 - 24.4) * 150 % 360) * (1 - b) : turn} 0 ${10 * a})`}>
        <Tube pts={pts} color={col} w={52} /><Dot s={1 - ramp(v, 23.95, 24.1)} color={RED} />
        {a > 0.95 && b < 0.05 && <path transform={`translate(${e[0]} ${e[1]}) rotate(${-60 + 360 * 65 / 79 + 90})`} d="M-12 -58 L74 0 L-12 58 Z" fill={LIME} stroke={LINE} strokeWidth={10} strokeLinejoin="round" />}
      </g></g></g>; })()}
  </>;
};
const helmet = (v: number) => { const s = pop(v, 16.85, 12) * (1 - ramp(v, 22.1, 22.35)); return s < 0.01 ? null : <g transform={`scale(${s})`}>
  <circle r={196} fill="#CFEBFF" fillOpacity={0.16} stroke={LINE} strokeWidth={20} /><circle r={196} fill="none" stroke="#EEF5FB" strokeWidth={10} /><path d="M-150 -62 Q-120 -130 -62 -152" stroke="#fff" strokeWidth={13} opacity={0.8} fill="none" strokeLinecap="round" /></g>; };

export const Frage02: React.FC<{ guides?: boolean }> = ({ guides }) => <Reel plan={plan} guides={guides} hero={hero} gear={helmet} />;
