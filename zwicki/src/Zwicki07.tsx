import React from "react";
import mouth from "./zwicki-07-mouth.json";
import words from "./zwicki-07-words.json";
import { At, LINE, Pt, SKIN, io, pop, ramp, win } from "./wolli-kit";
import { HOT, Person, ZwickiReel } from "./zwicki-kit";
import { Burger, Close, Cross, G, Hero, K, OUT, Phone, Puffs, Quest, Rays, Raw, Tag, lifted, on, plan, show, timer } from "./zwicki-parts";

/* Zwicki erklärt 07: Seitenstechen */
const END = 32.55, T = timer(words as Raw);
const A = { q: T("Ganz"), ten: T("Dabei"), skin: T("Der", 2), run: T("Beim", 2), full: T("Ein"), help: T("Was"), eat: T("Und", 3), warn: T("Schmerzt"), ask: T("Und", 4) };
const POKE = [0.0, 0.62, 1.24, 1.86];
const P = plan(7, words as Raw, mouth, END, `
Warum / !sticht’s beim *Laufen / in der *Seite?
Ganz / *ehrlich?
Keiner weiß es / !genau!
Dabei kennen es etwa / !sieben von !zehn / *Läufern.
Der Hauptverdächtige ist dein / !Bauchfell.
Das ist eine / dünne *Haut,
die deinen Bauch von innen / !auskleidet.
Beim Laufen / *wackelt !alles,
und sie wird / !gereizt.
Ein *voller *Bauch / macht es !schlimmer.
Was / !hilft?
*Langsamer werden, / tief !ausatmen,
und die *Hand / auf die Stelle / !drücken.
Und vorher / *nicht so viel / !essen!
Schmerzt oder drückt es / in der !Brust?
Sofort / !112!=3
Und wo / *zwickt’s / bei !dir?
*Schreib’s / !mir!`, [[-9, "#B4E67A", "#A4DC66"], [A.q - 0.1, "#FFC933", "#FFB61A"], [A.ten - 0.1, "#9FD8FF", "#88CBF8"], [A.skin - 0.1, "#FFD3DE", "#FFC1D0"], [A.full - 0.1, "#FFC9A3", "#FFBA8C"], [A.help - 0.1, "#A6E8C6", "#8FDEB4"], [A.warn - 0.1, "#FFB3AB", "#FFA196"], [A.ask - 0.1, "#FFC933", "#FFB61A"]],
  { fit: { 0: [30, 885], 1: [16, 856], 2: [32, 972], 3: [34, 962], 4: [34, 962], 5: [44, 908], 6: [38, 960] },
    pops: [...POKE, 4.84, 6.64, 9.84, 17.3, 24.9, 28.9, A.ask + 0.4, A.ask + 0.68, A.ask + 0.96], hits: POKE.map((t) => [t, 0.2, 5]), source: [{ from: 6.6, to: A.skin - 0.1, text: "In einem Jahr. Morton und Callister, 2015", y: 1440 }] });
