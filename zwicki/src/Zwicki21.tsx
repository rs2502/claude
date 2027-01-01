import React from "react";
import mouth from "./zwicki-21-mouth.json";
import words from "./zwicki-21-words.json";
import { At, LINE, Pt, SKIN, io, pop, ramp, win } from "./wolli-kit";
import { GREEN, HOT, Person, ZwickiReel } from "./zwicki-kit";
import { Close, Cross, G, Heart, Hero, K, OUT, Raw, Rays, YEL, lifted, on, plan, timer } from "./zwicki-parts";
import * as X from "./zwicki-props";
import * as Y from "./zwicki-stuff";

/* Zwickbert 21: Rotwerden */
const END = 35.15, T = timer(words as Raw);
const A = { q: T("Kannst"), no: T("Keine"), alarm: T("Dein"), wide: T("Die"), flow: T("Mehr"), tom: T("Und"), fight: T("Je"), good: T("Jetzt"), study: T("In", 2), glow: T("Also"), avoid: T("Gehst"), fear: T("aus", 2), doc: T("Dann"), ask: T("Und", 2) };
const P = plan(21, words as Raw, mouth, END, `
~Warum wirst du / !rot, wenn dir / etwas *peinlich ist?
Kannst du das / !abschalten?
Keine / !Chance!
Dein Körper / schaltet auf / !Alarm.
Die *Adern in / deinem *Gesicht / werden !weit.
Mehr !Blut / strömt *hinein.
Und schon / *leuchtest du / wie eine !Tomate!
Je mehr du / dagegen !kämpfst,
desto / !schlimmer / wird es oft.
Jetzt die / !gute *Nachricht:
In einer Studie / wurden Leute / nach einem !Patzer
*netter / !beurteilt,
wenn sie / !rot wurden.
Also, lass es / einfach !leuchten!
Gehst du / *Menschen / aus dem !Weg,
aus !Angst, / *rot zu werden?
Dann hol dir / !Hilfe,
zum Beispiel / in deiner / !Arztpraxis.
Und wo / *zwickt’s / bei !dir?
*Schreib’s / !mir!`, [[-9, "#9C1F2E", "#8B1826"], [A.q - 0.14, "#FFE08A", "#FFD56B", true], [A.alarm - 0.1, "#BFE3EA", "#ABD7E0"], [A.wide - 0.1, "#FFD1E0", "#FFC1D5"], [A.tom - 0.1, "#A6E8C6", "#8FDEB4"], [A.fight - 0.1, "#FFC9A3", "#FFBA8C"], [A.good - 0.1, "#9FD8FF", "#88CBF8"], [A.glow - 0.1, "#C9BDFF", "#BAABFC"], [A.avoid - 0.1, "#FFD2BF", "#FFC2AA"], [A.ask - 0.1, "#FFC933", "#FFB61A"]],
  { fit: { 0: [28, 938], 1: [40, 884], 2: [40, 976], 3: [40, 948], 4: [40, 1016], 5: [40, 902], 6: [28, 960], 7: [40, 1032], 8: [40, 958] },
    pops: [0.1, 1, 1.84, A.q, T("Chance"), A.alarm, 6.8, A.wide, T("weit"), A.flow, T("Tomate"), A.fight, T("schlimmer"), A.good, A.study, T("Patzer"), T("netter"), 22.9, A.glow, T("leuchten"), A.avoid, A.fear, 29.8, A.ask + 0.4, A.ask + 0.68, A.ask + 0.96], hits: [[T("Chance"), 0.3, 11], [T("Alarm"), 0.5, 11]], source: [{ from: A.study, to: A.glow - 0.1, text: "Dijk u. a., 2009", y: 1440 }] });
