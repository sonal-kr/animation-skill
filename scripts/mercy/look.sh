#!/bin/bash
# scripts/mercy/look.sh <tag> '<sets json>': commit, push, draw look tests in the cloud, download to out/look/<tag>
cd "/c/Users/Admin/Documents/animation skill"; tag=$1
python scripts/mercy/check-assets.py || exit 1
git add .gitignore src/videos/mercy scripts/mercy scripts/mercy-timeline.py .github/workflows .github/actions public/mercy src/Root.tsx 2>/dev/null; git diff --cached --quiet || git commit -q -m "Mercy: work on Parts 6 to 8

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"
for t in 1 2 3 4; do git push -q origin main && break; sleep 5; done
b=$(gh run list -w look.yml -L1 --json databaseId -q '.[0].databaseId' 2>/dev/null); gh workflow run look.yml -f sets="$2" >/dev/null || exit 1
for i in $(seq 20); do sleep 3; id=$(gh run list -w look.yml -L1 --json databaseId -q '.[0].databaseId'); [ -n "$id" ] && [ "$id" != "$b" ] && break; done; echo "run $id"
until s=$(gh run view $id --json status,conclusion -q '.status+" "+.conclusion' 2>/dev/null); [[ "$s" == completed* ]]; do sleep 6; done; echo "$s"
rm -rf out/look/$tag; mkdir -p out/look/$tag; for t in 1 2 3; do gh run download $id -D out/look/$tag -p 'look-*' && break; sleep 4; done
for f in out/look/$tag/look-*/*; do mv "$f" out/look/$tag/ 2>/dev/null; done; rmdir out/look/$tag/look-* 2>/dev/null; cut -c1-1200 out/look/$tag/log-*.txt; ls out/look/$tag; [[ "$s" == *success ]] || gh run view $id --log-failed | tail -30 | cut -c1-300
