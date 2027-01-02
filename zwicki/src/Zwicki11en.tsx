import mouth from "./zwicki-11-en2-mouth.json";
import words from "./zwicki-11-en2-words.json";
import { EN } from "./zwicki-kit";
import { Raw, plan, timer } from "./zwicki-parts";
import { MouthIn, Pain } from "./Zwicki11start";
import { reel } from "./Zwicki11scene";

/* Episode 11 in English: brain freeze. Second recording (02.01.2027): pain in the first picture, 33 instead of 40 seconds, ending "Pinch that heart! Your body's got more secrets. Follow me!".
   The character is called Twingebert here, the closing title is "Twingebert explains your body". */
const END = 30.95, T = timer(words as Raw);
const A = { head: 0.92, but: T("But") - 0.12, chills: T("the") - 0.27, ves: T("Most"), nerv: T("A", 2), help: T("What"), over: T("It's"), like: T("Pinch") };
const P = plan(11, words as Raw, mouth, END, `
~Think your *brain / is actually / !freezing?
~!Nope!
~But / *brain !freeze / is real.
~Ice *cream !chills
the !roof / of your mouth / in a flash.
Most likely, / the *blood *vessels / there squeeze !tight,
then suddenly / open !wide.
A !nerve tells / your *brain.
It also covers / your !forehead,
and your *brain / !mixes / them up!
What / !helps?
Press your *tongue / against the !roof / of your mouth,
or sip something / !warm.
And eat / !slower!
It’s usually / *over / !fast.
Pinch that / !heart!
Your body’s got / more !secrets.
!Follow *me!`, [[-9, "#1E9BE9", "#45B2F5"], [A.head, "#1E9BE9", "#45B2F5"], [A.but, "#6B1228", "#7A1A32"], [A.chills, "#FFD1E0", "#FFC1D5"], [A.ves - 0.1, "#FFE08A", "#FFD56B"], [A.nerv - 0.1, "#C9BDFF", "#BAABFC"], [A.help - 0.1, "#A6E8C6", "#8FDEB4"], [A.over - 0.1, "#FFD2BF", "#FFC2AA"], [A.like - 0.1, "#FFC933", "#FFB61A"]],
  { lang: EN, quiet: true, vo: "zwicki-11-en2-vo.mp3", source: [{ from: A.ves, to: A.nerv - 0.1, text: "Most likely explanation (Johns Hopkins Medicine)", y: 1440 }] });
export const Zwicki11en = reel(P, { palate: "Palate", forehead: "Forehead", huh: "Huh?", nerve: ["Trigeminal", "nerve"], n: ["S", "SO", "SOS"], asks: ["Tooth?", "Neck?", "Back?"], noHead: true }, 0.35,
  [[0.92, 2.02], [1.84, 2.85], [2.5, 3.45], [2.98, 4], [3.64, 4.5], [4.2, 4.65], [6.53, 5.44], [7.1, 6.2], [8.6, 6.88], [9.05, 7.66], [10.24, 8.72], [10.96, 9.2], [11.56, 9.6], [11.95, 10.08], [12.9, 11.6], [13.6, 11.95], [13.95, 12.2], [15.04, 13.44], [15.44, 14.25], [16.52, 15.8], [17.5, 17.3], [17.84, 17.84], [18.85, 19.05], [19.12, 19.3], [19.96, 20.05], [20.36, 20.64], [21.2, 21.28], [22.1, 21.72], [23.12, 22.64], [23.84, 23.35], [24.48, 24.16], [25.25, 24.96], [26, 25.5], [26.4, 25.92], [27.1, 26.6]], undefined,
  { pinch: A.like, like: T("heart"), follow: T("Follow"), end: END, btn: ["Follow", "Following"], secrets: [T("body's"), T("more"), T("secrets")] },
  { draw: (v, env) => <><Pain v={v} env={env} open={A.head} /><MouthIn v={v} env={env} a={A.but} b={A.chills} /></>, until: A.chills + 0.3, from: A.head, gap: [A.but, A.chills - 0.02], pops: [-0.3, 4.1, T("body's"), T("more"), T("secrets")], whoosh: [0.5, A.but, T("Ice")] }, 1.45,
  [["zap", -0.3, 0.5], ["teeth", -0.1, 0.25], ["freeze", 1.45, 0.75], ["thud", 2.95, 0.6], ["ice", 2.94, 1], ["boing", 3.1, 0.3], ["down", T("Ice") + 0.1, 0.22], ["freeze", T("chills") - 0.1, 0.5], ["squeak", T("squeeze") - 0.1, 0.5], ["boing", T("wide") - 0.05, 0.5], ["zap", A.nerv + 0.1, 0.45], ["zap", T("brain", 3) - 0.1, 0.4], ["wrong", T("mixes") - 0.05, 0.3], ["thud", T("tongue") + 0.05, 0.55], ["exhale", T("warm") - 0.1, 0.35], ["down", T("slower") - 0.1, 0.18], ["up", T("over") - 0.2, 0.2], ["squeak", T("heart") - 0.35, 0.35], ["sparkle", T("heart") + 0.12, 0.45], ["boing", T("Follow") + 0.06, 0.4], ["sparkle", END, 0.4]]);
