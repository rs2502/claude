import "./fonts";
import React from "react";
import { AbsoluteFill, Audio, Easing, Sequence, staticFile, useCurrentFrame } from "remotion";
import mouth from "./frage-mouth.json";
import { FONT, FPS, LINE, SKIN, TONGUE, VO, pop, ramp } from "./wolli-kit";

/* "Warum zwickt's?" with Zwicki: an own character, independent of the practice and of Wolli. Drafts A, B, C. */
const CORAL = "#FF6652", CORAL_D = "#E2412F", NAVY = "#14213D", SUN = "#FFC933", SUN_D = "#FFB61A", VIOLET = "#8B5CF6", VIOLET_D = "#6D3FE0", BOLT = "#FFD93B", BOLT_D = "#F2B705", CREAM = "#FFF6E3";
type Mood = "grin" | "sly" | "oops" | "calm";
type P2 = [number, number];
export type Body = { env?: number; mood?: Mood; look?: P2; blink?: boolean; hands?: [P2, P2]; pinch?: number; kick?: number; v?: number; hang?: boolean };

export const Face: React.FC<{ y: number; gap: number; r: number; env: number; mood: Mood; look: P2; blink: boolean; lid: string; my: number }> = ({ y, gap, r, env, mood, look, blink, lid, my }) => <g strokeLinecap="round" strokeLinejoin="round">
  {[-1, 1].map((s) => <g key={s} transform={`translate(${s * gap} ${y})`}>
    {blink ? <path d={`M${-r * 0.8} 0 Q0 ${r * 0.6} ${r * 0.8} 0`} stroke={LINE} strokeWidth={9} fill="none" /> : <>
      <circle r={r} fill="#fff" stroke={LINE} strokeWidth={8} /><circle cx={look[0] * r * 0.38} cy={look[1] * r * 0.38} r={r * 0.46} fill={LINE} /><circle cx={look[0] * r * 0.38 + r * 0.16} cy={look[1] * r * 0.38 - r * 0.16} r={r * 0.14} fill="#fff" />
      {mood === "sly" && <path transform={`scale(${s} 1)`} d={`M${-r - 1} ${-r * 0.02} L${r + 1} ${-r * 0.62} L${r + 1} ${-r - 7} L${-r - 1} ${-r - 7} Z`} fill={lid} />}
      {mood === "sly" && <path transform={`scale(${s} 1)`} d={`M${-r - 3} ${-r * 0.02} L${r + 3} ${-r * 0.62}`} stroke={LINE} strokeWidth={10} />}</>}
  </g>)}
  {mood === "oops" ? <ellipse cx={0} cy={my + 8} rx={15 + env * 8} ry={14 + env * 18} fill={LINE} />
    : mood === "calm" ? <path d={`M-24 ${my + 4} Q0 ${my + 15 + env * 6} 24 ${my + 4} Q0 ${my + 15 + env * 34} -24 ${my + 4} Z`} fill={LINE} stroke={LINE} strokeWidth={9} />
    : <g transform={`translate(0 ${my})`}>{(() => { const o = 24 + env * 34; return <><path d={`M-46 -6 Q0 ${10} 46 -10 Q40 ${o} 0 ${o} Q-36 ${o} -46 -6 Z`} fill={LINE} stroke={LINE} strokeWidth={6} /><path d="M12 5 L22 20 L32 0 Z" fill="#fff" stroke="#fff" strokeWidth={2} /><ellipse cx={-4} cy={o * 0.82} rx={20} ry={5 + env * 5} fill={TONGUE} /></>; })()}</g>}
</g>;
/* a hand that can pinch: two thick fingers, k = 0 open .. 1 closed */
export const Claw: React.FC<{ x: number; y: number; rot: number; k: number; color: string }> = ({ x, y, rot, k, color }) => { const a = 26 * (1 - k); return <g transform={`translate(${x} ${y}) rotate(${rot})`} strokeLinecap="round" fill="none">
  {[LINE, color].map((c, i) => <g key={c} stroke={c} strokeWidth={i ? 22 : 38}>{[-1, 1].map((s) => <path key={s} transform={`rotate(${s * a})`} d={`M0 0 Q${s * 34} -22 ${s * 5} -54`} />)}</g>)}
  <circle r={16} fill={color} /></g>; };
