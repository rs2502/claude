import React from "react";
import mouth from "./zwicki-23-mouth.json";
import words from "./zwicki-23-words.json";
import { At, Pt, io, pop, ramp, win } from "./wolli-kit";
import { Clipboard, HOT, NAVY, Person, ZwickiReel } from "./zwicki-kit";
import { Bolt, Close, Cross, G, Glass, Hero, K, Note, Raw, Rays, Say, Tag, Txt, lifted, on, plan, timer } from "./zwicki-parts";
import * as X from "./zwicki-props";
import * as Y from "./zwicki-stuff";

/* Zwickbert 23: Druck auf den Ohren im Flugzeug */
const END = 36.35, T = timer(words as Raw);
const A = { q: T("Wasser"), fly: T("Beim"), drum: T("Vor"), bulge: T("Also"), sail: T("wie"), tube: T("Zum"), open: T("Geht"), plop: T("Plopp"), land: T("Bei"), help: T("Was"), yawn: T("gähnen"), chew: T("oder"), cold: T("Mit"), before: T("Frag"), hurt: T("Tut"), hear: T("oder", 2), doc: T("Dann", 3), ask: T("Und") };
const P = plan(23, words as Raw, mouth, END, `
Warum drückt es / im *Flugzeug auf / den !Ohren?
Wasser / im !Ohr?
Von / !wegen!
Beim *Fliegen / ändert sich der / !Luftdruck.
Vor deinem / !Trommelfell
ist er dann *anders / als !dahinter.
Also *wölbt / es !sich,
wie ein kleines / !Segel.
Zum Glück gibt es / einen !Gang vom *Ohr / in den *Rachen.
Geht er *auf, / gleicht sich / der !Druck aus.
!Plopp!
Bei der !Landung / klemmt er / besonders *gern.
Was / !hilft?
!Schlucken,
!gähnen,
oder / !kauen.
Mit !Schnupfen / ist der Gang / oft *geschwollen.
Frag dann lieber / !vor dem *Flug / nach.
Tut es nach / !zwei *Tagen / noch weh,
oder hörst du / !schlechter?
Dann lass es / !abklären.
Und wo / *zwickt’s / bei !dir?
*Schreib’s / !mir!`, [[-9, "#FFAE7F", "#FFA06B"], [A.q - 0.1, "#BFE3EA", "#ABD7E0"], [A.fly - 0.1, "#9FD8FF", "#88CBF8"], [A.drum - 0.1, "#FFE08A", "#FFD56B"], [A.sail - 0.1, "#A6DDF7", "#91D2F2"], [A.tube - 0.1, "#C9BDFF", "#BAABFC"], [A.land - 0.1, "#FFD1E0", "#FFC1D5"], [A.help - 0.1, "#A6E8C6", "#8FDEB4"], [A.cold - 0.1, "#FFC9A3", "#FFBA8C"], [A.hurt - 0.1, "#FFD2BF", "#FFC2AA"], [A.ask - 0.1, "#FFC933", "#FFB61A"]],
  { fit: { 0: [125, 985], 1: [40, 926], 2: [40, 916], 3: [44, 968], 4: [40, 925], 5: [44, 960], 6: [30, 885], 7: [40, 922], 8: [38, 988], 9: [40, 952] },
    pops: [0.1, 1.04, 1.92, A.q, T("wegen"), A.fly, T("Luftdruck"), A.drum, 9.1, A.bulge, A.sail, A.tube, 14.44, A.open, A.plop, A.land, 21.6, 22.16, A.yawn, A.chew, A.cold, 26.1, A.before, A.hurt, A.hear, 32.8, A.ask + 0.4, A.ask + 0.68, A.ask + 0.96], hits: [[T("wegen"), 0.3, 11], [A.plop, 0.35, 11]], source: [{ from: A.tube, to: A.land - 0.1, text: "Fachwort: Ohrtrompete", y: 1440 }] });
