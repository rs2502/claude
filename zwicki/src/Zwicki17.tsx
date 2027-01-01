import React from "react";
import mouth from "./zwicki-17-mouth.json";
import words from "./zwicki-17-words.json";
import { At, LINE, Pt, io, pop, ramp, rnd, win } from "./wolli-kit";
import { Clipboard, HOT, NAVY, ZwickiReel } from "./zwicki-kit";
import { Bolt, Close, Cross, G, Hero, K, Raw, Txt, lifted, on, plan, show, timer } from "./zwicki-parts";
import * as X from "./zwicki-props";
import * as Y from "./zwicki-stuff";

/* Zwickbert 17: laufende Nase bei Kaelte */
const END = 37.3, T = timer(words as Raw);
const A = { q: T("Erkältet"), ac: T("Deine", 2), warm: T("Sie"), nerv: T("Kalte"), gland: T("Dann"), breath: T("Dazu"), tip: T("Er"), drip: T("Und", 3), help: T("Was"), scarf: T("Zieh"), inside: T("Im"), one: T("Tropft"), doc: T("Dann", 2), fall: T("Nach"), ask: T("Und", 5) };
const P = plan(17, words as Raw, mouth, END, `
Warum läuft deine / !Nase, sobald es / *kalt ist?
!Erkältet?
Von / !wegen!
Deine Nase ist / eine *kleine / !Klimaanlage.
Sie !wärmt die Luft
und macht sie / !feucht.
*Kalte, trockene Luft / reizt ihre / !Nerven.
Dann geben die / *Drüsen !Vollgas
und machen / *mehr !Wasser.
Dazu kommt / dein !Atem.
Er wird an der / *kalten Nasenspitze / zu !Tröpfchen.
Und schon / !tropft’s!
Was / !hilft?
Zieh den !Schal / über *Mund / und *Nase.
Im *Warmen hört es / meistens schnell / wieder !auf.
Tropft es nur aus / !einer *Seite, / klar wie Wasser?
Dann lass es / !abklären.
Nach einem *Sturz / auf den *Kopf / !sofort!
Und wo / *zwickt’s / bei !dir?
*Schreib’s / !mir!`, [[-9, "#AEBFD6", "#9DB1CC"], [A.q - 0.1, "#FFE08A", "#FFD56B"], [A.ac - 0.1, "#FFD1E0", "#FFC1D5"], [A.nerv - 0.1, "#BFE3EA", "#ABD7E0"], [A.gland - 0.1, "#FFC9A3", "#FFBA8C"], [A.breath - 0.1, "#C9BDFF", "#BAABFC"], [A.help - 0.1, "#A6E8C6", "#8FDEB4"], [A.one - 0.1, "#FFD2BF", "#FFC2AA"], [A.ask - 0.1, "#FFC933", "#FFB61A"]],
  { fit: { 1: [40, 944], 2: [34, 962], 3: [40, 932], 4: [38, 938], 5: [38, 930], 6: [38, 972], 7: [38, 928] },
    pops: [0.1, 1.1, 2.1, T("wegen"), A.ac, A.warm, A.nerv, 12.1, A.gland, 14, 15.3, A.breath, A.tip, 20.9, 22.1, A.scarf, A.inside, A.one, 31.2, A.fall, A.ask + 0.4, A.ask + 0.68, A.ask + 0.96], hits: [[T("wegen"), 0.3, 11], [33.5, 0.3, 9]], source: [{ from: A.nerv, to: A.gland - 0.1, text: "Silvers, 1991 („Skifahrer-Nase“)", y: 1440 }] });