export const Limb: React.FC<{ d: string; color: string }> = ({ d, color }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={LINE} strokeWidth={34} /><path d={d} stroke={color} strokeWidth={18} /></g>;
const Legs: React.FC<{ y: number; w: number; len: number; color: string; kick: number }> = ({ y, w, len, color, kick }) => <>{[-1, 1].map((s) => { const dx = s * kick * 22, dy = -Math.abs(kick) * (s > 0 ? 16 : 4); return <g key={s}><Limb d={`M${s * w} ${y} L${s * w + dx} ${y + len + dy}`} color={color} /><ellipse cx={s * (w + 12) + dx} cy={y + len + 6 + dy} rx={34} ry={17} fill={color} stroke={LINE} strokeWidth={8} /></g>; })}</>;
export const aim = (from: P2, to: P2) => (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI + 90;
const Arms: React.FC<{ from: [P2, P2]; hands: [P2, P2]; pinch: number; color: string; only?: (i: number) => boolean }> = ({ from, hands, pinch, color, only }) => <>{hands.map((h, i) => { if (only && !only(i)) return null; const f = from[i], mx = (f[0] + h[0]) / 2 + (i ? 20 : -20), my = (f[1] + h[1]) / 2 + 14; return <g key={i}><Limb d={`M${f[0]} ${f[1]} Q${mx} ${my} ${h[0]} ${h[1]}`} color={color} /><Claw x={h[0]} y={h[1]} rot={aim([mx, my], h)} k={pinch} color={color} /></g>; })}</>;

/* A: the coral lump as explorer of the body: glasses, head lamp and dark blue trainers; no coat, no doctor's title, no cross */
const Shoe: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s} 1)`} stroke={LINE} strokeLinejoin="round" strokeLinecap="round">
  <path d="M-26 8 V-20 Q-26 -32 -12 -30 L10 -28 Q16 -10 38 -6 Q54 -2 52 12 Z" fill="#34436B" strokeWidth={8} /><path d="M28 -9 Q52 -6 52 12 H24 Q20 0 28 -9 Z" fill="#fff" strokeWidth={6} />
  <path d="M-30 8 H55 Q58 24 44 24 H-20 Q-32 24 -30 8 Z" fill="#fff" strokeWidth={8} /><path d="M2 -18 L16 -24 M9 -6 L23 -13" stroke="#fff" strokeWidth={6} /></g>;
export const LUMP = "M-8 -138 C48 -152 96 -120 118 -74 C150 -40 148 26 126 66 C112 118 50 142 2 136 C-52 146 -112 116 -126 64 C-152 22 -144 -44 -114 -78 C-94 -124 -52 -146 -8 -138 Z";
export const ZwickiA: React.FC<Body> = ({ env = 0, mood = "grin", look = [0, 0], blink = false, hands = [[-196, -64], [196, -64]], pinch = 0.25, kick = 0, v = 0, hang = false }) => { const id = React.useId().replace(/:/g, ""); return <g><clipPath id={id}><path d={LUMP} /></clipPath>
  {[-1, 1].map((s) => { const dx = s * kick * 22, dy = -Math.abs(kick) * (s > 0 ? 16 : 4); return <g key={s}><Limb d={`M${s * 46} 110 L${s * 46 + dx} ${176 + dy}`} color={CORAL} /><Shoe x={s * 50 + dx} y={178 + dy} s={s} /></g>; })}
  <circle cy={-112} r={92} fill="#FFF7C2" opacity={0.3} /><circle cy={-112} r={64} fill="#FFF7C2" opacity={0.5} />
  {[-1, 0, 1].map((s) => <path key={s} d={`M${s * 15} -126 Q${s * 22 + Math.sin(v * 6) * 5} -160 ${s * 40 + Math.sin(v * 6) * 8} ${-186 + Math.abs(s) * 14}`} stroke={LINE} strokeWidth={13} fill="none" strokeLinecap="round" />)}
  {hang && <Arms from={[[-62, -96], [84, -84]]} hands={hands} pinch={pinch} color={CORAL} />}
  {/* an arm that reaches past the body to the other side runs behind it, never across the face */}{!hang && <Arms from={[[-122, 22], [122, 22]]} hands={hands} pinch={pinch} color={CORAL} only={(i) => (i ? hands[1][0] < -135 : hands[0][0] > 135)} />}
  <path d={LUMP} fill={CORAL} stroke={LINE} strokeWidth={10} strokeLinejoin="round" />
  {[[-92, 52, 15], [-70, 88, 9], [88, 72, 13], [104, 34, 8], [-100, -28, 8]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill={CORAL_D} opacity={0.55} />)}
  <g clipPath={`url(#${id})`} fill="none">{[LINE, "#3B4358"].map((c, i) => <path key={c} d="M-160 -62 Q0 -140 160 -62" stroke={c} strokeWidth={i ? 21 : 37} />)}</g><path d={LUMP} fill="none" stroke={LINE} strokeWidth={10} strokeLinejoin="round" />
  {[-1, 1].map((s) => <circle key={s} cx={s * 51} cy={-28} r={45} fill="#FFB3A6" />)}<Face y={-28} gap={51} r={31} env={env} mood={mood} look={look} blink={blink} lid={CORAL} my={46} />
  {[-1, 1].map((s) => <circle key={s} cx={s * 51} cy={-28} r={46} fill="none" stroke={NAVY} strokeWidth={10} />)}<path d="M-8 -34 Q0 -41 8 -34" stroke={NAVY} strokeWidth={11} fill="none" />
  <circle cy={-108} r={31} fill="#C9D1DC" stroke={LINE} strokeWidth={8} /><circle cy={-108} r={19} fill="#FFF0A0" stroke={LINE} strokeWidth={5} /><path d="M-9 -113 q3 -7 9 -8" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />
  {!hang && <Arms from={[[-122, 22], [122, 22]]} hands={hands} pinch={pinch} color={CORAL} only={(i) => !(i ? hands[1][0] < -135 : hands[0][0] > 135)} />}</g>; };
