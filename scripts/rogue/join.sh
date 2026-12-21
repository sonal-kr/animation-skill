#!/bin/bash
# scripts/rogue/join.sh: all part mixes back to back: one MP3 to listen to, one AAC for the final render
cd "/c/Users/Admin/Documents/animation skill"; FF=node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe; L=out/ri/join.txt; : > $L
for n in $(seq 13); do echo "file '../../public/rogue-ai/audio/mix-p$n.flac'" >> $L; done
$FF -y -v error -f concat -safe 0 -i $L -b:a 256k out/cloud/RogueAI-Full-Audio.mp3 & $FF -y -v error -f concat -safe 0 -i $L -b:a 320k -f mp4 public/rogue-ai/final-mix.m4a & wait
for f in out/cloud/RogueAI-Full-Audio.mp3 public/rogue-ai/final-mix.m4a; do $FF -hide_banner -i $f 2>&1 | grep Duration; ls -la $f; done
