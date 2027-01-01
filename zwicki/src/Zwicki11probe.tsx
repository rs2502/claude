import React from "react";
import { Audio, Sequence, staticFile } from "remotion";
import { E11 } from "./Zwicki11";
import { At, FPS, LINE, Pt, SKIN, VO, io, pop, ramp, rnd } from "./wolli-kit";
import { Actor, HOT, NAVY, Person, ZwickiReel, inQ } from "./zwicki-kit";
import { Bolt, Brain, K, OUT, Rays, Tag, show } from "./zwicki-parts";
import * as X from "./zwicki-props";

/* Lively version of the first 12 seconds of episode 11: camera moves, Zwickbert takes part in every picture. v = voice seconds. */
const END = 12.02, P = { ...E11.P, seconds: END + VO, whoosh: [0.42, 1.85, 4.68, 5.35, 7.6, 11.55], pops: [0.56, 1.44, 2.6, 5.95, 8.7, 9.6, 10.3, 10.75, 11.2], hits: [[0.56, 0.3, 14], [1.44, 0.35, 12], [4, 0.5, 24], [6.9, 0.35, 12], [11.6, 0.6, 26]] as [number, number, number][] };
const mix = (a: number, b: number, k: number) => a + (b - a) * k;
/* camera: [time, point x, point y, zoom]; the point is moved to the middle of the picture area */
type Key = [number, number, number, number];
const cam = (v: number, keys: Key[], sx = 540, sy = 1060) => { let i = 0; while (i < keys.length - 2 && keys[i + 1][0] <= v) i++; const a = keys[i], b = keys[i + 1], k = ramp(v, a[0], b[0], io), z = Math.exp(mix(Math.log(a[3]), Math.log(b[3]), k)); return `translate(${sx} ${sy}) scale(${z}) translate(${-mix(a[1], b[1], k)} ${-mix(a[2], b[2], k)})`; };
const hop = (v: number, a: number, d: number, h: number) => (v > a && v < a + d ? 4 * h * ((v - a) / d) * (1 - (v - a) / d) : 0);
/* Zwickbert by his feet, with squash (> 0 flat, < 0 long) */
const Z: React.FC<{ v: number; env: number; x: number; y: number; s: number; sq?: number; rot?: number } & Pick<React.ComponentProps<typeof Actor>, "left" | "right" | "mood" | "look" | "pinch" | "kick" | "blink">> = ({ x, y, s, sq = 0, rot = 0, left, right, ...r }) => { const l = (t?: [Pt, number][]) => t?.map(([p, k]) => [[(p[0] - x) / (1 + sq * 0.6), (p[1] - y) / (1 - sq)], k] as [Pt, number]); return <g transform={`translate(${x} ${y}) scale(${1 + sq * 0.6} ${1 - sq})`}><Actor {...r} x={0} y={-205 * s} s={s} rot={rot} left={l(left)} right={l(right)} /></g>; };
const Speed: React.FC<{ v: number; y0: number; y1: number; o: number; dir?: number }> = ({ v, y0, y1, o, dir = 1 }) => o <= 0 ? null : <g opacity={o}>{[...Array(11)].map((_, i) => { const x = ((rnd(i) * 1500 + dir * v * (2200 + rnd(i, 2) * 1200)) % 1500 + 1500) % 1500 - 250; return <path key={i} d={`M${x} ${mix(y0, y1, rnd(i, 3))} h${150 + rnd(i, 4) * 170}`} stroke="#fff" strokeWidth={9 + rnd(i, 5) * 9} strokeLinecap="round" />; })}</g>;

