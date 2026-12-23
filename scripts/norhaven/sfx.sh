#!/bin/bash
# scripts/norhaven/sfx.sh slug: checks that the page says CC0, downloads one small effect into assets/sfx-cc0
s=$1; n=$(echo $s | grep -oE '[0-9]{4}$'); u=https://bigsoundbank.com/$s.html; cd assets/sfx-cc0; [ -f $n.mp3 ] && { echo "$n have"; exit; }
curl -s -L --max-time 30 $u | grep -q "CC0 (public domain)" || { echo "$n NOT CC0 $s"; exit; }
curl -s -L --max-time 80 -o $n.mp3 "https://bigsoundbank.com/UPLOAD/mp3/$n.mp3?v=d"; file $n.mp3 | grep -qiE "audio|MPEG|ID3" || { echo "$n bad"; rm -f $n.mp3; exit; }; echo "$n ok $(stat -c %s $n.mp3) $s"