const scene = (v: number, env: number) => {
  const open = v < A.q, fall = (i: number, t = 1.1) => ((v + 0.3) * t + i * 0.5) % 1;
  return <>
    <G wide v={v} a={-1} b={A.q}><Y.Snow v={v} /><path d="M-20 1410 Q270 1376 540 1410 T1100 1404 V1950 H-20 Z" fill="#fff" {...K} strokeWidth={12} /><At x={610} y={935} s={0.86}><Y.Nose red={1} /></At>{[0, 1].map((i) => { const k = fall(i); return <Y.Drop key={i} x={610 + (i ? 57 : -57)} y={1012 + k * k * 90} s={Math.min(1, k * 3) * 0.72} o={k > 0.93 ? 0 : 1} />; })}<At x={706} y={1330} s={0.72} rot={-12}><Y.Umbrella /></At></G>
    <G v={v} a={A.q} b={A.ac} x={700}><At x={700} y={1180}><X.BigFace v={v} hair="#3B2418" mood="sad" lid={[0.35, 0.35]} /><At x={0} y={52} s={0.19}><Y.Nose red={1} /></At><g transform="translate(70 108) rotate(24)"><path d="M0 0 H170" stroke={LINE} strokeWidth={34} strokeLinecap="round" /><path d="M0 0 H170" stroke="#fff" strokeWidth={18} strokeLinecap="round" /><path d="M130 0 H170" stroke={HOT} strokeWidth={18} strokeLinecap="round" /></g></At><At x={700} y={1180}><Cross v={v} at={T("wegen")} r={170} /></At></G>
    <G v={v} a={A.ac} b={A.warm} x={690}><At x={690} y={1230} s={0.92}><Y.Nose /></At><At x={690} y={930} s={0.94}><Y.Aircon v={v} /></At></G>
    <G v={v} a={A.warm} b={A.nerv} x={700}><At x={752} y={1170} s={0.86}><X.HeadCut v={v} /><path d="M-228 22 C-190 -40 -60 -50 36 34 Q-60 -2 -160 36 Z" fill="#E58C7C" {...K} strokeWidth={9} /></At>{[0, 1].map((i) => { const k = (v * 0.8 + i / 2) % 1; return <Y.Arrow key={i} x={400 + k * 120} y={1110 + k * 56} s={0.6} c={Y.blend(Y.WET, HOT, k * 1.3)} o={Math.sin(k * Math.PI)} />; })}{v > T("und") - 0.1 && [0, 1, 2, 3].map((i) => <Y.Drop key={i} x={604 + i * 46} y={1168 + Math.abs(i - 1.5) * 5 + Math.sin(v * 6 + i) * 4} s={0.46 * pop(v, T("und") + i * 0.1, 10)} />)}</G>
    <G v={v} a={A.nerv} b={A.gland} x={690}><At x={712} y={1190} s={1.0 + 0.02 * Math.sin(v * 24)}><Y.Nose red={ramp(v, A.nerv, T("Nerven"))} /></At>{[0, 1, 2, 3].map((i) => { const k = (v * 1.1 + i / 4) % 1; return <Y.Flake key={i} x={470 + k * 130 + (i & 1) * 20} y={960 + i * 76 + k * 40} s={0.75} r={v * 80} o={Math.sin(k * Math.PI)} />; })}{v > T("Nerven") - 0.15 && [[590, 1140], [700, 1060], [815, 1150]].map(([x, y], i) => <Bolt key={x} x={x} y={y} s={(1.4 + Math.sin(v * 24 + i * 2) * 0.35)} r={i * 20 - 20} />)}</G>
    <G v={v} a={A.gland} b={A.breath} x={690}>{[0, 1].map((i) => <At key={i} x={500 + i * 220} y={1110 + i * 40} s={0.95}><Y.Tap v={v + i} on={ramp(v, T("Vollgas") - 0.1 + i * 0.15, T("Vollgas") + 0.4 + i * 0.15)} /></At>)}{v > T("und", 2) && <path d={`M420 1420 V${1400 - 90 * ramp(v, T("und", 2), A.breath)} Q560 ${1380 - 90 * ramp(v, T("und", 2), A.breath) + Math.sin(v * 7) * 10} 700 ${1400 - 90 * ramp(v, T("und", 2), A.breath)} T900 ${1400 - 90 * ramp(v, T("und", 2), A.breath)} V1420 Z`} fill={Y.WET} {...K} strokeWidth={12} />}</G>
    <G v={v} a={A.breath} b={A.tip} x={700}><At x={690} y={1160}><X.BigFace v={v} hair="#3B2418" open={0.34} look={[0, 0.6]} /><Y.Woolly /></At>{[0, 1, 2].map((i) => { const k = (v * 0.8 + i / 3) % 1; return <At key={i} x={690 - 170 * k} y={1310 + 50 * k} s={0.25 + k * 0.75}><g opacity={1 - k ** 3}><X.Cloud /></g></At>; })}</G>
    <G v={v} a={A.tip} b={A.help} x={690}><At x={712} y={1100} s={1.0}><Y.Nose red={0.8} /></At>{v < A.drip ? [...Array(7)].map((_, i) => <Y.Drop key={i} x={560 + rnd(i) * 260} y={1110 + rnd(i, 2) * 100} s={0.5 * pop(v, T("kalten") + i * 0.14, 10)} />) : [0, 1, 2, 3].map((i) => { const k = (v * 1.3 + i / 4) % 1; return <Y.Drop key={i} x={712 + (i % 2 ? 66 : -66)} y={1200 + k * k * 210} s={0.9 * Math.min(1, k * 4)} o={1 - k ** 5} />; })}</G>
    <G v={v} a={A.help} b={A.inside} x={690}><Y.Snow v={v} n={9} /><At x={690} y={1110} s={0.96}><X.BigFace v={v} hair="#3B2418" look={[-0.6, 0]} /><Y.Woolly /><Y.Scarf up={ramp(v, A.scarf, T("über") + 0.1, io)} /></At></G>
    <G v={v} a={A.inside} b={A.one} x={690} y={1425}><path d="M470 1420 V1060 L690 880 L910 1060 V1420 Z" fill="#FFF3DC" {...K} strokeWidth={15} /><path d="M436 1084 L690 872 L944 1084" {...K} stroke={LINE} strokeWidth={54} fill="none" /><path d="M436 1084 L690 872 L944 1084" {...K} stroke={HOT} strokeWidth={28} fill="none" /><At x={640} y={1235} s={0.62}><X.BigFace v={v} hair="#3B2418" lid={[1, 1]} /></At><At x={826} y={1400} s={0.66}><X.Mug v={v} /></At></G>
    <G v={v} a={A.one} b={A.doc} x={690}><At x={712} y={1110} s={1.0}><Y.Nose /></At>{[0, 1].map((i) => { const k = (v * 1.1 + i / 2) % 1; return <Y.Drop key={i} x={778} y={1212 + k * k * 200} s={Math.min(1, k * 4)} c="#D6F3FF" o={1 - k ** 5} />; })}<path d="M646 1386 V1262 M616 1292 L646 1258 L676 1292" stroke={NAVY} strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" /><At x={646} y={1408}><Txt s={42}>trocken</Txt></At></G>
    <G v={v} a={A.doc} b={A.fall} x={700}><At x={700} y={1160} rot={4} s={1.55}><Clipboard v={v} at={T("abklären")} /></At></G>
    <G v={v} a={A.fall} b={A.ask} x={700}><At x={700} y={1190}><X.BigFace v={v} hair="#3B2418" mood="pain" lid={[0.3, 0.3]} /><Y.Bandage /><Y.Drop x={22} y={66 + ((v * 90) % 44)} s={0.5} c="#D6F3FF" /></At>{[0, 1, 2].map((i) => <path key={i} transform={`translate(${700 + Math.cos(v * 3 + i * 2.1) * 170} ${930 + Math.sin(v * 3 + i * 2.1) * 34}) scale(0.9)`} d="M0 -34 l9 22 l24 2 l-18 16 l6 24 l-21 -13 l-21 13 l6 -24 l-18 -16 l24 -2 Z" fill="#FFD21F" {...K} strokeWidth={7} />)}</G>
    <Close v={v} ask={A.ask} end={END} items={["Nase?", "Ohr?", "Hals?"]} />
    <Hero v={v} env={env} end={END} ask={A.ask}
      spots={[[-9, 530, on(0.74, 1415), 0.74], [A.q - 0.1, 245, on(0.84), 0.84], [A.warm - 0.1, 215, on(0.74), 0.74], [A.nerv - 0.1, 235, on(0.8), 0.8]]}
      hands={(p) => ({ right: [[[704, 1290], show(v, -1, A.q - 0.1) ? 1 : 0], [[p.x + 170, p.y - 120], win(v, A.ac + 0.1, A.warm - 0.1)], [[p.x + 170, p.y - 130], win(v, A.scarf, A.inside - 0.15)]] as [Pt, number][] })}
      pinch={open ? 1 : 0.3} moods={[[-1, 1.9, "oops"], [A.nerv, A.gland, "oops"], [A.drip, A.help, "sly"], [A.one, A.ask, "oops"]]} looks={[[-1, A.q, [0.3, -0.8]], [A.q, A.ask, [0.8, -0.1]]]} />
  </>;
};
export const Zwicki17: React.FC<{ guides?: boolean }> = ({ guides }) => <ZwickiReel plan={P} guides={guides} scene={lifted(P, scene)} />;
Zwicki17.displayName = String(Math.round(P.seconds * 30));
export const E17 = { P, scene };
