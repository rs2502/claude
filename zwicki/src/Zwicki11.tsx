import React from "react";
import mouth from "./zwicki-11-mouth.json";
import words from "./zwicki-11-words.json";
import { At, LINE, Pt, SKIN, io, pop, ramp, rnd, win } from "./wolli-kit";
import { HOT, NAVY, Person, ZwickiReel } from "./zwicki-kit";
import { Bolt, Brain, Close, Cross, G, Hero, K, OUT, Phone, Rays, Raw, Say, Tag, Clock, fit, lifted, on, plan, show, timer } from "./zwicki-parts";
import * as X from "./zwicki-props";

/* Zwickbert 11: Hirnfrost */
const END = 34.7, T = timer(words as Raw);
const A = { q: T("Friert"), ice: T("Das"), ves: T("Vermutlich"), nerv: T("Das", 2), help: T("Was"), warm: T("oder"), slow: T("Und", 3), over: T("Meist"), warn: T("Kommt"), call: T("Sofort"), ask: T("Und", 4) };
const POKE = [0.1, 0.95, 1.8];
const P = plan(11, words as Raw, mouth, END, `
Warum sticht / !Eis / im *Kopf?
Friert dein / *Gehirn / !ein?
Von / !wegen!
Das *Eis kühlt / blitzschnell deinen / !Gaumen.
Vermutlich werden / die *Adern dort / erst !eng,
und dann plötzlich / !weit.
Das meldet / ein !Nerv / an dein *Gehirn.
Derselbe Nerv ist auch / für deine !Stirn / zuständig.
Und dein *Gehirn / !verwechselt / die beiden!
Was / !hilft?
Drück die *Zunge / an den !Gaumen,
oder trink etwas / !Warmes.
Und iss / !langsamer!
Meist ist es / *schnell / !vorbei.
Kommt *ohne !Eis
plötzlich ein / *Kopfschmerz / wie !nie zuvor?
Sofort / !112!=3
Und wo / *zwickt’s / bei !dir?
*Schreib’s / !mir!`, [[-9, "#FFF3DC", "#FFE9C4"], [A.q - 0.1, "#9FD8FF", "#88CBF8"], [A.ice - 0.1, "#FFD1E0", "#FFC1D5"], [A.ves - 0.1, "#FFE08A", "#FFD56B"], [A.nerv - 0.1, "#C9BDFF", "#BAABFC"], [A.help - 0.1, "#A6E8C6", "#8FDEB4"], [A.over - 0.1, "#FFC933", "#FFB61A"], [A.warn - 0.1, "#FFD2BF", "#FFC2AA"], [A.ask - 0.1, "#FFC933", "#FFB61A"]],
  { pops: [...POKE, 4.05, 6.9, 9.6, 11.6, 14, 17.9, 21.3, 22.7, 24.2, 25.95, 28.3, 30.9, A.ask + 0.4, A.ask + 0.68, A.ask + 0.96], hits: [...POKE.map((t) => [t, 0.25, 8] as [number, number, number]), [4.05, 0.3, 11], [17.9, 0.4, 10]], source: [{ from: A.ves, to: A.nerv - 0.1, text: "Wahrscheinlichste Erklärung (Johns Hopkins Medicine)", y: 1440 }] });
