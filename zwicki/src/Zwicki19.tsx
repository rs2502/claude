import React from "react";
import mouth from "./zwicki-19-mouth.json";
import words from "./zwicki-19-words.json";
import { At, LINE, Pt, SKIN, io, pop, ramp, win } from "./wolli-kit";
import { Clipboard, GREEN, HOT, NAVY, ZwickiReel } from "./zwicki-kit";
import { Bolt, Clock, Close, Cross, G, Hero, K, Raw, Say, Txt, lifted, on, plan, show, timer } from "./zwicki-parts";
import * as X from "./zwicki-props";
import * as Y from "./zwicki-stuff";

/* Zwickbert 19: sich selbst kitzeln */
const END = 32.9, T = timer(words as Raw);
const A = { q: T("Bist"), plan: T("Dein"), bef: T("Bevor"), small: T("sagt"), me: T("Das"), quiet: T("Und"), other: T("Kitzelt"), wow: T("Überraschung"), robo: T("Forscher"), steer: T("Du", 3), late: T("aber"), again: T("Und", 2), numb: T("Fühlt"), tingle: T("oder"), doc: T("Dann"), ask: T("Und", 3) };
const P = plan(19, words as Raw, mouth, END, `
Warum kannst du / dich nicht *selbst / !kitzeln?
Bist du nicht / !kitzlig *genug?
Von / !wegen!
Dein *Gehirn / kennt deinen / !Plan.
Bevor dein / !Finger *ankommt,
sagt dein / !Kleinhirn schon:
Das bin nur / !ich!
Und dreht das / Gefühl !leiser.
Kitzelt dich / !jemand *anderes,
fehlt die / !Vorwarnung.
!Überraschung!
Forscher bauten / sogar einen / !Kitzelroboter.
Du *steuerst / ihn !selbst,
aber er *streichelt dich / ein kleines bisschen / !später.
Und plötzlich / *kitzelt es / !wieder!
Fühlt sich eine / *Stelle länger / !taub an,
oder *kribbelt / sie !ständig?
Dann lass es / !abklären.
Und wo / *zwickt’s / bei !dir?
*Schreib’s / !mir!`, [[-9, "#7FE0BC", "#6CD6AE"], [A.q - 0.1, "#FFE08A", "#FFD56B"], [A.plan - 0.1, "#BFE3EA", "#ABD7E0"], [A.bef - 0.1, "#FFC9A3", "#FFBA8C"], [A.quiet - 0.1, "#C9BDFF", "#BAABFC"], [A.other - 0.1, "#FFD1E0", "#FFC1D5"], [A.robo - 0.1, "#9FD8FF", "#88CBF8"], [A.again - 0.1, "#FFE08A", "#FFD56B"], [A.numb - 0.1, "#FFD2BF", "#FFC2AA"], [A.ask - 0.1, "#FFC933", "#FFB61A"]],
  { fit: { 0: [42, 888], 1: [40, 918], 2: [40, 930], 3: [38, 956], 4: [40, 938], 5: [38, 1032], 6: [40, 908], 7: [48, 888], 8: [36, 948] },
    pops: [0.1, 1.28, 1.64, A.q, T("wegen"), A.plan, 6.96, A.bef, T("Kleinhirn"), T("ich"), T("leiser"), A.other, T("Vorwarnung"), A.wow, A.robo, T("Kitzelroboter"), A.steer, T("später"), T("wieder"), A.numb, A.tingle, 29.4, A.ask + 0.4, A.ask + 0.68, A.ask + 0.96], hits: [[T("wegen"), 0.3, 11], [A.wow, 0.35, 11]], source: [{ from: A.robo, to: A.again - 0.1, text: "Blakemore u. a., 2000", y: 1440 }] });