const clouds = (v: number, y: number, n = 4, sp = 260) => [...Array(n)].map((_, i) => <At key={i} x={((i * 420 + v * sp) % (n * 420)) - 200} y={y + (i % 2) * 120} s={0.8 + (i % 3) * 0.25}><X.Cloud /></At>);
const scene = (v: number, env: number) => {
  const open = v < A.q, pr = 0.5 + 0.5 * Math.sin(v * 5), bob = Math.sin(v * 3) * 12;
  return <>
    <G wide v={v} a={-1} b={A.q}>{clouds(v, 1290)}<At x={545} y={1160 + bob} s={0.96} rot={3}><Y.Plane v={v} press={0.45 + 0.55 * pr} look={[0.6, -0.6]} /></At><At x={130} y={1400} s={1.5}><X.Cloud /></At><At x={930} y={1420} s={1.6}><X.Cloud /></At></G>
    <G v={v} a={A.q} b={A.fly} x={700}><At x={700} y={1180}><X.BigFace v={v} hair="#3B2418" mood="oh" /></At>{[0, 1].map((i) => <Y.Drop key={i} x={700 + (i ? 200 : -200)} y={1240 + ((v * 150 + i * 60) % 130)} s={0.85} />)}<At x={700} y={1180}><Cross v={v} at={T("wegen")} r={170} /></At></G>
    <G v={v} a={A.fly} b={A.drum} x={690}><At x={690} y={960 + bob} s={0.5} rot={5}><Y.Plane v={v} ears={false} /></At><At x={690} y={1250} s={1.08}><Y.Gauge k={0.5 + 0.38 * Math.sin((v - A.fly) * 3.4)} t="Druck" /></At></G>
    <G v={v} a={A.drum} b={A.sail} x={690}><At x={706} y={1180} s={0.82}><Y.EarCut v={v} hi="drum" press={ramp(v, T("anders") - 0.2, T("anders") + 0.1)} bulge={ramp(v, T("wölbt") - 0.1, T("sich", 2) + 0.1, io) * (1 + 0.08 * Math.sin(v * 12))} /></At>{v > T("anders") - 0.1 && v < A.bulge && <><Tag x={580} y={930} s={0.82 * pop(v, T("anders") - 0.1)} text="davor" bg={HOT} color="#fff" f={44} /><Tag x={830} y={930} s={0.82 * pop(v, T("dahinter") - 0.1)} text="dahinter" bg="#fff" color={NAVY} f={44} /></>}</G>
    <G wide v={v} a={A.sail} b={A.tube}><At x={690} y={1330 + bob * 0.6} s={1.05}><Y.Boat v={v} puff={0.85 + 0.15 * Math.sin(v * 5)} /></At><Y.Sea v={v} y={1350} /><ellipse cx={240} cy={1446} rx={185} ry={42} fill="#FFE0A3" {...K} strokeWidth={12} /></G>
    <G v={v} a={A.tube} b={A.land} x={690}><At x={706} y={1180} s={0.82}><Y.EarCut v={v} hi="tube" bulge={1 - ramp(v, T("gleicht"), A.plop, io)} tube={ramp(v, A.open, T("auf", 2) + 0.2)} press={1 - ramp(v, T("gleicht"), T("Druck"))} /></At>{v > A.plop - 0.05 && <><Rays x={680} y={1180} k={(v - A.plop + 0.1) / 0.7} r={90} n={12} /><Say x={690} y={930} s={pop(v, A.plop - 0.05, 10)} t="Plopp!" /></>}</G>
    <G wide v={v} a={A.land} b={A.help}><path d="M-160 1385 H1260 V2200 H-160 Z" fill="#59607A" {...K} strokeWidth={13} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${((i * 220 + v * 420) % 1320) - 200} 1446 h110`} stroke="#fff" strokeWidth={19} strokeLinecap="round" />)}<At x={690} y={960 + 200 * ramp(v, A.land, A.help, io)} s={0.56} rot={-9 + 9 * ramp(v, A.land, A.help, io)}><Y.Plane v={v} press={0.6 + 0.4 * pr} look={[0, 0.8]} /></At></G>
    <G v={v} a={A.help} b={A.yawn} x={690} y={1425}><At x={690} y={1170}><X.BigFace v={v} hair="#3B2418" lid={[ramp(v, T("Schlucken") + 0.1, T("Schlucken") + 0.3) * 0.95, ramp(v, T("Schlucken") + 0.1, T("Schlucken") + 0.3) * 0.95]} /></At><At x={850} y={1415} s={0.66}><Glass v={v} level={0.8 - 0.5 * ramp(v, T("Schlucken"), A.yawn)} c={Y.WET} /></At></G>
    <G v={v} a={A.yawn} b={A.chew} x={690}><At x={690} y={1150} s={0.95}><X.BigFace v={v} hair="#D98C3A" open={Math.min(0.95, 1.1 * win(v, A.yawn - 0.05, A.chew - 0.15))} lid={[1, 1]} /></At></G>
    <G v={v} a={A.chew} b={A.cold} x={690}><At x={690} y={1170}><X.BigFace v={v} hair="#5B2E1C" girl mood="ok" /><At x={0} y={112}><Y.Gum k={0.25 + 0.75 * Math.abs(Math.sin((v - A.chew) * 3.4))} /></At></At></G>
    <G v={v} a={A.cold} b={T("ist", 2)} x={700}><At x={700} y={1180}><X.BigFace v={v} hair="#3B2418" mood="sad" lid={[0.4, 0.4]} /><At x={0} y={52} s={0.2}><Y.Nose red={1} /></At><Y.Drop x={16} y={92 + ((v * 60) % 36)} s={0.42} /></At></G>
    <G v={v} a={T("ist", 2)} b={A.before} x={690}><At x={706} y={1180} s={0.82}><Y.EarCut v={v} hi="tube" swollen={ramp(v, T("Gang", 2), T("geschwollen") + 0.2, io)} bulge={0.8} press={1} /></At></G>
    <G v={v} a={A.before} b={A.hurt} x={690} y={1425}><At x={580} y={1418} s={1.12}><Person v={v} c={{ top: "#fff", pants: "#57B8E8", hair: "#2A1B14" }} look={[-0.6, 0.2]} hands={[[-120, -210 + Math.sin(v * 8) * 8], [96, -150]]}><title>Arzt</title></Person><path d="M-34 -288 Q-30 -210 0 -206 Q30 -210 34 -288" stroke={NAVY} strokeWidth={11} fill="none" /><circle cy={-200} r={15} fill="#B9C2D0" {...K} strokeWidth={6} /></At><At x={832} y={980} s={0.27} rot={6}><Y.Plane v={v} ears={false} /></At><At x={840} y={1160} s={pop(v, T("vor") - 0.1)}><Txt s={130} c={HOT}>?</Txt></At></G>
    <G v={v} a={A.hurt} b={A.hear} x={690}><At x={610} y={1200} s={0.86}><X.BigFace v={v} hair="#3B2418" mood="pain" lid={[0.3, 0.3]} /></At>{[0, 1].map((i) => <Bolt key={i} x={770 + i * 16} y={1120 + i * 104} s={1.2 + Math.sin(v * 22 + i) * 0.3} r={50} c={HOT} />)}{[1, 2].map((n, i) => <At key={n} x={760 + i * 120} y={930} s={0.5 * pop(v, T("zwei") + i * 0.16, 11)}><X.Leaf n={n} /></At>)}</G>
    <G v={v} a={A.hear} b={A.doc} x={690}><At x={640} y={1190} s={0.9}><X.BigFace v={v} hair="#3B2418" mood="sad" look={[0.9, 0]} /></At><g opacity={0.35 + 0.2 * Math.sin(v * 8)}><Note x={850} y={1090} s={1.1} /><Note x={890} y={1260} s={0.9} /></g><At x={870} y={1180}><path d="M-64 74 L64 -74" stroke={HOT} strokeWidth={24} strokeLinecap="round" /></At></G>
    <G v={v} a={A.doc} b={A.ask} x={700}><At x={700} y={1160} rot={4} s={1.55}><Clipboard v={v} at={T("abklären")} /></At></G>
    <Close v={v} ask={A.ask} end={END} items={["Ohr?", "Kiefer?", "Nacken?"]} />
    <Hero v={v} env={env} end={END} ask={A.ask} dy={open ? bob : 0}
      spots={[[-9, 620, 964, 0.58], [A.q - 0.1, 245, on(0.84), 0.84], [A.drum - 0.1, 230, on(0.76), 0.76], [A.land - 0.1, 235, on(0.8), 0.8], [A.help - 0.1, 245, on(0.84), 0.84]]}
      hands={(p) => ({ right: [[[p.x + 92, p.y - 46], open ? 1 : 0], [[p.x + 165, p.y - 120], win(v, A.tube + 0.1, A.land - 0.2)]] as [Pt, number][], left: [[[p.x - 92, p.y - 46], open ? 1 : 0]] as [Pt, number][] })}
      moods={[[-1, 2, "oops"], [A.bulge, A.sail, "oops"], [A.plop, A.land, "sly"], [A.cold, A.hurt, "oops"], [A.hurt, A.ask, "oops"]]} looks={[[-1, A.q, [-0.6, 0.5]], [A.q, A.ask, [0.8, 0]]]} />
  </>;
};
export const Zwicki23: React.FC<{ guides?: boolean }> = ({ guides }) => <ZwickiReel plan={P} guides={guides} scene={lifted(P, scene)} />;
Zwicki23.displayName = String(Math.round(P.seconds * 30));
export const E23 = { P, scene };
