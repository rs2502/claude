import "./fonts";
import React from "react";
import { AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame } from "remotion";
import mouth from "./mouth-02.json";
import words from "./words-02.json";

/* =====================================================================
   VORLAGE für jedes neue Wolli-Reel (finale Version, festgelegt 15.12.2026)
   Kopieren nach src/Reel<NN>Dark.tsx und NUR diese Stellen anpassen:
   1. START (Hook-Wort + Objekt der Unterzeile)  2. imports mouth/words (<NN>)
   3. POSES (Gesten auf die Wortzeiten)  4. SCENES (Texte + Zeiten)  5. KEY (Untertitel-Schlüsselwörter)
   6. pops  7. "anat-<NN>.png" + Platzierung (rote Stelle frei neben Wolli)  8. "vo-<NN>.mp3"
   9. Zeitpunkt des Schlusses: at(<Zeit von „Dein“ in „Dein Team …“>) überall dort, wo jetzt at(31.32) steht
   Hat der Kunde ein eigenes Startbild geschickt: Cover wie in src/reels/Reel01Dark.tsx (Bild ohne Wolli + sprechender Wolli).
   ===================================================================== */
const START = { word: "ACHILLES-", object: "deine Achillessehne" };
const FPS = 30, VO = 0.4, END = 36;
/* master layout: Reels safe zone (top 269, bottom 480, right 162, left 65 px) and fixed slots */
const SAFE = { l: 65, r: 1080 - 162, t: 269, b: 1920 - 480 };
const SLOT = { tag: 290, intro: 370, head: 450, info: 800, caption: 1352 };
// the scene plan was written against the first recording; ANCHORS map its word times onto the du-form recording
const ANCHORS: [number, number][] = [[-1, -1], [60, 60]]; // timings below are written directly against this reel's recording
const M = (x: number) => interpolate(x, ANCHORS.map((a) => a[0]), ANCHORS.map((a) => a[1]));
const Minv = (x: number) => interpolate(x, ANCHORS.map((a) => a[1]), ANCHORS.map((a) => a[0]));
const RED = "#ED2937", INK = "#fff", FONT = "Montserrat, sans-serif";
const LIME = "#B0D724", LINE = "#0b0b0b", TONGUE = "#EF4E48"; // from the Wolli reference (wolli-ref.png)
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.out(Easing.cubic);
const at = (s: number) => M(s) + VO; // plan time -> video time
const pop = (t: number, delay = 0, damping = 11) => spring({ frame: (t - delay) * FPS, fps: FPS, config: { damping, stiffness: 170 } });