const Bite: React.FC<{ v: number; env: number }> = ({ v, env }) => {
  const push = ramp(v, 0.42, 0.56, inQ), back = ramp(v, 0.15, 0.38, io) * (1 - push), cold = ramp(v, 0.6, 1.2), sh = Math.sin(v * 75) * 6 * cold, up = ramp(v, 0.8, 1.02, io);
  const jolt = v > 0.56 ? Math.exp(-(v - 0.56) * 6) : 0, tip: Pt = [mix(430, 496, push) - back * 50 + sh, mix(1232, 1198, push) + back * 24], h = v > 1.05 ? Math.abs(Math.sin((v - 1.05) * 9.5)) * 74 : hop(v, 0.36, 0.3, 60);
  return <g transform={cam(v, [[-1, 540, 1060, 1], [0.5, 540, 1060, 1.03], [0.75, 520, 1060, 1.06], [1.72, 530, 1060, 1.1], [2.08, 722, 905, 9]])}>
    <At x={720 + sh + jolt * 26} y={1410} s={1.25} rot={jolt * 9}><Person v={v} c={OUT.tee} cold={cold} mood={v < 0.56 ? "ok" : v < 0.85 ? "oh" : "pain"} look={[-0.9, 0.3]} lean={push < 1 ? -5 * (1 - back) : jolt * 5} squat={cold * 0.25} hands={[[-112, -165], up > 0 ? [mix(104, 112, up), mix(-190, -330, up)] : [-20, -200]]} />
      {up > 0.9 && <g transform="translate(0 15)" strokeLinecap="round">{[[LINE, 42], [OUT.tee.top, 24]].map(([c, w]) => <path key={c} d="M112 -330 Q104 -388 52 -408" stroke={c as string} strokeWidth={w as number} fill="none" />)}<circle cx={40} cy={-412} r={23} fill={`color-mix(in srgb, #7CCBF5 ${Math.round(cold * 100)}%, ${SKIN})`} {...K} strokeWidth={8} /></g>}</At>
    <At x={tip[0]} y={tip[1]} s={0.5} rot={mix(28, 45, push) - back * 10}><X.Cone drip={Math.sin(v * 6) * 0.5 + 0.5} /></At>
    {[0.56, 1.44].map((t) => <Rays key={t} x={735} y={900} k={ramp(v, t, t + 0.45)} r={110} n={11} />)}
    {[0, 1, 2].map((i) => { const t = 0.96 + i * 0.16, k = pop(v, t, 8) * (1 - ramp(v, 1.68, 1.8)); return <Bolt key={i} x={[560, 842, 868][i] + sh} y={[838, 800, 925][i] + Math.sin(v * 26 + i) * 9} s={k * (1.35 + 0.4 * Math.max(0, Math.sin(v * 15 + i)))} r={[-30, 28, 62][i]} c={HOT} />; })}
    <Z v={v} env={env} x={288 + push * 24} y={1425 - h} s={0.84} sq={back * 0.16 - (h > 8 ? 0.07 : -0.05)} rot={back * -12 + push * 7} mood="sly" look={[0.8, -0.2]} pinch={0.9} kick={Math.sin(v * 20) * (v > 1.05 ? 1 : 0)} right={[[[tip[0] + 8, tip[1] - 34], 1]]} />
  </g>;
};
const BrainGuy: React.FC<{ v: number; cold: number; happy: number }> = ({ v, cold, happy }) => <><path d={`M-52 120 V200 M52 120 V200`} stroke={LINE} strokeWidth={34} strokeLinecap="round" /><path d="M-52 120 V200 M52 120 V200" stroke="#FF9DB8" strokeWidth={17} strokeLinecap="round" /><path d="M-52 204 h-34 M52 204 h34" stroke={LINE} strokeWidth={32} strokeLinecap="round" /><g transform="scale(1.95)"><Brain />{cold > 0 && <ellipse cx={-6} cy={-12} rx={104} ry={84} fill="#8FD6FF" opacity={cold * 0.55} style={{ mixBlendMode: "multiply" }} />}</g>
  {[-46, 46].map((x) => happy > 0.5 ? <path key={x} d={`M${x - 24} -8 q24 -32 48 0`} stroke={LINE} strokeWidth={13} fill="none" strokeLinecap="round" /> : <g key={x}><circle cx={x} cy={-16} r={31} fill="#fff" {...K} /><circle cx={x - 8} cy={-10} r={13} fill={LINE} /></g>)}
  {happy > 0.5 ? <path d="M-34 34 Q0 84 34 34 Z" fill="#7A2339" {...K} strokeWidth={10} /> : <g transform={`translate(0 ${44 + Math.sin(v * 60) * 3})`}><rect x={-38} y={-14} width={76} height={30} rx={10} fill="#fff" {...K} /><path d="M-38 1 H38 M-14 -14 V16 M14 -14 V16" stroke={LINE} strokeWidth={6} /></g>}</>;