const F = { ice: fit(0.9, 954, 930), head: fit(0.88, 972, 926), ves: fit(0.84, 972, 928), nerv: fit(0.88, 975, 928), mug: fit(0.88, 990, 928), cone: fit(0.92, 940, 926), face: fit(1, 0, 50), man: fit(1, 0, 50), phone: fit(1, 0, 45) };
const scene = (v: number, env: number) => {
  const open = v < A.q, poke = POKE.reduce((a, t) => a + (v >= t ? Math.exp(-(v - t) * 7) : 0), 0), tip: Pt = [496 + poke * 14, 1198 - poke * 14];
  const ve = show(v, A.ves, A.nerv) ? 0.55 - 0.4 * ramp(v, T("eng") - 0.35, T("eng") + 0.05, io) + 0.95 * ramp(v, T("weit") - 0.35, T("weit") + 0.1, io) : 0.5, hw = 40 + ve * 95, fl = (v * 260) % 120;
  const mix = show(v, T("verwechselt"), A.help) ? 1 : 0;
  return <>
    <G v={v} a={-1} b={A.q} x={640} y={1425}><At x={720} y={1410} s={1.25}><Person v={v} c={OUT.tee} mood="pain" lean={poke * 4} hands={[[-112, -165], [112, -330]]} /><g transform={`rotate(${poke * 4} 0 -150)`} strokeLinecap="round">{[[LINE, 42], [OUT.tee.top, 24]].map(([c, w]) => <path key={c} d="M112 -330 Q104 -388 52 -408" stroke={c as string} strokeWidth={w as number} fill="none" />)}<circle cx={40} cy={-412} r={23} fill={SKIN} {...K} strokeWidth={8} /></g></At>
      <At x={tip[0]} y={tip[1]} s={0.5} rot={45}><X.Cone drip={Math.sin(v * 3) * 0.5 + 0.5} /></At>
      <Rays x={740} y={900} k={(() => { const t = [...POKE].reverse().find((q) => v >= q) ?? 9; return v >= t ? ramp(v, t, t + 0.45) : 0; })()} r={95} n={9} />{[0, 1].map((i) => <Bolt key={i} x={812 + i * 80} y={772 + i * 62} s={1.5 + poke * 0.5} r={24 + i * 16} c={HOT} />)}</G>
    <g transform={F.ice.t}><G v={v} a={A.q} b={A.ice} x={700}><At x={700} y={1140} s={1.15}><g transform="scale(1.35)"><Brain /></g><rect x={-205} y={-190} width={410} height={360} rx={36} fill="#BDEBFF" fillOpacity={0.62} {...K} strokeWidth={13} /><path d="M-160 -130 L-90 -60 M-165 -60 L-130 -25 M120 110 L160 70" stroke="#fff" strokeWidth={15} strokeLinecap="round" /></At><At x={700} y={1140}><Cross v={v} at={T("wegen")} r={170} /></At></G></g>
    <g transform={F.head.t}><G v={v} a={A.ice} b={A.ves} x={700}><At x={740} y={1150} s={0.95}><X.HeadCut v={v} ice cold={ramp(v, T("blitzschnell"), T("Gaumen"))} /></At><Tag x={770} y={1395} s={0.95 * pop(v, T("kühlt"), 11)} text="Gaumen" bg="#39B7F2" color="#fff" /></G></g>
    <g transform={F.ves.t}><G v={v} a={A.ves} b={A.nerv} x={700}><path d={`M430 ${1160 - 110} C560 ${1160 - 110} 590 ${1160 - hw} 700 ${1160 - hw} C810 ${1160 - hw} 840 ${1160 - 110} 960 ${1160 - 110} V${1160 + 110} C840 ${1160 + 110} 810 ${1160 + hw} 700 ${1160 + hw} C590 ${1160 + hw} 560 ${1160 + 110} 430 ${1160 + 110} Z`} fill={HOT} {...K} strokeWidth={24} /><clipPath id="vs"><path d={`M436 1055 C560 1055 590 ${1165 - hw} 700 ${1165 - hw} C810 ${1165 - hw} 840 1055 954 1055 V1265 C840 1265 810 ${1155 + hw} 700 ${1155 + hw} C590 ${1155 + hw} 560 1265 436 1265 Z`} /></clipPath><g clipPath="url(#vs)">{[...Array(14)].map((_, i) => <ellipse key={i} cx={430 + ((i * 78 + fl * 3.2) % 540)} cy={1160 + (rnd(i) - 0.5) * hw * 1.3} rx={26} ry={18} fill="#FF8A7A" stroke="#A8281B" strokeWidth={6} />)}</g>
      {show(v, T("eng") - 0.3, T("und")) && [-1, 1].map((s) => <path key={s} d={`M700 ${1160 + s * 190} v${-s * 70} m-26 ${s * 26} l26 ${-s * 28} l26 ${s * 28}`} stroke={NAVY} strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}</G></g>
    <g transform={F.nerv.t}><G v={v} a={A.nerv} b={A.help} x={700}><At x={735} y={1150} s={0.95}><X.HeadCut v={v} cold={1} nerve={ramp(v, A.nerv + 0.3, A.nerv + 0.9, io)} pulse={v > T("Nerv") ? ((v - T("Nerv")) * 1.3) % 1.3 : -1} front={ramp(v, T("Stirn") - 0.5, T("Stirn"), io)} mix={mix} /></At>{v > T("Stirn") && <Rays x={550} y={985} k={(v * 1.2) % 1} r={36} n={8} />}{mix > 0 && <Say x={880} y={850} s={0.85 * pop(v, T("verwechselt"), 10)} t="Hä?" r={8} />}</G></g>
    <g transform={F.head.t}><G v={v} a={A.help} b={A.warm} x={700}><At x={735} y={1150} s={0.95}><X.HeadCut v={v} cold={1 - 0.8 * ramp(v, T("Zunge") + 0.5, A.warm)} tongue={1.3 * ramp(v, T("Zunge") - 0.1, T("Zunge") + 0.4, io)} /></At></G></g>
    <g transform={F.mug.t}><G v={v} a={A.warm} b={A.slow} x={700} y={1425}><At x={690} y={1410} s={1.75}><X.Mug v={v} c="#F26D9B" fill="#B5651D" /></At></G></g>
    <g transform={F.cone.t}><G v={v} a={A.slow} b={A.over} x={700} y={1425}><At x={620} y={1420} s={1}><X.Cone drip={0.4} /></At><At x={830} y={1010} s={1.05 * pop(v, T("langsamer") - 0.1, 11)}><Clock k={((v - A.slow) * 0.5) % 1} /></At></G></g>
    <g transform={F.face.t}><G v={v} a={A.over} b={A.warn} x={700} y={1425}><At x={700} y={1410} s={1.16}><Person v={v} c={OUT.tee} look={[-0.8, 0]} hands={[[-104, -150], [128, -350 + Math.sin(v * 9) * 14]]} /></At></G></g>
    <g transform={F.man.t}><G v={v} a={A.warn} b={A.call} x={700} y={1425}><At x={700} y={1410} s={1.16}><Person v={v} c={OUT.tee} mood="pain" hands={[[-74, -420], [74, -420]]} squat={0.3} /></At>{[0, 1, 2].map((i) => <Bolt key={i} x={560 + i * 140} y={850 - (i % 2) * 34 + Math.sin(v * 20 + i) * 6} s={1.7 * pop(v, T("Kopfschmerz") - 0.2 + i * 0.1, 9)} r={(i - 1) * -22} c={HOT} />)}</G></g>
    <g transform={F.phone.t}><G v={v} a={A.call} b={A.ask} x={700}><At x={700} y={1150} s={1.45} rot={4}><Phone v={v} /></At></G></g>
    <Close v={v} ask={A.ask} end={END} items={["Zahn?", "Nacken?", "Rücken?"]} />
    <Hero v={v} env={env} end={END} ask={A.ask} dy={open ? -poke * 8 : 0}
      spots={[[-9, 288, on(0.84), 0.84], [A.q - 0.1, 288, on(0.84), 0.84], [A.ice - 0.1, 288, on(0.84), 0.84], [A.ves - 0.1, 288, on(0.84), 0.84], [A.nerv - 0.1, 288, on(0.84), 0.84], [A.warm - 0.1, 288, on(0.84), 0.84]]}
      hands={(p) => ({ right: [[F.head.p([352, 1332]), win(v, A.ice + 0.1, A.ves - 0.15)], [[tip[0] + 8, tip[1] - 34], show(v, -1, A.q - 0.1) ? 1 : 0], [F.ves.p([600, 1160 - hw - 20]), win(v, T("erst") - 0.1, T("und") - 0.05)], [[p.x + 150, p.y - 130], win(v, A.over + 0.1, A.warn - 0.1)]] as [Pt, number][] })}
      pinch={open ? 0.9 : 0.3} moods={[[-1, 2.1, "sly"], [A.ice, A.ves, "sly"], [T("verwechselt"), A.help, "sly"], [A.warn, A.ask, "oops"]]} looks={[[-1, A.ask, [0.8, 0]]]} />
  </>;
};
export const Zwicki11: React.FC<{ guides?: boolean }> = ({ guides }) => <ZwickiReel plan={P} guides={guides} scene={lifted(P, scene)} />;
Zwicki11.displayName = String(Math.round(P.seconds * 30));
export const E11 = { P, scene };
