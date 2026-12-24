import "./fonts";
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import words from "./full-words.json";

const FPS = 30, VO = 0.4, END = 34;
/* master layout: Reels safe zone (top 269, bottom 480, right 162, left 65 px) and fixed slots */
const SAFE = { l: 65, r: 1080 - 162, t: 269, b: 1920 - 480 };
const SLOT = { tag: 290, intro: 370, head: 450, info: 734, caption: 1362 };
// the scene plan was written against the first recording; ANCHORS map its word times onto the du-form recording
const ANCHORS: [number, number][] = [[-1, -1], [0.149, 0.2], [1.92, 1.92], [2.48, 2.48], [3.36, 3.36], [3.84, 3.92], [4.92, 5.0], [5.733, 5.813], [6.373, 6.293], [7.28, 7.24], [7.76, 7.52], [8.4, 8.16], [8.88, 8.64], [9.52, 9.16], [9.76, 9.48], [10.68, 10.32], [11.68, 11.28], [12.24, 11.52], [12.96, 12.36], [13.36, 12.64], [13.88, 13.16], [14.24, 13.48], [14.96, 14.24], [15.52, 14.72], [16.08, 15.24], [16.96, 16.04], [17.84, 16.88], [18.4, 17.28], [19.28, 18.24], [20.6, 19.52], [21.28, 20.24], [22.36, 21.24], [23.2, 22.08], [23.92, 22.72], [24.4, 23.2], [25.68, 24.4], [26.48, 25.36], [27.36, 26.08], [27.56, 26.28], [28.64, 27.44], [29.36, 28.08], [29.6, 28.36], [30.36, 29.08], [31.04, 29.84], [31.88, 30.64], [32.16, 30.88], [32.96, 31.68], [40, 38.72]];
const M = (x: number) => interpolate(x, ANCHORS.map((a) => a[0]), ANCHORS.map((a) => a[1]));
const Minv = (x: number) => interpolate(x, ANCHORS.map((a) => a[1]), ANCHORS.map((a) => a[0]));
const RED = "#ED2937", INK = "#fff", FONT = "Montserrat, sans-serif";
const LIME = "#B0D724", LINE = "#0b0b0b", TONGUE = "#EF4E48"; // from the Wolli reference (wolli-ref.png)
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);
const at = (s: number) => M(s) + VO; // plan time -> video time
const pop = (t: number, delay = 0, damping = 11) => spring({ frame: (t - delay) * FPS, fps: FPS, config: { damping, stiffness: 170 } });

/* ================= Wolf: vorab in 3D gerenderte Bilder (3d/wolf-reel.js) =================
   855 px Feld, Füße bei y = 1338, Mitte x = 268: in jeder Szene mindestens 40 px Abstand zur Wirbelsäule.
   Am Schluss geht er zur Bildmitte und 54 px tiefer (Abstand zur Telefonnummer). */
const Wolf: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const go = interpolate(t, [at(30.36) - 0.45, at(30.36) + 0.5], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  return <Img src={staticFile(`wolf/${String(frame).padStart(4, "0")}.png`)} style={{ position: "absolute", width: 855, height: 855, top: 616 + 54 * go, left: 268 - 427.5 + 272 * go }} />;
};

/* the world: background, glow, Wolli */
const Stage: React.FC<{ t: number; frame: number; withWolli?: boolean }> = ({ t, frame, withWolli = true }) => (
  <AbsoluteFill>
    <Img src={staticFile("bg-v2.jpg")} style={{ width: 1080, height: 1920 }} />
    <Img src={staticFile("spine-v2.png")} style={{ position: "absolute", left: 1000 * interpolate(t, [at(30.36) - 0.4, at(30.36) + 0.2], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) }), top: 0, width: 1080, height: 1920 }} />
    {withWolli && <Wolf t={t} frame={frame} />}
  </AbsoluteFill>
);
const WolliOnly: React.FC<{ t: number; frame: number }> = ({ t, frame }) => (
  <Wolf t={t} frame={frame} />
);

