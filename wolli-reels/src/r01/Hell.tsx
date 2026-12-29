import "../fonts";
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import { MapEnd, PIN_AT } from "../MapEnd";
import { Wolli } from "./Dunkel";
import { ZoomThrough } from "../ZoomThrough";

/* Alternative cut: built scene by scene after the reference reel (light studio, giant words behind the subject,
   punch-ins with blur whips, icons, stickers, comment bar, loops back to frame one). Same voice and music. */
const FPS = 30, VO = 0.4, END = 34;
const RED = "#ED2937", INK = "#141414", BG = "#F3F1ED", FONT = "Montserrat, sans-serif";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);
const pop = (t: number, d = 0, damping = 10) => spring({ frame: (t - d) * FPS, fps: FPS, config: { damping, stiffness: 170 } });

/* ---------- building blocks ---------- */
const Giant: React.FC<{ t: number; at: number; text: string; y: number; color?: string; max?: number; quote?: boolean; ellipse?: boolean; italic?: boolean }> =
  ({ t, at, text, y, color = INK, max = 260, quote, ellipse, italic }) => {
    const shown = quote ? `“${text}”` : text;
    const size = Math.min(max, 900 / (shown.length * (italic ? 0.62 : 0.74))); // stays inside the frame
    const n = Math.round(interpolate(t, [at, at + 0.25], [0, shown.length], clamp));
    const blur = interpolate(t, [at, at + 0.3], [12, 0], clamp);
    const draw = interpolate(t, [at + 0.25, at + 0.7], [1, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) });
    if (t < at) return null;
    return (
      <div style={{ position: "absolute", left: 60, right: 60, top: y - size, textAlign: "center" }}>
        <span style={{ position: "relative", display: "inline-block", whiteSpace: "nowrap", fontFamily: FONT, fontWeight: 900, fontStyle: italic ? "italic" : "normal",
          fontSize: size, lineHeight: 1, letterSpacing: italic ? -2 : -size * 0.04, color, filter: `blur(${blur}px)` }}>
          {shown.slice(0, n)}<span style={{ opacity: 0 }}>{shown.slice(n)}</span>
          {ellipse && (
            <svg viewBox="0 0 400 120" preserveAspectRatio="none" style={{ position: "absolute", left: "-10%", top: "-62%", width: "120%", height: "224%", overflow: "visible" }}>
              <path d="M150 112 C60 110 6 90 8 60 C10 25 110 8 210 8 C320 8 396 30 394 62 C392 95 320 114 200 115 C150 115 110 112 92 106 M330 110 C352 118 366 128 368 142"
                fill="none" stroke={RED} strokeWidth={5} strokeLinecap="round" vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray={1} strokeDashoffset={draw} />
            </svg>
          )}
        </span>
      </div>
    );
  };
