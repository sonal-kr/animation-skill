# Mercy (video 8): handbook. Read this before touching any part.

Title: "I Gave an AI 500 Years to Cure Every Disease on Earth". Voice 641.16 s = 38,470 frames at 60 fps. Sources: Desktop/Begining/production video/video 8 ai/ (scrit/ANIMATOR-BRIEF.md has all 96 shots).

## Decisions (user, 2026-12-22)
- Video 7's look was rejected: no void sets, no pedestals, no neon signs, no empty papers, very little text, same quality in every part.
- Colours: the user's three palettes (`palette.ts`). Night and stone = royal blue and cyan; flames = amber and yellow; other palette colours live in the lantern glass, the quilt and small things. Purple only in small real things, never as light. One added colour: `PAL.thread` red, only Mercy's thread.
- People: handmade film style. Rowe yellow (`PAL.sun`) = one item on every Rowe.
- Free CC0 materials and props from polyhaven.com / ambientcg.com are allowed (in `public/mercy/tex`, `public/mercy/model`).
- Part 1 = S01 + S02. Wait for the user's approval of each part before the next one.

## How it is built
| File | What |
|---|---|
| `stage.ts` | `Stage` owns everything. A shot calls `room()` (year, light, winter, growth), poses people and Mercy, sets the camera, then `finish()`. `reset()` runs before every frame, so any frame can be drawn alone. |
| `sets/hall-geo.ts` | the tower as pure geometry. Any change needs a new light bake (automatic in the cloud). |
| `sets/hall.ts` | materials, window glass, moon, lamp over the bed, camera, `Mood` |
| `sets/lanterns.ts` | 9,999 lanterns in three detail levels + `HeroLantern` for close-ups |
| `sets/bednine.ts` | bed, quilt (empty and occupied), table, bell with and without the red knot, `Ward`, `DiceSet` |
| `sets/mercy.ts` | rail, lamp, arms, jointed hands, `POSE`, `REPAIR` by year |
| `sets/extras.ts` | roots and limbs, moon shafts, dust, nurses, six named lanterns |
| `sets/outside.ts` | sky, sea, cliff, THE TREE (`grow` 0 to 1), snowfall |
| `three/people.ts` | Ida, three doctors, faces (look, blink, jaw, smile, brow) |
| `scripts/mercy/sculpt/` | sculptures as distance fields: heads, hands, hair, clothes, porcelain |
| `scripts/mercy/bake.mjs` | light worked out in advance: moon bounce, bed lantern, lantern field |

Sculptures and the bake are not in git. `scripts/mercy/prep.sh` makes them; the cloud workflows call it and keep the result until the source changes.

## Added in Part 2
| File | What |
|---|---|
| `film.ts` | the list of parts: shots and what each part `need`s. A part loads only its own places. |
| `sets/bakes.ts` | sun, lamp and range of every baked place (hall, lab, tower, yard) |
| `three/place.ts` | the generic place outside the hall: sun, lamp, rim, face, camera, grade |
| `sets/lab-geo.ts`, `sets/lab.ts` | Mercy's lab: glass organ, keys, folding paper strips, dish with germs |
| `sets/tower-geo.ts`, `sets/coast.ts` | the tower from outside, headland, THE TREE with carved names, town, harbour, the cyan wave |
| `sets/yard-geo.ts`, `sets/yard.ts` | school yard with 8 children |
| `parts/dice.ts` | `diceShot()`: one function for all 12 rolls (thread breaks with `snap`, winning number with `mark`) |
| `three/people.ts` | `Child` and `IdaOne` next to the adults |

`Stage.go(place)` switches places. `patches(n, soft)` turns lanterns dark in patches. The bell rope can break (`broken`) and gets the red knot (`tie` 0 to 1).
`scripts/mercy/check-assets.py` runs before every look test: a half-downloaded prop fails every cloud machine.
Ground surfaces made with `surf()` must have the angle running backwards (`-u`), otherwise the land faces down and looks black from above.
Do not edit a shell script while it runs; `look.sh` is copied to `out/me/look-run.sh` first.

## Added in Parts 3 to 5
| File | What |
|---|---|
| `three/cast.ts`, `three/people2.ts` | faces of Nell, old Ida, Theo, Mara, nurse, second doctor, village mother; `Patient` (in bed), `Stander`, `Coated`, `clayHand`, `headwear`, `Baby` |
| `scripts/mercy/sculpt/run2.ts` | the `q-*` sculptures, written to `public/mercy/mesh2/` |
| `sets/classroom.ts` | empty classroom with fishbowl |
| `sets/reef.ts` | the inside of a cell, threads that sweep it clean |
| `sets/loom.ts` | weaving hall: cloth of genes, `fix`, `hole`, evening light `red`; exports `HOLE`, `LOOM_RAIL` |
| `sets/village.ts` | village, sleeping child under a cloth, mosquito |
| `sets/vault.ts` | frozen vault, round door, wheel, `frostGlass` |
| `sets/earth.ts` | the globe with two lab lights |
| `sets/coast2.ts` | `Fleet` (paper boats), `Gate` (rain, crowd, stretcher), `Oak` (the tree in 2182); reached through `Coast.extend()` |
| `sets/years.ts` | what each era leaves in the room: hat, socks, framed branch, jars, dragonflies |
| `parts/kitp.ts` | `mixMood`, `gobo` (window light), `bedLight`, `faceL`, `watch` |