/* ================= typography blocks ================= */
const Label: React.FC<{ t: number; text: string; x: number; y: number; delay?: number }> = ({ t, text, x, y, delay = 0 }) => {
  const p = interpolate(t, [delay, delay + 0.25], [0, 1], { ...clamp, easing: ease });
  return (
    <div style={{ position: "absolute", left: x, top: y, display: "flex", alignItems: "center", gap: 16, opacity: p, transform: `translateY(${(1 - p) * 20}px)` }}>
      <div style={{ width: 8, height: 56 * p, background: RED, borderRadius: 4 }} />
      <span style={{ color: INK, fontFamily: FONT, fontSize: 50, fontWeight: 600 }}>{text}</span>
    </div>
  );
};
const Tag: React.FC<{ t: number; text: string }> = ({ t, text }) => (
  <div style={{ position: "absolute", left: SAFE.l, top: SLOT.tag, transform: `scale(${pop(t, 0.05, 12)})`, transformOrigin: "left center", background: RED, color: "#fff",
    fontFamily: FONT, fontWeight: 800, fontSize: 40, padding: "6px 24px", borderRadius: 30 }}>{text}</div>
);
const Info: React.FC<{ t: number; text: string; delay?: number }> = ({ t, text, delay = 0 }) => {
  const p = interpolate(t, [delay, delay + 0.25], [0, 1], { ...clamp, easing: ease });
  return (
    <div style={{ position: "absolute", left: SAFE.l, top: SLOT.info, opacity: p, transform: `translateY(${(1 - p) * 16}px)`, background: "rgba(3,17,36,.85)", border: "2px solid rgba(255,255,255,.25)",
      color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 32, padding: "7px 20px", borderRadius: 16 }}>{text}</div>
  );
};
const Big: React.FC<{ t: number; text: string; y: number; size: number; color?: string; delay?: number; circle?: boolean; strike?: number; dur?: number }> =
  ({ t, text, y, size: wanted, color = INK, delay = 0, circle, strike, dur = 0.3 }) => {
    const size = Math.min(wanted, (SAFE.r - SAFE.l) / (text.length * 0.76)); // always fits the safe width
    const n = Math.round(interpolate(t, [delay, delay + dur], [0, text.length], clamp));
    const blur = interpolate(t, [delay, delay + dur + 0.1], [10, 0], clamp);
    const draw = interpolate(t, [delay + dur, delay + dur + 0.45], [1, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) });
    const st = strike === undefined ? 0 : interpolate(t, [strike, strike + 0.3], [0, 1], { ...clamp, easing: ease });
    return (
      <div style={{ position: "absolute", left: SAFE.l, width: SAFE.r - SAFE.l, top: y, textAlign: "left" }}>
        <span style={{ display: "inline-block", whiteSpace: "nowrap", fontFamily: FONT, fontWeight: 900, fontSize: size, lineHeight: 1, letterSpacing: -size * 0.035, color, filter: `blur(${blur}px)`, position: "relative", textShadow: "0 4px 18px rgba(0,10,30,.85), 0 0 4px rgba(0,10,30,.6)" }}>
          {text.slice(0, n)}<span style={{ opacity: 0 }}>{text.slice(n)}</span>
          {circle && draw < 1 && (
            <svg viewBox="0 0 400 40" preserveAspectRatio="none" style={{ position: "absolute", left: "-2%", top: "100%", width: "104%", height: size * 0.28, clipPath: `inset(0 ${draw * 100}% 0 0)`, overflow: "visible" }}>
              <path d="M6 24 C110 12 260 10 394 16" fill="none" stroke={RED} strokeWidth={Math.max(10, size * 0.09)} strokeLinecap="round" vectorEffect="non-scaling-stroke" />
            </svg>
          )}
          {st > 0 && <span style={{ position: "absolute", left: -10, top: "48%", height: size * 0.12, width: `calc(${st * 100}% + 20px)`, background: RED, borderRadius: 8, transform: "rotate(-3deg)" }} />}
        </span>
      </div>
    );
  };
export const Doodle: React.FC<{ t: number; x: number; y: number; kind: "+" | "x" | "o"; delay?: number }> = ({ t, x, y, kind, delay = 0.2 }) => (
  <svg width="46" height="46" viewBox="0 0 46 46" style={{ position: "absolute", left: x, top: y, transform: `scale(${pop(t, delay, 8)}) rotate(${(kind === "x" ? 45 : 0) + t * 30}deg)` }}>
    {kind === "o" ? <circle cx="23" cy="23" r="15" fill="none" stroke={RED} strokeWidth="5" /> : <path d="M23 6V40M6 23H40" stroke={kind === "x" ? INK : RED} strokeWidth="6" strokeLinecap="round" />}
  </svg>
);

