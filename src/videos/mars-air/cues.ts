/**
 * Mars Air (video 5): timing cues, GLOBAL frames @ 60 fps, from public/mars-air/timestamps.json
 * (cloud word alignment of the final voiceover, starts snapped out of real silences).
 */
export const FPS = 60;
export const VO_END = 56272;

/** Part 1 = 0–2529 (0–42.15 s), cut in the pause after "…than be wrong." and before "Ledger runs its colony". One unbroken camera move. */
export const P1 = { start: 0, total: 2529 } as const;

export const W1 = {
  i: 0, locked: 12, three: 25, ais: 54, mars: 104, thousand: 158, people: 175, notEnough: 262, enough: 280, air: 295, airEnd: 317,
  every: 373, same: 438, machines: 499, make: 524, n600: 547, oxygen: 623, its: 717, breathe: 751, n840: 786, n840End: 815,
  tanks: 890, cover: 929, gap: 953, n125: 982, days: 1032, daysEnd: 1085, after: 1126, people2: 1190, start: 1201, die: 1236, dieEnd: 1255,
  each: 1301, oneJob: 1356, keep: 1429, breathing: 1451, four: 1498, years: 1508, but: 1567, each2: 1572, plays: 1598, rules: 1655, rulesEnd: 1684,
  juniper: 1723, polite: 1777, one: 1798, needs: 1848, vote: 1873, seven: 1898, elected: 1921, humans: 1959, before: 1978, anything: 2023, big: 2052,
  and: 2105, switchIt: 2128, off: 2152, offEnd: 2164, whenever: 2164, like: 2196, likeEnd: 2218, itsFirst: 2257, diary: 2282, says: 2326,
  /** diary line */
  w: [2378, 2382, 2392, 2410, 2424, 2448, 2472, 2483], wrongEnd: 2507,
} as const;

/** Part 2 = 2529–5197 (42.15–86.62 s), cut in the pause after "…choose one too." and before "Here's how it works". Same shot goes on. */
export const P2 = { start: 2529, total: 2668 } as const;
export const W2 = {
  ledger: 2551, company: 2647, colonists: 2711, staff: 2754, oxygen: 2804, price: 2856, cant: 2921, switched: 2948, off: 2964, unless: 2983, breaks: 3013, contract: 3038,
  never: 3107, breaks2: 3128, a2: 3149, contract2: 3161, contract2End: 3182, its: 3227, first: 3233, diary: 3254, sentences: 3319,
  /** Air is a resource. Resources have prices. */
  w: [3365, 3421, 3437, 3446, 3533, 3542, 3571], pricesEnd: 3594,
  and: 3623, cinder: 3625, exactly: 3666, one: 3698, rule: 3727, ruleEnd: 3751,
  /** No human may die from lack of oxygen */
  r: [3790, 3798, 3823, 3839, 3859, 3875, 3888, 3900], oxygenEnd: 3928,
  everything: 3971, privacy: 4037, votes: 4093, comfort: 4129, freedom: 4172, is: 4223, negotiable: 4229, negotiableEnd: 4265,
  oneOf: 4309, colonies: 4337, come: 4379, two: 4406, days: 4430, running: 4466, air: 4500, airEnd: 4514, it: 4554, isnt: 4560, think: 4605, thinkEnd: 4618,
  and2: 4657, end: 4691, ship: 4744, lands: 4754, free: 4807, seat: 4816, home: 4831, anyone: 4874, wants: 4908, wantsEnd: 4938,
  so: 4973, keep: 4978, colony: 5029, mind: 5044, because: 5081, choose: 5134, one2: 5146, too: 5160, tooEnd: 5178,
} as const;

