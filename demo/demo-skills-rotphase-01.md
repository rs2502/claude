# Demo: drei neue Skills an einem Beispiel

Beispielmaterial: das freigegebene Skript **Rotphase #1 „Die Tür“** (deutsche Fassung,
~25 s, 9:16). Es dient nur als Testmaterial; jedes andere Skript funktioniert genauso.

Annahmen: Novas genaues Aussehen ist nirgends beschrieben. Es steht unten als Platzhalter
`[NOVA_ID]` und wird mit einem echten Referenzbild ersetzt. Licht: bedeckter Tag.

---

## 1. `cinematic-director` – Shotliste + Keyframe-Prompts

### Regeln für alle Shots (aus dem „Director's Book“)

```text
NOVA_ID:   [Beschreibung aus Novas Referenzbild: Alter, Gesicht, Haare, Kleidung – wörtlich in jedem Prompt]
LOCK_CAR:  driver's seat of a compact modern hatchback, grey fabric seats, black dashboard,
           phone mounted on the dashboard facing the driver, city street at a red light
           visible through the windscreen
LIGHT:     overcast daylight through the windscreen, soft, from camera-front-left,
           3:1, no hard shadows; the red traffic light is the only saturated colour
NEG_BASE:  no rendered text, no watermark, no extra people in the car, no face or outfit
           change, no hands leaving the steering wheel while driving
```

### Shotliste (kompakt)

| # | Zeit | Funktion | Bild | Kamera | Risiko |
|---:|---|---|---|---|---|
| 01 | 0:00–0:04 | Hook: „Nicht dein Gehirn ist schuld. Die Tür.“ | MCU, Handy-Perspektive vom Armaturenbrett, Nova oberes Bilddrittel, Ampel-Rot unscharf hinten | locked | Grün |
| 02 | 0:04–0:06 | Insert: rote Ampel durch die Scheibe (verdeckt Schnitt, setzt Ort) | CU Ampel, Regentropfen-frei, 85 mm | locked | Grün |
| 03a | 0:06–0:12 | Studie erklären | wie 01 | locked | Gelb – Lippensync |
| 03b | 0:12–0:19 | Warum + Trick | Jump-Cut eine Stufe enger (CU) | locked | Gelb – Lippensync |
| 04 | 0:19–0:20 | Insert: Ampel springt auf Grün | wie 02 | locked | Grün |
| 05 | 0:20–0:25 | Pointe: blickt hoch, lacht, fährt an | MCU wie 01 | locked, Auto bewegt sich | Gelb – Blick + Anfahren |

Logik: Nur eine Einstellung + zwei Ampel-Inserts. Die Inserts sind die „Klebestellen“, mit
denen man Sprünge im Gesicht zwischen KI-Clips kaschiert. Jump-Cut 03a→03b ist bei Reels
normal und spart eine zweite Kameraposition.

### Keyframe-Prompt Shot 01 (Startbild)

```text
RW_RP01_SH01 kf-first. Medium close-up, camera 15 cm below eye level on the dashboard
phone mount, 26mm phone lens. [NOVA_ID]. Seated upright, both hands on the lower half of
the steering wheel, head turned 10° toward the lens, eyes on the lens, lips parted
mid-word. LOCK_CAR. LIGHT; key from camera-front-left. Nova's face in the upper third,
red traffic light soft and out of focus over her right shoulder. Natural phone-video
texture, light grain, true-to-life colour. 9:16. NEG_BASE.
```

### Video-Prompt Shot 05 (Bild-zu-Video, nur Bewegung)

```text
Locked camera on the dashboard mount. Nova starts talking to the lens, then her eyes flick
up past the camera to the windscreen; she laughs once, short and open, turns her head
forward and both hands tighten on the wheel. The street outside begins to slide slowly
backwards as the car pulls away. End with her face in profile looking ahead, still smiling,
the car rolling. Maintain [NOVA_ID], same outfit, same car interior, overcast light from
front-left. No text, no extra people, no face change.
```

