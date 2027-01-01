import React from "react";
import { AbsoluteFill, Easing, interpolate, spring } from "remotion";

/* Startbilder der Serie, pro Reel ein anderes (Plan im README). Alle gleich aufgebaut:
   `anatomie` = Hintergrund + Anatomie in der Lage der ersten Tipp-Szene, `wolli(x, y)` = der sprechende Wolli des Reels,
   `t` = Videosekunde, `ende` = Videosekunde, in der die erste Tipp-Szene uebernimmt.
   Bild 0 ist schon lesbar. In den letzten 0,4 s raeumt das Startbild ab und Wolli geht an seinen Serienplatz (430, 1020). */
export const WOLLI_PLATZ: [number, number] = [430, 1020];
type Props = { t: number; ende: number; anatomie: (dx: number) => React.ReactNode; wolli: (x: number, y: number) => React.ReactNode };
const RED = "#ED2937", LIME = "#B0D724", INK = "#031124", MO = "Montserrat, sans-serif", AN = "Anton, sans-serif";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = (t: number, from: number, damping = 12) => spring({ frame: (t - from) * 30, fps: 30, config: { damping, stiffness: 170 } });
const weg = (t: number, ende: number) => interpolate(t, [ende - 0.4, ende], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
const gang = (k: number, x: number, y: number): [number, number] => [x + (WOLLI_PLATZ[0] - x) * k, y + (WOLLI_PLATZ[1] - y) * k];
// derselbe dunkle Verlauf oben wie in den Tipp-Szenen, damit der Uebergang nicht springt
const Verlauf: React.FC<{ k: number }> = ({ k }) => <AbsoluteFill style={{ opacity: k, background: "linear-gradient(180deg, rgba(0,8,24,.55) 0%, rgba(0,8,24,0) 40%)" }} />;

const Pille: React.FC<{ x: number; y: number; k: number; t: number }> = ({ x, y, k, t }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `translateY(${k * 260}px) rotate(-3deg) scale(${1 + 0.05 * Math.sin(Math.min(1, t / 0.5) * Math.PI)})`, opacity: 1 - k, fontFamily: MO, fontWeight: 900, lineHeight: 1.15 }}>
    <div style={{ background: RED, color: "#fff", fontSize: 66, padding: "8px 32px", borderRadius: 24, width: "max-content" }}>4 TIPPS</div>
    <div style={{ background: "#fff", color: INK, fontSize: 36, fontWeight: 800, padding: "7px 26px", borderRadius: 20, width: "max-content", marginTop: -8, marginLeft: 26 }}>für den Alltag</div>
  </div>
);

/* Sprechblase: Wolli jammert selbst */
export const StartBlase: React.FC<Props & { gross: string; rot: string; rotGroesse: number }> = ({ t, ende, anatomie, wolli, gross, rot, rotGroesse }) => {
  const k = weg(t, ende), s = (0.9 + 0.1 * pop(t, 0, 16)) * (1 - k);
  return (
    <AbsoluteFill>{anatomie(0)}<Verlauf k={k} />
      <AbsoluteFill style={{ transform: `scale(${s})`, transformOrigin: "318px 800px", opacity: 1 - k * k }}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, filter: "drop-shadow(0 14px 34px rgba(0,8,24,.6))" }}>
          <path d="M125 290 H850 Q910 290 910 350 V640 Q910 700 850 700 H400 L318 800 L300 700 H125 Q70 700 70 640 V350 Q70 290 125 290 Z" fill="#fff" />
        </svg>
        <div style={{ position: "absolute", left: 112, top: 332, fontFamily: MO, fontWeight: 900, lineHeight: 1.02, letterSpacing: -3, color: INK, whiteSpace: "nowrap" }}>
          <div style={{ fontSize: 154 }}>{gross}</div><div style={{ fontSize: rotGroesse, color: RED, marginTop: 24 }}>{rot}</div>
        </div>
      </AbsoluteFill>
      <Pille x={80} y={1255} k={k} t={t} />
      {wolli(...gang(k, 305, 955))}
    </AbsoluteFill>
  );
};