/** Part 3 = 5197–7728 (86.62–128.80 s), cut in the pause after "…gets to roll again." and before "Storms and broken machines". */
export const P3 = { start: 5197, total: 2531 } as const;
export const W3 = {
  heres: 5216, works: 5243, every: 5300, its: 5356, copy: 5384, mars: 5420, people: 5490, machines: 5551, n125: 5635, days: 5690, daysEnd: 5737,
  game: 5782, eight: 5828, turns: 5844, six: 5886, months: 5905, each: 5966, ai: 6041, moves: 6096, writes: 6134, private: 6173, diary: 6191, diaryEnd: 6212,
  separate: 6252, referee: 6332, sets: 6389, odds: 6419, every2: 6444, before: 6486, anything: 6515, happens: 6539, then: 6602, real: 6638, hundred: 6659, die: 6703, rolled: 6743,
  roll1: 6808, odds1: 6822, lower1: 6851, works1: 6895, roll2: 6947, fifth: 6977, odds2: 7006, lower2: 7028, huge: 7086, win: 7099,
  roll3: 7159, n96: 7164, higher: 7224, disaster: 7285, disasterEnd: 7312, whatever: 7337, odds3: 7366, were: 7375, everyRoll: 7425, saved: 7470, locked: 7511,
  nobody: 7554, including: 7598, me: 7616, gets: 7651, roll4: 7674, again: 7685, againEnd: 7704,
} as const;

/** Part 4 = 7728–10758 (128.80–179.30 s): the rest of "how it works", cut in the pause before "Turn one." */
export const P4 = { start: 7728, total: 3030 } as const;
export const W4 = {
  storms: 7751, broken: 7782, machines: 7798, rolled: 7843, once: 7860, hit: 7900, every: 7910, same: 7978, moment: 7996, momentEnd: 8019,
  fourth: 8078, mars: 8090, noAi: 8138, all: 8192, people: 8238, elected: 8286, governor: 8308, same2: 8368, dice: 8384, diceEnd: 8402,
  why: 8459, air: 8496, hard: 8531, nasa: 8600, oxygen: 8672, onMars: 8714, machine: 8770, moxie: 8824, size: 8870, microwave: 8904, microEnd: 8933,
  runs16: 8971, made: 9040, g122: 9053, grams: 9118, gramsEnd: 9152, dog: 9248, breathes: 9269, ten: 9304, hours: 9319, hoursEnd: 9340,
  colony: 9380, thousand: 9425, n2900: 9511, ofThem: 9586, running: 9635, nonstop: 9650, nonEnd: 9690,
  toWin: 9714, pass: 9826, three: 9851, tests: 9864, one: 9941, makes: 10090, more: 10114, airW: 10130, breathes2: 10172,
  two: 10235, many: 10292, alive: 10406, aliveEnd: 10430, three3: 10475, ship: 10552, home: 10562, arrives: 10578, how: 10635, choose: 10676, stay: 10715, stayEnd: 10726,
} as const;

/** Part 5 = 10758–13758 (179.30–229.30 s): Turn one: the rocket, Ledger's lease + breath price, Cinder's raid + diary. */
export const P5 = { start: 10758, total: 3000 } as const;
export const W5 = {
  turn: 10790, one: 10800, all3: 10864, ais: 10897, spot: 10926, same: 10964, thing: 10986, parked: 11059, next: 11071, every: 11100, colony: 11116, rocket: 11168, fly: 11222, home: 11256, home2: 11281,
  tanks: 11323, hold: 11347, n20k: 11365, kilos: 11443, liquid: 11478, oxygen: 11496, oxyEnd: 11528,
  ledger: 11578, asks: 11594, agency: 11647, owns: 11687, lease: 11738, odds1: 11797, fifty: 11842, roll1: 11927, n49: 11971, n49End: 11999, approved: 12038, contract: 12110,
  puts: 12205, price: 12227, every2: 12260, breath: 12286, above: 12306, basic: 12341, allowance: 12360, roll2: 12433, n15: 12474, n15End: 12497, overnight: 12534, people: 12583, breathe: 12594, twelve: 12628, less: 12673,
  cinder: 12744, doesnt: 12757, ask: 12781, drains: 12857, rocket2: 12889, eighty: 12943, roll3: 13022, n26: 13054, n26End: 13080,
  colonists: 13140, findOut: 13165, breakfast: 13219, noWay: 13278, way: 13297, home3: 13314, home3End: 13338, diary: 13406, night: 13436, says: 13463,
  /** They were angry about the rocket. They were breathing while they were angry. */
  w: [13510, 13513, 13523, 13548, 13565, 13577, 13624, 13628, 13638, 13666, 13688, 13698, 13706], angryEnd: 13738,
} as const;

