import React from "react";
import mouth from "./zwicki-12-mouth.json";
import words from "./zwicki-12-words.json";
import { At, Pt, io, pop, ramp, win } from "./wolli-kit";
import { Clipboard, GREEN, HOT, NAVY, ZwickiReel } from "./zwicki-kit";
import { Bolt, Close, Cross, G, Heart, Hero, K, Quest, Raw, Txt, Zzz, Clock, lifted, on, plan, show, timer } from "./zwicki-parts";
import * as X from "./zwicki-props";

/* Zwickbert 12: das zuckende Augenlid */
const END = 32, T = timer(words as Raw);
const A = { wink: T("Zwinkerst"), mus: T("Ein"), why: T("Warum", 2), sus: T("Aber"), help: T("Was"), cup: T("weniger"), pause: T("und", 2), days: T("Meist"), warn: T("Dauert", 2), eye: T("geht"), face: T("oder"), doc: T("Dann"), ask: T("Und", 3) };
const SUS = [T("Stress"), T("Schlaf"), T("Kaffee")];
const P = plan(12, words as Raw, mouth, END, `
Warum zuckt dein / !Augenlid?
Zwinkerst du / *jemandem / !zu?
!Nein!
Ein *winziger / Muskel im !Lid / feuert von allein.
Warum *genau, / weiß !keiner.
Aber die üblichen / !Verdächtigen / kennt man:
!Stress,
zu wenig / !Schlaf,
und viel / !Kaffee.
Was / !hilft?
*Mehr / !schlafen,
*weniger / !Kaffee,
und öfter mal / !Pause machen.
Meist hört es nach / ein paar *Tagen / von allein !auf.
Manchmal dauert / es auch ein paar / !Wochen.
Dauert es / noch !länger,
geht das *Auge / ganz !zu,
oder *zuckt dein / !Gesicht mit?
Dann lass es / !abklären.
Und wo / *zwickt’s / bei !dir?
*Schreib’s / !mir!`, [[-9, "#F6BEFF", "#EFA9FB"], [A.wink - 0.1, "#FFE08A", "#FFD56B"], [A.mus - 0.1, "#BFE3EA", "#ABD7E0"], [A.why - 0.1, "#FFC933", "#FFB61A"], [A.sus - 0.1, "#D9DEE8", "#CBD2E0"], [A.help - 0.1, "#A6E8C6", "#8FDEB4"], [A.days - 0.1, "#9FD8FF", "#88CBF8"], [A.warn - 0.1, "#FFD2BF", "#FFC2AA"], [A.ask - 0.1, "#FFC933", "#FFB61A"]],
  { fit: { 0: [46, 1004], 1: [34, 946], 2: [46, 1002], 3: [40, 856], 4: [30, 1010], 5: [40, 1004], 6: [36, 1028], 7: [36, 1002] },
    pops: [0.1, 0.5, 0.95, 1.4, 4.1, 5.7, ...SUS, 16, 17.2, 18.7, 20.7, 20.94, 21.18, 23.3, 23.54, 23.78, 29, A.ask + 0.4, A.ask + 0.68, A.ask + 0.96], hits: [[0.1, 0.2, 5], [0.95, 0.2, 5], [4.1, 0.3, 11]], source: [{ from: A.mus, to: A.why - 0.1, text: "Fachwort: Lidmyokymie (StatPearls)", y: 1440 }] });
