import React from "react";
import mouth from "./zwicki-13-mouth.json";
import words from "./zwicki-13-words.json";
import { At, LINE, Pt, io, pop, ramp, win } from "./wolli-kit";
import { Clipboard, GREEN, HOT, NAVY, Person, ZwickiReel } from "./zwicki-kit";
import { Close, Cross, G, Glass, Heart, Hero, K, OUT, Raw, Tag, YEL, lifted, on, plan, show, timer } from "./zwicki-parts";
import * as X from "./zwicki-props";

/* Zwickbert 13: schwarz vor Augen beim Aufstehen */
const END = 33.25, T = timer(words as Raw);
const A = { grav: T("Schuld"), sink: T("Stehst"), head: T("Dein"), norm: T("Normalerweise"), heart: T("Das"), ves: T("und"), slow: T("Manchmal"), off: T("Und", 2), help: T("Was"), up: T("dann"), legs: T("Beine"), drink: T("und", 3), faint: T("Wirst"), often: T("oder"), doc: T("Dann", 2), ask: T("Und", 4) };
const P = plan(13, words as Raw, mouth, END, `
~Warum wird dir / beim *Aufstehen / !schwarz vor Augen?
Schuld ist die / !Schwerkraft!
Stehst du auf, sackt / etwa ein halber / *Liter !Blut nach unten.
Dein *Kopf bekommt / kurz !zu !wenig.
Normalerweise steuert / dein *Körper / sofort !gegen:
Das *Herz schlägt / !schneller,
und die *Adern / werden !enger.
Manchmal ist er / aber zu / !langsam.
~Und *zack, / geht das / !Licht !aus!
Was / !hilft?
Erst / !hinsetzen,
dann *langsam / !aufstehen.
*Beine / !anspannen,
und genug / !trinken.
Wirst du / !ohnmächtig,
oder passiert es / !oft?
Dann lass es / !abklären.
Und wo / *zwickt’s / bei !dir?
*Schreib’s / !mir!`, [[-9, "#23252F", "#2C2F3B"], [A.grav - 0.14, "#9FD8FF", "#88CBF8", true], [A.sink - 0.1, "#FFD1E0", "#FFC1D5"], [A.norm - 0.1, "#FFE08A", "#FFD56B"], [A.slow - 0.1, "#C9BDFF", "#BAABFC"], [A.off - 0.14, "#23252F", "#2C2F3B", true], [A.help - 0.14, "#A6E8C6", "#8FDEB4", true], [A.faint - 0.1, "#FFD2BF", "#FFC2AA"], [A.ask - 0.1, "#FFC933", "#FFB61A"]],
  { fit: { 0: [40, 1006], 1: [34, 898], 2: [38, 974], 3: [38, 1038], 4: [40, 928], 5: [44, 940], 6: [40, 972], 7: [40, 976] },
    pops: [0.1, 3.9, 7, 9.9, 14.2, 15.9, 17.7, 19.4, 21.6, 24.3, 25.5, 28.6, 29.9, A.ask + 0.4, A.ask + 0.68, A.ask + 0.96], hits: [[3.9, 0.3, 9], [19.6, 0.4, 14], [T("ohnmächtig"), 0.4, 13]] });