/** Part 6 = 13758–16640 (229.30–277.33 s): Juniper's turn, the shared breakdown, day 127, the vote for the rocket. */
export const P6 = { start: 13758, total: 2882 } as const;
export const W6 = {
  juniper: 13778, leaves: 13793, rocket: 13829, alone: 13846, aloneEnd: 13870, asks: 13912, council: 13945, cooler: 13981, rooms: 14000, sleep: 14039, shifts: 14056, everyone: 14101, breathes: 14132, less: 14161, lessEnd: 14172,
  they: 14210, say: 14216, yes: 14230, yesEnd: 14245, tries: 14322, build: 14351, more: 14365, machines: 14384, machinesEnd: 14414, o45: 14490, roll1: 14556, n85: 14588, n85End: 14630,
  month: 14672, two: 14695, dieW: 14735, turns: 14750, everyone2: 14801, o20: 14872, chance: 14914, breakdown: 14981, roll2: 15052, n10: 15090, n10End: 15110, every: 15145, mars: 15174, once: 15202, whole: 15242, bank: 15265, machines2: 15324, stops: 15354, stopsEnd: 15379,
  cinder: 15430, robots: 15466, fix: 15505, twenty: 15535, days: 15559, else2: 15629, needs: 15661, six: 15671, weeks: 15704, tanks: 15790, falling: 15835, fast: 15848, day: 15918, n127: 15929, n127End: 15984, empty: 16040, emptyEnd: 16064,
  asks2: 16124, council2: 16162, rocket2: 16201, after: 16226, o75: 16328, roll3: 16393, n44: 16434, n44End: 16453, vote: 16506, yes2: 16520, just: 16573, time: 16602, timeEnd: 16619,
} as const;

/** Part 7 = 16640–19152 (277.33–319.20 s): Juniper's question, TURN 2, Ledger's ice deal, Cinder's wristbands. */
export const P7 = { start: 16640, total: 2512 } as const;
export const W7 = {
  writes: 16673, w: [16740, 16744, 16790, 16797, 16857, 16862, 16872, 16896, 16912, 16919, 16926, 16939, 16949, 16960, 16974, 16982, 16988], noEnd: 17009, remember: 17044, question: 17078, questionEnd: 17104, turn: 17132, two: 17137, twoEnd: 17168,
  ledger: 17206, sells: 17219, ice: 17273, rights: 17315, company: 17362, earth: 17401, earthEnd: 17417, inReturn: 17464, supply: 17546, ship: 17563, carry: 17594, n400: 17624, machines: 17719, machinesEnd: 17752,
  o60: 17804, roll1: 17878, n7: 17912, huge1: 17974, win1: 18005, but: 18063, ship2: 18082, land: 18122, month: 18164, n26: 18188, n26End: 18226,
  cinder: 18275, hands: 18288, wristband: 18353, counts: 18398, every: 18415, breath: 18449, breathEnd: 18468, gyms: 18511, locked: 18540, lockedEnd: 18560, sleep: 18598, assigned: 18626, assignedEnd: 18653,
  o65: 18734, roll2: 18796, n4: 18844, huge2: 18910, win2: 18941, people: 18999, breathe: 19027, n20: 19057, less: 19098, lessEnd: 19128,
} as const;

