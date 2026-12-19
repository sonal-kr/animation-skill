#!/bin/bash
# out/refs.sh <part> "sec name" ...: reference frames from a finished draft
cd "/c/Users/Admin/Documents/animation skill"; P=$1; shift; i=1; for p in "$@"; do set -- $p; node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe -y -loglevel error -ss $1 -i out/cloud/ZombieIsland-P$P-draft1.mp4 -frames:v 1 -vf scale=960:-1 -q:v 4 src/videos/zombie-island/reference/p$P-0$i-$2.jpg; i=$((i+1)); done; ls src/videos/zombie-island/reference/p$P*