const Label: React.FC<{ t: number; at: number; text: string; y: number }> = ({ t, at, text, y }) => {
  const p = interpolate(t, [at, at + 0.2], [0, 1], { ...clamp, easing: ease });
  return (
    <div style={{ position: "absolute", left: 70, top: y, display: "flex", alignItems: "center", gap: 14, opacity: p }}>
      <div style={{ width: 7, height: 52 * p, background: RED, borderRadius: 3 }} />
      <span style={{ fontFamily: FONT, fontWeight: 600, fontSize: 50, color: INK }}>{text}</span>
    </div>
  );
};
const Pill: React.FC<{ t: number; at: number; text: string; x?: number; y: number }> = ({ t, at, text, x = 70, y }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `scale(${pop(t, at, 12)})`, transformOrigin: "left center", background: INK, color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 48, padding: "8px 30px", borderRadius: 40 }}>{text}</div>
);
const Sticker: React.FC<{ t: number; at: number; text: string; x: number; y: number; rot?: number; light?: boolean }> = ({ t, at, text, x, y, rot = -8, light }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `scale(${pop(t, at, 8)}) rotate(${rot}deg)`, background: light ? "#fff" : RED, color: light ? INK : "#fff", fontFamily: FONT,
    fontWeight: 900, fontSize: 50, padding: "8px 28px", borderRadius: 14, boxShadow: "0 10px 26px rgba(0,0,0,.18)" }}>{text}</div>
);
const Doodles: React.FC<{ t: number; seed: number }> = ({ t, seed }) => {
  const spots = [[90, 330], [960, 300], [110, 1180], [940, 1120], [520, 260], [80, 820]];
  return <>{spots.map(([x, y], i) => {
    if ((i + seed) % 2) return null;
    const kind = (i + seed) % 3;
    return <svg key={i} width="44" height="44" viewBox="0 0 44 44" style={{ position: "absolute", left: x, top: y, transform: `scale(${pop(t, 0.15 + i * 0.06, 7)}) rotate(${t * 40}deg)` }}>
      {kind === 0 ? <path d="M22 4V40M4 22H40" stroke={RED} strokeWidth="5" strokeLinecap="round" /> : kind === 1 ? <path d="M8 8L36 36M36 8L8 36" stroke={INK} strokeWidth="5" strokeLinecap="round" /> : <circle cx="22" cy="22" r="14" fill="none" stroke={RED} strokeWidth="4" />}
    </svg>;
  })}</>;
};
const Card: React.FC<{ t: number; at: number; x: number; y: number; w: number; h: number; rot: number; children: React.ReactNode; float?: number }> = ({ t, at, x, y, w, h, rot, children, float = 0 }) => {
  const s = pop(t, at, 12);
  return <div style={{ position: "absolute", left: x, top: y + Math.sin((t + float) * 2.4) * 8 + (1 - s) * 60, width: w, height: h, opacity: Math.min(1, s * 1.5), transform: `rotate(${rot}deg) scale(${0.7 + 0.3 * s})`,
    background: "#fff", borderRadius: 24, boxShadow: "0 16px 36px rgba(0,0,0,.16)", overflow: "hidden" }}>{children}</div>;
};
const Draw: React.FC<{ t: number; at: number; d: string; w?: number; color?: string }> = ({ t, at, d, w = 8, color = RED }) => (
  <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={interpolate(t, [at, at + 0.5], [1, 0], clamp)} />
);
const Trend: React.FC<{ t: number; at: number; x: number; y: number }> = ({ t, at, x, y }) => (
  <svg width="300" height="200" viewBox="0 0 300 200" style={{ position: "absolute", left: x, top: y }}>
    <Draw t={t} at={at} d="M10 180 L90 120 L140 150 L270 30" w={10} /><Draw t={t} at={at + 0.35} d="M215 30 L270 30 L270 85" w={10} />
  </svg>
);
const Heart: React.FC<{ t: number; at: number; x: number; y: number }> = ({ t, at, x, y }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 110, height: 110, borderRadius: 99, background: "#fff", boxShadow: "0 10px 26px rgba(0,0,0,.15)", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(t, at, 7)})` }}>
    <svg width="60" height="56" viewBox="0 0 24 22"><path d="M12 21s-9-5.6-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.4-9 12-9 12z" fill={RED} /></svg>
  </div>
);
const Avatars: React.FC<{ t: number; at: number; x: number; y: number }> = ({ t, at, x, y }) => (
  <div style={{ position: "absolute", left: x, top: y, display: "flex", transform: `scale(${pop(t, at)})`, transformOrigin: "left" }}>
    {["#C8ED00", "#F6B9A5", "#8FB4E8"].map((c, i) => <div key={i} style={{ width: 62, height: 62, borderRadius: 99, background: c, border: "4px solid " + BG, marginLeft: i ? -16 : 0 }} />)}
    <div style={{ width: 62, height: 62, borderRadius: 99, border: "3px solid " + INK, marginLeft: -8, fontFamily: FONT, fontSize: 40, display: "flex", alignItems: "center", justifyContent: "center", color: INK }}>+</div>
  </div>
);
// little pictograms for the cards
const Pic: React.FC<{ kind: "shoe" | "ball" | "pause" | "pulse" | "run" | "chair" | "sit" | "leg" | "lines"; t: number; at: number }> = ({ kind, t, at }) => (
  <svg viewBox="0 0 200 170" width="100%" height="100%">
    {kind === "pulse" && <><rect x="20" y="22" width="90" height="12" rx="6" fill="#e3e0da" /><rect x="20" y="44" width="60" height="12" rx="6" fill="#e3e0da" /><Draw t={t} at={at} d="M14 120 L60 120 L76 88 L98 150 L116 104 L186 104" /></>}
    {kind === "shoe" && <><Draw t={t} at={at} d="M30 120 L34 50 Q60 62 84 46 Q104 88 146 92 Q172 96 172 120 Z" color={INK} /><Draw t={t} at={at + 0.3} d="M24 136 L178 136 M88 72 L106 60 M104 84 L122 72" w={11} /></>}
    {kind === "ball" && <><Draw t={t} at={at} d="M30 60 Q80 40 120 64 Q160 84 174 60" color={INK} /><circle cx="100" cy="112" r="30" fill={RED} /><Draw t={t} at={at + 0.3} d="M20 150 L180 150" color={INK} /></>}
    {kind === "pause" && <><circle cx="100" cy="85" r="62" fill={RED} /><rect x="76" y="56" width="16" height="58" rx="6" fill="#fff" /><rect x="108" y="56" width="16" height="58" rx="6" fill="#fff" /></>}
    {kind === "run" && <><circle cx="110" cy="30" r="14" fill={RED} /><Draw t={t} at={at} d="M105 48 L90 95 L120 120 L110 160 M90 95 L60 130 M100 62 L140 80 M100 62 L70 55" color={INK} /></>}
    {kind === "chair" && <><Draw t={t} at={at} d="M60 40 L60 120 L140 120 M60 90 L140 90 L140 150 M60 120 L60 150" color={INK} /><Draw t={t} at={at + 0.3} d="M40 30 L160 150 M160 30 L40 150" w={12} /></>}
    {kind === "sit" && <><circle cx="80" cy="35" r="14" fill={RED} /><Draw t={t} at={at} d="M80 52 L90 100 L140 100 L140 150 M85 70 L120 85 M50 60 L50 150 M50 110 L150 110" color={INK} /></>}
    {kind === "leg" && <><Draw t={t} at={at} d="M70 20 C60 60 100 80 90 120 L130 150 M120 20 C130 60 120 90 110 110" color={INK} /><Draw t={t} at={at + 0.3} d="M140 40 L170 25 M145 60 L180 60" w={6} /></>}
    {kind === "lines" && <>{[0, 1, 2].map((i) => <rect key={i} x="24" y={40 + i * 34} width={interpolate(t, [at + i * 0.1, at + 0.4 + i * 0.1], [0, [150, 100, 130][i]], clamp)} height="16" rx="8" fill={i === 1 ? RED : INK} />)}</>}
  </svg>
);

/* ---------- camera: wide and punch-in, Wolli as the big subject ---------- */
type Shot = "wide" | "close" | "end";
const SHOT = { wide: { s: 1.05, x: 330, y: 1110 }, close: { s: 1.22, x: 400, y: 1140 }, end: { s: 1.05, x: 540, y: 1110 } }; // head top stays near y 900
const Subject: React.FC<{ t: number; frame: number; shot: Shot; k: number }> = ({ t, frame, shot, k }) => {
  const c = SHOT[shot];
  const s = c.s * (1 + 0.03 * k);
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g transform={`translate(${c.x} ${c.y}) scale(${s / 0.92}) translate(-430 -1020)`}><Wolli t={t} frame={frame} /></g>
    </svg>
  );
};

type Scene = { v0: number; v1: number; shot: Shot; back: (t: number) => React.ReactNode; front: (t: number) => React.ReactNode };
// times are voice seconds; inside a scene, `t` is voice seconds too (absolute) so cues read like the transcript
const SCENES: Scene[] = [
  { v0: -0.4, v1: 1.3, shot: "wide",
    back: () => null, // the word FERSEN is drawn by ZoomThrough below
    front: (t) => <><Label t={t} at={-0.4} text="Hast du" y={540} />
      <div style={{ position: "absolute", right: 60, top: 470, fontFamily: FONT, fontWeight: 900, fontStyle: "italic", fontSize: 96, color: INK, transform: `rotate(-4deg) scale(${pop(t, -0.25, 9)})` }}>schmerzen?</div>
      <Card t={t} at={-0.3} x={70} y={190} w={230} h={190} rot={-8}><Pic kind="pulse" t={t} at={0} /></Card><Doodles t={t} seed={0} /></> },
  { v0: 1.3, v1: 5.0, shot: "wide",
    back: (t) => <><Giant t={t} at={2.0} text="4 TIPPS" y={640} max={240} /><Giant t={t} at={4.0} text="ALLTAG" y={880} color={RED} quote ellipse max={190} /></>,
    front: (t) => <><Avatars t={t} at={1.6} x={70} y={230} /><Sticker t={t} at={3.1} text="für dich." x={720} y={230} rot={6} /><Doodles t={t} seed={1} /></> },
  { v0: 5.0, v1: 7.1, shot: "close",
    back: (t) => <Giant t={t} at={6.7} text="SCHUHE" y={870} color={RED} />,
    front: (t) => <><Pill t={t} at={5.05} text={t < 5.95 ? "Erstens" : "trag bequeme"} y={590} /><Sticker t={t} at={5.5} text="TIPP 1" x={70} y={420} rot={-10} />
      <Card t={t} at={6.1} x={770} y={370} w={230} h={190} rot={8}><Pic kind="shoe" t={t} at={6.2} /></Card><Doodles t={t} seed={2} /></> },
  { v0: 7.1, v1: 8.38, shot: "wide",
    back: (t) => <Giant t={t} at={7.6} text="DÄMPFUNG" y={870} />,
    front: (t) => <><Label t={t} at={7.15} text="mit guter" y={620} /><Trend t={t} at={7.8} x={60} y={330} /><Heart t={t} at={7.95} x={880} y={360} /></> },
  { v0: 8.38, v1: 10.3, shot: "close",
    back: (t) => <Giant t={t} at={9.12} text="LANGE STEHST" y={880} color={RED} quote ellipse max={150} />,
    front: (t) => <><Pill t={t} at={8.42} text="vor allem, wenn du" y={660} /><Doodles t={t} seed={3} /></> },
  { v0: 10.3, v1: 12.28, shot: "wide",
    back: (t) => <><Giant t={t} at={11.22} text="DEHNE" y={640} max={240} /><Giant t={t} at={11.58} text="REGELMÄSSIG" y={880} color={RED} quote ellipse max={150} /></>,
    front: (t) => <><Sticker t={t} at={10.4} text="TIPP 2" x={70} y={250} rot={-6} /><Doodles t={t} seed={5} /></> },
  { v0: 12.28, v1: 14.42, shot: "close",
    back: (t) => <><Giant t={t} at={12.5} text="WADEN" y={640} max={210} /><Giant t={t} at={13.3} text="FÜSSE" y={880} color={RED} quote ellipse max={190} /></>,
    front: (t) => <><Pill t={t} at={12.32} text="deine" y={340} /><Card t={t} at={12.8} x={780} y={250} w={220} h={190} rot={7}><Pic kind="leg" t={t} at={12.9} /></Card><Doodles t={t} seed={5} /></> },
  { v0: 14.42, v1: 16.68, shot: "wide",
    back: (t) => <Giant t={t} at={16.2} text="LOCKER" y={870} color={RED} max={300} />,
    front: (t) => <><Sticker t={t} at={14.5} text="TIPP 3" x={70} y={330} rot={-6} /><Label t={t} at={15.25} text="roll deine Fußsohle" y={580} /><Doodles t={t} seed={7} /></> },
  { v0: 16.68, v1: 18.04, shot: "close",
    back: (t) => <Giant t={t} at={17.4} text="BALL" y={870} max={330} />,
    front: (t) => <><Pill t={t} at={16.72} text="über einen kleinen" y={500} /><Card t={t} at={17.3} x={780} y={270} w={220} h={190} rot={7}><Pic kind="ball" t={t} at={17.35} /></Card></> },
  { v0: 18.04, v1: 20.08, shot: "wide",
    back: (t) => <Giant t={t} at={19.2} text="SOFA" y={870} color={RED} max={330} />,
    front: (t) => <><Label t={t} at={18.1} text="zum Beispiel" y={440} />
      <div style={{ position: "absolute", right: 60, top: 490, fontFamily: FONT, fontWeight: 900, fontStyle: "italic", fontSize: 84, color: INK, transform: `rotate(-4deg) scale(${pop(t, 18.6, 9)})` }}>abends auf dem</div><Heart t={t} at={19.4} x={880} y={330} /><Doodles t={t} seed={7} /></> },
  { v0: 20.08, v1: 22.9, shot: "wide",
    back: (t) => <><Giant t={t} at={20.9} text="STEIGERE" y={640} max={230} /><Giant t={t} at={22.18} text="LANGSAM" y={880} color={RED} quote ellipse max={170} /></>,
    front: (t) => <><Sticker t={t} at={20.18} text="TIPP 4" x={70} y={330} rot={-6} /><Trend t={t} at={21.7} x={640} y={250} /><Doodles t={t} seed={5} /></> },
  { v0: 22.9, v1: 25.4, shot: "close",
    back: (t) => <Giant t={t} at={24.5} text="PAUSEN" y={870} color={RED} />,
    front: (t) => <><Pill t={t} at={23.1} text="gönn deinen Füßen" y={590} /><Sticker t={t} at={24.04} text="zwischendurch" x={70} y={420} rot={-5} />
      <Card t={t} at={24.4} x={790} y={350} w={210} h={180} rot={8}><Pic kind="pause" t={t} at={24.4} /></Card></> },
  { v0: 25.4, v1: 28.3, shot: "wide",
    back: (t) => <><Giant t={t} at={26.7} text="WIR HELFEN" y={640} max={200} /><Giant t={t} at={27.3} text="GERNE" y={880} color={RED} quote ellipse max={200} /></>,
    front: (t) => <><Label t={t} at={25.5} text="bei anhaltenden Beschwerden" y={400} /><Doodles t={t} seed={8} /></> },
  { v0: 28.3, v1: 33.0, shot: "end",
    back: (t) => <>
      <Img src={staticFile("logo-dark.png")} style={{ position: "absolute", left: 230, top: 260, width: 620, opacity: interpolate(t, [28.4, 28.8], [0, 1], clamp), transform: `scale(${0.9 + 0.1 * pop(t, 28.4, 12)})` }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 760, display: "flex", justifyContent: "center", transform: `scale(${pop(t, 30.2, 10)})` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 22, background: "#B6F700", color: "#0b1020", fontFamily: FONT, fontWeight: 800, fontSize: 58, padding: "20px 44px", borderRadius: 30, boxShadow: "0 12px 30px rgba(0,0,0,.15)" }}>
          <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="#0b1020" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>
          04252 9384343
        </div>
      </div>
    </>,
    front: (t) => {
      const word = "Therapie und Sport Wolters";
      const typed = word.slice(0, Math.max(0, Math.floor((t - 29.12) / 0.045)));
      const sentAt = 29.12 + word.length * 0.045 + 0.25;
      const reply = "Am Bürgerpark 6, Bruchhausen-Vilsen";
      const rt = reply.slice(0, Math.max(0, Math.floor((t - sentAt - 0.2) / 0.02)));
      const inn = pop(t, 28.8, 14);
      const sent = t > sentAt;
      return <div style={{ position: "absolute", left: 70, right: 70, top: 1440, transform: `translateY(${(1 - inn) * 200}px)`, opacity: inn }}>
        {rt.length > 0 && <div style={{ display: "inline-flex", gap: 14, alignItems: "center", background: "#fff", color: INK, fontFamily: FONT, fontSize: 38, fontWeight: 600, padding: "12px 26px", borderRadius: 30, marginBottom: 18, marginLeft: 20, boxShadow: "0 8px 20px rgba(0,0,0,.1)" }}>
          {rt}{rt.length === reply.length && <div style={{ width: 42, height: 42, borderRadius: 99, background: RED, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, transform: `scale(${pop(t, sentAt + 0.2 + reply.length * 0.02, 7)})` }}>✓</div>}</div>}
        <div style={{ display: "flex", alignItems: "center", gap: 22, background: "#fff", borderRadius: 70, padding: "18px 22px", boxShadow: "0 14px 40px rgba(0,0,0,.15)" }}>
          <div style={{ width: 66, height: 66, borderRadius: 99, background: RED, opacity: 0.85 }} />
          <div style={{ flex: 1, whiteSpace: "nowrap", fontFamily: FONT, fontSize: 42, fontWeight: 600, color: INK }}>{typed}<span style={{ opacity: Math.floor(t * 2.5) % 2 ? 0 : 1, color: RED }}>|</span></div>
          <div style={{ width: 82, height: 82, borderRadius: 99, background: RED, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 38, transform: `scale(${sent ? 1 + 0.25 * Math.max(0, 1 - (t - sentAt) * 4) : 1})` }}>{sent ? "" : "➤"}</div>
        </div>
      </div>;
    } },
];

const ZOOM_FROM = 0.72, ZOOM_TO = 1.3; // voice seconds: the camera flies through "FERSEN"
const MAP_FROM = 28.3; // voice second of "Dein Team"
const spotZoom = (v: number) => interpolate(v, [ZOOM_FROM, ZOOM_TO + 0.45], [2.2, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const Studio: React.FC<{ v: number }> = ({ v }) => <>
  <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 55% at 50% 45%, #ffffff 0%, #F3F1ED 55%, #E6E2DB 100%)" }} />
  <Img src={staticFile("r01/anatomie.png")} style={{ position: "absolute", left: 1000 * interpolate(v, [28.1, 28.7], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) }), top: 0, width: 1080, height: 1920, opacity: 0.95 }} />
</>;

export const Hell01: React.FC = () => {
  const frame = useCurrentFrame();
  const sec = frame / FPS;
  const loop = sec >= 33.0 + VO; // last second: back to frame one so the reel loops
  const v = loop ? 0.6 : sec - VO;
  const idx = loop ? 0 : Math.max(0, SCENES.findIndex((s) => v >= s.v0 && v < s.v1));
  const sc = SCENES[idx];
  const since = loop ? sec - (33.0 + VO) : v - sc.v0;
  const blur = (idx === 0 && !loop) || idx === 1 ? 0 : interpolate(since, [0, 0.18], [22, 0], { ...clamp, easing: ease });
  const k = interpolate(v, [sc.v0, sc.v1], [0, 1], clamp);
  const f = (s: number) => Math.round(s * FPS);
  const stageStyle: React.CSSProperties = { filter: blur ? `blur(${blur}px)` : undefined, transform: `scale(${1 + interpolate(since, [0, 0.22], [idx === 1 || (idx === 0 && !loop) ? 0 : 0.06, 0], clamp)})` };
  return (
    <AbsoluteFill style={{ background: BG }}>
      <Audio src={staticFile("full-music.mp3")} volume={(fr) => 0.16 * interpolate(fr, [f(END - 1.2), f(END)], [1, 0], clamp)} />
      <Sequence from={f(VO)}><Audio src={staticFile("r01/vo.mp3")} /></Sequence>
      {SCENES.slice(1).map((s) => <Sequence key={s.v0} from={f(s.v0 + VO - 0.12)} durationInFrames={20}><Audio src={staticFile("sfx-whoosh.mp3")} volume={0.1} /></Sequence>)}
      <Sequence from={f(33.0 + VO - 0.12)} durationInFrames={20}><Audio src={staticFile("sfx-whoosh.mp3")} volume={0.1} /></Sequence>
      <Sequence from={f(29.12 + VO + 26 * 0.045 + 0.25)} durationInFrames={16}><Audio src={staticFile("sfx-ding.mp3")} volume={0.5} /></Sequence>
      <Sequence from={f(MAP_FROM + VO + PIN_AT)} durationInFrames={16}><Audio src={staticFile("sfx-pop.mp3")} volume={0.4} /></Sequence>
      <AbsoluteFill style={stageStyle}>
        {/* soft studio light + the spine as anatomical backdrop, cropped on the right */}
        <AbsoluteFill style={{ transform: `translateX(${interpolate(v, [ZOOM_FROM, ZOOM_TO], [-560, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) })}px) scale(${spotZoom(v)})`, transformOrigin: "791px 1161px" }}><Studio v={v} /></AbsoluteFill>
        {!loop && <MapEnd t={v - MAP_FROM} theme="light" />}
        {idx === 0 && <ZoomThrough
          p={interpolate(v, [ZOOM_FROM, ZOOM_TO], [0, 1], clamp)}
          word={{ text: "FERSEN", x: 540, y: 837, size: 202.7, color: RED, family: FONT, weight: 900, anchor: "middle", letterSpacing: -8.1, focus: [831, 740] }}
          wall={<Studio v={v} />}
          extras={sc.front(v)}
        />}
        {sc.back(v)}
        <Subject t={sec} frame={frame} shot={sc.shot} k={k} />
        {idx > 0 && sc.front(v)}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