const Runner: React.FC<{ v: number; w?: number; mood?: "ok" | "oh" | "pain"; hands?: [Pt, Pt]; lean?: number; amp?: number }> = ({ v, w = 11, mood = "pain", hands, lean = 6, amp = 1 }) => { const c = Math.sin(v * w), d = Math.cos(v * w); return <Person v={v} c={OUT.tee} lean={lean} mood={mood} feet={[[c * 74 * amp, -Math.max(0, d) * 62 * amp], [-c * 74 * amp, -Math.max(0, -d) * 62 * amp]]} hands={hands ?? [[-70 - c * 60, -230 - c * 26], [70 - c * 60, -230 + c * 26]]} />; };
const Torso: React.FC<{ v: number; film: number; wob: number; red: number; food: number }> = ({ v, film, wob, red, food }) => { const j = Math.sin(v * 22) * 14 * wob, k = Math.cos(v * 22) * 9 * wob; return <>{[-1, 1].map((s) => <g key={s} fill="none" strokeLinecap="round"><path d={`M${s * 176} -272 Q${s * 250} -130 ${s * 236} 70`} stroke={LINE} strokeWidth={98} /><path d={`M${s * 176} -272 Q${s * 250} -130 ${s * 236} 70`} stroke={SKIN} strokeWidth={74} /></g>)}<path d="M-52 -312 V-420 H52 V-312" fill={SKIN} {...K} strokeWidth={13} /><path d="M-165 -330 Q-210 -310 -205 -210 Q-180 -60 -198 90 Q-205 190 -190 250 H190 Q205 190 198 90 Q180 -60 205 -210 Q210 -310 165 -330 Z" fill={SKIN} {...K} strokeWidth={13} /><path d="M-46 -345 H46 V-322 H-46 Z" fill={SKIN} /><path d="M-98 -282 Q-50 -262 -22 -284 M98 -282 Q50 -262 22 -284" stroke="#D99C74" strokeWidth={8} fill="none" strokeLinecap="round" />
  <path d="M-205 205 Q0 240 205 205 L196 300 H-196 Z" fill="#2B3A67" {...K} strokeWidth={11} />
  <ellipse cy={-20} rx={152} ry={196} fill="#FFF1E6" stroke="#D99C74" strokeWidth={6} />
  {film > 0 && <ellipse cx={j * 0.4} cy={-20 + k} rx={148 + j * 0.5} ry={190 - j * 0.5} fill="none" stroke={red > 0 ? HOT : "#FF6FA3"} strokeWidth={22 + red * 12} pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - film} />}
  <g transform={`translate(${j} ${k})`}><path d={`M-20 -140 Q0 -150 8 -110 Q${80 + food * 22} ${-110 - food * 20} ${90 + food * 20} -40 Q${84 + food * 20} ${30 + food * 20} ${10} ${30 + food * 24} Q-60 30 -66 -10 Q-30 0 -14 -40 Z`} fill="#FF9F8A" {...K} />{food > 0.1 && <g transform="translate(24 -38)">{[...Array(7)].map((_, i) => <circle key={i} cx={(i % 3) * 34 - 30} cy={Math.floor(i / 3) * 28 - 22} r={17 * food} fill={["#6CCB5F", "#E9A04B", "#7B4327"][i % 3]} stroke={LINE} strokeWidth={5} />)}</g>}
    <path d="M-88 70 Q-96 46 -60 50 H60 Q92 50 86 82 Q80 104 40 100 H-40 Q-80 102 -72 128 Q-66 146 -30 142 H56" fill="none" stroke={LINE} strokeWidth={34} strokeLinecap="round" /><path d="M-88 70 Q-96 46 -60 50 H60 Q92 50 86 82 Q80 104 40 100 H-40 Q-80 102 -72 128 Q-66 146 -30 142 H56" fill="none" stroke="#FFC0B2" strokeWidth={19} strokeLinecap="round" /></g></>; };
