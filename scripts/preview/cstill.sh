#!/bin/bash
# out/cstill.sh <comp> <tag> "<frames>" [scale]: push, render stills in the cloud, download
set -e
cd "/c/Users/Admin/Documents/animation skill"
for t in 1 2 3 4; do git push -q origin main && break; sleep 8; done
before=$(gh run list -w stills.yml -L 1 --json databaseId -q '.[0].databaseId')
gh workflow run stills.yml -f composition="$1" -f frames="$3" -f scale="${4:-0.5}" >/dev/null
for i in $(seq 20); do sleep 3; id=$(gh run list -w stills.yml -L 1 --json databaseId -q '.[0].databaseId'); [ "$id" != "$before" ] && break; done
until [ "$(gh run view $id --json status -q .status 2>/dev/null)" = completed ]; do sleep 8; done
[ "$(gh run view $id --json conclusion -q .conclusion)" = success ] || { gh run view $id --log-failed | tail -25; exit 1; }
rm -rf out/stills/$2; for t in 1 2 3 4; do timeout 120 gh run download $id -n sheet -D out/stills/$2 && break; rm -f out/stills/$2/sheet.jpg; sleep 6; done; echo $id > out/stills/$2/run.txt
gh run view $id --log | grep -E "still out|done:" | sed 's/.*Z //' | tail -30
