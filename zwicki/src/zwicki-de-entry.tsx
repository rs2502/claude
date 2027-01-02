import React from "react";
import { Composition, registerRoot } from "remotion";
import * as E01 from "./Zwicki01de";
import * as E02 from "./Zwicki02de";
import * as E03 from "./Zwicki03de";
import * as E04 from "./Zwicki04de";
import * as E05 from "./Zwicki05de";
import * as E06 from "./Zwicki06de";
import * as E07 from "./Zwicki07de";
import * as E08 from "./Zwicki08de";
import * as E09 from "./Zwicki09de";
import * as E11 from "./Zwicki11de";

/* the German episodes after the briefing of 02.01.2027: Zwicki01de .. Zwicki11de and their covers */
const A: [string, Record<string, React.FC<any>>][] = [["01", E01], ["02", E02], ["03", E03], ["04", E04], ["05", E05], ["06", E06], ["07", E07], ["08", E08], ["09", E09], ["11", E11]];
registerRoot(() => <>{A.map(([n, m]) => { const C = m[`Zwicki${n}de`]; return <React.Fragment key={n}><Composition id={`Zwicki${n}de`} component={C} durationInFrames={Number(C.displayName)} fps={30} width={1080} height={1920} defaultProps={{ guides: false }} /><Composition id={`Cover${n}de`} component={m[`Cover${n}de`]} durationInFrames={9} fps={30} width={1080} height={1920} /></React.Fragment>; })}</>);
