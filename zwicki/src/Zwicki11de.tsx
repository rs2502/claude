import React from "react";
import mouth from "./zwicki-11-de2-mouth.json";
import words from "./zwicki-11-de2-words.json";
import { rnd } from "./wolli-kit";
import { DE2 } from "./zwicki-kit";
import { K, Raw, plan, timer } from "./zwicki-parts";
import { MouthIn, Pain } from "./Zwicki11start";
import { reel } from "./Zwicki11scene";
import { Burst, cover } from "./zwicki-boy";

/* Folge 10 (Nummer 11 im Code): Hirnfrost. Gleiche Bilder wie die englische Folge, neue Zeiten; das Eis springt auf "nicht!". */
const T = timer(words as Raw), END = T("mir") + 0.42, BRK = T("nicht");
const A = { head: 0.72, but: T("Das") - 0.12, chills: T("deinen") - 0.28, ves: T("Vermutlich"), nerv: T("Das", 2), help: T("Was"), like: T("Zwick") };
const P = plan(11, words as Raw, mouth, END, `
~Friert *dein *Gehirn / !wirklich !ein?
~Zum *Glück / !nicht!
~Das *Eis kühlt / !blitzschnell
deinen / *Gaumen.
*Vermutlich werden / die *Adern dort
erst !eng, / dann plötzlich / !weit.
Das meldet / ein *Nerv
ans / !Gehirn.
Und das / !verwechselt
*Gaumen / und !Stirn!
Was / !hilft?
*Zunge an / den !Gaumen.
Oder etwas / !Warmes / trinken.
Und nächstes Mal:
Iss / !langsamer!
Zwick das / !Herz!
Dein *Körper hat / noch viel mehr / !Geheimnisse.
!Folge *mir!`, [[-9, "#1E9BE9", "#45B2F5"], [A.head, "#1E9BE9", "#45B2F5"], [A.but, "#6B1228", "#7A1A32"], [A.chills, "#FFD1E0", "#FFC1D5"], [A.ves - 0.1, "#FFE08A", "#FFD56B"], [A.nerv - 0.1, "#C9BDFF", "#BAABFC"], [A.help - 0.1, "#A6E8C6", "#8FDEB4"], [A.like - 0.1, "#FFC933", "#FFB61A"]],
  { lang: DE2, quiet: true, soft: 0.5, vo: "zwicki-11-de2-vo.mp3" });
