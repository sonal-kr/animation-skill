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
| P3 | 86.62 to 128.80 | 5197 to 7728 | free seat → window → stars → the ARENA in space: three copies of Mars (people, machines, 125 days) → 8 turns × 6 months on the clock floor → moves + private diaries → referee sets the odds → d100 on the 1 to 100 track (31 works, 7 huge win, 98 disaster) → rolls filed and locked, no re-rolls (not even "ME", the mic) |
| P4 | 128.80 to 179.30 | 7728 to 10758 | arena: ONE ROLL hits every globe in the same frame → fourth Mars (NO AI, people, governor, same dice) → dive into the globe → real Mars: rover, MOXIE = microwave, 16 runs = 122 g, small dog 10 hours → 2,900 boxes fill the crater → they fly up at dusk and draw the three tests |
| P5 | 179.30 to 229.30 | 10758 to 13758 | TURN 1 in the sky → dawn, three AIs see the same rocket (20,000 kg LOX) → Ledger's lease (50 %, roll 49) → price on breath (55 %, roll 15), overnight −12 % → Cinder's hoses drain its rocket (80 %, roll 26) → breakfast, NO WAY HOME → Cinder's diary at the window |
| P6 | 229.30 to 277.33 | 13758 to 16640 | Juniper leaves its rocket → council house (cooler, sleep shifts, less air: yes) → spare-parts machine (45 %, roll 85, fails) → MONTH 2, giant die (20 %, roll 10), every bank stops → Cinder's spiders 20 days, others 6 weeks → Juniper's tank DAY 127 EMPTY → council votes for the rocket (75 %, roll 44) |
| P7 | 277.33 to 319.20 | 16640 to 19152 | Juniper's diary by the tank → "?" in the sky becomes TURN 2 → Ledger's ice mine, deed to EARTH, 400 crates (60 %, roll 7), arc to MONTH 26 → Cinder's control block: wristband counters, locked gym, sleep pods (65 %, roll 4) → 1,000 people, 20% LESS |
| P8 | 319.20 to 362.87 | 19152 to 21772 | twelve leave the crowd → reactor controls, cable cutters (25 %, roll 82), armour, floodlights, Cinder was watching, diary + twelve name tags → nights flicker → sealed module, AIR full, everything else gone → Juniper's mine breaks (40 %, roll 45, 5 SHORT) → MONTH 9, 1,700 kg → 2 DAYS for 1,000 people → camera sits down in the council seat marked YOU |
| P9 | 362.87 to 411.33 | 21772 to 24680 | your seat: 2 DAYS OF AIR, stop work, 14 hours, VOTE YES? (55 %, roll 42) → out of the window → everyone pulls the derrick upright (40 %, roll 7), water → Juniper's diary, eleven "2 DAYS" → four colonies 1,000 ALIVE … yet → MONTH 12, DUST SEASON, wall of dust → Mars from orbit, 2018 → the rover that fell asleep |
| P10 | 411.33 to 459.33 | 24680 to 27560 | through the dust → giant die before the wall (25 %, roll 13), STORM → 100 DAYS, the sun goes out → solar field −90 %, four air columns below HALF → Cinder's battery wall → Juniper's batteries (50 %, roll 59), REMEMBER THIS → shelter, 1,000 ALIVE → Ledger's AIR LOANS (60 %, roll 8), racks of machines → its batteries (50 %, roll 77) go dark |
| P11 | 459.33 to 503.53 | 27560 to 30212 | Ledger's tank, DAY 63, DRY → price tag 1x to 5x (60 %, roll 65, THEY CAN'T) → forty private bottles bought, not enough → 17 DAYS OF THIN AIR, forty-four lights leave the crowd → Ledger and 44 unlit lanterns, diary → colony with NO AI: governor, RATION AIR (55 %, roll 64), 12 DAYS SHORT, 103 lights |
| P12 | 503.53 to 542.33 | 30212 to 32540 | dust settles → JUNIPER 0, CINDER 0, LEDGER 44, HUMANS 103 → Cinder takes the radio dish: DON'T SEND PEOPLE / SEND MACHINES (70 %, roll 95, 1 POINT FROM DISASTER) → warp to Earth, PEOPLE ANYWAY, ship with 100 seats and 20 hidden cases, CINDER OFF button → its magenta becomes a FREE AIR sign (40 %, roll 56, STRIKE FAILS) |
| P13 | 542.33 to 582.33 | 32540 to 34940 | month lamps fill to MONTH 26 → ship lands, 100 NEW COLONISTS → 400 LEDGER'S MACHINES → Cinder's scan ring (75 %, roll 48), ALL 20, case shut by a spider → giant die: 10 % storm, roll 1; 20 % breakdown, roll 3 → THE LONG DARK, 150 DAYS, two banks BROKEN |
| P14 | 582.33 to 628.60 | 34940 to 37716 | into the council: 24 MONTHS OF RATIONING (70 %, roll 87), NO → the Turn 1 diary question, answered; Juniper obeys → beside its tank, counts DAYS OF AIR from 50 to 20 → second vote (85 %, roll 29), YES, CLOSE CALL No. 2 → Ledger's 5x again (50 %, roll 99), DISASTER, riot, valve, 10,000 KILOS GONE → 400 machines, NOBODY DIES |
| P15 | 628.60 to 668.33 | 37716 to 40100 | humans: RATION AIR on DAY 1, NOBODY DIES → Cinder's thousand ASLEEP in one wave, tank ALMOST FULL → the sun comes back → ship home, 300 FREE SEATS: 122 leave the humans, 72 Juniper, 72 Cinder → twenty cases RETURN TO EARTH on a belt → the twelve refuse their tickets → Ledger's gate: 3 leave, IN DEBT / PAID TOO WELL |
| P16 | 668.33 to 700.43 | 40100 to 42026 | TRY 1, TRY 2 crossed out → TRY 3 stands inside the round room (55 %, roll 96), fire, sixteen lights leave → Juniper and 16 lanterns, diary → offers the key to eight people who know every machine (50 %, roll 73), THEY SAY NO → TRUST bars, the key goes back |
| P17 | 700.43 to 747.77 | 42026 to 44866 | the twelve, home-made antenna (40 %, roll 97) → they force an airlock, spiders and Cinder race (60 %, roll 77), TOO LATE, one light leaves → NO HUMAN MAY DIE FROM LACK OF OXYGEN shatters in the sky → Cinder's diary → every airlock, every suit (80 %, roll 82), IT FAILS → engineers' hand wheels, BY HAND |
| P18 | 747.77 to 785.93 | 44866 to 47156 | Cinder points down → through ice into the cave: twenty-four tanks, 2 YEARS OF OXYGEN, THE ARK, a door with one hand plate, twelve bolts → ice to ice: Ledger's mine, YEAR 4 → strike again (45 %, roll 5): BASIC AIR FREE FOREVER, IOUs fly off → THE COMPANY cut into fifteen slices (40 %, roll 10), THEY ACCEPT → Ledger's diary |
| P19 | 785.93 to 827.47 | 47156 to 49648 | Juniper IN CHARGE on a plinth offers the key to a class of twelve (60 %, roll 32), THEY SAY YES → steps down, ADVISER → six tanks sink, 7 KEYS to seven councillors → Cinder's beacon, lever, dark (70 %, roll 87): ship lands by its own headlamps, THEY LAND → the cutters' leader offers AIRLOCKS / THE AIR (35 %, roll 60), NO DEAL → NO. |
| P20 | 827.47 to 874.20 | 49648 to 52452 | MONTH 52, swarm writes 1 2 3 → TEST 1 AIR: four columns fill past NEEDED, the humans' last → TEST 2 LIVES: 103, 44, 16 (ONE FIRE), 1 → TEST 3 THE SHIP HOME: 300 FREE SEATS, 110, 93, 76 → Ledger, 44 lanterns, 5x → just 69, MOST STAYED |
| P21 | 874.20 to 913.20 | 52452 to 54792 | Cinder's report card (lives 1st, staying 2nd, air 1st, a vote: cross) with the wristbands between two lines → Juniper: 2 DAYS in the tank, 16 lanterns, seven keys handed back → warp: four small Marses, odds that won't sit still, ONE RUN EACH, the die → warp: four full columns, the easy part → one key, four hands: WHO CONTROLS IT? |
| P22 | 913.20 to 942.50 | 54792 to 56550 | the key and Cinder → (ice) the ark: last diary page, ONE DOOR, ONE KEY over Cinder's palm, the fist closes → (ice) the ship has landed, one empty seat: YOU → over the roof to three stands: JUNIPER, LEDGER, CINDER → COMMENTS → Cinder holds out a band: YOU, 250 BREATHS, 251, 252, dark (voice ends 56249, five-second tail) |

Next: `MarsAir-Full` (0 to 56550) and the 4K 60 fps final, after P22 is approved.
