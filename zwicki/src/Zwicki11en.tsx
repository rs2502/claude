import mouth from "./zwicki-11-en-mouth.json";
import words from "./zwicki-11-en-words.json";
import { EN } from "./zwicki-kit";
import { Raw, plan, timer } from "./zwicki-parts";
import { reel } from "./Zwicki11scene";

/* English trial of episode 11: brain freeze. The character is called Twingebert here, the format "Why the Twinge?". */
const END = 43.79, T = timer(words as Raw);
const A = { q: T("Is"), ice: T("Ice", 2), ves: T("Most"), nerv: T("A", 2), help: T("What"), warm: T("or"), slow: T("And", 3), over: T("It's", 2), warn: T("But"), call: T("Call"), ask: T("So") };
const P = plan(11, words as Raw, mouth, END, `
Why does / !ice !cream / hurt your *head?
It’s called / *brain / !freeze!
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
export const Zwicki11en = reel(P, { palate: "Palate", forehead: "Forehead", huh: "Huh?", nerve: ["Trigeminal", "nerve"], n: ["S", "SO", "SOS"], asks: ["Tooth?", "Neck?", "Back?"] }, 0.8,
  [[-0.9, -1.5], [1.28, 0.56], [1.9, 1.44], [2.68, 1.6], [4.3, 1.68], [4.65, 2.08], [5.05, 2.56], [5.45, 3.04], [6.41, 3.67], [6.89, 4], [7.77, 4.88], [8.49, 5.48], [9.39, 6.3], [10.33, 6.88], [11.29, 7.76], [12.65, 8.72], [13.77, 9.2], [14.33, 9.6], [14.93, 10.08], [16.33, 11.6], [17.21, 12], [18.81, 13.44], [19.69, 14.24], [21.53, 15.84], [22.41, 17.12], [23.21, 17.84], [24.57, 19.2], [25.69, 20.16], [26.25, 20.64], [27.29, 21.28], [28.25, 21.76], [29.37, 22.64], [30.17, 23.44], [31.13, 24.16], [32.09, 25.04], [33.05, 25.92], [34.01, 26.72], [35.53, 27.64], [36.57, 28.28], [38.01, 30.24], [38.33, 30.88], [38.99, 31.4], [40.81, 32.28], [END, 34.7]], [2.5, 4.5]);
