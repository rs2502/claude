import { AbsoluteFill, Easing, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { findShader, GlTransition, type ParamValue } from "./GlTransition";

export type Cut = {
  /** First frame of the new scene. */
  frame: number;
  name: string;
  /** Frames the transition takes before and after the cut. */
  before: number;
  after: number;
  /** Frames to skip in the new scene while it is still held, e.g. over a white flash on the cut. */
  skip?: number;
  params?: Record<string, ParamValue>;
};

export type CutsProps = {
  /** Finished video in public/. */
  src: string;
  width: number;
  height: number;
  /** Frame rate and length of the source: frames are addressed one to one. */
  fps: number;
  frames: number;
  cuts: Cut[];
};

const CutTransition: React.FC<{ src: string; cut: Cut }> = ({ src, cut }) => {
  const frame = useCurrentFrame();
  const now = cut.frame - cut.before + frame;
  const length = cut.before + cut.after;
  const progress = interpolate(frame, [-1, length], [0, 1], { easing: Easing.inOut(Easing.quad) });
  return (
    <GlTransition
      name={cut.name}
      params={cut.params}
      progress={progress}
      from={{ src, atFrame: Math.min(now, cut.frame - 1) }}
      to={{ src, atFrame: Math.max(now, cut.frame + (cut.skip ?? 0)) }}
    />
  );
};

/**
 * Transitions on the cuts of a finished video. A finished cut has no spare material, so the old scene's last
 * frame and the new scene's first one are held; length and timing stay as they are. No sound: mux the original.
 */
export const CutsVideo: React.FC<CutsProps> = ({ src, frames, cuts }) => {
  const sorted = [...cuts].sort((a, b) => a.frame - b.frame);
  sorted.forEach((cut, i) => {
    findShader(cut.name);
    const previous = sorted[i - 1];
    if (cut.frame - cut.before < (previous ? previous.frame + previous.after : 0) || cut.frame + cut.after > frames) {
      throw new Error(`The transition at frame ${cut.frame} overlaps its neighbour or the end of the video.`);
    }
    if ((cut.skip ?? 0) >= cut.after) throw new Error(`The transition at frame ${cut.frame}: skip must be smaller than after.`);
  });
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {src ? <OffthreadVideo muted src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : null}
      {sorted.map((cut) => (
        <Sequence key={cut.frame} from={cut.frame - cut.before} durationInFrames={cut.before + cut.after}>
          <CutTransition src={src} cut={cut} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
