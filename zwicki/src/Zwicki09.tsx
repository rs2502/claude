import React from "react";
import mouth from "./zwicki-09-mouth.json";
import words from "./zwicki-09-words.json";
import { At, LINE, Pt, SKIN, io, pop, ramp, rnd, win } from "./wolli-kit";
import { Clipboard, HOT, Person, ZwickiReel } from "./zwicki-kit";
import { Close, G, Heart, Hero, K, MUS, Note, OUT, Rays, Raw, lifted, on, plan, show, timer } from "./zwicki-parts";

/* Zwicki erklärt 09: Gänsehaut */
const END = 31.5, T = timer(words as Raw);
const A = { cut: T("An"), cat: T("Tieren"), you: T("Und", 3), song: T("Warum", 2), warn: T("Frierst"), doc: T("Dann", 2), ask: T("Und", 5) };
const P = plan(9, words as Raw, mouth, END, `
Warum bekommst du / !Gänsehaut?
An jedem *Härchen / sitzt ein winziger / !Muskel.
Wird dir *kalt, / zieht er sich / !zusammen.
Zack, / steht das !Haar!
Und die Haut macht einen / kleinen !Hügel.
Tieren mit *Fell / hilft !das.
Zwischen den Haaren / bleibt *warme !Luft.
Und sie sehen / !größer aus!
Und bei / *dir?
Zu *wenig / !Fell!
Es bringt fast / !nichts mehr.
Warum kommt sie / dann bei / !Musik?
Derselbe *Nerv / reagiert auch auf / starke !Gefühle.
Frierst du *heftig, / und hast hohes / !Fieber?
Dann lass dich / !untersuchen.
Und wo / *zwickt’s / bei !dir?
*Schreib’s / !mir!`, [[-9, "#BFE9FF", "#ABDFFB"], [A.cut - 0.1, "#FFE08A", "#FFD56B"], [A.cat - 0.1, "#C9BDFF", "#BAABFC"], [A.you - 0.1, "#FFC9A3", "#FFBA8C"], [A.song - 0.1, "#FFC0DA", "#FFAFCF"], [A.warn - 0.1, "#FFD2BF", "#FFC2AA"], [A.ask - 0.1, "#FFC933", "#FFB61A"]],
  { fit: { 1: [15, 870], 2: [18, 1022], 4: [44, 1008], 5: [34, 992] },
    pops: [0.05, 0.75, 1.5, 4.52, 7.28, 10.24, 12, 15.36, 18.08, 21.48, 24.32, 28.16, A.ask + 0.4, A.ask + 0.68, A.ask + 0.96], hits: [[7.28, 0.35, 12]] });
/* forearm lying across the frame, skin line at y = 0, hand on the left; n hairs, up 0..1, bump 0..1 */
const Fore: React.FC<{ v: number; hairs: number; up: number; bump: number; shake?: number }> = ({ v, hairs, up, bump, shake = 0 }) => { const xs = [...Array(hairs)].map((_, i) => 330 + (i + 0.5) * (760 / hairs)); let d = "M1150 0"; if (bump > 0) for (let i = hairs - 1; i >= 0; i--) { const x = xs[i], w = Math.min(44, 300 / hairs); d += ` H${x + w} Q${x + w * 0.5} ${-3} ${x + w * 0.35} ${-20 * bump} Q${x} ${-36 * bump} ${x - w * 0.35} ${-20 * bump} Q${x - w * 0.5} -3 ${x - w} 0`; }
  return <>{xs.map((x, i) => { const r = -62 + up * 62 + Math.sin(v * 30 + i * 2) * 4 * shake; return <path key={i} transform={`translate(${x} ${-16 * bump}) rotate(${r})`} d="M0 6 Q-7 -50 3 -104" stroke="#5B3A22" strokeWidth={10} fill="none" strokeLinecap="round" />; })}
    <path d="M262 40 Q230 -14 176 -44" stroke={LINE} strokeWidth={66} strokeLinecap="round" fill="none" /><path d="M262 40 Q230 -14 176 -44" stroke={SKIN} strokeWidth={45} strokeLinecap="round" fill="none" /><path d={`${d} H300 Q230 -18 170 10 Q96 20 92 80 Q92 150 170 176 Q240 200 320 190 H1150 Z`} fill={SKIN} {...K} strokeWidth={11} /><path d="M104 64 H196 M100 104 H196 M116 142 H200" stroke="#D99C74" strokeWidth={8} strokeLinecap="round" /></>; };
