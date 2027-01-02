# „Warum zwickt's?“ mit Zwickbert (Entwurf, Stand 01.01.2027)

**Die Figur heißt seit 01.01.2027 „Zwickbert“** (vom Nutzer bestätigt; alle Videos zeigen den neuen Namen; im Bild „ZWICKBERT ERKLÄRT“, steht einmal in `src/Zwicki.tsx` als `TITLE`). „Zwicki“ ist nur noch der Arbeitsname in Code, Tönen und Ordner und darf nirgends sichtbar oder zu hören sein.
- Grund: Zwicki ist schon die Hauptfigur von ZwergeZauber.de und das Maskottchen von Kartenzwicker.com. Verworfen: Zwicko (zwei Kinderbücher), Zwicker (Nachname, Marken), Zwixxdi, Zwicksdie, Zwickolin.
- Eigene Recherche vom 01.01.2027, keine Rechtsberatung: „Zwickbert“ ohne Treffer bei Marken (DE, EU, CH, international), zwickbert.de nicht registriert, kein Instagram-Profil gefunden; nur Spitznamen und ein kleiner YouTube-Kanal @ZWICKBERT. „Warum zwickt's?“: keine Marke, warumzwickts.de nicht registriert, @warumzwickts bei Instagram, TikTok und YouTube nicht gefunden. Der Nutzer will keinen Anwalt beauftragen.


Eigenes Instagram-Format, falls die Praxis die Wolli-Reels nicht übernimmt. **Nichts von der Praxis verwenden:** kein Wolli, kein Logo, keine Telefonnummer.

