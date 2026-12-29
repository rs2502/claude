import React, { useId } from "react";
import { AbsoluteFill, Easing, interpolate } from "remotion";

/* Zoom Through: the camera flies through the letters of a word into the next picture.
   Put the next picture UNDER this layer and Wolli ABOVE it (he keeps his size and place).
   p = 0: word stands normally on the wall · p = 1: the wall is gone. */
export type ZoomWord = {
  text: string; x: number; y: number; // text start (or middle) and baseline in px
  size: number; color: string; family: string; weight: number; italic?: boolean;
  anchor?: "start" | "middle"; rotate?: number; letterSpacing?: number;
  focus: [number, number]; // screen point inside a thick letter stroke: the camera flies through here
};
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const ZoomThrough: React.FC<{ p: number; word: ZoomWord; wall: React.ReactNode; extras?: React.ReactNode; maxScale?: number }> =
  ({ p, word, wall, extras, maxScale = 130 }) => {
    const id = "zt" + useId().replace(/[^a-zA-Z0-9]/g, "");
    if (p >= 1) return null;
    const [fx, fy] = word.focus;
    const k = interpolate(p, [0.12, 1], [0, 1], { ...clamp, easing: Easing.in(Easing.quad) });
    const s = Math.exp(Math.log(maxScale) * k) * (1 + 0.05 * interpolate(p, [0, 0.25], [0, 1], clamp));
    // the stroke the camera flies through drifts to the middle of the frame
    const m = interpolate(p, [0.2, 0.85], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
    const cx = fx + (540 - fx) * m, cy = fy + (960 - fy) * m;
    const fill = interpolate(p, [0, 0.28], [1, 0], clamp);
    const wallScale = Math.min(s, 6);
    const move = { transformOrigin: "0 0", transform: `translate(${cx}px, ${cy}px) scale(${wallScale}) translate(${-fx}px, ${-fy}px)` };
    const text = (color: string, stroke?: string) => (
      <g transform={`translate(${cx} ${cy}) scale(${s}) translate(${-fx} ${-fy})`}>
        <text x={word.x} y={word.y} transform={`rotate(${word.rotate ?? 0} ${word.x} ${word.y})`} textAnchor={word.anchor ?? "start"} fill={color} stroke={stroke} strokeWidth={stroke ? 10 : 0} strokeLinejoin="round" vectorEffect="non-scaling-stroke"
          style={{ fontFamily: word.family, fontWeight: word.weight, fontStyle: word.italic ? "italic" : "normal", fontSize: word.size, letterSpacing: word.letterSpacing ?? 0 }}>{word.text}</text>
      </g>
    );
    return (
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <mask id={id} maskUnits="userSpaceOnUse" x={0} y={0} width={1080} height={1920}>
            <rect width={1080} height={1920} fill="#fff" />{text("#000")}
          </mask>
        </svg>
        <AbsoluteFill style={p > 0 ? { maskImage: `url(#${id})`, WebkitMaskImage: `url(#${id})` } : undefined}>
          <AbsoluteFill style={move}>{wall}</AbsoluteFill>
          {/* outline keeps the word readable while the letters turn into windows; the mask leaves only its outer half */}
          {p > 0 && <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: interpolate(p, [0, 0.15, 0.6, 0.85], [0, 1, 1, 0], clamp) }}>{text("none", word.color)}</svg>}
        </AbsoluteFill>
        {/* everything else on the wall flies past the camera */}
        <AbsoluteFill style={{ ...move, opacity: interpolate(p, [0.08, 0.32], [1, 0], clamp) }}>{extras}</AbsoluteFill>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: fill, filter: "drop-shadow(0 5px 16px rgba(0,8,24,.45))" }}>{text(word.color)}</svg>
      </AbsoluteFill>
    );
  };
