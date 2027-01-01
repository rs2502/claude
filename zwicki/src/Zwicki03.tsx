import React from "react";
import mouth from "./zwicki-03-mouth.json";
import words from "./zwicki-03-words.json";
import { At, LINE, Pt, io, pop, ramp, win } from "./wolli-kit";
import { Clipboard, GREEN, HOT, NAVY, Person, ZwickiReel } from "./zwicki-kit";
import { BigLeg, Clock, Close, G, Glass, Hero, K, MUS, OUT, Rays, Raw, Tag, lifted, Txt, on, plan, show, timer } from "./zwicki-parts";

/* Zwicki erklärt 03: Muskelkater */
const END = 35.35, T = timer(words as Raw);
const A = { milk: T("Ist"), fib: T("Vermutlich"), day: T("Am", 2), down: T("Besonders"), help: T("Was"), step: T("langsam") - 0.2, warn: T("Ist", 4), doc: T("Dann"), ask: T("Und", 3) };
const PL = [0.0, 0.75, 1.5, 2.2], W0 = [9.1, 9.6, 10.4];
const P = plan(3, words as Raw, mouth, END, `
Warum kommt / *Muskelkater / erst am nächsten Tag?
Ist das / *Milchsäure?
Von / !wegen!
Die ist nach etwa einer / *Stunde wieder !weg.
Vermutlich sind es / winzige *Schäden / in deinen !Muskelfasern.
Dein Körper / *repariert sie,
und dabei wird der Muskel / !empfindlich.
Das / *dauert.
Am schlimmsten ist es nach / *ein *bis *drei / !Tagen.
Besonders fies: / *bergab !laufen!
Da *bremst dein Muskel, / während er / !lang !gezogen wird.
Was / !hilft?
Locker / *bewegen,
und langsam / !steigern.
Ist dein Urin / !dunkel,
oder *schwillt / der Muskel stark an?
Dann geh / !sofort zum *Arzt.
Und wo / *zwickt’s / bei !dir?
*Schreib’s / !mir!`, [[-9, "#FFBE7D", "#FFB068"], [A.milk - 0.1, "#9FD8FF", "#88CBF8"], [A.fib - 0.1, "#FFD3DE", "#FFC1D0"], [A.day - 0.1, "#C9BDFF", "#BAABFC"], [A.down - 0.1, "#9FD8FF", "#88CBF8"], [A.help - 0.1, "#A6E8C6", "#8FDEB4"], [A.warn - 0.1, "#FFD2BF", "#FFC2AA"], [A.ask - 0.1, "#FFC933", "#FFB61A"]],
  { fit: { 1: [36, 848], 2: [45, 900], 3: [108, 966], 5: [50, 976], 6: [36, 982] },
    pops: [...PL, 4.88, 7.68, ...W0, 12.1, 17.28, 17.52, 17.7, 28.5, A.doc, A.ask + 0.4, A.ask + 0.68, A.ask + 0.96], hits: [...PL.map((t) => [t, 0.2, 5] as [number, number, number]), [4.88, 0.3, 12]], source: [{ from: 5.8, to: A.fib - 0.1, text: "Cheung u. a., Sports Medicine, 2003", y: 1440 }, { from: 17.4, to: A.down - 0.1, text: "Höhepunkt meist nach 24 bis 72 Stunden", y: 1440 }] });
