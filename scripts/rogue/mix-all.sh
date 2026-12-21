#!/bin/bash
# scripts/rogue/mix-all.sh <tag> <parts...>: perform the sound of several parts at the same time in the cloud, then join the film
cd "/c/Users/Admin/Documents/animation skill"; tag=$1; shift; declare -A ID
last=$(gh run list -w score.yml -L1 --json databaseId -q '.[0].databaseId')
for n in "$@"; do
  gh workflow run score.yml -f script=rogue_p$n.py -f slug=rogue-ai >/dev/null || { echo "P$n not started"; exit 1; }
  for i in $(seq 30); do sleep 2; id=$(gh run list -w score.yml -L1 --json databaseId -q '.[0].databaseId'); [ -n "$id" ] && [ "$id" != "$last" ] && break; done
  [ "$id" = "$last" ] && { echo "P$n run not found"; exit 1; }
  ID[$n]=$id; last=$id; echo "P$n run $id"
done
one() { n=$1; id=$2; d=out/score/p$n$tag
  until [ "$(gh run view $id --json status -q .status 2>/dev/null)" = completed ]; do sleep 15; done
  [ "$(gh run view $id --json conclusion -q .conclusion)" = success ] || { echo "P$n FAILED run $id"; return 1; }
  rm -rf $d; for t in 1 2 3; do gh run download $id -n score -D $d 2>/dev/null && break; sleep 5; done
  [ -f $d/mix-p$n.flac ] || { echo "P$n FAILED: mix-p$n.flac missing in run $id"; return 1; }; }
mkdir -p out/ri/t; p=(); for n in "$@"; do one $n ${ID[$n]} & p+=($!); done; bad=0; for x in "${p[@]}"; do wait $x || bad=1; done
[ $bad = 0 ] || { echo "not joined"; exit 1; }
for n in "$@"; do cp out/score/p$n$tag/mix-p$n.flac public/rogue-ai/audio/; done
python scripts/rogue/words.py; bash scripts/rogue/join.sh
