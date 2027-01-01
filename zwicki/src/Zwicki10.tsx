import React from "react";
import mouth from "./zwicki-10-mouth.json";
import words from "./zwicki-10-words.json";
import { At, LINE, Pt, io, pop, ramp, win } from "./wolli-kit";
import { HOT, Person, ZwickiReel } from "./zwicki-kit";
import { Bolt, Close, Cross, G, Hero, K, OUT, Phone, Quest, Rays, Raw, YEL, lifted, on, plan, show, timer } from "./zwicki-parts";
import * as X from "./zwicki-props";

/* Zwickbert 10: Hexenschuss */
const END = 32.95, T = timer(words as Raw);
const A = { q: T("Ist"), back: T("Dein"), why: T("Was"), small: T("Manchmal"), bed: T("Ab"), help: T("Was", 2), warm: T("Vielen"), better: T("Meist"), warn: T("Wird", 2), call: T("Sofort"), ask: T("Und", 2) };
const SHOT = [0.35, 1.35], ZACK = T("zack");
const P = plan(10, words as Raw, mouth, END, `
Warum trifft dich der / !Hexenschuss?
Ist da etwas / !kaputt?
*Meistens / !nicht!
Dein unterer / *Rücken / ist !gereizt,
und die *Muskeln / machen !dicht.
Was *genau / dahintersteckt, / bleibt oft !unklar.
Manchmal reicht eine / !Kleinigkeit:
*bücken,
*drehen,
!zack!
Ab ins / !Bett?
Lieber / !nicht!
Was / !hilft?
*Beweg / !dich, / so gut es geht.
Vielen tut auch / !Wärme gut.
Meist wird es nach / ein paar *Tagen / !besser.
Wird ein *Bein / !schwach,
der *Schritt / !taub,
oder streikt / die !Blase?
Sofort / !112!=3
Und wo / *zwickt’s / bei !dir?
*Schreib’s / !mir!`, [[-9, "#DCC7A1", "#D2BA8F"], [A.q - 0.1, "#9FD8FF", "#88CBF8"], [A.back - 0.1, "#FFD2BF", "#FFC2AA"], [A.why - 0.1, "#FFC933", "#FFB61A"], [A.small - 0.1, "#C9BDFF", "#BAABFC"], [A.bed - 0.1, "#BFE3EA", "#ABD7E0"], [A.help - 0.1, "#A6E8C6", "#8FDEB4"], [A.warm - 0.1, "#FFC9A3", "#FFBA8C"], [A.better - 0.1, "#D5F0A0", "#C7E78A"], [A.warn - 0.1, "#FFD2BF", "#FFC2AA"], [A.ask - 0.1, "#FFC933", "#FFB61A"]],
  { fit: { 0: [22, 998], 1: [8, 918], 2: [40, 962], 3: [40, 856], 4: [38, 1014], 5: [40, 1006], 6: [40, 980], 7: [42, 922], 8: [40, 1024], 9: [38, 876] },
    pops: [...SHOT, 4.3, 5.7, 7.3, ZACK, 16.5, 21.3, 23.4, 23.64, 23.88, A.warn + 0.5, 26, 27.7, A.ask + 0.4, A.ask + 0.68, A.ask + 0.96], hits: [[SHOT[0], 0.25, 9], [SHOT[1], 0.4, 14], [ZACK, 0.45, 17], [16.5, 0.3, 9]], source: [{ from: A.help, to: A.better - 0.1, text: "gesundheitsinformation.de (IQWiG), 2025", y: 1440 }] });