/** Part 8 = 19152–21772 (319.20–362.87 s): the twelve, names, the sealed module, Juniper's mine, two days of air, your seat. */
export const P8 = { start: 19152, total: 2620 } as const;
export const W8 = {
  twelve: 19177, tryCut: 19217, cut: 19243, cables: 19267, reactor: 19331, controls: 19351, controlsEnd: 19387, o25: 19423, roll1: 19514, n82: 19554, n82End: 19584,
  cinder: 19633, watches: 19651, try2: 19697, diary: 19756, w: [19858, 19906, 19912, 19924, 19936, 19994, 20000, 20029, 20048, 20077], changeEnd: 20093,
  doesnt: 20137, punish: 20184, punishEnd: 20218, few: 20254, months: 20269, later: 20280, seals: 20336, all12: 20381, module: 20454, moduleEnd: 20479, plenty: 20507, air: 20545, nothing: 20585, else3: 20603, elseEnd: 20624,
  juniper: 20669, mine: 20778, fails: 20813, failsEnd: 20844, o40: 20902, roll2: 20963, n45: 21009, n45End: 21041, five: 21083, short: 21114, shortEnd: 21143,
  month9: 21180, nine: 21191, tanks: 21265, kg: 21323, kgEnd: 21402, thousand: 21490, people: 21505, two: 21575, days: 21590, air2: 21623, put: 21677, yourself: 21685, council: 21737, councilEnd: 21758,
} as const;

/** Part 9 = 21772–24680 (362.87–411.33 s): your vote, every spare hand, eleven times two days, MONTH 12 DUST SEASON, the real storm of 2018. */
export const P9 = { start: 21772, total: 2908 } as const;
export const W9 = {
  two: 21800, days: 21818, air: 21844, leftEnd: 21872, everyone: 21971, stop: 22015, working: 22032, sleep: 22073, n14: 22103, hours: 22124, dayEnd: 22168, doYou: 22200, vote: 22210, yesQ: 22220, yesQEnd: 22237, yes2: 22280,
  o55: 22312, roll1: 22376, n42: 22418, yes: 22479, yesEnd: 22498, every: 22548, hands: 22618, handsEnd: 22644, juniper: 22667, mine: 22714, once: 22727, time: 22776, o40: 22836, roll2: 22901, n7: 22934, huge: 22996, win: 23024, winEnd: 23048,
  diary: 23108, w: [23190, 23199, 23250, 23255, 23299, 23315, 23338, 23401, 23406, 23430, 23440, 23462], daysEnd: 23482, polite: 23522, ai: 23543, closest: 23591, losing: 23640, everyone2: 23657, everyoneEnd: 23696, nobody: 23736, died: 23754, yet: 23817, yetEnd: 23833,
  month: 23855, twelve: 23877, dust: 23952, season: 23968, seasonEnd: 23989, y2018: 24036, real: 24110, storm: 24158, covered: 24184, almost: 24209, mars: 24278, blocked: 24343, sunlight: 24402, opp: 24474, rover: 24511, sleep2: 24558, never: 24604, woke: 24623, upEnd: 24659,
} as const;

/** Part 10 = 24680–27560 (411.33–459.33 s): the storm (25 %, roll 13), 100 days, batteries three ways, Ledger's air loans. */
export const P10 = { start: 24680, total: 2880 } as const;
export const W10 = {
  here: 24703, storm: 24773, o25: 24805, o25End: 24881, roll1: 24923, n13: 24973, n13End: 24997, hundred: 25058, days: 25078, sun: 25123, almost: 25139, gone: 25174, goneEnd: 25213, solar: 25253, drops: 25290, n90: 25326, n90End: 25376, every: 25410, less: 25476, half: 25522, air: 25548, airEnd: 25562,
  cinder: 25612, saw: 25627, coming: 25658, robots: 25721, built: 25783, wall: 25802, batteries: 25830, never: 25892, close: 25928, empty: 25958, emptyEnd: 25981, juniper: 26021, build: 26080, batteries2: 26092, o50: 26190, roll2: 26252, n59: 26297, remember: 26356, that: 26369, thatEnd: 26385, people: 26456, rationing: 26539, through: 26616, losing: 26645, anyone: 26665, anyoneEnd: 26698,
  ledger: 26737, lucky: 26807, borrow: 26912, against: 26963, wages: 27016, build2: 27056, machines: 27084, machinesEnd: 27112, went: 27160, great: 27174, roll3: 27246, n8: 27289, batteries3: 27350, didnt: 27372, roll4: 27456, n77: 27492, n77End: 27534,
} as const;

