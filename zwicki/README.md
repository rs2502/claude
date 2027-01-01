# „Warum zwickt's?“ mit Zwicki (Entwurf, Stand 01.01.2027)

Eigenes Instagram-Format, falls die Praxis die Wolli-Reels nicht übernimmt. **Nichts von der Praxis verwenden:** kein Wolli, kein Logo, keine Telefonnummer.

- **Zwicki ist Entwurf A, der Knubbel (koralle)**, vom Nutzer gewählt am 01.01.2027. B und C sind verworfen.
- Folge 01: `output/zwicki-01_gelenke-knacken.mp4`, Text für die Beschreibung daneben. Code `src/Zwicki01.tsx` (Vorlage für neue Folgen: `PH` Wörter, `BG` Farben je Kapitel, `SPOTS` Standorte, `Scenes` Grafiken).
- **Stimme „Fips“ abgelehnt (01.01.2027: „spricht durch die Nase“), keine Quietsch- oder Comicstimmen mehr.** Auswahl in `assets/stimmen-auswahl/`: 1 Rufus `6H3bSMYtaOIq4PGDaXum`, 2 Andy `hiRIE2rUsBxDiYaYgOk2`, 3 Kimi `oZ93adalcGPeqhpETMt5`; Entscheidung steht aus.
- Bisher in Folge 01: ElevenLabs „Fips“, voice_id `BVtH2XgLhGXTPkayqX7r`, Modell `eleven_v4`, `[mischievous, playful]` davor, ein Take. Wortzeiten stehen im Ergebnis, Mund mit `wolli-reels/src/mouth.py`.
- Zwicki steht auf oder neben der Grafik und verursacht selbst, was erklärt wird. Schluss: Frage an die Zuschauer, dann Hinweis.
- Schnell rendern: drei Abschnitte mit `--frames=… --muted` parallel, Ton getrennt als wav, mit ffmpeg zusammenfügen.
- Look: knallige Hintergrundfarbe mit Strahlen, dunkelblaue Schrift, Zwicki ist selbst der Übeltäter.
- Von den Wolli-Reels gelten weiter: eigenes Startbild je Folge, offene Augen im ersten Bild, mittige Aufteilung, Platz für Knöpfe und Beschreibung, Du-Form, keine Heilversprechen oder Diagnosen.
- Code: `src/Zwicki.tsx`, `src/zwicki-entry.tsx`; braucht `wolli-kit.tsx`, `frage-mouth.json` und die Töne aus `wolli-reels/`. Rendern mit `--timeout=600000`.

## Hinweis, Pflicht am Ende jeder Folge (mindestens 5 Sekunden lesbar)
> Gut zu wissen: Allgemeine Information, kein Ersatz für eine Untersuchung oder Behandlung. Starke, neue oder anhaltende Beschwerden bitte ärztlich abklären lassen.

In jede Beschreibung:
> Dieses Video informiert allgemein und ersetzt keine ärztliche oder physiotherapeutische Untersuchung, Diagnose oder Behandlung. Bei starken, neuen oder anhaltenden Beschwerden lass dich bitte ärztlich untersuchen.

Der Hinweis macht falsche Aussagen nicht wett: Jede Folge fachlich gegenlesen lassen, Quellen notieren, Text und Impressum einmal rechtlich prüfen lassen.
