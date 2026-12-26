---
name: gl-transitions
description: Joins clips and images into one video with 123 GL transitions (cube, cross zoom, film burn, glitch, page curl, wipes …) in Remotion. Use for "Übergang", "Übergänge zwischen den Clips", "Clips zusammenschneiden", "GL Transition", "transition between clips", or when several clips or photos should become one video.
---

# GL-Übergänge

Fügt Clips und Bilder mit Shader-Übergängen zu einem Video zusammen. Der Code liegt in `src/` und wird in das
Remotion-Projekt `~/claude-video-effects` (Skill `video-effects`) nach `src/gl/` kopiert. Cloud-Sitzungen machen das
beim Start; fehlt der Ordner: `bash .claude/skills/gl-transitions/scripts/install.sh`. Änderungen immer hier in
`src/` machen und das Skript neu ausführen, sonst sind sie in der nächsten Sitzung weg.

## Ablauf

1. **Material** nach `~/claude-video-effects/public/` kopieren. Handy-Videos vorher auf feste Bildrate bringen
   (ffmpeg-Befehl in `video-effects`, Schritt 2).
2. **Übergang wählen**: `katalog.jpg` ansehen (jeder Übergang bei 45 %). Ohne Wunsch des Nutzers:
   | Anlass | Übergänge |
   |---|---|
   | ruhig, Praxis, Portrait | `fade`, `directionalwipe`, `LinearBlur`, `crosswarp` |
   | Tempo, Sport, Reel | `CrossZoom`, `SimpleZoom`, `directionalwarp`, `cube` |
   | Tech, Störung | `GlitchDisplace`, `GlitchMemories`, `StripDatamoshGlitch` |
   | Film, warm | `FilmBurn`, `burn`, `Overexposure` |

   Ein oder zwei Übergänge pro Video, sonst harte Schnitte. Dauer 0,3–0,6 s, bei ruhigen bis 0,8 s.
3. **Plan** als JSON schreiben (nicht in `public/`):
   ```json
   {"width": 1080, "height": 1920, "fps": 30,
    "clips": [
      {"src": "a.mp4", "startAt": 1.5, "duration": 3, "transition": {"name": "CrossZoom", "duration": 0.5}},
      {"src": "foto.jpg", "duration": 2.5, "transition": {"name": "cube", "duration": 0.6, "params": {"persp": 0.7}}},
      {"src": "b.mp4", "duration": 4, "volume": 0}
    ],
    "audio": [{"src": "musik.mp3", "volume": 0.16}]}
   ```
   - `duration` enthält die Überlappungen: Gesamtlänge = Summe der Clips − Summe der Übergänge.
   - Ein Videoclip braucht in der Quelle Material für `startAt + duration`.
   - Ohne `transition` harter Schnitt. Der Ton der Clips blendet während des Übergangs über.
   - Läuft eine Sprecherstimme durch, gehört sie in `audio`; die Clips bekommen `"volume": 0`.
   - Parameter und Standardwerte: `node_modules/gl-transitions/gl-transitions.json`, Feld `params`.
4. **Rendern** (im Remotion-Projekt):
   ```bash
   npx remotion render src/gl/index.tsx ClipsVideo out/video.mp4 --props=plan.json --gl=swangle
   ```
   `--gl=swangle` ist in der Cloud nötig (keine Grafikkarte), am eigenen Rechner `--gl=angle`.
5. **Prüfen**: aus jedem Übergang drei Bilder (Anfang, Mitte, Ende) ansehen, dann erst schicken.

Untertitel und Effekte danach: fertiges Video als `video` in `video-effects` verwenden.

## Gut zu wissen
- Meldungen `blob:… ERR_FILE_NOT_FOUND` beim Rendern sind harmlos: Remotion gibt gelesene Bilder frei.
- Geht nur zwischen Bildern und Videos, nicht zwischen animierten React-Szenen. Solche Szenen (z. B. Wolli-Reels)
  zuerst einzeln rendern.
- `displacement` und `luma` fehlen, weil sie ein drittes Bild brauchen.
- Einzelner Übergang in eigenem Code: `<GlTransition name from to progress params />` aus `src/gl/GlTransition.tsx`.
- Katalog neu bauen: `gl-a.jpg` und `gl-b.jpg` (9:16) in `public/`, Komposition `GlCatalog` rendern, mit
  `ffmpeg -vf "scale=150:-2,tile=21x6"` zusammensetzen.
- Paket `gl-transitions` 1.75.0, MIT; einzelne Shader BSD (Feld `license`).
