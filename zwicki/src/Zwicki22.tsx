import React from "react";
import mouth from "./zwicki-22-mouth.json";
import words from "./zwicki-22-words.json";
import { At, LINE, Pt, SKIN, io, pop, ramp, win } from "./wolli-kit";
import { Clipboard, GREEN, HOT, ZwickiReel } from "./zwicki-kit";
import { Bolt, Close, Cross, G, Hero, K, Phone, Raw, lifted, on, plan, timer } from "./zwicki-parts";
import * as X from "./zwicki-props";
import * as Y from "./zwicki-stuff";

/* Zwickbert 22: juckender Mueckenstich */
const END = 34.25, T = timer(words as Raw);
const A = { q: T("Ist"), spit: T("Es"), fem: T("Nur"), blood: T("Sie"), saliva: T("Dabei"), body: T("Dein", 2), hist: T("Er"), swell: T("Die", 2), itch: T("und"), help: T("Was"), cool: T("Kühlen"), scratch: T("Und", 2), germ: T("sonst"), grow: T("Wird"), pus: T("oder"), doc: T("Dann"), breath: T("Atemnot"), face: T("oder", 2), emer: T("Sofort"), ask: T("Und", 3) };
const P = plan(22, words as Raw, mouth, END, `
~Warum juckt ein / !Mückenstich / so?
Ist das / !Gift?
Von / !wegen!
Es ist / !Spucke!
Nur die / !Weibchen / *stechen.
Sie brauchen dein / !Blut für ihre / *Eier.
Dabei landet etwas / *Speichel in / deiner !Haut.
Dein *Körper / merkt:
Der gehört / hier !nicht *hin!
Er schüttet / !Histamin aus.
Die Haut / *schwillt !an,
und es / !juckt.
Was / !hilft?
!Kühlen!
Und nicht / !kratzen,
sonst können / !Bakterien / *rein.
Wird die Stelle / nach *zwei Tagen / immer !größer,
oder / !eitrig?
Dann lass es / !abklären.
!Atemnot,
oder ein / *geschwollenes / !Gesicht?
Sofort / !112!=1
Und wo / *zwickt’s / bei !dir?
*Schreib’s / !mir!`, [[-9, "#5C7F45", "#51733B"], [A.q - 0.14, "#C9BDFF", "#BAABFC", true], [A.spit - 0.1, "#BFE3EA", "#ABD7E0"], [A.fem - 0.1, "#FFD1E0", "#FFC1D5"], [A.saliva - 0.1, "#FFE08A", "#FFD56B"], [A.body - 0.1, "#9FD8FF", "#88CBF8"], [A.hist - 0.1, "#FFC9A3", "#FFBA8C"], [A.help - 0.1, "#A6E8C6", "#8FDEB4"], [A.grow - 0.1, "#FFD2BF", "#FFC2AA"], [A.ask - 0.1, "#FFC933", "#FFB61A"]],
  { fit: { 1: [40, 886], 2: [42, 874], 3: [34, 978], 4: [32, 992], 5: [40, 886], 6: [34, 932], 7: [34, 978], 8: [38, 962] },
    pops: [0.1, 1, A.q, T("wegen"), T("Spucke"), A.fem, A.blood, T("Eier"), A.saliva, 11.1, A.body, T("nicht"), A.hist, A.swell, T("juckt", 2), 18.6, A.cool, A.scratch, T("Bakterien"), A.grow, A.pus, 26.8, A.breath, A.face, A.emer, A.ask + 0.4, A.ask + 0.68, A.ask + 0.96], hits: [[T("wegen"), 0.3, 11], [A.emer, 0.45, 13]], source: [{ from: A.hist, to: A.help - 0.1, text: "Quelle: ECARF, Charité Berlin", y: 1440 }] });
