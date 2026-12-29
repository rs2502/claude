import { Composition } from "remotion";
import { WolliAlt } from "./WolliAlt";
import { WolliFull } from "./WolliFull";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="WolliFull" component={WolliFull} width={1080} height={1920} fps={30} durationInFrames={1020} />
    <Composition id="WolliAlt" component={WolliAlt} width={1080} height={1920} fps={30} durationInFrames={1020} />
  </>
);