const Arrow: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 4 }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-130 0 H-20" stroke={LINE} strokeWidth={24} strokeLinecap="round" /><path d="M-130 0 H-20" stroke="#C98B4E" strokeWidth={10} strokeLinecap="round" /><path d="M6 0 L-44 -26 V26 Z" fill={HOT} {...K} strokeWidth={8} /><path d="M-136 0 L-166 -24 H-126 L-100 0 L-126 24 H-166 Z" fill={YEL} {...K} strokeWidth={7} /></g>;
const scene = (v: number, env: number) => {
  const open = v < A.q, i = v < SHOT[1] - 0.35 ? 0 : 1, fly = ramp(v, SHOT[i] - 0.35, SHOT[i], (q) => q), ouch = v >= SHOT[0], shake = open && ouch ? Math.sin(v * 40) * 4 * Math.exp(-((v - SHOT[v >= SHOT[1] ? 1 : 0]) * 4)) : 0;
  const bend = show(v, A.small, A.bed) ? 50 * win(v, T("bücken"), T("drehen") - 0.05, 0.25) : 0, turn = show(v, T("drehen"), ZACK) ? Math.cos((v - T("drehen")) * 11) : 1, zk = show(v, ZACK, A.bed);
  const step = Math.sin(v * 9), walk = A.help + 0.7;
  return <>
    <G v={v} a={-1} b={A.q}><At x={665} y={1410} s={1.2}><g transform={`translate(${shake} 0)`}><Person v={v} lean={48} c={OUT.tee} mood={ouch ? "pain" : "oh"} look={[-0.8, 0.2]} hands={[[-62, -196], [70, -130]]} squat={0.35} /></g></At><Rays x={600} y={1185} k={ramp(v, SHOT[i], SHOT[i] + 0.5)} r={60} n={10} />
      {v >= SHOT[0] && <Arrow x={628} y={1172} r={10} />}{(i === 0 ? fly < 1 : v < SHOT[1]) && <Arrow x={440 + 185 * fly} y={1185 - 5 * fly} />}{v >= SHOT[1] && <Arrow x={612} y={1226} r={-8} />}
      <path d="M368 1050 Q460 1185 368 1320" stroke={LINE} strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M368 1050 Q460 1185 368 1320" stroke="#8A5A2B" strokeWidth={17} fill="none" strokeLinecap="round" /><path d={`M368 1050 L${368 - (v < SHOT[1] ? (1 - fly) * 40 : 0)} 1185 L368 1320`} stroke={LINE} strokeWidth={6} fill="none" /></G>
    <G v={v} a={A.q} b={A.back} x={700}><At x={700} y={1180}><rect x={-210} y={-330} width={420} height={560} rx={30} fill="#1D3557" {...K} strokeWidth={14} />{[...Array(7)].map((_, k) => { const x = Math.sin(k * 0.75) * 26; return <g key={k}><path d={`M${x - 112} ${-262 + k * 74} H${x + 112}`} stroke="#9EC9EE" strokeWidth={18} strokeLinecap="round" /><rect x={x - 54} y={-286 + k * 74} width={108} height={50} rx={18} fill="#EAF6FF" /></g>; })}</At><At x={700} y={1140}><Cross v={v} at={T("nicht")} r={165} /></At></G>
    <G v={v} a={A.back} b={A.why} x={700} y={1425}><At x={710} y={1280} s={0.98}><X.Back v={v} sore={ramp(v, T("gereizt") - 0.2, T("gereizt") + 0.2)} tight={ramp(v, T("Muskeln"), T("dicht"), io) * (0.9 + 0.1 * Math.sin(v * 24))} /></At></G>
    <G v={v} a={A.why} b={A.small} x={700}><At x={700} y={1110}><Quest v={v} /></At></G>
    <G v={v} a={A.small} b={A.bed} x={700} y={1425}><At x={690} y={1410} s={1.18}><g transform={`scale(${turn} 1)`}><Person v={v} lean={zk ? 34 : bend} c={OUT.tee} mood={zk ? "pain" : "ok"} squat={zk ? 0.4 : bend / 120} hands={zk ? [[-62, -196], [60, -140]] : [[-104, -150], [bend > 10 ? 150 : 104, bend > 10 ? -120 : -150]]} /></g></At><g transform="translate(905 1408) rotate(-16)"><path d="M-70 0 H40" stroke={LINE} strokeWidth={30} strokeLinecap="round" /><path d="M-70 0 H30" stroke={YEL} strokeWidth={15} strokeLinecap="round" /></g>
      <Rays x={650} y={1200} k={ramp(v, ZACK, ZACK + 0.5)} r={80} n={12} />{zk && <Bolt x={585} y={1185} s={2.1 * pop(v, ZACK, 9)} r={70} />}</G>
    <G v={v} a={A.bed} b={A.help} x={690} y={1425}><At x={735} y={1420} s={0.8}><X.Bed v={v} hair={OUT.tee.hair} cover="#35B58A" awake mood="sad" look={[-0.8, 0]} /></At><At x={735} y={1260}><Cross v={v} at={T("nicht", 2)} r={165} /></At></G>
    <G v={v} a={A.help} b={A.warm} x={700} y={1425}><At x={700} y={1410 - Math.abs(step) * 10} s={1.18}><Person v={v} c={OUT.tee} feet={v > walk ? [[-20 + step * 62, -Math.max(0, Math.cos(v * 9)) * 30], [20 - step * 62, -Math.max(0, -Math.cos(v * 9)) * 30]] : undefined} hands={v > walk ? [[-84 - step * 40, -210], [84 - step * 40, -210]] : undefined} /></At>{v > walk && [0, 1].map((q) => { const k = (v * 1.2 + q / 2) % 1; return <path key={q} d={`M${900 + k * 50} ${1180 + q * 90} h46`} stroke="#fff" strokeWidth={16} strokeLinecap="round" opacity={1 - k} />; })}</G>
    <G v={v} a={A.warm} b={A.better} x={700}><At x={700} y={1180} s={1.06} rot={Math.sin(v * 4) * 4}><X.Bottle v={v} /></At></G>
    <G v={v} a={A.better} b={A.warn} x={690}><X.Leaves v={v} x={728} at={A.better + 0.5} /></G>
    <G v={v} a={A.warn} b={A.call} x={700} y={1425}><At x={700} y={1410} s={1.18}><Person v={v} c={OUT.tee} mood="oh" squat={0.25} hands={v > T("Blase") - 0.3 ? [[-26, -160], [26, -160]] : undefined} />
      {v < T("Schritt") - 0.1 ? <path d="M40 -140 Q52 -76 48 -20" stroke={HOT} strokeWidth={30} strokeLinecap="round" opacity={0.8 + 0.2 * Math.sin(v * 9)} fill="none" /> : v < T("oder") ? <path d="M-64 -140 H64 Q60 -96 30 -72 Q0 -104 -30 -72 Q-60 -96 -64 -140 Z" fill="#AEB6C4" stroke={LINE} strokeWidth={6} /> : <path d={`M0 -196 C-20 -168 -26 -152 0 -146 C26 -152 20 -168 0 -196 Z`} fill="#39B7F2" stroke={LINE} strokeWidth={7} />}</At></G>
    <G v={v} a={A.call} b={A.ask} x={700}><At x={700} y={1150} s={1.45} rot={4}><Phone v={v} /></At></G>
    <Close v={v} ask={A.ask} end={END} items={["Rücken?", "Hüfte?", "Nacken?"]} />
    <Hero v={v} env={env} end={END} ask={A.ask} rot={open ? Math.sin(v * 8) * 4 : 0} dy={show(v, walk, A.warm) ? -Math.abs(step) * 20 : 0} kick={show(v, walk, A.warm) ? step : 0}
      spots={[[-9, 225, on(0.88), 0.88], [A.back - 0.1, 245, on(0.84), 0.84]]}
      hands={(p) => ({ right: [[[385, 1185], show(v, -1, A.q - 0.1) ? 1 : 0], [[470, 1090], win(v, A.q + 0.1, A.back - 0.15)], [[560, 1200], win(v, T("Muskeln") - 0.1, A.why - 0.15)], [[500, 1160], win(v, A.warm + 0.1, A.better - 0.15)], [[p.x + 150, p.y - 130], win(v, A.better + 0.2, A.warn - 0.1)]] as [Pt, number][], left: [[[368 - (v < SHOT[1] ? (1 - fly) * 40 : 0), 1190], show(v, -1, 1.5) ? 1 : 0]] as [Pt, number][] })}
      pinch={open || show(v, T("Muskeln"), A.why) ? 0.95 : 0.3} moods={[[-1, A.q, "sly"], [T("Muskeln"), A.why, "sly"], [A.why, A.small, "oops"], [ZACK, A.bed, "sly"], [A.warn, A.ask, "oops"]]} looks={[[-1, A.ask, [0.8, 0]]]}>{open && <X.WitchHat />}</Hero>
  </>;
};
export const Zwicki10: React.FC<{ guides?: boolean }> = ({ guides }) => <ZwickiReel plan={P} guides={guides} scene={lifted(P, scene)} />;
Zwicki10.displayName = String(Math.round(P.seconds * 30));
export const E10 = { P, scene };
