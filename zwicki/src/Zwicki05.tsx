import React from "react";
import mouth from "./zwicki-05-mouth.json";
import words from "./zwicki-05-words.json";
import { At, BONE, LINE, Pt, io, pop, ramp, win } from "./wolli-kit";
import { Clipboard, NAVY, Person, ZwickiReel } from "./zwicki-kit";
import { Arm, Bolt, Clock, Close, Cross, G, Hero, K, Note, OUT, Rays, Raw, Tag, lifted, YEL, on, plan, show, timer } from "./zwicki-parts";

/* Zwicki erklärt 05: Musikantenknochen */
const END = 34.0, T = timer(words as Raw);
const A = { bone: T("Kleiner"), nerve: T("Es"), bump: T("Stößt"), help: T("Was"), warn: T("Bleiben"), doc: T("Dann"), ask: T("Und", 4) };
const HIT = [0.02, 0.72, 1.42, 2.12];
const P = plan(5, words as Raw, mouth, END, `
Warum tut der / !Musikantenknochen / so *weh?
Kleiner / *Haken:
Das ist gar / *kein / !Knochen!
Es ist ein / !Nerv.
Der / *Ellennerv.
Er läuft innen / am *Ellenbogen entlang,
direkt unter der / !Haut.
Da ist kaum / *Polster.
Stößt du dich, / wird er gegen den / *Knochen !gedrückt.
Und / !zack,
schießt der *Blitz / bis in den / !kleinen !Finger!
Und in den / halben / !Ringfinger.
Was / !hilft?
Arm *locker / !bewegen,
und kurz / *warten.
Meist ist es schnell / !vorbei.
Bleiben die / Finger !taub,
oder wird die / *Hand !schwach?
Dann lass es / !abklären.
Und wo / *zwickt’s / bei !dir?
*Schreib’s / !mir!`, [[-9, "#AFC0FF", "#9DB1FD"], [A.bone - 0.1, "#FFC933", "#FFB61A"], [A.nerve - 0.1, "#A9E5DC", "#93DBD0"], [A.bump - 0.1, "#FFB3AB", "#FFA196"], [A.help - 0.1, "#A6E8C6", "#8FDEB4"], [A.warn - 0.1, "#FFD2BF", "#FFC2AA"], [A.ask - 0.1, "#FFC933", "#FFB61A"]],
  { fit: { 0: [20, 875], 1: [36, 952], 2: [16, 925], 3: [30, 885], 4: [28, 916], 5: [34, 1005] },
    pops: [...HIT, 5.04, 6.36, 7.44, 14.16, 16.9, 18.9, 20.7, 30.64, A.ask + 0.4, A.ask + 0.68, A.ask + 0.96], hits: [...HIT.map((t) => [t, 0.22, 8] as [number, number, number]), [5.04, 0.3, 10], [14.3, 0.3, 14], [16.88, 0.4, 12]] });
