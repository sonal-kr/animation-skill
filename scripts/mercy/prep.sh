#!/bin/bash
# scripts/mercy/prep.sh [mesh|hall|lab|tower|yard …]: make what is not stored in git; skips what is already there. No names = everything.
set -e; mkdir -p out/me out/mercy-bake public/mercy/bake public/mercy/mesh; RAYS=64
for w in ${@:-mesh hall lab tower yard}; do
  if [ "$w" = mesh ]; then
    if [ ! -f public/mercy/mesh/done.txt ]; then npx esbuild scripts/mercy/sculpt/run.ts --bundle --platform=node --format=esm --outfile=out/me/sculpt.mjs --log-level=error; node out/me/sculpt.mjs --list | xargs -P "$(nproc)" -n 1 node out/me/sculpt.mjs; echo ok > public/mercy/mesh/done.txt; fi
  else [ -f public/mercy/bake/$w.bin ] || node --max-old-space-size=12000 scripts/mercy/bake.mjs $RAYS $w | grep -v "%"; fi
done
du -sh public/mercy/mesh public/mercy/bake
