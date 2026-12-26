#!/bin/bash
# Adds the GL transitions to the Remotion project of the video-effects skill. Safe to run again.
# usage: bash install.sh [project folder]
set -euo pipefail

VERSION="1.75.0"
HERE="$(cd "$(dirname "$0")/.." && pwd)"
DIR="${1:-$HOME/claude-video-effects}"

[ -d "$DIR/node_modules/remotion" ] || { echo "No Remotion project in $DIR (run .claude/hooks/video-effects.sh first)" >&2; exit 1; }

# --no-save: the checkout's package.json stays as upstream has it.
if ! grep -qs "\"version\": \"$VERSION\"" "$DIR/node_modules/gl-transitions/package.json"; then
  (cd "$DIR" && npm install --no-save --ignore-scripts --no-audit --no-fund --loglevel=error "gl-transitions@$VERSION")
fi

mkdir -p "$DIR/src/gl"
cp "$HERE"/src/*.tsx "$DIR/src/gl/"
echo "GL transitions installed in $DIR/src/gl"