- **Zwicki ist Entwurf A, der Knubbel (koralle)**, vom Nutzer gewählt am 01.01.2027. B und C sind verworfen.
- Folge 01: `output/zwickbert-01_gelenke-knacken.mp4`, Text für die Beschreibung daneben. Code `src/Zwicki01.tsx` (Vorlage für neue Folgen: `PH` Wörter, `BG` Farben je Kapitel, `SPOTS` Standorte, `Scenes` Grafiken).
- Folge 02: `output/zwickbert-02_morgens-groesser.mp4`, Code `src/Zwicki02.tsx`. **Neue Vorlage:** Die gemeinsamen Teile (Wörter, Farben, Zwicki mit Greifarmen, Person im Schlafanzug, Klemmbrett, Sprechblasen, Schluss mit Hinweis) liegen in `src/zwicki-kit.tsx`; eine neue Folge braucht nur `plan` und `scene`.
- Folgen 03 bis 09 (01.01.2027), Code `src/Zwicki03.tsx` bis `src/Zwicki09.tsx`: 03 Muskelkater, 04 eingeschlafener Fuß, 05 Musikantenknochen, 06 Wadenkrämpfe, 07 Seitenstechen, 08 Schluckauf, 09 Gänsehaut.
- Folgen 10 bis 16 (01.01.2027), Code `src/Zwicki10.tsx` bis `src/Zwicki16.tsx`: 10 Hexenschuss, 11 Hirnfrost, 12 zuckendes Augenlid, 13 schwarz vor Augen, 14 Zucken beim Einschlafen, 15 Schrumpelfinger, 16 Gähnen. Weitere Grafiken (Gesicht, Auge, Bett, Kopf im Schnitt, Finger, Hand, Hund, Mützen …) in `src/zwicki-props.tsx`.
- Folgen 17 bis 23 (01.01.2027), Code `src/Zwicki17.tsx` bis `src/Zwicki23.tsx`: 17 laufende Nase, 18 Magenknurren, 19 sich selbst kitzeln, 20 Lesen im Auto, 21 rot werden, 22 Mückenstich, 23 Ohrendruck im Flugzeug. Weitere Grafiken (Nase, Magen, Darm, Fußsohle, Feder, Auto, Buch, Ohr im Schnitt, Mücke, Flugzeug …) in `src/zwicki-stuff.tsx`.
- **Aktuelle Vorlage für neue Folgen: `src/Zwicki20.tsx` mit `src/zwicki-parts.tsx`, `src/zwicki-props.tsx` und `src/zwicki-stuff.tsx`.** Der Text steht als Skript im Code (eine Zeile je Einblendung, `/` neue Textzeile, `*Wort` groß, `!Wort` groß und rot, `~` helle Schrift) und holt sich die Zeiten aus `zwicki-NN-words.json`. Passt ein Wort nicht zur Aufnahme, bricht das Rendern ab. `T("Wort", n)` gibt die Zeit des n-ten Vorkommens: bei kleinen Wörtern (der, dann, und) die Nummer genau prüfen.
- Quellenzeile im Bild: `source`, die Szene rückt dann von selbst hoch (`lifted`). Breite Böden mit `<G wide>`. Arme, die auf die andere Seite greifen, laufen hinter dem Körper, nie vor dem Gesicht.
- Schon benutzte Startbilder, jede neue Folge bekommt ein anderes: 01 Gelenke, 02 Zwicki stampft die Person kleiner (Flieder), 03 Zwicki zieht auf der Treppe am Beinmuskel (orange), 04 Fuß mit Schlafmütze (rosa), 05 Hammer am Ellenbogen auf dem Tisch (blau), 06 Nacht mit Mond und gezwickter Wade (dunkelblau), 07 Läufer mit Gabel (grün), 08 Zwicki hüpft in der Brust (türkis), 09 Zwicki zupft Härchen im Schnee (hellblau), 10 mit Hexenhut und Bogen (sandfarben), 11 Eiszapfen auf den Kopf (creme), 12 Riesenauge (hellviolett), 13 Lichtkegel im Dunkeln (schwarz), 14 Sturz durch die Wolken (violett), 15 Badewanne (fast weiß), 16 im gähnenden Mund (limette), 17 Riesennase tropft auf den Regenschirm (graublau), 18 knurrender Magen (karamell), 19 Fußsohle und Feder (mint), 20 lesend im gelben Auto (petrol), 21 malt ein Gesicht rot an (weinrot), 22 reitet auf der Mücke (dunkelgrün), 23 auf dem Flugzeug mit dicken Ohren (apricot).
- **Stimme von Zwicki: „Rumble Rufus“ (rau und tief)**, ElevenLabs voice_id `6H3bSMYtaOIq4PGDaXum`, Modell `eleven_v4`, `[friendly, playful]` davor, ein Take; vom Nutzer gewählt am 01.01.2027. „Fips“ abgelehnt („spricht durch die Nase“): keine Quietsch- oder Comicstimmen. Die anderen Proben liegen in `assets/stimmen-auswahl/`.
- Wortzeiten stehen im Ergebnis, Mund mit `wolli-reels/src/mouth.py`. Stimme tauschen: in `src/Zwicki01.tsx` nur `NEW` (Wortanfänge der neuen Stimme), `SECONDS` und die Munddatei ersetzen, alles andere wandert mit.
- Zwicki steht auf oder neben der Grafik und verursacht selbst, was erklärt wird. Schluss: Frage an die Zuschauer, dann Hinweis.
- Schnell rendern: drei Abschnitte mit `--frames=… --muted` parallel, Ton getrennt als wav, mit ffmpeg zusammenfügen.
- Look: knallige Hintergrundfarbe mit Strahlen, dunkelblaue Schrift, Zwicki ist selbst der Übeltäter.
- Von den Wolli-Reels gelten weiter: eigenes Startbild je Folge, offene Augen im ersten Bild, mittige Aufteilung, Platz für Knöpfe und Beschreibung, Du-Form, keine Heilversprechen oder Diagnosen.
- Code: `src/Zwicki.tsx`, `src/zwicki-entry.tsx`; braucht `wolli-kit.tsx`, `frage-mouth.json` und die Töne aus `wolli-reels/`. Rendern mit `--timeout=600000`.

## Englische Probe (01.01.2027)
Folge 11 auf Englisch: `englisch/`, Code `src/Zwicki11en.tsx`, gleiche Stimme (Rumble Rufus, `eleven_v4`, 591 Credits). Die festen Texte (Kopfzeile, Schlusstitel, Hinweis) kommen aus `lang: EN` in `src/zwicki-kit.tsx`; ohne Angabe bleibt alles deutsch. Die Figur heißt auf Englisch **Twingebert** (vom Nutzer am 01.01.2027 gewählt): Kopfzeile „TWINGEBERT EXPLAINS“, Schlusstitel seit 02.01.2027 „Twingebert explains your body“ (vorher „Why the twinge?“, vom Nutzer nicht verstanden; „twinge“ ist kein Alltagswort). Statt 112 steht „SOS“ auf dem Telefon, weil die Nummer je Land anders ist. Ein englisches Konto soll getrennt vom deutschen laufen.

