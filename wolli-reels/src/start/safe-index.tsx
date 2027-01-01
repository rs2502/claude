import React from "react";
import { Composition, registerRoot } from "remotion";
import { Dunkel01 } from "../r01/Dunkel";
import { Dunkel02 } from "../r02/Dunkel";
import { Dunkel12 } from "../r12/Dunkel";
import { SafeCheck } from "./SafeCheck";

const LISTE: [string, React.FC, number][] = [["Safe01", Dunkel01, 1020], ["Safe02", Dunkel02, 1110], ["Safe12", Dunkel12, 1041]];
registerRoot(() => <>{LISTE.map(([id, C, n]) => <Composition key={id} id={id} component={() => <SafeCheck reel={id}><C /></SafeCheck>} width={1080} height={1920} fps={30} durationInFrames={n} />)}</>);
