import React from "react";
import mouth from "./zwicki-04-mouth.json";
import words from "./zwicki-04-words.json";
import { At, LINE, Pt, io, pop, ramp, rnd, win } from "./wolli-kit";
import { Clipboard, HOT, NAVY, Person, ZwickiReel } from "./zwicki-kit";
import { BigLeg, Bolt, Brain, Clock, Close, Cross, G, Hero, K, OUT, Phone, Raw, lifted, Txt, YEL, Zzz, on, plan, show, timer } from "./zwicki-parts";

/* Zwicki erklärt 04: eingeschlafener Fuß */
const END = 35.9, T = timer(words as Raw);
const A = { blood: T("Zu"), legs: T("Du"), cable: T("Der"), wake: T("Stehst"), help: T("Was"), warn: T("Bleibt"), sos: T("Plötzlich"), ask: T("Und", 2) };
const P = plan(4, words as Raw, mouth, END, `
Warum schläft / dein *Fuß / !ein?
Zu wenig / !Blut?
Meistens / !nicht!
Du klemmst einen / *Nerv !ab.
Zum Beispiel, wenn du die Beine / !übereinanderschlägst.
Der *Nerv / ist wie ein !Kabel.
Drückst du drauf, / kommt *kaum / noch etwas durch.
Dein Fuß wird / !taub.
Stehst du auf, / wacht der *Nerv / wieder !auf.
Und er funkt erst mal wild / !durcheinander.
Das ist das / !Kribbeln!
Was / !hilft?
Beine *lösen, / Füße !kreisen, / kurz *warten.
Bleibt es !taub, / oder kommt es / *oft *wieder?
Lass es / !abklären.
Plötzlich eine ganze / *Körperseite / !taub?
Sofort / !112!=3
Und wo / *zwickt’s / bei !dir?
*Schreib’s / !mir!`, [[-9, "#FFB3D1", "#FFA3C6"], [A.blood - 0.1, "#FFE08A", "#FFD56B"], [A.legs - 0.1, "#A9E5DC", "#93DBD0"], [A.cable - 0.1, "#C9BDFF", "#BAABFC"], [A.wake - 0.1, "#FFC933", "#FFB61A"], [A.help - 0.1, "#A6E8C6", "#8FDEB4"], [A.warn - 0.1, "#FFD2BF", "#FFC2AA"], [A.sos - 0.1, "#FFB3AB", "#FFA196"], [A.ask - 0.1, "#FFC933", "#FFB61A"]],
  { fit: { 1: [24, 892], 2: [250, 1018], 3: [68, 998], 4: [64, 1004], 5: [40, 895], 6: [40, 992], 7: [38, 962] },
    pops: [0.3, 1.1, 3.92, 5.5, 11.76, 14.64, 15.9, 19, 20.84, 28.56, 32.4, A.ask + 0.4, A.ask + 0.68, A.ask + 0.96], hits: [[3.92, 0.3, 10], [11.76, 0.25, 10], [18.9, 2.6, 5]] });
