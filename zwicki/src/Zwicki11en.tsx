import mouth from "./zwicki-11-en-mouth.json";
import words from "./zwicki-11-en-words.json";
import { EN } from "./zwicki-kit";
import { Raw, plan, timer } from "./zwicki-parts";
import { reel } from "./Zwicki11scene";

/* English trial of episode 11: brain freeze. The character is called Twingebert here, the format "Why the Twinge?". */
const END = 41.7, T = timer(words as Raw);
const A = { q: T("Is"), ice: T("Ice", 2), ves: T("Most"), nerv: T("A", 2), help: T("What"), warm: T("or"), slow: T("And", 3), over: T("It's"), warn: T("But"), call: T("Call"), ask: T("So") };
const P = plan(11, words as Raw, mouth, END, `
Why does / !ice !cream / hurt your *head?
Is your / *brain / !freezing?
No / !way!
Ice cream *chills / the !roof of your mouth / in a flash.
Most likely, / the *blood *vessels / there first / squeeze !tight,
and then suddenly / open !wide.
A !nerve / reports that / to your *brain.
The same nerve / also covers / your !forehead.
And your *brain / !mixes / them up!
What / !helps?
Press your *tongue / against the !roof / of your mouth,
or sip something / !warm.
And eat / !slower!
It’s usually / *over / !fast.
But *no !ice !cream,
and suddenly / the !worst *headache / of your life?
Call !emergency / *services / right away!
So, what should I / *explain / !next?
*Tell / !me!`, [[-9, "#FFF3DC", "#FFE9C4"], [A.q - 0.1, "#9FD8FF", "#88CBF8"], [A.ice - 0.1, "#FFD1E0", "#FFC1D5"], [A.ves - 0.1, "#FFE08A", "#FFD56B"], [A.nerv - 0.1, "#C9BDFF", "#BAABFC"], [A.help - 0.1, "#A6E8C6", "#8FDEB4"], [A.over - 0.1, "#FFC933", "#FFB61A"], [A.warn - 0.1, "#FFD2BF", "#FFC2AA"], [A.ask - 0.1, "#FFC933", "#FFB61A"]],
  { lang: EN, vo: "zwicki-11-en-vo.mp3", source: [{ from: A.ves, to: A.nerv - 0.1, text: "Most likely explanation (Johns Hopkins Medicine)", y: 1440 }] });
export const Zwicki11en = reel(P, { palate: "Palate", forehead: "Forehead", huh: "Huh?", n: ["S", "SO", "SOS"], asks: ["Tooth?", "Neck?", "Back?"] }, 0.8,
  [[-0.9, -1.5], [1.28, 0.56], [2, 1.44], [2.56, 2.08], [2.96, 2.56], [3.36, 3.04], [4.32, 3.67], [4.8, 4], [5.68, 4.88], [6.4, 5.48], [7.3, 6.3], [8.24, 6.88], [9.2, 7.76], [10.56, 8.72], [11.68, 9.2], [12.24, 9.6], [12.84, 10.08], [14.24, 11.6], [15.12, 12], [16.72, 13.44], [17.6, 14.24], [19.44, 15.84], [20.32, 17.12], [21.12, 17.84], [22.48, 19.2], [23.6, 20.16], [24.16, 20.64], [25.2, 21.28], [26.16, 21.76], [27.28, 22.64], [28.08, 23.44], [29.04, 24.16], [30, 25.04], [30.96, 25.92], [31.92, 26.72], [33.44, 27.64], [34.48, 28.28], [35.92, 30.24], [36.24, 30.88], [36.9, 31.4], [38.72, 32.28], [END, 34.7]]);
