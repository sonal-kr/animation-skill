#!/bin/bash
# out/final.sh <run>: wait for the 4K render, re-run failed pieces (twice at most), download the film
cd "/c/Users/Admin/Documents/animation skill"; id=$1
for try in 0 1 2; do
  until [ "$(gh run view $id --json status -q .status 2>/dev/null)" = completed ]; do sleep 120; done
  c=$(gh run view $id --json conclusion -q .conclusion); echo "try $try: $c $(date)"; [ "$c" = success ] && break
  gh run view $id --json jobs -q '.jobs[]|select(.conclusion=="failure" or .conclusion=="cancelled")|.name'
  [ $try = 2 ] && exit 1; gh run rerun $id --failed || exit 1; sleep 60
done
for t in 1 2 3 4; do rm -rf out/cloud/tmp-final; gh run download $id -n RogueAI-Full-4K60 -D out/cloud/tmp-final && break; sleep 30; done
mv out/cloud/tmp-final/*.mp4 out/cloud/RogueAI-Full-4K60.mp4 && rm -rf out/cloud/tmp-final; ls -la out/cloud/RogueAI-Full-4K60.mp4
node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe -hide_banner out/cloud/RogueAI-Full-4K60.mp4 2>&1 | grep -E "Duration|Stream"