Lessons: `wool_boucle` is a tartan, use `knitted_fleece` (dark: needs `lift` 2 to 5). A `THREE.Shape` made from one full `absarc` collapses when it has a hole: build it from points. Sprites on a sphere need `depthTest: false`. Value noise shows square cells above about 40 per metre: rotate and bend the position per octave (`frosty`). Blue moonlight on red brick turns purple: use cyan-blue. Leaves closer than 2.2 m to the lens are hidden in the shader. Night and rain use `coast.update({ night, rain })`.
Everything baked or sculpted is made in the cloud by `.github/actions/mercy`. Drafts render in 40 pieces: `bash out/draft.sh Mercy-P3 Mercy-P3-draft1`.

## Added in Parts 6 to 8
| File | What |
|---|---|
| `three/cast3.ts` | Jonah, his wife, grandfather, daughter, father; heads and hair are `w-*`; `beard()` in `people2.ts` |
| `scripts/mercy/sculpt/run3.ts` | the `w-*` sculptures (Jonah sitting and walking, mourners, doctors, hands), written to `public/mercy/mesh3/` |
| `sets/homes.ts`, `sets/home-geo.ts` | `Kitchen` (bin with the photograph), `Parlour` with the grey tide (`update(f, { lvl, back })`), `PhotoSea` (the scene inside the photograph, dev frame 900000) |
| `sets/relics.ts` | `Relics`: stool, photograph, boots, fountain pen, ink `Word` (AGEING now, MERCY later), poppy, cake, clock, inhaler, `reach` arm. Call `put()` after `quiet()` |
| `sets/coast3.ts` | red thread as roots through the town, the graveyard `GRAVE` and the bell tower |
| `sets/winter.ts` | the tree on the cliff in the last night of 2526: huge trunk with 500 years of carved names, one smooth gap at child height (`TRUNK`, `barkAt(angle, y)`) |
| `parts/p07.ts` | exports `calm`, `coolRim`; ghosts of the lost in the blank lantern are `stage.ghost(i, k, turn)` |

`public/mercy/photo.jpg` is the photograph: it is a picture of frame 900000 and must stay outside `tex/` (the asset check wants `_n` and `_a` files there). From shot 72 on the last tag says AGEING, so every room shot calls `relics.word.write(1)`. Names that start with `gl_` are not allowed in shaders.

## Added in Part 9
| File | What |
|---|---|
| `parts/p09.ts` | S10 + S11, shots 87 to 96. The voice ends at 38470, the picture is black from 38446, the last note rings to 38590 (part length 4294) |
| `sets/spring.ts` | 2566: `Spring` (bough over the bed, petals in the air and on the floor, grass, ivy); tools `blossoms`, `PetalFall`, `lying`, `tufts` |
| `sets/winter.ts` | `new WinterTree(env, true)` = the same tree in blossom, same names, same empty place |
| `three/people2.ts` | `IdaUp`: the last Ida standing, same head and ribbon; bodies `stand`, `touch`, `rope0` to `rope3` (she lets go in four steps) |
| `sets/lanterns.ts` | `HeroLantern.viewer(k, age, t)`: somebody reflected in the glass, 0 child, 1 grown up, 2 old |
| `stage.ts` | `fresh` (the lantern Mercy hangs for itself, word `mark` = MERCY), `match`, `oldfather` |

The need `spring` turns the winter tree into the spring tree, so a part can film only one of them. The note A comes back at frame 37924 and stays.

## Fixed places
Bed (0, 0, -15.3), blank lantern (0, 3.02, -14.62), table (0.92, 0, -15.72), dice (0.93, 0.6545, -15.60), bell on bay 1 (about x 3.5, y 2.4), window bay 23 on the left, rail height 5.35. `CAM4` (shot 4) returns in shot 77. `DICE_CAM` and `roll()` serve all 12 dice.

## Hands
Aim with `aimHand(fingers, palm)`, place with `wristFor(point, rotation, left, hold)`. `pinch` holds the vial, `ball` the die, `touch` points. Best "holding from above" pose: fingers (-0.88, 0.22, -0.40), palm (-0.36, -0.92, 0.12). Arms come from above, so hands hang; fingers up means a broken wrist.

## Light levels that looked right
Bed lamp `bed` 0.85 to 1.15 (rooms), 1.7 for the far wide shots. Rim 11 to 22. Face light 0.04 (vial) to 2.5 (doctors). Full hall: `gain` 0.42 behind a hero lantern, 0.62 beside the walkway, 0.7 looking up. Anything within a hand of a flame needs `tame()`.

## Checking
The PC (4 GB) cannot hold the scene. `bash scripts/mercy/look.sh <tag> '<sets>'` draws contact sheets on several cloud machines, one inner list per machine, result in `out/look/<tag>`. Jobs: `["sheet",name,[frames],columns,width]`, `["cams",name,frame,[[x,y,z,lx,ly,lz,fov]],columns,width]`, `["turns",from,to,step]`.
Two or more critique rounds before a draft. Compare with the approved Part 1 frames.

## Sound
`scripts/score/mercy.py` (themes) + `mercy_pN.py`. THE BELL = the note A; it goes missing after shot 66. MERCY = lullaby in falling pairs. NO NAME = A then B flat. Music about 16 dB and effects about 21 dB under the voice.
