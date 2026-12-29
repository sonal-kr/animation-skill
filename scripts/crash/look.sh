#!/bin/bash
# look.sh '<jobs json>' [seconds]: draws look tests with a headless browser on OpenGL (compiles shaders much faster than the browser pane)
cd "$(dirname "$0")/../.."; rm -f out/cr/log.jpg
B="C:/Users/Admin/Documents/explainer-studio/node_modules/.remotion/chrome-headless-shell/158.0.8127.2-remotion-v3/win64/chrome-headless-shell-win64/chrome-headless-shell.exe"
U=$(node -e 'console.log("http://localhost:4397/?j="+encodeURIComponent(process.argv[1]))' "$1")
"$B" --use-angle=${ANGLE:-gl} --enable-gpu --ignore-gpu-blocklist --no-first-run --user-data-dir="$(pwd -W)/out/cr/prof-${ANGLE:-gl}" --remote-debugging-port=0 "$U" > out/cr/chrome.log 2>&1 &
P=$!; bash scripts/crash/wait.sh ${2:-100} ${3:-14}; kill $P 2>/dev/null; wait $P 2>/dev/null
