import type { Caption } from "@remotion/captions";
import { Composition, staticFile } from "remotion";
import { EffectsVideo, type EffectsVideoProps } from "./EffectsVideo";
import { HEIGHT, WIDTH } from "./effects/theme";
import { PROJECT } from "./project";
import { WolliStyle } from "./WolliStyle";
import { WolliTest } from "./WolliTest";
import { WolliFull } from "./WolliFull";
import { WolliAlt } from "./WolliAlt";
import { Reel01Dark } from "./Reel01Dark";
import { Reel01Light } from "./Reel01Light";
import { Reel02Dark } from "./Reel02Dark";

const defaultProps: EffectsVideoProps = {
  video: PROJECT.video,
  cutout: PROJECT.cutout,
  captionsFile: PROJECT.captionsFile,
  captions: [],
  showCaptions: PROJECT.showCaptions,
  captionsTop: PROJECT.captionsTop ?? 1170,
  effects: PROJECT.effects,
  theme: PROJECT.theme,
};

export const RemotionRoot: React.FC = () => (
  <>
  <Composition id="Reel01Dark" component={Reel01Dark} width={1080} height={1920} fps={30} durationInFrames={1020} />
  <Composition id="Reel02Dark" component={Reel02Dark} width={1080} height={1920} fps={30} durationInFrames={1080} />
  <Composition id="Reel01Light" component={Reel01Light} width={1080} height={1920} fps={30} durationInFrames={1020} />
  <Composition id="WolliAlt" component={WolliAlt} width={1080} height={1920} fps={30} durationInFrames={1020} />
  <Composition id="WolliFull" component={WolliFull} width={1080} height={1920} fps={30} durationInFrames={1020} />
  <Composition id="WolliTest" component={WolliTest} width={1080} height={1920} fps={30} durationInFrames={150} />
  <Composition id="WolliStyle" component={WolliStyle} width={1080} height={1920} fps={30} durationInFrames={405} />
  <Composition
    id="EffectsVideo"
    component={EffectsVideo}
    width={WIDTH}
    height={HEIGHT}
    fps={PROJECT.fps}
    durationInFrames={Math.max(1, Math.round(PROJECT.durationInSeconds * PROJECT.fps))}
    defaultProps={defaultProps}
    calculateMetadata={async ({ props }) => {
      if (!props.captionsFile) return { props };
      const response = await fetch(staticFile(props.captionsFile));
      if (!response.ok) throw new Error(`Captions file public/${props.captionsFile} not found (HTTP ${response.status})`);
      const captions = (await response.json()) as Caption[];
      return { props: { ...props, captions } };
    }}
  />
  </>
);
