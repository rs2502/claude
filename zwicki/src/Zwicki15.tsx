import React from "react";
import mouth from "./zwicki-15-mouth.json";
import words from "./zwicki-15-words.json";
import { At, LINE, Pt, io, ramp, rnd, win } from "./wolli-kit";
import { Clipboard, HOT, ZwickiReel } from "./zwicki-kit";
import { Bolt, Close, Cross, G, Hero, K, Quest, Raw, Clock, lifted, on, plan, show, timer } from "./zwicki-parts";
import * as X from "./zwicki-props";

/* Zwickbert 15: Schrumpelfinger */
const END = 32.95, T = timer(words as Raw);
const A = { soak: T("Saugen"), nerv: T("Aber"), ves: T("Sie", 2), thin: T("Die", 2), what: T("Wozu"), grip: T("Vielleicht"), tyre: T("wie"), study: T("In", 2), other: T("Eine"), help: T("Was"), out: T("Raus"), wait: T("und", 2), numb: T("Ist", 2), doc: T("Dann"), ask: T("Und", 4) };
const P = plan(15, words as Raw, mouth, END, `
Warum werden deine / *Finger im Wasser / !schrumpelig?
Saugen sie / sich !voll?
Das *dachte / man !lange.
Aber deine / !Nerven / stecken dahinter!
Sie machen die *Adern / in der Fingerkuppe / !eng.
Die *Kuppe / !schrumpft,
und die Haut / wirft !Falten.
Wozu das / !gut ist?
Vielleicht für mehr / !Grip,
wie bei einem / !Reifen.
In einer *Studie / griffen !Schrumpelfinger
nasse *Murmeln / !schneller.
Eine *andere / Studie fand / das !nicht.
!Tja!
Was / !hilft?
*Raus aus der / !Wanne,
und / !abwarten.
Ist ein Finger / !taub,
und bleibt im Wasser / immer !glatt?
Dann lass es / !abklären.
Und wo / *zwickt’s / bei !dir?
*Schreib’s / !mir!`, [[-9, "#F3F8FB", "#EAF2F7"], [A.soak - 0.1, "#FFE08A", "#FFD56B"], [A.nerv - 0.1, "#C9BDFF", "#BAABFC"], [A.ves - 0.1, "#9FD8FF", "#88CBF8"], [A.what - 0.1, "#FFC933", "#FFB61A"], [A.grip - 0.1, "#D5F0A0", "#C7E78A"], [A.study - 0.1, "#FFD1E0", "#FFC1D5"], [A.help - 0.1, "#A6E8C6", "#8FDEB4"], [A.numb - 0.1, "#FFD2BF", "#FFC2AA"], [A.ask - 0.1, "#FFC933", "#FFB61A"]],
  { fit: { 0: [50, 1035], 1: [36, 982], 2: [36, 848], 3: [44, 960], 4: [36, 852], 5: [36, 952], 6: [36, 968], 7: [40, 1036], 8: [36, 1006] },
    pops: [0.1, 1.9, 4.6, 6.6, 9.9, 12.3, 15.1, 16.1, 17.3, 19.5, 21.55, 22.1, 24.3, 25.2, 26.8, 29.4, A.ask + 0.4, A.ask + 0.68, A.ask + 0.96], hits: [[1.9, 0.3, 7], [21.55, 0.3, 9]], source: [{ from: A.study, to: A.other - 0.1, text: "Kareklas u. a., Newcastle, 2013", y: 1440 }, { from: A.other, to: A.help - 0.1, text: "Haseleu u. a., Berlin, 2014", y: 1440 }] });
