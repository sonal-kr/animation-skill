#!/bin/bash
# scripts/norhaven/look.sh <tag> '<sets json>': commit, push, draw look tests in the cloud, download to out/look10/<tag>
tag=$1; B=video10-alone; [ "$(git branch --show-current)" = "$B" ] || { echo "wrong branch"; exit 1; }
git add .gitignore src/videos/norhaven scripts/norhaven scripts/final-plan.mjs .github public/norhaven src/Root.tsx; git diff --cached --quiet || git commit -q -m "Video 10: work in progress

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"
for t in 1 2 3; do git push -q origin $B && break; sleep 4; done
id=$(gh workflow run look.yml --ref $B -f sets="$2" | grep -oE '[0-9]+$'); [ -n "$id" ] || { sleep 5; id=$(gh run list -w look.yml -b $B -L1 --json databaseId -q '.[0].databaseId'); }; echo "run $id"
until s=$(gh run view $id --json status,conclusion -q '.status+" "+.conclusion' 2>/dev/null); [[ "$s" == completed* ]]; do sleep 8; done; echo "$s"
rm -rf out/look10/$tag; mkdir -p out/look10/$tag; for t in 1 2 3; do gh run download $id -D out/look10/$tag -p 'look-*' && break; sleep 4; done
for f in out/look10/$tag/look-*/*; do mv "$f" out/look10/$tag/ 2>/dev/null; done; rmdir out/look10/$tag/look-* 2>/dev/null; cut -c1-900 out/look10/$tag/log-*.txt; ls out/look10/$tag; [[ "$s" == *success ]] || gh run view $id --log-failed | tail -25 | cut -c1-300
