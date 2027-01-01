import React from "react";
import mouth from "./zwicki-08-mouth.json";
import words from "./zwicki-08-words.json";
import { At, LINE, Pt, SKIN, io, pop, ramp, rnd, win } from "./wolli-kit";
import { Clipboard, HOT, Person, ZwickiReel } from "./zwicki-kit";
import { Burger, Close, G, Glass, Heart, Hero, K, OUT, Rays, Raw, Tag, lifted, Say, Txt, on, plan, show, timer } from "./zwicki-parts";

/* Zwicki erklärt 08: Schluckauf */
const END = 33.1, T = timer(words as Raw);
const A = { love: T("Weil"), dia: T("Dein"), door: T("Dann"), food: T("Oft"), rec: T("Den"), help: T("Was"), warn: T("Hört"), doc: T("Dann", 2), ask: T("Und", 2) };
const HIC = [-0.35, 1.0, 1.72], JERK = [5.96, 9.76, 11.6];
const P = plan(8, words as Raw, mouth, END, `
Warum bekommst du / !Schluckauf?
Weil jemand / an *dich / !denkt?
Von / !wegen!
Dein / *Zwerchfell / !zuckt.
Das ist der große / *Atemmuskel / unter deiner *Lunge.
Er zieht ruckartig / nach !unten,
und du saugst / *Luft !ein.
Dann knallen deine / *Stimmbänder / !zu.
!Hicks!
Oft reicht schon / hastiges *Essen, / oder !Sprudel.
Den *Rekord hält / ein Mann aus !Amerika:
!68=1 *Jahre / Schluckauf!
Was / !hilft?
Viele halten / die *Luft !an.
Sicher bewiesen ist / *kein !Trick.
Hört es nach / *zwei *Tagen / nicht !auf?
Dann lass es / !abklären.
Und wo / *zwickt’s / bei !dir?
*Schreib’s / !mir!`, [[-9, "#7FE0DA", "#69D6CF"], [A.love - 0.1, "#FFC0DA", "#FFAFCF"], [A.dia - 0.1, "#FFE08A", "#FFD56B"], [A.door - 0.1, "#C9BDFF", "#BAABFC"], [A.food - 0.1, "#FFC9A3", "#FFBA8C"], [A.rec - 0.1, "#FFC933", "#FFB61A"], [A.help - 0.1, "#A6E8C6", "#8FDEB4"], [A.warn - 0.1, "#FFD2BF", "#FFC2AA"], [A.ask - 0.1, "#FFC933", "#FFB61A"]],
  { fit: { 0: [74, 898], 1: [32, 868], 2: [128, 940], 3: [24, 1002], 4: [14, 974], 5: [68, 1012], 6: [44, 928], 7: [44, 980] },
    pops: [...HIC, 4, ...JERK, 14.52, 14.92, 16.9, 17.64, 20.56, 28, 28.3, 29.84, A.ask + 0.4, A.ask + 0.68, A.ask + 0.96], hits: [...HIC.map((t) => [t, 0.22, 8] as [number, number, number]), [4, 0.3, 11], ...JERK.map((t) => [t, 0.25, 8] as [number, number, number]), [14.52, 0.4, 16]], source: [{ from: 20.6, to: A.help - 0.1, text: "Charles Osborne, 1922 bis 1990 (Guinness-Buch der Rekorde)", y: 1440 }] });
