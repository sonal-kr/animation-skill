#!/bin/bash
# grab.sh <piece.mkv> <out.jpg> <cols> <local frames…>: a sheet of frames from a finished piece
W="$(pwd)"; R="/c/Users/Admin/Documents/animation skill/node_modules/@remotion/compositor-win32-x64-msvc"; P=$1; O=$2; C=$3; shift 3; T=out/cr/grab_$(basename "$P" .mkv); if [ ! -d "$T" ]; then mkdir -p $T; (cd "$R" && ./ffmpeg.exe -y -loglevel error -i "$(cygpath -m "$W/$P")" -vf "scale=960:540" -start_number 0 -q:v 3 "$(cygpath -m "$W/$T")/%03d.jpg"); fi
L=""; for n in "$@"; do L="$L $T/$(printf %03d $n).jpg"; done; python scripts/crash/join.py $O $C $L