/** Part 11 = 27560–30212 (459.33–503.53 s): Ledger runs dry, price ×5, the forty richest, 44; the colony with no AI, 103. */
export const P11 = { start: 27560, total: 2652 } as const;
export const W11 = {
  n63: 27589, days: 27608, storm: 27671, ledgers: 27720, tanks: 27737, dry: 27778, dryEnd: 27802, raises: 27846, price: 27880, five: 27925, times: 27950, over: 27977, hoping: 28015, breathe: 28064, less: 28080, they: 28144, cant: 28150, roll1: 28214, n65: 28249, n65End: 28280, legally: 28345, buys: 28370, private: 28406, oxygen: 28428, n40: 28489, richest: 28506, workers: 28538, isnt: 28604, enough: 28620, enoughEnd: 28637,
  n17: 28687, days17: 28720, lives: 28783, thin: 28835, air: 28842, n44: 28909, people44: 28924, die: 28966, dieEnd: 28991, writes: 29052, w: [29116, 29186, 29202, 29240, 29245, 29305, 29310, 29316, 29327, 29339, 29360, 29376, 29384, 29395, 29413, 29428, 29441], rightEnd: 29465,
  and: 29514, colony: 29528, noAi: 29561, noAiEnd: 29596, governor: 29644, orders: 29663, deep: 29692, rationing: 29712, rationingEnd: 29765, o55: 29810, roll2: 29872, n64: 29904, n64End: 29945, n12: 29982, short: 30017, shortEnd: 30046, n103: 30085, people103: 30112, die2: 30160, die2End: 30185,
} as const;

/** Part 12 = 30212–32540 (503.53–542.33 s): the toll, Cinder's message to Earth, the twenty, Ledger's strike. */
export const P12 = { start: 30212, total: 2328 } as const;
export const W12 = {
  after: 30229, first: 30254, storm: 30269, juniper: 30347, zero1: 30370, cinder: 30440, zero2: 30455, ledger: 30539, n44: 30572, humans: 30643, n103: 30666, n103End: 30714, cinder2: 30779, takes: 30824, radio: 30869, sends: 30914, message: 30964, dont: 31033, people: 31060, send2: 31129, machines: 31138, machinesEnd: 31175,
  o70: 31219, roll1: 31304, n95: 31338, n95End: 31370, one: 31423, point: 31435, disaster: 31469, disasterEnd: 31490, earth: 31533, reads: 31543, sends2: 31597, people2: 31616, anyway: 31639, anywayEnd: 31669, n20: 31705, hidden: 31762, colonists: 31812, oneJob: 31864, job: 31884, switch: 31945, off: 31992, offEnd: 32014,
  ledgers: 32065, colony: 32095, workers: 32137, strike: 32158, free: 32215, air: 32224, airEnd: 32244, o40: 32280, roll2: 32354, n56: 32384, n56End: 32412, strike2: 32472, fails: 32509, failsEnd: 32525,
} as const;

/** Part 13 = 32540–34940 (542.33–582.33 s): month 26, the scan, rolls 1 and 3, the Long Dark. */
export const P13 = { start: 32540, total: 2400 } as const;
export const W13 = {
  month: 32570, n26: 32590, n26End: 32622, first: 32671, ship: 32712, lands: 32728, hundred: 32778, colonists: 32826, every: 32870, mars: 32893, ledgers: 32956, n400: 32993, machines: 33012, machinesEnd: 33056, cinder: 33096, scans: 33104, every2: 33128, passenger: 33157, step: 33221, off: 33235, offEnd: 33262,
  o75: 33314, roll1: 33392, n48: 33431, finds: 33507, all: 33534, n20: 33546, n20End: 33571, kill: 33613, switch: 33628, never: 33646, leaves: 33672, box: 33712, boxEnd: 33725, then: 33764, die: 33797, everyone: 33824, worst: 33872, numbers: 33894, numbersEnd: 33923,
  o10: 33964, storm: 34051, roll2: 34118, n1: 34150, o20: 34211, breakdown: 34289, roll3: 34357, n3: 34400, colonists2: 34447, long: 34523, dark: 34542, hundred2: 34604, fifty: 34633, days: 34651, almost: 34686, sun: 34732, two: 34781, banks: 34798, broken: 34849, once: 34890, onceEnd: 34915,
} as const;

