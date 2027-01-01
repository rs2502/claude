import React from "react";
import mouth from "./zwicki-16-mouth.json";
import words from "./zwicki-16-words.json";
import { At, LINE, Pt, SKIN, rnd, win } from "./wolli-kit";
import { Clipboard, NAVY, Person, ZwickiReel } from "./zwicki-kit";
import { Brain, Close, Cross, G, Hero, K, OUT, Quest, Raw, Tag, lifted, on, plan, show, timer } from "./zwicki-parts";
import * as X from "./zwicki-props";

/* Zwickbert 16: ansteckendes Gaehnen */
const END = 30.8, T = timer(words as Raw);
const A = { q: T("Fehlt"), test: T("In"), same: T("Sie"), see: T("Siehst"), brain: T("macht"), why: T("Warum", 2), group: T("Vielleicht"), cool: T("Vielleicht", 2), dog: T("Sogar"), you: T("Und"), often: T("Gähnst"), tired: T("und", 2), doc: T("Dann"), ask: T("Und", 3) };
const P = plan(16, words as Raw, mouth, END, `
Warum steckt / !Gähnen an?
Fehlt dir / !Sauerstoff?
Von / !wegen!
In einem Versuch / bekamen Leute extra / !Sauerstoff.
Sie *gähnten / !genauso !viel.
Siehst du jemanden / !gähnen,
macht dein *Gehirn / einfach !mit.
Warum, weiß / !keiner / genau.
Vielleicht hält es / die ganze *Gruppe / !wach.
Vielleicht *kühlt es / auch deinen / !Kopf.
Sogar *Hunde / lassen sich von uns / !anstecken!
Und / !du?
Hast du gerade / !gegähnt?
Gähnst du / !ständig,
und bist trotz *Schlaf / immer !müde?
Dann lass es / !abklären.
Und wo / *zwickt’s / bei !dir?
*Schreib’s / !mir!`, [[-9, "#C4E85A", "#B7DE47"], [A.q - 0.1, "#9FD8FF", "#88CBF8"], [A.see - 0.1, "#FFD1E0", "#FFC1D5"], [A.why - 0.1, "#FFC933", "#FFB61A"], [A.group - 0.1, "#C9BDFF", "#BAABFC"], [A.cool - 0.1, "#BFE3EA", "#ABD7E0"], [A.dog - 0.1, "#FFC9A3", "#FFBA8C"], [A.you - 0.1, "#FFE08A", "#FFD56B"], [A.often - 0.1, "#FFD2BF", "#FFC2AA"], [A.ask - 0.1, "#FFC933", "#FFB61A"]],
  { fit: { 1: [38, 974], 2: [36, 972], 3: [36, 856], 4: [36, 976], 5: [36, 970], 6: [36, 968], 7: [36, 872], 8: [36, 1006] },
    pops: [0.1, 3.7, 5.5, 8.4, 10.5, 11.8, 15.7, 17, 19, 20.1, 21.4, 23.4, 25.2, 27.1, A.ask + 0.4, A.ask + 0.68, A.ask + 0.96], hits: [[3.7, 0.3, 11]], source: [{ from: A.test, to: A.see - 0.1, text: "Provine u. a., 1987", y: 1440 }] });
