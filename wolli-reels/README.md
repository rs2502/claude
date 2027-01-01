# Wolli-Reels – Automatik für „next“

Reel-Serie für **Therapie und Sport Wolters** mit dem Maskottchen **Wolli**.
Referenz: `output/12_ruecken-lws_dunkel.mp4` und `output/12_ruecken-lws_hell.mp4`. Jedes neue Reel sieht genau so aus.

## Wenn der Nutzer „next“ sagt

1. `state.json` lesen → `next` = Nummer des Themas. Bild: `anatomie/<NN>_*.webp` (überspringen, was in `done` steht).
2. **Text schreiben** (Du-Form, 30–35 s gesprochen), immer dieser Aufbau:
   - Hook-Frage: „<Beschwerde>?“ (z. B. „Fersenschmerzen?“)
   - „Mit diesen vier Tipps …“
   - „Erstens: … Zweitens: … Drittens: … Viertens: …“ – je ein kurzer, allgemeiner, fachlich unstrittiger Tipp, keine Heilversprechen, keine Diagnosen
   - Schluss wörtlich: „Bei anhaltenden Beschwerden helfen wir dir gerne weiter. Dein Team von Therapie und Sport Wolters.“
3. **Stimme**: ElevenLabs `creative_generate_speech`, voice_id `AnvlJBAqSLDzEevYr9Ap` (Ava), model `eleven_v4`, Text mit `[warm, friendly]` davor, `generations_count: 1`. Wort-Zeitpunkte aus dem Ergebnis → `src/full-words.json`; Mund-Hüllkurve aus der MP3 berechnen (RMS je Frame, 30 fps) → `src/full-mouth.json`.
4. **Video bauen** mit dem Remotion-Projekt `/root/claude-video-effects` (Skill `video-effects`; Dateien aus `src/`, `assets/`, `fonts/` hierher nach `src/` bzw. `public/` kopieren):
   - Hintergrund `assets/bg-v2.jpg`, Anatomie-Bild bildfüllend rechts (wie die Wirbelsäule), Wolli nach `assets/wolli-ref.png` (animiert, spricht ab Frame 1)
   - **Dunkle Version** = `WolliFull.tsx`: erstes Bild mit Hook in Cover-Typo (weiß/rot kursiv, Pinselstrich, Unterzeile, rotes „4 TIPPS“-Banner), feste Slots, Safe Zone (oben 269, unten 480, rechts 162, links 65 px), Untertitel mit grünem Marker, Schluss mit Logo + Telefonnummer, Wolli mittig
   - **Helle Version** = `WolliAlt.tsx`: Muster-Stil (große Wörter über Wolli, Ellipsen um rote Wörter, Pillen, Sticker, Karten, Wisch-Übergänge), keine Untertitel, Kommentarzeile + Logo + Telefonnummer, Schleife zum Anfang
   - SCENES, Schlagwörter, Gesten (POSES) und Requisiten an das neue Thema anpassen; Zeiten aus den Wort-Zeitpunkten
   - Musik `assets/full-music.mp3` (0.16, Fade-out), Whoosh 0.18 (dunkel) / 0.1 (hell), Pop, Ding
5. **Prüfen**: Standbild jeder Szene, Safe Zone eingezeichnet; nichts verdeckt, nichts abgeschnitten, keine Linie durch Wörter.
6. Rendern (1080 × 1920, 30 fps) → `output/<NN>_<thema>_dunkel.mp4` und `output/<NN>_<thema>_hell.mp4`, beide dem Nutzer schicken.
7. `state.json`: Nummer in `done` eintragen, `next` hochzählen. Committen und pushen.

## Regeln aus dem Feedback
- Wolli: Aussehen exakt wie `assets/wolli-ref.png`, immer gleiche Größe, nie über Text, nie aus dem Bild.
- Text nie von Wolli verdeckt; rote Hervorhebung nur als Unterstrich (dunkel) bzw. Ellipse mit Abstand (hell).
- Logo am Ende ohne Rahmen, mittig, Anatomie gleitet vorher aus dem Bild.
- Du-Form überall. Keine erfundenen Angebote; Telefonnummer `04252 9384343`.
- Gesundheitstexte sind allgemeine Tipps – Nutzer auf fachliche Prüfung vor Veröffentlichung hinweisen.

