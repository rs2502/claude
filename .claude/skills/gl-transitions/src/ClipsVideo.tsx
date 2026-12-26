import { AbsoluteFill, Audio, Easing, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { findShader, GlTransition, isImage, type ParamValue } from "./GlTransition";

export type Clip = {
  /** Image or video in public/. */
  src: string;
  /** Seconds this clip is on screen, both overlaps included. */
  duration: number;
  /** Second of the source at which the clip starts (videos only). */
  startAt?: number;
  /** Volume of the clip's own sound, 0 to 1. */
  volume?: number;
  /** Transition to the next clip; without it there is a hard cut. */
  transition?: { name: string; duration: number; params?: Record<string, ParamValue> };
};

export type ClipsProps = {
  width: number;
  height: number;
  fps: number;
  clips: Clip[];
  /** Voice-over or music in public/, over the whole video. */
  audio?: { src: string; volume?: number }[];
};

export type Placed = Clip & { from: number; frames: number; overlapIn: number; overlapOut: number };

/** Clips on the timeline, in frames. Checks everything that would otherwise only show as a broken render. */
export const place = (clips: Clip[], fps: number): Placed[] => {
  let from = 0;
  let overlapIn = 0;
  return clips.map((clip, i) => {
    const frames = Math.round(clip.duration * fps);
    const last = i === clips.length - 1;
    if (clip.transition && last) throw new Error(`Clip ${i + 1} (${clip.src}) is the last one and cannot have a transition.`);
    if (clip.transition) findShader(clip.transition.name);
    const overlapOut = clip.transition ? Math.round(clip.transition.duration * fps) : 0;
    if (clip.transition && overlapOut < 2) throw new Error(`Clip ${i + 1} (${clip.src}): the transition is shorter than 2 frames.`);
    if (frames < 1 || overlapIn + overlapOut > frames) {
      throw new Error(`Clip ${i + 1} (${clip.src}) lasts ${clip.duration} s, too short for its transitions.`);
    }
    const placed = { ...clip, from, frames, overlapIn, overlapOut };
    from += frames - overlapOut;
    overlapIn = overlapOut;
    return placed;
  });
};

export const totalFrames = (clips: Clip[], fps: number) => {
  const placed = place(clips, fps);
  const last = placed[placed.length - 1];
  return last ? last.from + last.frames : 1;
};

const FILL = { width: "100%", height: "100%", objectFit: "cover" } as const;

const PlainClip: React.FC<{ clip: Placed }> = ({ clip }) => {
  const { fps } = useVideoConfig();
  if (isImage(clip.src)) return <Img src={staticFile(clip.src)} style={FILL} />;
  // The sound crosses over while the pictures do.
  const volume = (f: number) => {
    const fadeIn = clip.overlapIn ? Math.min(1, f / clip.overlapIn) : 1;
    const fadeOut = clip.overlapOut ? Math.min(1, (clip.frames - f) / clip.overlapOut) : 1;
    return (clip.volume ?? 1) * Math.max(0, Math.min(fadeIn, fadeOut));
  };
  return (
    <OffthreadVideo
      src={staticFile(clip.src)}
      trimBefore={Math.round((clip.startAt ?? 0) * fps)}
      muted={clip.volume === 0}
      volume={volume}
      style={FILL}
    />
  );
};

const Overlap: React.FC<{ clip: Placed; next: Placed }> = ({ clip, next }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const progress = interpolate(frame, [0, clip.overlapOut - 1], [0, 1], {
    easing: Easing.inOut(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <GlTransition
      name={clip.transition!.name}
      params={clip.transition!.params}
      progress={progress}
      from={{ src: clip.src, startAt: (clip.startAt ?? 0) + (clip.frames - clip.overlapOut) / fps }}
      to={{ src: next.src, startAt: next.startAt }}
    />
  );
};

export const ClipsVideo: React.FC<ClipsProps> = ({ clips, fps, audio }) => {
  const placed = place(clips, fps);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {placed.map((clip, i) => (
        <Sequence key={`clip-${i}`} from={clip.from} durationInFrames={clip.frames}>
          <PlainClip clip={clip} />
        </Sequence>
      ))}
      {placed.map((clip, i) =>
        clip.transition ? (
          <Sequence key={`gl-${i}`} from={clip.from + clip.frames - clip.overlapOut} durationInFrames={clip.overlapOut}>
            <Overlap clip={clip} next={placed[i + 1]} />
          </Sequence>
        ) : null,
      )}
      {(audio ?? []).map((a) => (
        <Audio key={a.src} src={staticFile(a.src)} volume={a.volume ?? 1} />
      ))}
    </AbsoluteFill>
  );
};