const scene = (v: number, env: number) => {
  const open = v < A.q, wig = Math.sin(v * 11), hx = 470 + wig * 14, laugh = ramp(v, A.wow - 0.1, A.wow + 0.15), st = Math.sin(v * 5), lag = Math.sin((v - 0.28) * 5);
  const hand = (x: number, y: number, r: number, s = 1) => <At x={x} y={y} rot={r} s={s}><path d="M0 0 H190" stroke={LINE} strokeWidth={74} strokeLinecap="round" /><path d="M0 0 H190" stroke={SKIN} strokeWidth={54} strokeLinecap="round" /><rect x={120} y={-96} width={260} height={196} rx={70} fill={SKIN} {...K} strokeWidth={12} /><path d="M170 20 H230 M170 62 H230" stroke={Y.TAN} strokeWidth={9} strokeLinecap="round" /></At>;
  return <>
    <G v={v} a={-1} b={A.q}><At x={700} y={1110} s={1.08}><Y.Sole v={v} face /></At></G>
    <G v={v} a={A.q} b={A.plan} x={700}><At x={700} y={1180}><X.BigFace v={v} hair="#D98C3A" look={[0, 0]} lid={[0.3, 0.3]} /><path d="M-52 100 H52" stroke={SKIN} strokeWidth={60} /><path d="M-40 112 H40" stroke={LINE} strokeWidth={12} strokeLinecap="round" /></At><At x={640} y={1375} rot={-20 + wig * 5} s={0.8}><Y.Feather /></At><At x={700} y={1180}><Cross v={v} at={T("wegen")} r={170} /></At></G>
    <G v={v} a={A.plan} b={A.bef} x={690}><At x={690} y={1040} s={1.5}><Y.Brain2 face="ok" v={v} /></At><At x={690} y={1310} rot={-4} s={pop(v, T("Plan") - 0.45, 12)}><rect x={-190} y={-96} width={380} height={196} rx={16} fill="#fff" {...K} strokeWidth={12} /><path d="M-140 40 Q-80 -60 -10 10 T120 -20" stroke={NAVY} strokeWidth={10} fill="none" strokeDasharray="4 22" strokeLinecap="round" /><path d="M104 -44 L142 -4 M142 -44 L104 -4" stroke={HOT} strokeWidth={13} strokeLinecap="round" /><circle cx={-142} cy={42} r={15} fill={GREEN} /></At></G>
    <G v={v} a={A.bef} b={A.small} x={690}><path d="M430 1300 Q680 1250 940 1300 V1420 H430 Z" fill={SKIN} {...K} strokeWidth={13} />{hand(700 - 60 * ramp(v, A.bef, A.small + 0.2, (q) => q), 1130 + 120 * ramp(v, A.bef, A.small + 0.2, (q) => q), -42, 0.86)}</G>
    <G v={v} a={A.small} b={A.quiet} x={690}><At x={690} y={1200} s={1.72}><Y.Brain2 small={ramp(v, T("Kleinhirn") - 0.1, T("Kleinhirn") + 0.25)} face="ok" v={v} /></At><Say x={640} y={930} s={0.84 * pop(v, A.me - 0.05, 11)} t="Nur ich!" r={-5} /></G>
    <G v={v} a={A.quiet} b={A.other} x={690}><At x={690} y={1180} s={1.14}><Y.Slider k={0.92 - 0.74 * ramp(v, T("dreht"), T("leiser") + 0.3, io)} /></At></G>
    <G v={v} a={A.other} b={A.robo} x={700}><At x={640} y={1180} s={0.95}><X.BigFace v={v} hair="#3B2418" girl mood={v > A.wow - 0.1 ? "ok" : "oh"} open={laugh * (0.62 + 0.1 * Math.sin(v * 22))} lid={[laugh, laugh]} look={[0.9, 0.5]} /></At><At x={820 + Math.sin(v * 14) * 12} y={1345} rot={Math.sin(v * 14) * 8} s={1}><g transform="translate(100 0) scale(-0.7 0.7)"><Y.Feather c="#FFE08A" /></g><path d="M118 0 H170" stroke={LINE} strokeWidth={62} strokeLinecap="round" /><path d="M118 0 H170" stroke="#35B58A" strokeWidth={42} strokeLinecap="round" /><circle cx={112} r={34} fill={SKIN} {...K} /></At></G>
    <G v={v} a={A.robo} b={A.steer} x={690} y={1425}><At x={740} y={1418} s={0.98}><Y.Robot v={v} hand={[-176 + wig * 10, -170]} /></At><At x={566 + wig * 10} y={1250} rot={190 + wig * 9} s={0.42}><Y.Feather /></At></G>
    <G v={v} a={A.steer} b={A.again} x={690} y={1425}><At x={470} y={1418} s={0.98}><Y.Stick r={st * 26} /></At><At x={830} y={1418} s={0.78}><Y.Robot v={v} hand={[-190, -250 + lag * 34]} /></At><At x={690} y={1224 + lag * 26} rot={190} s={0.44}><Y.Feather /></At>{v > A.late && <At x={600} y={960} s={0.92 * pop(v, T("später") - 0.1)}><Clock k={0.16} /></At>}</G>
    <G v={v} a={A.again} b={A.numb} x={700}><At x={700} y={1130}><Y.Sole v={v} face giggle={ramp(v, T("kitzelt", 2) - 0.1, T("kitzelt", 2) + 0.2)} /></At><At x={470 + wig * 16} y={1330 + wig * 6} rot={-20 + wig * 9} s={0.7}><Y.Feather /></At>{v > T("wieder") - 0.1 && [["HI", 400, 985, -14], ["HA", 500, 885, 8]].map(([t, x, y, r], i) => <At key={i} x={+x} y={+y + Math.sin(v * 16 + i * 2) * 9} rot={+r} s={pop(v, T("wieder") - 0.1 + i * 0.12)}><Txt s={84} c={HOT}>{t}</Txt></At>)}</G>
    <G v={v} a={A.numb} b={A.tingle} x={690} y={1425}><At x={690} y={1420} s={0.88}><X.Finger v={v} gray={ramp(v, A.numb + 0.2, T("taub") + 0.1)} /></At></G>
    <G v={v} a={A.tingle} b={A.doc} x={690} y={1425}><At x={690} y={1420} s={0.96}><X.Palm /></At>{[[560, 930], [690, 890], [820, 950], [620, 1180], [760, 1170]].map(([x, y], i) => <Bolt key={i} x={x} y={y} s={1.15 + Math.sin(v * 22 + i * 2) * 0.4} r={i * 24 - 40} />)}</G>
    <G v={v} a={A.doc} b={A.ask} x={700}><At x={700} y={1160} rot={4} s={1.55}><Clipboard v={v} at={T("abklären")} /></At></G>
    <Close v={v} ask={A.ask} end={END} items={["Fuß?", "Bauch?", "Achsel?"]} />
    {open && <At x={420 + wig * 14} y={1262 + wig * 8} rot={-16 + wig * 8} s={0.62}><Y.Feather /></At>}
    <Hero v={v} env={env} end={END} ask={A.ask}
      spots={[[-9, 260, on(0.92), 0.92], [A.q - 0.1, 245, on(0.84), 0.84], [A.numb - 0.1, 250, on(0.87), 0.87]]}
      hands={(p) => ({ right: [[[hx - 52, 1270 + wig * 8], open ? 1 : 0], [[468 + st * 26, 1255], win(v, A.steer + 0.1, A.again - 0.15)], [[450 + wig * 16, 1338 + wig * 6], win(v, A.again + 0.1, A.numb - 0.15)], [[p.x + 160, p.y - 120], win(v, A.plan + 0.1, A.bef - 0.1)]] as [Pt, number][] })}
      pinch={open || show(v, A.steer, A.numb) ? 1 : 0.3} moods={[[-1, 1.9, "sly"], [A.small, A.quiet, "sly"], [A.again, A.numb, "sly"], [A.numb, A.ask, "oops"]]} looks={[[-1, A.q, [0.9, -0.1]], [A.q, A.ask, [0.8, 0]]]} />
  </>;
};
export const Zwicki19: React.FC<{ guides?: boolean }> = ({ guides }) => <ZwickiReel plan={P} guides={guides} scene={lifted(P, scene)} />;
Zwicki19.displayName = String(Math.round(P.seconds * 30));
export const E19 = { P, scene };
