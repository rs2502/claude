import { Composition, registerRoot } from "remotion";
import { Frage01, FRAMES_01 } from "./Frage01";
import { Frage02, FRAMES_02 } from "./Frage02";
import { Frage03, FRAMES_03 } from "./Frage03";
const size = { width: 1080, height: 1920, fps: 30, defaultProps: { guides: false } };
registerRoot(() => <>
  <Composition id="Frage01" component={Frage01} durationInFrames={FRAMES_01} {...size} />
  <Composition id="Frage02" component={Frage02} durationInFrames={FRAMES_02} {...size} />
  <Composition id="Frage03" component={Frage03} durationInFrames={FRAMES_03} {...size} />
</>);
