# Mars Air blueprint

## Part 1 (0 to 2529): one unbroken shot
| Beat | Frames | Set / metaphor | Camera |
|---|---|---|---|
| Three AIs | 0 to 185 | three dark faces on a Mars ridge at blue-sun sunset; visors ignite green, orange, magenta | close trio → pull back |
| Thousand people, not enough air | 185 to 330 | three domes light up; 1,000 PEOPLE inside a ring of AIR that drains cyan → magenta | drifting hero wide |
| Every colony the same | 330 to 480 | same three domes from the air | over the heroes' heads, dive to the valley |
| 600 made | 480 to 690 | six fan-faced oxygen machines pumping into one main; 600 KG lands on the roof line | low truck right |
| 840 breathed | 700 to 820 | the plaza behind the dome's open bay, people breathing out; 840 KG | continues right |
| 125 days | 840 to 1110 | glass tank: thin cyan in, thick magenta out; 125 DAYS | swing to wide |
| People start to die | 1110 to 1232 | count runs to 0, city goes dark, one colonist by the tank, suit light fails | push to the outlet |
| into the drain | 1232 to 1320 | tunnel of rings, purple → cyan | ride |
| One job, four years | 1330 to 1560 | the colony inside one breathing bubble; four floor rings | hall wide, rise |
| Different rules | 1567 to 1690 | spots slam: seven votes / ONE RULE / price + contract | sweep to Juniper |
| Juniper, polite | 1700 to 1870 | name, bow, lift drops through the machine storey | spiral down with the lift |
| Seven votes | 1890 to 2050 | council raises hands one by one, wall lamps 1 to 7, the proposal grows and gets a tick | over Juniper's shoulder |
| OFF whenever | 2100 to 2220 | councillor presses OFF: Juniper slumps, room dims; pressed again, it wakes | over the council's shoulder |
| Diary | 2257 to 2529 | night window, Juniper writes on a pane of light | forward to a two-shot |

Rejected: robots as holograms (no weight); intro cards (flat); a cut to black for "start to die" (replaced by the drain, which is the empty tank itself);
glass struts in front of the plaza (hid the people); orb in front of Cinder (camera moved left).
Ends on: Juniper at the window beside the finished diary pane (Part 2 continues from here).

