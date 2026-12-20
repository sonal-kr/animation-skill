# Zombie Island handbook: read this before touching any part

Purpose: keep the same quality and continuity in every part, even when the conversation was summarised or a new one was started.
Order of reading: this file → `plan.md` (parts, decisions) → `blueprint.md` (what happened on screen, "Ends on") → look at `reference/*.jpg` (approved frames) → the last part's `partN/world.ts`.

## 1. The quality bar (what the approved parts do)
- One unbroken camera move per part. A set change is allowed only behind something that covers the whole picture (frost, steel shutter, darkness, clouds, water, a leaf, spores). List those frames as CUTS.
- Every spoken idea gets a picture that explains it without the voice: an object, not a caption. Words on screen are short, stand in the world, and land on their word.
- One focal point per shot. Compose heroes left of x = 1480 when the scoreboard is on.
- Real detail at the distance the camera reaches: bevels, rivets, window frames, cloth that moves. If a surface fills the frame, it needs texture.
- Nothing pops, fades or vanishes on camera. Visibility is a pure function of the frame (cloud renders in 20 pieces). No Math.random, no state.
- Own critique before the draft: at least two rounds of still sheets, fix, then `speed()` check, then cloud stills, then the draft.

## 2. Look settings that were approved
- Palette only from `palette.ts`. World: royal blue sea and sky, violet rock, pink dusk, yellow windows. The dead have yellow-lime eyes (`DEAD`).
- Juniper green, Ledger orange, Cinder magenta, humans cyan. Lane and left-to-right order is always J, L, C, H. Robots wear capes (`cape(bot, wind)`).
- `lens`: exposure 1.06, saturation 1.1, vignette 0.62 to 0.66, bloom 1, aoK 0.85. ao radius: 0.3 close-ups and rooms, 0.6 to 0.9 streets and cliffs, 2.4 aerials. Set aoK to 0.85 × (1 − cover) while a full-screen cover is on.
- Depth of field: aperture 0.25 to 0.42 in close-ups only, 0 outdoors. Nothing bright and tiny behind a blurred shot (stars uniform 0.3).
- Light levels that looked right (three.js units): Ledger square key 26, warm 30; council room key 74, lamp 3.2; map room key 46, rims 26 and 22, hemi 0.36; cliff key 62, rim 26; floodlights 88. The usual mistake is 3× too bright: white blobs, flat colour. Start low.
- Day one nights: night 0.62 to 0.72, tide LOW. Day 120: night 0.02 (sunrise). Great tide: night 0.95.
- Real places (daylight) look different from the story on purpose: blue sky, orange sand, exposure 0.98, vignette 0.4. Rim lights near leaves must be directional, never points (hot spots).
- Camera: `glideCam(KEYS, f, CUTS)`. Turning under 2.5 degrees per frame (aim for 1.8), flights up to 10 m per frame outdoors, always a slow push in held shots. When the camera turns, add key frames so the look point stays far away and the angle grows evenly.
- The ground at the tide gates is 4.1 m up and covers the first 40 m of the road: use `courtY(d)`, never `roadY`, near Ledger's gate. At LOW tide the flats around the islands look white from close by; use tide −0.4 for daytime gate shots.
- A new part starts with the last part's keys plus a duplicate of its last key one frame later, so the join is exact.

## 3. Geography (never move)
`three/terrain.ts` PLACE. Local origin = town square, x east, z south. Islands at x = −840 J, −280 L, 280 C, 840 H. Mainland at z < −690. Lighthouse room floor y 66.4. High tide 0, low tide −3.2.
Juniper's council room is open to the south, windows north to the mainland, OFF lever in front of the middle chair.
The dead: outside towns or at sea only, except the breaches listed in ANIMATION.md part 2. Never inside Cinder's town.
One on-screen figure = twenty people (fifty figures = 1,000). Deaths are lights going out, never bodies. No blood.