const bump = (v: number, l: number[], k = 5) => l.reduce((a, t) => a + (v >= t ? Math.exp(-(v - t) * k) : 0), 0);
/* big bust with a window into the chest */
const Bust: React.FC<{ v: number; hic: number; sag: number }> = ({ v, hic, sag }) => <g transform={`translate(640 ${1425 - hic * 26})`}><path d="M-250 30 V-330 Q-250 -440 -130 -452 H130 Q250 -440 250 -330 V30 Z" fill="#F26D9B" {...K} strokeWidth={13} /><path d="M-44 -520 V-440 Q0 -400 44 -440 V-520 Z" fill={SKIN} {...K} strokeWidth={11} />
  <g transform={`translate(0 -604) scale(1.08)`}><path d="M-112 30 Q-132 -108 0 -112 Q132 -108 112 30 Q80 52 0 40 Q-80 52 -112 30 Z" fill="#5B2E1C" {...K} strokeWidth={10} /><path d="M-92 -12 Q-94 92 0 98 Q94 92 92 -12 Q50 -28 28 -56 Q-20 -22 -92 -12 Z" fill={SKIN} {...K} strokeWidth={10} />{[-36, 36].map((x) => <g key={x}><circle cx={x} cy={16} r={19 + hic * 8} fill="#fff" stroke={LINE} strokeWidth={7} /><circle cx={x} cy={18} r={10} fill={LINE} /></g>)}<ellipse cy={64} rx={13 + hic * 8} ry={7 + hic * 17} fill={LINE} /></g>
  <rect x={-196} y={-392} width={392} height={360} rx={60} fill="#FFE9E2" {...K} strokeWidth={11} /><path d={`M-190 -96 Q0 ${-96 + sag * 2} 190 -96`} stroke={LINE} strokeWidth={42} fill="none" strokeLinecap="round" /><path d={`M-190 -96 Q0 ${-96 + sag * 2} 190 -96`} stroke={HOT} strokeWidth={25} fill="none" strokeLinecap="round" /><title>{v}</title></g>;
