#!/bin/bash
# scripts/moth/final.sh <run>: wait for the 4K render, re-run failed pieces (three times at most), download the film, check its sync
# A failed or empty answer from GitHub is never taken as a result: ask again. Log: out/cloud/moth-<run>.log in the main folder. Safe to start again.
W="$(cd "$(dirname "$0")/../.." && pwd)"; cd "$W/../../.." || exit 1; id=$1; N=Moth-Full-4K60; T=out/cloud/moth-$id; mkdir -p out/cloud
say() { echo "$(date -u +%d.%H:%M) $*" | tee -a $T.log; }
main() {
  say "watching $id"; try=0
  while :; do
    r=$(timeout 60 gh run view $id --json status,conclusion -q '.status+" "+(.conclusion//"")' 2>/dev/null)
    case "$r" in
      "completed success") say "render done"; break;;
      "completed cancelled") say "cancelled, not started again"; exit 1;;
      completed\ ?*) say "$r"; try=$((try + 1)); [ $try -gt 3 ] && { say "gave up"; exit 1; }
        for k in 1 2 3 4 5; do timeout 60 gh run rerun $id --failed && { say "re-run $try started"; break; }; sleep 60; done; sleep 90;;
      *) sleep 180;;
    esac
  done
  if [ ! -s out/cloud/$N.mp4 ]; then
    for t in 1 2 3 4 5; do mkdir -p $T-$t; gh run download $id -n $N -D $T-$t && [ -s $T-$t/$N.mp4 ] && break; say "download $t failed"; sleep 60; done
    [ -s $T-$t/$N.mp4 ] || { say "no film"; exit 1; }
    mv $T-$t/$N.mp4 out/cloud/$N.mp4; say "downloaded"
  fi
  node "$W/scripts/film/sync.mjs" --check out/cloud/$N.mp4 34388 2>&1 | tee -a $T.log | grep -q '^IN SYNC' || { say "NOT IN SYNC, do not hand over"; exit 1; }
  say "in sync: $(ls -la out/cloud/$N.mp4)"
  node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe -hide_banner out/cloud/$N.mp4 2>&1 | grep -E "Duration|Stream"
}
main; exit