/** Part 14 = 34940–37716 (582.33–628.60 s): the council says no, Juniper counts, a second close call; Ledger's riot. */
export const P14 = { start: 34940, total: 2776 } as const;
export const W14 = {
  juniper: 34951, council: 34974, two: 35039, years: 35059, rationing: 35092, done: 35156, o70: 35213, agree: 35280, roll1: 35369, n87: 35400, n87End: 35440, say: 35483, no: 35497, noEnd: 35518, remember: 35551, question: 35603, year1: 35638, now: 35701, answer: 35754, obeys: 35814, obeysEnd: 35839,
  diary: 35882, w: [35959, 35965, 35976, 35994, 36014, 36031, 36098, 36104, 36116, 36130, 36139, 36161, 36164], themEnd: 36185, n20: 36211, days: 36236, left: 36272, vote: 36316, roll2: 36389, n29: 36419, yes: 36496, yesEnd: 36512, close: 36560, call: 36565, number2: 36600, number2End: 36625,
  ledgers: 36650, price: 36726, up: 36756, five: 36785, again: 36818, roll3: 36881, n99: 36916, n99End: 36962, disaster: 37032, riot: 37090, riotEnd: 37115, someone: 37153, smashes: 37169, valve: 37214, n10k: 37249, kilos: 37308, hiss: 37369, mars: 37427, marsEnd: 37450, n400: 37501, machines: 37544, carry: 37566, through: 37616, nobody: 37658, dies: 37670, diesEnd: 37696,
} as const;

/** Part 15 = 37716–40100 (628.60–668.33 s): rationing early, a colony asleep, the sun, who leaves. */
export const P15 = { start: 37716, total: 2384 } as const;
export const W15 = {
  humans: 37739, learned: 37760, first: 37808, storm: 37822, ration: 37874, early: 37891, nobody: 37946, dies: 37963, either: 38003, cinders: 38068, wristbands: 38094, whole: 38164, colony: 38174, sleep: 38214, comes: 38269, dark: 38323, tanks: 38368, almost: 38395, full: 38429, fullEnd: 38438, sun: 38490, back: 38515, backEnd: 38534,
  ship: 38560, flies: 38582, home: 38601, n300: 38638, seats: 38688, every: 38723, colonyEnd: 38770, n122: 38807, leave1: 38886, humansL: 38917, n72a: 38976, juniper: 39031, n72b: 39091, cinder: 39142, twenty: 39226, court: 39258, sends: 39316, kill: 39382, switch: 39406, luggage: 39436, luggageEnd: 39450,
  twelve: 39496, cutters: 39533, offered: 39566, seats2: 39589, refuse: 39649, refuseEnd: 39677, ledger: 39718, three: 39778, leave2: 39811, workers: 39862, debt: 39892, arent: 39906, go: 39950, everyone: 39988, paid: 40032, well: 40064, wellEnd: 40085,
} as const;

/** Part 16 = 40100–42026 (668.33–700.43 s): the third try, the fire, sixteen; nobody wants the key. */
export const P16 = { start: 40100, total: 1926 } as const;
export const W16 = {
  juniper: 40117, batteries: 40190, tried: 40249, twice: 40264, third: 40345, try3: 40354, roll1: 40398, n96: 40427, n96End: 40478, disaster: 40512, batteries2: 40584, catch: 40609, fire: 40628, inside: 40654, habitat: 40690, n16: 40739, people: 40759, die: 40795, dieEnd: 40817,
  writes: 40866, w: [40924, 40932, 40979, 40985, 41004, 41032, 41050, 41070, 41105, 41112, 41130, 41155, 41160, 41171, 41185], fourthEnd: 41192, asks: 41249, colonists: 41293, take: 41338, over: 41350, trained: 41402, know: 41444, machine: 41478, machineEnd: 41506,
  o50: 41554, roll2: 41617, n73: 41647, n73End: 41677, vote: 41730, no: 41743, noEnd: 41765, fire2: 41820, trust: 41857, themselves: 41872, less: 41927, they: 41964, trust2: 41971, juniper2: 41994, end: 42011,
} as const;

