# Haus-Rundgang (macOS)

Native Mac-App (SwiftUI + WebKit), mit der du durch ein 3D-Haus aus dem Starter-Kit
„Floor plan → walkable 3D house“ läufst. Das Beispielhaus *Plan 2140 · The Linden* ist eingebaut;
weitere Häuser lädst du als Ordner. Läuft komplett offline (three.js und der Draco-Decoder sind gebündelt).

## Bauen

Voraussetzung: macOS 13.3 oder neuer und Xcode.

**In Xcode:** `HausRundgang.xcodeproj` öffnen, oben das Schema *HausRundgang* / *My Mac* wählen, ⌘R.

**Im Terminal:**

```bash
./build.sh
open Haus-Rundgang.app
```

Die App ist nur lokal signiert („Sign to Run Locally“). Auf deinem eigenen Mac startet sie direkt;
auf einem anderen Mac musst du sie beim ersten Start per Rechtsklick → *Öffnen* freigeben.

## Bedienung

| Aktion | Steuerung |
|---|---|
| Laufen | W A S D oder ↑ ↓ (seitlich: A / D) |
| Drehen | ← → oder Q / E |
| Rennen | Shift gedrückt halten |
| Umschauen | Maus ziehen (wie in Spielen: nach rechts ziehen = nach rechts schauen) |
| Irgendwohin gehen | Auf den Boden klicken – auch durch Wände hindurch auf einen Raum dahinter; die Figur findet den Weg durch die Türen |
| In einen Raum gehen | Raum auf der Karte oben links anklicken – beim Überfahren wird er hervorgehoben; die Figur läuft hinein, dreht sich zur besten Ansicht (Bett, Sofa, Fenster), tritt einen Schritt zurück und zoomt heraus |
| Zoomen | Mausrad oder zwei Finger auf dem Trackpad |
| Bodenbelag wechseln | Knopf *Swap finish* (Eiche ↔ Nussbaum) |
| Haus-Ordner öffnen | ⌘O, oder Ordner / `house.glb` aufs Fenster ziehen |
| Beispielhaus | ⌘1 |
| Demo-Rundgang (automatische Kamerafahrt) | ⌘D |
| Neu laden | ⌘R |
| Vollbild | ⌃⌘F |

Läuft man mit den Tasten knapp an einer Tür vorbei (bis ca. 90 cm), gleitet man automatisch hindurch.

## Eigenes Haus laden

Ein Haus-Ordner enthält:

- `house.glb` – das gebackene Modell (Pflicht)
- `nav.json` – Kollision, Startpunkt, Räume, Minimap-Ausschnitt (Pflicht)
- `minimap.png` – Grundriss für die Minimap (optional; fehlt sie, wird die Karte ausgeblendet)

In `nav.json` kannst du zusätzlich `"title"` und `"subtitle"` setzen, dann steht dein Name oben rechts
statt „The Linden“.

Im Starter-Kit sind alle Innentüren in `nav.json` geschlossen, begehbar sind dann nur die eingerichteten Räume.
So öffnest du sie und legst für jeden Raum eine Zone an (beim Beispielhaus schon erledigt):

```bash
python3 tools/open_doors.py plan.json nav.json
```

Die Minimap erzeugst du aus dem `plan.json` des Kits:

```bash
python3 tools/make_minimap.py plan.json nav.json minimap.png
```

## Aufbau

```
HausRundgang/
  HausRundgangApp.swift   Fenster, Menüs, Tastenkürzel
  ViewerModel.swift       WebView, Drag & Drop, haus://-Server für die Dateien
  Assets.xcassets         App-Icon (tools/make_icon.py)
  Web/index.html          der three.js-Viewer
  Web/three/              three.js 0.170 (MIT) + Draco-Decoder
  Web/sample/             Beispielhaus
tools/                    Minimap- und Icon-Generator, plan.json des Beispielhauses
```

Die Web-Dateien werden über ein eigenes URL-Schema (`haus://app/…`) aus dem App-Bundle geliefert,
damit Module, `fetch()` und WebAssembly wie auf einem Webserver funktionieren.
`house.glb`, `nav.json` und `minimap.png` kommen aus dem geöffneten Ordner, sonst aus `Web/sample/`.
Mit Rechtsklick → *Element untersuchen* öffnest du den Web-Inspektor.
