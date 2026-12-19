#!/bin/bash
# out/draft.sh <comp> <name>: start the 1080p draft render, wait, download ONLY the finished video
cd "/c/Users/Admin/Documents/animation skill"
b=$(gh run list -w coldframe.yml -L1 --json databaseId -q '.[0].databaseId'); gh workflow run coldframe.yml -f composition=$1 -f chunks=20 -f quality=1080p -f output-name=$2.mp4
for i in $(seq 20); do sleep 3; id=$(gh run list -w coldframe.yml -L1 --json databaseId -q '.[0].databaseId'); [ "$id" != "$b" ] && break; done; echo "run $id"
until [ "$(gh run view $id --json status -q .status 2>/dev/null)" = completed ]; do sleep 15; done; gh run view $id --json conclusion -q .conclusion
for t in 1 2 3 4 5; do rm -rf out/cloud/tmp-$2; timeout 400 gh run download $id -n $2 -D out/cloud/tmp-$2 && break; sleep 8; done
mv out/cloud/tmp-$2/$2.mp4 out/cloud/$2.mp4 && rm -rf out/cloud/tmp-$2; node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe out/cloud/$2.mp4 2>&1 | grep -E "Duration|Stream"