## Zweites Format: „Wolli erklärt“ (Test, 01.01.2027)
Eine Frage pro Reel, nicht Teil der „next“-Reihe (`state.json` bleibt unverändert). Testreel: `output/frage-01_gelenke-knacken.mp4`.
- Aufbau: Frage (Kontext) → verbreiteter Irrtum → „Falsch!“ + echte Antwort → überraschender Beleg mit Quelle im Bild → wann abklären → Schluss wörtlich wie oben.
- **Jede Folge bekommt ein eigenes Startbild**, das sofort das Thema zeigt und schon in Bewegung ist: eigene Szene, eigene Hintergrundfarbe, eigene Textanordnung, kein Fragezeichen als Standard. Gleich bleiben nur Wolli, Schrift, Farben und das Schild „Wolli erklärt“. Vor dem Rendern mit `output/startbilder-vergleich.png` vergleichen und das neue Startbild dort ergänzen. Bisher: 01 knackende Riesenhände vor Comic-Blitz (dunkelblau), 02 Messlatte, Morgen/Abend geteilt (orange/violett), 03 Treppe mit Kater am Bein, Text links (petrol).
- **Im ersten Bild sind Wollis Augen offen** und schauen den Zuschauer an. Zukneifen (`strain`) nur kurz im passenden Moment. Der Mund passt zum Gefühl: `mood` mit `shock` (große Augen, runder Mund) oder `pain` (hängende Lider, Mund nach unten).
- Grafiken dürfen sich ineinander verwandeln; ein Fragezeichen neben Wolli verwandelt sich in das, was die Antwort braucht (Knochen, Gasblasen, Uhr, Lupe, Haken).
- Alle gesprochenen Wörter stehen Wort für Wort oben, daher keine zusätzlichen Untertitel. Safe Zone mit `--props='{"guides":true}'` einblenden.
- Code: `src/Frage01.tsx`, `src/frage-entry.tsx`, `src/frage-mouth.json`; Stimme `assets/frage-01-vo.mp3` (im Projekt als `public/frage-vo.mp3`), Knackgeräusch `assets/sfx-crack.wav`.
- Rendern: `npx remotion render src/frage-entry.tsx Frage01 out.mp4`
- Folge 02: `output/frage-02_morgens-groesser.mp4`. `src/wolli-kit.tsx` enthält Wolli, Fragezeichen, Wörter, Schluss und Ton; die Folge liefert nur Plan (Zeiten, Posen, Texte, Quellen) und ihr Objekt. In `src/frage-entry.tsx` eintragen, rendern mit `npx remotion render src/frage-entry.tsx Frage02 out.mp4 --timeout=90000`.
- Folge 03: `output/frage-03_muskelkater.mp4` (`src/Frage03.tsx`). Anderer Einstieg als 01/02: kein „Falsch!“, sondern Informationslücke („Aber dabei fehlt ein Puzzleteil“), das Teil fällt bei der Auflösung an seinen Platz. Nach dem Posten die Wiedergabezeit mit 01/02 vergleichen. Quellen: Milchsäure nach 30–60 Min. normal (Szymanski 2001), Bergab-Versuch (Schwane u. a. 1983), Bewegung lindert vorübergehend (Cheung u. a. 2003).
- **Bühne ab Folge 03 (Wunsch vom 01.01.2027): Wolli sitzt nicht mehr unter der Grafik, sondern steht daneben und macht mit** (setzt das Puzzleteil ein, blättert um, klebt Pflaster, läuft bergab). Nur beim Logo mittig. Einstieg luftig: Fragezeichen links, Wolli rechts, nichts auf seinem Kopf. Im Plan: `stage(v)` = Position und Füße, `reach(v)` = Handziele; Plätze links x 235, rechts x 745, Grafik auf seiner Höhe. Neue Folgen nach `src/Frage03.tsx` bauen (01 und 02 sind inzwischen genauso umgebaut). Gemeinsame Helfer im Baukasten: `hopTo` (Platzwechsel), `win`, `Scene`, `At`, `strain`.
- **Aufteilung (Wunsch 01.01.2027, nach Screenshot aus dem Feed): alles mittig auf x = 540**, Szene tiefer und etwas größer. Frei bleiben oben 14 % (269 px), unten 25 % (480 px, Name und Beschreibung), Seiten 65 px. Die Knöpfe liegen nur rechts unten (ab etwa x 940, y 900): Text und Zahlen dort links davon halten. Metas 35 % unten gelten für Werbeanzeigen und lassen im Feed zu viel leer. Im Plan `compact: true` und `textDrop: 12`; `guides` zeigt beide Zonen. Quellenzeile mit `dx` von Wollis Füßen wegrücken.
- **Rendern mit `--timeout=600000`**: Ein Hilfs-Tab von Remotion gibt die Schriften nie frei; dauert das Rendern länger als die Frist, bricht es mit „Loading fonts“ ab.
- Mund-Hüllkurve: `python3 src/mouth.py <stimme.mp3> <ziel.json>`. Ton am Ende auf -14 LUFS bringen (`loudnorm=I=-14:TP=-1.5`).
