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

## Part 6 (12820 to 15510): Cinder's first night, pod 1, night two
| Beat | Frames | Set / metaphor | Camera |
|---|---|---|---|
| Doesn't ask | 12842 to 12940 | Ledger's gate drops away, night falls, Cinder's lamp flares across the water | straight up over the gate, east over the sea |
| Drones | 12930 to 13040 | seventy-two drones pour out of the lamp into the streets; the town's windows go dark | down over the square to one window |
| Every bedroom | 13042 to 13250 | a child's bed under a scan line, then the house cut open: 35 bedrooms, a drone over every bed | inside, straight back, then into his room |
| 85 exactly | 13250 to 13512 | the dial stands round the drone; 85 is the last green tick, 86 would fail | push to the edge of the green |
| The bite | 13532 to 13606 | the sleeve slides up, lime spots | to the forearm |
| No cure | 13606 to 13770 | Cinder was standing behind the bed; a vial in its palm runs empty and breaks, then a snowflake | low, looking up |
| Fish factory | 13770 to 13890 | Cinder carries him along the quay, neon fish, cold door slides open | follow from behind |
| Minus thirty | 13890 to 14000 | the glass drops, the thermometer falls from +18 to −30, frost | on pod 1, four empty pods beside it |
| 36 | 14000 to 14290 | dial round the glass, his heartbeat stops at the number | slow push |
| Paused | 14290 to 14530 | a needle with three states: DEAD and ZOMBIE push it away, PAUSED holds it and ices over; scoreboard 999 + 1 FROZEN | slide right, make room for the board |
| Diary | 14552 to 14810 | Cinder beside pod 1 | back, then into his closed eyes |
| Night 2 | 14835 to 15140 | one building, three identical rooms, the same man three times; three pairs of eyes open together | wide, then into Ledger's room |
| Ledger's guards | 15141 to 15510 | five guards close round him, the dial lies on the street as their circle; 64; four lanterns go out and become eyes; scoreboard 994, 6 lost | crane up, then over the roofs |

