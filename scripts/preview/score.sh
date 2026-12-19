#!/bin/bash
# out/score.sh <script> <slug> <tag>: push, perform the score in the cloud, download
cd "/c/Users/Admin/Documents/animation skill"
for t in 1 2 3 4 5; do git push -q origin main 2>/dev/null && break; sleep 6; done
b=$(gh run list -w score.yml -L1 --json databaseId -q '.[0].databaseId' 2>/dev/null); gh workflow run score.yml -f script=$1 -f slug=$2 >/dev/null
for i in $(seq 20); do sleep 3; id=$(gh run list -w score.yml -L1 --json databaseId -q '.[0].databaseId'); [ -n "$id" ] && [ "$id" != "$b" ] && break; done
until [ "$(gh run view $id --json status -q .status 2>/dev/null)" = completed ]; do sleep 8; done
gh run view $id --log | grep -E "samples tuned|written|LUFS|speaking|  +[0-9.]+s |Error|error|Traceback|File \"|no samples" | sed 's/.*Z //' | tail -70
rm -rf out/score/$3; gh run download $id -n score -D out/score/$3 && ls -la out/score/$3
