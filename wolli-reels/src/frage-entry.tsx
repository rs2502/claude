import { Composition, registerRoot } from "remotion";
import { Frage02, FRAMES_02 } from "./Frage02";
import { FRAGE_FRAMES, WolliFrage } from "./WolliFrage";
const size = { width: 1080, height: 1920, fps: 30, defaultProps: { guides: false } };
registerRoot(() => <>
  <Composition id="WolliFrage" component={WolliFrage} durationInFrames={FRAGE_FRAMES} {...size} />
  <Composition id="Frage02" component={Frage02} durationInFrames={FRAMES_02} {...size} />
</>);
