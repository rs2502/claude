import React from "react";
import mouth from "./zwicki-18-mouth.json";
import words from "./zwicki-18-words.json";
import { At, LINE, Pt, pop, ramp, win } from "./wolli-kit";
import { Clipboard, HOT, NAVY, Person, ZwickiReel } from "./zwicki-kit";
import { Bolt, Burger, Clock, Close, Cross, G, Glass, Hero, K, Note, OUT, Puffs, Raw, Tag, Txt, lifted, on, plan, show, timer } from "./zwicki-parts";
import * as Y from "./zwicki-stuff";

/* Zwickbert 18: Magenknurren */
const END = 33.8, T = timer(words as Raw);
const A = { q: T("Nur"), no: T("Nicht"), clean: T("Ist"), wave: T("Etwa"), push: T("Sie"), pipe: T("Wie"), loud: T("Ist", 2), after: T("Knurren"), gut: T("Dann"), help: T("Was", 2), eat: T("Iss"), drink: T("Oder"), warn: T("Starke"), fever: T("Fieber"), blood: T("oder", 2), doc: T("Dann", 2), ask: T("Und", 3) };
const P = plan(18, words as Raw, mouth, END, `
Warum / !knurrt dein / *Magen?
Nur vor / !Hunger?
Nicht / !ganz!
Ist dein *Magen / !leer, räumt / er *auf.
Etwa alle / !zwei *Stunden
läuft eine !Welle / durch *Magen / und *Darm.
Sie *schiebt !Reste,
!Luft
und !Saft weiter.
Wie bei einem / !Dudelsack!
Ist *nichts drin, was / den Ton !dämpft,
wird es / richtig !laut.
Knurren kann es / aber auch / *nach dem !Essen.
Dann arbeitet / dein !Darm.
Was / !hilft?
Iss eine / !Kleinigkeit.
Oder trink ein paar / *Schlucke !Wasser.
Starke / !Schmerzen,
!Fieber,
oder !Blut / im *Stuhl?
Dann lass es / !abklären.
Und wo / *zwickt’s / bei !dir?
*Schreib’s / !mir!`, [[-9, "#DFA36B", "#D69659"], [A.q - 0.1, "#FFE08A", "#FFD56B"], [A.clean - 0.1, "#BFE3EA", "#ABD7E0"], [A.wave - 0.1, "#FFD1E0", "#FFC1D5"], [A.pipe - 0.1, "#A9C98A", "#9ABD79"], [A.loud - 0.1, "#C9BDFF", "#BAABFC"], [A.after - 0.1, "#FFC9A3", "#FFBA8C"], [A.help - 0.1, "#A6E8C6", "#8FDEB4"], [A.warn - 0.1, "#FFD2BF", "#FFC2AA"], [A.ask - 0.1, "#FFC933", "#FFB61A"]],
  { fit: { 0: [72, 960], 1: [40, 900], 2: [48, 942], 3: [28, 932], 4: [28, 928], 5: [28, 986], 6: [28, 966], 7: [36, 956], 8: [36, 928] },
    pops: [0.1, 0.56, 1.1, A.q, T("ganz"), A.clean, 6.1, A.wave, T("läuft"), T("Reste"), T("Luft"), T("Saft"), T("Dudelsack"), A.loud, T("laut"), A.after, A.gut, 22.8, A.eat, A.drink, A.warn, A.fever, A.blood, 30.4, A.ask + 0.4, A.ask + 0.68, A.ask + 0.96], hits: [[0.56, 0.3, 9], [T("ganz"), 0.3, 11], [T("laut"), 0.45, 13]], source: [{ from: A.wave, to: A.pipe - 0.1, text: "Fachwort: Migrierender Motorkomplex", y: 1440 }] });