/* B: the clothes peg, it pinches by nature */
export const ZwickiB: React.FC<Body> = ({ env = 0, mood = "grin", look = [0, 0], blink = false, pinch = 0.2, kick = 0 }) => { const a = 9 * (1 - pinch); return <g>
  <Legs y={150} w={52} len={42} color={VIOLET} kick={kick} />
  {[-1, 1].map((s) => <g key={s} transform={`scale(${s} 1) rotate(${a} 40 92)`}><path d="M6 -172 Q6 -190 24 -190 H62 Q94 -184 98 -140 L112 130 Q112 166 78 166 H34 Q6 166 6 134 V-96 Q-8 -110 6 -124 Z" fill={VIOLET} stroke={LINE} strokeWidth={10} strokeLinejoin="round" /><path d="M84 -130 L96 118" stroke={VIOLET_D} strokeWidth={13} strokeLinecap="round" opacity={0.7} /></g>)}
  <path d="M-112 96 H112" stroke={LINE} strokeWidth={42} strokeLinecap="round" /><path d="M-112 96 H112" stroke="#D5DBE6" strokeWidth={24} strokeLinecap="round" />{[-60, -20, 20, 60].map((x) => <path key={x} d={`M${x - 7} 84 L${x + 7} 108`} stroke={LINE} strokeWidth={6} strokeLinecap="round" />)}
  <Face y={-66} gap={46} r={37} env={env} mood={mood} look={look} blink={blink} lid={VIOLET} my={10} /></g>; };
/* C: the flash of pain */
export const ZwickiC: React.FC<Body> = ({ env = 0, mood = "grin", look = [0, 0], blink = false, hands = [[-190, -66], [190, -30]], pinch = 0.25, kick = 0 }) => <g>
  <Legs y={104} w={38} len={84} color={BOLT} kick={kick} />
  <path d="M-18 -204 L104 -204 L66 -104 L146 -104 L96 134 L-108 134 L-76 26 L-142 26 Z" fill={BOLT} stroke={LINE} strokeWidth={11} strokeLinejoin="round" />
  <path d="M116 -84 L74 116 M-88 116 L62 116" stroke={BOLT_D} strokeWidth={13} strokeLinecap="round" fill="none" />
  <Face y={-50} gap={42} r={36} env={env} mood={mood} look={look} blink={blink} lid={BOLT} my={26} />
  <Arms from={[[-92, 52], [112, 10]]} hands={hands} pinch={pinch} color={BOLT} /></g>;