/* Handy-Nachricht: der Koerperteil meldet sich, Wolli antwortet */
const Gesicht = <svg width="60" height="50"><circle cx="17" cy="14" r="6" fill={INK} /><circle cx="43" cy="14" r="6" fill={INK} /><path d="M14 28 H46 Q44 46 30 46 Q16 46 14 28Z" fill={INK} /></svg>;
const Karte: React.FC<{ y: number; wer: string; text: string; wolli?: boolean; an: number; k: number }> = ({ y, wer, text, wolli, an, k }) => (
  <div style={{ position: "absolute", left: 78, top: y, width: 826, boxSizing: "border-box", background: "rgba(240,246,255,.96)", borderRadius: 38, padding: "18px 30px", display: "flex", gap: 24, alignItems: "center", boxShadow: "0 12px 30px rgba(0,8,24,.5)", fontFamily: MO, color: INK,
    opacity: Math.min(1, an * 1.5) * (1 - k), transform: `translateY(${(1 - an) * -50 + (wolli ? 1 : -1) * k * 260}px) scale(${0.85 + 0.15 * an})` }}>
    <div style={{ width: 88, height: 88, borderRadius: 24, background: wolli ? LIME : RED, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 58, color: "#fff" }}>{wolli ? Gesicht : "!"}</div>
    <div style={{ flex: 1 }}><div style={{ display: "flex", justifyContent: "space-between", fontSize: 31, fontWeight: 700 }}><span>{wer}</span><span style={{ opacity: 0.6 }}>jetzt</span></div><div style={{ fontSize: 43, fontWeight: 800, letterSpacing: -1, marginTop: 4, whiteSpace: "nowrap" }}>{text}</div></div>
  </div>
);
export const NACHRICHT_AN = [0, 0.55, 1.2]; // Videosekunden, in denen die drei Nachrichten eintreffen
export const StartNachricht: React.FC<Props & { uhr: string; wer: string; texte: [string, string, string] }> = ({ t, ende, anatomie, wolli, uhr, wer, texte }) => {
  const k = weg(t, ende), ruckeln = NACHRICHT_AN.slice(1).reduce((a, s) => a + (t > s && t < s + 0.25 ? Math.sin((t - s) * 90) * 5 * (1 - (t - s) / 0.25) : 0), 0);
  return (
    <AbsoluteFill>{anatomie(0)}
      <AbsoluteFill style={{ opacity: 1 - k, background: "linear-gradient(180deg, rgba(3,17,36,.75) 0%, rgba(3,17,36,.55) 40%, rgba(3,17,36,0) 55%)" }} /><Verlauf k={k} />
      <AbsoluteFill style={{ transform: `translateX(${ruckeln}px)` }}>
        <div style={{ position: "absolute", left: 65, width: 853, top: 282, textAlign: "center", fontFamily: MO, fontWeight: 700, fontSize: 185, lineHeight: 1, letterSpacing: -6, color: "#fff", textShadow: "0 6px 26px rgba(0,8,24,.9)", opacity: 1 - k, transform: `translateY(${-k * 200}px)` }}>{uhr}</div>
        <Karte y={500} wer={wer} text={texte[0]} an={t < 0.02 ? 1 : 0.9 + 0.1 * pop(t, 0)} k={k} />
        <Karte y={653} wer={wer} text={texte[1]} an={pop(t, NACHRICHT_AN[1])} k={k} />
      </AbsoluteFill>
      {wolli(...gang(k, 346, 1000))}
      <Karte y={1278} wer="Wolli" text={texte[2]} wolli an={pop(t, NACHRICHT_AN[2])} k={k} />
    </AbsoluteFill>
  );
};

/* Riesenwort: volles rotes Wort hinter der Anatomie, das freigestellt davor steht */
export const StartWort: React.FC<Props & { wort: string; frage: string; rechts: number; hintergrund: React.ReactNode }> = ({ t, ende, anatomie, wolli, wort, frage, rechts, hintergrund }) => {
  const k = weg(t, ende);
  const rein = interpolate(t, [0, 0.45], [26, 0], { ...clamp, easing: Easing.out(Easing.back(2)) }); // schiebt sich hinter die Knochen
  return (
    <AbsoluteFill>{hintergrund}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: 1 - k, transform: `translateX(${k * 420}px)`, filter: "drop-shadow(0 8px 26px rgba(0,8,24,.85))" }}>
        <text transform={`translate(70 790) scale(1 ${1.5 - rein / 90})`} textLength={818} lengthAdjust="spacingAndGlyphs" fill={RED} style={{ fontFamily: AN, fontSize: 1850 / wort.length }}>{wort}</text>
      </svg>
      <AbsoluteFill style={{ filter: `drop-shadow(-14px 6px 22px rgba(0,8,24,${0.8 * (1 - k)}))` }}>{anatomie(rechts * (1 - k))}</AbsoluteFill>
      <Verlauf k={k} />
      <div style={{ position: "absolute", left: 70, top: 820, fontFamily: MO, fontWeight: 900, fontSize: 84, lineHeight: 1, letterSpacing: -2, color: "#fff", textShadow: "0 6px 26px rgba(0,8,24,.9)", opacity: 1 - k, transform: `translateX(${-k * 300}px)` }}>{frage}</div>
      <Pille x={440} y={1252} k={k} t={t} />
      {wolli(...gang(k, 305, 1080))}
    </AbsoluteFill>
  );
};
