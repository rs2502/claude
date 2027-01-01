import { Composition, registerRoot } from "remotion";
import { ZWICKI_FRAMES, ZwickiOpening, ZwickiSheet } from "./Zwicki";
import { ZWICKI01_FRAMES, Zwicki01 } from "./Zwicki01";
import { ZWICKI02_FRAMES, Zwicki02 } from "./Zwicki02";
import { Zwicki03 } from "./Zwicki03";
import { Zwicki04 } from "./Zwicki04";
import { Zwicki05 } from "./Zwicki05";
import { Zwicki06 } from "./Zwicki06";
import { Zwicki07 } from "./Zwicki07";
import { Zwicki08 } from "./Zwicki08";
import { Zwicki09 } from "./Zwicki09";
import { Zwicki10 } from "./Zwicki10";
import { Zwicki11 } from "./Zwicki11";
import { Cover11 } from "./Zwicki11scene";
import { Zwicki11en } from "./Zwicki11en";
import { Zwicki12 } from "./Zwicki12";
import { Zwicki13 } from "./Zwicki13";
import { Zwicki14 } from "./Zwicki14";
import { Zwicki15 } from "./Zwicki15";
import { Zwicki16 } from "./Zwicki16";
import { Zwicki17 } from "./Zwicki17";
import { Zwicki18 } from "./Zwicki18";
import { Zwicki19 } from "./Zwicki19";
import { Zwicki20 } from "./Zwicki20";
import { Zwicki21 } from "./Zwicki21";
import { Zwicki22 } from "./Zwicki22";
import { Zwicki23 } from "./Zwicki23";
import { Start11 } from "./Zwicki11start";
import { ForscherBlatt } from "./ZwickbertForscher";
import { ZwickbertProfil } from "./ZwickbertProfil";
registerRoot(() => <>
  {[1, 2, 3].map((n) => <Composition key={n} id={`Start11-${n}`} component={Start11} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ n }} />)}
  <Composition id="ForscherBlatt" component={ForscherBlatt} durationInFrames={1} fps={30} width={1080} height={1350} />
  <Composition id="ZwickbertProfil" component={ZwickbertProfil} durationInFrames={1} fps={30} width={1080} height={1080} />
  <Composition id="ZwickiSheet" component={ZwickiSheet} durationInFrames={1} fps={30} width={1920} height={1000} />
  <Composition id="ZwickiOpening" component={ZwickiOpening} durationInFrames={ZWICKI_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ guides: false }} />
  <Composition id="Zwicki01" component={Zwicki01} durationInFrames={ZWICKI01_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ guides: false }} />
  <Composition id="Zwicki02" component={Zwicki02} durationInFrames={ZWICKI02_FRAMES} fps={30} width={1080} height={1920} defaultProps={{ guides: false }} />
  {[Zwicki03, Zwicki04, Zwicki05, Zwicki06, Zwicki07, Zwicki08, Zwicki09, Zwicki10, Zwicki11, Zwicki12, Zwicki13, Zwicki14, Zwicki15, Zwicki16, Zwicki17, Zwicki18, Zwicki19, Zwicki20, Zwicki21, Zwicki22, Zwicki23].map((C, i) => <Composition key={i} id={`Zwicki${String(i + 3).padStart(2, "0")}`} component={C} durationInFrames={Number(C.displayName)} fps={30} width={1080} height={1920} defaultProps={{ guides: false }} />)}
  {([["Cover11", ["Hirnfrost?"]], ["Cover11en", ["Brain", "freeze?"]]] as const).map(([id, t]) => <Composition key={id} id={id} component={Cover11} durationInFrames={9} fps={30} width={1080} height={1920} defaultProps={{ t: [...t] }} />)}
  <Composition id="Zwicki11en" component={Zwicki11en} durationInFrames={Number(Zwicki11en.displayName)} fps={30} width={1080} height={1920} defaultProps={{ guides: false }} />
</>);