/* three drafts side by side */
export const ZwickiSheet: React.FC = () => <AbsoluteFill style={{ background: CREAM, fontFamily: FONT }}>
  {([["A", "Der Knubbel", "zwickt mit beiden Händen", ZwickiA, "#FFD45C"], ["B", "Die Klammer", "zwickt von Natur aus", ZwickiB, "#B7F0DC"], ["C", "Der Blitz", "der Schmerz, der einschießt", ZwickiC, "#BBD5FF"]] as [string, string, string, React.FC<Body>, string][]).map(([k, name, sub, Z, bg], i) => <div key={k} style={{ position: "absolute", left: 40 + i * 620, top: 40, width: 600, height: 920, borderRadius: 40, background: bg, textAlign: "center", color: NAVY }}>
    <svg width={600} height={700}><g transform="translate(300 248) scale(0.98)"><Z mood="grin" /></g><g transform="translate(160 578) scale(0.5)"><Z mood="sly" look={[0.9, 0.1]} pinch={1} env={0.1} /></g><g transform="translate(440 578) scale(0.5)"><Z mood="oops" env={0.5} pinch={0} kick={0.6} /></g></svg>
    <div style={{ fontSize: 62, fontWeight: 900, letterSpacing: -2, marginTop: 14 }}>{k}: {name}</div><div style={{ fontSize: 34, fontWeight: 600, marginTop: 10 }}>{sub}</div></div>)}
</AbsoluteFill>;