const since = (v: number) => v - ([...HIT].reverse().find((t) => t <= v) ?? -0.35);
const scene = (v: number, env: number) => {
  const open = v < A.bone, c = since(v), next = HIT.find((t) => t > v) ?? 99, back = open ? Math.max(Math.min(1, c / 0.3) * (next - v > 0.12 ? 1 : (next - v) / 0.12), 0) : 0, jolt = open ? Math.exp(-c * 6) * Math.sin(c * 40) * 12 : 0;
  const el: Pt = [520, 1290], ham: Pt = [428 - back * 14, 1275 - back * 225], grip: Pt = [ham[0] - 118 + back * 34, ham[1] - 40 + back * 135];
  const push = ramp(v, A.bump, T("dich") + 0.05, io), rub = show(v, T("dich"), A.help) ? Math.exp(-(v - T("dich")) * 4) * Math.sin(v * 50) * 10 : 0, fl = ramp(v, T("zack"), T("kleinen"), (q) => q) * 1.15, sw = Math.sin(v * 5.4), loose = win(v, T("Arm"), T("kurz")), tap: Pt = [452, 1270];
  return <>
    <G wide v={v} a={-1} b={A.bone}><path d="M-160 1368 H1260 V1425 H-160 Z" fill="#C98B4E" {...K} strokeWidth={12} /><path d="M140 1425 V1960 M940 1425 V1960" stroke={LINE} strokeWidth={70} /><path d="M140 1425 V1960 M940 1425 V1960" stroke="#B57A3F" strokeWidth={50} />
      <Arm sh={[1150, 1010]} el={el} ha={[640 + jolt, 900]} little={c < 0.3 ? 1 : 0} nerve={1} flash={c * 2.6} /><Rays x={450} y={1290} k={Math.min(1, c / 0.4)} r={50} />
      {[...Array(6)].map((_, i) => { const k = (v * 0.55 + i / 6 + 1) % 1; return <g key={i} opacity={Math.sin(k * Math.PI)}><Note x={430 + Math.sin(i * 2.2 + k * 3) * 70 - 20} y={975 - k * 240} s={0.8} r={Math.sin(v * 3 + i) * 15} /></g>; })}
      <path d={`M${grip[0]} ${grip[1]} L${ham[0]} ${ham[1]}`} stroke={LINE} strokeWidth={26} strokeLinecap="round" /><path d={`M${grip[0]} ${grip[1]} L${ham[0]} ${ham[1]}`} stroke="#E9B872" strokeWidth={12} strokeLinecap="round" /><circle cx={ham[0]} cy={ham[1]} r={36} fill="#fff" {...K} /></G>
    <G v={v} a={A.bone} b={A.nerve} x={700}><At x={700} y={1120} rot={-38 + Math.sin(v * 4) * 4} s={1.5}><path d="M-105 -26 C-120 -74 -190 -64 -178 -14 C-206 22 -150 72 -108 28 H108 C150 72 206 22 178 -14 C190 -64 120 -74 105 -26 Z" fill={BONE} {...K} /><path d="M-90 -8 H60" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8} /></At><At x={700} y={1120}><Cross v={v} at={T("Knochen")} r={175} /></At></G>
    <G wide v={v} a={A.nerve} b={A.help}><Arm sh={[1150, 1010]} el={[el[0] + push * 14 + rub, el[1]]} ha={[640 + rub, 900]} xray={1} nerve={ramp(v, T("Nerv") - 0.1, T("Nerv") + 0.6)} flash={show(v, T("zack"), A.help) ? (fl < 1.1 ? fl : ((v - T("kleinen")) * 1.3) % 1.3) : (v * 0.8) % 1.5} little={show(v, T("kleinen"), A.help) ? 1 : 0} ring={show(v, T("halben"), A.help) ? 1 : 0} />
      {show(v, T("Ellennerv"), A.bump) && <Tag x={765} y={1345} s={ pop(v, T("Ellennerv"), 11)} text="Ellennerv" bg={YEL} color={NAVY} />}
      {show(v, T("Da"), A.bump) && <At x={405} y={1330} s={pop(v, T("Da"), 11)} rot={38}><path d="M-64 -12 Q0 -24 64 -12 Q70 0 64 12 Q0 24 -64 12 Q-70 0 -64 -12 Z" fill="#fff" {...K} /></At>}
      {v > A.bump - 0.05 && <><path transform={`translate(${-260 + push * 260} 0)`} d="M-180 1290 H445 V1345 H-180 Z M60 1345 V1960 H120 V1345" fill="#C98B4E" {...K} strokeWidth={12} /><Rays x={470} y={1300} k={ramp(v, T("dich"), T("dich") + 0.5)} r={60} /></>}
      {show(v, T("zack"), A.help) && [0, 1, 2].map((i) => { const k = ((v - T("zack")) * 0.9 + i / 3) % 1; return <Bolt key={i} x={430 + k * 110} y={1210 - k * 360} s={1.3} r={12} c={i % 2 ? "#fff" : YEL} />; })}</G>
    <G v={v} a={A.help} b={A.warn} x={720} y={1425}><At x={720} y={1410} s={1.1}><Person v={v} c={OUT.tee} lean={loose * sw * 4} hands={[[-104, -150], [120 + loose * Math.cos(v * 5.4) * 40, -210 + loose * sw * 120]]} /></At>{v > T("kurz") && <At x={485} y={850} s={0.95 * pop(v, T("kurz"))}><Clock k={ramp(v, T("kurz"), T("vorbei"), (q) => q)} /></At>}</G>
    <G wide v={v} a={A.warn} b={A.ask}><Arm sh={[1280, 1345]} el={[730, 1345]} ha={[600, 1000 + (v > T("schwach") ? 30 * ramp(v, T("schwach"), T("schwach") + 0.4) : 0)]} numb={1} spread={0.9} nerve={1} />{v > A.doc && <At x={900} y={880} rot={5} s={0.8 * pop(v, A.doc, 12)}><Clipboard v={v} at={T("abklären")} /></At>}</G>
    <Close v={v} ask={A.ask} end={END} items={["Knie?", "Schulter?", "Zeh?"]} />
    <Hero v={v} env={env} end={END} ask={A.ask} rot={open ? back * -6 + 3 : loose * sw * 8} dx={show(v, A.bump, A.help) ? push * 30 - 20 : 0}
      spots={[[-9, 190, on(0.8, 1368), 0.8], [A.bone - 0.1, 285, on(1), 1], [A.nerve - 0.1, 235, on(0.92), 0.92], [A.bump - 0.1, 215, on(0.8, 1290), 0.8], [A.help - 0.1, 280, on(1), 1], [A.warn - 0.1, 270, on(0.96), 0.96]]}
      hands={(p) => ({ right: [[grip, open && v < A.bone - 0.1 ? 1 : 0], [[510, 1010], win(v, T("gar"), 5.6)], [tap, win(v, T("Nerv"), 12.2)], [[375, 1310], win(v, T("Da"), A.bump - 0.1)], [[p.x + 150, p.y + 110], win(v, A.bump, A.help - 0.15)], [[p.x + 170, p.y - 10 + sw * 120], loose]], left: [[[p.x - 120, p.y + 120], win(v, A.bump, A.help - 0.15)]] })}
      pinch={open || show(v, A.nerve, A.bump) ? 0.9 : 0.3} moods={[[-1, 2.9, "sly"], [A.bump, A.help, "sly"], [A.warn, A.doc, "oops"]]} looks={[[-1, A.ask, [0.8, 0.2]]]} />
  </>;
};
export const Zwicki05: React.FC<{ guides?: boolean }> = ({ guides }) => <ZwickiReel plan={P} guides={guides} scene={lifted(P, scene)} />;
Zwicki05.displayName = String(Math.round(P.seconds * 30));
export const E05 = { P, scene };
