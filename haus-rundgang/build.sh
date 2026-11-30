#!/bin/bash
# Baut Haus-Rundgang.app ohne die Xcode-Oberfläche und legt sie neben dieses Skript.
#   ./build.sh
set -euo pipefail
cd "$(dirname "$0")"
xcodebuild -project HausRundgang.xcodeproj -target HausRundgang -configuration Release \
  SYMROOT="$PWD/build" -quiet
rm -rf "Haus-Rundgang.app"
cp -R build/Release/HausRundgang.app "Haus-Rundgang.app"
echo "Fertig: $PWD/Haus-Rundgang.app"
echo "Starten mit:  open \"$PWD/Haus-Rundgang.app\""
