#!/bin/bash
# out/job.sh: wait until the page's job log says DONE or ERR (max ~115 s)
cd "/c/Users/Admin/Documents/animation skill"; for i in $(seq 56); do grep -qE "DONE|^ERR" out/zi/log.jpg 2>/dev/null && break; sleep 2; done; cut -c1-6000 out/zi/log.jpg