const Foam: React.FC<{ v: number; y: number }> = ({ v, y }) => <>{[0, 1].map((k) => <g key={k}>{[...Array(15)].map((_, i) => <circle key={i} cx={130 + i * 59} cy={y + Math.sin(i * 2.3 + v * 1.5) * 9} r={38 + rnd(i) * 20} fill="#fff" stroke={k ? "none" : LINE} strokeWidth={20} />)}</g>)}</>;
const Tub: React.FC = () => <><path d="M90 1265 H990 Q996 1400 900 1425 H180 Q84 1400 90 1265 Z" fill="#FF9DBB" {...K} strokeWidth={14} /><path d="M70 1262 H1010" stroke={LINE} strokeWidth={50} strokeLinecap="round" /><path d="M70 1262 H1010" stroke="#FFC4D7" strokeWidth={28} strokeLinecap="round" /></>;
const Marble: React.FC<{ x: number; y: number; c: string }> = ({ x, y, c }) => <g transform={`translate(${x} ${y})`}><circle r={34} fill={c} {...K} /><path d="M-16 -8 Q0 -24 14 -14" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /></g>;
const MC = ["#57B8E8", "#FFD21F", "#35B58A", "#9B6BF2", "#E2412F"];
const scene = (v: number, env: number) => {
  const thin = show(v, A.thin, A.what) ? ramp(v, T("schrumpft") - 0.3, T("schrumpft") + 0.2, io) : 0, wr = show(v, A.thin, A.what) ? ramp(v, T("Haut"), T("Falten") + 0.1) : 0, grab = (v * 1.5) % 1, tak = Math.floor(v * 1.5);
  return <>
    <G v={v} a={-1} b={A.soak} y={1425}>{[...Array(4)].map((_, r) => <path key={r} d={`M-160 ${760 + r * 150} H1260`} stroke="#C5DCE8" strokeWidth={9} />)}{[...Array(8)].map((_, c) => <path key={c} d={`M${c * 150 + 15} 610 V1420`} stroke="#C5DCE8" strokeWidth={9} />)}<At x={720} y={1330} s={0.9} rot={Math.sin(v * 3.4) * 5}><X.Palm wr={1} /></At></G>
    <G v={v} a={A.soak} b={A.nerv} x={700} y={1425}><At x={700} y={1425} s={0.92 * (1 + 0.1 * ramp(v, T("voll") - 0.4, T("voll")))}><X.Finger v={v} tone="#F8D9A0" />{[...Array(12)].map((_, i) => <ellipse key={i} cx={(rnd(i) - 0.5) * 200} cy={-60 - rnd(i, 2) * 480} rx={13 + rnd(i, 3) * 10} ry={10 + rnd(i, 3) * 8} fill="#D9A85C" />)}</At>{[0, 1, 2, 3].map((i) => { const k = (v * 1.2 + i / 4) % 1, s = i % 2 ? 1 : -1; return <path key={i} transform={`translate(${700 + s * (270 - k * 110)} ${1000 + Math.floor(i / 2) * 200})`} d="M0 -30 C-20 0 -24 24 0 28 C24 24 20 0 0 -30 Z" fill="#39B7F2" {...K} strokeWidth={7} opacity={Math.sin(k * Math.PI)} />; })}<At x={700} y={1130}><Cross v={v} at={T("lange")} r={170} /></At></G>
    <G v={v} a={A.nerv} b={A.ves} x={700} y={1425}><At x={700} y={1425} s={0.94}><X.Finger v={v} nerve={ramp(v, T("Nerven") - 0.3, T("Nerven") + 0.4, io)} /></At>{v > T("Nerven") && [0, 1, 2].map((i) => <Bolt key={i} x={[585, 705, 800][i]} y={[1010, 930, 985][i]} s={1 + Math.sin(v * 18 + i * 2) * 0.35} c="#fff" />)}</G>
    <G v={v} a={A.ves} b={A.what} x={700} y={1425}><At x={700} y={1425} s={0.94}><X.Finger v={v} ves={v < A.thin ? 1 - 0.95 * ramp(v, T("eng") - 0.5, T("eng") + 0.1, io) : 0.05 - 2 * ramp(v, T("Haut") - 0.1, T("Haut"))} thin={thin} wr={wr} /></At>{show(v, T("schrumpft") - 0.2, T("und")) && [-1, 1].map((s) => <path key={s} d={`M${700 + s * 250} 1020 h${-s * 60} m${s * 26} -26 l${-s * 28} 26 l${s * 28} 26`} stroke={HOT} strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}</G>
    <G v={v} a={A.what} b={A.grip} x={700}><At x={700} y={1110}><Quest v={v} /></At></G>
    <G v={v} a={A.grip} b={A.tyre} x={700} y={1425}><At x={690} y={1420} s={0.94} rot={Math.sin(v * 5) * 3}><X.Palm wr={1} /></At></G>
    <G v={v} a={A.tyre} b={A.study} x={700}><At x={690} y={1215} s={1.1}><X.Tyre r={v * 160} /></At>{[0, 1, 2, 3].map((i) => { const k = (v * 1.8 + i / 4) % 1; return <path key={i} transform={`translate(${470 - k * 90} ${1400 - Math.sin(k * 3) * (60 + i * 20)}) scale(0.7)`} d="M0 -30 C-20 0 -24 24 0 28 C24 24 20 0 0 -30 Z" fill="#39B7F2" {...K} strokeWidth={7} opacity={1 - k} />; })}</G>
    <G v={v} a={A.study} b={A.help} x={690} y={1425}><path d="M420 1210 H960 Q950 1400 830 1420 H550 Q430 1400 420 1210 Z" fill="#8ED6F5" {...K} strokeWidth={14} />{MC.map((c, i) => <Marble key={c} x={520 + i * 86} y={1340 + (i % 2) * 22} c={c} />)}<path d="M426 1246 Q560 1230 690 1246 T954 1246" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" />
      {v < A.other && <At x={700} y={800 + 300 * Math.sin(grab * Math.PI)} s={0.66}><g transform="scale(1 -1)"><X.Palm wr={1} /></g></At>}{v < A.other && grab > 0.5 && <Marble x={700} y={1120 + 300 * Math.sin(grab * Math.PI)} c={MC[tak % 5]} />}
      {v > A.other && <At x={690} y={1000}><Cross v={v} at={T("nicht") - 0.05} r={120} /></At>}</G>
    <G v={v} a={A.help} b={A.wait} y={1425}>{v < A.out && <Foam v={v} y={1245} />}<Tub />{v > A.out - 0.1 && [0, 1, 2, 3].map((i) => <ellipse key={i} cx={470 + i * 140} cy={1470 - 30} rx={50} ry={10} fill="#8ED6F5" />)}</G>
    <G v={v} a={A.wait} b={A.numb} x={690}><At x={690} y={1150} s={2}><Clock k={ramp(v, A.wait, A.numb - 0.2, (q) => q)} /></At></G>
    <G v={v} a={A.numb} b={A.doc} x={700} y={1425}>{v < T("bleibt") - 0.1 ? <At x={700} y={1425} s={0.94}><X.Finger v={v} gray={ramp(v, T("taub") - 0.2, T("taub") + 0.1)} /></At> : <><At x={580} y={1425} s={0.72}><X.Finger v={v} wr={1} thin={0.7} /></At><At x={815} y={1425} s={0.72}><X.Finger v={v} gray={1} /></At></>}<path d="M400 1330 Q480 1306 550 1330 T700 1330 T850 1330 T1000 1330 V1425 H400 Z" fill="#8ED6F5" opacity={v > T("bleibt") - 0.1 ? 0.85 : 0} {...K} /></G>
    <G v={v} a={A.doc} b={A.ask} x={700}><At x={700} y={1160} rot={4} s={1.55}><Clipboard v={v} at={T("abklären")} /></At></G>
    <Close v={v} ask={A.ask} end={END} items={["Finger?", "Zeh?", "Daumen?"]} />
    <Hero v={v} env={env} end={END} ask={A.ask}
      spots={[[-9, 305, 1120, 0.95], [A.soak - 0.1, 250, on(0.87), 0.87], [A.help - 0.1, 540, 1110, 0.95], [A.out - 0.1, 540, 980, 0.9], [A.wait - 0.1, 250, on(0.87), 0.87]]}
      hands={(p) => ({ right: [[[590, 1060], show(v, -1, A.soak - 0.1) ? 1 : 0], [[p.x + 150, p.y - 130], win(v, A.out, A.wait)], [[500, 1180], win(v, T("eng") - 0.4, A.thin)]] as [Pt, number][], left: [[[p.x - 150, p.y - 130], win(v, A.out, A.wait)]] as [Pt, number][] })}
      pinch={show(v, A.ves, A.what) ? 0.95 : 0.3} moods={[[-1, 1.9, "sly"], [A.ves, A.what, "sly"], [A.what, A.grip, "oops"], [A.other, A.help, "oops"], [A.numb, A.ask, "oops"]]} looks={[[-1, A.help, [0.8, 0]], [A.wait, A.ask, [0.8, 0]]]}>{(v < A.soak || show(v, A.help, A.wait)) && <X.Cap />}</Hero>
    {v < A.soak - 0.1 && <g><Foam v={v} y={1245} /><Tub /></g>}{show(v, A.help, A.out) && <g><Foam v={v} y={1245} /><Tub /></g>}
  </>;
};
export const Zwicki15: React.FC<{ guides?: boolean }> = ({ guides }) => <ZwickiReel plan={P} guides={guides} scene={lifted(P, scene)} />;
Zwicki15.displayName = String(Math.round(P.seconds * 30));
export const E15 = { P, scene };
