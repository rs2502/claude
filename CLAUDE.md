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

## Wolli-Reels („next“)

When the user says **"next"**, build the next Wolli reel: follow `wolli-reels/README.md` step by step
(state in `wolli-reels/state.json`, anatomy images in `wolli-reels/anatomie/`, code in `wolli-reels/src/`).

## Video styles

- `stil-uebernehmen` turns a reference reel into its own style skill, saved as `.claude/skills/stil-<name>/`.
- `gl-transitions` joins clips with shader transitions. Its code lives in the skill's `src/`; the session hook copies it
  to `~/claude-video-effects/src/gl/`, so edit it in this repo, not there.