### Englische Namen, geprüft am 01.01.2027 (gewählt: Twingebert)
Geprüft: Websuche, WIPO-Markendatenbank (US, GB, EU, DE, international), .com und .de, Instagram, TikTok, YouTube. Keine Rechtsberatung.
- **Twingebert** (Empfehlung, mit Titel „Why the Twinge?“, Konto `whythetwinge`): überall nichts gefunden. „twinge“ allein ist in GB für Klasse 10 (Medizingeräte) eingetragen.
- **Pinchbert**: Adressen frei; nur eine Kletterroute und ein Hummer-Namensgenerator nutzen den Namen.
- **Twingsby**, **Tinglebert**: nichts gefunden.
- **Crampbert**: nichts gefunden, aber nah an der Marke „Rambert“ (Klasse 41, Unterhaltung/Bildung).
- Verworfen: Ouchbert (Instagram und YouTube belegt), Pinchworth (Comicfigur, .com belegt), Mr. Twinge (Romanfigur), Achebert (Kürzel einer echten Person), „Why Does It Hurt“ (.com belegt, sehr allgemein, naher Songtitel von Whitney Houston).

## Ränder (gemessen am 01.01.2027)
Regel: Figur und Zeichnungen stehen als Gruppe mittig zwischen x = 80 und x = 935 (Instagram-Knöpfe ab x = 940, y ab 900). Nur durchgehende Flächen (Boden, Tisch, Himmel, Arm oder Bein, das aus dem Bild läuft) dürfen bis an den Rand. Helfer `fit()` in `src/zwicki-parts.tsx`, Figur bei Größe 0.84 auf x = 288. Messen am fertigen Video: `python3 src/rand-messen.py <video>`, keine Ausgabe hinter dem Namen heißt sauber.
- Folge 11 (deutsch und englisch): umgebaut, sauber.
- Folgen 02 bis 10 und 12 bis 23: Figur meist nur 30 bis 45 px vom linken Rand, Zeichnungen oft bis x = 950 bis 1050. Noch nicht geändert.
- Lesbarer Text im Knopfbereich: 02 (Schild „morgens“ am Startbild), 08 (Quellenzeile, im Code schon behoben, Video noch nicht neu gerendert).
- Folge 01: nur kleine Abweichungen (links 52, rechts 962).

## Hinweis, Pflicht am Ende jeder Folge (mindestens 5 Sekunden lesbar)
> Gut zu wissen: Allgemeine Information, kein Ersatz für eine Untersuchung oder Behandlung. Starke, neue oder anhaltende Beschwerden bitte ärztlich abklären lassen.

In jede Beschreibung:
> Dieses Video informiert allgemein und ersetzt keine ärztliche oder physiotherapeutische Untersuchung, Diagnose oder Behandlung. Bei starken, neuen oder anhaltenden Beschwerden lass dich bitte ärztlich untersuchen.

Der Hinweis macht falsche Aussagen nicht wett: Jede Folge vor dem Veröffentlichen mit Quellen abgleichen und in `PRUEFUNG.md` festhalten (der Nutzer hat keine Fachperson zum Gegenlesen), Text und Impressum einmal rechtlich prüfen lassen.


## Profil @warumzwickts (Stand 01.01.2027)
`profil/`: Profilbild (Code `src/ZwickbertProfil.tsx`), Profiltext, Zeitplan (Start 11.01.2027, Mo/Mi/Fr), Titelbilder und Vorschau. Die Reihenfolge ist so gewählt, dass im Raster keine gleichen Farben nebeneinander liegen.

## Figur ab 02.01.2027: „ganz pur“ (vom Nutzer gewählt)

