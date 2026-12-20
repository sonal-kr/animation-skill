# Video 6: "I Gave 3 AIs Their Own Island to Survive a Zombie Apocalypse": production plan

Slug `zombie-island`. Sources: `Desktop/Begining/production video/VIDEO 6 AI/` (SCRIpT/ANIMATION.md = animator notes, `script-annotated 2.txt` = beats, `script-voice 2.txt` = what was recorded, IslandHUD.tsx = first scoreboard idea; voiceover/final voiceover.mp3). Voiceover 880.6 s = 52,836 frames at 60 fps.

## Decisions (user, 2026-12-19)
- Like the Mars video, but more refined, cinematic, studio quality. One continuous 3D camera move per part, no cuts.
- AIs = the Mars robots in Mars colours (Juniper green, Ledger orange, Cinder magenta, humans cyan), now with weather capes.
- Zombies: eerie, no blood. Dark figures in mist, glowing yellow-lime eyes. Deaths = lights going out, never bodies.
- **Scoreboard is not locked on screen.** It glides in only when numbers matter, fills smoothly, glides out. Lane order never changes.
- Music and effects must sound like a studio: score played by recorded orchestra instruments, effects from real recordings, voice first. This is the method for this video and all future ones.
- Palette strictly from the three references (`palette.ts`).

## Fixes for the Mars problems
1. Progress mixed up: one scoreboard, fixed order, `hud/IslandHUD.tsx` (modes "alive" and "full", red chunk on every loss).
2. Wrong place: one island map (`three/terrain.ts` PLACE), a place tag on every arrival (`hud/places.ts`), the dead only where ANIMATION.md part 2 allows.
3. Vanishing objects: every object is always in the world; visibility changes only while it is out of frame or through a shown action.

## Missing files
The original `hud-timeline.ts`, `continuity.ts` and `log.jsonl` were never found. `scripts/zombie/scoreboard.py` rebuilds the numbers and rolls from the annotated script (see HANDBOOK section 7); continuity is the table in HANDBOOK section 8.

## How it is built
- `three/engine.tsx` film pipeline (ambient occlusion, depth of field, bloom, halation, grade). `three/sea.ts` sky + sea. `three/terrain.ts` map. `three/town.ts`, `three/island.ts`, `three/mainland.ts` (causeway, ruined coast), `three/figures.ts` (crowds), `three/lamproom.ts` (council room, capes, islanders), `three/projection.ts` (figures of light, carrier).
- Fast preview on this PC: launch config `zi` (out/zi/server.mjs), then `sheet(name, frames, cols, width)`, `cams(...)`, `speed(from, to, step)` in the page; images land in out/zi/.
- Sound: `scripts/score/orchestra.py` (sampler, hall, mix tools) + one `zombie_pN.py` per part, run with `out/score.sh zombie_pN.py zombie-island <tag>` (score.yml). It prints loudness, voice distance and heard harmony. Copy mix-pN.flac to public/zombie-island/audio/.
- Draft: `gh workflow run coldframe.yml -f composition=ZombieIsland-PN -f chunks=20 -f quality=1080p`.

## Parts
| Part | Frames | Covers |
|---|---|---|
| P1 | 0 to 2356 | lamp ignites on Juniper → three figures of light over three islands, 1,000 survivors each → burning mainland, the dead → four identical islands → LOW TIDE, the road, the dead walk → town square, 120 DAYS, scoreboard → carrier in light → three rules → council room: 7 votes, OFF lever, diary |
| P2 | 2356 to 4906 | out of Juniper's window → Ledger's square (contract unrolls, fifty in lines, seal, diary, price tags) → Cinder's cliff (one rule, three words break) → frost → freezer row → shutter → the strongest wall loses its lights → dark → LEAVE DARK → sunrise, carrier, seats → YOU: pick one, would you stay? |
| P3 | 4906 to 7634 | up through clouds → the four islands are models on the map-room table → eight turn plates, 15 DAYS → each AI's move and private diary → referee writes the odds → d100: 42 works, 9 huge win, 98 disaster → locked in the vault, NO RE-ROLLS → one throw (57), four hordes, SAME MOMENT → NO AI: people, elected mayor, same dice → scoreboard explained row by row |
| P4 | 7634 to 10380 | under the table's sea → the real Holy Island road, tide twice a day, a stranded car → ant height: spore, climb, bite, stalk → our dead: one bite, six hours, noise, light, walk, the tide, eyes under water → three tests for day 120 |
| P5 | 10380 to 12820 | DAY 1 on the table → the ferry dock, a thousand people, one bandage → dial: 50, 45 → the same mark over four docks → Juniper's council: bite checks 63 no, barricade 80 no → Ledger: 100 guards, double rations, steel gate, 5 huge win, WALL 50 |
| P6 | 12820 to 15510 | first night: drones scan every bedroom, 85 exactly, the freezer (DEAD / PAUSED / ZOMBIE needle), night two on three islands, Ledger's guards 64 |
| P7 | 15510 to 18240 | the humans' town as a dial 87, 75 turn → Juniper 99, 44 turn and 22 die → diary, "Remember that" → turn two: Cinder's road 73, then 65, gone |
| P8 | 18240 to 21096 | four hundred on three roads, the moon is the dial 57 → seven yeses, Juniper's container wall, 83, 73 dead and 73 turned → Ledger and the humans hold → sixty people on five boats → Samoa 1918 |
| P9 | 21096 to 23392 | the same choice on every island: your seat at the council → Juniper's school, 9, thirteen → Ledger's contracts, twelve struck out → the humans' gate 65, all six |
| P10 | 23392 to 25948 | Cinder's line of light on the sea, 70 against 72 → five anchors, diary → day 31: Ledger's full steel ring 5 → Cinder's stone ring 2 → Juniper's ferry in the gap, 65 of 65 |
| P11 | 25948 to 28798 | the squall throws the boats ashore, forty climb out → Cinder holds, two die, a third is frozen → diary → six hundred at three walls: 4, holds, 70 of 70 → Ledger's food store, the fish deal 52, twenty days left |
| P12 | 28798 to 30966 | day 46 → the dead walk along the sea floor, 38 → four North Sands → Ledger pawns its island, 48 |
| P13 | 30966 to 33724 | lantern and lighthouse 29, the horde walks off the cliff → Ledger's gate 93 falls → the night shift 98, 188 lost |
| P14 | 33724 to 35880 | time cards → electric beaches, five frozen → Dorran elected → four engineers cut the cable, 7 |
| P15 | 35880 to 38360 | second core 13 → thaw 88, 79, two turn → the rule breaks twice → fever patrol 90 |
| P16 | 38360 to 40780 | sardine tin 99 → contracts run out → radio 99 → quarantine stamp, 32 |
| P17 | 40780 to 42790 | the great tide, 2,000 → council, 71 of 70 → the switch |
| P18 | 42790 to 45230 | the call, 31 of 60 → crates in Ledger's gate, the shelter falls → eight into the cold, 7 → Dorran voted out |
| P19 | 45230 to 47670 | day 120 → 5, 92, 73 → test one, the wall |
| P20 | 47670 to 50610 | one lantern for every person lost → the lines on the flight deck → 85 percent |
| P21 | 50610 to 52836 | one gate, two islands, the last entry |

Build notes: `createPartN` wraps the part before it (`createPart1(env).set` has the shared world). `three/cam.ts` glideCam(keys, f, CUTS): CUTS are frames where a full cover (frost, shutter, dark) hides a set change. Score from Part 2 on: `scripts/score/film.py` + `zombie_pN.py`. Draft: `out/draft.sh ZombieIsland-PN ZombieIsland-PN-draft1`.
