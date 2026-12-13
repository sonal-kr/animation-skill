# Video 4: "What Actually Happens When You Ask AI a Question": production plan

Slug `ask-ai`. Sources: `Desktop/Begining/production video/video 4/` (scrit/production-script.md, animator-shotlist.md,
voice-script.txt; voiceover/final voiceover.mp3 + .json). Voiceover **459.62 s** (7:39.6). 60 fps, 1920×1080 design space.

## 1. Check of the supplied JSON (against the script and the audio)

| # | Problem | Where | Fix |
|---|---|---|---|
| 1 | Segment-level only, no word timings, no speakers | all | cloud word alignment (align.yml, faster-whisper) → merge-alignment.py with script.txt → starts snapped out of silences → `public/ask-ai/timestamps.json` |
| 2 | **Viewer lines missing from the JSON text**: "Wait. It's just guessing?" (27.62–29.52), "It doesn't even know how it thinks." (415.3–417.9) | gaps in segs 7/8 and 117 | recovered by the alignment |
| 3 | "At the start," missing (203.6) | seg 58 | recovered |
| 4 | Viewer line merged into narrator segs ("Okay, but who taught it…" 186.0) | seg 51–52 | speaker-tagged from the script |
| 5 | Spelling: "CLAWD" → **Claude** (364.1) | seg 99 | alignment spells it right |
| 6 | **Wow! teaser not recorded** ("Speaking of signals…", "We've been listening…") | after 450.2 s | end card only, as recorded (script.txt drops the two lines) |
| 7 | Script/shot list say the viewer is "he"; the user calls the viewer "her" | all viewer lines | **decided (user):** the viewer is our female lead (warm-stars `LEAD`) |

5 viewer lines, 14.3 s on mic. Rule (user, 2026-12-13): **she appears only while her own line plays**, nowhere else.

## 2. Colour (user, 2026-12-13: follow strictly, in the majority of every scene)

Palette A: deep blue #0021BC · azure #0089F5 · cyan #00DCFF · violet #6600D5 · pink #FF42A6 · yellow #FDD43B.
Palette B: sky #00AAFF · purple #A000FF · magenta #FF0099 · green #22FF00 · lime #AAFF00.
Grounds are deep shades of the blue/violet (night #020536, ink #01031F, deep #06108A, plum #2A0078). All in `props/palette.ts`.

## 3. Parts (each cut inside a real voice pause; global frames at 60 fps)

| Part | Time (s) | Frames | Covers |
|---|---|---|---|
| P1 | 0.00–49.20 | 0–2952 | cold open: press enter → billions of calculations → guesses one piece at a time → "Wait, it's just guessing?" → microscope, hidden shape → title + route map |
| P2 | 49.20–91.83 | 2952–5510 | CHOPPED INTO PIECES: tokens, whole/part/letters, common vs rare, strawberry + the R's, the fixed list → a row of numbers |
| P3 | 91.83–130.10 | 5510–7806 | WORDS BECOME PLACES: tag → 4,096-number tape → coordinates → pin; the meaning map (pairs, king/queen analogy), nobody drew it, the AI built it itself → "We'll see how" (Part 4 opens on "There's a problem though") |
| P4 | 130.10–174.52 | 7806–10471 | ATTENTION + 100 LAYERS: the bank problem (same token, same address), words look at each other (attention weights), river pulls bank to water / loan to money, every word nudges every other; the tower of ~100 layers, grammar low, big ideas high (Part 5 opens on "This design came from a 2017 paper") |
| P5 | 174.52–214.67 | 10471–12880 | the 2017 paper, the T in GPT = transformer; her line (who taught it?); nobody: parameters as dials, hundreds of billions, random start, gibberish; TRAINING; a sentence with the last word hidden (Part 6 opens on "The cat sat on the…") |
| P6 | 214.67–262.83 | 12880–15770 | guess/check/nudge/repeat; 15 trillion tokens, 80,000 years; dials carve grammar, facts, the map; chips, switches, printed with light (Part 7 opens on "Last comes finishing school") |
| P7 | 262.83–466.67 | 15770–28000 | finishing school; next-word leaderboard, temperature, the loop (650 trips); invented answers; recap; the microscope (rabbit/habit, Dallas→Texas→Austin, two paths, carry the one); neither do you; something like understanding; the machine + end screen |

## 4. Focus (user)

The core "how AI works" content gets the detail: every mechanism shown as a physical machine the viewer can watch work
(tokens, the meaning map, attention, the layer tower, training dials, the next-word leaderboard, the loop, the microscope).
Vibrant, highly detailed, motion as before (heavy springs, ripples, cascades, no hard cuts).
