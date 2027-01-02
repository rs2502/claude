import React from "react";
import { FONT, LINE, io, ramp, rnd } from "./wolli-kit";
import { HOT, NAVY, inQ } from "./zwicki-kit";
import { Bolt, K } from "./zwicki-parts";
import * as X from "./zwicki-props";
import { BrainGuy, CHIPS, Chip, Kid, Z, cam, hop, mix } from "./Zwicki11scene";

/* drafts for a stronger first picture of episode 11: 1 = frozen head at once, 2 = look into the head, 3 = out of the mouth */
const Bg: React.FC<{ a: string; b: string }> = ({ a, b }) => <><rect width={1080} height={1920} fill={a} /><g transform="translate(540 1060)">{[...Array(12)].map((_, i) => <path key={i} transform={`rotate(${i * 30 + 8})`} d="M0 0 L-250 -1700 H250 Z" fill={b} />)}</g></>;
const Line: React.FC<{ y: number; s: number; c: string; children: string }> = ({ y, s, c, children }) => <text x={540} y={y} textAnchor="middle" fontFamily={FONT} fontWeight={900} letterSpacing={-s * 0.035} fontSize={s} fill={c}>{children}</text>;
const Ask: React.FC<{ c: string; hot: string }> = ({ c, hot }) => <><Line y={350} s={74} c={c}>Why does</Line><Line y={476} s={142} c={hot}>ice cream</Line><Line y={590} s={110} c={c}>hurt your head?</Line></>;
const One: React.FC = () => <><Bg a="#1E9BE9" b="#45B2F5" /><Ask c="#fff" hot="#FFE14D" />
  <ellipse cx={520} cy={1425} rx={230} ry={20} fill={NAVY} opacity={0.3} /><g transform="translate(520 1420) scale(1.14)"><Kid v={0.3} tip={[-196, -170]} rot={-34} open={0} lick={0} chew={0} mood="shock" look={[0, 0]} cold={1} up={1} tilt={5} knees={1} bite={0.6} frost={1} /></g>
  <Bolt x={235} y={770} s={2.1} r={-35} c={HOT} /><Bolt x={850} y={770} s={2.1} r={35} c={HOT} /></>;
const Two: React.FC = () => <><Bg a="#FFC933" b="#FFB61A" /><Ask c={NAVY} hot={HOT} />
  <clipPath id="t2"><rect width={1080} height={1440} /></clipPath><g clipPath="url(#t2)"><g transform="translate(540 2010) scale(2.02)"><Kid v={0.3} free tip={[0, 0]} rot={0} open={0} lick={0} chew={0} mood="shock" look={[0, -1]} cold={0} up={0} tilt={0} knees={0} bite={0} /></g></g>
  <rect y={1434} width={1080} height={486} fill="#FFC933" /><path d="M0 1434 H1080" stroke={LINE} strokeWidth={12} />
  <circle cx={540} cy={880} r={232} fill="#BDEBFF" stroke={LINE} strokeWidth={16} /><clipPath id="w2"><circle cx={540} cy={880} r={224} /></clipPath><g clipPath="url(#w2)"><path d="M300 1030 H800 V1200 H300 Z" fill="#fff" /><g transform="translate(628 905) scale(0.58)"><BrainGuy v={0.3} cold={0.8} happy={0} /></g><Z v={0.3} env={0.5} x={446} y={1052} s={0.44} mood="sly" look={[0.9, -0.2]} pinch={0.95} right={[[[530, 890], 1]]} /></g></>;