/* ================= Wolli ================= */
type Pose = { l1: number; l2: number; r1: number; r2: number; lean: number; crouch: number };
const P: Record<string, Pose> = {
  idle: { l1: 20, l2: 10, r1: 20, r2: 10, lean: 0, crouch: 0 },
  side: { l1: 25, l2: 10, r1: 70, r2: 120, lean: -6, crouch: 0 },
  four: { l1: 25, l2: 10, r1: 160, r2: 0, lean: 0, crouch: 0 },
  open: { l1: 115, l2: 0, r1: 115, r2: 0, lean: 0, crouch: 0 },
  wave: { l1: 150, l2: 40, r1: 25, r2: 10, lean: 0, crouch: 0 },
  waveR: { l1: 20, l2: 15, r1: 105, r2: 70, lean: -5, crouch: 0 }, // upper arm out, forearm and hand up
  march: { l1: 30, l2: 30, r1: 30, r2: 30, lean: 0, crouch: 0 },
  jump: { l1: 150, l2: 0, r1: 150, r2: 0, lean: 0, crouch: 0 },
  squat: { l1: -15, l2: -70, r1: -15, r2: -70, lean: 0, crouch: 1 },
  lift: { l1: -15, l2: -70, r1: -15, r2: -70, lean: 0, crouch: 0 },
  sway: { l1: 35, l2: 10, r1: 35, r2: 10, lean: 0, crouch: 0 },
  flex: { l1: 95, l2: -110, r1: 95, r2: -110, lean: 0, crouch: 0 },
  point: { l1: 25, l2: 10, r1: 100, r2: -8, lean: 4, crouch: 0 },
  thumb: { l1: 25, l2: 10, r1: 60, r2: -100, lean: 0, crouch: 0 },
};
// [voice time, pose]
const POSES: [number, keyof typeof P][] = [
  [-0.4, "thumb"], [1.95, "idle"], [2.7, "four"], [3.4, "open"], [4.2, "point"],
  [5.85, "idle"], [6.8, "squat"], [8.3, "point"], [9.5, "sway"], [10.9, "idle"],
  [12.7, "march"], [14.9, "idle"], [15.4, "point"], [16.6, "idle"],
  [18.2, "open"], [18.9, "jump"], [19.5, "idle"], [20.6, "point"], [22.1, "thumb"], [23.1, "idle"],
  [24.1, "flex"], [25.7, "jump"], [26.4, "idle"], [26.9, "jump"], [27.6, "thumb"],
  [28.4, "open"], [29.7, "wave"], [31.1, "waveR"],
];
const poseAt = (vt: number): Pose => {
  let i = 0;
  while (i < POSES.length - 1 && POSES[i + 1][0] <= vt) i++;
  const a = P[POSES[i][1]], nxt = POSES[i + 1];
  if (!nxt) return a;
  // blend into the next pose during the last 0.22 s before it
  const k = interpolate(vt, [nxt[0] - 0.22, nxt[0]], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const b = P[nxt[1]];
  const m = (x: keyof Pose) => a[x] + (b[x] - a[x]) * k;
  return { l1: m("l1"), l2: m("l2"), r1: m("r1"), r2: m("r2"), lean: m("lean"), crouch: m("crouch") };
};
const active = (vt: number, name: string) => {
  let i = 0;
  while (i < POSES.length - 1 && POSES[i + 1][0] <= vt) i++;
  return POSES[i][1] === name;
};
const BLINKS = [1.4, 4.4, 7.0, 10.2, 13.0, 16.4, 19.6, 22.0, 25.2, 28.4, 31.8];
const WORRY: [number, number][] = [];

const endK = (t: number) => interpolate(t, [at(31.32) - 0.4, at(31.32) + 0.3], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });

const limb = (x: number, y: number, a1: number, a2: number, l1: number, l2: number, side: 1 | -1) => {
  const r = (d: number) => (d * Math.PI) / 180;
  const ex = x + side * Math.sin(r(a1)) * l1, ey = y + Math.cos(r(a1)) * l1;
  return { ex, ey, hx: ex + side * Math.sin(r(a1 + a2)) * l2, hy: ey + Math.cos(r(a1 + a2)) * l2 };
};

