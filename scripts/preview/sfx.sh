#!/bin/bash
# out/sfx.sh slug...: check the page says CC0, download the mp3, add it to the licence list
cd "/c/Users/Admin/Documents/animation skill/assets/sfx-cc0"
for s in "$@"; do n=$(echo $s | grep -oE '[0-9]{4}$'); u=https://bigsoundbank.com/$s.html; [ -f $n.mp3 ] && { echo "$n have"; continue; }
h=$(curl -s -L --max-time 30 $u); echo "$h" | grep -q "CC0 (public domain)" || { echo "$n NOT CC0"; continue; }
curl -s -L --max-time 90 -o $n.mp3 "https://bigsoundbank.com/UPLOAD/mp3/$n.mp3?v=d"; file $n.mp3 | grep -qiE "audio|MPEG|ID3" || { echo "$n bad"; rm $n.mp3; continue; }
grep -q "$n.mp3" LICENSE.md || echo "- $n.mp3: $u" >> LICENSE.md; echo "$n ok $(stat -c %s $n.mp3)"; done