const yawn = (v: number, a: number, d = 1.5) => v < a || v > a + d ? 0 : Math.sin(((v - a) / d) * Math.PI) ** 0.6;
const scene = (v: number, env: number) => {
  const open = v < A.q, w = 0.5 + 0.5 * Math.sin(v * 3.2), mh = 250 + w * 26, mw = 292 + w * 8;
  return <>
    <G v={v} a={-1} b={A.q}><g transform="translate(0 -52)"><path d="M40 2150 V960 C40 700 1040 700 1040 960 V2150 Z" fill={SKIN} {...K} strokeWidth={15} /><path d="M40 980 C20 620 1060 620 1040 980 Q1010 830 850 790 Q540 735 230 790 Q70 830 40 980 Z" fill="#9B4A22" {...K} strokeWidth={14} />
      {[-1, 1].map((s) => <g key={s}><path d={`M${540 + s * 200 - 70} 872 Q${540 + s * 200} 910 ${540 + s * 200 + 70} 872`} stroke={LINE} strokeWidth={17} fill="none" strokeLinecap="round" /><path d={`M${540 + s * 200 - 76} ${806 - w * 8} Q${540 + s * 200} ${776 - w * 8} ${540 + s * 200 + 76} ${806 - w * 8}`} stroke="#9B4A22" strokeWidth={24} fill="none" strokeLinecap="round" /><path transform={`translate(${540 + s * 318} ${905})`} d="M0 -22 C-16 2 -18 20 0 24 C18 20 16 2 0 -22 Z" fill="#39B7F2" {...K} strokeWidth={6} /></g>)}<path d="M500 922 Q540 950 580 922" stroke="#D99C74" strokeWidth={13} fill="none" strokeLinecap="round" />
      <clipPath id="mau"><ellipse cx={540} cy={1235} rx={mw} ry={mh} /></clipPath><ellipse cx={540} cy={1235} rx={mw} ry={mh} fill="#7A2339" {...K} strokeWidth={17} /><g clipPath="url(#mau)"><ellipse cx={540} cy={1510} rx={250} ry={130} fill="#EF6E78" {...K} strokeWidth={11} />{[-2, -1, 0, 1, 2].map((i) => <rect key={i} x={540 + i * 92 - 44} y={1235 - mh - 20} width={88} height={92 - Math.abs(i) * -8} rx={20} fill="#fff" {...K} strokeWidth={9} />)}</g><ellipse cx={540} cy={1235} rx={mw} ry={mh} fill="none" {...K} strokeWidth={17} /></g></G>
    <G v={v} a={A.q} b={A.test} x={700} y={1425}><At x={700} y={1418} s={1.2}><X.Tank /></At><At x={700} y={1180}><Cross v={v} at={T("wegen")} r={170} /></At></G>
    <G v={v} a={A.test} b={A.same} x={690} y={1425}><At x={600} y={1412} s={1.14}><Person v={v} c={OUT.jog} mood="ok" /><g transform="translate(0 -318)"><path d="M-44 0 Q0 -40 44 0 Q40 52 0 54 Q-40 52 -44 0 Z" fill="#BDEBFF" {...K} strokeWidth={8} /></g></At><path d={`M640 1060 C740 1100 800 900 ${855} 960`} stroke={LINE} strokeWidth={28} fill="none" /><path d="M640 1060 C740 1100 800 900 855 960" stroke="#fff" strokeWidth={13} fill="none" /><At x={855} y={1418} s={1.05}><X.Tank /></At></G>
    <G v={v} a={A.same} b={A.see} x={690} y={1425}>{[0, 1].map((i) => <At key={i} x={565 + i * 265} y={1235} s={0.62}><X.BigFace v={v} hair={i ? "#2A1B14" : "#D98C3A"} open={yawn(v, A.same + 0.15, 1.9) * 0.95} lid={[yawn(v, A.same + 0.15, 1.9), yawn(v, A.same + 0.15, 1.9)]} /></At>)}<Tag x={565} y={1030} s={0.8} text="normal" bg="#fff" color={NAVY} f={42} /><Tag x={830} y={1030} s={0.8} text="extra O₂" bg="#57B8E8" color="#fff" f={42} /></G>
    <G v={v} a={A.see} b={A.brain} x={690}>{[0, 1].map((i) => { const y = yawn(v, A.see + 0.1 + i * 0.5, 1.6); return <At key={i} x={565 + i * 265} y={1215} s={0.66}><X.BigFace v={v} hair={i ? "#5B2E1C" : "#3B2418"} girl={i > 0} open={y * 0.95} lid={[y, y]} look={[i ? -0.9 : 0, 0]} /></At>; })}</G>
    <G v={v} a={A.brain} b={A.why} x={700}><At x={690} y={1170} s={2.1}><Brain />{[-34, 34].map((x) => <path key={x} d={`M${x - 18} -12 Q${x} 4 ${x + 18} -12`} stroke={LINE} strokeWidth={8} fill="none" strokeLinecap="round" />)}<ellipse cy={28} rx={14 + w * 8} ry={10 + w * 24} fill="#7A2339" {...K} strokeWidth={7} /></At></G>
    <G v={v} a={A.why} b={A.group} x={700}><At x={700} y={1110}><Quest v={v} /></At></G>
    <G v={v} a={A.group} b={A.cool} x={690}>{[[500, 1010], [690, 1000], [880, 1010], [595, 1260], [785, 1260]].map(([x, y], i) => { const o = yawn(v, A.group + 0.1 + i * 0.14, 1.1); return <At key={i} x={x} y={y} s={0.46}><X.BigFace v={v} girl={i % 2 === 1} hair={["#5B2E1C", "#D98C3A", "#2A1B14", "#3B2418", "#9B4A22"][i]} open={o * 0.95} lid={[o, o]} mood={v > T("wach") - 0.1 ? "oh" : "ok"} /></At>; })}</G>
    <G v={v} a={A.cool} b={A.dog} x={700}><At x={690} y={1200} s={0.95}><X.BigFace v={v} hair="#5B2E1C" open={yawn(v, A.cool, 2.2) * 0.9} lid={[yawn(v, A.cool, 2.2), yawn(v, A.cool, 2.2)]} /></At>{[...Array(6)].map((_, i) => { const k = (v * 0.5 + i / 6) % 1; return <g key={i} transform={`translate(${470 + i * 92} ${820 + k * 200}) rotate(${v * 60 + i * 30}) scale(${0.7 + rnd(i) * 0.4})`} opacity={Math.sin(k * Math.PI)} stroke="#2F8FD8" strokeWidth={12} strokeLinecap="round"><path d="M0 -38 V38 M-33 -19 L33 19 M-33 19 L33 -19" /></g>; })}</G>
    <G v={v} a={A.dog} b={A.you} x={700}><At x={700} y={1200} s={1.16}><X.Dog open={yawn(v, T("Hunde") - 0.1, 1.9)} /></At></G>
    <G v={v} a={A.you} b={A.often} x={700}><At x={690} y={1130} s={1.05}><rect x={-165} y={-270} width={330} height={560} rx={54} fill={NAVY} {...K} strokeWidth={14} /><rect x={-138} y={-232} width={276} height={484} rx={28} fill="#fff" /><g transform="translate(0 10) scale(0.66)"><X.BigFace v={v} hair="#35507A" open={yawn(v, T("gegähnt") - 0.1, 1.2) * 0.9} lid={[yawn(v, T("gegähnt") - 0.1, 1.2), yawn(v, T("gegähnt") - 0.1, 1.2)]} look={[-0.8, 0]} /></g></At></G>
    <G v={v} a={A.often} b={A.tired} x={700}><At x={700} y={1160} s={0.9}><X.BigFace v={v} hair="#3B2418" open={(0.5 + 0.5 * Math.sin(v * 6)) * 0.9} lid={[1, 1]} /></At></G>
    <G v={v} a={A.tired} b={A.doc} x={690} y={1425}><At x={735} y={1420} s={0.8}><X.Bed v={v} hair="#3B2418" cover="#FF9F1C" awake mood="sad" /></At><At x={880} y={930} s={0.85}><X.Sun v={v} /></At></G>
    <G v={v} a={A.doc} b={A.ask} x={700}><At x={700} y={1160} rot={4} s={1.55}><Clipboard v={v} at={T("abklären")} /></At></G>
    <Close v={v} ask={A.ask} end={END} items={["Kiefer?", "Nacken?", "Kopf?"]} />
    <Hero v={v} env={env} end={END} ask={A.ask}
      spots={[[-9, 540, 1236, 0.84], [A.q - 0.1, 245, on(0.84), 0.84], [A.same - 0.1, 245, on(0.84), 0.84], [A.brain - 0.1, 250, on(0.87), 0.87]]}
      hands={(p) => ({ right: [[[650, 1183 - mh + 96], show(v, -1, A.q - 0.1) ? 1 : 0], [[p.x + 150, p.y - 130], win(v, A.group + 0.1, A.cool - 0.1)], [[p.x + 190, p.y - 20], win(v, A.you, A.often - 0.1)]] as [Pt, number][], left: [[[430, 1183 - mh + 96], show(v, -1, A.q - 0.1) ? 1 : 0]] as [Pt, number][] })}
      pinch={open ? 0.6 : 0.3} moods={[[-1, 1.7, "sly"], [A.why, A.group, "oops"], [A.often, A.ask, "oops"]]} looks={[[-1, A.q, [0, 0]], [A.q, A.ask, [0.8, 0]]]} />
  </>;
};
export const Zwicki16: React.FC<{ guides?: boolean }> = ({ guides }) => <ZwickiReel plan={P} guides={guides} scene={lifted(P, scene)} />;
Zwicki16.displayName = String(Math.round(P.seconds * 30));
export const E16 = { P, scene };
