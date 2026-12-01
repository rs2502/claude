#!/bin/bash
# Video tools for every session: ffmpeg, yt-dlp, Whisper, HyperFrames
command -v ffmpeg >/dev/null || (apt-get update -qq && apt-get install -y -qq ffmpeg)
pip install -q -U yt-dlp
command -v whisper >/dev/null || pip install -q openai-whisper
# HyperFrames CLI + skills, pinned to a reviewed version/commit
command -v hyperframes >/dev/null || npm install -g --silent hyperframes@0.10.4
HF_SHA=571d5c164bc85cdd5fe360cfcc74f2de0e509af1
mkdir -p ~/.claude/skills
if [ ! -f ~/.claude/skills/hyperframes/SKILL.md ]; then
  t=$(mktemp -d) && git -C "$t" init -q && git -C "$t" sparse-checkout set skills \
  && git -C "$t" fetch -q --depth 1 --filter=blob:none https://github.com/heygen-com/hyperframes.git $HF_SHA \
  && git -C "$t" -c filter.lfs.smudge= -c filter.lfs.required=false checkout -q FETCH_HEAD \
  && cp -r "$t"/skills/* ~/.claude/skills/; rm -rf "$t"
fi
# No GitHub access: use the three core skills bundled in the npm package
[ -f ~/.claude/skills/hyperframes/SKILL.md ] || cp -r "$(npm root -g)"/hyperframes/dist/skills/* ~/.claude/skills/ || true
