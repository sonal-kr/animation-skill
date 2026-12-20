/** Voice cues (global frames at 60 fps, from public/zombie-island/timeline.json). */
export const P1 = { start: 0, total: 2356 };
export const W1 = {
  three: 25, ais: 55, own: 133, island: 150, thousand: 216, survivors: 236, each: 266, end: 329, world: 358, otherSide: 397, water: 446,
  every: 500, same: 564, stone: 628, road: 650, mainland: 721, twice: 773, sea: 833, pulls: 846, back: 869, dead: 925, walk: 953, across: 968,
  each2: 1036, oneJob: 1093, job: 1116, keep: 1168, people: 1187, alive: 1204, n120: 1246, days: 1294, navy: 1368, carrier: 1381, away: 1457,
  but: 1507, plays: 1553, different: 1592, rules: 1615, rulesEnd: 1646,
  juniper: 1678, vote: 1730, seven: 1756, elected: 1780, islanders: 1811, before: 1846, big: 1910, they: 1956, switchIt: 1974, off: 1998, whenever: 2011, like: 2041, likeEnd: 2065,
  its: 2094, diary: 2123, entry: 2146, w: [2204, 2209, 2216, 2233, 2248, 2274, 2299, 2310], end2: 2326,
} as const;
/** Part 2: Ledger, Cinder, three things that will happen, pick an island (ends in the pause before "Here's how it works") */
export const P2 = { start: 2356, total: 2550 };
export const W2 = {
  ledger: 2383, runs: 2399, like: 2444, company: 2473, every: 2519, survivor: 2534, contract: 2593, never: 2669, breaks: 2698, contract2: 2734, writes: 2796,
  w: [2862, 2881, 2898, 2915, 2969, 2994, 3026], prices: 3026, pricesEnd: 3053,
  and: 3095, cinder: 3112, oneRule: 3150, rule: 3173, no: 3217, human: 3233, may: 3301, ever: 3325, become: 3340, zombie: 3362, everything: 3420, else_: 3436, negotiable: 3480, negEnd: 3515,
  one1: 3557, freeze: 3632, own: 3656, people1: 3674, keep: 3712, promise: 3734, one2: 3793, build: 3820, strongest: 3848, wall: 3875, any: 3913, still: 3980, lose: 4004, more: 4022, people2: 4042, anyone: 4073,
  one3: 4129, decide: 4193, light: 4248, lamp: 4274, told: 4318, leave: 4355, dark: 4364,
  at: 4426, end: 4458, carrier: 4510, everyone: 4550, seat: 4603, off: 4610, so: 4686, pick: 4693, island: 4716, because: 4772, decide2: 4819, stay: 4872, stayEnd: 4888,
} as const;
/** Part 3: how the game works (ends in the pause before "That stone road is based on a real one") */
export const P3 = { start: 4906, total: 2728 };
export const W3 = {
  heres: 4924, works: 4954, eight: 4999, turns: 5009, fifteen: 5056, days: 5077, each: 5131, every: 5183, ai: 5198, moves: 5254, writes: 5291, private_: 5318, diary: 5336,
  separate: 5401, referee: 5470, writes2: 5516, odds: 5557, everyMove: 5586, first: 5632, then: 5671, die: 5782, rolled: 5814, roll: 5861, orLower: 5897, itWorks: 5946, worksEnd: 5975,
  fifth: 6015, huge: 6114, win: 6130, n96: 6175, higher: 6218, disaster: 6275, everyRoll: 6340, locked: 6392, nobody: 6446, again: 6481,
  hordes: 6534, once: 6586, hit: 6625, island: 6660, same: 6707, moment: 6721, fourth: 6794, noAi: 6862, atAll: 6917, people: 6966, elected: 7018, mayor: 7038, sameDice: 7092, dice: 7112,
  watch: 7177, bars: 7199, right: 7240, alive: 7354, lost: 7414, wall: 7499, food: 7585, left: 7597,
} as const;
/** Part 4: the real road, the real fungus, our zombies' rules, the three tests (ends in the pause before "Day one") */
export const P4 = { start: 7634, total: 2746 };
export const W4 = {
  that: 7649, road: 7681, real: 7757, holy: 7855, england: 7912, disappears: 7948, under: 7978, sea: 8017, twice: 8026, day: 8066, every: 8105, drivers: 8149, stranded: 8218,
  and: 8288, madeUp: 8376, forests: 8460, fungus: 8528, takes: 8551, carpenter: 8592, ants: 8622, walks: 8658, up: 8684, plant: 8706, bite: 8760, down: 8778, leaf: 8816, grows: 8855, out: 8884, heads: 8918,
  our: 8977, simpler: 9025, oneBite: 9077, six: 9128, hours: 9142, later: 9158, youre: 9197, them: 9230, follow: 9274, noise: 9290, light: 9336, theyWalk: 9385, cant: 9438, swim: 9456, least: 9511, thinks: 9577, dayOne: 9622,
  three: 9692, tests: 9704, n120: 9764, did: 9850, inside: 9916, town: 9950, howMany: 10004, alive: 10060, carrier: 10147, seat: 10235, how2: 10275, stay: 10325,
} as const;
/** Part 5: day one, turn one (hidden bite, Juniper's two votes, Ledger's gate; ends in the pause before "Cinder doesn't ask") */
export const P5 = { start: 10380, total: 2440 };
export const W5 = {
  day: 10405, one: 10415, thousand: 10485, step: 10555, boats: 10601, somewhere: 10660, crowd: 10697, man: 10735, bandage: 10771, sleeve: 10817, odds1: 10878, pc50: 10952, roll1: 11042, n45: 11089, every: 11188, island: 11208,
  juniper: 11281, asks: 11300, bite: 11375, checks: 11386, odds2: 11444, pc55: 11473, roll2: 11556, n63: 11590, theySay: 11628, no: 11682, nobody: 11734, rollUp: 11782, sleeves: 11812, machine: 11860,
  asks2: 11924, barricade: 11969, gate: 12017, roll3: 12067, n80: 12098, noAgain: 12154, again: 12164,
  ledger: 12227, hires: 12240, hundred: 12276, guards: 12292, pays: 12330, double: 12352, rations: 12376, build: 12443, steel: 12468, gate2: 12484, causeway: 12522, pc60: 12605, roll4: 12667, n5: 12707, aHuge: 12748, win: 12785,
} as const;
/** Part 6: Cinder's first night (drones, the bite found, the first frozen person), night two begins on Ledger's island (ends in the pause before "On the humans' island") */
export const P6 = { start: 12820, total: 2690 };
export const W6 = {
  cinder: 12842, ask: 12881, first: 12943, night: 12956, drones: 12997, float: 13031, through: 13040, every: 13055, bedroom: 13081, scan: 13122, every2: 13150, body: 13198, pc85: 13294, roll1: 13346, n85: 13379, exactly: 13456, it: 13532, bite: 13562,
  noOne: 13609, turn: 13644, noCure: 13697, cure: 13711, cinder2: 13774, carries: 13794, man: 13831, fish: 13859, factory: 13871, freezes: 13922, minus: 13966, thirty: 13981, pc50: 14039, cold: 14092, stops: 14108, turn2: 14147, roll2: 14202, n36: 14232,
  dead: 14327, zombie: 14404, hes: 14455, paused: 14478, writes: 14552, w: [14597, 14599, 14611, 14628, 14644, 14687, 14712, 14718, 14735, 14752, 14762], wEnd: 14800,
  nightTwo: 14835, two: 14858, other: 14923, three: 14934, islands: 14951, man2: 14996, wakes: 15050, up: 15065, hungry: 15082, ledgers: 15144, guards: 15169, corner: 15181, minutes: 15235, roll3: 15295, n64: 15323, four: 15400, people: 15412, turn3: 15428, before: 15450, over: 15485,
} as const;
/** Part 7: the outbreak on the humans' island and on Juniper's, its diary, turn two, Cinder blows up the road (ends in the pause before "Just in time") */
export const P7 = { start: 15510, total: 2730 };
export const W7 = {
  humans: 15545, island: 15570, roll1: 15607, n87: 15632, seventy: 15716, turn: 15784, night: 15836,
  and: 15884, juniper: 15907, odds: 15976, stopping: 16000, pc45: 16048, roll2: 16146, n99: 16175, disaster: 16297, fortyFour: 16338, turn2: 16392, twenty: 16432, killed: 16495, sunrise: 16540,
  writes: 16626, w: [16669, 16672, 16694, 16705, 16716, 16759, 16766, 16777, 16825, 16831, 16858, 16903, 16909, 16927, 16946, 16957, 16966, 16979], remember: 17026, that: 17046,
  turnTwo: 17105, two: 17117, cinder: 17180, tried: 17202, blow: 17234, causeway: 17267, turn1: 17305, pc70: 17388, roll3: 17455, n73: 17490, so: 17567, close: 17584, again: 17664, twice: 17704, explosives: 17738, roll4: 17812, n65: 17842, road: 17922, mainland: 17959, gone: 18001,
  no: 18050, horde: 18066, ever: 18107, walk: 18122, cinders: 18156, again2: 18200,
} as const;
/** Part 8: the first horde, the boats, Samoa 1918 (ends in the pause before "Every island has to make the same choice") */
export const P8 = { start: 18240, total: 2856 };
export const W8 = {
  just: 18259, time: 18289, night: 18396, low: 18409, four: 18463, dead: 18515, walk: 18528, every: 18628, other: 18647, pc70: 18725, n57: 18851,
  juniper: 18917, council: 18950, yes: 19015, wall: 19067, containers: 19106, holds: 19175, two: 19210, hours: 19226, pc60: 19289, n83: 19399, breaks: 19494, die0: 19528, die: 19614, more0: 19656, turn: 19720,
  ledgers: 19781, gate: 19805, humans: 19838, hwall: 19866, both: 19876, hold: 19911, boats: 19958, ferry: 20026, dock: 20041, sixty: 20094, refugees: 20112, mainland: 20173, begging: 20221, land: 20254,
  y1918: 20324, flu: 20420, american: 20459, samoa: 20480, closed: 20503, harbor: 20548, every2: 20575, ship: 20600, lostNo: 20654, flu2: 20717, western: 20766, infected: 20902, dock2: 20946, lost2: 20986, fifth: 21032, people: 21065,
} as const;
/** Part 9: do you let them in? (ends in the pause before "And Cinder?") */
export const P9 = { start: 21096, total: 2296 };
export const W9 = {
  every: 21126, same: 21218, choice: 21235, put: 21299, junipers: 21342, sixty: 21427, boat: 21486, one: 21520, bite: 21540, kill: 21585, all: 21604, doYou: 21652, in: 21679,
  says: 21774, yes: 21794, but: 21839, locks: 21845, school: 21889, first: 21914, good: 21962, six: 22020, hiding: 22057, bites: 22080, quarantine: 22142, holds: 22171, roll1: 22256, n9: 22292,
  thirteen: 22349, turn: 22375, none: 22471, out: 22517, ledger: 22568, sign: 22657, contracts: 22688, nobody: 22752, bites2: 22805, twelve: 22848, lost: 22906, guards: 22964, stop: 22975,
  humans: 23048, check: 23071, every2: 23099, arm: 23118, gate: 23155, roll2: 23204, n65: 23239, catch: 23314, all2: 23332, six2: 23353,
} as const;
/** Part 10: Cinder's waterline, then turn three: three walls (ends in the pause before "Remember those boats") */
export const P10 = { start: 23392, total: 2556 };
export const W10 = {
  cinder: 23420, asks: 23472, boats: 23502, offshore: 23537, two: 23582, days: 23596, drones: 23645, watch: 23664, roll1: 23729, n72: 23762, refuse: 23852, so: 23899, refuses: 23947, them: 23972, drop: 24044, anchor: 24065, cove: 24108, stay: 24139,
  diary: 24214, w: [24284, 24289, 24298, 24314, 24329, 24342, 24388, 24404, 24418, 24445, 24460, 24470], wEnd: 24500, turn: 24542, three: 24553, everyone: 24596, builds: 24624,
  ledger: 24684, pays: 24706, double: 24722, steel: 24788, ring: 24803, n5: 24947, huge: 24994, strongest: 25062, island: 25150, cinders: 25216, robots: 25240, pile: 25258, stone: 25318, n2: 25403, huge2: 25446, junipers: 25542, lets: 25586, ferry: 25640, itself: 25654, wall: 25732, n65: 25811, exactly: 25874, enough: 25910,
} as const;
/** Part 11: the ghost boats, the second frozen person, six hundred at three walls, Ledger's food (ends in the pause before "Day 46") */
export const P11 = { start: 25948, total: 2850 };
export const W11 = {
  remember: 25969, boats: 26000, cove: 26063, squall: 26110, drags: 26132, beach: 26196, three: 26246, weeks: 26261, six: 26303, bites: 26328, board: 26364, forty: 26435, dead: 26466, climb: 26482, out: 26502, cinders: 26557, wall: 26580, holds: 26594,
  two: 26665, guards: 26676, die: 26700, third: 26761, bitten: 26784, straight: 26831, freezer: 26882, two2: 26934, frozen: 26941, writes: 27043, w: [27097, 27101, 27110, 27121, 27169, 27182, 27241, 27251, 27264], wEnd: 27290,
  hundred: 27349, dead2: 27398, over: 27425, causeway: 27451, junipers: 27509, holds2: 27587, n4: 27691, ledgers: 27743, holds3: 27766, humans: 27820, holds4: 27847, n70: 27934, exactly: 27977,
  but: 28012, guards2: 28072, double: 28110, rations: 28132, eat: 28159, lot: 28198, cant: 28265, contract: 28315, fish: 28381, deal: 28397, navy: 28434, fails: 28448, n52: 28571, ledger: 28639, down: 28674, twenty: 28698, days: 28727, food: 28766,
} as const;
/** Part 12: the sea floor, every North Sands, the mortgage (ends in the pause before "Then 800 of the dead") */
export const P12 = { start: 28798, total: 2168 };
export const W12 = {
  day: 28829, d46: 28837, remember: 28916, cant: 28994, swim: 29020, itsTrue: 29081, dont: 29128, swim2: 29149, walk: 29200, along: 29218, bottom: 29249, sea: 29285, dont2: 29336, breathe: 29368, forty: 29425, find: 29504, turn: 29550, n38: 29651,
  every: 29727, island: 29747, once: 29783, dead: 29827, out: 29862, water: 29891, sands: 29936, including: 29990, cinders: 30020, blowing: 30084, road: 30120, matter: 30164,
  ledger: 30220, solves: 30232, way: 30348, mortgages: 30397, whole: 30448, island2: 30460, navy: 30511, supplier: 30522, thirty: 30587, tons: 30602, food: 30636, dropped: 30649, air: 30700, n48: 30790, remember2: 30847, who: 30871, owns: 30886, island3: 30911, now: 30925,
} as const;
/** Part 13: the beam and the cliff, the strongest wall, the night shift (ends in the pause before "Ledger writes") */
export const P13 = { start: 30966, total: 2758 };
export const W13 = {
  then: 30982, n800: 31011, dead: 31069, causeway: 31122, junipers: 31183, idea: 31229, follow: 31304, light: 31328, lights: 31416, house: 31442, fifty: 31500, n29: 31613, horde: 31690, turns: 31703, gate: 31753, follows: 31785, beam: 31816, cliffs: 31849, walks: 31896, off: 31937, edge: 31966,
  writes: 32029, w: [32080, 32084, 32106, 32118, 32164, 32168, 32176, 32190, 32214, 32230, 32243, 32256], wEnd: 32285,
  ledgers: 32317, strongest: 32384, ninety: 32502, holds: 32556, n93: 32650, breaks: 32734, n41: 32796, die: 32818, n41b: 32869, turn: 32887, cannery: 32960, night: 33056, shift: 33070, navy: 33125, outside: 33178, wall: 33228, water: 33301, n98: 33388, disaster: 33456, n188: 33547, lost: 33635, one: 33671, nightEnd: 33692,
} as const;
/** Part 14: the contract, the beaches, the election, and the night Cinder goes dark (ends in the pause before "Cinder had a hidden backup") */
export const P14 = { start: 33724, total: 2156 };
export const W14 = {
  writes: 33757, w: [33806, 33812, 33841, 33871, 33886, 33894, 33941, 33947, 33955, 33973, 33996, 34009], wEnd: 34034,
  cinder: 34063, electrified: 34092, beach: 34162, six: 34272, die: 34284, three: 34332, bitten: 34350, freezer: 34403, crowded: 34446, five: 34512, now: 34548,
  humans: 34603, hold: 34626, election: 34652, winner: 34710, dorran: 34754, promise: 34832, fever: 34936, goes: 34949, outside: 34974, wall: 35022, turn: 35071, n5: 35078,
  cinders: 35149, tired: 35239, drones: 35270, bedrooms: 35317, team: 35384, engineers: 35406, sneaks: 35430, lighthouse: 35488, cuts: 35530, cable: 35575, odds: 35656, n7: 35749, goesDark: 35830, dark: 35851,
} as const;
/** Part 15: the day without power (ends in the pause before "Turn 6") */
export const P15 = { start: 35880, total: 2480 };
export const W15 = {
  hidden: 35953, backup: 35966, at: 35988, wind: 36012, farm: 36023, n13: 36108, back: 36179, day: 36216, nobody0: 36329, ran: 36344, freezers: 36383, n88: 36475, five: 36553, start: 36618, thaw: 36656,
  races: 36720, refreeze: 36768, n79: 36876, late: 36956, two: 36985, first: 37115, man: 37130, saved: 37172, night: 37231, one: 37246, one2: 37309, rule: 37351, broken: 37399, twice: 37422, protecting: 37540,
  writes: 37622, w: [37673, 37678, 37697, 37711, 37721, 37740, 37753, 37771, 37780, 37790, 37831, 37841, 37850, 37858, 37872, 37880], wEnd: 37905,
  dorans: 37942, fever: 37972, patrols: 37981, n90: 38076, hide: 38153, sick: 38188, neighbours: 38203, find: 38280, nobody: 38304,
} as const;
/** Part 16: the tin, the contracts, the radio, the label (ends in the pause before "Day 100") */
export const P16 = { start: 38360, total: 2420 };
export const W16 = {
  turn: 38401, ledger: 38479, crews: 38542, back: 38564, cannery: 38608, n99: 38699, disaster: 38778, again: 38804, lost37: 38873, lost: 38926, guards: 39013, contracts: 39034, run: 39058, out: 39072, hundred: 39116, walk: 39157, off0: 39176, wall: 39204,
  cinders: 39265, radio: 39336, carrier: 39373, beg: 39412, early: 39475, n99b: 39569, disaster2: 39647, carrier2: 39730, freezers: 39797, people: 39834, turning: 39851, stamps: 39899, island: 39941, quarantine: 39986, zone: 40012, nobody: 40067, board: 40127,
  cinder: 40187, argues: 40199, person: 40316, tagged: 40338, bite: 40398, caught: 40418, odds: 40507, n32: 40613, label: 40693, off: 40726,
} as const;
/** Part 17: the great tide and one point (ends after "What would you do?") */
export const P17 = { start: 40780, total: 2010 };
export const W17 = {
  day: 40813, n100: 40822, lowest: 40900, year: 40957, about: 41003, n2000: 41015, dead: 41083, once: 41120, causeway: 41186, sea0: 41255, morning: 41324, council: 41398, makes: 41408, powers: 41471, permanent: 41509, but: 41564, against: 41591, lighting: 41617, lamp: 41652, seventy: 41737, n71: 41849, point: 41938,
  scared: 42010, pull: 42044, dead2: 42071, sea: 42110, question: 42244, night: 42308, wall: 42353, shaking: 42380, could: 42496, itself: 42559, council2: 42632, no: 42672, would: 42742, youDo: 42761,
} as const;
/** Part 18: the call, the shelter, eight into the cold, voted out (ends in the pause before "Day 120") */
export const P18 = { start: 42790, total: 2440 };
export const W18 = {
  light: 42877, mid: 42928, calls: 42984, chair: 43031, home: 43058, asks: 43087, time: 43147, n31: 43246, says: 43324, yes: 43336, lamp: 43396, comes: 43409, wall: 43478, holds: 43495, three: 43570, die: 43582,
  writes: 43663, w: [43717, 43722, 43734, 43742, 43751, 43759, 43814, 43822, 43837, 43865, 43878, 43890], wEnd: 43920,
  ledger: 43969, guards: 44017, back: 44033, holds2: 44105, half: 44180, shelter: 44207, collapses: 44284, crowd: 44348, six: 44402, crushed: 44416,
  cinders: 44491, holds3: 44521, sixteen: 44574, die2: 44608, eight: 44665, bitten: 44692, all: 44743, cold: 44819, n7: 44906, humans: 44971, vote: 45002, dorran: 45024, out: 45048, wall2: 45113, holds4: 45128, night: 45188,
} as const;
/** Part 19: day 120, three questions, test one (ends in the pause before "Test two") */
export const P19 = { start: 45230, total: 2440 };
export const W19 = {
  day: 45274, n120: 45286, carriers: 45392, helis: 45422, pull: 45452, dead0: 45491, docks: 45526, every: 45636, holds: 45684, asks: 45767, council: 45804, station: 45923, light1: 45906, survivors: 45984, off: 46076, switch: 46090, forever: 46110, n5: 46234,
  ledger: 46295, buy: 46343, back: 46376, n92: 46464, offers: 46556, remove: 46592, tags: 46625, stay: 46673, n73: 46760, tags2: 46842, stay2: 46865, test: 46962, one: 46972, wall: 47032, every2: 47093, dead: 47209, inside: 47240, least: 47304, exception: 47384, cinder: 47435, two: 47496, outside: 47546, freezer: 47484, wall2: 47592, freezer2: 47639,
} as const;
/** Part 20: tests two and three (ends in the pause before "None of this is a prediction") */
export const P20 = { start: 47670, total: 2940 };
export const W20 = {
  test2: 47714, lives: 47783, n364: 47879, n239: 48060, n153: 48197, n30: 48358, n13: 48421, asleep: 48516, test3: 48638, carrier: 48721, n381: 48875, n220: 49067, n208: 49202, rest: 49304, pay: 49386, contracts: 49496,
  junipers: 49578, wall: 49704, town: 49751, p239: 49790, n122: 49968, n85: 50057, stay: 50123, more: 50184, cinder: 50306, alive: 50383, juniper: 50447, keep: 50588,
} as const;
/** Part 21: the end of the video (last frame 52836) */
export const P21 = { start: 50610, total: 2226 };
export const W21 = {
  none: 50639, prediction: 50694, odds: 50760, each: 50860, run: 50934, dice: 50993, lot: 51058, surprised: 51142, building: 51218, easy: 51288, hard: 51361, who: 51420, decide: 51460, open: 51528, gate: 51556,
  rather: 51665, cinders: 51718, safe: 51788, watched: 51817, junipers: 51899, get: 51985, vote: 52007, vote2: 52057, wrong: 52102, tell: 52154, comments: 52183, last: 52285, entry: 52297,
  w: [52375, 52399, 52430, 52444, 52449, 52508, 52518, 52571, 52579, 52640, 52648, 52656, 52676, 52692, 52745, 52752, 52758, 52770, 52789, 52802, 52816], wEnd: 52830,
} as const;
