import React from "react";
import mouth from "./zwicki-06-mouth.json";
import words from "./zwicki-06-words.json";
import { At, LINE, Pt, io, pop, ramp, rnd, win } from "./wolli-kit";
import { Clipboard, HOT, NAVY, ZwickiReel } from "./zwicki-kit";
import { BigLeg, Bolt, Close, Cross, G, Glass, Hero, K, MUS, Quest, Raw, lifted, Txt, YEL, on, plan, show, timer } from "./zwicki-parts";

/* Zwicki erklärt 06: Wadenkrampf in der Nacht */
const END = 32.15, T = timer(words as Raw);
const A = { mg: T("Fehlt"), why: T("Die"), fire: T("Vermutlich"), bed: T("Im"), help: T("Was"), warn: T("Ist", 2), doc: T("Dann", 2), ask: T("Und", 4) };
const P = plan(6, words as Raw, mouth, END, `
~Warum bekommst du nachts / !Wadenkrämpfe?
Fehlt dir / *Magnesium?
Oft / !nicht!
In *Studien / half es älteren Menschen / !kaum.
Die genaue / *Ursache / kennt !keiner.
Vermutlich *feuern / die Nerven / !zu !viel,
und dein Muskel zieht sich / !zusammen.
~Im Bett zeigt dein Fuß / oft nach !unten.
~Dann ist die Wade / schon !verkürzt,
~und *krampft / !leichter.
Was / !hilft?
Zieh die / *Zehen / zu !dir,
und !dehne / die *Wade.
Am besten auch *abends / vor dem !Schlafen.
Ist das Bein / !geschwollen,
*warm oder / !rot?
Dann lass es / *sofort / !abklären.
Und wo / *zwickt’s / bei !dir?
*Schreib’s / !mir!`, [[-9, "#2F3590", "#383FA0"], [A.mg - 0.14, "#FFC9A3", "#FFBA8C", true], [A.why - 0.1, "#FFC933", "#FFB61A"], [A.fire - 0.1, "#9FD8FF", "#88CBF8"], [A.bed - 0.16, "#3B2F7F", "#46398F", true], [A.help - 0.16, "#A6E8C6", "#8FDEB4", true], [A.warn - 0.1, "#FFD2BF", "#FFC2AA"], [A.ask - 0.1, "#FFC933", "#FFB61A"]],
  { fit: { 1: [28, 1052], 2: [32, 856], 3: [34, 1008], 4: [16, 871], 6: [40, 930] },
    pops: [0.05, 0.75, 1.45, 2.1, 4.4, 7.12, 10.4, 13.12, 15.76, 20.72, 28.3, A.ask + 0.4, A.ask + 0.68, A.ask + 0.96], hits: [[0.05, 0.3, 6], [0.75, 0.3, 6], [1.45, 0.3, 6], [4.4, 0.3, 10], [13.12, 0.35, 12]], source: [{ from: 5.3, to: A.why - 0.1, text: "Cochrane-Übersicht, 2020 (nächtliche Krämpfe, ältere Menschen)", y: 1440 }, { from: 23, to: A.warn - 0.1, text: "Hallegraeff u. a., 2012", y: 1440 }] });