const scene = (v: number, env: number) => {
  const pk = POKE.reduce((a, t) => a + (v >= t ? Math.exp(-(v - t) * 7) : 0), 0), run = show(v, -1, A.q), bob = Math.abs(Math.sin(v * 11)) * 16, tip: Pt = [520 + pk * 38, 1150], back: Pt = [tip[0] - 138, tip[1] + 20];
  const wob = show(v, A.run, A.full) ? 1 : 0, slow = 11 - 6 * ramp(v, A.help, A.help + 1);
  const hand = ramp(v, T("Hand") - 0.1, T("Hand") + 0.25, io);
  return <>
    <G wide v={v} a={-1} b={A.q}><path d="M-160 1400 H1260 V2200 H-160 Z" fill="#E8734F" {...K} strokeWidth={11} />{[...Array(5)].map((_, i) => <path key={i} d={`M${((i * 300 - v * 520) % 1500 + 1500) % 1500 - 200} 1480 h150`} stroke="#fff" strokeWidth={16} strokeLinecap="round" />)}
      <At x={650} y={1396 - bob} s={1.14}><Runner v={v} /></At><Rays x={566} y={1146} k={pk > 0.05 ? 1 - pk : 0} r={46} />
      {[LINE, "#D5DBE6"].map((c, i) => <g key={c} stroke={c} strokeWidth={i ? 11 : 26} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M${back[0]} ${back[1]} L${tip[0] - 56} ${tip[1] + 8} M${tip[0]} ${tip[1] - 34} L${tip[0] - 46} ${tip[1] - 26} L${tip[0] - 40} ${tip[1] + 36} L${tip[0] + 8} ${tip[1] + 30} M${tip[0] - 50} ${tip[1] + 6} L${tip[0] + 6} ${tip[1] - 2}`} /></g>)}
      {[0, 1, 2].map((i) => <path key={i} d={`M${900 + i * 8} ${930 + i * 110} h${90 - i * 14}`} transform={`translate(${-((v * 300 + i * 60) % 90)} 0)`} stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.8} />)}</G>
    <G v={v} a={A.q} b={A.ten} x={700}><At x={700} y={1110}><Quest v={v} /></At></G>
    <G v={v} a={A.ten} b={A.skin} x={650}>{[...Array(10)].map((_, i) => { const x = 420 + (i % 5) * 118, y = i < 5 ? 1080 : 1385, hit = i < 7 && v > T("sieben") + i * 0.1; return <At key={i} x={x} y={y} s={0.56 * pop(v, A.ten + 0.05 + i * 0.05, 14)}><Person v={v + i} c={hit ? { top: HOT, pants: "#2B3A67", hair: ["#7A4A2B", "#2A1B14", "#D98C3A"][i % 3] } : { top: "#C6CEDB", pants: "#8A94A8", hair: ["#7A4A2B", "#2A1B14", "#D98C3A"][i % 3] }} mood={hit ? "pain" : "ok"} hands={hit ? [[-64, -185], [104, -150]] : undefined} /></At>; })}</G>
    <G v={v} a={A.skin} b={A.help} x={680}><At x={680} y={1120 - (wob ? bob : 0)} s={0.98}><Torso v={v} film={ramp(v, T("Bauchfell") - 0.1, T("Bauchfell") + 0.7)} wob={wob + (show(v, T("schlimmer"), A.help) ? 0.8 : 0)} red={show(v, T("gereizt"), A.full) || show(v, T("schlimmer"), A.help) ? 0.6 + 0.4 * Math.sin(v * 16) : 0} food={ramp(v, T("voller"), T("Bauch", 2) + 0.3)} /></At>
      {show(v, T("Bauchfell"), A.run) && <Tag x={680} y={1375} s={ pop(v, T("Bauchfell"), 11)} text="Bauchfell" bg="#FF6FA3" color="#fff" />}{show(v, A.full, T("schlimmer")) && <At x={470} y={920 + 20 * Math.sin(v * 8)} s={0.9 * pop(v, A.full, 12) * (1 - ramp(v, T("Bauch", 2), T("Bauch", 2) + 0.25))}><Burger /></At>}</G>
    <G v={v} a={A.help} b={A.eat} x={690} y={1425}><At x={690} y={1410} s={1.12}><Runner v={v} w={slow} amp={0.6} lean={3} mood="ok" hands={[[-74 + hand * 34, -200 - hand * 18 + (1 - hand) * Math.sin(v * slow) * 20], [92, -190 - Math.sin(v * slow) * 20]]} /></At>{show(v, T("tief"), T("drücken") + 0.4) && <Puffs v={v} x={722} y={1046} dx={130} />}</G>
    <G v={v} a={A.eat} b={A.warn} x={690}><At x={690} y={1170} s={1.75}><Burger /></At><At x={690} y={1165}><Cross v={v} at={T("nicht")} r={160} /></At></G>
    <G v={v} a={A.warn} b={A.ask} x={620}><At x={600} y={1410} s={1.12}><Person v={v} c={OUT.tee} mood="pain" hands={[[-10, -248], [18, -214]]}>{null}</Person><circle cx={0} cy={-236} r={60 + Math.sin(v * 12) * 14} fill="none" stroke={HOT} strokeWidth={12} opacity={0.8} /></At>{v > T("Sofort") && <At x={835} y={1010} rot={6} s={0.95 * pop(v, T("Sofort"), 11)}><Phone v={v} /></At>}</G>
    <Close v={v} ask={A.ask} end={END} items={["Knie?", "Fuß?", "Waden?"]} />
    <Hero v={v} env={env} end={END} ask={A.ask} dy={run ? -Math.abs(Math.sin(v * 11 + 1)) * 14 : wob ? -bob * 0.5 : 0} rot={run ? 5 : 0}
      spots={[[-9, 225, on(0.86, 1400), 0.86], [A.q - 0.1, 290, on(1), 1], [A.ten - 0.1, 200, on(0.68), 0.68], [A.skin - 0.1, 250, on(0.88), 0.88], [A.help - 0.1, 285, on(0.98), 0.98], [A.warn - 0.1, 250, on(0.86), 0.86]]}
      hands={(p) => ({ right: [[back, run && v < A.q - 0.1 ? 1 : 0], [[p.x + 200, p.y + 30], win(v, 2.8, 5.3)], [[470, 1120 + wob * Math.sin(v * 22) * 14], win(v, T("Hauptverdächtige"), A.full - 0.1)], [[440, 1000], win(v, A.full, A.help - 0.15)], [[p.x + 96, p.y + 92], hand * (v < A.eat ? 1 : 0)]], left: [[[p.x - 200, p.y + 30], win(v, 2.8, 5.3)]] })}
      kick={run ? Math.sin(v * 11) * 1.2 : show(v, A.help, A.eat) ? Math.sin(v * slow) * 0.7 : 0} pinch={run ? 1 : 0.3} moods={[[-1, 2.5, "sly"], [A.q, A.ten, "oops"], [A.run, A.help, "sly"], [A.warn, A.ask, "oops"]]} looks={[[-1, A.ask, [0.8, 0]]]} />
  </>;
};
export const Zwicki07: React.FC<{ guides?: boolean }> = ({ guides }) => <ZwickiReel plan={P} guides={guides} scene={lifted(P, scene)} />;
Zwicki07.displayName = String(Math.round(P.seconds * 30));

export const E07 = { P, scene };
