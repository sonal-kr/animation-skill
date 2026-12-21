#!/bin/bash
# out/ri/ship2.sh <part> [draft no]: score, commit, start the draft (one part at a time), then wait for it and download
cd "/c/Users/Admin/Documents/animation skill"; n=$1; d=${2:-1}; L=out/ri/ship$n.log; : > $L
until mkdir out/ri/lock 2>/dev/null; do sleep 7; done; trap 'rmdir out/ri/lock 2>/dev/null' EXIT
for t in $(seq 12); do git add src/videos/rogue-ai scripts/score/rogue*.py scripts/rogue assets/sfx-cc0 src/Root.tsx 2>/dev/null && git commit -q -m "Rogue AI: Part $n picture and score

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>" >/dev/null 2>&1; git diff --quiet HEAD -- src/videos/rogue-ai scripts/score assets/sfx-cc0 && git ls-files --error-unmatch scripts/score/rogue_p$n.py >/dev/null 2>&1 && break; sleep 4; done
git ls-files --error-unmatch scripts/score/rogue_p$n.py >/dev/null 2>&1 || { echo "COMMIT FAILED"; exit 1; }
if [ -z "$SKIPSCORE" ]; then bash out/score.sh rogue_p$n.py rogue-ai p${n}v$d >> $L 2>&1; [ -f out/score/p${n}v$d/mix-p$n.flac ] || { echo "SCORE FAILED"; tail -25 $L; exit 1; }
grep -E "LUFS|speaking" $L; mkdir -p public/rogue-ai/audio; cp out/score/p${n}v$d/mix-p$n.flac public/rogue-ai/audio/; git add public/rogue-ai/audio/mix-p$n.flac; git commit -q -m "Rogue AI: Part $n mix

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>" -- public/rogue-ai/audio/mix-p$n.flac; fi
for t in 1 2 3 4 5; do git push -q origin main 2>/dev/null && break; sleep 6; done
bash out/draft.sh RogueAI-P$n RogueAI-P$n-draft$d > out/ri/draft$n.log 2>&1 & D=$!
for i in $(seq 30); do grep -q "^run" out/ri/draft$n.log && break; sleep 3; done; sleep 5; rmdir out/ri/lock; trap - EXIT; wait $D; tail -4 out/ri/draft$n.log; ls -la out/cloud/RogueAI-P$n-draft$d.mp4
