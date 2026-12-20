#!/bin/bash
# out/dl.sh <run> <name>: fetch a finished draft
cd "/c/Users/Admin/Documents/animation skill"; for t in 1 2 3 4; do rm -rf out/cloud/tmp-$2; timeout 100 gh run download $1 -n $2 -D out/cloud/tmp-$2 && break; sleep 5; done; mv out/cloud/tmp-$2/$2.mp4 out/cloud/$2.mp4 && rm -rf out/cloud/tmp-$2; node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe out/cloud/$2.mp4 2>&1 | grep -E "Duration|Stream"