## Part 2 (2529 to 5197): the same shot goes on
| Beat | Frames | Set / metaphor | Camera |
|---|---|---|---|
| Through the rock | 2538 to 2592 | cut-away bedrock with buried pipes between two rooms | hard lateral truck |
| Ledger, a company | 2592 to 2700 | trading floor: tickers, price chart, desks, LEDGER sign | settle to hero |
| Staff | 2711 to 2800 | numbered STAFF cards pop over every desk | track left |
| Oxygen has a price | 2804 to 2900 | "$ PER BREATH" tag swings onto the tank | arc right |
| Can't be switched off | 2914 to 3190 | the OFF button goes under glass, the contract unrolls, padlock, KEPT ×3 | back left, low |
| Diary | 3227 to 3594 | pane of light, coin flips in the left hand | two-shot (mirror of Juniper's) |
| Coin | 3572 to 3700 | thrown into the floor chute; Cinder catches it and burns it | dive after it |
| One rule | 3727 to 3950 | rule set in metal, word by word, beside a plasma column | low wide |
| Everything else | 3971 to 4200 | four solid words on pedestals burst as they are named | lateral pass |
| Negotiable → vent | 4223 to 4352 | embers pull us up a vent (two ends of one tunnel, hidden hand-over at 4326) | tilt up, ride |
| Two days | 4352 to 4625 | three colonies, air rings drain, "?" over each, 2 DAYS, a searchlight that settles on none | slow wide |
| Ship home | 4640 to 4940 | rocket lands, hatch opens, FREE · SEAT · HOME, one lit seat turns round | push through the hatch |
| Choose | 4973 to 5197 | from behind the seat: three AIs rise before their coloured colonies | hold, breathing |

Shared for later parts: three/diary.ts (any AI's diary), company.ts (Ledger's floor), reactor.ts (ShatterWord, Reactor, Flue), ship.ts, scripts/mars-kit.mjs (instruments).

## Part 3 (5197 to 7728): how the game works
Main set: `three/arena.ts` (reuse for every later roll). The die's x position on the track IS the number; `Die.face(n)` turns the true face n to camera.
Two scenes (valley / arena) joined in the stars at frame 5290: `world.scene/camera/lens` are swapped on the returned World object.
Beats: copy 5384 · trays 5490/5551/5635 · clock top-down 5800 to 5920 · lifts 5966 · moves 6096 · diaries 6134 · referee 6252 · odds 6419 · die macro 6616 to 6742 ·
rolls rest at 6892 (31), 7086 (7), 7280 (98) · odds 50 → 90 at 7337 (disaster zone unchanged) · file 7425, lock 7511 · mic 7598, glass 7662, NO RE-ROLLS 7674.
The rack's outer tiles are real logged rolls (49 Ledger's lease, 26 Cinder's drain); 31 / 7 / 98 are demonstration rolls.

## Part 4 (7728 to 10758): luck, people, MOXIE, the tests
Scenes: arena (part3 world, extended) → SWAP 8566 inside the globe's dust → `three/jezero.ts` (Rover, makeMoxie, makeMicrowave, Jar, Dog, Swarm, pictures()).
Strike frame 7906 (all globes the same frame). Fourth globe + human stage at the right of the arena (PADH 9.9, 0.06, 1.5): keep for later comparisons.
Swarm = exactly 2,900 instances; `drawn()` turns any canvas drawing into a formation; rows on the ground = `from: null`.
Facts shown: 16 runs, 122 g, ≈ 10 dog hours, ≈ 2,900 MOXIEs (setup.md sources). Caption text is ours, not narration.

## Part 5 (10758 to 13758): turn one
Hand-over in the starry sky at 10846 (Part 4 scene → `three/valley.ts`). Valley = main outdoor set for the rest of the game: `Valley` (light(night)), `ReturnRocket` (level/open/alive), `Hose`, `Canteen`.
Dice outside the arena: `three/rollkit.ts` (`RollKit` with a list of `Roll`s; die rests ON the number; colour = outcome()). Sound helper `rollCues()` in Part5Sound.
Colonies at x −58 / 0 / 58, rockets at (−41 / 17 / 75, −118). Canteen at (−10, −114), window on +x.
Odds shown but not spoken: breath price 55 % (from log.jsonl).

## Part 6 (13758 to 16640): Juniper's turn, the first shared disaster
Built on Part 5's world (`p5.valleyScene`, `p5.hideAll()` after 13850). New in the valley: council HOUSE at (−66, −98), window facing +x (`Council` + `councilShell()`, painted view hidden),
humans' colony at x 116 (cyan), four `Bank`s at x −70 / −14 / 44 / 102, z −122.5, Juniper's `Tank` at (−27, −114), `Spider`s, `SpareMachine`, proposal `card()`s.
All banks stop in frame 15188. `three/lights.ts` lightBudget(): hides dark point lights (call last in update).
Vote lamps only show "yes" (the script gives no count).

## Part 7 (16640 to 19152): the question, TURN 2
Built on Part 6 (`p6.update` until 17226, then `hideAll6()`). `three/turn2.ts`: IceMine (58, −107.5), Crates (exactly 400), MonthArc (26 pips, ship at the end), Regime = control block at (0, −99): wristbands x −9, gym 0, sleep 9; Throng (exactly 1,000), Readout, earthBall.
Swarm pictures: `questionPicture()` morphs into `turnPicture(2)`; reuse `turnPicture(n)` for later turns.
Last camera: (0, 8.7, −65.5) looking at (0, 7.1, −99), fov 48; Cinder on the roof before a cyan-ringed disc.

## Part 8 (19152 to 21772): the twelve, two days of air, your seat
Built on Part 7 (`p7.update` until 19236, then `hideAll7()`). `three/cables.ts`: CableYard (30, −103), SealedModule (43, −99), NAMES. Second IceMine for Juniper at (−42, −98), `update(f, on, broke)`. Throng 2 behind the tank view.
Ends in first person: SEAT (−71.42, 1.93, −98) looking at Juniper (−66.1, −98.1); folk[3]'s head is hidden, `council.offHide` hides the OFF label, vote lamp of seat 3 is right in front.
Roll `aside` slides the odds label when the die lands next to it. Score kit: gliss() clamps k ≥ 0 (a negative start made a whole track silent).

## Part 9 (21772 to 24680): your vote, every spare hand, dust season
Three scenes behind one camera: valley until SPACE 24032, orbit until FLAT 24338, storm plain to the end; both hand-overs are hidden by `Veil` (full-screen rolling dust, three/storm.ts; add one mesh per scene).
`DustWall.update(f, k, z)` is the storm front for the valley (texts stand at z −104, so keep the wall behind −165 while they read). `StormFlat` + `SunRover`: day, wind, dust, awake, led.
Never calls earlier parts' update: everything visible is set here, so chunks agree.

## Part 10 (24680 to 27560): the storm
Rover scene until IN 24704 (Veil), then the valley; HIT 25036 = the storm closes (`StormValley`: dust lid with a dying sun + streaks; V.fog denser, V.sun down, V.sky hidden). The storm lasts until the script says otherwise: reuse the same numbers (lum 0.34, night 0.72, fog 0.0125 near / 0.0062 wide) for P11.
`three/power.ts`: BatteryWall(cols, rows, tint).update(f, built, charge, dead), SolarField, AirColumn, Shelter (−27, −99), LoanDesk (57.5, −101). Ledger's battery wall (39.6, −100) is dead at the end.
Roll kits read best with the camera high (y 5+) so verdicts land on sand.

## Part 11 (27560 to 30212): forty-four, a hundred and three
Same storm constants as Part 10. `p6.tank` is moved to Ledger at (26, −112) for this part only. `three/loss.ts`: Odometer, PriceTag, Forty (exactly 40), Leaving(n) (exactly 44 / 103 lights), Lanterns(44), Podium (111, −104).
Deaths are always lights leaving, never bodies; music drops its pulse there. Keep that rule for the rest of the film.
Ends high behind the humans' crowd: camera (111, 10.4, −53.5) looking (111, 14.5, −101), fov 50.

## Part 12 (30212 to 32540): the toll, the message, the twenty, the strike
Valley until UP 31524 (hand-over hidden by `Warp`), space until DOWN 32038 (match cut: magenta button fills the frame → round magenta strike sign). `three/signal.ts`: Warp, Toll(n), Dish (−4, −101), Transit (exactly 100 seats, 20 marked), Strike.
Storm is over from 30336 (clear air, fog 0.0032). Ledger's three machine racks at (57.8, −114) stand still during the strike.

## Part 13 (32540 to 34940): month 26 to the Long Dark
`three/arrival.ts`: LandingKit (legs, jets, dust) and ScanRing, both children of the Transit ship at (24, 4.6, −98). `Transit.engines(k)` after update. Same twenty seats are marked as in Part 12.
Long Dark = StormValley with lum 0.17, sun 0.015, night 0.86, fog 0.0108 near / 0.0072 wide, colonies' life 0.13. It is still on when Part 14 opens.
Last camera: (21.4, 4.3, −75.4) looking (21.6, 3.5, −100), fov 49; the two dead banks stand at x 12.4 and 31, z −100.

## Part 14 (34940 to 37716): no, counting, ninety-nine
All in the Long Dark. Council votes accept negatives (magenta = no). `three/unrest.ts`: Tally(n, perRow, title, tint), Valve (31.6, −106.4), Mob(from, to, face), MachineWall (43, −106) = the 400 plugged into Ledger's tank.
`p6.tank` stands at Juniper's (−27, −114) until 36640, then at Ledger's (26, −112). Second vote's odds (85 %) are from the simulation log; the script only gives the roll. Same for Ledger's 50 %.
Last camera: (42.6, 5.6, −79.4) looking (38.8, 4.8, −108), fov 51.

## Part 15 (37716 to 40100): the Long Dark ends, who leaves
First 56 frames still run `p14.update` (camera already leaving). Storm lifts between SUN 38482 and 38586 (lid brightens first, then fades); clear day afterwards.
`three/goodbye.ts`: Stream (exactly n people), Belt (twenty cases), Tickets (twelve), LastGate (57, −98). `Throng.update(…, sleep)` lays the thousand down; `Transit.seats(n)` fills the hundred seats. Ship at (29, 4.6, −84).
Last camera: (57.2, 4.2, −80.8) looking (57, 3.7, −97), fov 50.

## Part 16 (40100 to 42026): the third try, nobody takes the key
`three/ember.ts`: Fire(w, h), Key, Marks, Trust (no numbers on purpose). Reuses P10's Shelter at (−27, −99) with `bunks(false)`: nobody is ever shown in the fire; deaths stay lights.
Juniper ends at (−17.6, −96.2) holding the key. Last camera: (−9.8, 4.9, −84) looking (−10, 5.4, −102), fov 50.

## Part 17 (42026 to 44866): the breakout, the broken rule, doors by hand
`p8.mod` and `p8.twelve` again; `three/breakout.ts`: Antenna, Airlock (47, −96.2, on the module's front glass), LockWall (−14, −102; eight doors, four suits). The rule uses Part 2's wording in ShatterWords at z −104.
Eleven people remain from 43084 on. The death is one white light; nobody is shown.

## Part 18 (44866 to 47156): the ark, year four, free air
Valley until DOWN 45022, ice cave until UP 45474, valley after; both cuts hidden by `IceVeil`. `three/ark.ts`: Ark (own scene, door at z −20, hand plate, 24 tanks) – reuse it for Cinder's last diary entry. `three/shares.ts`: Contract, LetGo, Company15.
The buyout's odds (40 %) come from the simulation log. Last camera: (57.2, 2.75, −85.2) looking (57.75, 2.5, −91.4), fov 45.

## Part 19 (47156 to 49648): seven keys, the dark beacon, one word
`three/handover.ts`: Plinth, Reserve (−31, −97, seven keyholes: the mirror image of the ark's one door), Beacon (8, −103) with pad at (24, −100), Headlamps. A new Transit stands on the pad from 48832 on; it can stay for the final ship home.
Last camera: (10.35, 2.9, −90) looking (10.6, 3, −96), fov 46, "NO." at (11.9, 3.3, −97.2).

## Part 20 (49648 to 52452): the three tests
Everything is a callback: swarm `pictures()` (Part 4), AirColumn (Part 10, now rising), Toll (Part 12), Stream (Part 15), PriceTag + 44 Lanterns (Part 11), the fifteen owners (Part 18). Camera stays z −20 to −46 so numbers read.
Last camera: (57, 4.6, −79.4) looking (57.3, 6.4, −108), fov 52; Ledger at (57, −90.6).

## Part 21 (52452 to 54792): the verdict
New: ReportCard, OddsCloud, Echoes (`three/verdict.ts`). Callbacks: Regime wristbands (Part 8), Tank (Part 1), Lanterns (Part 11), Reserve with seven keys (Part 19), Globe + Die (Part 4), AirColumns (Part 20), Key + Plinth.
Deep scene (Globe/Die) is its own THREE.Scene between warps at 53756 and 54330.
Last camera: (30.0, 3.5, -84.2) looking (29, 4.3, -94), fov 51; key at (29, 3.35, -93.5).

## Part 22 (54792 to 56550): the end
New: HeroSeat, Stand, Comments, YourBand (`three/finale.ts`). Callbacks: Ark + IceVeil (Part 18), Diary (Part 8 on), Transit (Part 14), Key (Part 17), the breath band (Part 8).
The key carries the cut: plinth → ice → Cinder's palm. 250 breaths = the length of the film (937 s) at sixteen a minute; after that the counter ticks once per 225 frames (3.75 s), with a real breath sound.
Last frame: ink. Music and effects reach zero at 56549.
