import "../fonts";
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Wolli as WolliA } from "../r01/Dunkel";
import { Wolli as WolliB } from "../r12/Dunkel";

/* Entwuerfe: fuenf verschiedene Startbilder (Standbilder). Wolli immer in der Seriengroesse, Text in der Safe Zone. */
const RED = "#ED2937", LIME = "#B0D724", INK = "#031124";
const MO = "Montserrat, sans-serif", AN = "Anton, sans-serif";
const SH = "0 6px 26px rgba(0,8,24,.9)";
const Figur: React.FC<{ x: number; y: number; t: number; frame?: number; sorge?: boolean }> = ({ x, y, t, frame = 0, sorge }) => {
  const W = sorge ? WolliB : WolliA;
  return <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><g transform={`translate(${x - 430} ${y - 1020})`}><W t={t} frame={frame} /></g></svg>;
};
const Bg: React.FC = () => <Img src={staticFile("bg-v2.jpg")} style={{ position: "absolute", width: 1080, height: 1920 }} />;
const Ana: React.FC<{ n: string; style?: React.CSSProperties }> = ({ n, style }) => <Img src={staticFile(`anat${n}.png`)} style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, ...style }} />;
const Pille: React.FC<{ x: number; y: number; rot?: number }> = ({ x, y, rot = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `rotate(${rot}deg)`, fontFamily: MO, fontWeight: 900, lineHeight: 1.15 }}>
    <div style={{ background: RED, color: "#fff", fontSize: 66, padding: "10px 32px", borderRadius: 24, width: "max-content" }}>4 TIPPS</div>
    <div style={{ background: "#fff", color: INK, fontSize: 36, fontWeight: 800, padding: "8px 26px", borderRadius: 20, width: "max-content", marginTop: -8, marginLeft: 26 }}>für den Alltag</div>
  </div>
);

/* Riesenwort: volle Farbe, Anatomie rechts wie in den anderen Startbildern */
const Riese: React.FC<{ text: string; y: number; farbe: string; hoch?: number; breite?: number }> = ({ text, y, farbe, hoch = 1.5, breite = 853 }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, filter: "drop-shadow(0 8px 26px rgba(0,8,24,.85))" }}>
    <text transform={`translate(65 ${y}) scale(1 ${hoch})`} textLength={breite} lengthAdjust="spacingAndGlyphs" fill={farbe} style={{ fontFamily: AN, fontSize: 314 * breite / 853 * 6 / text.length }}>{text}</text>
  </svg>
);
export const StartWortA: React.FC = () => (
  <AbsoluteFill><Bg /><Ana n="12" style={{ transform: "translate(110px,0)" }} />
    <Riese text="RÜCKEN" y={705} farbe="#fff" hoch={1.25} /><Riese text="SCHMERZEN?" y={868} farbe={RED} hoch={1.0} breite={700} />
    <Figur x={285} y={1032} t={4.3} /><Pille x={65} y={1288} />
  </AbsoluteFill>
);
export const StartWortB: React.FC = () => (
  <AbsoluteFill><Bg />
    <Riese text="RÜCKEN" y={790} farbe={RED} /><Ana n="12" style={{ transform: "translate(235px,0)", filter: "drop-shadow(-14px 6px 22px rgba(0,8,24,.8))" }} />
    <div style={{ position: "absolute", left: 65, top: 820, fontFamily: MO, fontWeight: 900, fontSize: 74, letterSpacing: -2, color: "#fff", textShadow: SH }}>TUT WEH?</div>
    <Figur x={300} y={1080} t={4.3} /><Pille x={440} y={1262} rot={-3} />
  </AbsoluteFill>
);
export const StartWortC: React.FC = () => (
  <AbsoluteFill><Bg /><Ana n="12" style={{ transform: "translate(200px,0)" }} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, filter: "drop-shadow(0 8px 26px rgba(0,8,24,.85))" }}>
      <text transform="translate(378 1435) rotate(-90)" textLength={1160} lengthAdjust="spacingAndGlyphs" fill="#fff" style={{ fontFamily: AN, fontSize: 280 }}>RÜCKEN</text>
    </svg>
    <div style={{ position: "absolute", left: 410, top: 283, fontFamily: AN, fontSize: 104, lineHeight: 1.12, color: RED, textShadow: SH }}>SCHMERZEN?</div>
    <Figur x={605} y={960} t={5.0} /><Pille x={430} y={1262} rot={-3} />
  </AbsoluteFill>
);

export const StartBlase: React.FC = () => (
  <AbsoluteFill><Bg /><Ana n="01" style={{ transform: "translate(60px,0)" }} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, filter: "drop-shadow(0 14px 34px rgba(0,8,24,.6))" }}>
      <path d="M125 290 H858 Q918 290 918 350 V640 Q918 700 858 700 H400 L318 800 L300 700 H125 Q65 700 65 640 V350 Q65 290 125 290 Z" fill="#fff" />
    </svg>
    <div style={{ position: "absolute", left: 110, top: 330, fontFamily: MO, fontWeight: 900, lineHeight: 1.02, letterSpacing: -3, color: INK }}>
      <div style={{ fontSize: 158 }}>AUTSCH,</div><div style={{ fontSize: 103, color: RED, marginTop: 24 }}>MEINE FERSE!</div>
    </div>
    <Figur x={300} y={960} t={1.0} sorge /><Pille x={65} y={1262} rot={-3} />
  </AbsoluteFill>
);

