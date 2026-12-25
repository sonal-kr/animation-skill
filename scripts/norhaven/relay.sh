#!/bin/bash
# The Norhaven final runs on GitHub alone, no PC needed:
#   run 1 = pieces 0-59 (51480764754), run 2 = 60-174 on 5 machines, run 3 = 175-254 on all machines, then the join.
#   relay.sh rights       is this machine allowed to start a run? (a made-up branch must give "No ref found")
#   relay.sh next [last]  after a piece of run 2: start run 3 once video 9's final is over ("last": start it anyway)
#   relay.sh once         first step of run 3: stop if the same run was started twice
#   relay.sh ready <ids>  are all 255 pieces there, over these runs?
#   relay.sh wait <ids>   before the join: wait for the earlier runs, repeat their failed pieces (3 tries in all)
set -euo pipefail
REPO=${GITHUB_REPOSITORY:-sonal-kr/animation-skill}; VIDEO9=51463624639; FIRST=51480764754; REST=175-254; TITLE="Norhaven-Full-4K60 $REST"
state() { gh api "repos/$REPO/actions/runs/$1" -q '.status+" "+(.conclusion//"-")+" "+(.run_attempt|tostring)'; }
same() { gh api "repos/$REPO/actions/workflows/final.yml/runs?branch=video10-alone&per_page=50" -q ".workflow_runs[]|select(.display_title==\"$TITLE\")|.id" | sort -n; }
missing() { # pieces that no run has finished yet
  local have; have=$(for r in "$@"; do gh api --paginate "repos/$REPO/actions/runs/$r/artifacts?per_page=100" -q '.artifacts[]|select((.name|startswith("piece-")) and (.expired|not))|.name[6:9]'; done | sort -u)
  comm -23 <(seq -f %03g 0 254) <(echo "$have"); }
case $1 in
  rights)
    answer=$(gh workflow run final.yml --repo "$REPO" --ref no-such-branch-relay-test 2>&1 || true); echo "$answer"
    grep -qi "no ref found" <<<"$answer" || { echo "::error::this machine may not start the next run"; exit 1; }
    echo "RELAY RIGHTS OK; video 9 is: $(state $VIDEO9)" ;;
  next)
    sleep $((RANDOM % 40)); s=$(state $VIDEO9); echo "video 9: $s"
    [ "${2:-}" = last ] || [[ "$s" == completed* ]] || exit 0
    [ -z "$(same)" ] || { echo "run 3 is already started: $(same | xargs)"; exit 0; }
    for i in 1 2 3 4 5; do
      gh workflow run final.yml --repo "$REPO" --ref video10-alone -f composition=Norhaven-Full -f cues=src/videos/norhaven/cues.ts -f audio=public/norhaven/final-mix.m4a -f piece=170 -f concurrency=2 -f parallel=20 -f only="$REST" -f reuse="$FIRST ${GITHUB_RUN_ID}" -f output-name=Norhaven-Full-4K60 && { echo "RUN 3 STARTED"; exit 0; }; sleep 30
    done; exit 1 ;;
  once)
    TITLE="Norhaven-Full-4K60 ${ONLY:-$REST}"; first=$(same | head -1); [ -z "$first" ] || [ "$first" = "$GITHUB_RUN_ID" ] || { echo "::error::already running as $first"; exit 1; } ;;
  ready)
    shift; left=$(missing "$@" | xargs); echo "missing $(wc -w <<<"$left"): $left" ;;
  wait)
    shift; for r in "$@"; do while :; do
      left=$(missing "$@" ${GITHUB_RUN_ID:-} | xargs) && [ -z "$left" ] && { echo "ALL 255 PIECES ARE THERE"; exit 0; }; echo "missing: $left"
      s=$(state "$r" || echo "unknown - 0"); echo "$(date -u +%H:%M) run $r: $s"; read -r now end try <<<"$s"
      if [ "$now" = completed ]; then [ "$end" = success ] && break; [ "$try" -lt 3 ] || { echo "::error::run $r still has failed pieces"; exit 1; }; gh run rerun "$r" --repo "$REPO" --failed || true; sleep 60; fi
      sleep 120; done; done ;;
esac
