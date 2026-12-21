#!/bin/bash
# out/ri/ship.sh <part>: score in the cloud, put the mix in place, commit, render the 1080p draft, download it
cd "/c/Users/Admin/Documents/animation skill"; n=$1; L=out/ri/ship$n.log; : > $L
git add src/videos/rogue-ai scripts/score/rogue*.py scripts/rogue assets/sfx-cc0 src/Root.tsx; git commit -q -m "Rogue AI: Part $n picture and score

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>" >/dev/null 2>&1
bash out/score.sh rogue_p$n.py rogue-ai p${n}v1 >> $L 2>&1; [ -f out/score/p${n}v1/mix-p$n.flac ] || { echo "SCORE FAILED"; tail -20 $L; exit 1; }
grep -E "LUFS|speaking" $L; mkdir -p public/rogue-ai/audio; cp out/score/p${n}v1/mix-p$n.flac public/rogue-ai/audio/; git add public/rogue-ai/audio/mix-p$n.flac; git commit -q -m "Rogue AI: Part $n mix

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>" -- public/rogue-ai/audio/mix-p$n.flac
for t in 1 2 3 4 5; do git push -q origin main 2>/dev/null && break; sleep 6; done
bash out/draft.sh RogueAI-P$n RogueAI-P$n-draft1 2>&1 | tail -5; ls -la out/cloud/RogueAI-P$n-draft1.mp4
