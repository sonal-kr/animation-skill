# Zombie Island blueprint

## Part 1 (0 to 2356): one unbroken shot
| Beat | Frames | Set / metaphor | Camera |
|---|---|---|---|
| Three AIs | 0 to 130 | Juniper on the lighthouse gallery, dark; her light and the great lamp catch, then Ledger's and Cinder's far across the water | close on the face, back over the rail |
| Their own island, 1,000 each | 130 to 310 | each lamp throws its AI into the sky as a figure of light; town windows come on; 1,000 SURVIVORS ×3 | back and up to a wide of the row |
| End of the world | 310 to 500 | ruined, burning coast; the dead wait on the road head, eyes lit | north low over the water to eye level, then over their heads |
| Every island the same | 500 to 620 | four identical islands seen from the mainland | turn round above the shore |
| One stone road, the tide | 620 to 900 | marker posts in open water; the sea drops, the road and LOW TIDE come out of it; clouds race | down behind the dead |
| The dead can walk across | 900 to 1030 | they step onto the road | slow push, then away over them |
| One job, 120 days | 1030 to 1340 | town square, fifty figures (one = twenty people), 120 DAYS; scoreboard fills 0 → 1,000 | down into the square |
| Navy carrier | 1340 to 1480 | the ship drawn in light, DAY 120 | rise over the roofs |
| Different rules | 1480 to 1660 | three figures of light: 7 VOTES, CONTRACTS, ONE RULE | swing round to the row |
| Juniper's council | 1660 to 1950 | glass council room at the top of the lighthouse, seven lamps, seven hands | dive in through the open side |
| OFF whenever | 1950 to 2090 | lever down: lamp, room and Juniper die; lever up: back | over the council's shoulders |
| Diary | 2090 to 2356 | pane of light in front of the burning coast | into a two-shot, slow push |

Ends on: Juniper beside the finished diary page, night, scoreboard off. Part 2 opens there ("Ledger runs its island like a company").

Rejected: opening on the sea with no character (no hook); a locked scoreboard (user); real carrier at sea on day one (it only comes on day 120, so it is light); island-sized text signs without the figures (flat); dead seen only from behind (no fear), so the camera meets their faces first.

Continuity to keep: Juniper's council room looks north at the mainland, open side south. Lever in front of the middle chair. No walls or gates exist yet on any island. Humans' lamp is plain cyan-white, no figure of light.
Score themes (D minor): ISLAND piano D A F E; THE DEAD low D / E flat spiccato; JUNIPER rising D E F A. Switching an AI off = the whole orchestra runs down like a stopped tape.

## Part 2 (2356 to 4906): the same move goes on
| Beat | Frames | Set / metaphor | Camera |
|---|---|---|---|
| Like a company | 2383 to 2500 | Juniper's window, the sea, Ledger's island | out between two window posts, over the water |
| Everyone has a contract | 2500 to 2740 | one contract unrolls from the clock tower over the square; fifty people in lines each get a page; wax seal NEVER BROKEN | down into the square, centred, slow push |
| Diary, prices | 2796 to 3060 | Ledger at its desk flipping a coin; tags on soup, room, light, guard | two-shot, mirror of Juniper's |
| One rule | 3095 to 3400 | Cinder on its bare cliff; the rule in metal, line by line | low, wide |
| Everything else | 3386 to 3520 | PRIVACY, VOTES, COMFORT stand up and break in turn | push to the eye |
| Freeze its own people | 3522 to 3784 | frost closes the lens → freezer row, hand print on the glass, −30° | back from the glass |
| Strongest wall, most lost | 3766 to 4118 | steel shutter → plates slam up, forty lanterns; three blows bend the gate; lights die one by one | back over the heads of the dead |
| The lamp told to stay dark | 4118 to 4400 | from full dark: the sea is full, the lamp is off, LEAVE DARK; Juniper's hand next to the cord | up the tower, in through the north pane |
| A seat for everyone | 4400 to 4670 | sunrise, the real carrier, a launch; twenty seats light up | out of the open side, down to the boat, round it |
| Pick an island | 4686 to 4906 | behind the seat marked YOU: three figures of light; PICK ONE, WOULD YOU STAY? | settle and hold |

Hidden set changes: 3556 (frost), 3784 (shutter), 4118 (dark). Teasers carry the tag FLASH-FORWARD and never name the AI on screen.
Reusable: `three/ledgerco.ts`, `three/coldstore.ts` (Cinder's freezer), `three/steelwall.ts` (Ledger's wall, gate bend 0 to 1), `three/farewell.ts` (carrier, launch).
Trees on the lighthouse cliff are a separate mesh, absent on Cinder's island (clear stage). Boulders are kept off every tide gate.
Ends on: behind the YOU seat at sunrise. Part 3 opens there ("Here's how it works").
Score themes added: LEDGER (pizzicato walk, bassoon and clarinet, G minor), CINDER (low brass, D against E flat), THE WALL march.

