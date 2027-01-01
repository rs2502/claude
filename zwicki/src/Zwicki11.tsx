import mouth from "./zwicki-11-mouth.json";
import words from "./zwicki-11-words.json";
import { Raw, plan, timer } from "./zwicki-parts";
import { reel } from "./Zwicki11scene";

/* Zwickbert 11: Hirnfrost */
const END = 34.7, T = timer(words as Raw);
const A = { q: T("Friert"), ice: T("Das"), ves: T("Vermutlich"), nerv: T("Das", 2), help: T("Was"), warm: T("oder"), slow: T("Und", 3), over: T("Meist"), warn: T("Kommt"), call: T("Sofort"), ask: T("Und", 4) };
const P = plan(11, words as Raw, mouth, END, `
Warum sticht / !Eis / im *Kopf?
Friert dein / *Gehirn / !ein?
Von / !wegen!
Das *Eis kühlt / blitzschnell deinen / !Gaumen.
Vermutlich werden / die *Adern dort / erst !eng,
und dann plötzlich / !weit.
Das meldet / ein !Nerv / an dein *Gehirn.
Derselbe Nerv ist auch / für deine !Stirn / zuständig.
Und dein *Gehirn / !verwechselt / die beiden!
Was / !hilft?
Drück die *Zunge / an den !Gaumen,
oder trink etwas / !Warmes.
Und iss / !langsamer!
Meist ist es / *schnell / !vorbei.
Kommt *ohne !Eis
plötzlich ein / *Kopfschmerz / wie !nie zuvor?
Sofort / !112!=3
Und wo / *zwickt’s / bei !dir?
*Schreib’s / !mir!`, [[-9, "#FFF3DC", "#FFE9C4"], [A.q - 0.1, "#9FD8FF", "#88CBF8"], [A.ice - 0.1, "#FFD1E0", "#FFC1D5"], [A.ves - 0.1, "#FFE08A", "#FFD56B"], [A.nerv - 0.1, "#C9BDFF", "#BAABFC"], [A.help - 0.1, "#A6E8C6", "#8FDEB4"], [A.over - 0.1, "#FFC933", "#FFB61A"], [A.warn - 0.1, "#FFD2BF", "#FFC2AA"], [A.ask - 0.1, "#FFC933", "#FFB61A"]],
  { source: [{ from: A.ves, to: A.nerv - 0.1, text: "Wahrscheinlichste Erklärung (Johns Hopkins Medicine)", y: 1440 }] });
export const Zwicki11 = reel(P, { palate: "Gaumen", forehead: "Stirn", huh: "Hä?", nerve: ["Trigeminus-", "nerv"], sign: "Hirnfrost", n: ["1", "11", "112"], asks: ["Zahn?", "Nacken?", "Rücken?"] }, 1.4);
