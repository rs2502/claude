import React from "react";
import mouth from "./zwicki-14-mouth.json";
import words from "./zwicki-14-words.json";
import { At, LINE, Pt, io, pop, ramp, rnd, win } from "./wolli-kit";
import { Clipboard, HOT, Person, ZwickiReel } from "./zwicki-kit";
import { Bolt, Brain, Close, Cross, G, Hero, K, MUS, Quest, Rays, Raw, Say, Txt, Zzz, Clock, lifted, on, plan, show, timer } from "./zwicki-parts";
import * as X from "./zwicki-props";

/* Zwickbert 14: Zucken beim Einschlafen */
const END = 34.15, T = timer(words as Raw);
const A = { cosy: T("Gerade"), fall: T("und"), ten: T("Bis"), why: T("Warum", 2), idea: T("Eine"), mus: T("Deine"), brain: T("Dein"), brake: T("Und", 2), worse: T("Stress"), help: T("Was"), clock: T("und", 4), ok: T("Meist"), day: T("Zuckst", 2), night: T("oder"), doc: T("Dann"), ask: T("Und", 5) };
const W3 = [T("Stress"), T("Schlaf"), T("Kaffee")];
const P = plan(14, words as Raw, mouth, END, `
~Warum zuckst du beim / !Einschlafen?
~Gerade war es noch / *gemütlich,
~und *plötzlich / !fällst !du!
Bis zu *sieben / von *zehn / Menschen kennen !das.
Warum es passiert, / weiß !keiner / genau.
Eine / !Idee:
Deine *Muskeln / werden !locker.
Dein *Gehirn denkt: / !Hilfe, / ich falle!
Und es zieht die / !Notbremse.
*Stress, / wenig *Schlaf
und viel !Kaffee / machen es schlimmer.
Was / !hilft?
Abends weniger / !Kaffee,
und feste / !Schlafzeiten.
Meist ist es / !harmlos.
Zuckst du auch / !tagsüber,
oder raubt es dir / den !Schlaf?
Dann lass es / !abklären.
Und wo / *zwickt’s / bei !dir?
*Schreib’s / !mir!`, [[-9, "#7A55D6", "#8763E0"], [A.cosy - 0.1, "#4A3A9C", "#5646AC"], [A.fall - 0.1, "#7A55D6", "#8763E0"], [A.ten - 0.14, "#FFD1E0", "#FFC1D5", true], [A.why - 0.1, "#FFC933", "#FFB61A"], [A.mus - 0.1, "#9FD8FF", "#88CBF8"], [A.brake - 0.1, "#FFC9A3", "#FFBA8C"], [A.worse - 0.1, "#D9DEE8", "#CBD2E0"], [A.help - 0.1, "#A6E8C6", "#8FDEB4"], [A.day - 0.1, "#FFD2BF", "#FFC2AA"], [A.ask - 0.1, "#FFC933", "#FFB61A"]],
  { fit: { 0: [75, 1000], 1: [35, 995], 2: [75, 1000], 3: [38, 960], 4: [40, 884], 5: [38, 976], 6: [46, 1040], 7: [38, 1078], 8: [40, 1004], 9: [40, 1036] },
    pops: [0.1, 4.45, 6.6, 7.2, 11.2, 14.75, 16.9, ...W3, 22.9, 24.3, 26, 27.5, 29.3, 30.5, A.ask + 0.4, A.ask + 0.68, A.ask + 0.96], hits: [[0.1, 0.4, 7], [4.45, 0.45, 12], [14.75, 0.35, 11], [T("Notbremse"), 0.5, 15]] });
const Fall: React.FC<{ v: number }> = ({ v }) => <>{[...Array(7)].map((_, i) => { const y = 1750 - ((v * 900 + i * 270) % 1900); return <At key={i} x={[90, 1000, 200, 930, 520, 60, 1020][i]} y={y} s={0.55 + rnd(i) * 0.5}><g opacity={0.9 * Math.min(1, Math.max(0, Math.max(y - 700, 170 - y) / 90))}><X.Cloud /></g></At>; })}{[...Array(9)].map((_, i) => { const y = 1700 - ((v * 1700 + i * 211) % 1500); return <path key={i} d={`M${90 + i * 112} ${y} v110`} stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.4} />; })}
  <g transform={`translate(${690 + Math.sin(v * 5) * 12} ${1130 + Math.sin(v * 7) * 12}) rotate(${-38 + Math.sin(v * 6) * 6})`}><g transform="translate(0 260) scale(1.16)"><Person v={v} mood="oh" look={[-0.4, 0.8]} hands={[[-160, -330 + Math.sin(v * 15) * 26], [160, -330 - Math.sin(v * 15) * 26]]} feet={[[-96, -12 + Math.sin(v * 13) * 18], [84, -30 - Math.sin(v * 13) * 18]]} /></g></g>
  <g transform={`translate(${900 + Math.sin(v * 4) * 10} ${1370}) rotate(${24 + Math.sin(v * 5) * 9})`}><path d="M-90 -50 Q0 -70 90 -50 Q106 0 90 50 Q0 70 -90 50 Q-106 0 -90 -50 Z" fill="#fff" {...K} strokeWidth={11} /></g></>;
