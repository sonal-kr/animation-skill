#!/bin/bash
# scripts/mercy/prep.sh [rays]: make what is not stored in git (sculptures, baked hall light); skips what is already there
set -e; mkdir -p out/me out/mercy-bake public/mercy/bake public/mercy/mesh
if [ ! -f public/mercy/mesh/.done ]; then npx esbuild scripts/mercy/sculpt/run.ts --bundle --platform=node --format=esm --outfile=out/me/sculpt.mjs --log-level=error; node out/me/sculpt.mjs --list | xargs -P "$(nproc)" -n 3 node out/me/sculpt.mjs; touch public/mercy/mesh/.done; fi
for b in hall lab tower yard; do [ -f public/mercy/bake/$b.bin ] || node --max-old-space-size=12000 scripts/mercy/bake.mjs "${1:-32}" $b | grep -v "%"; done
ls -la public/mercy/mesh public/mercy/bake
