---
name: stil-uebernehmen
description: Turns a reference reel into a reusable editing style - measures cuts, zooms, colours, loudness and speech tempo, looks at type and layout, and saves the result as its own skill that can be applied to the user's videos. Use for "Stil übernehmen", "übernimm den Stil", "mach daraus einen Stil", "schneide wie dieses Reel", "copy this editing style".
---

# Stil übernehmen

Ein Referenzvideo rein, ein eigener Stil-Skill raus (wie „Mix“), den der Nutzer danach nur noch beim Namen nennt.
Antworten auf Deutsch, kurz, ohne Fachwörter.

**Grenze:** Übernommen wird die Machart (Tempo, Schrift-Art, Farben, Bewegung, Aufbau). Nie Material, Gesicht,
Stimme, Logo, Name, Musik oder Texte der Vorlage.

## 1. Vorlage
- Datei des Nutzers oder Link (`yt-dlp`, falls die Seite es zulässt; sonst um eine Bildschirmaufnahme bitten).
- **Bildschirmaufnahme:** App-Oberfläche mit `--crop X:Y:W:H` wegschneiden, Anfang und Ende mit `--start`/`--end`.
  Wiederholt sich das Reel in der Aufnahme, gehört der Teil nach dem Neustart zum Anfang. Übersetzte Reels: die
  Stimme ist nicht das Original, Sprechtempo nur als Richtwert.

## 2. Messen
Arbeitsdateien in das Scratchpad, nicht ins Repo.
```bash
ffmpeg -v error -y -i <video> -ac 1 -ar 16000 ton.wav
whisper ton.wav --model small --word_timestamps True --output_format json --output_dir .
python3 .claude/skills/stil-uebernehmen/scripts/analyze.py <video> <ordner> --words ton.json [--crop …] [--start …] [--end …]
```
Ergebnis: `style.json`, `overview.jpg` (ganzes Video), `cuts.jpg` (je 0,2 s vor und nach jedem Schnitt).

**Messwerte immer gegen die Bilder prüfen:**
- Weiche Überblendungen erkennt das Skript nicht, Blenden durch Schwarz/Weiß stehen extra. Sehr schnelle Schnitte
  (unter 0,3 s) fallen zusammen.
- `punch_ins_at_cuts` ist nur echt, wenn `cuts.jpg` davor und danach dasselbe Motiv zeigt.
- `zooms_in_shot` meint die Kamera; bewegte 3D-Szenen täuschen kleine Werte (unter ±8 %) vor.
- `accents` können auch von App-Knöpfen oder Haut stammen.

## 3. Ansehen
Beide Übersichten lesen, dann Einzelbilder in voller Größe (`ffmpeg -ss T -i … -frames:v 1`): Hook, zwei typische
Szenen, Untertitel, Schluss. Für Animationen 6–8 Bilder über eine halbe Sekunde. Festhalten:
- Aufbau: Hook, Abschnitte mit Sekunden, Schluss/CTA, Schleife
- Schrift: Art, Gewicht, Schreibweise, Größe und Lage in % der Höhe, Wörter pro Einblendung, Hervorhebung
- Bewegung: wie Elemente kommen und gehen, Dauer, Überschwingen
- Bildsprache: Hintergrund, Licht, Grafiken, wiederkehrende Elemente

Ton: Lautheit ist gemessen, hören kannst du nicht. Musikart und Soundeffekte nicht behaupten, sondern als Vorschlag
kennzeichnen oder den Nutzer fragen.

## 4. Stil speichern
Name vom Nutzer, sonst ein kurzer beschreibender (nicht der Name des Creators). `vorlage.md` nach
`.claude/skills/stil-<name>/SKILL.md` kopieren und **jede** Zeile mit konkreten Werten füllen: Sekunden, Pixel bei
1080 × 1920, Hex-Farben. Was nicht erkennbar war, als „nicht erkennbar, Vorschlag: …“ eintragen. Schriften durch eine
freie ähnliche ersetzen (Google Fonts). Kundenfarben haben beim Anwenden Vorrang.

## 5. Probe
Eine Szene von 3–5 s im neuen Stil mit Remotion (`~/claude-video-effects`) bauen, mit eigenem Text. Ein Standbild
neben die Vorlage legen, Abweichungen im Stil-Skill korrigieren. Probe und drei Sätze zum Stil an den Nutzer,
Rückmeldung in den Stil-Skill einarbeiten. Dann committen und pushen.