const yank = (v: number) => { const p = [...PL].reverse().find((t) => t <= v) ?? -9; return Math.exp(-(v - p) * 5) * (v < 2.9 ? 1 : 0); };
const slope = (x: number) => 1150 + x * 0.24;
const BAR = [[270, 250], [540, 330], [810, 280]];
const scene = (v: number, env: number) => {
  const yk = yank(v), drag = 0.25 + 0.75 * yk, thigh: Pt = [600, 1262], grip: Pt = [520 - drag * 90, 1235 - drag * 46];
  const px = 560 + ramp(v, A.down, A.help, (q) => q) * 170, stepc = Math.sin(v * 7), dayT = [T("ein"), T("bis"), T("drei")], lang = ramp(v, T("lang"), T("lang") + 0.6, io);
  const pl = show(v, A.fib, A.day) ? Math.exp(-(((v - A.fib) % 0.9)) * 3.4) : 0, hurt = show(v, T("empfindlich"), A.day) ? 0.5 + 0.5 * Math.sin(v * 14) : 0;
  const mirror = win(v, T("Locker"), A.step), sw = Math.sin(v * 5.2);
  return <>
    <G wide v={v} a={-1} b={A.milk}><path d="M-20 1950 V1180 H430 V1290 H680 V1400 H1100 V1950 Z" fill="#fff" {...K} strokeWidth={11} /><path d="M430 1290 V1950 M680 1400 V1950" stroke="#E9DCCB" strokeWidth={9} />
      <At x={690} y={1400} s={1.02}><Person v={v} c={OUT.jog} feet={[[-92, -108], [66, 2]]} lean={-3 - yk * 4} mood="pain" hands={[[-120, -300 - yk * 20], [118, -290 - yk * 30]]} /></At>
      <path d={`M${thigh[0] + 10} ${thigh[1] - 26} Q${grip[0] + 30} ${grip[1] - 12} ${grip[0]} ${grip[1]} Q${grip[0] + 40} ${grip[1] + 18} ${thigh[0] - 4} ${thigh[1] + 26} Z`} fill={MUS} {...K} strokeWidth={8} /><Rays x={thigh[0]} y={thigh[1]} k={1 - yk} r={60} /></G>
    <G v={v} a={A.milk} b={A.fib} x={700}><At x={690} y={1425}><path d="M-46 -400 H46 V-270 L150 -40 Q158 0 120 0 H-120 Q-158 0 -150 -40 L-46 -270 Z" fill="#fff" fillOpacity={0.5} {...K} strokeWidth={12} />{(() => { const l = 1 - ramp(v, T("Die"), T("weg"), (q) => q), y = -14 - 215 * l, w = 145 - Math.max(0, -y - 40) * 0.43; return l > 0.02 && <path d={`M${-w + 8} ${y} Q0 ${y + Math.sin(v * 8) * 10} ${w - 8} ${y} L142 -36 Q148 -8 118 -8 H-118 Q-148 -8 -142 -36 Z`} fill="#FFF3A6" />; })()}<path d="M-60 -400 H60" stroke={LINE} strokeWidth={24} strokeLinecap="round" /><g opacity={1 - ramp(v, T("Stunde"), T("weg"))}><Tag x={0} y={-76} s={1} f={38} text="Milchsäure" bg="#fff" color={NAVY} /></g></At>
      {v > T("Die") - 0.1 && <At x={690} y={865} s={pop(v, T("Die") - 0.1)}><Clock k={ramp(v, T("Die"), T("Stunde") + 0.3, (q) => q)} /></At>}{show(v, 4.8, 5.7) && <At x={690} y={1190}><Txt s={10}> </Txt><Rays x={0} y={0} k={ramp(v, 4.88, 5.4)} r={170} /></At>}</G>
    <G wide v={v} a={A.fib} b={A.day}>{[0, 1, 2, 3, 4].map((i) => { const y = 1165 + i * 62, w = Math.sin(v * 44 + i) * pl * (i === 0 ? 26 : 7), d = `M-60 ${y} Q260 ${y + w * 2} 540 ${y} T1140 ${y}`; return <g key={i} fill="none" strokeLinecap="round"><path d={d} stroke={LINE} strokeWidth={60} /><path d={d} stroke={i % 2 ? "#F0717A" : MUS} strokeWidth={44} /><path d={d} stroke="#fff" opacity={0.3} strokeWidth={6} transform="translate(0 -12)" /></g>; })}
      {[[560, 1165], [760, 1227], [650, 1351], [880, 1289], [420, 1289]].map(([x, y], i) => { const t = [W0[0], W0[1], W0[2], W0[1] + 0.3, W0[2] + 0.3][i], s = pop(v, t, 12), fix = T("repariert") + i * 0.12; return <g key={x}>{hurt > 0 && <circle cx={x} cy={y} r={54 + hurt * 26} fill={HOT} opacity={0.4} />}<At x={x} y={y} s={s}><path d="M-22 -24 L4 -10 L-12 2 L16 12 L-4 26" stroke={LINE} strokeWidth={26} fill="none" strokeLinejoin="round" /><path d="M-22 -24 L4 -10 L-12 2 L16 12 L-4 26" stroke="#fff" strokeWidth={10} fill="none" strokeLinejoin="round" /></At>
        {v > fix && <At x={x} y={y} s={pop(v, fix, 11)} rot={-24 + i * 13}><rect x={-62} y={-23} width={124} height={46} rx={23} fill="#F7D9A8" {...K} strokeWidth={7} /><rect x={-22} y={-19} width={44} height={38} fill="#E9BE80" /></At>}</g>; })}</G>
    <G v={v} a={A.day} b={A.down} y={1425}>{BAR.map(([x, h], i) => { const k = pop(v, dayT[i] - 0.1, 14); return <g key={x}><rect x={x - 118} y={1400 - 70 - (h - 70) * k} width={236} height={70 + (h - 70) * k} rx={16} fill={["#FFC6A8", HOT, "#FF8F6E"][i]} {...K} strokeWidth={11} /><Txt x={x} y={1356} s={56} c={i === 1 ? "#fff" : NAVY}>{`Tag ${i + 1}`}</Txt></g>; })}</G>
    <G wide v={v} a={A.down} b={A.help}><path d={`M-20 ${slope(-20)} L1100 ${slope(1100)} V1950 H-20 Z`} fill="#7BCB6A" {...K} strokeWidth={11} />
      <At x={px} y={slope(px) + 4} s={0.95}><Person v={v} c={OUT.jog} lean={-7} mood={v > T("bremst") ? "pain" : "oh"} feet={[[-44 - stepc * 40, -8 - Math.max(0, stepc) * 34], [44 + stepc * 40, 12 - Math.max(0, -stepc) * 34]]} hands={[[-108, -230 + stepc * 40], [108, -230 - stepc * 40]]} /></At>
      <At x={196} y={800} s={0.74 * pop(v, T("Da"), 14)}><circle r={158} fill="#fff" {...K} strokeWidth={12} />{(() => { const w = 62 + lang * 62; return <><path d={`M${-w} 0 Q0 ${-88 + lang * 50} ${w} 0 Q0 ${88 - lang * 50} ${-w} 0 Z`} fill={MUS} {...K} />{[-1, 1].map((q) => <path key={q} d={`M${q * (w + 4)} 0 h${q * 4}`} stroke={LINE} strokeWidth={30} strokeLinecap="round" />)}<path d={`M${-w * 0.6} -6 Q0 ${-40 + lang * 24} ${w * 0.6} -6`} stroke="#fff" opacity={0.5} strokeWidth={7} fill="none" /><path d={`M${-40 - lang * 50} 96 H${40 + lang * 50} M${-22 - lang * 50} 80 l-18 16 l18 16 M${22 + lang * 50} 80 l18 16 l-18 16`} stroke={HOT} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" /></>; })()}</At></G>
    <G v={v} a={A.help} b={A.step} y={1425}><At x={735} y={1410} s={1.08}><Person v={v} c={OUT.jog} lean={sw * 12 * mirror} squat={Math.abs(Math.cos(v * 5.2)) * 0.4 * mirror} hands={[[-130, -250 - sw * 150 * mirror], [130, -250 + sw * 150 * mirror]]} /></At></G>
    <G v={v} a={A.step} b={A.warn} y={1425}>{[0, 1, 2, 3].map((i) => <rect key={i} x={110 + i * 205} y={1400 - 60 - i * 85 * pop(v, A.step + 0.05 + i * 0.16, 14)} width={205} height={60 + i * 85 * pop(v, A.step + 0.05 + i * 0.16, 14)} rx={10} fill={["#D8F7C9", "#A7EA8D", "#6ED06A", GREEN][i]} {...K} strokeWidth={11} />)}</G>
    <G v={v} a={A.warn} b={T("oder")} y={1425}><At x={700} y={1410} s={1.25}><Glass v={v} level={0.62} c="#7A3B16" /></At></G>
    <G v={v} a={T("oder")} b={A.doc} x={700}><At x={560} y={1240} s={0.72}><BigLeg bulge={70 * ramp(v, T("schwillt"), T("stark") + 0.4)} sore={0.5 + 0.25 * Math.sin(v * 12)} len={540} cloth={OUT.jog.pants} /></At></G>
    <G v={v} a={A.doc} b={A.ask} x={700}><At x={700} y={1160} rot={4} s={1.55}><Clipboard v={v} at={T("sofort")} /></At></G>
    <Close v={v} ask={A.ask} end={END} items={["Waden?", "Arme?", "Po?"]} />
    <Hero v={v} env={env} end={END} ask={A.ask} rot={show(v, 0, A.milk) ? -yk * 9 : mirror * sw * 12} dy={show(v, A.fib, A.day) ? -pl * 12 : 0}
      spots={[[-9, 235, on(0.84, 1180), 0.84], [A.milk - 0.1, 285, on(1.02), 1.02], [A.fib - 0.1, 250, on(0.88, 1138), 0.88], [A.day - 0.1, 270, on(0.66, 1152), 0.66], [dayT[1] - 0.1, 540, on(0.66, 1072), 0.66], [dayT[2] - 0.05, 810, on(0.66, 1122), 0.66], [A.down - 0.1, 330, on(0.66, slope(330)), 0.66], [A.help - 0.1, 290, on(0.98), 0.98], [A.step, 212, on(0.66, 1340), 0.66], [A.step + 0.45, 418, on(0.66, 1255), 0.66], [A.step + 0.85, 622, on(0.66, 1170), 0.66], [A.step + 1.2, 828, on(0.66, 1085), 0.66], [A.warn - 0.1, 275, on(0.98), 0.98]]}
      hands={(p) => ({ right: [[grip, show(v, -1, A.milk - 0.1) ? 1 : 0], [[540, 1050], win(v, 4.7, 5.1, 0.12)], [[470, 1160 - pl * 60], show(v, A.fib + 0.3, A.day - 0.15) ? 1 : 0], [[px - 60, slope(px) - 190], show(v, A.down + 0.35, A.help - 0.15) ? 1 : 0], [[p.x + 170, p.y - 30 - sw * 110], mirror]], left: [[[grip[0] - 46, grip[1] + 44], show(v, -1, A.milk - 0.1) ? 1 : 0], [[px - 74, slope(px) - 140], show(v, A.down + 0.35, A.help - 0.15) ? 1 : 0], [[p.x - 170, p.y - 30 + sw * 110], mirror]] })}
      pinch={show(v, -1, A.milk) || show(v, A.fib, A.day) || show(v, A.down, A.help) ? 0.9 : 0.3} moods={[[-1, 2.9, "sly"], [4.5, 5.6, "sly"], [A.fib, 11.4, "sly"], [A.down, 24, "sly"], [A.warn, A.doc, "oops"]]} looks={[[-1, 2.9, [0.7, 0.3]], [3, 8, [0.8, -0.1]], [8.1, 15, [0.5, 0.8]], [A.down, 24, [0.8, 0]], [A.warn, A.ask, [0.8, 0]]]} />
  </>;
};
export const Zwicki03: React.FC<{ guides?: boolean }> = ({ guides }) => <ZwickiReel plan={P} guides={guides} scene={lifted(P, scene)} />;
Zwicki03.displayName = String(Math.round(P.seconds * 30));
export const E03 = { P, scene };
