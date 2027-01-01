import React from "react";
import { FONT, LINE } from "./wolli-kit";
import { HOT, NAVY } from "./zwicki-kit";
import { Bolt, K } from "./zwicki-parts";
import * as X from "./zwicki-props";
import { BrainGuy, Kid, Z } from "./Zwicki11scene";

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
