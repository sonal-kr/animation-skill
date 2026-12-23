#!/bin/bash
# scripts/three-shops/look.sh <tag> '<sets json>': commit this film's files, push, draw stills on several cloud machines, download to out/look9/<tag>
cd "/c/Users/Admin/Documents/animation skill"; tag=$1; P="src/videos/three-shops scripts/three-shops public/three-shops .github/workflows/look.yml"
git add $P 2>/dev/null; git diff --cached --quiet -- $P || git commit -q -m "Three Shops: ${3:-work in progress}

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>" -- $P 2>/dev/null
for t in 1 2 3 4; do git push -q origin HEAD:video9-three-shops 2>/dev/null && break; sleep 4; done
t0=$(date -u +%Y-%m-%dT%H:%M:%SZ); gh workflow run look.yml --ref video9-three-shops -f film=three-shops -f sets="$2" >/dev/null || exit 1
for i in $(seq 20); do sleep 3; id=$(gh run list -w look.yml -b video9-three-shops -L1 --json databaseId,createdAt -q ".[]|select(.createdAt>=\"$t0\")|.databaseId"); [ -n "$id" ] && break; done; echo "run $id"
until s=$(gh run view $id --json status,conclusion -q '.status+" "+.conclusion' 2>/dev/null); [[ "$s" == completed* ]]; do sleep 6; done; echo "$s"
rm -rf out/look9/$tag; mkdir -p out/look9/$tag; for t in 1 2 3; do gh run download $id -D out/look9/$tag -p 'look-*' && break; sleep 4; done
for f in out/look9/$tag/look-*/*; do mv "$f" out/look9/$tag/ 2>/dev/null; done; rmdir out/look9/$tag/look-* 2>/dev/null; cut -c1-500 out/look9/$tag/log-*.txt; ls out/look9/$tag