const arc = (x: number, up: boolean) => { const k = Math.sqrt(Math.max(0, 1 - ((x - 540) / 520) ** 2)); return up ? 1060 - 375 * k : 1060 + 385 * k; };
const Three: React.FC = () => <><Bg a="#9FD8FF" b="#7FCBFB" />
  <g transform="translate(560 1455) rotate(-9) scale(1.42)"><X.Cone bite={0} drip={0.8} /></g>
  <path d="M0 0 H1080 V1920 H0 Z M20 1060 A520 375 0 0 1 1060 1060 A520 385 0 0 1 20 1060 Z" fillRule="evenodd" fill="#6B1228" /><path d="M20 1060 A520 375 0 0 1 1060 1060 A520 385 0 0 1 20 1060 Z" fill="none" stroke="#EF6E78" strokeWidth={54} /><path d="M20 1060 A520 375 0 0 1 1060 1060 A520 385 0 0 1 20 1060 Z" fill="none" stroke={LINE} strokeWidth={12} />
  {[180, 300, 420, 540, 660, 780, 900].map((x) => <path key={x} d={`M${x - 58} ${arc(x - 58, true) - 12} L${x + 58} ${arc(x + 58, true) - 12} L${x + 52} ${arc(x, true) + 78} Q${x} ${arc(x, true) + 108} ${x - 52} ${arc(x, true) + 78} Z`} fill="#fff" {...K} strokeWidth={11} />)}
  <path d="M90 1920 Q110 1375 540 1375 Q970 1375 990 1920 Z" fill="#F27A86" stroke={LINE} strokeWidth={14} /><path d="M540 1550 V1920" stroke="#C94F5F" strokeWidth={14} strokeLinecap="round" />
  <Z v={0.3} env={0.9} x={540} y={1490} s={0.8} mood="oops" look={[0, -0.9]} left={[[[285, 1150], 1]]} right={[[[795, 1150], 1]]} /><Ask c="#fff" hot="#FFE14D" /></>;
export const Start11: React.FC<{ n: number }> = ({ n }) => <svg width={1080} height={1920}>{[<One key={1} />, <Two key={2} />, <Three key={3} />][n - 1]}</svg>;

