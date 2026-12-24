#!/bin/bash
# scripts/three-shops/final.sh <run>: wait for the 4K render, re-run failed pieces (three times at most), download the film, sync it
# A failed or empty answer from GitHub is never taken as a result: ask again. Log: out/cloud/shops-<run>.log
# The joined film from GitHub runs ahead of the voice (whole-millisecond times in .mkv pieces), so sync.mjs puts every frame in its place.
cd "/c/Users/Admin/Documents/animation skill"; id=$1; N=ThreeShops-Full-4K60; T=out/cloud/shops-$id; mkdir -p out/cloud
say() { echo "$(date -u +%d.%H:%M) $*" | tee -a $T.log; }
main() {
  say "watching $id"; try=0
  while :; do
    r=$(timeout 60 gh run view $id --json status,conclusion -q '.status+" "+(.conclusion//"")' 2>/dev/null)
    case "$r" in
      "completed success") say "render done"; break;;
      completed\ ?*) say "$r"; try=$((try + 1)); [ $try -gt 3 ] && { say "gave up"; exit 1; }
        for k in 1 2 3 4 5; do timeout 60 gh run rerun $id --failed && { say "re-run $try started"; break; }; sleep 60; done; sleep 90;;
      *) sleep 120;;
    esac
  done
  for t in 1 2 3 4 5; do mkdir -p $T-$t; gh run download $id -n $N -D $T-$t && [ -s $T-$t/$N.mp4 ] && break; say "download $t failed"; sleep 60; done
  [ -s $T-$t/$N.mp4 ] || { say "no film"; exit 1; }
  mv $T-$t/$N.mp4 out/cloud/$N-unsynced.mp4; say "downloaded"
  node scripts/film/sync.mjs out/cloud/$N-unsynced.mp4 out/cloud/$N.mp4 41920 60 2>&1 | tee -a $T.log | grep -q '^IN SYNC' || { say "NOT IN SYNC, do not hand over"; exit 1; }
  say "in sync: $(ls -la out/cloud/$N.mp4)"
  node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe -hide_banner out/cloud/$N.mp4 2>&1 | grep -E "Duration|Stream"
}
main; exit
