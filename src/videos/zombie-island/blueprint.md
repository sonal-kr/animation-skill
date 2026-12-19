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
