#!/bin/bash
# scripts/crash/cloud.sh <tag> '<sets json>': commits the moth files, pushes, draws look tests in the cloud, downloads to out/cr/<tag>
cd "$(dirname "$0")/../.."; tag=$1; B=video11-crash; [ "$(git branch --show-current)" = "$B" ] || { echo "wrong branch"; exit 1; }
npx tsc -p scripts/crash/tsconfig.json --noEmit || exit 1
git add src/videos/crash scripts/crash .github/workflows/look.yml public/crash; [ -f out/cr/root ] && git add src/Root.tsx; git diff --cached --quiet || git commit -q -m "Crash: ${3:-work in progress}

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>"
for t in 1 2 3; do git push -q origin $B && break; sleep 4; done
id=$(gh workflow run look.yml --ref $B -f sets="$2" | grep -oE '[0-9]+$'); [ -n "$id" ] || { sleep 5; id=$(gh run list -w look.yml -b $B -L1 --json databaseId -q '.[0].databaseId'); }; echo "run $id"
until s=$(gh run view $id --json status,conclusion -q '.status+" "+.conclusion' 2>/dev/null); [[ "$s" == completed* ]]; do sleep 6; done; echo "$s"
rm -rf "out/cr/$tag"; mkdir -p "out/cr/$tag"; for t in 1 2 3; do gh run download $id -D "out/cr/$tag" -p 'look-*' && break; sleep 4; done
for f in out/cr/$tag/look-*/*; do mv "$f" "out/cr/$tag/" 2>/dev/null; done; rmdir out/cr/$tag/look-* 2>/dev/null; cut -c1-700 out/cr/$tag/log-*.txt; ls "out/cr/$tag"; [[ "$s" == *success ]] || gh run view $id --log-failed | tail -25 | cut -c1-300