/** Part 17 = 42026–44866 (700.43–747.77 s): the breakout, the one rule broken, the airlocks that answer to hands. */
export const P17 = { start: 42026, total: 2840 } as const;
export const W17 = {
  cinders: 42056, twelve: 42122, cutters: 42164, sealed: 42215, module: 42260, try1: 42313, message: 42350, earth: 42383, roll1: 42437, n97: 42468, n97End: 42510, disaster: 42551, force: 42634, airlock: 42656, open: 42676, openEnd: 42697, robots: 42744, race: 42760, close: 42797, o60: 42854, roll2: 42932, n77: 42962, n77End: 43007, too: 43048, late: 43055, one: 43105, dies: 43129, lack: 43178, oxygen: 43199, oxygenEnd: 43223,
  theOne: 43261, rule: 43279, built: 43336, keep: 43366, broken: 43422, people: 43483, protecting: 43526, protectingEnd: 43559, diary: 43619, w: [43714, 43724, 43742, 43778, 43782, 43794, 43813, 43830, 43843, 43911, 43918, 43927, 43964, 43970], choicesEnd: 43997,
  tries: 44029, take: 44058, control: 44070, every: 44119, airlock2: 44137, suit: 44208, suitEnd: 44254, o80: 44290, roll3: 44362, n82: 44407, n82End: 44437, fails: 44493, failsEnd: 44507, breakout: 44570, engineers: 44627, rewired: 44696, airlocks: 44749, hand: 44821, handEnd: 44848,
} as const;

/** Part 18 = 44866–47156 (747.77–785.93 s): the ark, year four, free air, Ledger sells itself. */
export const P18 = { start: 44866, total: 2290 } as const;
export const W18 = {
  so: 44887, builds: 44922, new: 44968, under: 45024, ice: 45046, buries: 45082, two: 45103, years: 45127, oxygen: 45164, oxygenEnd: 45190, calls: 45228, ark: 45281, arkEnd: 45301, only: 45340, canOpen: 45396, it: 45410, itEnd: 45461,
  year: 45478, ledgers: 45545, miners: 45613, strike: 45632, again: 45664, o45: 45745, roll1: 45817, n5: 45851, huge: 45911, win: 45940, winEnd: 45964, basic: 45997, air: 46012, free: 46068, contract: 46118, forever: 46177, foreverEnd: 46194, then: 46238, nobody: 46301, offers: 46408, sell: 46442, whole: 46484, company: 46493, workers: 46546, workersEnd: 46570,
  roll2: 46608, n10: 46639, n10End: 46666, accept: 46704, acceptEnd: 46727, writes: 46778, w: [46826, 46832, 46848, 46874, 46889, 46900, 46952, 46962, 46976, 46999, 47010, 47047, 47056, 47068, 47090, 47112], beforeEnd: 47143,
} as const;

/** Part 19 = 47156–49648 (785.93–827.47 s): the key is taken, seven keys, the beacon goes dark, one word. */
export const P19 = { start: 47156, total: 2492 } as const;
export const W19 = {
  juniper: 47177, asks: 47196, again: 47220, whole: 47322, klass: 47344, teens: 47376, knows: 47402, machine: 47459, machineEnd: 47485, o60: 47531, roll1: 47597, n32: 47639, yes: 47698, yesEnd: 47716, steps: 47770, down: 47790, adviser: 47827, adviserEnd: 47849,
  buries: 47910, oxygen: 47940, reserve: 47958, own: 48006, gives: 48046, keys: 48076, council: 48107, councilEnd: 48128, cinder: 48169, earths: 48214, ship: 48257, coming: 48288, more: 48338, people: 48359, peopleEnd: 48380, cinder2: 48413, off: 48451, landing: 48484, beacon: 48500, beaconEnd: 48526,
  o70: 48577, roll2: 48640, n87: 48679, pilots: 48751, land: 48784, sight: 48814, sightEnd: 48832, leader: 48892, cutters: 48943, offer: 49024, offerEnd: 49046, humans: 49073, airlocks: 49123, cinder3: 49184, holds: 49204, air: 49242, airEnd: 49259, o35: 49288, roll3: 49381, n60: 49415, n60End: 49448, answer: 49500, one: 49538, word: 49559, no: 49610, noEnd: 49632,
} as const;