export const Wolli: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  const vt = Minv(t - VO); // Wolli's gesture plan runs on plan time
  const p = poseAt(vt);
  const env = (mouth as number[])[frame - Math.round(VO * FPS)] ?? 0;
  const talking = env > 0.07;
  const W = 280, H = 280;
  const marching = active(vt, "march");
  const swaying = active(vt, "sway");
  const flexing = active(vt, "flex");
  const waving = active(vt, "wave");
  const jumping = active(vt, "jump");
  const lifting = false; // no box in this reel
  const step = marching ? Math.sin(vt * 9) : 0;
  const jumpStart = [...POSES].reverse().find((p) => p[1] === "jump" && p[0] <= vt)?.[0] ?? 0;
  const hop = (jumping ? Math.sin(Math.min(1, (vt - jumpStart) / 0.45) * Math.PI) * 120 : 0) + Math.abs(step) * 10 + Math.sin(t * 2.2) * 3;
  const lean = p.lean + (swaying ? Math.sin(vt * 4) * 11 : 0);
  const crouch = p.crouch * 60;
  const wave = waving ? Math.sin(vt * 20) * 18 : 0;
  const pump = flexing ? Math.sin(vt * 7) * 14 : 0;
  const armSwing = marching ? step * 30 : 0;
  const L = limb(-W / 2 + 6, 20, p.l1 + wave + armSwing - pump, p.l2 + pump * 2, 78, 70, -1);
  const waveR = active(vt, "waveR") ? Math.sin(vt * 9) * 14 : 0;
  const R = limb(W / 2 - 6, 20, p.r1 - armSwing - pump, p.r2 + pump * 2 + waveR, 78, 70, 1);
  const blink = BLINKS.some((b) => vt > b && vt < b + 0.12);
  const worried = WORRY.some(([a, b]) => vt > a && vt < b);
  const legLen = 120 - crouch * 0.9;
  return (
    <g transform={`translate(${430 + 80 * endK(t)} ${1020 + 295 * endK(t) - hop + crouch}) scale(${0.92 + 0.2 * endK(t)}) rotate(${lean})`}>
      {[-55, 55].map((x, i) => {
        const lift = marching ? Math.max(0, i ? step : -step) * 40 : 0;
        const spread = p.crouch * (i ? 30 : -30);
        const d = `M${x} ${H / 2 - 10} Q${x + spread * 1.6} ${H / 2 + legLen / 2 - lift / 2} ${x + spread} ${H / 2 + legLen - lift}`;
        return (
          <g key={i}>
            <path d={d} stroke={LINE} strokeWidth={34} fill="none" strokeLinecap="round" />
            <path d={d} stroke={LIME} strokeWidth={20} fill="none" strokeLinecap="round" />
            <ellipse cx={x + spread + (i ? 20 : -20)} cy={H / 2 + legLen + 6 - lift} rx={34} ry={16} fill={LIME} stroke={LINE} strokeWidth={8} />
          </g>
        );
      })}
      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={62} fill={LIME} stroke={LINE} strokeWidth={9} />
      {/* box for the lifting tip, held close to the body */}
      {lifting && (
        <g transform={`translate(0 ${100 + p.crouch * 10})`}>
          <rect x={-95} y={-30} width={190} height={130} rx={10} fill="#C98B4E" stroke={LINE} strokeWidth={9} />
          <path d="M-95 5 H95 M-20 -30 V5 M20 -30 V5" stroke={LINE} strokeWidth={6} />
        </g>
      )}
      {[L, R].map((a, i) => {
        const sx = i ? W / 2 - 6 : -W / 2 + 6;
        const d = `M${sx} 20 L${a.ex} ${a.ey} L${a.hx} ${a.hy}`;
        const fourUp = i === 1 && active(vt, "four");
        const pointing = i === 1 && active(vt, "point");
        const thumbing = i === 1 && active(vt, "thumb");
        return (
          <g key={i}>
            <path d={d} stroke={LINE} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d={d} stroke={LIME} strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            {fourUp && [-18, -6, 6, 18].map((fx) => (
              <g key={fx}>
                <path d={`M${a.hx + fx} ${a.hy - 8} L${a.hx + fx * 1.3} ${a.hy - 44}`} stroke={LINE} strokeWidth={16} strokeLinecap="round" />
                <path d={`M${a.hx + fx} ${a.hy - 8} L${a.hx + fx * 1.3} ${a.hy - 44}`} stroke={LIME} strokeWidth={5} strokeLinecap="round" />
              </g>
            ))}
            {(pointing || thumbing) && (
              <g>
                <path d={pointing ? `M${a.hx + 6} ${a.hy - 2} l42 -8` : `M${a.hx} ${a.hy - 8} l0 -40`} stroke={LINE} strokeWidth={16} strokeLinecap="round" />
                <path d={pointing ? `M${a.hx + 6} ${a.hy - 2} l42 -8` : `M${a.hx} ${a.hy - 8} l0 -40`} stroke={LIME} strokeWidth={5} strokeLinecap="round" />
              </g>
            )}
            {!fourUp && <circle cx={a.hx + (i ? -12 : 12)} cy={a.hy - 6} r={9} fill={LIME} stroke={LINE} strokeWidth={6} />}
            <circle cx={a.hx} cy={a.hy} r={20} fill={LIME} stroke={LINE} strokeWidth={7} />
          </g>
        );
      })}
      {[-42, 42].map((x, i) => (blink
        ? <path key={i} d={`M${x - 13} -20 Q${x} -12 ${x + 13} -20`} stroke={LINE} strokeWidth={7} fill="none" strokeLinecap="round" />
        : <circle key={i} cx={x} cy={-20} r={worried ? 10 : 12} fill={LINE} />))}
      {worried && !talking ? (
        <path d="M-20 48 Q0 36 20 48" stroke={LINE} strokeWidth={8} fill="none" strokeLinecap="round" />
      ) : (() => {
        const open = talking ? 14 + env * 30 : 22; // depth of the smile
        const half = talking ? 30 + env * 6 : 32;
        return (
          <g transform="translate(0 30)">
            <path d={`M${-half} 0 L${half} 0 Q${half - 2} ${open * 1.25} 0 ${open * 1.25} Q${-half + 2} ${open * 1.25} ${-half} 0 Z`} fill={LINE} stroke={LINE} strokeWidth={4} strokeLinejoin="round" />
            <ellipse cx={0} cy={open * 0.95} rx={half * 0.55} ry={Math.max(4, open * 0.3)} fill={TONGUE} />
          </g>
        );
      })()}
    </g>
  );
};

