import React from "react";
import mouth from "./zwicki-20-mouth.json";
import words from "./zwicki-20-words.json";
import { At, LINE, Pt, SKIN, io, pop, ramp, win } from "./wolli-kit";
import { Clipboard, HOT, NAVY, ZwickiReel } from "./zwicki-kit";
import { Burger, Close, Cross, G, Hero, K, Raw, Rays, Tag, Txt, YEL, lifted, on, plan, timer } from "./zwicki-parts";
import * as X from "./zwicki-props";
import * as Y from "./zwicki-stuff";

/* Zwickbert 20: Uebelkeit beim Lesen im Auto */
const END = 34.65, T = timer(words as Raw);
const A = { q: T("Zu"), eyes: T("Deine"), still: T("Alles"), ear: T("Tief"), curve: T("Und", 2), clash: T("Das"), brain: T("Dein", 2), sick: T("und", 3), drive: T("Wer"), help: T("Was", 2), off: T("Buch", 2), look: T("Schau"), air: T("Und", 5), warn: T("Ist", 2), doc: T("Dann"), ask: T("Und", 6) };
const P = plan(20, words as Raw, mouth, END, `
Warum wird dir / beim *Lesen im Auto / !schlecht?
Zu viel / !gegessen?
Von / !wegen!
Deine *Augen / schauen ins !Buch / und melden:
Alles / steht !still!
Tief im *Ohr sitzt / aber dein / !Bewegungsmelder.
Und der / *meldet:
Wir fahren / !Kurven!
Das passt / !nicht *zusammen.
Dein *Gehirn / ist !verwirrt,
und dir / wird !übel.
Wer selbst !fährt, / *weiß, was kommt.
Dem wird *selten / !schlecht.
Was / !hilft?
*Buch und / *Handy !weg.
Schau !weit / nach *vorn.
Und lass / *frische !Luft rein.
Ist dir auch / !ohne *Fahrt / oft schwindelig
oder / !übel?
Dann lass es / !abklären.
Und wo / *zwickt’s / bei !dir?
*Schreib’s / !mir!`, [[-9, "#5CC4BB", "#4BB7AE"], [A.q - 0.1, "#FFE08A", "#FFD56B"], [A.eyes - 0.1, "#BFE3EA", "#ABD7E0"], [A.ear - 0.1, "#C9BDFF", "#BAABFC"], [A.clash - 0.1, "#FFC9A3", "#FFBA8C"], [A.sick - 0.1, "#CFE08A", "#C2D575"], [A.drive - 0.1, "#9FD8FF", "#88CBF8"], [A.help - 0.1, "#A6E8C6", "#8FDEB4"], [A.warn - 0.1, "#FFD2BF", "#FFC2AA"], [A.ask - 0.1, "#FFC933", "#FFB61A"]],
  { fit: { 0: [115, 970], 1: [40, 896], 2: [38, 882], 3: [44, 1052], 4: [40, 952], 5: [40, 912], 6: [38, 906], 7: [34, 974], 8: [40, 928] },
    pops: [0.1, 1.12, 1.92, A.q, T("wegen"), A.eyes, A.still, A.ear, T("Bewegungsmelder"), T("Kurven"), A.clash, 14.9, A.brain, A.sick, A.drive, 20.9, 22.4, A.off, 24, A.look, A.air, A.warn, 31.1, A.ask + 0.4, A.ask + 0.68, A.ask + 0.96], hits: [[T("wegen"), 0.3, 11], [T("nicht"), 0.3, 9]], source: [{ from: A.clash, to: A.sick - 0.1, text: "Fachwort: Kinetose (Reisekrankheit)", y: 1440 }] });