Roter Knubbel mit dunkelblauer Brille, leuchtender Stirnlampe und dunkelblauen Turnschuhen, Zangen rot wie der Körper. Steht fest in `ZwickiA` (`src/Zwicki.tsx`) und gilt für Zwickbert und Twingebert. Verworfen: bunte Variante (goldene Zangen, Rucksack, „zu bunt“) und weißer Kittel (wirkt wie ein Arzt); Entwürfe in `src/ZwickbertForscher.tsx` und `proben/koerperforscher_*.png`. Kein „Doctor“, kein Stethoskop, kein Kreuz. Umgestellt: englische Folge 11 samt Titelbild, Profilbild. Alle deutschen Videos und das deutsche Titelbild zeigen noch die alte Figur und bekommen die neue beim Umbau.

## Lebendiger Stil (ab Folge 11, 01.01.2027)

Erst erlebt ein Mensch etwas im Alltag, dann geht die Kamera in den Körper, und dort macht Zwickbert in jedem Bild mit. Vorlage: `src/Zwicki11scene.tsx`. Vor dem Versand die fertigen Übergänge Bild für Bild ansehen: Figur nie doppelt, keine Reste vom vorigen Bild, nichts über dem Text. Nach dem Notruf bleibt Zwickbert ruhig (`mood="calm"`), bevor er wieder fröhlich wird. Das Suchwort gehört in Bild, Ton und Beschreibung (englisch „brain freeze“; deutsch „Hirnfrost“, in Folge 11 nur im Bild und in der Beschreibung). Titelbilder: `Cover11` und `Cover11en`.

Notruf im Video nur, wenn das Thema selbst ein Notfall sein kann; bei harmlosen Themen reicht der Hinweis am Schluss, der Notruf steht dann nur in der Beschreibung. Neuer Schluss (`Outro` in `src/Zwicki11scene.tsx`, zuerst in der englischen Folge 11): keine Frage nach dem nächsten Thema (die Folgen stehen schon fest, Nutzer 01.01.2027), stattdessen zwickt die Figur das Herz (wird rot, kleine Herzen) und landet auf dem Folgen-Knopf („Follow“ wird „Following ✓“); gesprochen „Pinch the like button, and follow for more!“.

## Strafferer Ablauf (02.01.2027, zuerst Folge 11 englisch)
Nach einer ausführlichen Videoanalyse: 33 statt 40 Sekunden. Der Schmerz ist im ersten Bild da, Twingebert steht von Anfang an daneben, das Gehirn friert vor Sekunde 2 ein, „Nope!“ löst bei Sekunde 3 auf. Danach Blick aus dem Mund heraus, das Eis kommt hereingerast. Neue vollständige Aufnahme: `assets/zwicki-11-en2-vo.mp3` (503 Credits). Schluss: „Pinch that heart! Your body's got more secrets. Follow me!“, Herz und Folgen-Knopf größer, Hinweis ruhiger (`quiet` in `ZPlan`), stumme Schlusskarte nur noch rund 1,5 s. Technik: `reel(…, intro, tail)` in `src/Zwicki11scene.tsx`, Anfangsbilder `Pain` und `MouthIn` in `src/Zwicki11start.tsx`. Erstes Bild je Folge: der verrückteste Moment, jedes Mal aus einem anderen Blickwinkel.

Erstes Bild schlicht halten: normales Kind, Eis in der Hand, kalte Stirn, Schmerz. Keine Zacken um den Kopf (sah nach Federschmuck aus), kein Eisblock (nicht verstanden), Figur springt nicht in den Kopf (Rückmeldungen vom 02.01.2027). Vorlage des Nutzers umgesetzt: zugekniffene Augen schon im ersten Bild, Eiskristalle auf der Stirn, Atemwolke, kleine Eissplitter, großes Kind, Twingebert mit Schatten daneben.

## Englische Folgen nach den Startbild-Vorlagen (02.01.2027)