/* ================= scenes ================= */
type Cam = { s: number; tx: number; ty: number };
const ONE: Cam = { s: 1, tx: 0, ty: 0 }; // same size for Wolli in every scene

type Scene = { from: number; to: number; cam: Cam; back: (t: number) => React.ReactNode; front: (t: number) => React.ReactNode };
// scene times in video seconds; t inside = seconds since scene start
const S = (vFrom: number, vTo: number) => ({ from: at(vFrom), to: at(vTo) });
const rel = (sceneFromVoice: number, word: number) => M(word) - M(sceneFromVoice);

const H2 = (size: number) => SLOT.head + size + 10; // second headline line
const SCENES: Scene[] = [
  { ...S(1.2, 4.85), cam: ONE,
    back: (t) => <><Big t={t} text="4 TIPPS" y={SLOT.head} size={150} delay={rel(1.2, 1.92)} /><Big t={t} text="IM ALLTAG" y={H2(150)} size={130} color={RED} circle delay={rel(1.2, 3.68)} /></>,
    front: (t) => <Label t={t} text="für deinen Rücken" x={SAFE.l} y={SLOT.intro} delay={rel(1.2, 3.1)} /> },
  { ...S(4.85, 7.25), cam: ONE,
    back: (t) => <Big t={t} text="BEWEGUNG" y={SLOT.head} size={150} color={RED} circle delay={rel(4.85, 6.37)} />,
    front: (t) => <><Tag t={t} text="TIPP 1" /><Label t={t} text="Bleib in" x={SAFE.l} y={SLOT.intro} delay={rel(4.85, 5.73)} /></> },
  { ...S(7.25, 10.66), cam: ONE,
    back: (t) => <><Big t={t} text="AUFSTEHEN" y={SLOT.head} size={150} delay={rel(7.25, 8.3)} /><Big t={t} text="LANGES SITZEN" y={H2(120)} size={120} color={RED} delay={rel(7.25, 9.52)} strike={rel(7.25, 9.9)} /></>,
    front: (t) => <><Tag t={t} text="TIPP 1" /><Label t={t} text="regelmäßig" x={SAFE.l} y={SLOT.intro} delay={rel(7.25, 7.76)} /></> },
  { ...S(10.66, 16.92), cam: ONE,
    back: (t) => <><Big t={t} text="RICHTIG HEBEN" y={SLOT.head} size={120} delay={rel(10.66, 11.68)} /><Big t={t} text="NAH AM KÖRPER" y={H2(100)} size={110} color={RED} circle delay={rel(10.66, 13.88)} /></>,
    front: (t) => <><Tag t={t} text="TIPP 2" /><Label t={t} text="Heb" x={SAFE.l} y={SLOT.intro} delay={rel(10.66, 11.68)} /><Info t={t} text="Kraft aus den Beinen" delay={rel(10.66, 15.52)} /></> },
  { ...S(16.92, 22.34), cam: ONE,
    back: (t) => <><Big t={t} text="SITZPOSITION" y={SLOT.head} size={120} delay={rel(16.92, 19.28)} /><Big t={t} text="WECHSELN" y={H2(100)} size={130} color={RED} circle delay={rel(16.92, 17.84)} /></>,
    front: (t) => <><Tag t={t} text="TIPP 3" /><Label t={t} text="regelmäßig" x={SAFE.l} y={SLOT.intro} delay={rel(16.92, 18.4)} /><Info t={t} text="Dein Rücken braucht Abwechslung" delay={rel(16.92, 21.28)} /></> },
  { ...S(22.34, 27.32), cam: ONE,
    back: (t) => <><Big t={t} text="BAUCH & RÜCKEN" y={SLOT.head} size={110} delay={rel(22.34, 23.92)} /><Big t={t} text="STÄRKEN" y={H2(95)} size={140} color={RED} circle delay={rel(22.34, 23.2)} /></>,
    front: (t) => <><Tag t={t} text="TIPP 4" /><Label t={t} text="Muskulatur" x={SAFE.l} y={SLOT.intro} delay={rel(22.34, 24.4)} /><Info t={t} text="durch regelmäßiges Training" delay={rel(22.34, 26.48)} /></> },
  { from: at(27.32), to: END, cam: ONE,
    back: (t) => {
      const logoAt = rel(27.32, 30.36);
      const out = interpolate(t, [logoAt - 0.2, logoAt], [1, 0], clamp);
      const lp = interpolate(t, [logoAt, logoAt + 0.5], [0, 1], { ...clamp, easing: ease });
      return <>
        <div style={{ opacity: out }}><Big t={t} text="WIR HELFEN" y={SLOT.head} size={140} delay={rel(27.32, 28.64)} /><Big t={t} text="GERNE WEITER" y={H2(120)} size={120} color={RED} circle delay={rel(27.32, 29.36)} /></div>
        <Img src={staticFile("logo-white.png")} style={{ position: "absolute", left: (1080 - 560) / 2, top: SLOT.tag, width: 560, opacity: lp, transform: `scale(${0.9 + 0.1 * lp})`,
          filter: "drop-shadow(0 6px 20px rgba(0,0,0,.5))" }} />
        <div style={{ position: "absolute", left: 0, right: 0, top: 730, display: "flex", justifyContent: "center", transform: `scale(${pop(t, logoAt + 0.6, 10)})` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, background: LIME, color: "#031124", fontFamily: FONT, fontWeight: 800, fontSize: 54, padding: "16px 40px", borderRadius: 28, boxShadow: "0 12px 30px rgba(0,0,0,.35)" }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#031124" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>
            04252 9384343
          </div>
        </div>
      </>;
    },
    front: (t) => <div style={{ opacity: interpolate(t, [rel(27.32, 30.36) - 0.2, rel(27.32, 30.36)], [1, 0], clamp) }}><Label t={t} text="bei anhaltenden Beschwerden" x={SAFE.l} y={SLOT.intro} delay={0.1} /></div> },
];
const COVER_END = at(1.2);

/* ================= first frame: the cover rebuilt on the full-bleed stage ================= */
const CoverType: React.FC<{ children: React.ReactNode; style: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ position: "absolute", fontFamily: "OpenSansItalic, sans-serif", fontStyle: "italic", fontWeight: 800, lineHeight: 1, transform: "rotate(-4deg)", transformOrigin: "left center",
    textShadow: "0 6px 22px rgba(0,8,24,.75)", ...style }}>{children}</div>
);
const Cover: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const out = interpolate(t, [COVER_END - 0.3, COVER_END], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const slide = (d: number) => ({ opacity: 1 - out, transform: `rotate(-4deg) translateX(${-out * (300 + d)}px)` });
  return (
    <AbsoluteFill>
      <Stage t={t} frame={frame} />
      <CoverType style={{ left: 70, top: 300, fontSize: 150, color: "#fff", ...slide(0) }}>RÜCKEN-</CoverType>
      <CoverType style={{ left: 62, top: 455, fontSize: 128, color: RED, ...slide(60) }}>SCHMERZEN?</CoverType>
      <svg width="640" height="60" viewBox="0 0 640 60" style={{ position: "absolute", left: 80, top: 615, ...slide(120) }}>
        <path d="M6 40 C150 22 380 12 630 10 L626 24 C390 28 170 40 12 54 Z" fill={RED} />
      </svg>
      <CoverType style={{ left: 88, top: 668, fontSize: 50, color: "#fff", whiteSpace: "nowrap", lineHeight: 1.12, fontWeight: 700, ...slide(180) }}>So entlastest du<br />deinen Rücken im Alltag</CoverType>
      <div style={{ position: "absolute", left: 60, top: 1300, ...slide(40) }}>
        <svg width="560" height="140" viewBox="0 0 560 140" style={{ position: "absolute", left: 0, top: 0 }}>
          <path d="M18 30 L540 6 L528 36 L552 58 L534 82 L548 108 L30 132 L44 104 L8 86 L36 62 L4 44 Z" fill={RED} />
        </svg>
        <div style={{ position: "relative", width: 560, height: 140, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "OpenSansItalic, sans-serif", fontStyle: "italic", fontWeight: 800, fontSize: 96, color: "#fff" }}>4 TIPPS</div>
      </div>
    </AbsoluteFill>
  );
};