const scene = (v: number, env: number) => {
  const open = v < A.q, fl = Math.sin(v * 5) * 16, germ = (x: number, y: number, s: number, c: string, i: number) => <At key={i} x={x} y={y + Math.sin(v * 7 + i) * 8} s={s} rot={Math.sin(v * 5 + i) * 12}>{[0, 45, 90, 135].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -62 V62" stroke={LINE} strokeWidth={13} strokeLinecap="round" />)}<circle r={45} fill={c} {...K} /><circle cx={-15} cy={-6} r={8} fill={LINE} /><circle cx={15} cy={-6} r={8} fill={LINE} /><path d="M-16 18 Q0 8 16 18" stroke={LINE} strokeWidth={7} fill="none" strokeLinecap="round" /></At>;
  return <>
    <G v={v} a={-1} b={A.q}>{[0, 1, 2].map((i) => <path key={i} d={`M${900 - ((v * 500 + i * 160) % 460) + 120} ${980 + i * 130} h90`} stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.8} />)}<At x={560} y={1200 + fl} s={1.1} rot={-4 + Math.sin(v * 5 + 1) * 3}><Y.Mosquito v={v} look={[0, 0.5]} /></At></G>
    <G v={v} a={A.q} b={A.spit} x={690}><At x={690} y={1180} s={1.1}><Y.Poison /></At><At x={690} y={1180}><Cross v={v} at={T("wegen")} r={170} /></At></G>
    <G v={v} a={A.spit} b={A.fem} x={690}>{[0, 1, 2, 3, 4].map((i) => <Y.Drop key={i} x={[690, 560, 830, 620, 770][i]} y={[1150, 1220, 1210, 1030, 1020][i] + Math.sin(v * 5 + i) * 10} s={[3, 1.3, 1.5, 0.9, 1.1][i] * pop(v, T("Spucke") - 0.3 + i * 0.08, 11)} c="#B7F06A" />)}</G>
    <G v={v} a={A.fem} b={A.blood} x={690}><At x={700} y={1170 + fl} s={0.86}><Y.Mosquito v={v} bow /></At></G>
    <G v={v} a={A.blood} b={A.saliva} x={690}><At x={700} y={1100 + fl * 0.5} s={0.82}><Y.Mosquito v={v} bow full={ramp(v, A.blood, T("für"), (q) => q)} look={[0, 1]} /></At>{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={560 + i * 92} cy={1378 - (i % 2) * 20} rx={30 * pop(v, T("Eier") - 0.2 + i * 0.08, 10)} ry={42 * pop(v, T("Eier") - 0.2 + i * 0.08, 10)} fill="#fff" {...K} />)}</G>
    <G v={v} a={A.saliva} b={A.body} x={690} y={1425}><At x={690} y={1180} s={0.84}><Y.SkinCut v={v} spit={ramp(v, T("Speichel"), T("Haut") + 0.1)} /></At><At x={836} y={1152} s={0.5}><Y.Mosquito v={v} bow still look={[0, 1]} /></At></G>
    <G v={v} a={A.body} b={A.hist} x={690}><At x={700} y={1150} s={1.3}><Y.Guard v={v} shout={v > T("Der")} /></At><Y.Drop x={480} y={1330} s={1.05} c="#B7F06A" /></G>
    <G v={v} a={A.hist} b={A.help} x={690}><At x={690} y={1140 + 20 * ramp(v, A.swell, A.swell + 0.3)} s={0.86}><Y.SkinCut v={v} spit={1} hist={ramp(v, T("schüttet"), T("Histamin") + 0.3)} bump={ramp(v, A.swell + 0.1, T("an") + 0.2, io)} red={ramp(v, A.swell, T("an") + 0.2)} /></At>{v > T("juckt", 2) - 0.1 && [[540, 980], [690, 930], [840, 980]].map(([x, y], i) => <Bolt key={x} x={x} y={y} s={1.3 + Math.sin(v * 24 + i * 2) * 0.4} r={i * 24 - 24} c={HOT} />)}</G>
    <G v={v} a={A.help} b={A.scratch} x={690}><At x={690} y={1240} s={0.84}><Y.Forearm v={v} spot={0.5 - 0.3 * ramp(v, A.cool, A.scratch)} /></At><At x={640} y={930 + 230 * ramp(v, A.cool - 0.1, A.cool + 0.25, io)} s={0.92} rot={-6}><Y.Icepack /></At></G>
    <G v={v} a={A.scratch} b={A.grow} x={690}><At x={690} y={1250} s={0.84}><Y.Forearm v={v} spot={0.5} /></At>{v < A.germ ? <><g transform={`translate(${640 + Math.sin(v * 20) * 22} 1210) rotate(170) scale(0.62)`}>{[-60, -20, 20, 60].map((x) => <g key={x}><path d={`M${x} 60 V${170 - Math.abs(x) * 0.3}`} stroke={LINE} strokeWidth={46} strokeLinecap="round" /><path d={`M${x} 60 V${170 - Math.abs(x) * 0.3}`} stroke={SKIN} strokeWidth={28} strokeLinecap="round" /></g>)}<rect x={-92} y={-90} width={184} height={170} rx={60} fill={SKIN} {...K} strokeWidth={14} /></g><At x={650} y={1130}><Cross v={v} at={T("kratzen")} r={140} /></At></> : [[500, 1010, 1, GREEN], [650, 960, 1.15, "#B995FF"], [800, 1020, 0.95, "#FF9F1C"]].map(([x, y, s, c], i) => germ(+x + (640 - +x) * 0.4 * ramp(v, A.germ, A.grow), +y + 130 * ramp(v, A.germ, A.grow), +s, String(c), i))}</G>
    <G v={v} a={A.grow} b={A.doc} x={690}><At x={690} y={1210} s={0.88}><Y.Forearm v={v} spot={ramp(v, T("Tagen"), T("größer") + 0.3, io) * 1.1 + 0.25} pus={v > T("eitrig") - 0.1} /></At>{v < A.pus ? [1, 2].map((n, i) => <At key={n} x={600 + i * 190} y={960} s={0.62 * pop(v, T("zwei") + i * 0.18, 11)}><X.Leaf n={n} /></At>) : null}</G>
    <G v={v} a={A.doc} b={A.breath} x={700}><At x={700} y={1160} rot={4} s={1.55}><Clipboard v={v} at={T("abklären")} /></At></G>
    <G v={v} a={A.breath} b={A.emer} x={700}><At x={700} y={1180}><g transform={`scale(${1 + 0.13 * ramp(v, A.face, T("Gesicht"))} 1)`}><X.BigFace v={v} hair="#3B2418" skin={Y.blend(SKIN, "#FF8A78", ramp(v, A.breath, T("Gesicht")))} mood="pain" open={v < A.face ? 0.35 + 0.15 * Math.sin(v * 14) : 0} lid={[0.3 + 0.45 * ramp(v, A.face, T("Gesicht")), 0.3 + 0.45 * ramp(v, A.face, T("Gesicht"))]} />{v > A.face && [-96, 92].map((x) => <ellipse key={x} cx={x} cy={60} rx={56 * pop(v, T("geschwollenes") - 0.1)} ry={44 * pop(v, T("geschwollenes") - 0.1)} fill="#FF7466" {...K} strokeWidth={8} />)}</g></At></G>
    <G v={v} a={A.emer} b={A.ask} x={700}><At x={700} y={1150} s={1.45} rot={4}><Phone v={v} /></At></G>
    <Close v={v} ask={A.ask} end={END} items={["Arm?", "Bein?", "Knöchel?"]} />
    <Hero v={v} env={env} end={END} ask={A.ask} dy={open ? fl : 0}
      spots={[[-9, 560, 1050, 0.6], [A.q - 0.1, 245, on(0.84), 0.84], [A.fem - 0.1, 225, on(0.78), 0.78], [A.body - 0.1, 240, on(0.82), 0.82], [A.hist - 0.1, 225, on(0.78), 0.78], [A.grow - 0.1, 235, on(0.8), 0.8]]}
      hands={(p) => ({ left: [[[436, 1086 + fl], open ? 1 : 0]] as [Pt, number][], right: [[[690, 940 + fl], open ? 1 : 0], [[p.x + 160, p.y - 120], win(v, A.cool, A.scratch - 0.1)], [[p.x + 160, p.y - 130], win(v, A.emer, A.ask - 0.1)]] as [Pt, number][] })}
      pinch={0.3} moods={[[-1, 1.7, "sly"], [A.spit, A.fem, "oops"], [A.itch, A.help, "oops"], [A.grow, A.ask, "oops"]]} looks={[[-1, A.q, [-0.7, 0.3]], [A.q, A.ask, [0.8, 0]]]} />
  </>;
};
export const Zwicki22: React.FC<{ guides?: boolean }> = ({ guides }) => <ZwickiReel plan={P} guides={guides} scene={lifted(P, scene)} />;
Zwicki22.displayName = String(Math.round(P.seconds * 30));
export const E22 = { P, scene };
