import { Composition, registerRoot } from "remotion";
import { FRAGE_FRAMES, WolliFrage } from "./WolliFrage";
registerRoot(() => <Composition id="WolliFrage" component={WolliFrage} width={1080} height={1920} fps={30} durationInFrames={FRAGE_FRAMES} defaultProps={{ guides: false }} />);
