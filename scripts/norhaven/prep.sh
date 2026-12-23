#!/bin/bash
# scripts/norhaven/prep.sh: makes the sculptures and the stored light (not in git); skips what is already there
set -e; mkdir -p out/nh public/norhaven/mesh public/norhaven/bake public/mercy/mesh; P=${JOBS:-$(nproc)}
if [ ! -f public/norhaven/mesh/done.txt ]; then npx esbuild scripts/norhaven/sculpt/run.ts --bundle --platform=node --format=esm --outfile=out/nh/sculpt.mjs --log-level=error; node out/nh/sculpt.mjs --list | xargs -P "$P" -n 1 node out/nh/sculpt.mjs; mv public/mercy/mesh/[rt]-*.bin public/norhaven/mesh/; echo ok > public/norhaven/mesh/done.txt; fi
for w in ${@:-$(grep -oE '^  [a-z0-9]+: \{ build' src/videos/norhaven/sets/bakes.ts | grep -oE '[a-z0-9]+' | grep -v build)}; do [ -f public/norhaven/bake/$w.bin ] || node --max-old-space-size=9000 scripts/norhaven/bake.mjs 56 $w | grep -vE "%"; done; du -sh public/norhaven/mesh public/norhaven/bake
