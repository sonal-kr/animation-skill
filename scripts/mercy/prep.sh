#!/bin/bash
# scripts/mercy/prep.sh [rays]: make what is not stored in git (sculptures, baked hall light); skips what is already there
set -e; mkdir -p out/me out/mercy-bake public/mercy/bake public/mercy/mesh
if [ ! -f public/mercy/mesh/mercy-fore.bin ] || [ ! -f public/mercy/mesh/hand-rest.bin ]; then npx esbuild scripts/mercy/sculpt/run.ts --bundle --platform=node --format=esm --outfile=out/me/sculpt.mjs --log-level=error; for g in "ida-head docA-head" "docB-head docC-head" "ida-dress docA-coat docB-coat docC-coat" "ida-hair ida-push ida-grip docA-hair docB-hair docC-hair hand-chin hand-rest mercy"; do node out/me/sculpt.mjs $g & done; wait; fi
[ -f public/mercy/bake/hall.bin ] || node --max-old-space-size=12000 scripts/mercy/bake.mjs "${1:-32}" | grep -v "%"
ls -la public/mercy/mesh public/mercy/bake
