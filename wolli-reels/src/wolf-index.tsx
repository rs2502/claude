import React from "react";
import { Composition, registerRoot } from "remotion";
import { WolfFull } from "./WolfFull";
registerRoot(() => <Composition id="WolfFull" component={WolfFull} width={1080} height={1920} fps={30} durationInFrames={1020} />);
