# Wolli-Reels – finale Version, Automatik für „next“

Reel-Serie für **Therapie und Sport Wolters** mit dem Maskottchen **Wolli**.
**Finale Referenz** (festgelegt 15.12.2026): `output/01_ferse-plantarfaszie_dunkel.mp4` und `output/12_ruecken-lws_dunkel.mp4`.
Jedes neue Reel sieht genau so aus. Nur die **dunkle Version** wird gebaut.

## Wenn der Nutzer „next“ sagt

1. `state.json` lesen → `next` = Nummer. Bild `anatomie/<NN>_*.webp`.
2. **Text** (Du-Form, 30–35 s): Hook „<Beschwerde>?“ · „Mit diesen vier Tipps entlastest du … im Alltag.“ · „Erstens … Zweitens … Drittens … Viertens …“ (allgemein, fachlich unstrittig) · Schluss wörtlich „Bei anhaltenden Beschwerden helfen wir dir gerne weiter. Dein Team von Therapie und Sport Wolters.“
3. **Stimme**: ElevenLabs, voice_id `AnvlJBAqSLDzEevYr9Ap` (Ava), `eleven_v4`, Text mit `[warm, friendly]`, `generations_count: 1`. Wortzeiten → `src/words-<NN>.json`, Mund-Hüllkurve (RMS je Frame, 30 fps) → `src/mouth-<NN>.json`, MP3 → `public/vo-<NN>.mp3`.
4. **Video**: Remotion-Projekt `/root/claude-video-effects` (Skill `video-effects`). Dateien aus `src/`, `src/reels/`, `assets/`, `fonts/` dorthin kopieren (`src/` bzw. `public/`, Schriften nach `public/fonts/`).
   **Vorlage: `src/template/ReelDark.tsx`** → nach `src/Reel<NN>Dark.tsx` kopieren und nur die im Kopf genannten Stellen anpassen; in `Root.tsx` registrieren (1080 × 1920, 30 fps, 1020 Frames).
5. **Prüfen**: Standbild jeder Szene mit Safe Zone (oben 269, unten 480, rechts 162, links 65 px); nichts verdeckt, nichts abgeschnitten, keine Linie durch Wörter, rote Stelle der Anatomie sichtbar.
5b. Ist die Stimme länger als 32 s: END = Stimme + 0,4 s + ca. 2 s, Musik mit `atempo` auf diese Länge ziehen (wie `assets/music-36.mp3`).
6. Rendern → `output/<NN>_<thema>_dunkel.mp4`, dem Nutzer schicken.
7. `state.json`: in `done` eintragen, `next` hochzählen. Committen, pushen.

## Finale Gestaltung (nicht ändern)

- **Anfang**: Kundenentwurf, falls geschickt (Bild ohne Wolli + sprechender Wolli an gleicher Stelle, Daumen hoch – wie Reel 01). Sonst selbst gebaut im gleichen Stil (wie Reel 12): „<WORT>-“ weiß, „SCHMERZEN?“ rot (Open Sans Italic 800), roter Pinselstrich, „So entlastest du / <Objekt> / im Alltag“ (letzte Zeile grün), kleiner Wolli mit Daumen hoch + Strahlen, rotes „4 TIPPS“-Banner + weiße Pille „für den Alltag“ + grüner Unterstrich. Anatomie über volle Höhe.
- **Tipp-Szenen**: Tag „TIPP n“ oben links, Einleitung klein weiß, Schlagwort groß (Montserrat 900), rotes Wort mit Pinsel-Unterstrich, Infofeld, Untertitel unten mit grünem Wort-Marker auf halbtransparentem dunklem Hintergrund. Feste Slots, Safe Zone.
- **Wolli**: Aussehen wie `assets/wolli-ref.png` (#B0D724, dünne Kontur, Daumen-Hände, Füße nach außen, roter Mund), immer gleich groß und an gleicher Stelle (x 430, y 1020, Skalierung 0.92), spricht synchron, Gesten passend zum Text.
- **Anatomie**: rechts, volle Höhe, so platziert, dass die rote Stelle neben Wolli frei ist; gleitet vor dem Schluss nach rechts weg.
- **Schluss**: `assets/endframe-ohne-wolli.png` (Logo, Nummer 04252 9384343, „Jetzt Termin vereinbaren“, Lichtkegel) + großer sprechender Wolli mittig (x 510, y 1315, Skalierung 1.12), winkt mit dem rechten Arm **nach oben**. Nie als Standbild.
- **Ton**: Musik `assets/full-music.mp3` (0.16, Fade-out), Whoosh 0.18 bei Szenenwechseln, Pop bei Tags/Infos, Ding beim Schluss.
- Du-Form überall, keine erfundenen Angebote, Gesundheitstipps vor Veröffentlichung fachlich prüfen lassen.
