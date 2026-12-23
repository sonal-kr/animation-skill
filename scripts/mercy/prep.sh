#!/bin/bash
# scripts/mercy/prep.sh [mesh|mesh2|mesh3|hall|lab|tower|yard|class|loom|village|vault|kitchen|parlour …]: make what is not stored in git; skips what is already there. No names = everything.
set -e; mkdir -p out/me out/mercy-bake public/mercy/bake public/mercy/mesh public/mercy/mesh2 public/mercy/mesh3; RAYS=64
for w in ${@:-mesh mesh2 mesh3 hall lab tower yard class loom village vault kitchen parlour}; do
  if [ "$w" = mesh ]; then
    if [ ! -f public/mercy/mesh/done.txt ]; then npx esbuild scripts/mercy/sculpt/run.ts --bundle --platform=node --format=esm --outfile=out/me/sculpt.mjs --log-level=error; node out/me/sculpt.mjs --list | xargs -P "$(nproc)" -n 1 node out/me/sculpt.mjs; echo ok > public/mercy/mesh/done.txt; fi
  elif [ "$w" = mesh2 ]; then
    if [ ! -f public/mercy/mesh2/done.txt ]; then npx esbuild scripts/mercy/sculpt/run2.ts --bundle --platform=node --format=esm --outfile=out/me/sculpt2.mjs --log-level=error; node out/me/sculpt2.mjs --list | xargs -P "$(nproc)" -n 1 node out/me/sculpt2.mjs; echo ok > public/mercy/mesh2/done.txt; fi
  elif [ "$w" = mesh3 ]; then
    if [ ! -f public/mercy/mesh3/done.txt ]; then npx esbuild scripts/mercy/sculpt/run3.ts --bundle --platform=node --format=esm --outfile=out/me/sculpt3.mjs --log-level=error; node out/me/sculpt3.mjs --list | xargs -P "$(nproc)" -n 1 node out/me/sculpt3.mjs; echo ok > public/mercy/mesh3/done.txt; fi
  else [ -f public/mercy/bake/$w.bin ] || node --max-old-space-size=12000 scripts/mercy/bake.mjs $RAYS $w | grep -v "%"; fi
done
du -sh public/mercy/mesh public/mercy/mesh2 public/mercy/mesh3 public/mercy/bake