/* mehr und größere Splitter, wenn das Eis springt */
const Shards: React.FC<{ v: number }> = ({ v }) => { const t = v - BRK; return t < 0 || t > 0.75 ? null : <><Burst v={v} x={600} y={1120} r={170 + t * 250} n={20} l={90 * (1 - t / 0.75)} w={18} />{[...Array(18)].map((_, i) => { const a = (i / 18) * Math.PI * 2 + rnd(i), q = 620 + rnd(i, 2) * 700, r = 44 + rnd(i, 3) * 62, x = 600 + Math.cos(a) * (120 + q * t), y = 1120 + Math.sin(a) * (120 + q * t) + 1100 * t * t; return y < 760 ? null : <g key={i} transform={`translate(${x} ${y}) rotate(${i * 50 + t * 420 * (rnd(i, 5) - 0.5)})`}><path d={`M0 ${-r} L${r * 0.62} ${r * 0.1} L${r * 0.2} ${r} L${-r * 0.6} ${r * 0.3} Z`} fill="#DDF6FF" {...K} strokeWidth={11} /><path d={`M${-r * 0.1} ${-r * 0.6} L${-r * 0.32} ${r * 0.1}`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" /></g>; })}</>; };
export const Zwicki11de = reel(P, { palate: "Gaumen", forehead: "Stirn", huh: "Hä?", nerve: ["Trigeminus-", "Nerv"], n: ["S", "SO", "SOS"], asks: ["Zahn?", "Nacken?", "Rücken?"], noHead: true }, 0.35,
  [[0.72, 2.02], [1.5, 2.85], [2.3, 3.45], [BRK, 4], [3.5, 4.45], [4.45, 4.65], [A.chills + 0.02, 5.44], [T("Gaumen") + 0.05, 6.2], [5.88, 6.88], [6.28, 7.66], [T("Adern"), 8.72], [T("erst") - 0.1, 9.2], [T("eng"), 9.6], [8.75, 10.08], [T("weit"), 11.6], [10.26, 11.95], [10.44, 12.2], [T("ans"), 13.3], [T("Gehirn", 2), 13.44], [12.19, 14.25], [12.83, 15.75], [13.04, 17.3], [13.25, 17.84], [T("Stirn"), 18.3], [14.76, 19.05], [T("hilft") - 0.1, 19.3], [15.69, 20.05], [T("Zunge") + 0.05, 20.64], [T("Gaumen", 3), 21.28], [17.17, 21.72], [T("Warmes"), 22.5], [18.66, 23.35], [T("langsamer"), 24.16], [A.like - 0.1, 24.85]], undefined,
  { pinch: A.like, like: T("Herz"), follow: T("Folge"), end: END, from: [542, 1146, 0.62], btn: ["Folgen", "Gefolgt"], secrets: [T("Körper"), T("mehr"), T("Geheimnisse")] },
  { draw: (v, env) => <><Pain v={v} env={env} open={A.head} /><Shards v={v} /><MouthIn v={v} env={env} a={A.but} b={A.chills} low={130} /></>, under: (v, env) => v >= A.chills + 0.02 && v < A.chills + 0.5 ? <MouthIn v={v} env={env} a={A.but} b={A.chills} low={130} /> : null, until: A.chills + 0.02, from: A.head, gap: [A.but, A.chills - 0.02], pops: [-0.3, T("Körper"), T("mehr"), T("Geheimnisse")], whoosh: [0.3, A.but, T("blitzschnell")] }, 3.3,
  [["zap", -0.33, 0.9], ["teeth", -0.1, 0.4], ["squeak", 0.15, 0.35], ["freeze", 1.1, 0.85], ["thud", BRK, 0.9], ["ice", BRK - 0.03, 1], ["bump", BRK + 0.02, 0.8], ["boing", BRK + 0.16, 0.35], ["down", T("Eis"), 0.25], ["boing", T("kühlt") + 0.2, 0.35], ["freeze", T("Gaumen") - 0.1, 0.6], ["squeak", T("eng") - 0.1, 0.55], ["boing", T("weit") - 0.05, 0.6], ["zap", T("Nerv"), 0.5], ["zap", T("Gehirn", 2), 0.45], ["wrong", T("verwechselt"), 0.4], ["zap", T("Stirn"), 0.6], ["thud", T("Gaumen", 3), 0.55], ["sponge", T("Gaumen", 3) + 0.2, 0.3], ["bump", T("etwas"), 0.35], ["exhale", T("Warmes"), 0.35], ["down", T("langsamer") - 0.1, 0.4], ["squeak", T("Herz") - 0.35, 0.35], ["sparkle", T("Herz") + 0.12, 0.45], ["boing", T("Folge") + 0.06, 0.4], ["sparkle", END, 0.4]],
  (t) => { const q = words as Raw, i = q.findIndex(([, a], j) => t >= a - 0.06 && t < (q[j + 1]?.[1] ?? 1e9) - 0.06); return i < 0 || t > q[i][1] + 0.2 + q[i][0].length * 0.055 ? 1 : 0.34; });
export const Cover11de = cover(["Friert dein", "Gehirn ein?"], { at: -9, c: ["#1E9BE9", "#45B2F5"], hero: () => ({ x: 2000 }), draw: () => <Pain v={0.1} env={0.6} open={9} /> }, ["#fff", "#FFE14D"]);