const scene = (v: number, env: number) => {
  const open = v < A.q, jo = Math.abs(Math.sin(v * 9)) * 9, green = Y.blend(SKIN, "#A9CF6B", ramp(v, A.sick, T("übel")));
  return <>
    <G wide v={v} a={-1} b={A.q}><Y.Road v={v} y={1352} hills="#8FD694" /><At x={520} y={1392 - jo} s={1}><Y.Car v={v} part="back" /><path d="M-270 -222 V-330 Q-270 -360 -240 -360 H-214 Q-190 -360 -190 -330 V-222 Z" fill="#8E2A20" {...K} strokeWidth={10} /></At></G>
    <G v={v} a={A.q} b={A.eyes} x={700}><At x={700} y={1190} s={1.5}><Burger /></At><At x={700} y={1180}><Cross v={v} at={T("wegen")} r={170} /></At></G>
    <G v={v} a={A.eyes} b={A.ear} x={690}><At x={690} y={1130} s={0.92}><X.BigFace v={v} hair="#3B2418" look={[Math.sin(v * 5) * 0.5, 1]} /></At><At x={690} y={1340} s={1.1}><Y.Book /></At>{v > A.still - 0.1 && <At x={690} y={850} s={pop(v, A.still - 0.05, 11)}><Tag x={0} y={0} s={1} text="steht still" bg="#fff" color={HOT} /></At>}</G>
    <G v={v} a={A.ear} b={T("Wir")} x={690}><At x={700} y={1180} s={0.84}><Y.EarCut v={v} hi={v > T("Bewegungsmelder") - 0.1 ? "canals" : undefined} spin={v > T("Bewegungsmelder") - 0.1 ? v : 0} /></At>{v > T("Bewegungsmelder") - 0.1 && <Rays x={876} y={1084} k={((v - T("Bewegungsmelder")) * 0.9 + 0.1) % 1} r={80} />}</G>
    <G v={v} a={T("Wir")} b={A.clash} x={690}><At x={690} y={1170} s={1.1} rot={Math.sin(v * 5) * 4}><Y.View v={v} bend={Math.sin(v * 5)} /></At></G>
    <G v={v} a={A.clash} b={A.brain} x={690}>{[0, 1].map((i) => { const k = ramp(v, T("nicht"), T("nicht") + 0.2), x = (i ? 810 : 570) + (i ? 1 : -1) * (26 * k - 20) + Math.sin(v * 40) * 4 * win(v, T("nicht"), T("zusammen")); return <At key={i} x={x} y={1170} rot={(i ? 1 : -1) * 5 * k}><path d={i ? "M-104 -130 H110 V130 H-104 V50 L-54 10 L-104 -30 Z" : "M-110 -130 H104 V-46 L44 -16 L104 36 V130 H-110 Z"} fill={i ? "#9FB7FF" : "#FFE08A"} {...K} strokeWidth={13} />{i ? <At x={14} y={0} s={0.5}><path d="M-60 -100 C-140 60 140 -60 60 110" stroke={LINE} strokeWidth={28} fill="none" strokeLinecap="round" /><path d="M16 74 L60 118 L104 70" stroke={LINE} strokeWidth={28} fill="none" strokeLinecap="round" strokeLinejoin="round" /></At> : <At x={-22} y={0} s={0.42}><Y.Book /></At>}</At>; })}</G>
    <G v={v} a={A.brain} b={A.sick} x={690}><At x={690} y={1180} s={1.8} rot={Math.sin(v * 7) * 6}><Y.Brain2 face="dizzy" v={v} /></At>{[["?", 500, 960, -14], ["?", 890, 960, 14]].map(([t, x, y, r], i) => <At key={i} x={+x} y={+y + Math.sin(v * 6 + i) * 9} rot={+r}><Txt s={130} c={HOT}>{t}</Txt></At>)}</G>
    <G v={v} a={A.sick} b={A.drive} x={700}><At x={700 + Math.sin(v * 5) * 8} y={1180} rot={Math.sin(v * 5) * 4}><X.BigFace v={v} hair="#3B2418" skin={green} mood="pain" lid={[0.45, 0.45]} /></At></G>
    <G v={v} a={A.drive} b={A.help} x={690}><At x={690} y={1000} s={0.9}><Y.View v={v} bend={Math.sin(v * 2.4)} /></At><At x={690} y={1300} s={0.84}><Y.Wheel r={Math.sin(v * 2.4) * 34} /></At></G>
    <G v={v} a={A.help} b={A.look} x={690}><At x={580} y={1170} s={0.78}><Y.Book inside /></At><At x={840} y={1170} s={0.72}><rect x={-100} y={-185} width={200} height={370} rx={36} fill={NAVY} {...K} strokeWidth={13} /><rect x={-80} y={-150} width={160} height={300} rx={18} fill="#9FDCFF" />{[0, 1, 2].map((i) => <rect key={i} x={-58} y={-120 + i * 84} width={116} height={58} rx={12} fill="#fff" />)}</At><At x={580} y={1170}><Cross v={v} at={A.off + 0.1} r={120} /></At><At x={840} y={1170}><Cross v={v} at={T("Handy")} r={110} /></At></G>
    <G v={v} a={A.look} b={A.air} x={690}><At x={690} y={1160} s={1.14}><Y.View v={v} /></At><At x={690} y={1175} s={pop(v, T("weit"), 10)}><circle r={40} fill="none" stroke={HOT} strokeWidth={13} /><path d="M0 -62 V-30 M0 62 V30 M-62 0 H-30 M62 0 H30" stroke={HOT} strokeWidth={13} strokeLinecap="round" /></At></G>
    <G v={v} a={A.air} b={A.warn} x={690}><At x={690} y={1170}><rect x={-210} y={-220} width={420} height={440} rx={50} fill="#CFF1FF" {...K} strokeWidth={18} /><At x={66} y={-110} s={0.8}><X.Cloud /></At><path d={`M-200 ${20 + 110 * ramp(v, A.air, T("Luft"), io)} H200 V170 Q200 210 160 210 H-160 Q-200 210 -200 170 Z`} fill="#8EC9E8" {...K} strokeWidth={10} /></At>{[0, 1, 2].map((i) => <path key={i} d={`M${820 - ((v * 260 + i * 120) % 360)} ${1050 + i * 62} q-34 -28 -68 0 q-34 28 -68 0`} stroke={Y.WET} strokeWidth={17} fill="none" strokeLinecap="round" />)}</G>
    <G v={v} a={A.warn} b={A.doc} x={700}><At x={700} y={1190} rot={Math.sin(v * 4) * 6}><X.BigFace v={v} hair="#3B2418" skin={v > T("oder") ? "#D3DDA0" : SKIN} mood="pain" lid={[0.3, 0.3]} /></At>{[0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${700 + Math.cos(v * 3.4 + i * 1.57) * 190} ${940 + Math.sin(v * 3.4 + i * 1.57) * 40})`} d="M0 -34 l9 22 l24 2 l-18 16 l6 24 l-21 -13 l-21 13 l6 -24 l-18 -16 l24 -2 Z" fill={YEL} {...K} strokeWidth={7} />)}</G>
    <G v={v} a={A.doc} b={A.ask} x={700}><At x={700} y={1160} rot={4} s={1.55}><Clipboard v={v} at={T("abklären")} /></At></G>
    <Close v={v} ask={A.ask} end={END} items={["Kopf?", "Magen?", "Ohr?"]} />
    <Hero v={v} env={env} end={END} ask={A.ask} dy={open ? -jo : 0}
      spots={[[-9, 372, 1086, 0.58], [A.q - 0.1, 245, on(0.84), 0.84], [A.ear - 0.1, 235, on(0.78), 0.78], [A.clash - 0.1, 245, on(0.84), 0.84], [A.help - 0.1, 220, on(0.76), 0.76], [A.look - 0.1, 245, on(0.84), 0.84]]}
      hands={(p) => ({ right: [[[556, 1112 - jo], open ? 1 : 0], [[p.x + 170, p.y - 120], win(v, A.ear + 0.1, T("Wir"))], [[p.x + 150, p.y - 140], win(v, A.look, A.air - 0.1)]] as [Pt, number][], left: [[[424, 1126 - jo], open ? 1 : 0]] as [Pt, number][] })}
      pinch={open ? 1 : 0.3} moods={[[-1, 2.1, "oops"], [A.clash, A.drive, "oops"], [A.drive, A.help, "sly"], [A.warn, A.ask, "oops"]]} looks={[[-1, A.q, [0.7, 0.5]], [A.q, A.ask, [0.8, 0]]]} />
    {open && <><g transform={`translate(0 ${1300 * ramp(v, A.q - 0.2, A.q, (q) => q * q)})`}><At x={490} y={1122 - jo} s={0.5}><Y.Book /></At><At x={520} y={1392 - jo}><Y.Car v={v} part="front" /></At></g></>}
  </>;
};
export const Zwicki20: React.FC<{ guides?: boolean }> = ({ guides }) => <ZwickiReel plan={P} guides={guides} scene={lifted(P, scene)} />;
Zwicki20.displayName = String(Math.round(P.seconds * 30));
export const E20 = { P, scene };
