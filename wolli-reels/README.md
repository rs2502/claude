# Wolli-Reels – Automatik für „next“

Reel-Serie für **Therapie und Sport Wolters** mit dem Maskottchen **Wolli**.
**Nur noch die dunkle Version bauen** (Vorgabe des Nutzers vom 29.12.2026, gilt für alle weiteren Reels).
Referenz: `output/01_ferse-plantarfaszie_dunkel_v4.mp4` (Code `src/r01/Dunkel.tsx`). Jedes neue Reel sieht so aus, **nur das Startbild wechselt** (Vorgabe des Nutzers vom 02.01.2027).

**Aktuelle Fassungen** (Stand 02.01.2027: eigenes Startbild, Safe Zone nachgemessen, 3D-Karte am Schluss):

| Reel | Video | Code |
|---|---|---|
| 01 Ferse | `output/01_ferse-plantarfaszie_dunkel_v4.mp4` | `src/r01/Dunkel.tsx` |
| 02 Achillessehne | `output/02_achillessehne_dunkel_v3.mp4` | `src/r02/Dunkel.tsx` |
| 12 Rücken | `output/12_ruecken-lws_dunkel_v4.mp4` | `src/r12/Dunkel.tsx` |

Titelbilder für Instagram: `output/titelbilder/<NN>.png`. Alles andere in `output/` sind ältere Fassungen. `*_kundenstart.mp4` = Startbild im Kundenentwurf mit altem Schluss (Code `src/reels/`, `src/template/`); `*_wolf.mp4`, `*3d*` und `3d/` = Tests mit 3D-Figuren, vorerst geparkt.

## Startbilder: in jedem Reel ein anderes

Nie zweimal dasselbe Startbild hintereinander. Wolli, Farben, Schriften und die Karte bleiben gleich.

| Startbild | Code | Reels |
|---|---|---|
| Sprechblase („Autsch, meine Ferse!“) | `StartBlase` in `src/start/Start.tsx` | 01, 06, 10 |
| Handy-Nachricht (der Körperteil schreibt) | `StartNachricht` | 02, 07 |
| Scan (blau, Fenster in Farbe) | Entwurf `StartScan` in `src/start/Entwuerfe.tsx`, beim Bau animieren | 03, 08, 11 |
| Nahaufnahme („Tut's hier weh?“) | Entwurf `StartNah`, beim Bau animieren | 04, 09 |
| Riesenwort (volles rotes Wort hinter der Anatomie, nie durchsichtig) | `StartWort` | 12, 05 |

Einbau: `Cover` in `src/r<NN>/Dunkel.tsx`; es endet kurz vor „4 TIPPS“ (`COVER_END`). Bild 0 muss schon lesbar sein.

## Instagram Safe Zone (immer nachmessen)

Oben 269, unten 480, rechts 162, links 65 px frei, also x 65–918, y 269–1440. Gilt für Text, Schilder und Wolli in **jeder** Szene samt Karte; Untertitel sind einzeilig. Reel in `src/start/safe-index.tsx` eintragen, diese Datei bündeln, dann `node tools/safe-check.cjs <bundle> Safe01 …`. Beim Riesenwort meldet die Messung die ungestauchte Breite: dort an den Pixeln prüfen. Erlaubt sind nur Elemente, die beim Abräumen des Startbilds (letzte 0,15 s) hinausfliegen.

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
   - **Dunkle Version** = `WolliFull.tsx`: erstes Bild mit Hook in Cover-Typo (weiß/rot kursiv, Pinselstrich, Unterzeile, rotes „4 TIPPS“-Banner), feste Slots, Safe Zone (oben 269, unten 480, rechts 162, links 65 px), Untertitel mit grünem Marker
   - SCENES, Schlagwörter, Gesten (POSES) und Requisiten an das neue Thema anpassen; Zeiten aus den Wort-Zeitpunkten
   - Musik `assets/full-music.mp3` (0.16, Fade-out), Whoosh 0.18, Pop, Ding
   - **Startbild** nach der Tabelle oben. (`ZoomThrough.tsx` = alter Anfang, nicht mehr verwenden.)
   - **3D-Karte am Schluss** (`MapOutro.tsx` + `map-real.json`, erzeugt mit `tools/map-real.py`, Vorbild „3D Maps“ von jyl.optics): in jedem Reel gleich, nichts ändern. Echte Karte, Norden oben, echte Hausgrundrisse, Wald, Bahnlinie, Straßennamen „Am Bürgerpark“ und „Homfelder Straße“ (Vorgabe des Nutzers: Lage muss stimmen und wiederzuerkennen sein). Ablauf: flache Straßenkarte wischt von oben herein → kippt → Häuser wachsen → Pin fällt auf Am Bürgerpark 6 → „BRUCHHAUSEN-VILSEN“ riesig → rote Welle durch die Häuser → Logo, Telefonnummer, Adresse. Wolli bleibt links davor und zeigt auf den Pin. Start `MAP` = `MAP_LEAD` vor „Dein Team“; Töne aus `MAP_SOUND`. Der Hinweis „© OpenStreetMap“ muss sichtbar bleiben (Lizenz). (`MapEnd.tsx` ist die alte Karte, nur noch für alte Fassungen.)
   - `public/` braucht außerdem `full-vo.mp3` (neue Stimme) und `spine-v2.png` (= Anatomie-Bild des Themas als PNG). Rendern mit `--timeout=1800000` (30 min): Der Zeitgeber von `delayRender("Loading fonts")` wird nie abgestellt und bricht sonst jeden Render ab, der länger als das Limit dauert („Loading fonts … not cleared“), obwohl Schriften und Bilder in Ordnung sind. Ist die Stimme länger als 31,6 s, `END` = `MAP` + mindestens 5,8 s setzen und die Musik mit `atempo` auf diese Länge ziehen (wie `assets/music-37.mp3`).
   - **Am schnellsten**: `src/r01/` (Ferse, ohne `Hell.tsx`) als `src/r<NN>/` kopieren und in `Root.tsx` eintragen. Dort sind alle Zeiten echte Sprechzeiten aus `words.json`; `TEAM` = Sekunde von „Dein Team“. Stimme `vo.mp3`, Mund: `python3 tools/mouth.py vo.mp3 mouth.json`. Nach `public/r<NN>/` gehören `vo.mp3` und `anatomie.png` (Bild auf 1080 × 1920 so gelegt, dass die rote Stelle rechts neben Wollis Bein liegt, etwa x 790, y 1050–1160).
5. **Prüfen**: Safe Zone mit `tools/safe-check.cjs` messen, Standbild jeder Szene ansehen; nichts verdeckt, nichts abgeschnitten, keine Linie durch Wörter.
6. Rendern (1080 × 1920, 30 fps) → `output/<NN>_<thema>_dunkel.mp4`, dem Nutzer schicken.
7. `state.json`: Nummer in `done` eintragen, `next` hochzählen. Committen und pushen.

## Regeln aus dem Feedback
- Wolli: Aussehen exakt wie `assets/wolli-ref.png`, immer gleiche Größe, nie über Text, nie aus dem Bild.
- Text nie von Wolli verdeckt; rote Hervorhebung nur als Unterstrich.
- Logo am Ende ohne Rahmen, mittig; die Karte wischt vorher über die Anatomie.
- Du-Form überall. Keine erfundenen Angebote; Telefonnummer `04252 9384343`, Adresse `Am Bürgerpark 6, Bruchhausen-Vilsen`.
- Gesundheitstexte sind allgemeine Tipps – Nutzer auf fachliche Prüfung vor Veröffentlichung hinweisen.