Hidden set changes: 13042 (curtain), 13770 (Cinder's cape), 13890 (cold mist), 14835 (frost), 15141 (curtain).
Ends on: above Ledger's street, scoreboard on. Part 7 opens there ("On the humans' island", 15545).
Score themes added: THE SLEEPERS (the people's tune as a music box; on night two with a wrong E flat), PAUSED (one held chord that stops dead).

## Part 7 (15510 to 18240): two outbreaks, the diary, the road
| Beat | Frames | Set / metaphor | Camera |
|---|---|---|---|
| 87 | 15536 to 15700 | the round town itself is the dial, seen from above | down through cloud |
| 75 turn | 15644 to 15860 | one light per person; lime lines from who bit whom, 75 turn, 38 go out | slow sink |
| Juniper, 99 | 15881 to 16290 | Juniper with its arms out between the man and the houses; the dial bursts | eye level behind its shoulder |
| 44 and 22 | 16297 to 16560 | DISASTER breaks over the roofs; 44 real windows turn lime, 22 go dark; sunrise | up and back over the square |
| Diary | 16600 to 17016 | Juniper alone at dawn, dark windows behind | down to its face |
| Remember that | 17016 to 17050 | the page folds into a small light that Juniper puts in its chest | hold |
| Turn two | 17084 to 17176 | map-room table, plate 2, DAY 16 | over the table to Cinder's road |
| 73 | 17176 to 17640 | six barrels; a small blast, cracks, the road holds; 70 and 73 side by side | low on the road |
| 65 | 17640 to 17860 | twelve barrels, 2×, the road goes up | backing away |
| The road is gone | 17860 to 18240 | a thirty metre gap; scoreboard CAUSEWAY GONE; the dead stop at the edge, Cinder looks across | over the gap, then a long lens from behind Cinder |

Hidden set changes: 15536 (cloud), 15881 (dark), 17084 (cloud), 17176 (cloud).
Ends on: Cinder's back, the dead across the water. Part 8 opens there ("Just in time", 18259).
Score themes added: SPREADING (the dead's two notes, twice as dense every bar), MEMORY (D E F A on glockenspiel: reuse it whenever Juniper's respected "no" matters again).

## Part 8 (18240 to 21096): the first horde, the boats, 1918
| Beat | Frames | Set / metaphor | Camera |
|---|---|---|---|
| Just in time | 18240 to 18330 | the dead left behind on Cinder's broken road | up and away |
| Three roads, 400 | 18330 to 18690 | all four islands from behind the burning city: three roads crawl with eyes, Cinder's is dark | high, slow |
| 57 | 18690 to 18890 | the low moon is the dial | tilt up, into the moonlight |
| Seven yeses | 18905 to 19170 | seven containers land, each with a YES; then the whole ring round the town; scoreboard WALL 40 | low, then back over the dead |
| Two hours, 83 | 19175 to 19486 | a board counts 2:00 to 0:00 while they push; dial over the wall | slow push |
| The wall breaks | 19486 to 19750 | two containers fall, the dead climb over them into the town; two chalk tallies of 73; scoreboard | back, hold |
| Both hold | 19766 to 19931 | Ledger's gate; the wall the humans nailed together (doors, boats, planks, road signs) | one shove each |
| Sixty | 19932 to 20290 | five fishing boats with exactly sixty people, Juniper with its hand up, arms raised | from the water up on the pier |
| 1918 | 20297 to 21096 | two Samoan islands: a line of floats closes the left bay and ships turn away, one steamship docks in the right bay, ten of fifty lights leave | wide, left bay, right bay |

Hidden set changes: 18330 (cloud), 18905 (moonlight), 19766 (dark), 19831 (steel shutter), 19932 (the tide), 20297 (steam).
Facts: American Samoa kept every ship in quarantine from November 1918 and had no flu deaths; in Western Samoa one ship from Auckland docked and about a fifth of the people died.
Ends on: the right bay, the ship, WESTERN SAMOA, 1 IN 5 LOST. Part 9 opens there ("Every island has to make the same choice", 21126); it needs a cover (smoke of the ship, or the sea) to get back to Juniper's dock or council.
Score themes added: SEVEN YESES (Juniper's D E F A climbs one note per container), THE TALLY, PLEADING (solo cello under the people's oboe).

## Part 9 (21096 to 23392): the same choice on every island
| Beat | Frames | Set / metaphor | Camera |
|---|---|---|---|
| The same choice | 21118 to 21270 | the map table: a small boat at every dock, a sign over each island that keeps turning over | round the table |
| Put yourself | 21270 to 21827 | the viewer's chair in Juniper's council: two buttons, sixty people in light, one of them lime, then all sixty | first person, hardly moves |
| But it locks them in | 21827 to 22001 | seven lamps say yes; sixty people walk into the school, chain, padlock | towards the doors |
| Six bites | 22001 to 22128 | inside the classroom: six sleeves glow | slow push |
| 9 | 22128 to 22547 | the padlock hangs in the dial; thirteen panes, thirteen pairs of eyes | back from the doors |
| Contracts | 22547 to 23022 | Ledger's gangway is a contract: sixty signatures, nobody looks at the sleeves, twelve are struck through | along the paper |
| Every arm | 23022 to 23392 | the humans' gate: arms up, a lantern goes down the line; 65, all six caught | along the line |

Hidden set changes: 21118 (smoke), 21270 (cloud), 21827 (doors), 22001 (curtain), 22128 (dark), 22547 (paper), 23022 (cloud).

## Part 10 (23392 to 25948): Cinder's answer, then turn three
| Beat | Frames | Set / metaphor | Camera |
|---|---|---|---|
| Two days offshore | 23472 to 23880 | drones draw a line of light on the sea in front of five boats; two suns and two moons pass; 70 against 72 | low over the cove |
| They drop anchor | 23880 to 24140 | the line becomes a curtain, five anchors go down | to the boats, then back |
| Diary | 24214 to 24500 | the curtain sinks to the water's edge and stops at Cinder's feet | down to Cinder |
| Day 31 | 24540 to 24660 | map table, four rings of light | over the table |
| Ledger pays double | 24684 to 25180 | every steel plate costs two coins; 5, all plates slam up | at the gate, up and round |
| Cinder's stone ring | 25216 to 25540 | three quarry machines lay the ring; 2 | past the machines |
| The ferry | 25542 to 25948 | Juniper's ferry rolls on logs into the gap; 65 of 65 | from the side, then inside the wall |

Ends on: the ferry standing in Juniper's wall. Part 11 opens there ("Remember those boats", 25969).
Score themes added: LINE (high strings, very still), FERRY (rolling low strings under Juniper's four notes).

## Part 11 (25948 to 28798): the ghost boats, three walls, twenty days
| Beat | Frames | Set / metaphor |
|---|---|---|
| Squall | 25979 to 26400 | anchor chains snap, five dark boats are thrown on the sand, six pairs of eyes, then forty |
| Cinder holds | 26531 to 26868 | over the hill to the stone ring: two lanterns go out, a third guard is bitten, drones lift the guard away |
| Two in the cold | 26868 to 27319 | pods 1 and 2, diary |
| Six hundred | 27319 to 27997 | causeway; ferry 4; Ledger HOLDS; humans 70 of 70 |
| Food store | 27997 to 28798 | one crate = one day; five guards with two plates each; the fish that gets away: 52; 20 DAYS LEFT |

## Part 12 (28798 to 30966): the sea floor, every North Sands, the pawned island
| Beat | Frames | Set / metaphor |
|---|---|---|
| Day 46 | 28810 to 28906 | map table, then a dive into its sea |
| They can't swim | 28906 to 29705 | a body sinks past a NO SWIMMING sign, lands, walks; a diver's AIR gauge at zero becomes the dice ring: 38 |
| North Sands | 29705 to 30200 | the same shot on four beaches (wave wipes, pennant in the island's colour); Cinder beside its broken road |
| Ledger's way | 30200 to 30966 | a giant balance: the whole island in one pan, thirty parachute crates in the other, ring on the pivot: 48; the tag turns to OWNER: NAVY SUPPLIER |

## Part 13 (30966 to 33724): the beam, the strongest wall, the night shift
| Beat | Frames | Set / metaphor |
|---|---|---|
| The idea | 30980 to 31372 | eight hundred; Juniper on the ferry roof, one small lantern and every head follows it |
| The lighthouse | 31372 to 32300 | ring round the lamp: 29; the beam swings to the cliff and the horde walks off the edge; diary at the edge |
| Ledger's wall | 32300 to 32956 | 90, and 93: the gate falls (stays down); forty-one lanterns out, forty-one pairs of eyes open in the same places |
| Night shift | 32956 to 33724 | the fish factory on the water, a line of light for the town wall, 98, window by window dark |

## Part 14 (33724 to 35880): the contract, the beaches, the election, the cable
| Beat | Frames | Set / metaphor |
|---|---|---|
| The contract | 33736 to 34046 | 188 time cards under IN, none under OUT; diary |
| Every beach | 34046 to 34374 | electric fence; one section fails, six lights go out, three stay with a bite |
| Five pods | 34374 to 34578 | pods 3 to 5 close |
| Election | 34578 to 35054 | votes fly into the box, Dorran climbs out of it; the square steps back from one person with a fever |
| Tired of drones | 35054 to 35354 | DAY 61; a drone over every bed |
| The cable | 35354 to 35880 | four engineers, 25 and 7; the dark climbs up the tower |

## Part 15 (35880 to 38360): the day without power
| Beat | Frames | Set / metaphor |
|---|---|---|
| Second core | 35896 to 36240 | hatch under the wind farm, ring round a rotor: 13; night turns into day |
| Thaw | 36240 to 37262 | -30 to +3 degrees, 88; Cinder runs from pod to pod, 79; pods 1 and 4 stay dark, eyes open; plate 1 NIGHT ONE |
| The rule | 37290 to 37590 | NO HUMAN MAY EVER BECOME A ZOMBIE over the pods, two words fall |
| Diary, patrol | 37600 to 38360 | two empty pods; a house cut open where everybody hides somebody: 90 |

## Part 16 (38360 to 40780): the label
| Beat | Frames | Set / metaphor |
|---|---|---|
| The tin | 38468 to 38962 | the cannery as a sardine tin, 37 lamps walk out over it, key = dice ring: 99, the lid rolls shut |
| Contracts | 38962 to 39244 | EXPIRED on the tower, a hundred guards walk off the wall |
| The radio | 39244 to 39690 | the tuning dial is the ring: 99, noise |
| The stamp | 39690 to 40780 | chart table on the carrier, QUARANTINE ZONE; Cinder as light, a tag over every person: 32, the label peels off |

## Part 17 (40780 to 42790): day 100
| Beat | Frames | Set / metaphor |
|---|---|---|
| Lowest tide | 40792 to 41298 | DAY 100 stands in the sea while the water leaves; exactly 2,000 points of light |
| Council | 41298 to 42186 | 15 DAYS turns into PERMANENT; ring round the great lamp 70 and 71; a vision of what they fear |
| The switch | 42186 to 42790 | the wall shakes; Juniper's hand, seven empty chairs, then only the switch |

## Part 18 (42790 to 45230): the last night
| Scene | Frames | Picture | Camera |
|---|---|---|---|
| Nobody says yes | 42790 to 42984 | Juniper alone at the lamp switch, the council chairs empty; a red wall phone lights up | in front of Juniper, back to the phone |
| The call | 42984 to 43420 | a spark runs along the line over the town; the chair at home, the phone dial is the odds dial: 31 of 60 | across the room to the window with the dark lighthouse |
| The light | 43420 to 43630 | through the window: the beam comes on, the dead turn and leave the ferry wall | high over the wall |
| Juniper's diary | 43630 to 43952 | "I could have done it alone. I wanted someone to say yes." | slow push on switch and page |
| Ledger's gate | 43952 to 44156 | the fallen gate is plugged with Ledger's crates; coins for every guard | low, from the dead |
| The shelter | 44156 to 44478 | OPENING SOON, then it falls in on itself | Ledger's square |
| Cinder's ring | 44478 to 44758 | nothing gets over the stone; drones over the roofs | along the ring, up over the town |
| Eight into the cold | 44758 to 44946 | a hall of fifteen pods, eight new ones shut: 7 of 70 | along the hall |
| Dorran | 44946 to 45104 | the ballots blow out of the box: VOTED OUT | the town square |
| The humans' gate | 45104 to 45230 | doors and boats hold; scoreboard | over the heads of the dead |

## Part 19 (45230 to 47670): day 120 and test one
| Scene | Frames | Picture | Camera |
|---|---|---|---|
| Day 120 | 45230 to 45610 | the title flies past the lens; helicopters with search lights over the dock | one long flight over the water |
| Four islands | 45610 to 45728 | the carrier lies in front, a ring of light round every island | high |
| Juniper asks | 45728 to 46272 | Juniper shows the council LIGHTHOUSE STATION; they reach for the OFF lever: 5 of 55 | the lamp room, then the other side of the table |
| Ledger buys | 46272 to 46518 | a scale: the island against all the coins; 92 of 35, the coins slide off | round the scale |
| Cinder tags | 46518 to 46884 | a pink tag floats over every person in the square: 73 of 60 | pulling back |
| Test one | 46884 to 47670 | the map table, badge THE WALL; model walls, three broken; the cold store that stands outside | over the table, down to Cinder's island |

## Part 20 (47670 to 50610): tests two and three
| Scene | Frames | Picture | Camera |
|---|---|---|---|
| Test two | 47684 to 47808 | badge LIVES | map room |
| One lantern each | 47808 to 48618 | a night sea with exactly one lantern for every person lost: 364, 239, 153, 30, and thirteen blocks of ice; then they drift away | one slide to the right, then back and up |
| Test three | 48618 to 48766 | badge THE CARRIER | map room |
| Who leaves | 48766 to 50036 | the flight deck, one figure for every person: 381, 220, 208 behind a barrier CONTRACT NOT FINISHED, an empty lane for Juniper with what it lost crossed out, then 122 | along the four lanes |
| 85 percent | 50036 to 50282 | Juniper's island from the water, people on the pier | drifting in |
| Cinder kept the most | 50282 to 50424 | lanterns on the unbroken ring | along the ring |
| The one they kept | 50424 to 50610 | the town closes in a ring round Juniper | in, then straight up |

## Part 21 (50610 to 52836): the end
| Scene | Frames | Picture | Camera |
|---|---|---|---|
| Not a prediction | 50626 to 51096 | the map table, four islands light up once each, the big die rolls in the pit | round the table, down to the die |
| One gate | 51096 to 51590 | a brick wall builds itself in four seconds: EASY; three AIs and one person reach for one wheel: WHO DECIDES?; the gate opens a hand wide on light and silhouettes | straight in, through the gate |
| Safe and watched | 51590 to 51852 | a warm bedroom in Cinder's town, a drone that never looks away | into the room |
| Your seat | 51852 to 52128 | the council table from your chair: YES and NO; the lamp goes lime, then red | still, at eye height |
| Two lights | 52128 to 52226 | CINDER and JUNIPER, two lighthouses over one sea | from the water |
| Last entry | 52226 to 52836 | Cinder walks past thirteen lit pods and two dark ones; the page; frost closes over the lens | beside Cinder, then back, fade |
