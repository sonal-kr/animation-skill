#!/bin/bash
# waits for the look test in the browser pane; prints its log
for i in $(seq 1 ${1:-110}); do if grep -qE "^(DONE|ERR)|ERR build" out/cr/log.jpg 2>/dev/null; then break; fi; sleep 1; done; cut -c1-1500 out/cr/log.jpg | head -${2:-30}; tail -c 200 out/cr/step.jpg 2>/dev/null; echo