const scene = (v: number, env: number) => {
  const open = v < A.q, hop = Math.max(0, Math.sin(v * 7));
  return <>
    <G v={v} a={-1} b={A.q}><At x={655} y={1160} s={1.16}><Y.Stomach v={v} mood="oh" shake={1} look={[-0.7, 0.3]} /></At><Y.Waves v={v} x={872} y={1010} s={0.7} r={-20} n={2} />{[["GRRR", 372, 915, -12], ["GRRR", 800, 860, 8]].map(([t, x, y, r], i) => <At key={i} x={+x} y={+y + Math.sin(v * 20 + i) * 5} rot={+r} s={0.9}><Txt s={74} c={NAVY}>{t}</Txt></At>)}</G>
    <G v={v} a={A.q} b={A.clean} x={700}><At x={700} y={1180} s={1.5}><Burger /></At><At x={700} y={1180}><Cross v={v} at={T("ganz")} r={170} /></At></G>
    <G v={v} a={A.clean} b={A.wave} x={690}><At x={700} y={1170} s={1.14}><Y.Stomach v={v} look={[-0.6, 0.6]} /></At><g transform={`translate(${470 + Math.sin(v * 9) * 34} 1400) rotate(${16 + Math.sin(v * 9) * 9})`}><path d="M0 -60 V-330" stroke={LINE} strokeWidth={34} strokeLinecap="round" /><path d="M0 -60 V-330" stroke="#C98B4E" strokeWidth={17} strokeLinecap="round" /><path d="M-34 -84 H34 L62 10 H-62 Z" fill="#FFD21F" {...K} strokeWidth={11} /><path d="M-26 -50 L-36 6 M0 -50 V6 M26 -50 L36 6" stroke={LINE} strokeWidth={7} /></g><Puffs v={v} x={530} y={1400} dx={150} /></G>
    <G v={v} a={A.wave} b={T("läuft")} x={690}><At x={690} y={1160} s={1.9}><Clock k={ramp(v, A.wave, T("läuft"), (q) => q) * 0.999} /></At><At x={690} y={1385} s={1}><Txt s={54}>ca. 2 Std.</Txt></At></G>
    <G v={v} a={T("läuft")} b={A.push} x={690}><At x={690} y={1020} s={0.72}><Y.Stomach v={v} shake={0.3} /></At><At x={690} y={1285} s={0.72}><Y.Gut v={v} k={ramp(v, T("durch"), A.push + 0.2, (q) => q)} /></At></G>
    <G v={v} a={A.push} b={A.pipe} x={690}>{(() => { const c = "#FFB3A7", x = 470 + ((v - A.push) / (A.pipe - A.push)) * 150; return <><clipPath id="tub"><rect x={430} y={900} width={500} height={600} rx={30} /></clipPath><g clipPath="url(#tub)"><rect x={400} y={1020} width={540} height={330} fill={c} />{([[LINE, 64], ["#E8707A", 40]] as [string, number][]).map(([q, w]) => <path key={w} d={`M400 1020 H${x - 150} Q${x - 40} 1020 ${x - 30} 1150 Q${x - 20} 1020 ${x + 90} 1020 H940 M400 1350 H${x - 150} Q${x - 40} 1350 ${x - 30} 1210 Q${x - 20} 1350 ${x + 90} 1350 H960`} stroke={q} strokeWidth={w} fill="none" strokeLinejoin="round" />)}</g>
      <At x={x + 110} y={1260} s={0.8 * pop(v, T("Reste") - 0.1)}><path d="M-60 20 Q-70 -40 -10 -44 Q50 -60 62 -4 Q70 44 8 44 Q-50 52 -60 20 Z" fill="#B5743A" {...K} /></At>{[0, 1, 2].map((i) => <circle key={i} cx={x + 150 + i * 62} cy={1110 + (i % 2) * 46 + Math.sin(v * 6 + i) * 7} r={(24 + i * 5) * pop(v, T("Luft") - 0.1 + i * 0.07)} fill="#fff" {...K} strokeWidth={8} />)}{[0, 1].map((i) => <Y.Drop key={i} x={x + 215 + i * 62} y={1262 + i * 20} s={1.05 * pop(v, T("Saft") - 0.1 + i * 0.1)} c="#B7F06A" />)}</>; })()}</G>
    <G v={v} a={A.pipe} b={A.loud} x={690}><At x={700} y={1200} s={0.92}><Y.Bagpipe v={v} blow={1} /></At>{[0, 1, 2].map((i) => { const k = (v * 0.8 + i / 3) % 1; return <Note key={i} x={600 + i * 130 + Math.sin(k * 6) * 16} y={930 - k * 90} s={0.9} />; })}</G>
    <G v={v} a={A.loud} b={A.after} x={690}><At x={690} y={1180} s={1.14}><Y.Stomach v={v} mood={v > T("wird") ? "oh" : "ok"} shake={ramp(v, T("wird"), T("laut"))} look={[-0.5, 0]} /></At>{v > T("wird") ? <><Y.Waves v={v} x={870} y={1080} s={0.9} r={-20} n={2} /><Y.Waves v={v} x={500} y={1080} s={0.9} r={200} n={2} /></> : <At x={806} y={960} s={pop(v, A.loud + 0.1)}><Tag x={0} y={0} s={1} text="leer" bg="#fff" color={NAVY} /></At>}</G>
    <G v={v} a={A.after} b={A.gut} x={690}><At x={690} y={1210} s={1.1}><Y.Stomach v={v} fill={0.72} look={[-0.5, 0]} /></At><At x={690 - 88} y={900 + hop * 8} s={0.62 * pop(v, T("Essen") - 0.35)}><Burger /></At></G>
    <G v={v} a={A.gut} b={A.help} x={690}><At x={700} y={1180} s={0.98}><Y.Gut v={v} k={(v * 0.6) % 1} face /></At></G>
    <G v={v} a={A.help} b={A.drink} x={690}><At x={690} y={1190} s={1.5 * (1 + hop * 0.03)} rot={-8}><Y.Banana /></At></G>
    <G v={v} a={A.drink} b={A.warn} x={690} y={1425}><At x={690} y={1415} s={1.35}><Glass v={v} level={0.85 - 0.5 * ramp(v, T("Schlucke"), A.warn, (q) => q)} c={Y.WET} /></At></G>
    <G v={v} a={A.warn} b={A.fever} x={690} y={1425}><At x={690} y={1418} s={1.16}><Person v={v} c={OUT.jog} mood="pain" lean={12} hands={[[-34, -208], [44, -200]]} /></At>{[0, 1].map((i) => <Bolt key={i} x={560 + i * 270} y={1180 + Math.sin(v * 20 + i) * 8} s={1.4} r={i ? 30 : -30} c={HOT} />)}</G>
    <G v={v} a={A.fever} b={A.blood} x={690}><At x={690} y={1150} s={1.25} rot={18}><path d="M-34 -200 Q-34 -236 0 -236 Q34 -236 34 -200 V70 Q70 92 70 136 Q70 200 0 200 Q-70 200 -70 136 Q-70 92 -34 70 Z" fill="#fff" {...K} strokeWidth={14} /><path d={`M0 130 V${60 - 210 * ramp(v, A.fever, A.fever + 0.45)}`} stroke={HOT} strokeWidth={28} strokeLinecap="round" /><circle cy={134} r={42} fill={HOT} />{[-160, -110, -60, -10].map((y) => <path key={y} d={`M34 ${y} H14`} stroke={LINE} strokeWidth={8} />)}</At></G>
    <G v={v} a={A.blood} b={A.doc} x={690} y={1425}><At x={690} y={1418} s={1.3}><path d="M-60 -170 H130 V-330 H-20 V-170" fill="#fff" {...K} strokeWidth={13} /><path d="M-130 -190 H110 Q116 -70 30 -60 V-12 Q30 0 16 0 H-60 Q-74 0 -74 -12 V-62 Q-130 -90 -130 -190 Z" fill="#fff" {...K} strokeWidth={13} /><rect x={-146} y={-212} width={270} height={38} rx={19} fill="#D5DBE6" {...K} strokeWidth={11} /></At><Y.Drop x={630} y={990} s={1.5 * pop(v, T("Blut") - 0.1)} c={HOT} /></G>
    <G v={v} a={A.doc} b={A.ask} x={700}><At x={700} y={1160} rot={4} s={1.55}><Clipboard v={v} at={T("abklären")} /></At></G>
    <Close v={v} ask={A.ask} end={END} items={["Bauch?", "Magen?", "Rücken?"]} />
    <Hero v={v} env={env} end={END} ask={A.ask}
      spots={[[-9, 240, on(0.86), 0.86], [A.q - 0.1, 245, on(0.84), 0.84], [A.wave - 0.1, 215, on(0.76), 0.76], [A.help - 0.1, 250, on(0.87), 0.87]]}
      hands={(p) => ({ right: [[[458 + Math.sin(v * 9) * 34, 1290], win(v, A.clean + 0.1, A.wave - 0.2)], [[p.x + 170, p.y - 130], win(v, A.help, A.eat)]] as [Pt, number][], left: [[[p.x - 128, p.y - 120], show(v, -1, A.q - 0.1) || win(v, T("wird"), A.after - 0.2) > 0 ? 1 : 0]] as [Pt, number][] })}
      pinch={show(v, A.clean, A.wave) ? 1 : 0.3} moods={[[-1, 1.9, "oops"], [A.pipe, A.loud, "sly"], [T("wird"), A.after, "oops"], [A.warn, A.ask, "oops"]]} looks={[[-1, A.q, [0.8, -0.2]], [A.q, A.ask, [0.8, 0]]]} rot={open ? -5 : 0} />
  </>;
};
export const Zwicki18: React.FC<{ guides?: boolean }> = ({ guides }) => <ZwickiReel plan={P} guides={guides} scene={lifted(P, scene)} />;
Zwicki18.displayName = String(Math.round(P.seconds * 30));
export const E18 = { P, scene };