## 4. What already exists (reuse, do not rebuild)
| File | Gives |
|---|---|
| `three/engine.tsx` | ThreeFilm, Film pipeline, makeEnv |
| `three/sea.ts` | makeSky, Sea (water lights), skyU (night, time) |
| `three/island.ts`, `town.ts`, `mainland.ts` | Island.update({lamp, lit, spin, tide, beam, near}), Causeway, Mainland |
| `three/figures.ts` | Crowd(n, dead, kind, colours, lite): put(i, x, y, z, yaw, gait, reach, lean, scale), done(f) |
| `three/lamproom.ts` | ROOM, LampRoom, islander(look, seed, coat, scarf, hat), cape |
| `three/projection.ts` | Giant (figure of light), Carrier (drawn in light), carrierGeo |
| `three/ledgerco.ts` | LedgerSquare, Scroll, priceTag |
| `three/coldstore.ts` | ColdStore (Cinder's freezer), FrostVeil, Shutter, frostTex |
| `three/steelwall.ts` | SteelWall (gate bend 0 to 1), outside(x0, d, y, s) |
| `three/farewell.ts` | RealCarrier, Launch (seats, YOU) |
| `three/table.ts` | GameTable (map room, dial, throws, hordes, vault), cloudVeil, LAB, pol, ANG |
| `three/holyisland.ts` | HolyIsland (real tide road, car, hut, castle), WaterVeil (water over the lens) |
| `three/forest.ts` | Forest, Ant (infection, jaws, stalk), LeafWipe, SporeVeil |
| `part4/world.ts` | cw(s, y, d) points on our causeway, three test badges (`set.badges`) |
| `three/oddsdial.ts` | OddsDial(rolls): dice ring for story scenes |
| `three/dayone.ts` | Dock, the man with the bandage, Mark (lime light over a dock), Proposal (Juniper's plan in light), Guards + crates, forecourt, courtY |
| `three/nightwatch.ts` | ClothVeil (curtain pair or a cape that sweeps across), Drone, Swarm, Rooms (house cut open: `who(id)` per room), RoomDrones, LIE (lying pose) |
| `three/paused.ts` | Turning(person).set(skin, eyes, ice), Palm (empty cure, snowflake), FishFactory (neon fish, cold door, quay), Temp, Needle (DEAD / PAUSED / ZOMBIE) |
| `three/stage.ts` | Stage: cam, world (islands, sea, sky, lamps), key (sun and shadow box), rig (three moving lights), film (lens). Use it in every new part |
| `three/outbreak.ts` | Contagion (a town's people as lights, who bit whom), Shards (a dial that bursts on a disaster), TownWindows (real windows that turn or go dark) |
| `three/gap.ts` | Gap: barrels, both blasts, the hole in Cinder's road; later parts call `gap.final(f, tide, camera.position)` whenever Cinder's road is in view; onRoad(x0, d, y, s) |
| `three/siege.ts` | Moon (with a dial round it), Eyes (a far column of the dead), ContainerWall (Juniper: `update(f, { built: cont.total, br: 99 })` = standing with its gap), ScrapWall (the humans' wall), Tally, atWall, siteY |
| `three/samoa.ts` | Refugees (five boats, sixty people, `place(i)`, `reach(id)`, `n`), Samoa (real-world insert), steamer |
| `three/choice.ts` | Undecided (signs that keep turning), Cargo, Console (YES / NO), SchoolLock + atSchool, Classroom, ContractRoad |
| `three/ring.ts` | cove(x0, x, y, z) points at Cinder's South Cove (z from the water's edge), LightLine, Anchor, StoneRing (`update(stone.n + 30)` = finished, `top(s, d)`), Loader, Ferry (`set.ferry`), Logs |
| `three/squall.ts` | Rain, Bolt + lightning(), Pantry (crates = days), FishDeal |
| `three/seabed.ts` | Seabed (under water, BED), AirGauge |
| `three/pawn.ts` | Pawn (balance, island, parachutes, owner tag) |
| `three/blackout.ts` | TimeCards, BeachFence (`update(f, power, hits)`), Election, PowerCable |
| `three/thaw.ts` | HiddenCore, ThawKit (temperature, drips, pod plates), RuleLine, HidingPlaces, NightStreet (cobbles, sleeping houses, lamps round a cut-open house), feverStick, beamCone |
| `three/quarantine.ts` | SardineTin, Expiry, RadioRoom, ChartRoom (stamp, label, tags) |
| `three/greattide.ts` | TwoThousand (2,000 eyes), Vision, PowersPlate, LampSwitch |
| `part13/world.ts` fellGate | `fellGate(wall, 1)` after every `wall.update` from 32752 on |
| `three/holyisland.ts` daySky, dayWater | blue real-world sky and sea for other real places |
| `three/lastnight.ts` | CallLine (spark over the town), WallPhone, receiver, Shelter, gateCrates, PodHall (fifteen pods, HALL, hallX) |
| `three/report.ts` | Heli, WallModels (test one on the table), SeaLanterns (one per person lost, SEA2), FlightDeck (four lines, DECK, LEAVE) |
| `three/finale.ts` | OneGate (wall that builds itself, one wheel), YourSeat (YES / NO, vote lamp) |
| `hud/IslandHUD.tsx` | scoreboard (windows, marks), place tags |
| mars-air `three/*` | Robot + blendPose, Colonist, text3, label, Die, Referee, ShatterWord, makeCoin |
Each `createPartN(env)` wraps the part before it and returns `set` with everything shared.

## 5. Workflow and commands (Git Bash, project root)
1. Words and frames: `public/zombie-island/timeline.json`. Cut parts in a pause, about 40 to 46 s. Add `PN` and `WN` to `cues.ts`.
2. Preview on this PC: `scripts/preview/` holds the server and page (copied to `out/zi/`); launch config `zi`; in the page run `sheet("name", [frames], 3, 960)`, `cams(...)`, `speed(a, b, 10)`. Results in `out/zi/*.jpg`. Point `main.ts` at the part being built. Run long jobs without awaiting and poll. Stop the server afterwards.
3. Cloud stills: `bash scripts/preview/cstill.sh ZombieIsland-PN tag "0 100 200" 0.5` (frames are local to the part).
4. Score: `scripts/score/zombie_pN.py` on top of `film.py`; `bash scripts/preview/score.sh zombie_pN.py zombie-island pNv1`; copy `out/score/pNv1/mix-pN.flac` to `public/zombie-island/audio/`.
5. Draft: `bash scripts/preview/draft.sh ZombieIsland-PN ZombieIsland-PN-draft1` (about 25 to 45 minutes). Send the file with the run link. No self-review of the finished video: the user does that.
6. After the draft is sent (no approval needed per part from Part 6 on, user decision 2026-12-20): update plan, blueprint, handbook tables, memory, and add reference frames from the draft. Then start the next part.
7. Stop for approval twice: the full audio on its own, and before the final 4K render.
Pitfalls: `score.sh` takes the file name with `.py` and runs what is pushed, so commit first (`git add` the file, check `git log`). Write long files with the Write tool, not a heredoc. Missing effects stop the score job: check every number used exists in `assets/sfx-cc0`. Type-check takes 1 to 3 minutes, use a long timeout.

- Preview jobs run from the address: `http://localhost:4378/?j=[["sheet","a1",[frames],3,960],["speed",from,to,10]]` (add `old=1` for the previous part), `bash out/job.sh` waits and prints the log. `python out/addpart.py N` registers a new part in Root.tsx and the page. `bash out/sfx.sh slug-s1234` fetches a CC0 sound from bigsoundbank.com after checking its page (all slugs in `out/bsb-slugs.txt`). `bash out/refs.sh N "seconds name" ...` saves reference frames from a draft. Master copies of all these tools are in `scripts/preview/`.
- Number plates and labels: check that nobody stands in front of the plate, that the scoreboard (right 400 px) does not cover the hero, and that marker posts are not in the foreground.
- White surfaces: cloth, pillows and walls blow out first. Interior spot lights 4 to 8, points 2 to 3.

- The scoreboard also has a day clock at the top centre (x 440 to 1010, y 0 to 110): keep odds labels and big words below it, or hide the scoreboard while a dial is up.
- Run `speed()` on the whole part: a turn of more than 2.5 degrees per frame usually means the camera crosses its own target. Change the starting side instead of adding keys.
- Every frame must be right on its own: set position, rotation and scale of shared objects (ferry, robots' scale, isles' lamps) in every segment that shows them, never rely on an earlier frame. Check by rendering a sheet with the frames in mixed order (Part 11's ferry was invisible when a render started in the middle).
- Keep the camera above the ground: compare with `heightAt` along the path. Under the terrain you see white foam stripes instead of land.
- Show the neighbouring islands whenever the horizon is in view at low tide: hidden islands leave white sandbanks in the sea, and their lamps still reflect (`glint`).
- `#include <...>` in a shader string must stand at the start of a line.
- White paper, pale walls and signs: use mid tones (#B8A890), they blow out under the spot.
- Long shell commands fail on this PC: write worlds and scripts with the Write tool, never in one giant heredoc. Start drafts and scores as tracked background jobs, `out/dl.sh <run> <name>` fetches a finished draft by hand.
- The PC has 0.2 to 1 GB free. Never type-check and render sheets at the same time; a sheet that takes over 3 minutes means low memory. If `out/zi/log.jpg` does not appear, the page did not compile: run the type check.

## 6. Sound rules
- Voice leads: voice −14.6 LUFS with Part 1's gain in every part; while speaking music about 17 dB and effects 21 to 25 dB under it. The script prints this. Never ship without reading it.
- Recorded orchestra only, themes: ISLAND piano D A F E · THE DEAD spiccato D / E flat · JUNIPER rising D E F A · LEDGER pizzicato walk and bassoon in G minor · CINDER low brass D against E flat · THE WALL march · THE GAME harp and pizzicato clockwork · THE REFEREE bare fifths and glockenspiel · THE PEOPLE oboe in F. Hits land on the word or the impact frame.
- Effects: few, deep, real recordings in `assets/sfx-cc0` (CC0, check each page, add to LICENSE.md). Always a quiet room or sea tone so effects never drop to dead silence.
- Dice beat: a short hush before the number, then the result.

## 7. Dice and numbers
Every roll is real and must match the script. Never invent or change one.
- `scripts/zombie/scoreboard.py` holds all of it: 76 rolls and 59 scoreboard changes, taken from the "# DICE" and "# HUD" notes of the annotated script (those notes come from the locked roll log). It finds each spoken word in the voice timeline, writes `hud/timeline.ts` and `hud/dice.ts`, and stops if any island does not end exactly on the final table (Juniper 821 alive / 239 lost, Ledger 726 / 364, Cinder 957 / 30 + 13 frozen, humans 907 / 153).
- The original `log.jsonl` and `hud-timeline.ts` were never found; this replaces them (user agreed 2026-12-19).
- `null` in a lane = the script never gives this value (food after day one except Ledger's twenty days, the humans' wall height). It is not shown. Never fill it in.
- Keys marked INFERRED: the total is certain, the exact moment is not (small losses that the voice never mentions). Do not call attention to them on screen.
- Dice in story scenes use `three/oddsdial.ts`: a standing ring, the thing being decided in the middle, odds filled green, the number on a plate in the gap. Let the dial leave before the scoreboard comes in.

## 8. Continuity: what is built stays built
| From | Asset | Where | Until |
|---|---|---|---|
| 10456 | stone quay, planks, gangways, luggage (`Dock`) | ferry dock, every island | luggage may go after day one, the rest stays |
| 12446 | Ledger's gate: two towers, two side plates, steel gate (`SteelWall` with `rise`), stone forecourt (`forecourt`) | Ledger, tide gate | gate falls in turn 4 (shown) |
| 14000 | freezer pod 1 (leftmost, `podX(0)`, the man in the orange coat) lit, then 2, 5, 3, 11, 13 | Cinder, cold store | the two thawed pods stay dark and open from turn 5 |
| 18001 | causeway gap (`set.gap.final(...)` and `gap.root.visible = true` whenever Cinder's road is in view) | Cinder | end |
| 19067 | container wall (`set.cont`); the trees round the town are felled (`isles[0].site.visible = false` in every later part); two containers fall at 19494 and stay down; ferry built in at 25712 | Juniper, round the town | end |
| 19838 | the humans' wall of doors, boats and planks (`set.scrap`) | humans, tide gate | end |
| 19958 | five refugee boats (`set.refugees`) | every ferry dock, then Cinder's South Cove | see 24084 |
| 24084 | anchored refugee boats; dragged onto the sand at 26172, then wrecks | Cinder, South Cove | end |
| 24994 | full steel ring (all 13 plates) | Ledger | stays, only the gate falls |
| 25446 | stone ring | Cinder | end |
| 25874 | Juniper's ferry stands in the gap (`set.ferry`, wall with `cleared: true`) | Juniper, round the town | end |
| 32752 | Ledger's gate lies flat inside (`fellGate(wall, 1)`) | Ledger, tide gate | end |
| 33740 | Ledger's fish factory: dark, 188 time cards on the wall (`set.fishL.update(f, 0, 0)`) | Ledger, cannery | end |
| 34133 | electric beach fences | Cinder | end |
| 43952 | Ledger's gate plugged with crates (`gateCrates()`) | Ledger, tide gate | end |
| 44800 | hall of fifteen pods (`PodHall`, `HALL`); pods 1 and 4 (index 0 and 3) dark and open | Cinder, cold store | end |
| 44330 | the shelter is a heap of beams | Ledger, square | end |
Zones: from 19067 on, places outside a wall use the zone OUTSIDE WALL, the towns INSIDE WALL.
No walls exist on day one or two. The dead are inside a town only in the scripted breaches, never in Cinder's.
