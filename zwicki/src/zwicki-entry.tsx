import { Composition, registerRoot } from "remotion";
import { ZWICKI_FRAMES, ZwickiOpening, ZwickiSheet } from "./Zwicki";
import { ZWICKI01_FRAMES, Zwicki01 } from "./Zwicki01";
registerRoot(() => <>
  <Composition id="ZwickiSheet" component={ZwickiSheet} durationInFrames={1} fps={30} width={1920} height={1000} />
  <Composition id="ZwickiOpening" component={ZwickiOpening} durationInFrames={ZWICKI_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ guides: false }} />
  <Composition id="Zwicki01" component={Zwicki01} durationInFrames={ZWICKI01_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ guides: false }} />
</>);