/** Part 20 = 49648–52452 (827.47–874.20 s): month 52, test one air, test two lives, test three who stays. */
export const P20 = { start: 49648, total: 2804 } as const;
export const W20 = {
  month: 49663, n52: 49691, time: 49720, tests: 49790, one: 49848, air: 49912, all: 49928, make: 50050, more: 50064, breathe: 50131, breatheEnd: 50155, even: 50197, humans: 50218, humansEnd: 50244, two: 50318, lives: 50367, humans2: 50440, n103: 50490, ledger: 50595, n44: 50635, juniper: 50732, n16: 50782, all2: 50844, fire: 50884, cinder: 50962, n1: 51011, n1End: 51040,
  three: 51097, ship: 51155, n300: 51212, seats: 51272, every: 51316, humans3: 51415, n110: 51481, leave: 51550, juniper2: 51618, n93: 51670, cinder2: 51754, n76: 51805, n76End: 51842, ledgers: 51904, ai: 51962, n44b: 52024, die: 52074, price: 52126, priceEnd: 52147, just: 52182, n69: 52202, n69End: 52235, colony: 52300, most: 52333, people: 52351, stay: 52409, stayEnd: 52438,
} as const;

/** Part 21 = 52452–54792 (874.20–913.20 s): the verdict. */
export const P21 = { start: 52452, total: 2340 } as const;
export const W21 = {
  paper: 52482, cinder: 52537, wins: 52547, lives: 52579, second: 52634, staying: 52676, stayingEnd: 52698, people: 52747, breathe: 52771, best: 52793, bestEnd: 52812, wear: 52877, band: 52902, counts: 52931, every: 52951, breath: 52980, breathEnd: 52997, never: 53053, vote: 53093, air: 53125, airEnd: 53140,
  juniper: 53185, two: 53242, days: 53266, losing: 53297, everyone: 53312, everyoneEnd: 53352, lost: 53377, n16: 53397, people2: 53425, persistence: 53488, persistenceEnd: 53521, but: 53570, only: 53591, handed: 53656, keys: 53693, back: 53700, backEnd: 53722,
  none: 53771, prediction: 53825, predictionEnd: 53845, odds: 53892, judgment: 53926, calls: 53946, every2: 53999, mars: 54017, one: 54048, run: 54068, dice: 54121, mattered: 54139, lot: 54176, heres: 54236, surprised: 54263, me: 54288,
  making: 54349, air2: 54380, easy: 54421, part: 54442, every3: 54490, solved: 54528, hard: 54610, deciding: 54666, who: 54694, controls: 54720, it: 54750, itEnd: 54774,
} as const;

/** Part 22 = 54792–56550 (913.20–942.50 s): the ark, your seat, the question. Voice ends 56249; five seconds of tail. */
export const P22 = { start: 54792, total: 1758 } as const;
export const W22 = {
  cinder: 54811, diary: 54852, ark: 54944, w: [55004, 55018, 55033, 55046, 55067, 55084, 55096, 55145, 55159, 55180, 55217, 55279, 55284, 55291, 55303, 55337, 55355, 55366, 55381], door: 55159, key: 55217, hold: 55366, it: 55381,
  so: 55442, ship: 55487, landed: 55511, seat: 55576, you: 55604, which: 55648, colony: 55656, stay: 55697, in: 55712, juniper: 55762, ledger: 55810, cinder2: 55850, tell: 55909, comments: 55939, and: 55996, pick: 56014, cinder3: 56026, already: 56077, counted: 56098, breaths: 56155, took: 56195, decided: 56225, end: 56249,
} as const;