const Spin: React.FC<{ v: number; x: number; y: number; r?: number }> = ({ v, x, y, r = 130 }) => <>{[0, 1, 2, 3, 4].map((i) => { const a = v * 3.4 + i * 1.257; return <path key={i} transform={`translate(${x + Math.cos(a) * r} ${y + Math.sin(a) * r * 0.3}) scale(${1 + Math.sin(a) * 0.25})`} d="M0 -30 L9 -10 L30 -8 L14 6 L19 27 L0 16 L-19 27 L-14 6 L-30 -8 L-9 -10 Z" fill={YEL} {...K} strokeWidth={6} />; })}</>;
const scene = (v: number, env: number) => {
  const sway = Math.sin(v * 4) * 7, beat = (r: number) => 1 + 0.16 * Math.max(0, Math.sin(v * r)), fast = v > T("schneller") - 0.15, dark = ramp(v, T("aus") - 0.1, T("aus")), sit = show(v, A.help, A.up) ? ramp(v, T("hinsetzen") - 0.3, T("hinsetzen") + 0.2, io) : 1 - ramp(v, T("langsam", 2), T("aufstehen", 2) + 0.3, io), nar = ramp(v, T("Adern"), T("enger"), io);
  return <>
    <G wide v={v} a={-1} b={A.grav}><path d="M605 735 H795 L1000 1440 H400 Z" fill="#FFF3C9" opacity={0.95} /><ellipse cx={700} cy={1440} rx={305} ry={46} fill="#FFF3C9" /><g transform="translate(850 1420) scale(0.82)"><X.Chair c="#E2412F" /></g>
      <g transform={`translate(660 1425) rotate(${sway})`}><g transform="scale(1.12)"><Person v={v} c={OUT.knit} mood="oh" look={[Math.cos(v * 3.4), Math.sin(v * 3.4) * 0.6]} hands={[[-150, -230], [150, -250]]} squat={0.2} /></g></g><Spin v={v} x={660 - sway * 9} y={905} /></G>
    <G v={v} a={A.grav} b={A.sink} x={700}><At x={700} y={1240}><circle r={190} fill="#57B8E8" {...K} strokeWidth={15} /><path d="M-150 -60 Q-90 -150 0 -120 Q20 -60 -50 -30 Q-60 50 -120 40 Z M30 20 Q110 -40 160 30 Q130 120 60 130 Q20 90 30 20 Z" fill={GREEN} {...K} strokeWidth={9} /></At>{[0, 1, 2].map((i) => { const k = (v * 1.4 + i / 3) % 1; return <path key={i} d={`M${560 + i * 140} ${820 + k * 140} v70 m-34 -30 l34 36 l34 -36`} stroke={HOT} strokeWidth={24} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(k * Math.PI)} />; })}</G>
    <G v={v} a={A.sink} b={A.norm} x={700} y={1425}><At x={v < A.head ? 620 : 700} y={1418} s={0.92}><X.Body v={v} drop={0.05 + 0.95 * ramp(v, T("sackt"), T("unten") + 0.2, io)} pale={ramp(v, T("Kopf"), T("wenig"))} /></At>{v < A.head && <At x={855} y={1418} s={pop(v, T("halber") - 0.1, 11)}><Glass v={v} level={0.62} c={HOT} w={82} h={250} /><Tag x={0} y={-300} s={0.9} text="½ Liter" bg="#fff" color={HOT} f={40} /></At>}</G>
    <G v={v} a={A.norm} b={A.ves} x={700}><At x={700} y={1160} s={3.4 * beat(fast ? 19 : 8)}><Heart x={0} y={0} /></At>{fast && [-1, 1].map((s) => [0, 1].map((i) => <path key={`${s}${i}`} d={`M${700 + s * (230 + i * 44)} ${1090 - i * 20} q${s * 34} 70 0 ${140 + i * 40}`} stroke={NAVY} strokeWidth={16} fill="none" strokeLinecap="round" opacity={Math.max(0, Math.sin(v * 19))} />))}</G>
    <G v={v} a={A.ves} b={A.slow} x={700}>{[0, 1].map((i) => <path key={i} d="M440 1290 C560 1290 600 1050 720 1050 S860 1150 960 1120" stroke={i ? HOT : LINE} strokeWidth={(i ? 120 : 148) - nar * 74} fill="none" strokeLinecap="round" />)}{[...Array(5)].map((_, i) => { const k = (v * 1.1 + i / 5) % 1, q = k < 0.55 ? k / 0.55 : (k - 0.55) / 0.45, b3 = (a: number, b: number, c: number, d: number) => (1 - q) ** 3 * a + 3 * (1 - q) ** 2 * q * b + 3 * (1 - q) * q * q * c + q ** 3 * d; return <ellipse key={i} cx={k < 0.55 ? b3(440, 560, 600, 720) : b3(720, 840, 860, 960)} cy={k < 0.55 ? b3(1290, 1290, 1050, 1050) : b3(1050, 1050, 1150, 1120)} rx={22} ry={15} fill="#FF8A7A" stroke="#A8281B" strokeWidth={5} />; })}</G>
    <G v={v} a={A.slow} b={A.off} x={700}><At x={690} y={1240 }><path d="M-210 130 Q-240 60 -180 60 Q-150 0 -150 -60 Q-210 -70 -226 -130 M-166 -60 Q-150 -110 -160 -140" stroke={LINE} strokeWidth={42} fill="none" strokeLinecap="round" /><path d="M-190 100 Q-170 40 -158 -40" stroke="#F6DDB8" strokeWidth={80} fill="none" strokeLinecap="round" /><path d="M-240 130 H230 Q200 60 120 90 H-150 Q-110 20 -120 -50 Q-124 -100 -170 -100 Q-214 -96 -214 -40 Q-208 60 -240 130 Z" fill="#F6DDB8" {...K} strokeWidth={13} /><circle cx={40} cy={-30} r={132} fill="#E9A04B" {...K} strokeWidth={14} /><path d="M40 -30 m0 0 a24 24 0 0 1 44 20 a60 60 0 0 1 -108 10 a92 92 0 0 1 150 -84" stroke={LINE} strokeWidth={13} fill="none" strokeLinecap="round" /><circle cx={-184} cy={-54} r={9} fill={LINE} /><path d="M-206 -14 q14 14 30 6" stroke={LINE} strokeWidth={8} fill="none" strokeLinecap="round" /></At></G>
    <G v={v} a={A.off} b={A.help} x={700}><At x={690} y={1110} s={1.35} rot={Math.sin(v * 6) * 3}><X.Bulb on={1 - dark} /></At></G>
    <G v={v} a={A.help} b={A.legs} x={700} y={1425}><At x={780} y={1420} s={1.05}><X.Chair /></At><At x={640 + sit * 90} y={1412} s={1.1}><Person v={v} c={OUT.knit} squat={sit * 0.95} feet={sit > 0.3 ? [[-90, 0], [-34, 0]] : undefined} hands={sit > 0.3 ? [[-74, -140], [74, -140]] : undefined} /></At></G>
    <G v={v} a={A.legs} b={A.drink} x={700} y={1425}><At x={690} y={1412} s={1.16}><Person v={v} c={OUT.knit} squat={0.15 + 0.15 * Math.max(0, Math.sin(v * 12))} /></At>{[-1, 1].map((s) => <path key={s} d={`M${690 + s * 130} 1290 v60 M${690 + s * 172} 1270 v100`} stroke={HOT} strokeWidth={17} strokeLinecap="round" opacity={0.4 + 0.6 * Math.max(0, Math.sin(v * 12))} />)}</G>
    <G v={v} a={A.drink} b={A.faint} x={700} y={1425}><At x={690} y={1412} s={1.6}><Glass v={v} level={0.85 - 0.5 * ramp(v, T("trinken"), A.faint)} c="#8ED6F5" /></At></G>
    <G v={v} a={A.faint} b={A.often} x={700} y={1425}><g transform={`translate(${500 + 0} 1345) rotate(${86 * ramp(v, T("ohnmächtig") - 0.25, T("ohnmächtig") + 0.1, (q) => q * q)})`}><g transform="scale(0.98)"><Person v={v} c={OUT.knit} mood="oh" blink /></g></g><Spin v={v} x={850} y={1170} r={90} /></G>
    <G v={v} a={A.often} b={A.doc} x={690}><At x={690} y={1150}><rect x={-230} y={-210} width={460} height={430} rx={28} fill="#fff" {...K} strokeWidth={14} /><path d="M-223 -120 V-182 Q-223 -203 -202 -203 H202 Q223 -203 223 -182 V-120 Z" fill={HOT} />{[...Array(12)].map((_, i) => <rect key={i} x={-196 + (i % 4) * 102} y={-90 + Math.floor(i / 4) * 98} width={84} height={80} rx={12} fill="#EEF1F6" />)}{[0, 2, 5, 7, 10].map((i, k) => <g key={i} transform={`translate(${-154 + (i % 4) * 102} ${-50 + Math.floor(i / 4) * 98})`}><Cross v={v} at={A.often + 0.15 + k * 0.12} r={22} /></g>)}</At></G>
    <G v={v} a={A.doc} b={A.ask} x={700}><At x={700} y={1160} rot={4} s={1.55}><Clipboard v={v} at={T("abklären")} /></At></G>
    <Close v={v} ask={A.ask} end={END} items={["Kopf?", "Bauch?", "Beine?"]} />
    <Hero v={v} env={env} end={END} ask={A.ask}
      spots={[[-9, 245, on(0.84), 0.84], [A.grav - 0.1, 245, on(0.84), 0.84]]}
      hands={(p) => ({ right: [[[p.x + 150, p.y + 70], win(v, A.grav + 0.1, A.sink)], [[470, 1230 - nar * 20], win(v, A.ves + 0.1, A.slow - 0.15)], [[p.x + 160, p.y - 120], win(v, A.up, A.legs)]] as [Pt, number][] })}
      pinch={show(v, A.ves, A.slow) ? 0.95 : 0.3} moods={[[-1, A.grav, "sly"], [A.head, A.norm, "oops"], [A.slow, A.off, "sly"], [A.off, A.help, "oops"], [A.faint, A.ask, "oops"]]} looks={[[-1, A.ask, [0.8, 0]]]} />
  </>;
};
export const Zwicki13: React.FC<{ guides?: boolean }> = ({ guides }) => <ZwickiReel plan={P} guides={guides} scene={lifted(P, scene)} />;
Zwicki13.displayName = String(Math.round(P.seconds * 30));
export const E13 = { P, scene };
