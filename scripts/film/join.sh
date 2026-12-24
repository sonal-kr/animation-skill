#!/bin/bash
# scripts/film/join.sh <pieces folder> <soundtrack> <out.mp4> <frames>: join the .mkv pieces, add the soundtrack, set exact frame times, check
# If the check fails the joined film stays next to <out.mp4> as <out>-unsynced.mp4, so no drawing is lost.
set -euo pipefail; pieces=$1; audio=$2; out=$3; total=$4; raw="${out%.mp4}-unsynced.mp4"; mkdir -p "$(dirname "$out")"
for f in "$pieces"/piece-*.mkv; do echo "file '$(realpath "$f")'"; done | sort > list.txt; wc -l list.txt; du -sh "$pieces"
npx remotion ffmpeg -hide_banner -loglevel error -y -f concat -safe 0 -i list.txt -i "$audio" -map 0:v:0 -map 1:a:0 -c copy "$raw"
node scripts/film/sync.mjs "$raw" "$out" "$total" 60
rm -f "$raw"; npx remotion ffprobe -hide_banner "$out" 2>&1 | grep -E "Duration|Stream"; ls -la "$(dirname "$out")"