const scene = (v: number, env: number) => {
  const falling = v < A.cosy || show(v, A.fall, A.ten), jerk = show(v, A.brain, A.brake) ? 0 : show(v, A.day, A.night) ? Math.exp(-((v - A.day) % 0.75) * 7) : 0, pull = ramp(v, T("Notbremse") - 0.15, T("Notbremse") + 0.1, io), slack = ramp(v, T("locker") - 0.5, T("locker") + 0.1, io);
  return <>
    {falling && <Fall v={v} />}
    <G wide v={v} a={A.cosy} b={A.fall}><X.Stars v={v} n={18} /><At x={860} y={830} s={0.9}><X.Moon /></At><path d="M-160 1400 H1260 V2200 H-160 Z" fill="#2F2670" {...K} strokeWidth={11} /><At x={735} y={1412} s={0.8}><X.Bed v={v} /></At><Zzz v={v} x={650} y={1080} c="#fff" /></G>
    <G v={v} a={A.ten} b={A.why} x={700}>{[...Array(10)].map((_, i) => { const on1 = i < 7 && v > T("sieben") + i * 0.07; return <At key={i} x={455 + (i % 5) * 108} y={i < 5 ? 1120 : 1400} s={0.53}><Person v={v} mood={on1 ? "oh" : "ok"} hands={on1 ? [[-110, -330], [110, -330]] : undefined} c={on1 ? { top: HOT, pants: HOT, hair: "#3B2418" } : { top: "#fff", pants: "#D5DBE6", hair: "#8893A8" }} /></At>; })}</G>
    <G v={v} a={A.why} b={A.idea} x={700}><At x={700} y={1110}><Quest v={v} /></At></G>
    <G v={v} a={A.idea} b={A.mus} x={700}><At x={700} y={1130} s={1.35}><X.Bulb on={v > T("Idee") - 0.1 ? 1 : 0} /></At></G>
    <G v={v} a={A.mus} b={A.brain} x={700}><At x={700} y={1160 + slack * 90}><path d={`M-250 ${-slack * 130} C-120 ${-40 + slack * 120} 120 ${-40 + slack * 120} 250 ${-slack * 130}`} stroke={LINE} strokeWidth={50} fill="none" strokeLinecap="round" /><path d={`M-250 ${-slack * 130} C-120 ${-40 + slack * 120} 120 ${-40 + slack * 120} 250 ${-slack * 130}`} stroke="#fff" strokeWidth={30} fill="none" strokeLinecap="round" /><path d={`M-200 ${-10 - slack * 70} C-100 ${-150 + slack * 150} 100 ${-150 + slack * 150} 200 ${-10 - slack * 70} C110 ${90 + slack * 70} -110 ${90 + slack * 70} -200 ${-10 - slack * 70} Z`} fill={MUS} {...K} strokeWidth={13} /><path d={`M-130 ${-10 + slack * 10} Q0 ${-60 + slack * 90} 130 ${-10 + slack * 10}`} stroke="#fff" opacity={0.45} strokeWidth={10} fill="none" strokeLinecap="round" /></At></G>
    <G v={v} a={A.brain} b={A.brake} x={700}><At x={690} y={1210 + Math.sin(v * 30) * (v > T("Hilfe") ? 5 : 0)} s={1.9}><Brain />{[-34, 34].map((x) => <g key={x}><circle cx={x} cy={-4} r={20} fill="#fff" {...K} strokeWidth={7} /><circle cx={x} cy={v > T("Hilfe") ? 0 : 8} r={9} fill={LINE} /></g>)}<ellipse cy={38} rx={12} ry={v > T("Hilfe") ? 15 : 5} fill={LINE} /></At>{v > T("Hilfe") - 0.05 && <Say x={735} y={920} s={0.95 * pop(v, T("Hilfe") - 0.05, 9)} t="Hilfe!" />}</G>
    <G v={v} a={A.brake} b={A.worse} x={700}><At x={700} y={1130}><rect x={-190} y={-230} width={380} height={480} rx={34} fill="#fff" {...K} strokeWidth={14} /><rect x={-156} y={-196} width={312} height={92} rx={18} fill={HOT} {...K} strokeWidth={9} /><Txt y={-150} s={48} c="#fff">STOPP</Txt></At><path d={`M640 1090 L${640 - pull * 40} ${1180 + pull * 110} H${800 - pull * 40} L760 1090`} stroke={LINE} strokeWidth={38} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M640 1090 L${640 - pull * 40} ${1180 + pull * 110} H${800 - pull * 40} L760 1090`} stroke={HOT} strokeWidth={20} fill="none" strokeLinejoin="round" strokeLinecap="round" /><Rays x={700} y={1130} k={ramp(v, T("Notbremse") + 0.05, T("Notbremse") + 0.6)} r={260} n={14} /></G>
    <G v={v} a={A.worse} b={A.help} x={690}>{[0, 1, 2].map((i) => <At key={i} x={[470, 690, 880][i]} y={[1010, 1230, 1020][i]} s={1.12 * pop(v, W3[i] - 0.1, 11)}>{i === 0 ? <><X.Cloud c="#59607A" /><Bolt x={-20} y={90} s={1.6} /><Bolt x={46} y={96} s={1.3} /></> : i === 1 ? <g transform="scale(1.5)"><X.Moon /></g> : <At x={-16} y={110} s={0.95}><X.Mug v={v} /></At>}</At>)}</G>
    <G v={v} a={A.help} b={A.clock} x={690} y={1425}><At x={690} y={1400} s={1.6}><X.Mug v={v} /></At><At x={690} y={1230}><Cross v={v} at={T("Kaffee", 2) - 0.1} r={160} /></At></G>
    <G v={v} a={A.clock} b={A.ok} x={690}><At x={690} y={1150} s={2}><Clock k={ramp(v, A.clock + 0.1, A.ok - 0.3) * 0.9} /></At><At x={895} y={960} s={0.9 * pop(v, T("Schlafzeiten"), 11)}><X.Moon /></At></G>
    <G v={v} a={A.ok} b={A.day} x={690} y={1425}><At x={735} y={1420} s={0.8}><X.Bed v={v} /></At><Zzz v={v} x={650} y={1090} /></G>
    <G v={v} a={A.day} b={A.night} x={690} y={1425}><At x={690} y={1412 - jerk * 26} s={1.14}><Person v={v} mood="oh" hands={[[-104 - jerk * 46, -150 - jerk * 130], [104 + jerk * 46, -150 - jerk * 170]]} /></At><At x={890} y={880} s={0.9}><X.Sun v={v} /></At></G>
    <G v={v} a={A.night} b={A.doc} x={690} y={1425}><At x={735} y={1420} s={0.8}><X.Bed v={v} awake mood="sad" look={[0, -0.7]} jerk={0.3 * Math.exp(-((v * 1.4) % 1) * 6)} /></At><At x={880} y={980} s={0.85}><X.Moon /></At></G>
    <G v={v} a={A.doc} b={A.ask} x={700}><At x={700} y={1160} rot={4} s={1.55}><Clipboard v={v} at={T("abklären")} /></At></G>
    <Close v={v} ask={A.ask} end={END} items={["Bein?", "Wade?", "Arm?"]} />
    <Hero v={v} env={env} end={END} ask={A.ask} rot={falling ? 14 + Math.sin(v * 6) * 8 : 0} kick={falling ? Math.sin(v * 13) : 0}
      spots={[[-9, 265, 1120, 0.9], [A.cosy - 0.1, 215, on(0.76, 1420), 0.76], [A.fall - 0.1, 265, 1120, 0.9], [A.ten - 0.1, 245, on(0.84), 0.84], [A.why - 0.1, 245, on(0.84), 0.84]]}
      hands={(p) => ({ right: [[[p.x + 150, p.y - 150 + Math.sin(v * 14) * 16], falling ? 1 : 0], [[610 - pull * 30, 1190 + pull * 105], win(v, A.brake + 0.1, A.worse - 0.15)], [[p.x + 150, p.y - 130], win(v, A.ok + 0.1, A.day - 0.15)]] as [Pt, number][], left: [[[p.x - 140, p.y - 150 - Math.sin(v * 14) * 16], falling ? 1 : 0]] as [Pt, number][] })}
      pinch={show(v, A.brake, A.worse) ? 0.95 : 0.3} moods={[[-1, A.cosy, "oops"], [A.fall, A.ten, "oops"], [A.why, A.idea, "oops"], [A.brake, A.worse, "sly"], [A.day, A.ask, "oops"]]} looks={[[-1, A.cosy, [0.6, 0.4]], [A.cosy, A.ask, [0.8, 0]]]}>{v < A.ten && <X.NightCap />}</Hero>
  </>;
};
export const Zwicki14: React.FC<{ guides?: boolean }> = ({ guides }) => <ZwickiReel plan={P} guides={guides} scene={lifted(P, scene)} />;
Zwicki14.displayName = String(Math.round(P.seconds * 30));
export const E14 = { P, scene };