/* the world: background, glow, Wolli */
const Stage: React.FC<{ t: number; frame: number; withWolli?: boolean }> = ({ t, frame, withWolli = true }) => (
  <AbsoluteFill>
    <Img src={staticFile("bg-v2.jpg")} style={{ width: 1080, height: 1920 }} />
    <Img src={staticFile("anat-02.png")} style={{ position: "absolute", left: 60 + 1000 * interpolate(t, [at(31.32) - 0.4, at(31.32) + 0.2], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) }), top: 0, width: 1080, height: 1920 }} />
    {withWolli && <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><Wolli t={t} frame={frame} /></svg>}
  </AbsoluteFill>
);
const WolliOnly: React.FC<{ t: number; frame: number }> = ({ t, frame }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}><Wolli t={t} frame={frame} /></svg>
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
      color: "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 38, padding: "10px 24px", borderRadius: 16 }}>{text}</div>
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
  { ...S(1.95, 5.84), cam: ONE,
    back: (t) => <><Big t={t} text="4 TIPPS" y={SLOT.head} size={150} delay={rel(1.95, 2.72)} /><Big t={t} text="IM ALLTAG" y={H2(150)} size={130} color={RED} circle delay={rel(1.95, 4.64)} /></>,
    front: (t) => <Label t={t} text="für deine Sehne" x={SAFE.l} y={SLOT.intro} delay={rel(1.95, 3.96)} /> },
  { ...S(5.84, 8.26), cam: ONE,
    back: (t) => <Big t={t} text="WADE DEHNEN" y={SLOT.head} size={150} color={RED} circle delay={rel(5.84, 6.8)} />,
    front: (t) => <><Tag t={t} text="TIPP 1" /><Label t={t} text="dehne deine" x={SAFE.l} y={SLOT.intro} delay={rel(5.84, 6.8)} /></> },
  { ...S(8.26, 11.78), cam: ONE,
    back: (t) => <><Big t={t} text="AN DER WAND" y={SLOT.head} size={130} delay={rel(8.26, 8.64)} /><Big t={t} text="SANFT DEHNEN" y={H2(110)} size={120} color={RED} circle delay={rel(8.26, 9.84)} /></>,
    front: (t) => <><Tag t={t} text="TIPP 1" /><Label t={t} text="lehn dich" x={SAFE.l} y={SLOT.intro} delay={0.05} /><Info t={t} text="ohne zu wippen" delay={rel(8.26, 10.56)} /></> },
  { ...S(11.78, 17.4), cam: ONE,
    back: (t) => <><Big t={t} text="BELASTUNG" y={SLOT.head} size={140} delay={rel(11.78, 13.36)} /><Big t={t} text="LANGSAM" y={H2(120)} size={130} color={RED} circle delay={rel(11.78, 13.92)} /></>,
    front: (t) => <><Tag t={t} text="TIPP 2" /><Label t={t} text="steigere die" x={SAFE.l} y={SLOT.intro} delay={rel(11.78, 12.76)} /><Info t={t} text="nach Pausen nicht zu viel" delay={rel(11.78, 15.44)} /></> },
  { ...S(17.4, 23.14), cam: ONE,
    back: (t) => <><Big t={t} text="GEDÄMPFTE SCHUHE" y={SLOT.head} size={120} delay={rel(17.4, 18.88)} /><Big t={t} text="LEICHTER ABSATZ" y={H2(100)} size={120} color={RED} circle delay={rel(17.4, 20.32)} /></>,
    front: (t) => <><Tag t={t} text="TIPP 3" /><Label t={t} text="trag gut" x={SAFE.l} y={SLOT.intro} delay={rel(17.4, 18.24)} /><Info t={t} text="entlastet die Sehne" delay={rel(17.4, 21.84)} /></> },
  { ...S(23.14, 28.36), cam: ONE,
    back: (t) => <><Big t={t} text="WADEN KRÄFTIGEN" y={SLOT.head} size={120} delay={rel(23.14, 24.08)} /><Big t={t} text="LANGSAM ABSENKEN" y={H2(100)} size={120} color={RED} circle delay={rel(23.14, 25.68)} /></>,
    front: (t) => <><Tag t={t} text="TIPP 4" /><Label t={t} text="kräftige deine" x={SAFE.l} y={SLOT.intro} delay={rel(23.14, 24.08)} /><Info t={t} text="von den Zehenspitzen" delay={rel(23.14, 26.96)} /></> },
  { from: at(28.36), to: END, cam: ONE,
    back: (t) => {
      const logoAt = rel(28.36, 31.32);
      const out = interpolate(t, [logoAt - 0.2, logoAt], [1, 0], clamp);
      const lp = interpolate(t, [logoAt, logoAt + 0.5], [0, 1], { ...clamp, easing: ease });
      return <>
        <div style={{ opacity: out }}><Big t={t} text="WIR HELFEN" y={SLOT.head} size={140} delay={rel(28.36, 29.68)} /><Big t={t} text="GERNE WEITER" y={H2(120)} size={120} color={RED} circle delay={rel(28.36, 30.32)} /></div>
        <Img src={staticFile("logo-white.png")} style={{ position: "absolute", left: 247, top: 292, width: 584, opacity: lp, transform: `scale(${0.9 + 0.1 * lp})`,
          filter: "drop-shadow(0 6px 20px rgba(0,0,0,.5))" }} />
        <div style={{ position: "absolute", left: 143, width: 794, top: 797, height: 129, display: "flex", transform: `scale(${pop(t, logoAt + 0.6, 10)})` }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, background: LIME, color: "#031124", fontFamily: FONT, fontWeight: 800, fontSize: 76, width: "100%", height: "100%", justifyContent: "center", borderRadius: 34, boxShadow: "0 12px 30px rgba(0,0,0,.35)" }}>
            <svg width="62" height="62" viewBox="0 0 24 24" fill="none" stroke="#031124" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" /></svg>
            04252 9384343
          </div>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 962, textAlign: "center", fontFamily: FONT, fontWeight: 800, fontSize: 66, color: "#fff",
          opacity: interpolate(t, [logoAt + 1.0, logoAt + 1.3], [0, 1], clamp), transform: `translateY(${interpolate(t, [logoAt + 1.0, logoAt + 1.3], [16, 0], clamp)}px)` }}>Jetzt Termin vereinbaren</div>
        <div style={{ position: "absolute", left: 260, width: 560, top: 1575, height: 120, borderRadius: "50%", opacity: lp,
          background: "radial-gradient(ellipse at center, rgba(63,169,255,.55) 0%, rgba(63,169,255,0) 70%)" }} />
      </>;
    },
    front: (t) => <div style={{ opacity: interpolate(t, [rel(28.36, 31.32) - 0.2, rel(28.36, 31.32)], [1, 0], clamp) }}><Label t={t} text="bei anhaltenden Beschwerden" x={SAFE.l} y={SLOT.intro} delay={0.1} /></div> },
];
const COVER_END = at(1.95);

