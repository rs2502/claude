import "./fonts";
import React from "react";
import { AbsoluteFill } from "remotion";
import { ZwickiA } from "./Zwicki";

/* profile picture of the channel, 1080 x 1080; everything important sits inside the circle Instagram cuts out */
export const ZwickbertProfil: React.FC = () => <AbsoluteFill><svg width={1080} height={1080}>
  <rect width={1080} height={1080} fill="#FFC933" />
  <g transform="translate(540 540)">{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30 + 8})`} d="M0 0 L-118 -900 L118 -900 Z" fill="#FFB61A" />)}</g>
  <g transform="translate(540 580) scale(2.6)"><ZwickiA mood="grin" env={0.5} look={[0.1, 0.05]} pinch={0.3} hands={[[-300, 120], [300, 120]]} /></g>
</svg></AbsoluteFill>;
