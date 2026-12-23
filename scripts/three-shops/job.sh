#!/bin/bash
# scripts/three-shops/job.sh: waits up to 100 s for the preview log and prints it
cd "/c/Users/Admin/Documents/animation skill"; for i in $(seq ${1:-55}); do grep -qE "^(DONE|ERR|GL )" out/ts/log.jpg 2>/dev/null && break; sleep 1; done; cut -c1-1500 out/ts/log.jpg