/* ================= first frame: the cover rebuilt on the full-bleed stage ================= */
export const CoverType: React.FC<{ children: React.ReactNode; style: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ position: "absolute", fontFamily: "OpenSansItalic, sans-serif", fontStyle: "italic", fontWeight: 800, lineHeight: 1, transform: "rotate(-4deg)", transformOrigin: "left center",
    textShadow: "0 6px 22px rgba(0,8,24,.75)", ...style }}>{children}</div>
);
const Cover: React.FC<{ t: number; frame: number }> = ({ t, frame }) => {
  // first frame in the style of the customer's Fersen start design (start-01-entwurf.png)
  const out = interpolate(t, [COVER_END - 0.3, COVER_END], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const IT: React.CSSProperties = { position: "absolute", fontFamily: "OpenSansItalic, sans-serif", fontStyle: "italic", fontWeight: 800, lineHeight: 1, textShadow: "0 6px 22px rgba(0,8,24,.75)" };
  return (
    <AbsoluteFill>
      <Stage t={t} frame={frame} withWolli={false} />
      <AbsoluteFill style={{ opacity: 1 - out, filter: out ? `blur(${out * 14}px)` : undefined, transform: `scale(${1 + 0.2 * out})`, transformOrigin: "600px 1000px" }}>
        <div style={{ ...IT, left: 66, top: 322, fontSize: 150, color: "#fff", transform: "rotate(-3deg)" }}>{START.word}</div>
        <div style={{ ...IT, left: 58, top: 458, fontSize: 132, color: RED, transform: "rotate(-3deg)" }}>SCHMERZEN?</div>
        <svg width="520" height="60" viewBox="0 0 520 60" style={{ position: "absolute", left: 70, top: 600 }}>
          <path d="M6 44 C140 26 330 14 512 10 L508 24 C330 30 150 42 12 56 Z" fill={RED} />
        </svg>
        <div style={{ ...IT, left: 72, top: 678, fontSize: 64, color: "#fff", lineHeight: 1.16, fontWeight: 700 }}>So entlastest du<br />{START.object}<br /><span style={{ color: LIME, fontWeight: 800 }}>im Alltag</span></div>
        {/* thumbs-up Wolli with little rays, like the design */}
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <g transform={`translate(300 1090) scale(${0.59 / 0.92}) translate(-430 -1020)`}><Wolli t={t} frame={frame} /></g>
          {[[-30, 0], [0, 0], [30, 0]].map((_, i) => <path key={i} d={`M${420 + i * 26} ${985 - (i === 1 ? 14 : 0)} l${i === 0 ? -6 : i === 1 ? 2 : 10} -30`} stroke="#fff" strokeWidth="7" strokeLinecap="round" />)}
          {[0, 1, 2].map((i) => <path key={"g" + i} d={`M${62 + i * 30} ${1290 - (i === 1 ? 16 : 0)} l${i === 0 ? -10 : i === 1 ? -2 : 8} -34`} stroke={LIME} strokeWidth="8" strokeLinecap="round" />)}
        </svg>
        {/* 4 TIPPS badge + "für den Alltag" pill + lime underline */}
        <div style={{ position: "absolute", left: 82, top: 1295, width: 486, height: 168, background: RED, borderRadius: 30, transform: "rotate(-3deg)", boxShadow: "0 12px 30px rgba(0,0,0,.35)",
          display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "OpenSansItalic, sans-serif", fontStyle: "italic", fontWeight: 800, lineHeight: 1, fontSize: 118, color: "#fff", textShadow: "none" }}>4 TIPPS</div>
        <div style={{ position: "absolute", left: 132, top: 1425, width: 476, height: 112, background: "#fff", borderRadius: 56, transform: "rotate(-3deg)", boxShadow: "0 10px 26px rgba(0,0,0,.3)",
          display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "OpenSansItalic, sans-serif", fontStyle: "italic", fontWeight: 800, fontSize: 60, color: "#031124" }}>für den Alltag</div>
        <svg width="320" height="30" viewBox="0 0 320 30" style={{ position: "absolute", left: 265, top: 1532 }}>
          <path d="M4 20 C100 8 220 6 316 8 L314 16 C220 16 110 22 8 28 Z" fill={LIME} />
        </svg>
      </AbsoluteFill>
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
const KEY = /^(Achilles|Sehne|Wade|Wand|sanft|wippen|Belastung|langsam|Pause|Schuhe|Absatz|Waden|Zehenspitzen|Wolters|vier|Tipps)/i;
const Captions: React.FC<{ t: number }> = ({ t }) => {
  if (t > at(31.32) - 0.1) return null; // the end frame belongs to logo, number and Wolli
  const vt = t - VO;
  const chunk = CHUNKS.find((c, i) => vt >= c[0][1] - 0.05 && vt < (CHUNKS[i + 1]?.[0][1] ?? c[c.length - 1][2] + 0.6) - 0.05);
  if (!chunk) return null;
  const cIn = pop(vt, chunk[0][1] - 0.05, 12);
  return (
    <div style={{ position: "absolute", left: SAFE.l, width: SAFE.r - SAFE.l, top: SLOT.caption, background: "rgba(3,17,36,.62)", borderRadius: 22, padding: "8px 6px", boxSizing: "border-box", display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "6px 18px",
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

/* ================= sound ================= */
const SceneStarts = SCENES.map((s) => s.from);
const Soundtrack: React.FC = () => {
  const f = (s: number) => Math.round(s * FPS);
  const pops = [at(5.84), at(10.56), at(11.78), at(15.44), at(17.4), at(21.84), at(23.14), at(26.96)];
  return <>
    <Audio src={staticFile("music-36.mp3")} volume={(fr) => 0.16 * interpolate(fr, [Math.round((END - 1.2) * FPS), Math.round(END * FPS)], [1, 0], clamp)} />
    <Sequence from={f(VO)}><Audio src={staticFile("vo-02.mp3")} /></Sequence>
    {[COVER_END - 0.3, ...SceneStarts.slice(1).map((s) => s - 0.15)].map((s) => <Sequence key={"w" + s} from={f(s)} durationInFrames={20}><Audio src={staticFile("sfx-whoosh.mp3")} volume={0.18} /></Sequence>)}
    {pops.map((s) => <Sequence key={"p" + s} from={f(s)} durationInFrames={16}><Audio src={staticFile("sfx-pop.mp3")} volume={0.4} /></Sequence>)}
    <Sequence from={f(at(31.32))} durationInFrames={16}><Audio src={staticFile("sfx-ding.mp3")} volume={0.5} /></Sequence>
  </>;
};

export const Reel02Dark: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  if (t < COVER_END) return <><Soundtrack /><Cover t={t} frame={frame} /></>;
  const idx = Math.max(0, SCENES.findIndex((s) => t >= s.from && t < s.to));
  const sc = SCENES[idx];
  const st = t - sc.from;
  const zoom = 1 + 0.03 * interpolate(st, [0, sc.to - sc.from], [0, 1], clamp);
  const blur = interpolate(st, [0, 0.2], [20, 0], { ...clamp, easing: ease });
  const kick = interpolate(st, [0, 0.25], [0.04, 0], { ...clamp, easing: ease });
  const layer: React.CSSProperties = { transform: `translate(${sc.cam.tx}px, ${sc.cam.ty}px) scale(${sc.cam.s * zoom + kick})`, transformOrigin: "430px 1100px", filter: blur ? `blur(${blur}px)` : undefined };
  return (
    <AbsoluteFill style={{ background: "#00102a" }}>
      <Soundtrack />
      <AbsoluteFill style={layer}><Stage t={t} frame={frame} withWolli={false} /></AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(0,8,24,.55) 0%, rgba(0,8,24,0) 40%)" }} />
      <AbsoluteFill style={{ filter: blur ? `blur(${blur}px)` : undefined }}>{sc.back(st)}</AbsoluteFill>
      {/* end frame: the customer's design (logo, number, line, light) with the talking Wolli on top */}
      <AbsoluteFill style={{ opacity: interpolate(t, [at(31.32) - 0.25, at(31.32) + 0.15], [0, 1], clamp) }}>
        <Img src={staticFile("ende-01-leer.png")} style={{ width: 1080, height: 1920 }} />
      </AbsoluteFill>
      <AbsoluteFill style={layer}><WolliOnly t={t} frame={frame} /></AbsoluteFill>
      <AbsoluteFill style={{ filter: blur ? `blur(${blur}px)` : undefined }}>{sc.front(st)}</AbsoluteFill>
      <Captions t={t} />
    </AbsoluteFill>
  );
};