const Moon: React.FC = () => <><path d="M22 -62 A64 64 0 1 0 62 22 A52 52 0 0 1 22 -62 Z" fill="#FFE9A8" {...K} strokeWidth={8} /><circle cx={-22} cy={8} r={8} fill="#E0C36C" /></>;
const Stars: React.FC<{ v: number }> = ({ v }) => <>{[...Array(26)].map((_, i) => <circle key={i} cx={30 + rnd(i) * 1020} cy={60 + rnd(i, 2) * 1000} r={(3 + rnd(i, 3) * 4) * (0.7 + 0.3 * Math.sin(v * 5 + i))} fill="#fff" />)}</>;
const scene = (v: number, env: number) => {
  const tw = Math.sin(v * 9) * 1, cramp = 0.5 + 0.5 * Math.sin(v * 9), sq = ramp(v, T("zusammen") - 0.3, T("zusammen") + 0.1, io) * (1 - 0.12 * (0.5 + 0.5 * Math.sin(v * 26))), fire = show(v, T("feuern"), A.bed);
  const f = show(v, A.bed, A.help) ? -52 * ramp(v, T("Fuß"), T("unten") + 0.1, io) : -52 + 70 * ramp(v, T("Zehen") - 0.3, T("Zehen") + 0.5, io) + (v > T("dehne") ? Math.sin((v - T("dehne")) * 4) * 5 : 0);
  const toe = (q: number): Pt => { const a = (q * Math.PI) / 180, r = 190 * 1.05; return [400 + Math.sin(a) * r - 10, 1180 - Math.cos(a) * r]; }, t = toe(f);
  const calf: Pt = [608, 938];
  return <>
    {show(v, -1, A.mg) && <Stars v={v} />}{show(v, A.bed, A.help) && <Stars v={v} />}
    <G wide v={v} a={-1} b={A.mg}><At x={165} y={770} s={1.05}><Moon /></At><path d="M-160 1400 H1260 V2200 H-160 Z" fill="#232868" {...K} strokeWidth={11} />
      <g transform={`translate(${720 + tw * 4} 1322) scale(-1 1) rotate(-90) scale(1.08)`}><BigLeg f={-8} bulge={26 + cramp * 26} sore={0.45 + cramp * 0.35} len={560} cloth="#86A7FA" /></g>
      {[0, 1, 2].map((i) => { const k = (v * 1.3 + i / 3 + 1) % 1; return <Bolt key={i} x={800 + k * 90} y={900 + i * 90 - k * 30} s={(1 - k) * 1.3 + 0.2} r={60} />; })}</G>
    <G v={v} a={A.mg} b={T("In")} x={690} y={1425}><At x={690} y={1410} s={1.35}><Glass v={v} level={0.7} c="#FFB44D" fizz w={110} /><g transform={`translate(${Math.sin(v * 5) * 20} ${-190 + Math.sin(v * 3) * 16}) rotate(${Math.sin(v * 4) * 14})`}><ellipse rx={56} ry={40} fill="#fff" {...K} /><Txt s={46}>Mg</Txt></g></At><At x={690} y={1210}><Cross v={v} at={T("nicht")} r={165} /></At></G>
    <G v={v} a={T("In")} b={A.why} x={690}><At x={700} y={1110} rot={3}><rect x={-185} y={-255} width={370} height={520} rx={20} fill="#fff" {...K} strokeWidth={12} /><Txt y={-195} s={62}>Studien</Txt><path d="M-140 210 H140" stroke={LINE} strokeWidth={10} />{[["Mg", -72, 200, "#FFB44D"], ["ohne", 72, 212, "#B9C2D0"]].map(([n, x, h, c], i) => { const q = pop(v, 5.5 + i * 0.3, 16) * (h as number); return <g key={n}><rect x={(x as number) - 50} y={210 - q} width={100} height={q} fill={c as string} {...K} /><Txt x={x as number} y={-60} s={42}>{n}</Txt></g>; })}</At></G>
    <G v={v} a={A.why} b={A.fire} x={700}><At x={700} y={1110}><Quest v={v} /></At></G>
    <G v={v} a={A.fire} b={A.bed} x={680}><g fill="none" strokeLinecap="round"><path d="M440 1020 C520 900 700 860 680 1040" stroke={LINE} strokeWidth={36} /><path d="M440 1020 C520 900 700 860 680 1040" stroke={YEL} strokeWidth={20} /></g>
      <At x={690} y={1210}>{(() => { const w = 235 - sq * 85, hh = 105 + sq * 105; return <><path d={`M${-w - 60} 0 H${w + 60}`} stroke={LINE} strokeWidth={46} strokeLinecap="round" /><path d={`M${-w - 60} 0 H${w + 60}`} stroke="#fff" strokeWidth={28} strokeLinecap="round" /><path d={`M${-w} 0 C${-w * 0.5} ${-hh * 1.2} ${w * 0.5} ${-hh * 1.2} ${w} 0 C${w * 0.5} ${hh * 1.2} ${-w * 0.5} ${hh * 1.2} ${-w} 0 Z`} fill={MUS} {...K} strokeWidth={12} />{[-0.5, 0, 0.5].map((q) => <path key={q} d={`M${-w * 0.7} ${q * 20} Q0 ${q * hh * 1.1} ${w * 0.7} ${q * 20}`} stroke="#fff" opacity={0.4} strokeWidth={8} fill="none" />)}</>; })()}</At>
      {fire && [0, 1, 2, 3].map((i) => { const k = (v * 2 + i / 4) % 1, q = 1 - k; return <Bolt key={i} x={q ** 3 * 440 + 3 * q * q * k * 520 + 3 * q * k * k * 700 + k ** 3 * 680} y={q ** 3 * 1020 + 3 * q * q * k * 900 + 3 * q * k * k * 860 + k ** 3 * 1060} s={1.15} c="#fff" />; })}</G>
    <G wide v={v} a={A.bed} b={A.warn} x={650}><path d="M200 1290 H1100 V1400 H200 Z" fill="#fff" {...K} strokeWidth={12} /><path d="M240 1400 V1424 M960 1400 V1424" stroke={LINE} strokeWidth={34} strokeLinecap="round" />
      {show(v, T("abends"), A.warn) || show(v, A.bed, A.help) ? <At x={905} y={790} s={0.95 * (v < A.help ? 1 : pop(v, T("abends")))}><Moon /></At> : null}
      <At x={400} y={1180} s={1.05}><BigLeg f={f} bulge={show(v, T("verkürzt"), A.help) ? 24 * ramp(v, T("verkürzt"), T("verkürzt") + 0.3) : 0} sore={show(v, T("verkürzt"), A.help) ? 0.4 + 0.3 * Math.sin(v * 14) : 0} /></At>
      <path d="M800 1060 Q780 1180 805 1296 H1120 V1040 Q960 1010 800 1060 Z" fill={v < A.help ? "#6E8BFF" : "#FF9DBB"} {...K} strokeWidth={12} />
      {show(v, T("verkürzt"), A.help) && <g stroke={YEL} strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M490 1340 H590 M566 1316 l26 24 l-26 24 M790 1340 H690 M714 1316 l-26 24 l26 24" /></g>}
      {v > T("Zieh") - 0.1 && v < A.warn && <path d={`M${t[0] + 2} ${t[1] + 14} L${585} ${985}`} stroke={HOT} strokeWidth={20} strokeLinecap="round" />}
      {show(v, T("dehne"), A.warn) && <g stroke={NAVY} strokeWidth={15} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.9}><path d="M580 1345 H480 M504 1321 l-26 24 l26 24 M690 1345 H790 M766 1321 l26 24 l-26 24" /></g>}</G>
    <G v={v} a={A.warn} b={A.doc} x={680}><g transform="translate(700 1330) scale(-1 1) rotate(-90) scale(1.02)"><BigLeg bulge={70 * ramp(v, T("geschwollen") - 0.2, T("geschwollen") + 0.5)} sore={0.35 + 0.45 * ramp(v, T("rot"), T("rot") + 0.2)} len={520} cloth="#86A7FA" /></g>
      {v > T("warm") && [0, 1, 2].map((i) => <path key={i} d={`M${800 + i * 44} 1080 q-22 -34 0 -68 q22 -34 0 -68`} transform={`translate(0 ${-((v * 60 + i * 20) % 50)})`} stroke={HOT} strokeWidth={14} fill="none" strokeLinecap="round" />)}</G>
    <G v={v} a={A.doc} b={A.ask} x={700}><At x={700} y={1160} rot={4} s={1.55}><Clipboard v={v} at={T("abklären")} /></At></G>
    <Close v={v} ask={A.ask} end={END} items={["Rücken?", "Nacken?", "Fuß?"]} />
    <Hero v={v} env={env} end={END} ask={A.ask} rot={show(v, -1, A.mg) ? tw * 5 : 0} dy={show(v, A.help, A.warn) ? -Math.abs(Math.sin(v * 4)) * 6 : 0}
      spots={[[-9, 300, on(0.98, 1400), 0.98], [A.mg - 0.1, 270, on(0.98), 0.98], [A.bed - 0.1, 185, on(0.72, 1430), 0.72], [A.help - 0.1, 690, on(0.78, 1096), 0.78], [A.warn - 0.1, 280, on(0.98), 0.98]]}
      hands={(p) => ({ right: [[[calf[0] - 6 + tw * 10, calf[1] + tw * 26], show(v, -1, A.mg - 0.1) ? 1 : 0], [[500, 1080], win(v, 4.1, 4.9, 0.12)], [[440, 1020 + Math.sin(v * 20) * 8], win(v, T("feuern") - 0.2, A.bed - 0.15)], [[t[0] - 4, t[1] + 6], win(v, T("Bett"), A.help - 0.15)], [[578, 1002], win(v, T("Zieh") - 0.1, A.warn - 0.15)]], left: [[[calf[0] + tw * 10, calf[1] + 110 - tw * 26], show(v, -1, A.mg - 0.1) ? 1 : 0], [[590, 975], win(v, T("Zieh") - 0.1, A.warn - 0.15)]] })}
      pinch={show(v, 2.4, A.fire) || v > A.warn ? 0.3 : 0.95} moods={[[-1, 2.4, "sly"], [A.why, A.fire, "oops"], [A.fire, A.help, "sly"], [A.warn, A.doc, "oops"]]} looks={[[-1, A.bed, [0.8, 0]], [A.bed, A.help, [0.6, -0.4]], [A.help, A.warn, [-0.8, 0.1]], [A.warn, A.ask, [0.8, 0]]]} />
  </>;
};
export const Zwicki06: React.FC<{ guides?: boolean }> = ({ guides }) => <ZwickiReel plan={P} guides={guides} scene={lifted(P, scene)} />;
Zwicki06.displayName = String(Math.round(P.seconds * 30));

export const E06 = { P, scene };