---

## 2. `seedance-storyboard-generator` – Seedance-2.0-Prompt

Seedance erzeugt max. 15 s pro Clip, daher zwei Teile: Clip 1 (15 s) und eine
Verlängerung (10 s). Der Skill schreibt die Prompts auf Chinesisch, weil Seedance/Jimeng
damit am zuverlässigsten arbeitet. Deutsche Übersetzung jeweils darunter.

**Upload-Liste**

| Platz | ID | Inhalt |
|---|---|---|
| Bild 1 | C01 | Nova, Frontal-Porträt (Charakter-Referenz) |
| Bild 2 | S01 | Fahrersitz-Perspektive, rote Ampel (Szenen-Referenz) |

**Clip 1 (0–15 s)**

```text
写实手机自拍风格，15秒，9:16竖屏，轻松温暖的城市日常氛围

0-3秒：开场 - 固定镜头，仪表盘手机视角，@图片1女主坐在驾驶座，双手握方向盘，直视镜头开口说话，窗外红灯虚化
3-5秒：插入 - 固定镜头，挡风玻璃外红色交通灯特写
5-10秒：讲述 - 固定镜头，回到女主中近景，边说边用右手做"开门"手势后放回方向盘
10-15秒：强调 - 镜头轻微推近一级至近景，女主微微前倾，表情认真又带笑

【声音】只生成音效，不要生成音乐。不要生成任何字幕。车内低沉的怠速声，转向灯滴答声，远处车流声

【参考】@图片1 女主外貌与服装一致性，@图片2 车内场景与光线
```

*Deutsch:* Realistischer Handy-Selfie-Look, 15 s, 9:16. 0–3 s Nova spricht in die Kamera,
rote Ampel unscharf · 3–5 s Ampel-Insert · 5–10 s erklärt, kurze „Tür“-Geste mit rechts ·
10–15 s leichter Push-in, beugt sich vor. Nur Geräusche (Motor, Blinker, Verkehr), keine
Musik, keine Untertitel.

**Clip 2 (Verlängerung, 15–25 s)**

```text
将@视频1延长10s

0-2秒：插入 - 固定镜头，交通灯由红变绿
2-6秒：反应 - 固定镜头，女主抬眼看向前方，惊讶后开心地笑出声
6-10秒：落版 - 固定镜头，女主转头看前方，汽车缓缓起步，窗外街景向后移动

【声音】只生成音效，不要生成音乐。不要生成任何字幕。转向灯停止，发动机加速起步声
```

*Deutsch:* Clip 1 um 10 s verlängern: Ampel springt auf Grün → Nova schaut hoch, lacht →
Auto fährt an.

**Letztes Bild (für Anschluss):** Nova im Profil, lächelnd, Blick nach vorn, Straße bewegt
sich, bedecktes Tageslicht.

> Ablauf danach: Novas Sprachspur (Abschnitt 3) per Lipsync auf die Clips legen,
> Geräusch-Spur darunter mischen.

---

## 3. ElevenLabs – Stimme + Geräusch (echt generiert)

| Was | Ergebnis |
|---|---|
| Sprachspur DE (Stimme „Agent Irene conversational“, Modell eleven_v4, mit Regie-Tags `[laughs softly]`) | `demo/nova-die-tuer-de.mp3` |
| Geräusch: Auto an roter Ampel, Blinker, Anfahren (25 s) | `demo/sfx-rote-ampel.mp3` |
| Beides gemischt (Geräusch auf 25 %) | `demo/mix-demo.mp3` |

Kosten: 458 + 17 ElevenLabs-Credits (~0,09 $ + 0,003 $).

**Befund aus der Demo:** Die Sprachspur ist **29,7 s** lang, das Format erlaubt 15–25 s.
Bei dieser Stimme passt das Skript also nicht in die Rotphase. Optionen: Text um ~2 Sätze
kürzen, schnellere Stimme wählen, oder Tempo in ElevenLabs leicht anheben.