const scene = (v: number, env: number) => {
  const open = v < A.love, hic = bump(v, HIC, 6), ph = (() => { const i = HIC.findIndex((t) => t > v), b = i < 0 ? HIC[2] + 0.8 : HIC[i], a = i === 0 ? b - 0.8 : i < 0 ? HIC[2] : HIC[i - 1]; return Math.min(1, Math.max(0, (v - a) / (b - a))); })(), air = open ? Math.sin(ph * Math.PI) * 76 : 0, sag = open ? (1 - Math.min(1, air / 20)) * 24 : 0;
  const jk = bump(v, JERK, 2.6), down = 70 * Math.min(1, jk), shut = ramp(v, T("zu") - 0.12, T("zu"), io), gulp = Math.abs(Math.sin(v * 9)), hold = win(v, T("halten"), T("Sicher"));
  return <>
    <G v={v} a={-1} b={A.love}><Bust v={v} hic={hic} sag={sag} />{HIC.map((t, i) => show(v, t, t + 0.72) && <Say key={t} x={262} y={855 - i * 12} s={0.9 * pop(v, t, 9) * (1 - ramp(v, t + 0.55, t + 0.72))} t="Hicks!" />)}</G>
    <G v={v} a={A.love} b={A.dia} x={700}><At x={735} y={1410} s={1.02}><Person v={v} c={OUT.red} mood={v > 4 ? "oh" : "ok"} look={[-0.2, -0.8]} /></At>{v < 4.25 && <g opacity={1 - ramp(v, 4, 4.2)}><At x={700} y={800} s={pop(v, A.love + 0.05, 13) * (1 + ramp(v, 4, 4.2) * 0.5)}>{[0, 1].map((i) => <g key={i}>{[[-110, 10, 62], [-50, -44, 70], [40, -46, 72], [112, 6, 60], [40, 48, 62], [-40, 48, 62]].map(([x, y, r]) => <circle key={x + y} cx={x} cy={y} r={r} fill="#fff" stroke={i ? "none" : LINE} strokeWidth={20} />)}</g>)}<Heart x={0} y={8} s={1.5 + Math.sin(v * 8) * 0.15} /></At></g>}<Rays x={700} y={800} k={ramp(v, 4, 4.5)} r={110} n={12} /></G>
    <G v={v} a={A.dia} b={A.door} x={690}>{[-1, 1].map((s) => <path key={s} transform={`translate(${690 + s * 14} 1070) scale(${s * (1 + down * 0.0014)} ${1 + down * 0.0032})`} d="M8 -190 Q70 -250 130 -130 Q190 20 176 120 Q90 60 8 96 Z" fill="#FF9DB0" {...K} strokeWidth={12} style={{ transformOrigin: "0 0" }} />)}<path d="M690 760 V950 M690 950 L620 1000 M690 950 L760 1000" stroke={LINE} strokeWidth={52} strokeLinecap="round" /><path d="M690 760 V950 M690 950 L620 1000 M690 950 L760 1000" stroke="#FFF3EE" strokeWidth={33} strokeLinecap="round" />
      {[LINE, HOT].map((c, i) => <path key={c} d={`M470 ${1300 + down * 0.4} Q690 ${1060 + down * 2.4} 910 ${1300 + down * 0.4}`} stroke={c} strokeWidth={i ? 34 : 54} fill="none" strokeLinecap="round" />)}<Tag x={690} y={1385} s={0.9 * pop(v, T("Zwerchfell"), 11)} text="Zwerchfell" bg={HOT} color="#fff" />
      {v > T("saugst") - 0.1 && [0, 1, 2].map((i) => { const k = ((v - T("saugst")) * 1.6 + i / 3 + 1) % 1; return <path key={i} d={`M690 ${700 + k * 200} v46 m-24 -24 l24 26 l24 -26`} stroke="#2F8FD8" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(k * Math.PI)} />; })}</G>
    <G v={v} a={A.door} b={A.food} x={690}><rect x={470} y={800} width={440} height={600} rx={200} fill="#FF9DB0" {...K} strokeWidth={14} /><rect x={520} y={850} width={340} height={500} rx={160} fill="#7A2339" {...K} /><clipPath id="thr"><rect x={524} y={854} width={332} height={492} rx={156} /></clipPath><g clipPath="url(#thr)">{[-1, 1].map((s) => <path key={s} transform={`translate(${690 + s * (1 - shut) * 120} 0)`} d={`M0 840 H${s * 300} V1360 H0 Q${s * 18} 1100 0 840 Z`} fill="#FFE3DA" {...K} strokeWidth={12} />)}</g>
      <Rays x={690} y={1100} k={ramp(v, T("zu"), T("zu") + 0.5)} r={210} n={14} />{v > T("Hicks") && <Say x={700} y={1100} s={1.3 * pop(v, T("Hicks"), 8)} t="Hicks!" r={-5} />}{v < T("zu") && [0, 1, 2].map((i) => { const k = (v * 1.6 + i / 3) % 1; return <path key={i} d={`M690 ${860 + k * 400} v46 m-24 -24 l24 26 l24 -26`} stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(k * Math.PI)} />; })}</G>
    <G v={v} a={A.food} b={A.rec} x={690} y={1425}><At x={560} y={1330} s={0.95}><Burger /></At>{v > T("Sprudel") - 0.25 && <At x={820} y={1420} s={1.15 * pop(v, T("Sprudel") - 0.25, 12)}><Glass v={v} level={0.8} c="#8ED6F5" fizz w={92} /><path d="M20 -60 L70 -370 L110 -390" stroke={LINE} strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M20 -60 L70 -370 L110 -390" stroke={HOT} strokeWidth={13} fill="none" strokeLinecap="round" strokeLinejoin="round" /></At>}
      {[...Array(6)].map((_, i) => { const k = (v * 1.8 + i / 6) % 1; return <circle key={i} cx={440 - k * 90 + rnd(i) * 30} cy={1270 - Math.sin(k * Math.PI) * 70 + k * 40} r={9} fill="#E9A04B" {...K} strokeWidth={5} opacity={1 - k} />; })}</G>
    <G v={v} a={A.rec} b={A.help} y={1425}><path d="M150 1400 V1270 H390 V1180 H690 V1310 H930 V1400 Z" fill="#fff" {...K} strokeWidth={13} /><Txt x={540} y={1290} s={120} c={HOT}>1</Txt>
      {v > T("achtundsechzig") - 0.1 && <At x={872} y={850} s={0.86 * pop(v, T("achtundsechzig") - 0.1, 10)} rot={6}><circle r={150} fill={HOT} {...K} strokeWidth={12} /><Txt y={-24} s={140} c="#fff">{`${Math.round(68 * ramp(v, T("achtundsechzig"), T("Jahre"), (q) => q))}`}</Txt><Txt y={72} s={54} c="#fff">Jahre</Txt></At>}
      <At x={390} y={960} s={0}><Heart x={0} y={0} /></At></G>
    <G v={v} a={A.help} b={A.warn} x={730} y={1425}><At x={735} y={1410} s={1.1}><Person v={v} c={OUT.red} cheeks={hold > 0.05 ? hold * (1 + Math.sin(v * 20) * 0.05) : 0} mood={v > T("Sicher") ? "oh" : "ok"} hands={v > T("Sicher") ? [[-150, -250], [150, -250]] : undefined} /></At>{v > T("Sicher") && <Tag x={690} y={800} s={ pop(v, T("bewiesen"), 11)} text="nicht bewiesen" bg="#fff" color={HOT} />}</G>
    <G v={v} a={A.warn} b={A.doc} x={690}>{[0, 1].map((i) => <At key={i} x={580 + i * 250} y={1150} rot={i ? 5 : -5} s={pop(v, T("zwei") + i * 0.28, 11)}><rect x={-112} y={-135} width={224} height={270} rx={24} fill="#fff" {...K} strokeWidth={12} /><path d="M-106 -60 V-112 Q-106 -129 -88 -129 H88 Q106 -129 106 -112 V-60 Z" fill={HOT} /><Txt y={-94} s={46} c="#fff">Tag</Txt><Txt y={46} s={150}>{i + 1}</Txt></At>)}</G>
    <G v={v} a={A.doc} b={A.ask} x={700}><At x={700} y={1160} rot={4} s={1.55}><Clipboard v={v} at={T("abklären")} /></At></G>
    <Close v={v} ask={A.ask} end={END} items={["Bauch?", "Hals?", "Rücken?"]} />
    <Hero v={v} env={env} end={END} ask={A.ask} dy={open ? sag - air - hic * 0 : show(v, A.dia, A.door) ? down * 0.25 : show(v, A.rec, A.help) ? -bump(v, [19.5, 20.6, 21.3, 22], 5) * 26 : 0} rot={open ? Math.sin(v * 8) * 5 : 0}
      spots={[[-9, 640, on(0.62, 1306), 0.62], [A.love - 0.1, 275, on(0.98), 0.98], [A.door - 0.1, 250, on(0.92), 0.92], [A.food - 0.1, 250, on(0.96), 0.96], [A.rec - 0.1, 540, on(0.92, 1180), 0.92], [A.help - 0.1, 285, on(0.98), 0.98]]}
      hands={(p) => ({ right: [[[505, 830], win(v, 3.7, 4.5, 0.12)], [[480, 1285 + down * 0.5], win(v, A.dia + 0.1, A.door - 0.15)], [[470 + shut * 50, 1080], win(v, A.door + 0.1, T("Hicks") + 0.5)], [[p.x + 130, p.y + 20 - gulp * 90], win(v, A.food + 0.1, A.rec - 0.15)], [[p.x + 84, p.y + 40], hold]] as [Pt, number][], left: [[[440, 1320 + down * 0.5], win(v, A.dia + 0.1, A.door - 0.15)], [[p.x - 84, p.y + 40], hold]] as [Pt, number][] })}
      pinch={show(v, A.dia, A.door) ? 0.95 : 0.3} moods={[[-1, 2, "sly"], [3.6, 4.8, "sly"], [A.dia, 15.6, "sly"], [A.warn, A.doc, "oops"]]} looks={[[-1, 2, [0, 0.2]], [A.love, A.rec, [0.8, 0]], [A.rec, A.help, [0, 0]], [A.help, A.ask, [0.8, 0]]]} />
  </>;
};
export const Zwicki08: React.FC<{ guides?: boolean }> = ({ guides }) => <ZwickiReel plan={P} guides={guides} scene={lifted(P, scene)} />;
Zwicki08.displayName = String(Math.round(P.seconds * 30));

export const E08 = { P, scene };
