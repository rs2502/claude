import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
import { ClipsVideo, totalFrames, type ClipsProps } from "./ClipsVideo";
import { CutsVideo, type CutsProps } from "./CutsVideo";
import { GlTransition, SHADERS } from "./GlTransition";

/** One frame per transition, half-way through: the overview sheet is made from it. */
const Catalog: React.FC<{ from: string; to: string }> = ({ from, to }) => {
  const shader = SHADERS[useCurrentFrame()];
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <GlTransition key={shader.name} name={shader.name} from={{ src: from }} to={{ src: to }} progress={0.45} />
      <div style={{ position: "absolute", bottom: 0, width: "100%", padding: "6px 0", background: "#000", color: "#fff", font: "600 21px sans-serif", textAlign: "center" }}>
        {shader.name}
      </div>
    </AbsoluteFill>
  );
};

const defaults: ClipsProps = { width: 1080, height: 1920, fps: 30, clips: [] };

const cutsDefaults: CutsProps = { src: "", width: 1080, height: 1920, fps: 30, frames: 1, cuts: [] };

const Root: React.FC = () => (
  <>
    <Composition
      id="ClipsVideo"
      component={ClipsVideo}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={1}
      defaultProps={defaults}
      calculateMetadata={({ props }) => ({
        width: props.width,
        height: props.height,
        fps: props.fps,
        durationInFrames: totalFrames(props.clips, props.fps),
      })}
    />
    <Composition
      id="CutsVideo"
      component={CutsVideo}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={1}
      defaultProps={cutsDefaults}
      calculateMetadata={({ props }) => ({
        width: props.width,
        height: props.height,
        fps: props.fps,
        durationInFrames: props.frames,
      })}
    />
    <Composition
      id="GlCatalog"
      component={Catalog}
      width={270}
      height={480}
      fps={30}
      durationInFrames={SHADERS.length}
      defaultProps={{ from: "gl-a.jpg", to: "gl-b.jpg" }}
    />
  </>
);

registerRoot(Root);