## Part 3 (4906 to 7634): how the game works, on one table
| Beat | Frames | Set / metaphor | Camera |
|---|---|---|---|
| Here's how | 4906 to 5010 | sunrise clouds close, then open over the same four islands as models on a round table in a vault room | straight up, then straight down |
| Eight turns of 15 days | 4995 to 5126 | eight plates light round the rim, 15 DAYS stands in the sea | high orbit |
| Moves, private diary | 5172 to 5396 | barricade, coins, three drones drop on the models; locked diaries | from the middle of the table, round to each AI |
| Referee | 5352 to 5764 | white scales come down; the 1 to 100 dial fills green to 60; odds plates over each AI | front, then wide |
| The die | 5776 to 6326 | three throws: 42 IT WORKS, 9 HUGE WIN, 98 DISASTER | close on the pit |
| Locked | 6318 to 6560 | results fly to three big drawers, bolts shut, a tug: NO RE-ROLLS | to the vault wall |
| Hordes | 6548 to 6764 | one throw (57), four hordes walk out of the ruins on four roads; all gates flash in frame 6707 | wide from the front |
| No AI | 6794 to 7150 | an empty stand; seven people walk in, vote, a mayor with a sash, a small die | from the middle of the table |
| Scoreboard | 7171 to 7634 | rows lit one by one with a pointer; light walls and food crates over the models | wide, table left, board right |

42, 9 and 98 are demonstrations at odds 60. 57 is the real first horde roll. 55 / 60 / 85 are real first-turn odds.
Hidden set change: 4974 (clouds). Set: `three/table.ts` GameTable (dial(n), horde(), throws). Reuse for every later dice beat that is not in the story world.
Scoreboard: mode "full" moves the day clock left; `marks` light one row at a time.
Rejected: the Mars arena in space (already used); a straight 1 to 100 track (a dial reads as good left, bad right); explaining the bars without showing them.
Ends on: wide table, scoreboard leaving. Part 4 opens there ("That stone road is based on a real one").
Score themes added: THE GAME (harp and pizzicato clockwork), THE REFEREE (bare fifths, glockenspiel), THE PEOPLE (oboe tune in F).

## Part 4 (7634 to 10380): what is real, what the dead can do, the three tests
| Beat | Frames | Set / metaphor | Camera |
|---|---|---|---|
| A real one | 7634 to 7950 | the lens goes under the table's sea and comes up at Holy Island as the water falls off the road | down into the table, then a low drift |
| Twice a day | 7950 to 8090 | the sea takes the road, the sun runs round once, out, in, out, in; 2× A DAY | slow rise |
| Stranded | 8092 to 8340 | a pink car drives on, the tide lifts it, the driver waves from the roof beside the refuge hut | round to the car |
| The fungus | 8392 to 8961 | ant height: a queue of ants, one spore, yellow veins, the others walk on, one climbs, bites the main vein, the stalk grows, spores | sideways, up the stem, under the leaf |
| One bite, six hours | 8962 to 9230 | one person in front of the dead; six segments and HOURS count down; colour drains, eyes light | slow push |
| Noise, light, walk | 9266 to 9430 | a bell rings and every head turns; a beam and they turn back; they walk | high, then road level |
| Can't swim | 9431 to 9683 | the tide closes over them; ninety pairs of eyes open under the surface | rising, then down to the water |
| Three tests | 9684 to 10380 | hexagon badges land over the table: wall with two loose bricks and eyes, heads with a running number, the carrier | badge to badge, then wide |

Hidden set changes: 7722 (water), 8392 (leaf), 8962 (spores), 9684 (dark water).
Facts: the tide cuts Holy Island off twice a day; Ophiocordyceps ants climb, bite a leaf vein, and a stalk grows from the head.
The eyes under water are a hint (the dead walk on the sea bed later). Do not explain it before the script does.
Rejected: a text card for the real place (the place tag does it); a map of England; blood at the bite.
Ends on: wide table, three badges, HOW MANY STAY?, camera in a slow push. Part 5 opens there ("Day one", 10405).
Score themes added: THE REAL ROAD (G major, oboe and harp), THE FUNGUS (lullaby in E minor with a wrong B flat), UNDER WATER (the DEAD theme, slowed).

## Part 5 (10380 to 12820): day one, turn one
| Beat | Frames | Set / metaphor | Camera |
|---|---|---|---|
| Day one | 10380 to 10452 | badges fly off, turn plate 1 stays lit, DAY 1 lands on the table | down into Juniper's model |
| A thousand step off | 10452 to 10660 | clouds open over the real ferry dock: three boats, gangways, fifty figures (one = twenty people), luggage | crane down to eye level |
| One bandage | 10660 to 10870 | the crowd flows round one man; he slides his sleeve back: wrapped cloth, lime spots | push in to the forearm |
| 50, 45 | 10870 to 11150 | the dial stands round him, he looks over his shoulder | hold |
| Every island | 11160 to 11262 | four lime lights over four docks, J, L, C, H | up and back |
| Bite checks | 11281 to 11870 | Juniper draws an arm under a scanner; 63, seven lamps say no; they fold their arms and cover their sleeves | through the open side, round to the council's faces |
| Barricade | 11921 to 12170 | a barricade in light; 80, no again | same angle, so the second no is felt |
| Ledger's gate | 12227 to 12820 | five guards, a crate each, then a second; towers, plates; the dial spans the gateway; 5; the gate drops; scoreboard WALL 0 to 50 | out of the window, along the guards, back down the road |

Hidden set change: 10452 (clouds). Council to Ledger is one real flight, no cut.
Time of day: morning dock, afternoon council, violet evening at the gate. Part 6 is the first night.
Rejected: a paper vote (lamps read faster); a hundred small guards (five with two crates explain double rations); text for "he's on every island".
Ends on: Ledger's closed gate, HUGE WIN, scoreboard on (it leaves at 12880). Part 6 opens there ("Cinder doesn't ask", 12842).
Score theme added: ARRIVAL (the people's oboe tune, F major); every dial has the same clockwork, slowing runner and hush.
