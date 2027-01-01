import { Composition, registerRoot } from "remotion";
import { ZWICKI_FRAMES, ZwickiOpening, ZwickiSheet } from "./Zwicki";
import { ZWICKI01_FRAMES, Zwicki01 } from "./Zwicki01";
import { ZWICKI02_FRAMES, Zwicki02 } from "./Zwicki02";
registerRoot(() => <>
  <Composition id="ZwickiSheet" component={ZwickiSheet} durationInFrames={1} fps={30} width={1920} height={1000} />
  <Composition id="ZwickiOpening" component={ZwickiOpening} durationInFrames={ZWICKI_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ guides: false }} />
  <Composition id="Zwicki01" component={Zwicki01} durationInFrames={ZWICKI01_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ guides: false }} />
  <Composition id="Zwicki02" component={Zwicki02} durationInFrames={ZWICKI02_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ guides: false }} />
</>);