- Vorlagen des Nutzers: `vorlagen/`. Jedes Startbild wird danach im Code neu gezeichnet und bewegt.
- Gemeinsamer Baukasten: `src/zwicki-boy.tsx`. `Boy` ist ein Kind mit frei beweglichen Armen und Beinen, `episode()` setzt Szenen, Übergänge, Geräusche und den Schluss zusammen, `cover()` macht das Titelbild.
- Folgen: `src/Zwicki01en.tsx` bis `Zwicki09en.tsx` und `Zwicki11en.tsx`, fertige Dateien in `englisch/`.
- Regel: Dinge groß zeichnen. Im Körperinneren füllt das Bild fast die ganze Breite.
- Regel: viele Geräusche, rund 25 bis 30 pro Folge, jeweils genau auf der Bewegung. Die 22 Geräusche liegen in `assets/sfx/` (ElevenLabs) und müssen nach `public/sfx/` des Remotion-Projekts kopiert werden.
- Regel: Während ein Wort gesprochen wird, laufen die Geräusche mit halber Lautstärke (`duck` in `zwicki-boy.tsx`), in den Pausen voll. Nach jedem Rendern die Abschrift prüfen: Fehlen Sätze, überdecken die Geräusche die Stimme.

## Zehn deutsche Folgen „Zwickbert erklärt“ (02.01.2027, nach dem Produktionsbriefing)

Fertige Dateien in `deutsch/`: Video, Titelbild und Beschreibung je Folge. Die alten Fassungen in `output/` und die englischen in `englisch/` bleiben unverändert.
- Code: `src/ZwickiNNde.tsx` (Folge 10 = Nummer 11 im Code), angemeldet in `src/zwicki-de-entry.tsx`. Die Figuren und Bildteile kommen aus den englischen Dateien.
- **Regel vom Nutzer (02.01.2027): Stimme und Sprechweise nie eigenständig verändern.** Vor neuen Aufnahmen fragen, erst eine Probe schicken und mit der vertrauten Aufnahme vergleichen (Tonhöhe, Klang). Die frühere, um 6 % beschleunigte Fassung klang höher und aufgeregter (etwa 180 statt 160 Hz) und wurde verworfen.
- **Texte und Aufbau nach dem Produktionsbriefing bleiben; kein Zurück zu den alten Texten** (Nutzer, 02.01.2027). Die ruhigere Probe `assets/hoerprobe/folge1_neue-probe.mp3` wurde nicht gewählt, Maßstab ist der Klang der alten Aufnahme. Die Rohaufnahmen `assets/de2-roh/` ohne die 6 % Beschleunigung liegen messbar näher daran.
- **Nie beschleunigen:** Der Nutzer hat die Originalaufnahmen ohne Tempoänderung freigegeben (02.01.2027). `src/de2-original.py` baut sie aus `assets/de2-roh/`; gekürzt werden nur stille Pausen, wenn die Folge sonst über 30 s käme.
- Stimme: Rumble Rufus, Aufnahmen `assets/zwicki-NN-de2-vo.mp3`, Wortzeiten `src/zwicki-NN-de2-words.json`. Nicht neu erzeugen.
- Banner „ZWICKBERT ERKLÄRT“ überall gleich, rot mit weißem Rand. Hinweis am Ende im festen Wortlaut des Briefings.
- `Sc.cam` = Nahaufnahme um einen festen Punkt. Der Punkt liegt bei starkem Zoom über dem Bild, damit nichts in die Schrift wächst. `Sc.free` = Zwickbert bleibt dabei stehen.
- `^` im Skript = Schlüsselwort weiß mit dunklem Rand, für Orange und kräftiges Grün. Kein Rot auf Rot oder Orange.
- Am Ende hüpft Zwickbert von seinem letzten Platz zum Herz (`from`). Er geht nicht ab und kommt nicht doppelt.

## Deutsche Startbilder nach den Vorlagen des Nutzers (02.01.2027)

- Die Anfänge der Folgen 1 bis 9 sind nach den Startbildern des Nutzers gezeichnet (`SCENES[0]` in `ZwickiNNde.tsx`): großer Junge, eine klare Handlung mit den Händen, Zwickbert spielt mit, wenig Kleinkram. Der Gag der Folge (alter Arzt, schnarchender Fuß, Dose) kommt erst danach.
- `Boy` hat dafür die Option `hands` (`fist`, `grip`, `open` mit Richtung in Grad). Ohne die Option bleibt die Zeichnung wie in den englischen Folgen.
- Querlinien an der Messlatte nur gepunktet und die Messlatte höher als die Linie, sonst sieht es wie ein Galgen aus.
- Stand 02.01.2027: Alle zehn MP4 in `deutsch/` enthalten die Aufnahmen im Originaltempo und die neuen Anfänge (Folge 10 unverändert im Bild).