/* opening of the English episode 11: the pain is there in the first picture, Twingebert next to it, he stands next to the child, then the picture goes closer. open = start of the wipe into the head */
export const Pain: React.FC<{ v: number; env: number; open: number }> = ({ v, env, open }) => {
  const sh = Math.sin(v * 78) * 5, beat = Math.exp(-((v + 0.5) % 0.55) * 7), r = ramp(v, open, open + 0.45, io) * 1400, hurt = v < 0.5;
  return r >= 1300 ? null : <g clipPath="url(#pain)"><clipPath id="pain"><path clipRule="evenodd" d={`M-900 -900 H2000 V2900 H-900 Z M${540 - r} 1060 a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0 Z`} /></clipPath>
    <g transform={cam(v, [[-1, 540, 1060, 1], [open - 0.45, 540, 1060, 1.04], [open + 0.3, 470, 850, 1.75]])}>
      <ellipse cx={470} cy={1434} rx={210} ry={18} fill={NAVY} opacity={0.3} />
      <g transform={`translate(${470 + sh} 1430) rotate(${beat * 3}) scale(${1.1 + beat * 0.03} ${1.1 - beat * 0.04})`}><Kid v={v} tip={[-178, -160]} rot={-34} open={0} lick={0} chew={0} mood={hurt ? "pain" : "shock"} look={[0, 0]} cold={0} up={1} tilt={5 + Math.sin(v * 9) * 2} knees={1} bite={0} frost={1} puff={((v + 0.85) % 1.1) / 1.1} /></g>
      {CHIPS.map(([x, y, q], i) => <Chip key={i} x={470 + sh + x * 1.1} y={1430 + y * 1.1 + Math.sin(v * 7 + i * 2) * 7} s={q * (1 + 0.15 * Math.sin(v * 11 + i))} />)}
      {[0, 1].map((i) => <Bolt key={i} x={[165, 790][i] + sh} y={[800, 800][i] + Math.sin(v * 26 + i) * 9} s={2 + 0.4 * beat} r={[-35, 35][i]} c={HOT} />)}
      <ellipse cx={795 + 420 * ramp(v, open - 0.34, open - 0.02, inQ)} cy={1434} rx={108} ry={13} fill={NAVY} opacity={0.3} /><Z v={v} env={env} x={795 + 420 * ramp(v, open - 0.34, open - 0.02, inQ)} y={1430 - Math.abs(Math.sin(v * 11)) * 16} s={0.68} mood="oops" look={[-0.9, -0.7]} kick={Math.sin(v * 22) * 0.5} /></g></g>;
};
const LIPS = "M20 1060 A520 375 0 0 1 1060 1060 A520 385 0 0 1 20 1060 Z";
/* seen from inside the mouth: a huge ice cream comes in. a = start of the wipe, b = the picture after it takes over */
export const MouthIn: React.FC<{ v: number; env: number; a: number; b: number; /* the lips move down while the picture grows, so that the words above stay free */ low?: number }> = ({ v, env, a, b, low = 0 }) => {
  const near = ramp(v, a + 0.25, b - 0.75, io), in2 = ramp(v, b - 0.6, b + 0.1, inQ), off = ramp(v, b - 0.38, b - 0.02, inQ), wob = Math.sin(v * 7), bite = Math.sin(v * 5) * 9 + in2 * 40, r = ramp(v, a, a + 0.45, io) * 1400, cs = mix(mix(0.5, 1.42, near), 3.1, in2), fear = v > a + 0.95;
  return v < a ? null : <g clipPath={r < 1390 ? "url(#min)" : undefined}><clipPath id="min"><circle cx={540} cy={1060} r={r} /></clipPath><g transform={cam(v, [[a, 540, 1060, 1], [b - 0.6, 540, 1060, 1.05], [b + 0.2, 540, 1060, 1.3]], 540, 1060 + low * ramp(v, a + 0.2, b + 0.2, io))}>
    <rect x={-400} y={-400} width={1880} height={2700} fill="#9FD8FF" /><g transform={`translate(540 1060) rotate(${v * 12})`}>{[...Array(12)].map((_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 0 L-150 -900 H150 Z" fill="#7FCBFB" />)}</g>
    <g transform={`translate(${550 + (1 - near) * 130} ${mix(mix(1200, 1480, near), 1900, in2) + wob * 8}) rotate(${-9 + wob * 3 + (1 - near) * 20}) scale(${cs})`}><X.Cone drip={0.5 + wob * 0.5} /></g>
    <path d={`M-600 -600 H1680 V2600 H-600 Z ${LIPS}`} fillRule="evenodd" fill="#6B1228" /><path d={LIPS} fill="none" stroke="#EF6E78" strokeWidth={54} /><path d={LIPS} fill="none" stroke={LINE} strokeWidth={12} />
    <g transform={`translate(0 ${bite})`}>{[180, 300, 420, 540, 660, 780, 900].map((x) => <path key={x} d={`M${x - 58} ${arc(x - 58, true) - 70} L${x + 58} ${arc(x + 58, true) - 70} L${x + 52} ${arc(x, true) + 70} Q${x} ${arc(x, true) + 98} ${x - 52} ${arc(x, true) + 70} Z`} fill="#fff" {...K} strokeWidth={11} />)}</g>
    <path d={`M-600 -600 H1680 V1060 H1060 A520 375 0 0 0 20 1060 H-600 Z`} fill="#6B1228" /><path d="M20 1060 A520 375 0 0 1 1060 1060" fill="none" stroke="#EF6E78" strokeWidth={54} /><path d="M20 1060 A520 375 0 0 1 1060 1060" fill="none" stroke={LINE} strokeWidth={12} />
    <path d={`M90 2300 V1920 Q110 ${1375 + wob * 7} 540 ${1375 + wob * 7} Q970 ${1375 + wob * 7} 990 1920 V2300 Z`} fill="#F27A86" stroke={LINE} strokeWidth={14} /><path d="M540 1550 V2300" stroke="#C94F5F" strokeWidth={14} strokeLinecap="round" />
    {[...Array(14)].map((_, i) => <circle key={i} cx={130 + rnd(i) * 820} cy={800 + ((rnd(i, 2) * 560 + v * (120 + rnd(i, 3) * 120)) % 560)} r={6 + rnd(i, 4) * 7} fill="#fff" opacity={near * 0.9} />)}
    {off < 1 && v > a + 0.4 && <Z v={v} env={env} x={540} y={1470 + 800 * (1 - ramp(v, a + 0.4, a + 0.68)) - (fear ? Math.abs(Math.sin(v * 13)) * 26 : 0) - hop(v, a + 0.95, 0.35, 70) + off * 900} s={0.74} rot={off * 200} mood={fear ? "oops" : "grin"} look={[0, fear ? -0.9 : 0]} kick={fear ? Math.sin(v * 26) : 0} left={[[[310, 1180 + Math.sin(v * 30) * 12], fear ? 1 - off : 0]]} right={[[[770, 1180 - Math.sin(v * 30) * 12], fear ? 1 - off : 0]]} />}
  </g></g>;
};