const wire = (k: number): Pt => { const q = 1 - k; return [q * q * 250 + 2 * q * k * 540 + k * k * 800, q * q * 1180 + 2 * q * k * 1400 + k * k * 1215]; };
const FootUp: React.FC<{ numb: number }> = ({ numb }) => <g transform="scale(-1 1) rotate(-90)"><BigLeg numb={numb} len={470} cloth="#4D7CF3" /></g>;
const scene = (v: number, env: number) => {
  const bounce = Math.abs(Math.sin(v * 4.2)) * 16, press = ramp(v, T("drauf") - 0.25, T("drauf"), io) * (1 - ramp(v, A.wake - 0.1, A.wake + 0.1)), chaos = show(v, T("funkt"), A.help), numb = ramp(v, T("taub"), T("taub") + 0.3) * (1 - ramp(v, T("wacht"), T("wacht") + 0.8));
  const cable = show(v, A.cable, A.help), circ = v * 5.5, fl = show(v, T("lösen"), A.warn) ? 1 : 0;
  return <>
    <G wide v={v} a={-1} b={A.blood}><ellipse cx={380} cy={1395} rx={250} ry={52} fill="#fff" {...K} strokeWidth={11} /><path d="M180 1380 Q380 1430 580 1380" stroke="#E6C6D4" strokeWidth={8} fill="none" />
      <At x={350} y={1240} s={1.22}><BigLeg face numb={0.25}><path d="M90 -4 C260 20 420 10 720 -6" stroke={LINE} strokeWidth={26} fill="none" /><path d="M90 -4 C260 20 420 10 720 -6" stroke={YEL} strokeWidth={13} fill="none" /></BigLeg>
        <path d="M-74 -158 Q-50 -250 -6 -262 Q70 -270 104 -196 Q50 -226 34 -148 Z" fill="#5B7CF7" {...K} /><path d="M-80 -152 Q-20 -128 42 -146" stroke={LINE} strokeWidth={40} strokeLinecap="round" fill="none" /><path d="M-80 -152 Q-20 -128 42 -146" stroke="#fff" strokeWidth={24} strokeLinecap="round" fill="none" /><circle cx={106} cy={-186 + Math.sin(v * 3) * 5} r={22} fill="#fff" {...K} /></At><Zzz v={v} x={240} y={900} /></G>
    <G v={v} a={A.blood} b={A.legs} x={690}><At x={690} y={1120} s={1 + Math.sin(v * 8) * 0.02}><path d="M0 -290 C70 -160 190 -30 190 90 A190 190 0 0 1 -190 90 C-190 -30 -70 -160 0 -290 Z" fill={HOT} {...K} strokeWidth={13} /><path d="M-120 90 Q-116 160 -56 190" stroke="#fff" strokeWidth={20} fill="none" strokeLinecap="round" opacity={0.7} /><Txt y={60} s={230} c="#fff">?</Txt><Cross v={v} at={T("nicht")} r={170} /></At></G>
    <G v={v} a={A.legs} b={A.cable}><path d="M700 1120 H1010 V1180 H700 Z M960 1180 V1425 M740 1180 V1425" fill="#C98B4E" {...K} strokeWidth={14} />
      {[["M940 1075 L560 1085 L560 1385", "#3C4C7A"], ["M940 1000 L520 990 L390 1270", "#4D6BC4"]].map(([d, c], i) => <g key={d} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={d} stroke={LINE} strokeWidth={116} /><path d={d} stroke={c} strokeWidth={97} /><g transform={i ? "translate(340 1330) rotate(18)" : "translate(520 1392)"}><ellipse rx={88} ry={34} fill={i && numb < 0 ? "#AEB6C4" : "#fff"} {...K} /></g></g>)}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M920 985 L560 975 Q500 985 480 1040 L385 1260" stroke={LINE} strokeWidth={31} /><path d="M920 985 L560 975 Q500 985 480 1040 L385 1260" stroke={YEL} strokeWidth={17} /></g>
      {show(v, 5.4, A.cable) && <Bolt x={330 + Math.sin(v * 30) * 4} y={1140} s={1.2} r={-20} />}</G>
    {cable && <G v={v} a={A.cable} b={A.help}><g fill="none" strokeLinecap="round"><path d="M250 1180 Q540 1400 800 1215" stroke={LINE} strokeWidth={42} /><path d="M250 1180 Q540 1400 800 1215" stroke={YEL} strokeWidth={25} /></g>
      <At x={205} y={1120} s={1.15}><Brain /></At><g transform={`translate(${800 + (chaos ? Math.sin(v * 55) * 6 : 0)} 1330) scale(0.9)`}><FootUp numb={numb} /></g>
      {!chaos && [...Array(7)].map((_, i) => { let k = (v * 0.45 + i / 7) % 1; if (press > 0.5 && k < 0.5) return null; if (v > T("taub") - 0.5 && v < T("wacht")) { if (k < 0.5 || k > 0) return null; } const [x, y] = wire(1 - k); return <circle key={i} cx={x} cy={y} r={17} fill="#fff" {...K} strokeWidth={7} />; })}
      {press > 0.5 && [...Array(4)].map((_, i) => { const [x, y] = wire(0.66 + i * 0.075 + Math.sin(v * 20 + i) * 0.006); return <circle key={i} cx={x} cy={y} r={17} fill="#fff" {...K} strokeWidth={7} />; })}
      {chaos && [...Array(16)].map((_, i) => { const t = Math.floor(v * 9 + i * 0.4), [x, y] = wire(rnd(i, t)); return <Bolt key={i} x={x + (rnd(i, t + 1) - 0.5) * 130} y={y + (rnd(i, t + 2) - 0.5) * 150} s={0.7 + rnd(i, t) * 0.5} r={rnd(i, t) * 90 - 45} c={i % 3 ? YEL : "#fff"} />; })}
      {show(v, T("Kribbeln"), A.help) && [...Array(22)].map((_, i) => <circle key={i} cx={690 + rnd(i) * 220 + Math.sin(v * 40 + i) * 5} cy={1180 + rnd(i, 4) * 210} r={9 * (0.5 + 0.5 * Math.sin(v * 22 + i * 2))} fill={NAVY} />)}</G>}
    <G v={v} a={A.help} b={A.warn} x={700}><At x={690} y={1250} s={1.05}><BigLeg f={fl * (-16 + Math.sin(circ) * 24)} len={360} cloth="#4D7CF3" />{fl > 0 && <g transform={`translate(-60 -120) rotate(${circ * 57})`}><path d="M0 -150 A150 150 0 1 1 -130 -75" stroke={LINE} strokeWidth={30} fill="none" strokeLinecap="round" /><path d="M0 -150 A150 150 0 1 1 -130 -75" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" /><path d="M-4 -190 L46 -150 L-4 -110 Z" fill="#fff" {...K} transform="rotate(180 0 -150)" /></g>}</At>
      {v > T("kurz") && <At x={850} y={830} s={0.95 * pop(v, T("kurz"))}><Clock k={ramp(v, T("kurz"), A.warn - 0.2, (q) => q)} /></At>}</G>
    <G v={v} a={A.warn} b={A.sos} x={650}><At x={600} y={1410} s={1.12}><Person v={v} c={OUT.red} mood={v < T("Lass") ? "oh" : "ok"} look={[0.2, 0.8]}><g opacity={0.95}><ellipse cx={-46} cy={-12} rx={38} ry={18} fill="#AEB6C4" {...K} />{[...Array(7)].map((_, i) => <circle key={i} cx={-80 + i * 12} cy={-44 - rnd(i) * 40} r={6 * (0.5 + 0.5 * Math.sin(v * 18 + i * 2))} fill={NAVY} />)}</g></Person></At>
      {v > T("Lass") && <At x={855} y={880} rot={5} s={0.95 * pop(v, T("Lass"), 12)}><Clipboard v={v} at={T("abklären")} /></At>}</G>
    <G v={v} a={A.sos} b={A.ask} x={620}><At x={590} y={1410} s={1.12}><Person v={v} c={OUT.red} mood="oh" /><clipPath id="half"><rect x={-170} y={-520} width={170} height={560} /></clipPath><g clipPath="url(#half)" style={{ filter: "grayscale(1) brightness(1.15)" }} opacity={ramp(v, T("Körperseite") - 0.1, T("Körperseite") + 0.3)}><Person v={v} c={OUT.red} mood="oh" /></g></At>
      {v > T("Sofort") && <At x={835} y={1010} rot={6} s={0.95 * pop(v, T("Sofort"), 11)}><Phone v={v} /></At>}</G>
    <Close v={v} ask={A.ask} end={END} items={["Hand?", "Arm?", "Po?"]} />
    <Hero v={v} env={env} end={END} ask={A.ask} dy={show(v, -1, A.blood) ? -bounce : chaos ? -60 - Math.abs(Math.sin(v * 7)) * 50 : press * 24} rot={chaos ? Math.sin(v * 17) * 12 : 0}
      spots={[[-9, 720, on(0.84, 1146), 0.84], [A.blood - 0.1, 275, on(1), 1], [A.legs - 0.1, 660, on(0.66, 940), 0.66], [A.cable - 0.1, 540, on(0.78, 1110), 0.78], [T("drauf") - 0.3, 540, on(0.78, 1275), 0.78], [A.wake - 0.1, 540, on(0.78, 1180), 0.78], [A.help - 0.1, 280, on(0.98), 0.98], [A.sos - 0.1, 250, on(0.86), 0.86]]}
      hands={(p) => ({ left: [[[p.x - 150, p.y + 150], show(v, -1, A.blood - 0.1) ? 1 : 0], [[500, 1000], win(v, T("klemmst"), A.cable - 0.15)], [[p.x - 130, p.y + 130], press]], right: [[[p.x + 150, p.y + 150], show(v, -1, A.blood - 0.1) ? 1 : 0], [[500, 960], win(v, 2.3, 4.5) * 0.9], [[555, 965], win(v, T("klemmst"), A.cable - 0.15)], [[p.x + 130, p.y + 130], press]] })}
      kick={show(v, T("kreisen"), A.warn) ? Math.sin(circ) : 0} pinch={show(v, T("klemmst"), A.cable) ? 1 : 0.3} moods={[[-1, 2, "sly"], [A.legs, 9.3, "sly"], [T("Drückst"), 15.3, "sly"], [T("funkt"), A.help, "oops"], [A.warn, A.ask, "oops"]]} looks={[[-1, 2, [-0.7, 0.2]], [2, 4.6, [0.8, -0.1]], [A.legs, 9.3, [-0.5, 0.8]], [A.help, A.ask, [0.8, 0]]]} />
  </>;
};
export const Zwicki04: React.FC<{ guides?: boolean }> = ({ guides }) => <ZwickiReel plan={P} guides={guides} scene={lifted(P, scene)} />;
Zwicki04.displayName = String(Math.round(P.seconds * 30));

export const E04 = { P, scene };
