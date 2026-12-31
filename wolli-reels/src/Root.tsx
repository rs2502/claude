import { Composition } from "remotion";
import { Dunkel01 } from "./r01/Dunkel";
import { Hell01 } from "./r01/Hell";
import { Dunkel02 } from "./r02/Dunkel";
import { Dunkel12 } from "./r12/Dunkel";
import { WolliAlt } from "./WolliAlt";
import { WolliFull } from "./WolliFull";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="WolliFull" component={WolliFull} width={1080} height={1920} fps={30} durationInFrames={1020} />
    <Composition id="WolliAlt" component={WolliAlt} width={1080} height={1920} fps={30} durationInFrames={1020} />
    <Composition id="Dunkel01" component={Dunkel01} width={1080} height={1920} fps={30} durationInFrames={1020} />
    <Composition id="Dunkel02" component={Dunkel02} width={1080} height={1920} fps={30} durationInFrames={1110} />
    <Composition id="Dunkel12" component={Dunkel12} width={1080} height={1920} fps={30} durationInFrames={1041} />
    <Composition id="Hell01" component={Hell01} width={1080} height={1920} fps={30} durationInFrames={1020} />
  </>
);