const Freeze: React.FC<{ v: number; env: number }> = ({ v, env }) => {
  const k = ramp(v, 1.95, 2.3), slide = ramp(v, 2.15, 2.75), ice = ramp(v, 2.5, 3.1, io), brk = v >= 4, crouch = ramp(v, 3.5, 3.68, io) * (1 - ramp(v, 3.7, 3.78)), go = ramp(v, 3.72, 4, inQ), ret = ramp(v, 4, 4.4), sh = Math.sin(v * 70) * 5 * (brk ? 0 : 1);
  const x = brk ? mix(440, 262, ret) : mix(mix(-240, 240, slide), 440, go), y = 1400 - (brk ? mix(190, 0, ret) + hop(v, 4, 0.4, 90) + hop(v, 4.42, 0.3, 70) : Math.sin((go * Math.PI) / 2) * 190), top = mix(1400, 905, ice), bj = brk ? Math.abs(Math.sin((v - 4) * 8.5)) * 70 : 0;
  return <g transform={`translate(${-1250 * ramp(v, 4.66, 4.92, io)} 0) ${cam(v, [[1.9, 540, 1060, 0.2], [2.3, 540, 1060, 1], [3.5, 560, 1070, 1.08], [3.75, 540, 1060, 1.02], [4.02, 590, 1060, 1.14], [4.5, 540, 1060, 1]])}`} opacity={k > 0 ? 1 : 0}>
    <path d="M-9000 1385 H9000 V9000 H-9000 Z" fill="#D9F4FF" /><path d="M-9000 1385 H9000" stroke="#fff" strokeWidth={16} /><path d="M90 1490 h190 M420 1560 h260 M760 1480 h150 M200 1640 h130" stroke="#fff" strokeWidth={12} strokeLinecap="round" />
    <At x={668 + sh} y={1185 - bj} s={1} rot={brk ? Math.sin(v * 9) * 7 : 0}><BrainGuy v={v} cold={brk ? 0 : 0.3 + ice * 0.7} happy={brk ? 1 : 0} /></At>
    {!brk && ice > 0 && <g><path d={`M428 1402 V${top + 34} Q430 ${top} 464 ${top} L${660} ${top - 16 * Math.sin(ice * 9)} L872 ${top + 4} Q904 ${top + 4} 906 ${top + 40} V1402 Z`} fill="#BDEBFF" fillOpacity={0.62} {...K} strokeWidth={13} /><path d={`M470 ${Math.min(1380, top + 120)} L560 ${Math.min(1380, top + 40)} M470 ${Math.min(1380, top + 190)} L510 ${Math.min(1380, top + 155)}`} stroke="#fff" strokeWidth={17} strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M${470 + i * 120} 1400 l26 ${-70 * pop(v, 2.45 + i * 0.1, 8)} l26 ${70 * pop(v, 2.45 + i * 0.1, 8)} Z`} fill="#fff" {...K} strokeWidth={8} />)}</g>}
    {brk && [...Array(18)].map((_, i) => { const t = v - 4, a = -2.9 + rnd(i) * 2.7, q = 700 + rnd(i, 2) * 900, r = 24 + rnd(i, 3) * 46; return <path key={i} transform={`translate(${470 + rnd(i, 4) * 400 + Math.cos(a) * q * t} ${960 + rnd(i, 5) * 380 + Math.sin(a) * q * t + 1700 * t * t}) rotate(${i * 40 + t * 500 * (rnd(i, 6) - 0.5)})`} d={`M0 ${-r} L${r} ${r * 0.5} L${-r * 0.8} ${r * 0.8} Z`} fill="#CFF1FF" {...K} strokeWidth={8} />; })}
    <Rays x={560} y={1120} k={ramp(v, 4, 4.45)} r={150} n={13} c="#fff" />
    {!brk && [...Array(30)].map((_, i) => <circle key={i} cx={(rnd(i) * 1300 - 110) + Math.sin(v * 2 + i) * 30} cy={700 + ((rnd(i, 2) * 900 + v * (190 + rnd(i, 3) * 160)) % 900)} r={6 + rnd(i, 4) * 9} fill="#fff" />)}
    <Z v={v} env={env} x={x} y={y} s={0.84} sq={crouch * 0.3 - (go > 0 && !brk ? 0.12 : 0)} rot={(1 - slide) * -24 + go * (brk ? 1 - ret : 1) * 38} look={[0.8, go > 0 ? 0 : -0.1]} mood={v < 3.5 ? "oops" : v < 4 ? "sly" : "grin"} kick={slide < 1 ? 0.8 : Math.sin(v * 22) * (brk ? 1 : 0)} right={[[[x + 200, y - 260], go * (brk ? 1 - ret : 1)]]} />
  </g>;
};
const arch = (u: number): Pt => { const a = 1 - u; return [a * a * -60 + 2 * a * u * 540 + u * u * 1140, a * a * 1120 + 2 * a * u * 790 + u * u * 1120]; };
const Mouth: React.FC<{ v: number; env: number }> = ({ v, env }) => {
  const inn = ramp(v, 4.68, 4.95), jump = ramp(v, 5.12, 5.48, io), cave = ramp(v, 5.48, 5.75), run = ramp(v, 5.7, 6.55, io), u = mix(0.08, 0.72, run), q = arch(u), hit = ramp(v, 6.85, 7.05), x = q[0] - 20, ty = 1405 - Math.sin(u * Math.PI) * 30, bounce = run < 1 && run > 0 ? Math.abs(Math.sin(v * 22)) * 16 : 0, sh = v > 6.9 ? Math.sin(v * 65) * 5 : 0;
  const js = mix(0.84, 0.1, ramp(v, 5.3, 5.5)), jx = mix(215, 480, jump), jy = mix(1425, 1265, jump) - Math.sin(jump * Math.PI) * 240, A = "M-60 1120 Q540 790 1140 1120", out = ramp(v, 7.55, 7.8, inQ);
  return <g transform={`translate(${1250 * (1 - inn)} ${1400 * out})`}>
    {v < 5.7 && <g transform={cam(v, [[4.9, 540, 1060, 1], [5.3, 540, 1060, 1.05], [5.7, 470, 1225, 3]])}><At x={640} y={1135} s={1}><X.HeadCut v={v} /></At><At x={jx + 118 * js} y={jy - 250 * js} s={0.5 * js} rot={20 + jump * 60}><X.Cone /></At><Z v={v} env={env} x={jx} y={jy} s={js} pinch={0.9} right={[[[jx + 122 * js, jy - 280 * js], 1]]} rot={jump * 360} sq={ramp(v, 4.98, 5.1) * (1 - ramp(v, 5.1, 5.18)) * 0.3} mood="sly" look={[0.9, -0.1]} /></g>}
    {v >= 5.45 && <g clipPath="url(#cave)"><clipPath id="cave"><circle cx={540} cy={1100} r={1500 * ramp(v, 5.44, 5.68, inQ)} /></clipPath><rect width={1080} height={1920} fill="#FFD1E0" /><g transform={`translate(540 1100) scale(${0.45 + 0.55 * cave + ramp(v, 6.6, 7.6) * 0.05}) translate(-540 -1100)`}>
      <path d="M-700 1000 Q-60 730 540 735 Q1140 730 1800 1000 V2700 H-700 Z" fill="#7A2339" /><path d="M-700 1400 V1000 Q-60 715 540 720 Q1140 715 1800 1000 V1400 L1140 1120 Q540 790 -60 1120 Z" fill={`color-mix(in srgb, #8FD6FF ${Math.round(hit * 85)}%, #FFB7B0)`} {...K} strokeWidth={14} />
      <path d={A} stroke={LINE} strokeWidth={52} fill="none" /><path d={A} stroke="#FF8F8A" strokeWidth={32} fill="none" /><path d={A} stroke="#39B7F2" strokeWidth={36} fill="none" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - Math.max(u * (run > 0 ? 1 : 0), hit)} />
      {[...Array(11)].map((_, i) => { const w = 0.1 + i * 0.08, p = arch(w), k = run > 0 && u > w ? pop(v, 5.7 + 0.85 * ((w - 0.08) / 0.64) * 0.9 + 0.12, 9) : 0; return <path key={i} d={`M${p[0] - 21} ${p[1] + 16} h42 l-21 ${(50 + rnd(i) * 52) * k * (1 + hit * 0.5)} Z`} fill="#D9F4FF" {...K} strokeWidth={8} opacity={k > 0.05 ? 1 : 0} />; })}
      <path d={`M-700 1560 Q-60 1400 540 ${1372 + Math.sin(v * 7) * 8} Q1140 1400 1800 1560 V2700 H-700 Z`} fill="#EF6E78" {...K} strokeWidth={14} /><path d="M540 1440 V1900" stroke="#C94B57" strokeWidth={14} strokeLinecap="round" />
      <Speed v={v} y0={960} y1={1330} o={run > 0 && run < 1 ? 0.75 : 0} dir={-1} />
      <At x={q[0] + sh} y={q[1] + 222 - bounce * 0.3} s={0.42} rot={run < 1 ? -8 : Math.sin(v * 8) * 6}><X.Cone drip={0.8} /></At>
      <Z v={v} env={env} x={x + sh} y={ty - bounce - (v > 7 ? Math.abs(Math.sin((v - 7) * 12)) * 26 : 0)} s={0.5} rot={run > 0 && run < 1 ? 14 : 0} mood={v > 6.9 ? "oops" : "sly"} look={[v > 6.6 ? -0.6 : 0.7, -0.8]} pinch={0.9} kick={run > 0 && run < 1 ? Math.sin(v * 34) : 0} right={[[[q[0] + 14, q[1] + 205], 1]]} left={[[[q[0] - 14, q[1] + 175], 1]]} />
      <Tag x={500} y={838} s={1.25 * pop(v, 5.9, 10)} text="Gaumen" bg="#39B7F2" color="#fff" f={50} /></g></g>}
  </g>;
};
/* how far the blood has run */
const flow = (v: number) => 430 * Math.min(v, 9.5) + 130 * Math.max(0, Math.min(v, 11.6) - 9.5) + 1500 * Math.max(0, v - 11.6);
const Vessel: React.FC<{ v: number; env: number }> = ({ v, env }) => {
  const heave = [10.0, 10.45, 10.9].reduce((a, t, i) => a + (1 + i * 0.25) * ramp(v, t, t + 0.16, io) * (1 - ramp(v, t + 0.2, t + 0.3, inQ)), 0);
  const nar = ramp(v, 9.15, 9.62, io), w = v > 11.6 ? 1 - Math.exp(-(v - 11.6) * 13) * Math.cos((v - 11.6) * 24) : 0, press = nar * (1 - Math.min(1, w)), tr = press * Math.sin(v * 55) * (v > 10.6 ? 9 : 4), H = (x: number) => 172 + Math.exp(-(((x - 540) / 300) ** 2)) * (-86 * nar * (1 - w) + 100 * w + 46 * heave) + tr * Math.exp(-(((x - 540) / 300) ** 2)) + Math.sin(x / 90 + v * 7) * 5;
  const xs = [...Array(41)].map((_, i) => -80 + i * 31), cy = 1085, line = (s: number, o = 0) => xs.map((x) => `${x} ${cy + s * (H(x) - o)}`), body = (o: number) => `M${line(-1, o).join(" L")} L${[...line(1, o)].reverse().join(" L")} Z`, h = H(540);
  const ride = ramp(v, 7.95, 8.75), fly = v > 11.6 ? v - 11.6 : 0, x = mix(-190, 540, ride), y = cy + h - 12 - (1 - ramp(v, 8.7, 9)) * (62 + Math.sin(v * 9) * 16) - hop(v, 8.7, 0.3, 50) - (fly ? hop(v, 11.6, 0.55, 110) : 0), sq = Math.max(-0.1, 1 - (2 * h - 24) / (400 * 0.72)) * ramp(v, 9.1, 9.3);
  return <g transform={`translate(${1250 * (1 - ramp(v, 7.66, 7.95))} 0) ${cam(v, [[7.6, 540, 1085, 1], [9, 540, 1085, 1], [9.7, 540, 1085, 1.1], [11.5, 540, 1085, 1.17], [11.68, 540, 1085, 1]], 540, 1085)}`}>
    <path d={body(0)} fill="#FF7468" stroke={LINE} strokeWidth={26} strokeLinejoin="round" /><path d={body(30)} fill="#B92B20" />
    {[...Array(20)].map((_, i) => { const px = ((i * 137 + flow(v) * (0.85 + rnd(i) * 0.3)) % 1320) - 120, hh = H(px) - 62, near = Math.abs(px - 540) < 175 && v > 9.2 && v < 11.6, py = cy + (rnd(i, 3) - 0.5) * 2 * hh; return near ? null : <g key={i} transform={`translate(${px} ${py}) rotate(${Math.sin(v * 5 + i) * 16})`}><ellipse rx={44} ry={31} fill="#FF8A7A" {...K} strokeWidth={8} />{i % 3 === 0 ? <><circle cx={-10} cy={-4} r={6} fill={LINE} /><circle cx={12} cy={-4} r={6} fill={LINE} />{press > 0.5 ? <circle cx={1} cy={12} r={6} fill={LINE} /> : <path d="M-9 8 Q1 18 11 8" stroke={LINE} strokeWidth={5} fill="none" />}</> : <ellipse rx={20} ry={12} fill="#F26557" />}</g>; })}
    {ride < 1 && <ellipse cx={x} cy={y + 22} rx={100} ry={34} fill="#FF8A7A" {...K} strokeWidth={10} />}
    <Z v={v} env={env} x={x + tr * 0.6} y={y} s={0.72} sq={sq} rot={heave > 0 ? Math.sin(v * 30) * 4 : ride < 1 ? -9 + Math.sin(v * 9) * 7 : fly ? Math.min(1, fly / 0.42) * 360 : 0} mood={press > 0.3 ? "oops" : "grin"} look={press > 0.3 ? [Math.sin(v * 12) * 0.7, -0.6] : [0.7, 0]} kick={fly ? Math.sin(v * 30) : 0}
      left={[[[x - 120, cy - h + 34], press]]} right={[[[x + 120, cy - h + 34], press]]} />
    {press > 0.3 && [0, 1, 2].map((i) => { const k = (v * 1.9 + i / 3) % 1; return <path key={i} transform={`translate(${540 + (i - 1) * 130 * (1 + k * 0.5)} ${cy - 30 - k * 40})`} d="M0 -20 Q16 6 0 14 Q-16 6 0 -20 Z" fill="#8FDBFF" {...K} strokeWidth={6} opacity={1 - k} />; })}
    {show(v, 9.1, 11.6) && [-1, 1].map((s) => <path key={s} transform={`translate(540 ${cy + s * (h + 30 + 12 * Math.abs(Math.sin(v * 9)))}) scale(${0.5 * pop(v, 9.1, 9)} ${0.5 * s * pop(v, 9.1, 9)})`} d="M0 0 L-62 66 H-26 V132 H26 V66 H62 Z" fill={NAVY} {...K} />)}
    <Rays x={540} y={cy} k={ramp(v, 11.6, 12.1)} r={330} n={16} /><Speed v={v} y0={900} y1={1270} o={fly ? 0.8 : 0} />
  </g>;
};
const scene = (v: number, env: number) => <>{v < 2.08 && <Bite v={v} env={env} />}{show(v, 1.95, 4.95) && <Freeze v={v} env={env} />}{show(v, 4.68, 7.82) && <Mouth v={v} env={env} />}{v >= 7.64 && <Vessel v={v} env={env} />}</>;
const Snd: React.FC<{ at: number; src: string; vol: number }> = ({ at, src, vol }) => <Sequence from={Math.round((at + VO) * FPS)}><Audio src={staticFile(src)} volume={vol} /></Sequence>;
export const Zwicki11probe: React.FC<{ guides?: boolean }> = ({ guides }) => <><ZwickiReel plan={P} guides={guides} scene={scene} /><Snd at={3.98} src="sfx-crack.wav" vol={0.6} /><Snd at={6.86} src="sfx-crack.wav" vol={0.35} /><Snd at={9.2} src="sfx-crack.wav" vol={0.15} /></>;
Zwicki11probe.displayName = String(Math.round(P.seconds * FPS));
