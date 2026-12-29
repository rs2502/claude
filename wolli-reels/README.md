# Wolli-Reels – Automatik für „next“

Reel-Serie für **Therapie und Sport Wolters** mit dem Maskottchen **Wolli**.
Referenz: `output/12_ruecken-lws_dunkel_v2.mp4` und `output/12_ruecken-lws_hell_v2.mp4` (mit Zoom Through am Anfang und 3D-Karte am Schluss). Jedes neue Reel sieht genau so aus.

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
   - **Zoom Through am Anfang** (`ZoomThrough.tsx`): Die Kamera fliegt durch das Hook-Wort in die Anatomie. Pro Reel anpassen: `text`, Größe/Position und `focus` (Punkt mitten in einem dicken Buchstabenstrich, am Standbild ablesen) sowie die Stelle des roten Punkts im Bild (`spotStyle` bzw. `transformOrigin` + Verschiebung), damit hinter den Buchstaben die Anatomie liegt. Wolli bleibt immer davor.
   - **3D-Karte am Schluss** (`MapEnd.tsx` + `map-data.json`): in jedem Reel gleich, nichts ändern; nur der Startzeitpunkt („Dein Team …“) kommt aus den Wort-Zeitpunkten. Pin auf Am Bürgerpark 6, Bruchhausen-Vilsen. Der Hinweis „© OpenStreetMap“ muss sichtbar bleiben (Lizenz).
   - `public/` braucht außerdem `full-vo.mp3` (neue Stimme) und `spine-v2.png` (= Anatomie-Bild des Themas als PNG). Rendern mit `--timeout=180000`, sonst kann das Laden der Schrift abbrechen.
   - **Am schnellsten**: `src/r01/` (Ferse) als `src/r<NN>/` kopieren und in `Root.tsx` eintragen. Dort sind alle Zeiten echte Sprechzeiten aus `words.json`; `TEAM` bzw. `MAP_FROM` = Sekunde von „Dein Team“. Stimme `vo.mp3`, Mund: `python3 tools/mouth.py vo.mp3 mouth.json`, Zoom-Punkt: `node tools/focus.cjs WORT`. Nach `public/r<NN>/` gehören `vo.mp3` und `anatomie.png` (Bild auf 1080 × 1920 so gelegt, dass die rote Stelle rechts neben Wollis Bein liegt, etwa x 790, y 1050–1160).
5. **Prüfen**: Standbild jeder Szene, Safe Zone eingezeichnet; nichts verdeckt, nichts abgeschnitten, keine Linie durch Wörter.
6. Rendern (1080 × 1920, 30 fps) → `output/<NN>_<thema>_dunkel.mp4` und `output/<NN>_<thema>_hell.mp4`, beide dem Nutzer schicken.
7. `state.json`: Nummer in `done` eintragen, `next` hochzählen. Committen und pushen.

## Regeln aus dem Feedback
- Wolli: Aussehen exakt wie `assets/wolli-ref.png`, immer gleiche Größe, nie über Text, nie aus dem Bild.
- Text nie von Wolli verdeckt; rote Hervorhebung nur als Unterstrich (dunkel) bzw. Ellipse mit Abstand (hell).
- Logo am Ende ohne Rahmen, mittig, Anatomie gleitet vorher aus dem Bild.
- Du-Form überall. Keine erfundenen Angebote; Telefonnummer `04252 9384343`, Adresse `Am Bürgerpark 6, Bruchhausen-Vilsen`.
- Gesundheitstexte sind allgemeine Tipps – Nutzer auf fachliche Prüfung vor Veröffentlichung hinweisen.