/* ================= kinetic captions ================= */
type Wd = [string, number, number];
const W_ALL = words as Wd[];
// chunks of up to 3 words, broken after sentence punctuation
const CHUNKS: Wd[][] = (() => {
  const out: Wd[][] = []; let cur: Wd[] = [];
  W_ALL.forEach((w) => { cur.push(w); if (cur.length === 3 || /[.:?!,]$/.test(w[0])) { out.push(cur); cur = []; } });
  if (cur.length) out.push(cur);
  return out;
})();
const KEY = /^(Rücken|Bewegung|Sitzen|richtig|Körper|Beine|Sitzposition|Abwechslung|Training|Rückenmuskulatur|Wolters|vier|Tipps)/i;
const Captions: React.FC<{ t: number }> = ({ t }) => {
  if (t > at(30.36) - 0.1) return null; // the end frame belongs to logo, number and Wolli
  const vt = t - VO;
  const chunk = CHUNKS.find((c, i) => vt >= c[0][1] - 0.05 && vt < (CHUNKS[i + 1]?.[0][1] ?? c[c.length - 1][2] + 0.6) - 0.05);
  if (!chunk) return null;
  const cIn = pop(vt, chunk[0][1] - 0.05, 12);
  return (
    <div style={{ position: "absolute", left: SAFE.l, width: SAFE.r - SAFE.l, top: SLOT.caption, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "6px 18px",
      transform: `translateY(${(1 - cIn) * 40}px) scale(${0.85 + 0.15 * cIn})`, opacity: Math.min(1, cIn * 1.4) }}>
      {chunk.map(([text, s0, s1], i) => {
        const on = vt >= s0 - 0.03 && vt < s1 + 0.05;
        const said = vt >= s0 - 0.03;
        const p = pop(vt, s0 - 0.03, 9);
        const key = KEY.test(text);
        return (
          <span key={i} style={{ position: "relative", display: "inline-block", fontFamily: FONT, fontWeight: 900, fontSize: 56, lineHeight: 1.1, letterSpacing: -1,
            color: on ? "#0b1020" : key && said ? RED : "#fff", transform: `scale(${said ? 0.92 + 0.16 * Math.min(p, 1.15) : 0.92}) rotate(${on ? (i % 2 ? 2 : -2) : 0}deg)`,
            opacity: said ? 1 : 0.45, textShadow: on ? "none" : "0 4px 0 rgba(0,0,0,.55), 0 0 18px rgba(0,0,0,.6)", padding: "0 10px", zIndex: on ? 2 : 1 }}>
            {on && <span style={{ position: "absolute", inset: "4px -2px", background: LIME, borderRadius: 14, zIndex: -1, transform: `scaleX(${Math.min(1, p)})`, boxShadow: "0 8px 0 rgba(0,0,0,.35)" }} />}
            {text}
          </span>
        );
      })}
    </div>
  );
};