const scene = (v: number, env: number) => {
  const open = v < A.wink, tw = Math.max(0, Math.sin(v * 21)) * (Math.sin(v * 2.6) > -0.55 ? 1 : 0), low = 44 * tw;
  return <>
    <G v={v} a={-1} b={A.wink}><At x={640} y={1010} s={1.02}><X.BigEye v={v} low={low} lid={0.12 + tw * 0.06} look={[-0.7, 0.5]} /></At>{[0, 1].map((i) => <path key={i} d={`M${520 + i * 260} ${1305 + tw * 10} q${i ? 24 : -24} 26 0 52`} stroke={NAVY} strokeWidth={14} fill="none" strokeLinecap="round" opacity={tw} />)}</G>
    <G v={v} a={A.wink} b={A.mus} x={700}><At x={700} y={1180}><X.BigFace v={v} hair="#3B2418" lid={[0, Math.sin(v * 9) > 0 ? 1 : 0]} /></At>{v < T("Nein") && [0, 1, 2].map((i) => { const k = (v * 0.8 + i / 3) % 1; return <Heart key={i} x={840 + k * 70} y={1040 - k * 150} s={0.5 + k * 0.6} o={1 - k} />; })}<At x={700} y={1180}><Cross v={v} at={T("Nein")} r={170} /></At></G>
    <G v={v} a={A.mus} b={A.why} x={690}><At x={700} y={1130} s={0.84}><X.BigEye v={v} low={low} look={[-0.8, 0.2]} muscle={ramp(v, T("Muskel") - 0.2, T("Muskel") + 0.2)} /></At>{v > T("feuert") - 0.1 && [[520, 1290], [700, 1330], [880, 1290]].map(([x, y], i) => <Bolt key={x} x={x} y={y} s={1.3 + Math.sin(v * 22 + i * 2) * 0.4} r={i * 20 - 20} />)}</G>
    <G v={v} a={A.why} b={A.sus} x={700}><At x={700} y={1110}><Quest v={v} /></At></G>
    <G wide v={v} a={A.sus} b={A.help}><path d="M-160 820 H1260 V2200 H-160 Z" fill="#fff" {...K} strokeWidth={11} />{[...Array(6)].map((_, i) => <path key={i} d={`M-160 ${900 + i * 90} H1260`} stroke="#B9C2D0" strokeWidth={8} />)}<path d="M-160 1400 H1260 V2200 H-160 Z" fill="#8893A8" {...K} strokeWidth={11} />
      {[0, 1, 2].map((i) => { const x = [490, 690, 880][i], k = pop(v, SUS[i] - 0.1, 11); return <At key={i} x={x} y={1235} s={k}>{i === 0 ? <At x={0} y={-10} s={1}><X.Cloud c="#59607A" /><Bolt x={-20} y={84} s={1.5} /><Bolt x={44} y={92} s={1.2} /></At> : i === 1 ? <At x={0} y={-10} s={1.25}><X.Moon /><Zzz v={v} x={70} y={-50} /></At> : <At x={-14} y={90} s={0.86}><X.Mug v={v} /></At>}<rect x={-84} y={118} width={168} height={66} rx={10} fill={NAVY} {...K} strokeWidth={8} /><Txt y={151} s={34} c="#fff">{["Stress", "kaum Schlaf", "Kaffee"][i].split(" ").pop()}</Txt></At>; })}</G>
    <G v={v} a={A.help} b={A.cup} x={690} y={1425}><At x={735} y={1420} s={0.8}><X.Bed v={v} hair="#3B2418" cover="#9B6BF2" /></At><Zzz v={v} x={640} y={1090} /></G>
    <G v={v} a={A.cup} b={A.pause} x={690} y={1425}><At x={690} y={1400} s={1.6}><X.Mug v={v} /></At><At x={690} y={1230}><Cross v={v} at={T("Kaffee", 2) - 0.1} r={160} /></At></G>
    <G v={v} a={A.pause} b={A.days} x={690}><At x={690} y={1160} s={1}><circle r={210} fill="#fff" {...K} strokeWidth={15} />{[-62, 62].map((x) => <rect key={x} x={x - 36} y={-110} width={72} height={220} rx={22} fill={GREEN} {...K} strokeWidth={11} />)}</At></G>
    <G v={v} a={A.days} b={T("Manchmal")} x={690}><X.Leaves v={v} x={728} at={T("ein", 2)} /></G>
    <G v={v} a={T("Manchmal")} b={A.warn} x={690}><X.Leaves v={v} x={728} at={T("ein", 3)} top="Woche" c={GREEN} /></G>
    <G v={v} a={A.warn} b={A.eye} x={690}><At x={690} y={1150} s={1.9}><Clock k={ramp(v, A.warn, A.eye, (q) => q)} /></At></G>
    <G v={v} a={A.eye} b={A.face} x={690}><At x={700} y={1140} s={0.84}><X.BigEye v={v} lid={ramp(v, T("ganz") - 0.1, T("zu", 3) + 0.05, io)} look={[-0.6, 0]} /></At></G>
    <G v={v} a={A.face} b={A.doc} x={700}><At x={700} y={1180}><g transform={`translate(${tw * 8} 0)`}><X.BigFace v={v} hair="#3B2418" mood="pain" lid={[0, 0.3 + tw * 0.7]} /></g></At>{[0, 1].map((i) => <Bolt key={i} x={890} y={1130 + i * 120} s={1.3 + tw * 0.4} r={50} c={HOT} />)}</G>
    <G v={v} a={A.doc} b={A.ask} x={700}><At x={700} y={1160} rot={4} s={1.55}><Clipboard v={v} at={T("abklären")} /></At></G>
    <Close v={v} ask={A.ask} end={END} items={["Auge?", "Kiefer?", "Nacken?"]} />
    <Hero v={v} env={env} end={END} ask={A.ask}
      spots={[[-9, 250, 1250, 0.86], [A.wink - 0.1, 245, on(0.84), 0.84], [A.mus - 0.1, 245, on(0.84), 0.84], [A.why - 0.1, 245, on(0.84), 0.84], [A.sus - 0.1, 205, on(0.74), 0.74], [A.help - 0.1, 245, on(0.84), 0.84], [A.days - 0.1, 250, on(0.87), 0.87]]}
      hands={(p) => ({ right: [[[520, 1176 - low * 0.6], show(v, -1, A.wink - 0.1) ? 1 : 0], [[430, 1180], win(v, A.mus + 0.1, A.why - 0.15)], [[p.x + 150, p.y - 130], win(v, A.help + 0.1, A.cup - 0.15)]] as [Pt, number][] })}
      pinch={open || show(v, A.mus, A.why) ? 0.95 : 0.3} moods={[[-1, 1.9, "sly"], [A.mus, A.why, "sly"], [A.why, A.sus, "oops"], [A.sus, A.help, "sly"], [A.warn, A.ask, "oops"]]} looks={[[-1, A.wink, [0.8, -0.5]], [A.wink, A.ask, [0.8, 0]]]} />
  </>;
};
export const Zwicki12: React.FC<{ guides?: boolean }> = ({ guides }) => <ZwickiReel plan={P} guides={guides} scene={lifted(P, scene)} />;
Zwicki12.displayName = String(Math.round(P.seconds * 30));
export const E12 = { P, scene };