/* opening of the joints episode + end card with the note */
const END = 2.3, TOTAL = 8.4;
export const ZWICKI_FRAMES = Math.round(TOTAL * FPS);
const cyc = (v: number) => { const hits = [0.0, 0.62, 1.24, 1.8]; let last = -9; for (const h of hits) if (v >= h - 0.1) last = h - 0.1; return v - last; };
/* the name the viewers see; the code keeps the working name Zwicki */
export const TITLE = "ZWICKBERT ERKLÄRT";
export const NOTE = ["Allgemeine Information, kein Ersatz für eine Untersuchung oder Behandlung.", "Starke, neue oder anhaltende Beschwerden bitte ärztlich abklären lassen."];
export const ZwickiOpening: React.FC<{ guides?: boolean }> = ({ guides }) => {
  const frame = useCurrentFrame(), v = frame / FPS - VO, env = mouth[frame - Math.round(VO * FPS)] ?? 0;
  const c = cyc(v), yank = Math.max(0, 1 - c / 0.32), out = ramp(v, END - 0.3, END, Easing.in(Easing.quad)), e = ramp(v, END - 0.05, END + 0.35);
  const tip: P2 = [-86 - yank * 30, -92 + yank * 20], HX = 694, HY = 1150, HS = 2.8, tw: P2 = [HX + tip[0] * HS, HY + tip[1] * HS];
  const zx = 236 - yank * 26, zy = tw[1] + 262 + yank * 16, rot = Math.sin(v * 7) * 4 - yank * 8, ZS = 1.02;
  const rr = (-rot * Math.PI) / 180, loc = (p: P2): P2 => { const x = (p[0] - zx) / ZS, y = (p[1] - zy) / ZS; return [x * Math.cos(rr) - y * Math.sin(rr), x * Math.sin(rr) + y * Math.cos(rr)]; };
  const lines = [`M-53 -24 L${tip[0]} ${tip[1]}`, "M-18 -34 L-22 -134", "M18 -34 L21 -142", "M54 -26 L66 -112", "M-50 50 L-92 22"];
  return <AbsoluteFill style={{ background: SUN, fontFamily: FONT, overflow: "hidden" }}>
    <Audio loop src={staticFile("full-music.mp3")} volume={0.16} />
    <Sequence from={Math.round(VO * FPS)} durationInFrames={57}><Audio src={staticFile("frage-vo.mp3")} /></Sequence>
    {[0.0, 0.62, 1.24, 1.8].map((s, i) => <Sequence key={s} from={Math.round((s + VO - 0.1) * FPS)} durationInFrames={11}><Audio src={staticFile("sfx-crack.wav")} volume={i ? 0.26 : 0.36} /></Sequence>)}
    <Sequence from={Math.round((END + VO) * FPS)}><Audio src={staticFile("sfx-ding.mp3")} volume={0.4} /></Sequence>
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g transform={`translate(540 1060) rotate(${v * 5})`}>{[...Array(12)].map((_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 0 L-190 -1700 H190 Z" fill={SUN_D} opacity={0.75} />)}</g>
      <g transform={`translate(0 ${out * 1500})`}>
        <g transform={`translate(${HX} ${HY}) scale(${HS}) rotate(${Math.sin(v * 30) * yank * 1.6})`} strokeLinecap="round" fill="none">
          <rect x={-56} y={40} width={112} height={420} fill={SKIN} stroke={LINE} strokeWidth={10} />
          {lines.map((d) => <path key={d} d={d} stroke={LINE} strokeWidth={42} />)}<rect x={-76} y={-46} width={152} height={144} rx={46} fill={SKIN} stroke={LINE} strokeWidth={10} />
          {lines.map((d) => <path key={"f" + d} d={d} stroke={SKIN} strokeWidth={32} />)}<rect x={-71} y={-41} width={142} height={134} rx={42} fill={SKIN} /><rect x={-51} y={60} width={102} height={400} fill={SKIN} />
          <path d="M-34 22 Q0 40 38 20" stroke="#D99C74" strokeWidth={5} /></g>
        {[-80, -48, -16, 16, 48].map((a, i) => { const q = Math.min(1, c / 0.4), x = Math.sin((a * Math.PI) / 180), y = -Math.cos((a * Math.PI) / 180), r = 78 + q * 46; return <path key={a} d={`M${tw[0] + x * r} ${tw[1] + y * r} l${x * 56} ${y * 56}`} stroke={i % 2 ? "#fff" : CORAL_D} strokeWidth={17} strokeLinecap="round" opacity={1 - q} />; })}
        <g transform={`translate(${zx} ${zy}) rotate(${rot}) scale(${ZS})`}><ZwickiA v={v} hang env={env} mood="sly" look={[0.15, 0.1]} pinch={0.55} kick={Math.sin(v * 11)} hands={[loc([tw[0] - 34, tw[1] + 46]), loc([tw[0] + 26, tw[1] + 84])]} /></g>
      </g>
      {e > 0 && <g transform={`translate(540 ${828 + (1 - e) * 900})`}><g transform={`scale(1.22) rotate(${Math.sin(v * 3) * 3})`}><ZwickiA v={v} mood="grin" look={[0, 0.1]} blink={v > 4.4 && v < 4.52} hands={[[-196, -64], [190 + Math.sin(v * 9) * 10, -96]]} pinch={0.5 + 0.5 * Math.sin(v * 9)} /></g></g>}
    </svg>
    <div style={{ position: "absolute", left: 65, right: 65, top: 300, textAlign: "center", color: NAVY, opacity: 1 - out }}>
      <span style={{ display: "inline-block", background: CORAL_D, color: "#fff", fontWeight: 800, fontSize: 36, padding: "6px 26px", borderRadius: 30 }}>{TITLE}</span>
      <div style={{ fontSize: 58, fontWeight: 700, marginTop: 14, lineHeight: 1.15 }}>Warum <b style={{ fontSize: 78, fontWeight: 900, letterSpacing: -2 }}>knacken</b> deine</div>
      <div style={{ fontSize: 150, fontWeight: 900, letterSpacing: -6, lineHeight: 1 }}>GELENKE?</div></div>
    <div style={{ position: "absolute", left: 65, right: 65, top: 296, textAlign: "center", color: NAVY, opacity: e }}><div style={{ fontSize: 118, fontWeight: 900, letterSpacing: -5, lineHeight: 1, whiteSpace: "nowrap" }}>Warum<br />zwickt’s?</div></div>
    <div style={{ position: "absolute", left: 145, width: 790, top: 1140, background: "#fff", border: `7px solid ${LINE}`, borderRadius: 34, padding: "22px 30px", color: NAVY, boxSizing: "border-box", transform: `scale(${pop(v, END + 0.3, 14)})`, fontSize: 34, lineHeight: 1.26, fontWeight: 600 }}><b style={{ fontWeight: 900, color: CORAL_D }}>Gut zu wissen: </b>{NOTE[0]} {NOTE[1]}</div>
    {guides && <><div style={{ position: "absolute", left: 65, right: 65, top: 269, bottom: 480, outline: "3px dashed blue" }} /><div style={{ position: "absolute", left: 940, right: 0, top: 900, bottom: 200, outline: "3px dashed red" }} /></>}
  </AbsoluteFill>;
};