const Flakes: React.FC<{ v: number }> = ({ v }) => <>{[...Array(16)].map((_, i) => { const y = (rnd(i) * 1900 + v * (120 + rnd(i, 2) * 90)) % 1900; return <g key={i} transform={`translate(${40 + rnd(i, 3) * 1000 + Math.sin(v * 2 + i) * 20} ${y}) rotate(${v * 60 + i * 30}) scale(${0.6 + rnd(i, 4) * 0.7})`} stroke="#fff" strokeWidth={8} strokeLinecap="round">{[0, 60, 120].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -24 V24" />)}</g>; })}</>;
const Cat: React.FC<{ v: number; puff: number; warm: number }> = ({ v, puff, warm }) => { const n = 34, pt = (i: number, r: number): string => { const a = (i / (n * 2)) * Math.PI * 2, k = r * (i % 2 ? 1 : 1 + 0.07 + puff * 0.2); return `${Math.cos(a) * 190 * k} ${-150 + Math.sin(a) * 150 * k}`; }, c = "#8C92A6"; return <><path d={`M165 -130 Q${290 + puff * 20} -150 260 -290 Q250 -350 210 -330`} stroke={LINE} strokeWidth={62 + puff * 46} fill="none" strokeLinecap="round" /><path d={`M165 -130 Q${290 + puff * 20} -150 260 -290 Q250 -350 210 -330`} stroke={c} strokeWidth={43 + puff * 46} fill="none" strokeLinecap="round" />
  {[-110, -50, 60, 120].map((x) => <g key={x}><path d={`M${x} -60 V-14`} stroke={LINE} strokeWidth={50} strokeLinecap="round" /><path d={`M${x} -60 V-14`} stroke={c} strokeWidth={32} strokeLinecap="round" /></g>)}
  <path d={`M${[...Array(n * 2)].map((_, i) => pt(i, 1)).join(" L")} Z`} fill={c} {...K} strokeWidth={10} />
  {warm > 0 && [...Array(12)].map((_, i) => { const a = Math.PI + (i / 11) * Math.PI; return <circle key={i} cx={Math.cos(a) * (184 + Math.sin(v * 6 + i) * 8)} cy={-150 + Math.sin(a) * (146 + Math.sin(v * 6 + i) * 8)} r={15 * warm} fill="#FFB02E" stroke={HOT} strokeWidth={5} />; })}
  <g transform={`translate(-150 -262) scale(${1 + puff * 0.1})`}><path d="M-88 -36 L-84 -118 L-34 -82 Q0 -92 34 -82 L84 -118 L88 -36 Q104 76 0 80 Q-104 76 -88 -36 Z" fill={c} {...K} strokeWidth={10} />{[-36, 36].map((x) => <g key={x}><circle cx={x} cy={-12} r={24} fill="#D8F06A" stroke={LINE} strokeWidth={7} /><ellipse cx={x} cy={-12} rx={6 + puff * 7} ry={17} fill={LINE} /></g>)}<path d="M-10 20 H10 L0 32 Z" fill="#FF8FA3" {...K} strokeWidth={5} /><path d="M0 34 Q-12 50 -24 40 M0 34 Q12 50 24 40 M-60 24 L-118 14 M-60 36 L-116 42 M60 24 L118 14 M60 36 L116 42" stroke={LINE} strokeWidth={6} fill="none" strokeLinecap="round" /></g></>; };
const scene = (v: number, env: number) => {
  const pulls = [0.05, 0.75, 1.5], last = [...pulls].reverse().find((t) => t <= v) ?? -0.6, tug = Math.exp(-(v - last) * 4), up0 = 0.75 + tug * 0.25, open = v < A.cut;
  const pull = 0.3 * ramp(v, T("zieht"), T("zusammen") + 0.3, io) + 0.7 * ramp(v, T("Zack"), T("Zack") + 0.14), hill = ramp(v, T("Hügel") - 0.35, T("Hügel") + 0.1, io) * 0.6 + pull * 0.4;
  const puff = ramp(v, T("hilft"), T("hilft") + 0.25), big = ramp(v, T("größer") - 0.1, T("größer") + 0.25), shiver = Math.sin(v * 52) * 5, beat = Math.sin(v * 6.2);
  const hx = 640, ang = (-48 + pull * 48) * Math.PI / 180, base: Pt = [hx - Math.sin(ang) * 190, 1180 + Math.cos(ang) * 190], dir: Pt = [Math.sin(ang), -Math.cos(ang)], tipH: Pt = [hx + dir[0] * 290, 1180 - 40 * hill + dir[1] * 290], mus: Pt = [hx - 250, 1180 + 42];

  return <>
    {open && <Flakes v={v} />}
    <G wide v={v} a={-1} b={A.cut}><g transform={`translate(${shiver * 0.6} 1200)`}><Fore v={v} hairs={11} up={up0} bump={0.7 + tug * 0.3} shake={1} /></g></G>
    <G wide v={v} a={A.cut} b={A.cat}><path d={`M-160 1180 H${hx - 120} Q${hx - 60} 1180 ${hx - 40} ${1180 - 46 * hill} Q${hx} ${1180 - 84 * hill} ${hx + 40} ${1180 - 46 * hill} Q${hx + 60} 1180 ${hx + 120} 1180 H1260 V1440 H-160 Z`} fill={SKIN} {...K} strokeWidth={12} /><path d="M-160 1440 H1260 V2200 H-160 Z" fill="#F2A08A" {...K} strokeWidth={12} /><path d="M-170 1228 H1260" stroke="#E8B48C" strokeWidth={8} strokeDasharray="30 26" />
      {(() => { const s: Pt = [base[0] + dir[0] * 34, base[1] + dir[1] * 34], mid: Pt = [(s[0] + mus[0]) / 2, (s[1] + mus[1]) / 2 + 10], w = 26 + pull * 40, k = pop(v, T("Muskel"), 11); return k > 0 && <g><path d={`M${s[0]} ${s[1]} Q${mid[0]} ${mid[1] - w} ${mus[0]} ${mus[1]} Q${mid[0]} ${mid[1] + w} ${s[0]} ${s[1]} Z`} fill={MUS} {...K} strokeWidth={10} opacity={Math.min(1, k)} /></g>; })()}
      <path d={`M${base[0]} ${base[1]} L${hx} ${1180 - 40 * hill}`} stroke={LINE} strokeWidth={76} strokeLinecap="round" /><path d={`M${base[0]} ${base[1]} L${hx} ${1180 - 40 * hill}`} stroke="#FFF0E0" strokeWidth={56} strokeLinecap="round" /><circle cx={base[0]} cy={base[1]} r={30} fill="#C98B4E" {...K} /><path d={`M${base[0]} ${base[1]} L${tipH[0]} ${tipH[1]}`} stroke="#5B3A22" strokeWidth={24} strokeLinecap="round" />
      <Rays x={hx} y={1120} k={ramp(v, T("Zack"), T("Zack") + 0.5)} r={110} />{show(v, T("Wird"), T("Zack") + 0.3) && <g opacity={0.95}>{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${470 + i * 130} ${800 + Math.sin(v * 3 + i) * 18 + (i % 2) * 60}) rotate(${v * 50}) scale(1.3)`} stroke="#fff" strokeWidth={9} strokeLinecap="round">{[0, 60, 120].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -24 V24" />)}</g>)}</g>}</G>
    <G v={v} a={A.cat} b={A.you} x={670} y={1425}><At x={645} y={1400} s={0.95 + big * 0.2}><Cat v={v} puff={puff} warm={ramp(v, T("warme") - 0.1, T("warme") + 0.3) * (1 - big)} /></At></G>
    <G wide v={v} a={A.you} b={A.song}><g transform="translate(0 1200)"><Fore v={v} hairs={4} up={ramp(v, T("Zu") - 0.1, T("Zu") + 0.3)} bump={ramp(v, T("Zu") - 0.1, T("Zu") + 0.3)} /></g></G>
    <G v={v} a={A.song} b={A.warn} x={720} y={1425}><At x={725} y={1410} s={1.1}><Person v={v} c={OUT.knit} lean={beat * 5} blink={v > T("starke")} hands={v > T("starke") ? [[-20, -250], [24, -236]] : [[-120, -230 - beat * 30], [120, -230 + beat * 30]]} /><g transform={`rotate(${beat * 5} 0 -150)`}><path d="M-96 -372 Q-100 -488 0 -490 Q100 -488 96 -372" stroke={LINE} strokeWidth={26} fill="none" /><path d="M-96 -372 Q-100 -488 0 -490 Q100 -488 96 -372" stroke={HOT} strokeWidth={12} fill="none" />{[-96, 96].map((x) => <rect key={x} x={x - 23} y={-400} width={46} height={72} rx={20} fill={HOT} {...K} />)}</g></At>
      {[...Array(6)].map((_, i) => { const k = (v * 0.6 + i / 6) % 1, x = (i % 2 ? 905 : 500) + Math.sin(k * 5 + i) * 34, y = 1130 - k * 340; return <g key={i} opacity={Math.sin(k * Math.PI)}>{v > T("starke") ? <Heart x={x} y={y} s={0.85} /> : <Note x={x} y={y} s={0.85} r={Math.sin(v * 3 + i) * 14} />}</g>; })}</G>
    <G v={v} a={A.warn} b={A.ask} x={650} y={1425}><At x={610 + (v < A.doc ? shiver : 0)} y={1410} s={1.12}><Person v={v} c={OUT.knit} mood={v < A.doc ? "pain" : "ok"} hands={v < A.doc ? [[50, -236], [-50, -222]] : undefined} /><g transform="translate(26 -322) rotate(52)"><rect x={-13} y={-104} width={26} height={112} rx={13} fill="#fff" {...K} strokeWidth={7} /><path d="M0 0 V-76" stroke={HOT} strokeWidth={9} strokeLinecap="round" /></g></At>
      {v < A.doc && [-1, 1].map((s) => [0, 1].map((i) => <path key={`${s}${i}`} d={`M${610 + s * (150 + i * 34)} ${1060 + i * 20} q${s * 16} 30 0 60 q${-s * 16} 30 0 60`} stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" />))}{v > A.doc && <At x={855} y={880} rot={5} s={0.95 * pop(v, A.doc, 12)}><Clipboard v={v} at={T("untersuchen")} /></At>}</G>
    <Close v={v} ask={A.ask} end={END} items={["Ohren?", "Zehen?", "Nase?"]} />
    <Hero v={v} env={env} end={END} ask={A.ask} rot={open ? -4 + tug * 6 : show(v, A.song, A.warn) ? beat * 8 : 0} dx={open ? shiver * 0.6 : 0} dy={show(v, A.cat, A.you) ? -win(v, T("größer"), A.you) * Math.abs(Math.sin(v * 9)) * 40 : 0}
      spots={[[-9, 560, on(0.86, 1196), 0.86], [A.cut - 0.1, 220, on(0.86, 1174), 0.86], [A.cat - 0.1, 215, on(0.8), 0.8], [A.you - 0.1, 560, on(0.94, 1196), 0.94], [A.song - 0.1, 285, on(0.98), 0.98], [A.warn - 0.1, 255, on(0.9), 0.9]]}
      hands={(p) => ({ left: [[[402 + shiver * 0.6, 1080 - tug * 30], open && v < A.cut - 0.1 ? 1 : 0], [[p.x - 190, p.y + 20], win(v, A.you + 0.2, A.song - 0.15)], [[p.x - 170, p.y - 60 + beat * 80], win(v, A.song, A.warn - 0.1)]], right: [[[717 + shiver * 0.6, 1080 - tug * 30], open && v < A.cut - 0.1 ? 1 : 0], [[tipH[0] - 10, tipH[1] + 30], win(v, T("zieht") - 0.2, 10.7)], [[p.x + 190, p.y + 20], win(v, A.you + 0.2, A.song - 0.15)], [[p.x + 170, p.y - 60 - beat * 80], win(v, A.song, A.warn - 0.1)]] as [Pt, number][] })}
      pinch={open || show(v, T("zieht") - 0.3, A.cat) ? 0.95 : 0.3} moods={[[-1, 2.2, "sly"], [5, 8.8, "sly"], [15, 16.3, "oops"], [A.you, A.song, "oops"], [A.warn, A.doc, "oops"]]} looks={[[-1, 2.2, [0, 0.3]], [2.2, A.you, [0.8, 0.1]], [A.you, A.song, [0, 0.6]], [A.song, A.ask, [0.8, -0.1]]]} />
  </>;
};
export const Zwicki09: React.FC<{ guides?: boolean }> = ({ guides }) => <ZwickiReel plan={P} guides={guides} scene={lifted(P, scene)} />;
Zwicki09.displayName = String(Math.round(P.seconds * 30));

export const E09 = { P, scene };
