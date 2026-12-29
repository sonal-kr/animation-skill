#!/bin/bash
# score.sh <run id>: waits for the music run, downloads it and prints the levels
cd "$(dirname "$0")/../.."; id=$1; until s=$(gh run view $id --json status,conclusion -q '.status+" "+.conclusion' 2>/dev/null); [[ "$s" == completed* ]]; do sleep 8; done; echo "$s"
gh run view $id --log > out/cr/score.log 2>/dev/null; rm -rf out/cr/score; gh run download $id -n score -D out/cr/score; ls -la out/cr/score; grep -E "LUFS|while speaking|sounds like|major|minor|Error|Traceback|SystemExit" out/cr/score.log | cut -c1-240 | tail; python scripts/score/levels.py out/cr/score.log
