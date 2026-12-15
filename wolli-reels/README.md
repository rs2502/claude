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
   - **Vorlage ist immer das zuletzt fertige Reel** (zurzeit `src/reels/Reel01Dark.tsx` und `src/reels/Reel01Light.tsx`); kopieren, Texte/Zeiten/Gesten/Bild tauschen.
   - **Dunkle Version** (Aufbau wie `WolliFull.tsx`): erstes Bild mit Hook in Cover-Typo (weiß/rot kursiv, Pinselstrich, Unterzeile, rotes „4 TIPPS“-Banner), feste Slots, Safe Zone (oben 269, unten 480, rechts 162, links 65 px), Untertitel mit grünem Marker, Schluss mit Logo + Telefonnummer, Wolli mittig
   - **Helle Version** (Aufbau wie `WolliAlt.tsx`, Wolli: s 0.8, x 260, y 1100; Anatomie-Bild in voller Höhe (1080 × 1920, von oben bis unten)): Muster-Stil (große Wörter über Wolli, Ellipsen um rote Wörter, Pillen, Sticker, Karten, Wisch-Übergänge), keine Untertitel, Kommentarzeile + Logo + Telefonnummer, Schleife zum Anfang
   - SCENES, Schlagwörter, Gesten (POSES) und Requisiten an das neue Thema anpassen; Zeiten aus den Wort-Zeitpunkten
   - Musik `assets/full-music.mp3` (0.16, Fade-out), Whoosh 0.18 (dunkel) / 0.1 (hell), Pop, Ding
5. **Prüfen**: Standbild jeder Szene, Safe Zone eingezeichnet; nichts verdeckt, nichts abgeschnitten, keine Linie durch Wörter.
6. Rendern (1080 × 1920, 30 fps) → `output/<NN>_<thema>_dunkel.mp4` und `output/<NN>_<thema>_hell.mp4`, beide dem Nutzer schicken.
7. `state.json`: Nummer in `done` eintragen, `next` hochzählen. Committen und pushen.

## Regeln aus dem Feedback
- **Anfang = Entwurf des Kunden** pro Thema (wie `assets/start-01-entwurf.png`): Bild ohne Wolli als Hintergrund, darauf der animierte, sprechende Wolli an derselben Stelle/Größe (Daumen hoch). Fehlt ein Entwurf für das Thema, den Nutzer danach fragen oder im gleichen Stil nachbauen.
- **Nur noch die dunkle Version** bauen (Entscheidung 15.12.2026).
- **Schluss = `assets/endframe-ohne-wolli.png`** (Entwurf des Kunden: Logo, Nummer, „Jetzt Termin vereinbaren“, Lichtkegel) als Hintergrund, darauf der **animierte, sprechende Wolli** groß und mittig (Mitte x 510 / y 1315, Skalierung 1.12, winkt rechts). Nie als Standbild.
- Anatomie-Bild so platzieren, dass der rote Schmerzpunkt neben Wolli frei sichtbar ist und das Körperteil erkennbar bleibt (nicht zu stark anschneiden).
- Helle Version: großes Wort spätestens 0,35 s nach Szenenbeginn, keine leeren Bilder; Ellipse darf das Wort darüber nicht schneiden.
- Untertitel (dunkel) mit halbtransparentem dunklem Hintergrund.
- Pillen/Zeilen nie über großen Wörtern oder Ellipsen; Karten mit Abstand zum Bildrand und nicht auf dem Anatomie-Bild.
- Wolli: Aussehen exakt wie `assets/wolli-ref.png`, immer gleiche Größe, nie über Text, nie aus dem Bild.
- Text nie von Wolli verdeckt; rote Hervorhebung nur als Unterstrich (dunkel) bzw. Ellipse mit Abstand (hell).
- Logo am Ende ohne Rahmen, mittig, Anatomie gleitet vorher aus dem Bild.
- Du-Form überall. Keine erfundenen Angebote; Telefonnummer `04252 9384343`.
- Gesundheitstexte sind allgemeine Tipps – Nutzer auf fachliche Prüfung vor Veröffentlichung hinweisen.
