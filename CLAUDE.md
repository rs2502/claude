# CLAUDE.md

## Instagram skills (`.claude/skills/ig-*`)

The skills read `~/.claude/instagram/voice.md`. In this repo the voice file lives
at `.claude/instagram/voice.md` (channel @reinartsworld, presenter "Nova"). Before
running any `ig-*` skill, copy it into place if it is missing:

```bash
mkdir -p ~/.claude/instagram && cp -n .claude/instagram/voice.md .claude/instagram/log.md ~/.claude/instagram/
```

When the voice file or `log.md` changes, update the repo copy in `.claude/instagram/` and commit it.
Approved reel scripts are kept in `.claude/instagram/reels/`.

## Video skills (`.claude/skills/`)

- `shorts` – long video → vertical shorts (from agricidaniel/claude-shorts, MIT).
  Before first use run `bash .claude/skills/shorts/setup.sh` (installs faster-whisper,
  mediapipe, opencv into a venv and the Remotion node modules).
- `explainer-*`, `motion-broll`, `object-separation`, `sound-effects` – motion graphics
  skills (from Barty-Bart/motion-graphics, MIT).
- Downloading videos needs yt-dlp; install it if missing: `pip install -q yt-dlp`.