const F = { x: 545, y: 905, w: 370, h: 430 };
export const StartScan: React.FC = () => (
  <AbsoluteFill style={{ background: "#020b18" }}>
    <Ana n="03" style={{ filter: "grayscale(1) brightness(.75) contrast(1.25) sepia(1) hue-rotate(165deg) saturate(3.2)", opacity: 0.8 }} />
    <AbsoluteFill style={{ backgroundImage: "linear-gradient(rgba(70,190,255,.10) 2px, transparent 2px), linear-gradient(90deg, rgba(70,190,255,.10) 2px, transparent 2px)", backgroundSize: "90px 90px" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(2,11,24,.92) 0%, rgba(2,11,24,.85) 36%, rgba(2,11,24,0) 47%)" }} />
    <div style={{ position: "absolute", left: F.x, top: F.y, width: F.w, height: F.h, overflow: "hidden", background: "#06203c" }}><Ana n="03" style={{ left: -F.x, top: -F.y }} /></div>
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {[[F.x, F.y, 1, 1], [F.x + F.w, F.y, -1, 1], [F.x, F.y + F.h, 1, -1], [F.x + F.w, F.y + F.h, -1, -1]].map(([x, y, a, b], i) => <path key={i} d={`M${x} ${y + b * 80} V${y} H${x + a * 80}`} stroke={LIME} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />)}
      <rect x={F.x} y={1010} width={F.w} height={7} fill={LIME} /><rect x={F.x} y={930} width={F.w} height={80} fill={LIME} opacity={0.16} />
    </svg>
    <div style={{ position: "absolute", left: 65, top: 290, fontFamily: MO, color: "#fff" }}>
      <div style={{ fontSize: 40, fontWeight: 700, color: LIME }}>Scan: Brustwirbelsäule</div>
      <div style={{ fontSize: 176, fontWeight: 900, letterSpacing: -7, lineHeight: 1.02, marginTop: 12 }}>STEIFER<br /><span style={{ color: RED }}>RÜCKEN?</span></div>
    </div>
    <Figur x={285} y={1010} t={4.3} /><Pille x={65} y={1285} />
  </AbsoluteFill>
);

const Karte: React.FC<{ y: number; wer: string; text: string; farbe: string; zeit: string }> = ({ y, wer, text, farbe, zeit }) => (
  <div style={{ position: "absolute", left: 65, top: y, width: 853, boxSizing: "border-box", background: "rgba(240,246,255,.95)", borderRadius: 38, padding: "20px 30px", display: "flex", gap: 24, alignItems: "center", boxShadow: "0 12px 30px rgba(0,8,24,.5)", fontFamily: MO, color: INK }}>
    <div style={{ width: 88, height: 88, borderRadius: 24, background: farbe, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 58, color: "#fff" }}>{farbe === RED ? "!" : <svg width="60" height="50"><circle cx="17" cy="14" r="6" fill={INK} /><circle cx="43" cy="14" r="6" fill={INK} /><path d="M14 28 H46 Q44 46 30 46 Q16 46 14 28Z" fill={INK} /></svg>}</div>
    <div style={{ flex: 1 }}><div style={{ display: "flex", justifyContent: "space-between", fontSize: 31, fontWeight: 700 }}><span>{wer}</span><span style={{ opacity: 0.6 }}>{zeit}</span></div><div style={{ fontSize: 43, fontWeight: 800, letterSpacing: -1, marginTop: 4 }}>{text}</div></div>
  </div>
);
export const StartNachricht: React.FC = () => (
  <AbsoluteFill><Bg /><Ana n="02" />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(3,17,36,.75) 0%, rgba(3,17,36,.55) 40%, rgba(3,17,36,0) 55%)" }} />
    <div style={{ position: "absolute", left: 65, width: 853, top: 275, textAlign: "center", fontFamily: MO, fontWeight: 700, fontSize: 190, lineHeight: 1, letterSpacing: -6, color: "#fff", textShadow: SH }}>06:45</div>
    <Karte y={500} wer="Deine Achillessehne" zeit="jetzt" text="Guten Morgen! Ich zwicke." farbe={RED} />
    <Karte y={655} wer="Deine Achillessehne" zeit="jetzt" text="Auf der Treppe auch." farbe={RED} />
    <Figur x={335} y={1000} t={3.3} />
    <Karte y={1275} wer="Wolli" zeit="jetzt" text="Ich hab da 4 Tipps für dich." farbe={LIME} />
  </AbsoluteFill>
);

export const StartNah: React.FC = () => (
  <AbsoluteFill><Bg /><Ana n="11" style={{ transformOrigin: "0 0", transform: "translate(620px,830px) scale(1.75) translate(-643px,-1100px)" }} />
    <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(3,17,36,.95) 0%, rgba(3,17,36,.8) 27%, rgba(3,17,36,0) 38%)" }} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <path d="M392 800 C400 640 800 610 868 780 C920 930 740 1010 580 990 C430 970 370 890 410 770 C425 735 450 705 490 685" fill="none" stroke="#fff" strokeWidth={15} strokeLinecap="round" />
    </svg>
    <div style={{ position: "absolute", left: 65, top: 300, fontFamily: AN, color: "#fff", lineHeight: 1.12, whiteSpace: "nowrap", textShadow: SH }}>
      <span style={{ fontSize: 142 }}>TUT&apos;S </span><span style={{ fontSize: 142, color: RED }}>HIER</span><span style={{ fontSize: 142 }}> WEH?</span>
    </div>
    <Figur x={285} y={1165} t={4.3} /><Pille x={572} y={1262} rot={-3} />
  </AbsoluteFill>
);
