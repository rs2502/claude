#!/bin/bash
# npm i three esbuild; danach: ./build.sh && node render.js [t1 t2 ...]
cd "$(dirname "$0")"; mkdir -p out
npx esbuild wolli3d.js --bundle --minify --format=iife --outfile=out/b.js --log-level=error || exit 1
{ echo '<!DOCTYPE html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Wolli in 3D</title><style>html,body{margin:0;height:100%;overflow:hidden;background:#f1f3ea}canvas{display:block;touch-action:none}</style><body><script>'
  sed 's#</script#<\\/script#g' out/b.js; echo '</script></body></html>'; } > out/wolli-3d.html
rm out/b.js