export const WolfFull: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  if (t < COVER_END) return <Cover t={t} frame={frame} />;
  const idx = Math.max(0, SCENES.findIndex((s) => t >= s.from && t < s.to));
  const sc = SCENES[idx];
  const st = t - sc.from;
  const zoom = 1 + 0.03 * interpolate(st, [0, sc.to - sc.from], [0, 1], clamp);
  const blur = interpolate(st, [0, 0.2], [20, 0], { ...clamp, easing: ease });
  const kick = interpolate(st, [0, 0.25], [0.04, 0], { ...clamp, easing: ease });
  const layer: React.CSSProperties = { transform: `translate(${sc.cam.tx}px, ${sc.cam.ty}px) scale(${sc.cam.s * zoom + kick})`, transformOrigin: "430px 1100px", filter: blur ? `blur(${blur}px)` : undefined };
  return (
    <AbsoluteFill style={{ background: "#00102a" }}>
      <AbsoluteFill style={layer}><Stage t={t} frame={frame} withWolli={false} /></AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,8,24,.55) 0%, rgba(0,8,24,0) 40%)" }} />
      <AbsoluteFill style={{ filter: blur ? `blur(${blur}px)` : undefined }}>{sc.back(st)}</AbsoluteFill>
      <AbsoluteFill style={layer}><WolliOnly t={t} frame={frame} /></AbsoluteFill>
      <AbsoluteFill style={{ filter: blur ? `blur(${blur}px)` : undefined }}>{sc.front(st)}</AbsoluteFill>
      <Captions t={t} />
    </AbsoluteFill>
  );
};
