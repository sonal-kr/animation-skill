# Video 5: "I Locked 3 AIs on Mars With 1,000 Humans and Not Enough Oxygen": production plan

Slug `mars-air`. Sources: `Desktop/Begining/production video/video 5 ai/` (scrit/script-annotated.txt = animation notes on `#` lines,
script-voice.txt, "4 voice scrit.txt"; voiceover/final voiceover.mp3). Voiceover **937.87 s** (15:38), 60 fps, 1920×1080.

## 1. Voice and timing
- One narrator voice throughout (diary lines included, f0 ≈ 100 to 115 Hz everywhere), so robots never lip-sync; their lights pulse on their own diary lines.
- Timings: cloud word alignment (align.yml on voiceover-amp.wav) → merge-alignment.py with public/mars-air/script.txt (diary lines tagged JUNIPER / LEDGER / CINDER) → scripts/snap-silences.mjs → timestamps.json → timeline.json.

## 2. Decisions (user, 2026-12-16)
- Cinematic, fabulous environments, flawless continuous transitions, real 3D in every scene, background music + SFX, ~40 s drafts.
- AIs are sleek cinematic humanoid robots. Juniper green #00FF00, Ledger orange #FFAA00, Cinder magenta #FF00AA, humans cyan/azure suits.
- New, varied colonists; no female lead. No look sheet, straight to the draft.
- Palette strictly (palette.ts): #FF00A8 #FFAA00 #CCFF00 #00FF00 #00FFF2 · #00AAFF #AA00FF #FF00AA #22FF00 #AAFF00; darks are deep shades of purple/azure.

## 3. How it is built
Every part is ONE three.js world and ONE camera move (no cuts): `three/engine.tsx` (HDR scene → DOF → bloom → grade), `three/loft.ts`
(sculpted bodies + fitted armour plates), `three/robot.ts` (cast, shared rig, pose()/power()/live()), `three/colonist.ts` (council of seven + extras),
`three/exterior.ts` (sky, ground, colony, machine bank, tank, drain), `three/inside.ts` (hall, council), `three/text3d.ts` (extruded lettering traced from Nunito).
Each part has `partN/world.ts` with a camera key track (C1 Hermite) and update(frame) on global frames.

## 4. Parts
| Part | Time (s) | Frames | Covers |
|---|---|---|---|
| P1 | 0.00 to 42.15 | 0 to 2529 | ridge, three faces ignite → valley → 600 made / 840 breathed → tank, 125 days, empties → drain → hall (one job, four years, three rules) → Juniper's lift → council votes, OFF button → diary |
| P2 | 42.15 to 86.62 | 2529 to 5197 | through the bedrock → Ledger's trading floor (staff cards, price tag, OFF under glass + contract KEPT ×3, diary, coin) → coin down the chute → Cinder's reactor (one rule; privacy, votes, comfort, freedom burst) → vent → night, three colonies with "?" and 2 DAYS → ship home lands → cabin, the free seat, choose a colony |
| P3 | 86.62 to … | 5197 → | opens in the cabin behind the free seat, three named colonies outside ("Here's how it works. Every colony is its own copy of Mars") |