const RED = "#FF5A48";
const scene = (v: number, env: number) => {
  const open = v < A.q, pk = 0.38 + 0.3 * ramp(v, 0, A.q, (q) => q), stroke = Math.sin(v * 7), py = 1270 - pk * 210;
  const cheeks = <>{[-104, 104].map((x) => <ellipse key={x} cx={x} cy={64} rx={42} ry={28} fill="#E2412F" opacity={0.55} />)}</>;
  return <>
    <G v={v} a={-1} b={A.q}><At x={680} y={1120} s={1.1}><clipPath id="lo"><rect x={-260} y={-260 + 480 * (1 - pk)} width={520} height={600} /></clipPath><X.BigFace v={v} hair="#3B2418" mood="oh" look={[-0.9, 0.2]} /><g clipPath="url(#lo)"><X.BigFace v={v} hair="#3B2519" skin={RED} mood="oh" look={[-0.9, 0.2]} /></g></At><At x={880} y={1422} s={0.56}><Y.Bucket /></At></G>
    <G v={v} a={A.q} b={A.alarm} x={690}><At x={690} y={1170} s={1.18}><Y.Switch k={1 - 0.5 * Math.max(0, Math.sin((v - A.q) * 9)) * (v < A.no ? 1 : 0)} /></At>{v > T("Chance") && <At x={690} y={1170}><Cross v={v} at={T("Chance")} r={170} /></At>}</G>
    <G v={v} a={A.alarm} b={A.wide} x={690}><At x={690} y={1380} s={1.3}><Y.Siren v={v} /></At></G>
    <G v={v} a={A.wide} b={A.flow} x={690}><At x={690} y={1180} s={0.88}><Y.Vessel v={v} wide={ramp(v, T("weit") - 0.3, T("weit") + 0.4, io)} speed={0.7} /></At></G>
    <G v={v} a={A.flow} b={A.tom} x={700}><At x={700} y={1180}><X.BigFace v={v} hair="#3B2418" skin={Y.blend(SKIN, RED, ramp(v, A.flow, A.tom))} mood="oh" />{cheeks}</At>{[0, 1, 2, 3].map((i) => { const k = (v * 0.9 + i / 4) % 1; return <Y.Arrow key={i} x={560 + (i % 2) * 280} y={1430 - k * 130} r={-90} s={0.5} o={Math.sin(k * Math.PI)} />; })}</G>
    <G v={v} a={A.tom} b={A.fight} x={690}><Rays x={690} y={1170} k={((v - A.tom) * 0.7) % 1} r={230} n={12} /><At x={690} y={1190} s={1.05}><Y.Tomato v={v} face /></At></G>
    <G v={v} a={A.fight} b={A.good} x={690}><At x={690 + Math.sin(v * 40) * 4} y={1150} s={0.95}><X.BigFace v={v} hair="#3B2418" skin={Y.blend("#FFB09C", "#E2301E", ramp(v, A.fight, T("oft"), (q) => q))} mood="pain" lid={[0.4, 0.4]} /></At><At x={690} y={1395} s={0.9}><rect x={-230} y={-26} width={460} height={52} rx={26} fill="#fff" {...K} /><rect x={-218} y={-15} width={80 + 356 * ramp(v, A.fight, T("oft"), (q) => q)} height={30} rx={15} fill={HOT} /></At></G>
    <G v={v} a={A.good} b={A.study} x={690}><At x={690} y={1180} s={1.1}><path d="M-200 -130 H200 V150 H-200 Z" fill="#fff" {...K} strokeWidth={14} /><path d="M-200 -130 L0 40 L200 -130" {...K} fill="#FFE08A" strokeWidth={13} /><Heart x={0} y={40} s={1.3 + Math.sin(v * 8) * 0.1} /></At></G>
    <G v={v} a={A.study} b={A.glow} x={690} y={1425}><At x={510} y={1418} s={0.94}><Person v={v} c={OUT.jog} mood="oh" hands={[[-96, -150], [92, -130]]} /></At><At x={650} y={1362} rot={84} s={0.56}><X.Mug v={v} steam={false} /></At><path d="M752 1420 Q736 1392 800 1396 Q900 1388 896 1422 Z" fill="#6B3F26" {...K} strokeWidth={9} />{v > T("wenn", 2) - 0.1 && [-50, 50].map((x) => <ellipse key={x} cx={510 + x * 0.94} cy={1418 - 331} rx={19} ry={13} fill="#E2412F" opacity={0.8} />)}<At x={832} y={1160} s={0.56}><X.BigFace v={v} hair="#D98C3A" girl look={[-0.9, 0.2]} mood={v > T("netter") ? "ok" : "oh"} /></At>{v > T("netter") && [0, 1, 2].map((i) => { const k = (v * 0.7 + i / 3) % 1; return <Heart key={i} x={800 + i * 40} y={1000 - k * 130} s={0.5 + k * 0.5} o={1 - k ** 3} />; })}</G>
    <G v={v} a={A.glow} b={A.avoid} x={700}><Rays x={700} y={1180} k={((v - A.glow) * 0.8) % 1} r={230} n={14} c={YEL} /><At x={700} y={1180} s={1 + Math.sin(v * 6) * 0.02}><X.BigFace v={v} hair="#3B2418" skin="#FF8A78" />{cheeks}</At></G>
    <G v={v} a={A.avoid} b={A.doc} x={690} y={1425}><At x={690} y={1418} s={1}><g transform="translate(0 -250) scale(0.62)"><X.BigFace v={v} hair="#3B2418" skin="#FFA08E" mood="sad" look={[-0.8, 0.3]} /></g><path d="M-190 0 V-200 H190 V0 Z" fill="#C98B4E" {...K} strokeWidth={14} /><path d="M-190 -200 L-250 -130 M190 -200 L250 -130" stroke={LINE} strokeWidth={34} strokeLinecap="round" /><path d="M-190 -200 L-250 -130 M190 -200 L250 -130" stroke="#E0A868" strokeWidth={16} strokeLinecap="round" /><path d="M-40 -196 V-120 H40 V-196" fill="#F3E6C8" {...K} strokeWidth={8} /></At></G>
    <G v={v} a={A.doc} b={T("zum")} x={690}><At x={690} y={1180} s={1.2}><path d="M-60 -190 H60 V-60 H190 V60 H60 V190 H-60 V60 H-190 V-60 H-60 Z" fill={GREEN} {...K} strokeWidth={15} /><Heart x={0} y={6} s={1.1} /></At></G>
    <G v={v} a={T("zum")} b={A.ask} x={690} y={1425}><path d="M470 1420 V1000 H910 V1420 Z" fill="#fff" {...K} strokeWidth={15} /><path d="M440 1000 L690 870 L940 1000 Z" fill={HOT} {...K} strokeWidth={15} /><rect x={620} y={1210} width={140} height={210} rx={14} fill="#57B8E8" {...K} strokeWidth={12} /><circle cx={736} cy={1320} r={9} fill={LINE} />{[500, 790].map((x) => <rect key={x} x={x} y={1230} width={90} height={100} rx={12} fill="#9FDCFF" {...K} />)}<At x={690} y={1110} s={pop(v, T("Arztpraxis") - 0.1, 11)}><path d="M-22 -66 H22 V-22 H66 V22 H22 V66 H-22 V22 H-66 V-22 H-22 Z" fill={GREEN} {...K} /></At></G>
    <Close v={v} ask={A.ask} end={END} items={["Gesicht?", "Hals?", "Bauch?"]} />
    {open && <At x={508} y={py + stroke * 26} rot={-8} s={0.9}><Y.Brush /></At>}
    <Hero v={v} env={env} end={END} ask={A.ask}
      spots={[[-9, 240, on(0.9), 0.9], [A.q - 0.1, 245, on(0.84), 0.84], [A.study - 0.1, 205, on(0.72), 0.72], [A.glow - 0.1, 245, on(0.84), 0.84]]}
      hands={(p) => ({ right: [[[416, py + 152 + stroke * 26], open ? 1 : 0], [[p.x + 170, p.y - 130], win(v, A.good, A.study)], [[p.x + 170, p.y - 110], win(v, T("zum"), A.ask - 0.1)]] as [Pt, number][] })}
      pinch={open ? 1 : 0.3} moods={[[-1, 1.8, "sly"], [A.alarm, A.wide, "oops"], [A.tom, A.fight, "sly"], [A.fight, A.good, "oops"], [A.avoid, A.doc, "oops"]]} looks={[[-1, A.q, [0.9, -0.3]], [A.q, A.ask, [0.8, 0]]]} />
  </>;
};
export const Zwicki21: React.FC<{ guides?: boolean }> = ({ guides }) => <ZwickiReel plan={P} guides={guides} scene={lifted(P, scene)} />;
Zwicki21.displayName = String(Math.round(P.seconds * 30));
export const E21 = { P, scene };
