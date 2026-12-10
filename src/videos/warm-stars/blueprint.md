# Scene & Metaphor Blueprint — Warm Stars (Video 2)

slug: `warm-stars` · full VO: 725.39 s / 43 584 f @ 60 · speakers: narrator (off-screen), viewer (on-screen lead)
timeline: `public/warm-stars/timeline.md`

## Parts plan (cut only in voice pauses, ~38–48 s each)
| part | global seconds | ends on | pause used |
|---|---|---|---|
| 1 | 0.00 – 39.07 | "Now that story is made up." | 38.83 → 39.31 |
| 2 | 39.07 – 83.90 | "…sending one to us right now." | 83.78 → 84.02 |
| 3 | 83.90 – 116.48 | "…In infrared. Heat light." | 116.28 → 116.68 |
| 4 (planned) | 116.48 – ~156.9 | "Who would ever need that much power?" | 156.72 → 157.12 |
| … | later parts are planned one at a time, each continuing from the previous exit | | |

## Part 1 arc
| scene | frames (global) | seconds | emotion | world mode | camera grammar | exit |
|---|---|---|---|---|---|---|
| S01 Nine Hundred Light-Years | 0 – 984 | 0.00 – 16.40 | intimate wonder → urgency | voidNight (ember shift) | dolly-through | zDive(launch-site beacon) |
| S02 Mirror One | 984 – 1780 | 16.40 – 29.67 | pride → awe | lavaHeat (dim-dusk shift) | worm's-eye → tilt-up to orbit | whip left (time skip) |
| S03 Ten Thousand Years | 1780 – 2344 | 29.67 – 39.07 | epic patience → playful rug-pull | voidNight (cool shift) | top-down map | matchMorph(story orb → survey star) → Part 2 |

Check: modes voidNight → lavaHeat → voidNight (never > 2 in a row) · grammar never repeats · transition kinds zDive, whip, matchMorph.

---

## S01 · Nine Hundred Light-Years (0–984)

**Narration:** "Imagine you're an engineer, not on Earth, nine hundred light-years from here, on a world circling a small, dim,
red star. Your people have a problem. They need energy. Way more than any planet could ever give them."
**Core idea:** you are far from home, on a small world beside a weak red sun, and that world can't power its people.
**Emotion:** intimate wonder → quiet urgency.

### Metaphor
| candidate | readable | moves | feeling | new | camera | total |
|---|---|---|---|---|---|---|
| physical: the camera flies a dashed light-year road from Earth to the red star | 5 | 5 | 4 | 5 | 5 | 24 |
| scale shift: Earth shrinks to one pixel among stars | 4 | 4 | 4 | 4 | 4 | 20 |
| everyday mirror: planet as a phone battery at 2 % | 5 | 4 | 3 | 4 | 3 | 19 |
| living: planet's cities as fireflies dimming | 3 | 4 | 4 | 4 | 3 | 18 |

**Chosen:** one continuous dolly. A cyan marble Earth falls away behind the camera; stars stream past along a dashed
"light road" with capsule mile-markers; a counter chip slams "900 LIGHT-YEARS"; we arrive at a soft coral-red dwarf with a
small teal-violet rocky planet on a dashed orbit. The camera pushes onto the planet's night side, where city lights
cluster, and a capsule **energy gauge** docks beside the planet: the *supply* fill is a short lime stub, the *demand* fill
shoots up past it, pops the gauge cap and keeps rising out of frame while the city lights brown-out flicker
(the "battery" mirror, used as a prop, not as the world).
**Hero:** red dwarf (3D `Sphere3D`, matte, dim halo) + planet (3D sphere with 2D city-light layer) — entry HEAVY_SLAM from
deep Z at "world" (6.40 s).
**Mechanism beats:** "small" → star scale dips 0.9 · "dim" → halo dials down 40 % · "red" → hue deepens · "way more" →
demand fill launches and pops the cap.

### World
- Mode `voidNight`, accents swapped to ember: star coral `#FF5A1A` / core `#FFB27A`, Earth cyan `#34E8F5`,
  gauge lime `#8CFF2A` turning magenta `#FF2BD6` on overflow. Shadow tint `#07052A`.
- Camera: dolly-through, push keyed per beat; hero right third once we arrive; no horizon.
- Depth: farSky streaked star field (3 parallax bands) · background faint galactic dust lanes · midground light road
  + mile-markers · subject 3D star/planet · foreground dark asteroid-dust clumps sweeping past the lens · overlayFx glints.

### Motion beats (global frame)
| frame | anchor | event | helper |
|---|---|---|---|
| 0 | start | close on Earth, camera already pulling back | TACTILE_WEIGHT springTrack |
| 134 | "not on Earth" | hard pull-away, Earth → dot, stars streak | springTrack push −0.6 |
| 216 | "900" | counter chip slams in, ticks 0 → 900 by "years" | HEAVY_SLAM · ImpactBurst |
| 365 | "on a world" | red dwarf slams from deep Z, planet sweeps its orbit | Kinetic3D HEAVY_SLAM · ripple stars |
| 446 / 480 / 514 | "small" / "dim" / "red" | three micro-beats on the star | emphasizeAt |
| 595 | "Your people" | push onto planet night side, city lights Cascade on | Cascade step 4 |
| 715 | "They need energy" | gauge docks with a clunk, supply stub fills | SNAPPY_POP |
| 807 | "way more" | demand fill launches, pops cap, cities flicker | ELASTIC_SQUASH · ImpactBurst |
| 945–987 | pause after "them." | push to the brightest city light → zDive | zDive 42 f |

### Character — none. Reason: this scene is about distance and scale; "you" is the camera's point of view. The lead
appears where she acts and speaks (S02).

**Fingerprint:** `voidNight · dolly-through · red dwarf + gauge planet · right-third/none · zDive(launch-site beacon)`
Ledger check: max shared with ledger = 1 · previous scenes: none ✅

---

## S02 · Mirror One (984–1780)

**Narration + lead:** "So today, you're launching the first mirror." — LEAD: "Okay. Mirror one… away!" — "It's paper-thin
and a few kilometers wide. It unfolds in orbit and starts catching starlight."
**Core idea:** one huge, thin sheet goes up and starts catching light — the first step of something enormous.
**Emotion:** pride and nerves → awe.

### Metaphor
| candidate | readable | moves | feeling | new | camera | total |
|---|---|---|---|---|---|---|
| physical: a folded origami sheet in a canister, fired up a launch rail, unfurling in orbit | 5 | 5 | 5 | 5 | 5 | 25 |
| scale shift: sheet edge-on is a hairline, face-on it covers a city | 5 | 4 | 4 | 4 | 4 | 21 |
| everyday mirror: a sail catching wind | 4 | 4 | 4 | 3 | 3 | 18 |
| living: a seed pod opening into a leaf | 3 | 4 | 4 | 4 | 3 | 18 |

**Chosen:** worm's-eye on a dusk ridge under a huge, soft, dim red sun. A launch rail angles into the sky with a capsule
canister on it; the lead stands at a small console, its cyan screen lighting her face. On "away" she slams the big launch
button; the canister fires up the rail. The camera tilts up with it into orbit: the canister splits; the mirror appears
**edge-on as a single glowing hairline** ("paper-thin"), rotates face-on and stretches wide (dashed scale bracket with
a tiny city silhouette for "a few km"), then **unfolds** in a cascade of panels (fold pattern opening outward), and red
starlight sweeps across it, every panel glinting, a thin beam of energy streaming back to the planet.
(Scale-shift candidate folded into the chosen one.)
**Hero:** the mirror (3D `ExtrudedPolygon` panels, matte gold-cream, `flatBands`) — mechanism beat "unfolds" (25.79 s).

### World
- Mode `lavaHeat`, shifted dim: sky `#2A0412 → #6A0E2E → #C21A3A`, sun disc `#FF9A5A → #B8122E`, ridge silhouettes
  `#2A0616` with `#FF6A3A` rim. Lead's teal suit is the complementary accent; console cyan `#34E8F5`.
  Orbit half switches the sky to near-black wine `#1A0410` with the red star as the only light.
- Camera: worm's-eye (tilt −6°), lead left third, rail rising right; low horizon → tilt-up into orbit (no horizon).
- Depth: farSky dim sun + dusk gradient · background far ridges · midground launch rail + console · subject lead (2D) /
  canister + mirror (3D) · foreground dark rock lip + cable coils bottom-left · overlayFx dust motes, launch sparks.

### Motion beats
| frame | anchor | event | helper |
|---|---|---|---|
| 984 | iris opens | camera still pulling back from the dive | push 0.3 → 0 |
| 1000 | "So today" | lead + console settle in (determined pose), rail lights Cascade up | KineticWrapper · Cascade |
| 1177 | LEAD "Okay" | talking gesture, lip-sync | useCharacterDrive |
| 1290 | LEAD "away!" (stressed) | palm slams button → squash, canister fires, dust ring, ponytail bounce, 1-beat camera kick | ELASTIC_SQUASH · ImpactBurst · impactReaction |
| 1335 | "It's paper-thin" | tilt-up follows canister to orbit; canister splits; hairline mirror glints | TACTILE_WEIGHT springTrack |
| 1440 | "a few kilometers wide" | mirror swings face-on and stretches; scale bracket pops | HEAVY_SLAM · SNAPPY_POP |
| 1547 | "It unfolds" | panels flip open in a 4-frame radial cascade | radialStagger · Kinetic3D |
| 1680 | "catching starlight" | red light sweep across panels, glints, beam to planet | emphasizeAt · Glow |
| 1767–1793 | pause after "starlight." | whip left | whipParallax 26 f |

### Character — speaking. Reason: dialogue + human experiencer ("you're launching"). Lead per approved sheet option.
Reactions: 1000 `determined` · 1177–1331 speaking (auto gestures, lip-sync) · 1335 `curious` (looking up, small in frame as
the camera leaves her) · exits frame bottom during tilt-up.

**Fingerprint:** `lavaHeat · worm's-eye · unfolding mirror on launch rail · left-third/low · whip(ember slabs)`
Ledger check: max shared with ledger = 0 · with S01 = 0 ✅

---

## S03 · Ten Thousand Years (1780–2344)

**Narration:** "Tomorrow, you'll launch another. And another. For the next ten thousand years. Now, that story is made up."
**Core idea:** patience at a cosmic scale — one mirror a day becomes a swarm — and then: this was a thought experiment.
**Emotion:** epic patience → playful rug-pull → curiosity.

### Metaphor
| candidate | readable | moves | feeling | new | camera | total |
|---|---|---|---|---|---|---|
| physical: top-down orbit map filling with mirror flecks, star dimming | 5 | 5 | 4 | 5 | 4 | 23 |
| scale shift: a calendar flip-book of 3.6 M pages | 4 | 4 | 3 | 4 | 3 | 18 |
| everyday mirror: tiles laid on a floor, one a day | 4 | 3 | 3 | 3 | 3 | 16 |
| "made up": the whole system sits inside a story bubble that pops back to a real sky | 5 | 5 | 5 | 5 | 5 | 25 |

**Chosen:** both, in sequence. Plan view of the system: red dwarf left of centre, planet on its dashed orbit, mirror 1
gliding on an inner orbit ring. "another" → mirror 2 pops into orbit; "and another" → mirror 3; then time-lapse: a counter
chip spins DAY 2 → YEAR 10,000 while hundreds of gold flecks cascade around concentric orbit rings and the star visibly
dims, a faint warm haze growing around it. "Now, that story is made up": everything freezes, colours drain to a lavender
sketch (orbits turn to pencil dashes), the camera pulls back to reveal the whole system has been inside a small glowing
**story orb** floating in a real, dark star field; the orb shrinks into one star among thousands.
**Hero:** the swarm ring / story orb (2D, dense detail) — mechanism beat "ten thousand years" (34.03 s).

### World
- Mode `voidNight`, cool shift: rings cyan `#34E8F5` at 30 %, mirrors gold `#FFE36A`, star `#FF5A1A`; sketch state
  lavender `#B3A4F5` on `#0C0A2A`.
- Camera: top-down map, slow push; hero centre-left; horizon none; ends in a long pull-out.
- Depth: farSky real star field (hidden behind map until the pull-out) · background plan-view grid at 10 % · midground
  orbit rings · subject star, planet, mirrors · foreground none (open, calm) · overlayFx counter chip + sparkle.

### Motion beats
| frame | anchor | event | helper |
|---|---|---|---|
| 1780 | whip lands | map settles from the whip | WhipContext |
| 1787 | "Tomorrow" | counter chip DAY 1 → DAY 2 | SNAPPY_POP |
| 1869 | "another" | mirror 2 pops into orbit | SNAPPY_POP · ImpactBurst small |
| 1941 | "and another" | mirror 3 | SNAPPY_POP |
| 2042 | "ten thousand" | time-lapse: rings fill, counter spins, star dims | radialStagger · Cascade 3 f |
| 2200 | "Now" | freeze + desaturate to sketch | springTrack on colour mix |
| 2233–2330 | "that story is made up" | pull-out reveals the story orb in a real sky | TACTILE_WEIGHT push −0.8 |
| 2310–2344+ | pause before "But in 2024" | orb → one survey star (matchMorph into Part 2) | matchMorph 32 f |

### Character — none. Reason: a cosmic time-lapse; the lead returns in Part 2 for "Wait. Actual aliens?".

**Fingerprint:** `voidNight · top-down map · mirror swarm ring → story orb · centre-left/none · matchMorph(story orb→survey star)`
Ledger check: shares with kit-showcase S2 = 1 (grammar) · with S01 = 1 (mode) · with S02 = 0 ✅

---

## Sound plan (Part 1)
- Music bed 1 "Distant Light" (code-composed): slow warm pad + soft pulse, starts under S01, lifts a step at "Mirror one,
  away", sustains through the unfold, thins to a single held note on "made up" so Part 2 can open fresh. Ducked under voice.
- SFX (subtle, from the free library): long whoosh on the pull-away · low boom on the star's arrival · soft clunk on the
  gauge · fizz/pop on the gauge cap · button press + launch rumble · paper unfold rustle · light chime on starlight ·
  quick ticks on the counter · a soft "rewind" swell on "made up".

---

## Part 2 arc (39.07 – 83.90 s · global 2344 – 5034 · comp `WarmStars-P2`)
Approved 2026-12-09 (storyboard page "Warm Stars Part 2"). Cut after "…right now." (0.24 s pause); Part 3 opens on the
lead's "So what if they're just not talking?" by match-morphing out of the dark ON AIR lamp.

| scene | frames (global) | seconds | emotion | world mode | camera grammar | exit |
|---|---|---|---|---|---|---|
| S04 Five Million Stars | 2344 – 3004 | 39.07 – 50.07 | curiosity → discovery | labViolet (orbit → lab) | orbital wide → tilt-down into lab wide | zDive(warm star on lab wall screen → station screen) |
| S05 Maybe Not | 2964 – 3898 | 49.40 – 64.97 | excitement → deflation → intrigue | magentaPlasma (station interior over Earth) | isometric cutaway | whip right (day slabs) |
| S06 Point a Giant Dish | 3872 – 5034 | 64.53 – 83.90 | familiar idea → the catch: silence | dayBloom → night | tracking side-scroll → rising pull-out | matchMorph(dark lamp) → Part 3 |

Check: modes labViolet → magentaPlasma → dayBloom · grammar never repeats · transitions zDive, whip, (matchMorph out).

### S04 · Five Million Stars
**Core idea:** a real survey of ~5 million stars turned up seven that look like the swarm story. **Metaphor (revised 2026-12-09 per user notes):**
a space telescope in Earth orbit looks at the sky; its data beams down and the camera drops into a big astronomy lab where
a team of three astronomers watches its live sky on a huge wall screen; a cyan sweep scans it while a counter rolls to
5,000,000; seven stars flare warm and the team reacts; a lavender ghost of the Part 1 swarm settles round the centre one.
The 5M → 7 *filter* is held back for ~7:30.
**Beats:** 0 orb → real star (in-scene match-morph) · 2387 "2024" chip · 2464 pull-back reveals dome · 2541 shutters slam
wider, 3 sweeps + counter · 2752 seven flare (4 f cascade), others dim (ripple) · 2858 ghost swarm · 2771→ push → zDive.
**Characters:** three astronomers (reacting, no lines): umber-skinned woman with curly hair + glasses (lab coat), tan man
with beard (lab coat), ginger man in a yellow sweater who points at the screen.
**Fingerprint:** `labViolet · orbital wide → lab wide · orbit telescope + lab wall screen · centre/low · zDive(warm star on wall screen)`

### S05 · Maybe Not
**Core idea:** probably not aliens, but how we found them, what they are and what they'd see of us is a stranger story.
**Metaphor (revised again 2026-12-09, user: "a station must be big cylindrical canisters"):** a space station of big
cylindrical modules (main module + node + modules leaving up, up-left and right, truss with blue solar wings, radiators)
drifting slowly over Earth; the main module is sliced open between two ring cuts so we see the lead floating inside,
with the dial and the wall screen on the curved back wall (props/station.tsx). Rejected: the two-wall iso room (it read as
two walls floating in space, not a station). On the back wall: the warm star on the wall screen; an "ALIENS?" dial whose needle is the
narrator's tone; three story cards pop out of the screen and stack into one.
**Beats:** 2997 lead jumps (shocked), speaks; 3098 needle slams YES + sparks · 3150 → MAYBE, 3241 → NO, lead deflates ·
3329 / 3430 / 3531 cards pop · 3733 cards stack, needle wobbles, seal slams · whip right.
**Character:** lead (option C), speaking "Wait. Actual aliens?", then reacting (sad → sheepish → curious → thinking).
**Fingerprint:** `magentaPlasma · isometric cutaway · station module over Earth + ALIENS? dial · left-third/mid · whip(day slabs)`

### S06 · Point a Giant Dish
**Core idea:** we've listened by radio since 1960, but a message only works if someone is sending one to us right now.
**Metaphor:** a sunny valley; a giant dish slams up, swivels, listens; the camera trucks along one dish per decade, all
static; on the catch it rises into night to a far world whose ON AIR lamp is dark; the path "to us" lights up empty and
the signal goes flat.
**Beats:** 3896 "?" bubble · 4213 dish slams up (dust, trees shiver) · 4274 swivel · 4394 listening rings + SIGNAL readout
· 4490 truck 1960 → Today · 4643 stop kick, static freezes · 4677 rise + zoom out · 4912 path draws · 4965 NOW, flat line ·
push in on the lamp.
**Character:** none.
**Fingerprint:** `dayBloom · tracking side-scroll · dish row → silent transmitter · left-third/low · matchMorph(dark lamp)`

## Sound plan (Part 2)
Music bed 2 "Survey" (`scripts/compose-warm-stars-audio-p2.mjs` → music-p2.wav): Part 1's held A fades; curious plucked
arpeggio under the scan; seven bells on "found seven"; brassy stab under "Actual aliens?"; descending plucks on "maybe
not… probably not"; G minor(maj7) mystery turn on "stranger story"; sparse D pulse in the valley; one low note after the
catch, near-silence on "right now". SFX: scan sweeps, counter ticks, seven pings, dive/whip whooshes, landing, dial click,
card pops, dish boom, servo hum, radio static, stop click, path ping, lamp switch click.

---

## Part 3 arc (83.90 – 116.48 s · global 5034 – 6989 · comp `WarmStars-P3`) — storyboard, awaiting approval
Part 2 approved final 2026-12-09 (draft 2). Part 3 is 32.6 s: the next clean pauses are mid-Dyson (125.1) or 137.8 (54 s),
so this cut keeps the whole "heat" chapter; Part 4 = Dyson + sci-fi + "who would ever need that much power?" (~40 s).
User rule: every scene with the lead is set in her **home lab** (one persistent set, reused with new angles).

| scene | frames (global) | seconds | emotion | world mode | camera grammar | exit |
|---|---|---|---|---|---|---|
| S07 Not Talking | 5034 – ~5465 | 83.90 – 91.08 | wistful → spark of an idea | labViolet, amber lamp shift | eye-level medium, slow push | zDive(thermal camera screen) |
| S08 Can't Hide | ~5445 – ~6410 | 90.75 – 106.83 | discovery → playful | lavaHeat as thermal ramp | through-frame POV (thermal viewfinder) | matchMorph(her warm glow → glowing window) |
| S09 The Bigger It Glows | ~6395 – 6989 | 106.58 – 116.48 | scale-up → wonder | voidNight + thermal overlay | rising pull-out → split-plane (sliding IR lens) | hold on infrared Earth → Part 4 |

- **S07:** P2's dark ON AIR lamp morphs into the dark SIGNAL light on her desk radio; pull back: her home lab at night
  (round window onto the city, whiteboard with the seven stars circled, dog asleep in a basket, ticking 3D printer, steaming
  mug, laptop, phone). Headphones down: "So what if they're just… not talking?"; on "can't hide" she grabs a handheld
  thermal camera; on "Their heat" lifts it to us, click → dive into its screen.
- **S08:** the same room through the thermal camera (indigo cold → magenta → orange → yellow hot), temperature bar + crosshair.
  Rule chip ENERGY → HEAT · "machine" printer motor · "city" window · "living thing" dog · heat ripples on "leaking" ·
  "never disappears": bead socket → cable → laptop → equal warm wisp (IN = OUT) · phone · laptop · "You get warm": she
  flips to selfie, her silhouette is the hottest thing in the room, awkward wave.
- **S09:** her glow morphs into the window; one continuous rise: thermal city → city grows (time-lapse) → Earth's night side
  glowing. "Not in light you can see": a glass IR lens slides off (ordinary dark Earth); "In infrared": it slides back, Earth
  blazes; spectrum strip, marker slides past red into INFRARED; "Heat light": one warm pulse, hold.

Fingerprints: S07 `labViolet · eye-level medium push · home lab desk + dark receiver light · right-third/mid · zDive(thermal camera screen)`
· S08 `lavaHeat · through-frame POV · thermal viewfinder sweep of the lab · moving-centre/mid · matchMorph(warm glow→window)`
· S09 `voidNight · rising pull-out → split-plane · glowing Earth under a sliding IR lens · low-centre/curved · hold(IR glow)`
Ledger: S07 shares 1 with S04 (mode) · S08 shares 1 with S02 (mode) · S09 shares 1 with S03 (mode), ≤ 1 with S06–S08 ✅
Sound: bed 3 "Warm Signal" (soft keys + receiver static in the lab; warm swell + camera click on "Their heat"; pizzicato
steps for phone / laptop / you, tiny sting on the wave; pad opens on the pull-out; warm chord on "heat light").

## Part 4 arc (116.48 – 156.92 s · global 6989 – 9415 · comp `WarmStars-P4`) — built directly (user: no storyboard review)
Part 3 approved 2026-12-09. Cut at the 0.39 s pause after "…that much power?" (156.72 → 157.11).
Through-line: an **idea on paper (1960) → made real in space → traced back to a 1937 novel → her question about the seven stars**.
A visual motif carries it: the **dashed ring** Dyson pencils round the star becomes the collectors' orbit, then the warm rings
she imagines round the seven circled stars on her whiteboard.

| scene | frames (global) | seconds | emotion | world mode | camera grammar | exit |
|---|---|---|---|---|---|---|
| S10 A Wild Idea | 6989 – 7752 | 116.48 – 129.20 | nostalgic → spark | lavaHeat (sepia lamp shift) | tabletop pull-back → page slam, macro on paper | zDive(pencil star) |
| S11 Surround the Star | 7716 – 8306 | 128.60 – 138.43 | awe → warm reveal | voidNight (solar gold) | orbital wide pull-out | matchMorph(IR ball → book-cover star) |
| S12 From Sci-Fi | 8274 – 9415 | 137.90 – 156.92 | amused → curious, open question | labViolet | cover insert → medium → rising push to whiteboard | hold on the whiteboard → Part 5 |

Self-critique (rounds, rejected versions in brackets):
- **S10** [a lecture-hall chalkboard: reads "physicist" but loses "short paper"; a journal page floating in a void: cold, no
  year] → a 1960 study at night. Typewriter, globe, slide rule, calendar make "1960" readable in a second; the paper is
  literally the hero. The IR Earth cools into a desk globe with the **same continents**, so Part 3 → 4 is one continuous
  object. No face for Dyson (a real person): only tweed cuffs and hands. Round 2 fix: byline text is unreadable at front-view
  size → name chip on "physicist"; page slams to full frame before the sketch so pencil lines read. Round 3: the sketch needed
  a hand → a pencil follows every stroke tip (no lines appearing by themselves).
- **S11** [reuse Part 1's red-star mirrors: would spend the later "back to our alien engineer" payoff; a solid shell: wrong,
  the script later explains shells fail] → a sun-like star with tilted orbit rings of separate collectors, same gold-panel
  language as Part 1's mirrors. Back-half panels show their lit face, front-half their dark back: reads as 3D and as
  "catching light". The infrared glow uses Part 3's single heat code, revealed as a sweep from the star.
- **S12** [a library or bookshop: breaks the home-lab rule; a window push: repeats S09] → her home lab, reading the old novel
  (a found object fits a curious hobbyist). "Not a lab" is a struck-out LAB tag, so the gag never contradicts her lab set.
  "It happens more than you'd think" = two retro idea cards landing on her real phone and laptop. Ends on her whiteboard:
  the seven stars from Part 2 get warm swarm rings + ⚡? — physically sets up Part 5's ranking of civilizations "by energy",
  which can be drawn on the same board.

Fingerprints: see layout-ledger (S10 lavaHeat · tabletop pull-back → page slam · S11 voidNight · orbital wide · S12 labViolet ·
insert → medium → board push). S10 vs S08 share mode only; S11 vs S09 share mode only; S12 vs S07 share mode + set (rule).
Sound: bed 4 "Paper Sun" (warm keys + clockwork pizzicato for typing/sketching; bell spark on "idea"; shimmer as collectors
lock in; warm chord on "infrared glow"; home-lab keys; unresolved suspended chord + rising bells on the question).
Part 5 should open on the whiteboard (lightning bolt + "?"; seven warm-ringed stars) for "In 1964, a Soviet astronomer…".

## Part 5 arc (156.92 – 198.20 s · global 9415 – 11892 · comp `WarmStars-P5`) — built directly (user: no storyboard review)
Part 4 approved 2026-12-09. Cut in the 0.51 s pause after the lead's "Wasteful." (197.95 → 198.46); Part 6 opens in her
home lab on "And where are we? Carl Sagan…" (S16's set continues).
Through-line: **a ranking**. Her whiteboard's ⚡? becomes a 1964 rank board that settles on ENERGY ⚡ → the ranks become a
podium whose steps grow absurdly (I · II · III) → our own Sun's output, almost all of it wasted → her deadpan "Wasteful."

| scene | frames (global) | seconds | emotion | world mode | camera grammar | exit |
|---|---|---|---|---|---|---|
| S13 Rank by Energy | 9415 – 10204 | 156.92 – 170.07 | wintry curiosity → comic rejection → punch | voidNight (snow blue) → phosphor-teal room | pull-back from a lit window → push through it (through-frame) | zDive(⚡ tile) |
| S14 Three Types | 10168 – 11023 | 169.47 – 183.72 | escalation → awe at scale | magentaPlasma (stage) | worm's-eye tilt-up after rising steps → huge pull-back | whip(left, solar slabs) |
| S15 Flies Off | 10995 – 11800 | 183.25 – 196.67 | grandeur → smallness → loss | lavaHeat (solar fire) | ride-along with the light → big pull-back | matchMorph(Earth speck → her lab window) |
| S16 Wasteful | 11768 – 11892 (→ Part 6) | 196.13 – 198.20 | deadpan sigh | labViolet | window insert → pull-back to medium | (continues in Part 6) |

Self-critique (rounds, rejected versions in brackets):
- **S13** [a 1964 chalkboard with a hand writing the ranking: repeats S10's hand-on-paper; a podium straight away: loses
  the "not by art, kindness, follower count" joke] → a mechanical split-flap board (period-true, tactile, clacks): the
  criterion flaps ART → KINDNESS → FOLLOWERS, each stamped ✗, then a hand slams the lever: ENERGY ⚡, ranks I · II · III,
  golden bars. Round 2: "1964 / Soviet / astronomer" needs a place → a snowy radio observatory at night (no flags or
  stereotypes; Kardashev never shown, only a wool sleeve on the lever). Round 3: Part 4 ends on her whiteboard → the board
  becomes the observatory's lit window, and the camera later pushes back through that same window (round trip).
  Round 4 (stills): ✗ must sit on the word, not the empty tiles; the final push must keep I · II · III in view.
- **S14** [a powers-of-ten zoom-out planet → star → galaxy: repeats S09's rising pull-out and puts 3 space scenes in a
  row] → the ranking literally becomes a podium on a stage. Heights grow absurdly so "the jumps are enormous" is a camera
  move, not a caption: the camera races up step III past the curtains into starry space, then pulls back to show tiny I,
  big II, colossal III with × 2 billion and × 100 billion arrows (Type I ≈ 2×10¹⁷ W, II ≈ 4×10²⁶ W, III ≈ 10³⁷ W).
  Each step's prop restates its type: a planet tiled with collectors catching its sun's beams, a star wrapped in collectors
  (Part 1/4 language), a galaxy whose stars turn warm.
- **S15** [Sun centre + Earth dot + fraction text: static, numbers do the work; a pouring-tap metaphor: mixes images] →
  ride along with the light: it pours off the Sun in every direction; we travel with it to a speck of Earth where only the
  few lanes that meet its disc stop; pull back and nearly everything streams off the frame. Required number shown:
  ≈ 4 × 10²⁶ W. Wide shot labels Earth (ring + chip) so the morph into her window reads.
- **S16** [her lamp-off gag: the lamp is out of her reach in the persistent set] → she has been looking up at the night
  sky, sighs (shoulders up, down, a breath puff) and deadpans the word; slow head shake. Home-lab rule kept; whiteboard
  still carries Part 4's rings, ⚡ and ?.

Fingerprints: S13 `voidNight · pull-back → through-window push · 1964 snow observatory + split-flap rank board · left-third → centre/none · zDive(⚡ tile)`
· S14 `magentaPlasma · worm's-eye tilt-up → huge pull-back · stage podium of three types · centre → left-centre/low · whip(solar slabs)`
· S15 `lavaHeat · ride-along with light → pull-back · boiling Sun + light lanes + speck Earth · left-third → right/none · matchMorph(Earth→window)`
· S16 `labViolet · window insert → medium · home lab, sigh at the desk · centre/mid · continues (Part 6)`.
S14 shares grammar family with S02 (worm's-eye, 12 scenes back); S16 shares mode + set with S12 (home-lab rule).
Sound: bed 5 "Ranked" (`scripts/compose-warm-stars-audio-p5.mjs`): cold pad + music-box line in the snow; ticking plucks
under the flaps; brassy stab + bells on "energy"; one chord stab + timpani per type, each a step higher; riser to the
galaxy; low hit on "enormous"; warm swell + pouring shimmer for the Sun; one small pluck for Earth's catch; receding
high bells on "flies off into space"; two deflating notes after "Wasteful." SFX: wind, flap clatter, stamp, lever,
spotlight switches, step booms, ticks, riser, whooshes, roar, ping, swell, glass.

## Part 6 arc (198.20 – 240.52 s · global 11892 – 14431 · comp `WarmStars-P6`) — built directly (user: no storyboard review)
Part 5 approved 2026-12-09. Cut in the 0.53 s pause after "…you need billions more." (240.27 → 240.78); Part 7 opens on
"So you look around your solar system for raw material…" and can push through her window into the alien system.
Through-line: **a measurement**. Where are we on the scale? (a tape measure) → how far is the next mark really? (one bulb
vs 500) → and the one after that? (a star) → so how would anyone do it? Back to the alien engineer, in her own lab.
S17 starts exactly on S16's last frame: it replays S16's camera and pose keys shifted by −124 frames (exported from S16).

| scene | frames (global) | seconds | emotion | world mode | camera grammar | exit |
|---|---|---|---|---|---|---|
| S17 In-Between Scores | 11892 – 12836 | 198.20 – 213.93 | curiosity → "nearly!" → indignant → shock | labViolet | medium → tabletop push → medium-close | zDive(Earth bead at 0.73) |
| S18 Five Hundred Bulbs | 12796 – 13992 | 213.27 – 233.20 | pride → humbled → awe → question | voidNight | tiny-planet close-up → log pull-back ×2 → push to star | matchMorph(star → red star in her window) |
| S19 Me Again | 13960 – 14431 (→ Part 7) | 232.67 – 240.52 | double-take → resigned grin → wide-eyed | labViolet, crimson window light | window insert → lateral pan, two-plane rack focus | (continues in Part 7) |

Self-critique (rounds, rejected versions in brackets):
- **S17** [her whiteboard with a drawn scale: the board was the hero of S12 and S13 already; a fuel gauge on her radio: reads
  "where are we" but can't show "not even close"] → a chunky tape measure (tactile, belongs on a hobbyist's desk). "In-between
  scores" are literally the ticks between 0 and I; an Earth bead slides to 0.73 and looks a finger's width from I, which makes
  her "Hold on…" natural. "Not even close" is physical: the I end snaps away off-frame — the scale is logarithmic, the last
  0.27 is ×500. Round 2 (stills): the foreground leaves hid the I end → they swing out as the camera goes to the tape.
- **S18** [Earth's night lights rising into a bar: S09 and S15 already used a glowing / speck Earth; a jar of energy: watts are
  a rate, a jar is a stock] → a bulb: power you *use* is light. A tiny planet's plant, traffic and phones feed one bulb
  ("together", ≈ 20 trillion W); the pull-back makes it one socket of a 25 × 20 board, the 499 others light in a ripple from
  ours (× 500) and go dark again ("that far away"). A second pull-back leaves the board a speck by a star with dashed, unbuilt
  collectors (Type II?). The star cooling to red = "back to our alien engineer". Round 2 (stills): × 500 chip and board
  header fit inside frame; the wide shot's "type I" label sits under the board so it doesn't stack on "us".
- **S19** [cutting back to Part 1's launch ridge: breaks the home-lab rule] → the same lab, but the window now shows the alien
  world (red dwarf, dome skyline, her first gold mirrors): the "imagine" device, so she *is* the engineer without leaving home.
  Two-plane rack focus gives "Me again?" a close double-take, then hands the eye back to the window for "your mirrors work"
  (they glint one by one) and "billions more" (the sky fills with dotted outlines of the swarm to build). Round 2 (stills):
  her line used the generic talking arm → her own hand-to-chest "me?"; the pan waits for the morph to land.

Fingerprints: see layout-ledger (S17 labViolet · tabletop push · tape measure · S18 voidNight · log pull-back · 500 bulbs ·
S19 labViolet · two-plane rack focus · alien window). S17/S19 share mode + set with S16 (home-lab rule), never their grammar.
Sound: bed 6 "Scale" (`scripts/compose-warm-stars-audio-p6.mjs`): soft lab keys; nine climbing bells for the decimals; a
hopeful sus chord on 0.73; a comic slide-whistle on "not even close"; three plucks for plant · car · phone; a warm swell when
the bulb lights; a fast shimmer as 499 bulbs light; falling bells for "that far away"; a suspended chord for Type II; A minor
for the alien world; question/answer plucks for "Me again?" / "You again."; seven glint bells; a widening pad into Part 7.
SFX: case thud, tape zip, hook click, ticks, bead pop, ding, slide whistle, bulb switch + hum, whooshes, chime, boom, swell, glass, pings.

## Part 7 arc (240.52 – 283.88 s · global 14431 – 17033 · comp `WarmStars-P7`) — built directly (user: no storyboard review)
Part 6 approved 2026-12-09. Cut in the 0.74 s pause after "…crashes into the star it's wrapped around." (283.51 → 284.25);
Part 8 opens on "So you build a swarm. Countless separate collectors…" — the shards of S23 can become the collectors.
Through-line: **an engineer's plan, then its execution, then the tempting wrong design**. Her window → her solar system →
the planet she picks → the self-copying factory that eats it (2⁴⁰) → the solid shell everyone pictures, and why it fails.
S19 keeps running for a beat (same component, `Sequence from={-S19.duration}`), so Part 7 starts on Part 6's last frame.

| scene | frames (global) | seconds | emotion | world mode | camera grammar | exit |
|---|---|---|---|---|---|---|
| S19 tail | 14431 – 14527 | 240.52 – 242.12 | wide-eyed | labViolet | (S19's push continues) | zDive(red star in her window) |
| S20 Raw Material | 14487 – 15040 | 241.45 – 250.67 | shopping → decision → bold plan | voidNight (crimson) | emerge from the star → orbital survey wide → push onto the planet | whip(up, crimson slabs) |
| S21 The Whole Planet | 15012 – 15290 | 250.20 – 254.83 | alarm → gulp → resigned nod | labViolet (dusk outside) | exterior reverse angle through her window, slow push to the glass | zDive(planet reflected in the glass) |
| S22 Double It | 15250 – 16156 | 254.17 – 269.27 | busy, cheerful → exponential awe | lavaHeat (dark forge) | surface side-view tracking → stepped log pull-back to orbit | matchMorph(star → star) |
| S23 Bad Idea | 16124 – 17033 (→ Part 8) | 268.73 – 283.88 | "obvious!" → rejection → slow dread → crash | magentaPlasma | front view → cutaway section, dolly toward the closing gap | (continues in Part 8) |

Self-critique (rounds, rejected versions in brackets):
- **S20** [a planet catalogue on her laptop: flat, and it would compete with the window device; a narrator map with labels:
  no "looking around"] → we dive through her window into the red star and come out over her own system (Part 1's red dwarf,
  her seven gold mirrors, home world, belt, ringed giant): "look around" is a survey reticle hopping between bodies, with
  quick ✗ verdicts (just gas · that's home), so "raw material" is a choice, not a label. The lock and push onto the inner
  planet make "close to your star" visible (the star's limb fills the left third). Round 2: "you take it apart" can't
  actually happen yet (S22 shows how) → it is her **exploded-view plan**, teal line art lifting off the real planet.
- **S21** [another front shot at her desk: S19 just did it; a window insert: S16/S19 again] → the **reverse angle**: outside
  her house on the alien world, looking in through her lab window. New grammar, home-lab rule kept, and the glass reflects
  the sky (red star + the little planet), which gives the next transition a real object to dive into. Her own "whoa" hands
  on the line; the narrator's deadpan answer gets a gulp and a slow nod.
- **S22** [a factory flow-chart: abstract; a chessboard of rice grains: borrowed metaphor, and S18 just used a grid
  pull-back] → a tiny planet diorama under a huge red sun: haulers, drill pit, dome factory, launch rail flinging folded gold
  mirrors (Part 1/S02's mirror language), a new robot popping out to build the next dome. The camera *is* the doubling:
  each pull-back shows twice as many domes; then the planet whole ("1 factory" — the others dim), a 40-tick bar races, lights
  multiply over the face while the planet is eaten and a stream of mirrors spirals into a gold band round the star.
  Number shown: 2⁴⁰ = 1,099,511,627,776 ("over a trillion").
- **S23** [her whiteboard sketch of a shell: too small for "giant"; a shell drawn in perspective only: the drift is
  unreadable] → a real clamshell slams shut round the star (CLANG), a red ✗ on "bad idea", then the front half lifts away
  into a **cross-section ring** with two centre markers (star + / shell ○). A pebble taps it, the ring slides (accelerating —
  nothing pulls it back) while a gap meter shrinks, contact, cracks, shatter. The shards drifting outward are the honest
  hand-off to Part 8's "so you build a swarm".

Fingerprints: S20 `voidNight · emerge → survey wide → push onto planet · alien system survey + exploded-view plan · moving reticle → right-third/none · whip(crimson slabs)`
· S21 `labViolet · exterior reverse angle through glass · her lab seen from outside, sky reflected · left-centre/low · zDive(reflected planet)`
· S22 `lavaHeat · surface side-view tracking → stepped log pull-back · self-copying factory line → planet eaten into a mirror band · centre → right/curved · matchMorph(star)`
· S23 `magentaPlasma · front view → cutaway section dolly · clamshell shell → drifting ring → shards · centre/none · continues (Part 8)`.
S20 shares mode with S18; S21 shares mode with S19 (home-lab rule), nothing else; S22, S23 share nothing with S19–S21.
Sound: bed 7 "Forge" (`scripts/compose-warm-stars-audio-p7.mjs`): A-minor survey pad + scanning bells, a gold lock bell,
three plucks for small · rocky · close, a falling crack for the plan; a hanging question / deadpan answer for her line; a
thumping factory groove whose ostinato doubles in density; 40 rising plucks that speed up; a bright chord on the trillion;
then a low ominous pad, a diminished stab on "bad idea", accelerating ticks during the drift, and falling bells for the
shards. SFX: whooshes, scan, ding, pops, servo, rail zaps, ticks, riser, chime, clang, buzzer, tink, boom, roar, shatter.

## Part 8 arc (283.88 – 329.90 s · global 17033 – 19794 · comp `WarmStars-P8`) — built directly (user: no storyboard review)
Part 7 approved 2026-12-09. Cut in the 0.55 s pause after "…a wavelength of about 10 micrometers." (329.63 → 330.18);
Part 9 opens on "And here's the fun part: you glow at almost exactly that wavelength too" — the 10 µm peak can morph
into her thermal camera / her own glow (Part 3's language), then her line "So an alien megastructure would glow like me…".
Through-line: **the right design, its reward, and its fingerprint**. The shell's shards become the swarm → years later it
fills her sky → her world is powered → but seen from far away the star is too dim → because every collector turns the
light into room-temperature heat → which glows at 10 µm.
S24 starts on S23's last frame: it replays S23's camera, roll and shard maths (`shardAt` in props/shell.tsx, t = frame + 93).

| scene | frames (global) | seconds | emotion | world mode | camera grammar | exit |
|---|---|---|---|---|---|---|
| S24 Cloud of Moths | 17033 – 17925 | 283.88 – 298.75 | relief → wonder → playful → awe | magentaPlasma | slow pull-back round the star → descent to her horizon | zDive(her lit lab window on the horizon) |
| S25 Powered for Good | 17895 – 18339 | 298.25 – 305.65 | contentment → joy → a flicker of doubt | labViolet (warm) | crane down from the window to her → rise back to the star | matchMorph(her window's star → a far dim dot) |
| S26 Too Dim | 18311 – 18894 | 305.18 – 314.90 | puzzlement → explanation → verdict | voidNight | far-away telescope eyepiece POV + magnifier callout | zDive(the magnifier) |
| S27 Room-Temperature Glow | 18860 – 19794 (→ Part 9) | 314.33 – 329.90 | curiosity → "not scorching" gag → discovery | lavaHeat | macro on one collector → pull-back and down into a graph | (continues in Part 9) |

Self-critique (rounds, rejected versions in brackets):
- **S24** [a fresh swarm built from nothing: throws away the shell's shards Part 7 left drifting; S11's 14-ring swarm again:
  repeats Part 4] → the shards themselves pop into gold two-wing collectors and swing onto orbits of their own (the point:
  separate, each free), the orbits draw on "each in its own orbit". The simile is shown, briefly and literally: a wax candle
  rises under the star, the star becomes its flame, the collectors flutter — then it sinks as the years run. "Covers a big
  piece of the sky" needs a sky: the camera drops to her horizon (domes, windows lighting up) under a swarm-filled sky, and
  her own lit window gives the dive a real object.
- **S25** [narrator over the space wide: "your world is bright, warm" needs a person to feel it; a new location: breaks
  the home-lab rule] → her lab (S19's set) with S19's dotted outlines now solid gold, wider orbits filled. The beats are
  physical: lights pop on (bright), she leans back eyes half closed in a warm wash (warm), fists up as a battery fills
  (powered), ∞ slams onto it (for good). New grammar for the set: a crane from the window down to her and back up, ending on
  S19's exact window framing so the morph source is the same star.
- **S26** [a brightness graph: abstract, nobody is "far away"; S11's IR sweep: Part 4 already did the whole-swarm heat view]
  → a stranger's telescope eyepiece: her star is just one dot among ordinary neighbours. "Strange?" first, the reason
  second (a magnifier bubble: short colourful visible waves leaving the star, most stopped by collectors in sparks, a few
  escaping), the verdict last (the dot fades inside a dashed "should be" ring, the VISIBLE bar drains, TOO DIM).
- **S27** [a thermometer alone: says "warm" but not "infrared 10 µm"; a spectrum strip like S09: no peak, no number] → one
  collector up close: short waves in on the gold face, gold pulses down a cable (energy used), long lazy waves out the back
  (heat) — wavelength becomes visible as wave length. A kelvin thermometer does the "not scorching" gag (shoots to 1500 K, ✗,
  drops to ~300 K, a band for "a few hundred"). Then the camera drops onto a log wavelength axis: a faint dashed starlight
  curve near 1 µm and the warm ~300 K curve rising over the infrared, its peak lit with a dashed drop to 10 (Wien:
  2898 µm·K / 300 K ≈ 9.7 µm). Round 2 (stills): the chip's uppercase turned "µm" into "MM" → no uppercase on that chip; a
  narrow gold slab read as a pillar → a broad sail face with cells; thermometer band hid "room temp" → outlined band, chip
  below the bulb; the thermometer fades before the final framing so the 10 µm peak is the one focal point.

Fingerprints: S24 `magentaPlasma · slow pull-back → descent to a horizon · shards → collectors on their own orbits, candle, time-lapse swarm over domes · centre → upper-centre/curved · zDive(her lit window)`
· S25 `labViolet · crane down from the window and back up · home lab, filled swarm sky, lights + battery ∞ · right-third → centre/mid · matchMorph(window star → far dot)`
· S26 `voidNight · telescope eyepiece POV + magnifier callout · dim dot among neighbours, swarm catching visible waves, VISIBLE bar · centre/none · zDive(magnifier)`
· S27 `lavaHeat · macro on one collector → pull-back down into a graph · sail collector, heat waves, kelvin thermometer, glow curve peaking at 10 µm · left-third → centre/low · continues (Part 9)`.
S24 shares mode with S23 only; S25 shares mode + set with S19/S21 (home-lab rule), never their grammar; S26, S27 share nothing with S24/S25.
Sound: bed 8 "Moths" (`scripts/compose-warm-stars-audio-p8.mjs`): from the shell's A minor into open F; fluttering high
plucks for the moths; a warm C chord + bell for the candle; a speeding arpeggio for the thousands of years; a wide swell as
the swarm fills the sky; warm C with a bright lift on "powered" and a bell on "for good"; a thin E-sus for "far away"; a
cold high pad, a tritone bell on "strange", falling plucks as it dims; a low warm pad for heat, a rising run to "scorching"
and a let-down, a settled F for room temperature, then a slow climb that blooms on "10 micrometers". SFX: whooshes, pops,
ticks, flutter (new), swell, riser, chime, ping, glass, switch, hum, scan, tink, slide, stamp, buzzer, ding.

## Part 9 arc (329.90 – 369.60 s · global 19794 – 22176 · comp `WarmStars-P9`) — built directly (user: no storyboard review)
Part 8 approved 2026-12-09. Cut in the 0.40 s pause after "…a space telescope called IRAS mapped the infrared sky."
(369.41 → 369.81); Part 10 opens on "Years later, one researcher went through about a quarter of a million of its
sources…" — the IRAS map's dots are those sources (and the fingerprint card in the corner is what he was looking for).
Through-line: **you share the swarm's glow → so a swarm is a star with a fever → that's the fingerprint → the hunt begins**.
S27 keeps running as the tail (`Sequence from={-P8.S27.duration}`), so Part 9 starts on Part 8's last frame.

| scene | frames (global) | seconds | emotion | world mode | camera grammar | exit |
|---|---|---|---|---|---|---|
| S27 tail | 19794 – 20148 | 329.90 – 335.80 | playful → "no way" | lavaHeat | (S27's graph) lean into the peak | matchMorph(lavender "you" hump → her glowing bust) |
| S28 Like Me? | 20118 – 20654 | 335.30 – 344.23 | laugh → delight → cosy | labViolet (warm accents) | morph arrival close → stepped pull-back to a three-glow medium | whip(up, heat-colour slabs) |
| S29 A Star With a Fever | 20628 – 21510 | 343.80 – 358.50 | sci-fi glamour → deflation → diagnosis | magentaPlasma | the frame becomes the camera (HUD clamps) → IR wipe → pull-back to one star | matchMorph(fever halo → fingerprint) |
| S30 The Fingerprint | 21478 – 22176 (→ Part 10) | 357.97 – 369.60 | "that's it" → patient hunt → history | voidNight | morph-landing insert → card to the corner → search hops + decades rail → IRAS slam, map paints | (continues in Part 10) |

Self-critique (rounds, rejected versions in brackets):
- **S27 tail** [cut straight to her: loses the "almost exactly" — the claim is a comparison, and the graph is already on
  screen; a person icon on the axis: abstract] → keep S27's graph and add a second, lavender curve for a ~310 K body: it
  rises and peaks at ≈ 9.4 µm, a hair from the swarm's 10 µm (Wien 2898 / 310). Lavender = her top, so the next move —
  the lavender hump morphing into her silhouette — reads as "this curve is you".
- **S28** [the graph pulled back out of her laptop screen: the laptop faces her, so it needs a reverse angle and a back-view
  rig; a thermal-viewfinder tour of the room: S08 did exactly that] → front view of her lab, back to the night-city window
  of Part 3 (she is "you" here, not the alien engineer). She glows (a warm outline glow + heat ripples, with one chip: "all glow at ≈ 10 µm"). Her line gets her own gestures: she looks down at
  her glowing self, laughs, lifts a tiny swarm on her palm ("an alien megastructure… would glow"), hand to chest ("like
  me?"). The narrator's list is a cascade of three glows: her, her dog popping up beside her chair with paws on the desk
  (the dog lived only in thermal in S08; now in colour), and the coffee mug she is holding (hottest, steaming). Round 2:
  hands at desk height are hidden by the radio and laptop (they sit between us and her) → mug at chin height, palm raised
  above the laptop line, dog in the gap right of her shoulder. Round 3 (stills): wavy rays off her head read as hair/noodles → heat **ripples** pulsing out behind each glower (Part 3's heat language) plus a glow hugging her outline; the long raised reach → a waiter's palm (elbow out, forearm up); chip moved off the whiteboard to the bare wall above her.
- **S29** [her thermal camera pointed out of her window: a handheld can't see a swarm 1,000 light-years away; S26's
  eyepiece again: same grammar two scenes back; a doctor-and-patient star with a face: breaks the toy-machine style] →
  the swarm as people picture it (gold rings, glints, blinking beacons, a sweep of light), then the frame itself becomes
  the infrared camera: HUD brackets slam on, IR badge, warm-up bar. On "wouldn't" the infrared image wipes down the frame
  — the glitter simply isn't in it, only heat bands — and the camera pulls back to one star. "Fever" is literal hospital
  language: a fever thermometer shoots red, the HUD flashes FEVER, the halo throbs. "Too dim / warm glow it shouldn't
  have" are two vital signs (VISIBLE under its mark, INFRARED far over), plus the core shrinking inside a dashed "normal"
  ring and the halo swelling. Round 2 (stills): the rings read as a bead necklace → four denser rings of bigger collectors, brighter glints, a gold haze; the heat bands were lumpy → rounder.
- **S30** [a spectrum with a dip and a bump: correct but abstract, and the video already spent S27 on graphs; a detective
  wall with red string: too much new set for 4 s] → the fever halo's heat bands become fingerprint ridges round the star
  (same shape language, so "that's the fingerprint" is seen as a transformation, not a cut-in), on an evidence card with
  "too dim · too warm". The card flies to the corner and stays: it is what every later search looks for. "Hunting" is a
  reticle hopping star to star leaving ✗s; "decades" a rail 1980s → 2020s; "1980s" lights; IRAS (cylinder telescope, angled
  sunshade, gold-foil bus, tall solar panel) slams in over Earth's limb with "IRAS · 1983"; on "mapped the infrared sky" it
  swings aside and its scan line paints the all-sky oval — Milky Way blazing, the zodiacal S, hundreds of sources.

Fingerprints: S28 `labViolet · morph arrival close → stepped pull-back to a three-glow medium · her + dog + coffee glowing with heat ripples, palm swarm · centre → centre-right triad/mid · whip(up)`
· S29 `magentaPlasma · frame-becomes-camera HUD clamp → IR wipe → pull-back to one star · glittering swarm → feverish heat-band star, fever thermometer, VISIBLE/INFRARED vitals · centre/none · matchMorph(fever halo → fingerprint)`
· S30 `voidNight · insert → card to corner → search hops + decades rail → satellite slam with a map painting behind · fingerprint card, IRAS over Earth's limb, all-sky infrared oval · centre → right-low/curved · continues (Part 10)`.
S28 shares mode + set with S25 (home-lab rule), never its grammar; S29, S30 share nothing with S26–S28 beyond a mode.
Sound: bed 9 "Fever" (`scripts/compose-warm-stars-audio-p9.mjs`): Part 8's bloom chord, a little hop for "the fun part",
a lavender bell and a near-unison pair of bells for "almost exactly"; a light bouncing C under her laugh, a rising
question on "like me?", one warm pluck each for you · dog · coffee; a glittering high arpeggio that thins out on
"wouldn't", a low warm pad for infrared, soft pulse thumps and a tritone bell for the fever, falling plucks for "too dim"
and a rising run for the warm glow; then a walking low line for the hunt and a retro square-wave arpeggio for the 1980s,
blooming on "mapped the infrared sky". SFX: whooshes, pops, swell, ping, impacts, tink, servo, chime, scan, beep (new,
the fever alarm), slide, riser, pencil, stamp, ticks, ding.

## Part 10 arc (369.60 – 416.75 s · global 22176 – 25005 · comp `WarmStars-P10`) — built directly (user: no storyboard review)
Parts 1, 2 and 9 approved 2026-12-09. Cut in the 0.25 s pause after her "Okay, that's it, that's the one!" (416.63 →
416.88); Part 11 opens on the narrator's "It wasn't." (stronger in blue than in red → dust) — best played on her face in
S34's exact shot (deflation), then out to the star.
Through-line: **the hunt, decade by decade: a quarter of a million sources (nothing) → 100,000 galaxies (nothing that
big) → one star that does something no one can explain → her "that's the one!"**.
S30 keeps running as the tail (`Sequence from={-P9.S30.duration}`), so Part 10 starts on Part 9's last frame.

| scene | frames (global) | seconds | emotion | world mode | camera grammar | exit |
|---|---|---|---|---|---|---|
| S30 tail | 22176 – 22286 | 369.60 – 371.43 | patience | voidNight | (S30's map) lean into one source | zDive(that source dot) |
| S31 A Quarter of a Million | 22258 – 22858 | 370.97 – 380.97 | diligence → hope → letdown | lavaHeat | low oblique macro over an endless card drawer | whip(right) |
| S32 A Hundred Thousand Galaxies | 22832 – 23852 | 380.53 – 397.53 | upgrade → scale → deadpan "nothing" → wry | magentaPlasma | fly-across sharpening wipe → deep-field pull-back → wanted card collapses to a dot | zDive(the dot) |
| S33 Tabby's Star | 23822 – 24826 | 397.03 – 413.77 | excitement → mystery → suspense | voidNight | front-on star over a scrolling chart recorder → push-in as a shape crosses | whip(left) |
| S34 That's the One | 24800 – 25005 (→ Part 11) | 413.33 – 416.75 | eureka | labViolet | whip arrival on a lean-in → crash-zoom | (continues in Part 11) |

Self-critique (rounds, rejected versions in brackets):
- **S31** [a funnel/sieve sorting dots: that is exactly the 2024 Hephaistos filter, two parts away — save it; a CRT
  scrolling rows: flat, no physical "going through"] → a card-catalogue drawer that never ends (cards fade into the dark
  at the vanishing point): every card one source (catalogue code, a dot, four bars for IRAS's 12 · 25 · 60 · 100 µm).
  "Went through" is literal: the front card keeps falling toward us; a chrome tally counter does the number. The
  fingerprint card S30 parked in the corner swings in as the template ("Dyson sphere?"). "A handful looked odd": five
  cards spring up with orange "?" flags; "none were convincing": a red ✗ stamp each and they sink back.
- **S32** [WISE slamming over Earth's limb: repeats S30's satellite slam beat for beat; a grid of galaxy thumbnails: S18's
  bulb board again] → "sharper" is shown, not said: one sky drawn twice, IRAS's soft blobs and WISE's crisp points, split
  by a wipe line WISE drags across. Then the camera pulls back into a crowded deep field and a cyan ring ticks off every
  galaxy (≈ 100,000). Type III gets a wanted card: one spiral repainted in heat colours (S14's "a whole galaxy").
  "Nothing" = a red found: 0; "no galaxy-wide empires" = ✗; "at least none that big" = the galaxy collapses into one
  tiny star ("smaller ones?") — which is where the next scene starts.
- **S33** [a heart-monitor trace: S29 already did vital signs; a graph on a wall screen in her lab: the star itself must be
  the hero] → the star big and front-on, a chrome chart recorder below it (a light-meter beam joins them) whose pen
  draws the brightness on scrolling paper. 2015 slams, the REC lamp blinks on "exciting", a luggage tag names it. The dips
  are real events on the paper (they scroll away with three "?" riding on the first), the star darkens with each, the
  deepest is bracketed −22 %. "Something huge was passing in front of it": a huge ragged "?" silhouette slides over the
  star and the pen dives with it.
- **S34** [her line over the space shot: she has to be in her lab (home-lab rule); a 3-s whiteboard scribble: too busy]
  → whip into her lab, she is already leaning at her laptop; on "Okay" she shoots up out of her chair; "that's it" — she
  spins the laptop round to face us (the same dips, −22 %); "that's the one!" — a finger jab, a crash-zoom, a ring burst.
  New grammar for the set: whip arrival + crash-zoom.

Fingerprints: S31 `lavaHeat · low oblique macro over an endless card drawer · catalogue cards, tally counter, fingerprint template, flagged ✗ cards · left-centre + right counter/low · whip(right)`
· S32 `magentaPlasma · fly-across sharpening wipe → deep-field pull-back → wanted-card collapse · WISE, blurry/sharp sky, galaxy field + check sweep, Type III heat galaxy · centre → right-third/none · zDive(dot)`
· S33 `voidNight · front-on star over a scrolling chart recorder → push-in · Tabby's star, name tag, pen trace with dips (−22 %), ragged ? shape · upper-centre + low ribbon/none · whip(left)`
· S34 `labViolet · whip arrival → crash-zoom · home lab, she spins her laptop round (light curve) · centre-right/mid · continues (Part 11)`.
S34 shares mode + set with S28 (home-lab rule), never its grammar; S31–S33 share nothing with S28–S30 beyond a mode.
Sound: bed 10 "Archive" (`scripts/compose-warm-stars-audio-p10.mjs`): Part 9's C bloom fading into A minor; a ticking
searching pluck line under the card riffle (new sfx-riffle.wav), a lift on "a quarter of a million", a hanging "?" figure
for the handful and three falling plucks for "none"; a cool shimmer for WISE, a wide pad + gentle tally for the galaxies,
a heat chord for Type III, a hollow thump on "Nothing", a wry two-note answer; for 2015 a pulse that quickens on
"exciting", a tritone pad with a falling pair on every dip, a deep rising swell under "something huge"; then a bright
run and a big C chord with bells on "that's the one!".

## Part 11 arc (416.75 – 463.80 s · global 25005 – 27828 · comp `WarmStars-P11`) — built directly (user: no storyboard review)
Part 10 approved 2026-12-09. Cut in the 1.04 s pause after "…out with anything that had a boring explanation."
(463.29 → 464.33); Part 12 opens on "5,000,000 stars went in, seven came out." — the survivors sit on dish 3 above the
shut outlet, so Part 12 opens the hatch and seven drop out, then her "Seven." (468.47).
Through-line: **the letdown and the clue (blue dims more than red → dust), her deadpan, then a fresh start: 2024, a
forge called Hephaistos, three telescopes melted into one, and a filter that throws almost everything out**.
S34 keeps running as the tail (`Sequence from={-P10.S34.duration}`; S34 got the "It wasn't." deflation keys), so Part 11
starts on Part 10's last frame.

| scene | frames (global) | seconds | emotion | world mode | camera grammar | exit |
|---|---|---|---|---|---|---|
| S34 tail | 25005 – 25155 | 416.75 – 419.25 | deflation | labViolet | (S34's shot) ease back as she sinks | zDive(her laptop screen) |
| S35 Blue Versus Red | 25127 – 25760 | 418.78 – 429.33 | puzzle → test → click | magentaPlasma | side-on light bench → push onto the obstacle | matchMorph(dust cloud → laptop screen) |
| S36 Of Course It Was Dust | 25734 – 25934 | 428.90 – 432.23 | deadpan | labViolet | locked-off wide → lean toward the whiteboard | zDive(the seven circled stars) |
| S37 Project Hephaistos | 25906 – 27056 | 431.77 – 450.93 | fresh start → myth → craft → scale | lavaHeat | hearth-level anvil close → pull-back → tracking dolly right → push down | whip(down) |
| S38 The Filter | 27030 – 27828 (→ Part 12) | 450.50 – 463.80 | rigour, elimination | lavaHeat | vertical crane: whole-tower wide → descend dish by dish | (continues in Part 12) |

Self-critique (rounds, rejected versions in brackets):
- **S34 tail** [cut straight to a spectrum: loses the comedy of her "that's the one!" being punctured] → hold her shot:
  on "It wasn't." her grin collapses, brows go up and worried, the finger drops and she sinks back into the chair. The
  dive goes into her own laptop screen, so the explanation literally comes out of the data she was so sure about.
- **S35** [a prism and a rainbow screen: pretty but the "more in blue" read needs a viewer to compare two ends of a
  gradient; two bar charts: S29's VISIBLE/INFRARED vitals again; a dust storm on a planet: wrong scale, no comparison]
  → a light bench: the star sends a tight BLUE wave and a long RED wave (wavelength drawn, as in S26/S27) into two needle
  gauges. The "?" from S33 slides between them: blue needle drops far, red a little; gold ★ marks remember the reading.
  Then the two suspects are tried on the same bench: the "?" flips into a gold mirror (the swarm's own material) — both
  needles read the same, "=", ✗ (doesn't match the ★s); the mirror crumbles into fine grains, the blue wave ricochets
  off them while the red slips through, the needles land on the ★s, ✓ ✓, "≠". "It was dust" is a tag on the cloud.
  Round 2: the obstacle is tall enough to cut both lanes, gauges stacked on the right so the lanes run straight.
- **S36** [another big reaction: S34 already had one; she sweeps dust off the desk: too slow for 2.3 s] → the opposite of
  S34: a locked-off wide, she is slumped and half-lidded, rolls her eyes on "Of course", turns the laptop away and slaps
  it shut on "dust" — a little puff of dust comes out of it. The whiteboard's "7 / 5,000,000" (on her wall since
  Part 3) is the doorway to 2024.
- **S37** [a satellite-data dashboard: abstract and we just did WISE; a map of Sweden: the team's location isn't the
  story; a statue of a Greek god: static] → the script hands us the metaphor: a forge. 2024 is a red-hot plate hammered
  on an anvil; the project name is a bronze plaque with a Greek key border that glows with each strike; the furnace roars
  on "fire". "Combined data from three telescopes" is three crucibles (GAIA gold, WISE teal, 2MASS pink) tipping as
  they're named into one mould; the melt turns one colour and sets into rows of little stars (≈ 5,000,000 nearby).
  Round 2: Sweden as a small flag chip only (no map); strikes timed to "2024", "Project", "Hephaistos", "forges".
- **S38** [a funnel: one stage, can't show three different reasons; a conveyor with inspectors: a factory, and S22
  already built a factory] → the forge builds a three-tier brass sieve. Each dish has its own reason and its own chute:
  dust-wrapped young stars (cocoons swell on "wrapped in natural dust"), then blurred / doubled / jittering stars, then
  stars that get grey "nebula · galaxy · binary" tags — each dish tips its rejects away and the rest fall through.
  The crane descends tray by tray with the narrator's three "out with"s. Part 11 ends with the survivors on dish 3 and
  the outlet still shut.

Fingerprints: S35 `magentaPlasma · side-on light bench → push onto the obstacle · star, blue/red wave lanes, needle gauges, ?→mirror→dust obstacle · left star + right gauges/low rail · matchMorph(dust cloud → laptop screen)`
· S36 `labViolet · locked-off deadpan wide → lean to the whiteboard · home lab, laptop slapped shut, dust puff · centre/mid · zDive(circled stars)`
· S37 `lavaHeat · hearth-level close → pull-back → tracking dolly right → push down · forge, anvil + hammer, bronze plaque, three crucibles pouring into a star mould · left-third → right-centre/low · whip(down)`
· S38 `lavaHeat · vertical crane: tower wide → descend dish by dish · three-tier brass sieve, reject chutes, flavoured star pellets · centre/stacked · continues (Part 12)`.
S36 shares mode + set with S34 (home-lab rule), never its grammar; S37 and S38 share a mode (one forge world) and nothing else.
Sound: bed 11 "Forge" (`scripts/compose-warm-stars-audio-p11.mjs`): Part 10's C chord sags into a falling minor line
for "It wasn't." (+ new sfx-deflate); a curious pizzicato walk for the bench, a high bell on blue and a low one on red,
two flat equal notes for "the same way", a scattering twinkle for the dust, a cadence on "It was dust."; a low "bonk"
under her line (+ sfx-puff); anvil rings and a heavy pulse in the forge, three rising bells for the crucibles (+
sfx-pour), a big open chord on 5,000,000; a mechanical tick and a falling three-note "out" on each "out with" (+
sfx-sieve), ending on a suspended chord for Part 12 to resolve.

## Part 12 arc (463.80 – 506.80 s · global 27828 – 30408 · comp `WarmStars-P12`) — built directly (user: no storyboard review)
Part 11 approved 2026-12-09. Cut in the 0.5 s pause after "…But the internet did not wait." (506.66 → 507.17);
Part 13 opens on "Within weeks, other astronomers pointed out a sneaky problem: the universe is full of galaxies called
hot dogs" → her "Hot dogs?".
Through-line: **the payoff (seven out of five million) → who they are (red dwarfs, close, too warm, maybe 1/6 covered)
→ why that's plausible (common, long-lived: a home that lasts) → the careful team vs the internet**.
S38 keeps running as the tail (`Sequence from={-P11.S38.duration}`; S38 got the Part 12 keys, all after its Part 11
end, so Part 11 renders unchanged).

| scene | frames (global) | seconds | emotion | world mode | camera grammar | exit |
|---|---|---|---|---|---|---|
| S38 tail | 27828 – 28092 | 463.80 – 468.20 | payoff | lavaHeat | crane up and out to the whole tower → drop to the outlet | matchMorph(catch plate → her whiteboard label) |
| S39 Seven | 28066 – 28178 | 467.77 – 469.63 | awe | labViolet | insert on the whiteboard label → lateral pan to her | zDive(the seven circled stars) |
| S40 Seven Red Dwarfs | 28152 – 29012 | 469.20 – 483.53 | discovery → suspicion → "what if" | voidNight | top-down map → manual dive onto one star → six-slice close-up | matchMorph(star disc → red marble) |
| S41 Built to Last | 28984 – 29864 | 483.07 – 497.73 | reasoning → wonder → warmth | magentaPlasma | front-on shelf → pull-out up rising candles → push onto one flame | whip(right) |
| S42 A Closer Look | 29836 – 30408 (→ Part 13) | 497.27 – 506.80 | restraint → chaos | labViolet | whip arrival on the wall screen → dolly back between consoles → shake | (continues in Part 13) |

Self-critique (rounds, rejected versions in brackets):
- **S38 tail** [cut to a counter "5,000,000 → 7": throws away the machine we built; keep the camera on dish 3 and just
  open the hatch: "went in" would have nothing to show] → crane all the way up and out so the whole tower is one picture,
  a stream runs through every tier while rejects spill off the three chutes ("5,000,000 in ↓" pinned on screen); on
  "seven" the flow stops, the survivors sink through dish 3, the outlet hatch swings open and exactly seven pellets drop
  one by one onto a catch plate, each landing with a squash and a warm glow; a "7 out" chip counts them. Round 2: the
  remaining survivors vanish inside the funnel (nobody counts 15 → 7 in a wide), the camera ends on the plate so the
  plate can morph.
- **S39** [her line over the plate: home-lab rule; another seat-bound reaction like S36: same beat twice] → the plate
  morphs into the "7 / 5,000,000" label that has been on her whiteboard since Part 3 — the board finally pays off. The
  camera slides off the label to her; on "Seven." she leans back, hand to her chin, brows up, a slow amazed smile, and the seven
  marker circles pulse one after another.
- **S40** [a 3D galaxy fly-through: too slow for 14 s and the "1,000 light years" scale gets lost; a table of seven
  names: text-heavy] → a top-down neighbourhood map whose seven red stars sit in the **same pattern** as her board, so the
  dive lands seamlessly; the Sun at the centre and a cyan 1,000-ly ring make "nearby" concrete. "More than it should" is
  a comparison, not a word: a dashed white "expected" ring on each, then a warm halo swells past it ("measured: too
  warm"). "If … a swarm": the map dives into one star; "one sixth" is a six-slice ring and a swarm wedge filling one
  slice (gold), "up to ~1/6 covered". Round 2: the camera ends locked so the star's disc can morph exactly.
- **S41** [a pie chart for 3 in 4: flat; S18's bulb grid: a repeat; a clock for lifetimes: abstract] → stars as
  marbles on a shelf (a galaxy of mostly red dots blooms behind for "most common"), three red + one yellow slam down for
  "three out of every four"; "burn for trillions of years" becomes a candle race — every marble rides up on its own wax
  column, the yellow stops short, burns down and gutters out with smoke ("Sun-like: ~10 billion years"), the red ones
  climb far out of the old frame as the camera pulls out. "A home that lasts" — the camera rises to the first red flame,
  which swells into a red dwarf; a little domed planet with a lit window swings into orbit (Part 1's alien world circled
  "a small, dim, red star"); "pick" = a gold ring snaps round it.
- **S42** [a headline montage only: loses "the team was careful"; a press conference podium: a new cast for 9 s] →
  back to the same three astronomers from Part 2 (they *are* the 2024 team) at the same wall screen, now showing the
  seven. "Never said aliens": a neon "ALIENS?" flickers on, the bearded astronomer shakes his head, a red strike.
  "Deserve a closer look": a magnifier glides over one candidate, the quote below. "The internet did not wait": generic
  post bubbles with cartoon alien avatars (no real platform marks) slam in from every edge, the team recoils.

Fingerprints: S39 `labViolet · whiteboard-label insert → lateral pan to her · home lab, board label + seven circles pulse, hand-to-chin awe · left board → centre-right/mid · zDive(circled stars)`
· S40 `voidNight · top-down neighbourhood map → manual dive → six-slice close-up · Sun, 1,000-ly ring, seven red dwarfs with expected rings + IR halos, swarm wedge 1/6 · centre ring → centre/none · matchMorph(star → marble)`
· S41 `magentaPlasma · front-on shelf → candle-rise pull-out → push onto one flame · red galaxy, star marbles, wax candles (yellow gutters out), domed home planet, pick ring · row low → upper-left/low · whip(right)`
· S42 `labViolet · whip arrival on wall screen → dolly back between consoles → shake · astronomy lab, the three astronomers, struck "ALIENS?", magnifier, alien-avatar post bubbles · centre screen + foreground pair/low · continues (Part 13)`.
S39 shares mode + set with S36 (home-lab rule), never its grammar; S42 shares the S04 lab set and cast, not its grammar.
Sound: bed 12 "Seven" (`scripts/compose-warm-stars-audio-p12.mjs`): Part 11's suspended Bb + mechanical tick carry on
with a rising run under "5,000,000 went in", resolving to a wide F major on "seven" with seven bright bells as they drop;
a hush and one low bell for her "Seven."; a spacious D minor for the map with seven pizzicato pops, a cool arpeggio for
the ring, a warm swell for "more than it should", flutter + gold chord for the swarm; a gentle 3/4 sway in F for the
candles with a long rising line for "trillions", a sagging note as the yellow candle goes out (+ sfx-snuff), a homey
resolution and bell on "pick"; a tiptoeing staccato for the careful team, a sour stab under "aliens", then a giddy
ostinato with notification blips (+ sfx-notify) for the internet, left open for Part 13.

## Part 13 arc (506.80 – 548.95 s · global 30408 – 32937 · comp `WarmStars-P13`) — built directly (user: no storyboard review)
Part 12 approved 2026-12-09. Cut in the 0.48 s pause after "…a mysterious warm glow." (548.74 → 549.22);
Part 14 opens on "Imagine you could fly out there and check." → her "Okay, probe launched, coming up on candidate G."
Through-line: **the twist (a sneaky problem) → what hot dogs are (buried black holes, invisible in light, blazing in
infrared) → how one fakes a warm star (billions of light years behind, lined up from Earth, one dot)**.
S42 keeps running as the tail (`Sequence from={-P12.S42.duration}`; S42 got Part 13 keys, all after its Part 12 end,
so Part 12 renders unchanged). The star the magnifier picked in S42 is named **G** from here on (Part 14 needs it).

| scene | frames (global) | seconds | emotion | world mode | camera grammar | exit |
|---|---|---|---|---|---|---|
| S42 tail | 30408 – 30698 | 506.80 – 511.63 | calm → doubt | labViolet | (S42's wide) → push onto candidate G on the wall screen | zDive(G) |
| S43 Hot Dogs | 30672 – 30940 | 511.20 – 515.67 | wonder → comedy | voidNight | 3D forward fly-through, decelerating onto one galaxy | matchMorph(hero galaxy → hot dog in her hand) |
| S44 Not a Snack | 30912 – 31296 | 515.20 – 521.60 | confusion → sheepish | labViolet | comic snap-zoom to her face → snap back wide → small push | whip(up) |
| S45 Buried in Dust | 31272 – 31920 | 521.20 – 532.00 | awe → hidden → reveal | lavaHeat | push deep into the core → pull back → iris into a locked-off filter-wheel aperture | matchMorph(aperture → blazing galaxy) |
| S46 Billions Behind | 31892 – 32355 | 531.53 – 539.25 | scale → alignment | voidNight | true-perspective side truck along the sight line → pull back → 90° swing to Earth's view | zDive(lined-up pair) |
| S47 A Single Dot | 32331 – 32937 (→ Part 14) | 538.85 – 548.95 | uncertainty → mystery | magentaPlasma | locked-off sensor HUD, slow push; the image changes resolution | (continues in Part 14) |

Self-critique (rounds, rejected versions in brackets):
- **S42 tail** [a new panel of "other astronomers": a fourth cast for 4 s; a headline "DEBUNKED": too strong, the
  answer isn't in yet] → same lab, calmer: the posts fly back out, a tear-off WEEK calendar pops onto the wall and sheds
  pages ("within weeks"); a sober REPLY paper slides onto the screen, a red marker arrow points at one of the seven —
  tagged **G** — and a faint smudge glows in right behind it as the paper gets a red "SNEAKY PROBLEM" stamp (the paper's
  little figure already draws the answer: a star with a smudge behind it). Round 2: the push ends with the foreground
  team and consoles out of frame, so the dive reads as going INTO G.
- **S43** [the WISE deep field again (S32): same look; a galaxy catalogue page: text] → a real 3D fly-through of a
  field of ordinary blue spirals and long edge-on orange galaxies whose dark dust lane sits in the glowing disc like a
  sausage in a bun — the name explains itself visually before anyone says it. "Hot dogs" = catalogue tags slamming on,
  the hero's last and biggest. Round 2: tags pinned to a fixed set of galaxies that are all on screen at the end (no
  tags swapping targets), the one overlapping the hero's tag moved.
- **S44** [her line over the galaxy: home-lab rule; another seat-bound reaction like S36/S39 with nothing in her hands]
  → the hero galaxy morphs into the hot dog she was about to bite (late dinner at her desk — the joke lands without a
  word). Snap-zoom on "Hot dogs?", brows up and worried, holding it out to us. The narrator's correction is kinetic
  type: "HOT DUST-OBSCURED GALAXIES" with H-O-T and D, O, G in orange; every other letter squeezes out and the kept
  ones slide together into "HOT DOGS". "Not a snack": a red chip, she lowers the hot dog out of sight behind the desk
  with a guilty grin. Round 2: her smile driven from her own track (it was flattened), the hand lowered far enough that
  no bun peeks over the desk.
- **S45** [a labelled cross-section diagram: static; S35's dust bench again; S29's VISIBLE/INFRARED vitals again] → the
  same galaxy, closer: we dive into its blazing core (a black hole with a photon ring and a lensed, swirling disc),
  then pull back while dust puffs roll in from every side and bury it. The comparison is a physical instrument: an iris
  closes into a telescope's filter-wheel aperture; through the VISIBLE window the cocoon is a barely-there smudge,
  then the wheel clacks one step and the INFRARED window wipes across — the same cocoon blazes in the one heat colour
  code. Round 2: the galaxy's core drawn as a soft gradient (it read as a pale bubble), cloudier dust, a readable
  "infrared · blazing" chip.
- **S46** [a flat diagram with arrows: no sense of depth; a pull-out from Earth only: misses "behind"] → a true
  perspective camera on the sight line: start side-on at the blazing galaxy, truck left the whole length of "billions
  of light years" (dots and near dust smear with speed) and brake on G; pull back to Earth · G · galaxy with brackets
  "≤ 1,000 light years" and "billions of light years" (≈ break, "not to scale"); then swing 90° round to Earth's own
  view — the galaxy slides in right behind the star, the dotted line collapses to a point, a reticle clicks on.
  Round 2: the truck was a 40-frame spring (gone before "billions" finished) → an eased truck that lands on "seven".
- **S47** [say "blur" with a CSS blur only: reads as an out-of-focus video, not a measurement] → the telescope's
  infrared sensor: star + galaxy sharp, then softened, then snapped into coarser and coarser pixels in the heat colour
  code until they're ONE blob ("1 dot"). The HUD flips to the catalogue card for candidate G: a crisp ordinary red
  dwarf inside S40's dashed "expected" ring; on "mysterious warm glow" a warm halo swells past the ring and pulses —
  with only the faint ghost of the galaxy inside it, so the audience is one step ahead of the catalogue.

Fingerprints: S43 `voidNight · 3D fly-through decelerating onto one galaxy · blue spirals + edge-on dusty "hot dog" galaxies, HOT DOG tags · centre hero/none · matchMorph(galaxy → hot dog)`
· S44 `labViolet · snap-zoom face → snap wide → small push · home lab, hot dog in hand, letter-squeeze acronym, red chip · centre/mid + top type · whip(up)`
· S45 `lavaHeat · core dive → pull back → iris to locked-off aperture · black hole + accretion disc, dust cocoon, filter wheel VISIBLE→INFRARED · centre/none · matchMorph(aperture → galaxy)`
· S46 `voidNight · perspective side truck → pull back → 90° swing to Earth's view · sight line, G, Earth, blazing galaxy, distance brackets, reticle · line across/low · zDive(centre)`
· S47 `magentaPlasma · locked-off sensor HUD, slow push · pixel mosaic in heat code, catalogue card, expected ring, warm halo + ghost galaxy · centre/none · continues (Part 14)`.
S44 shares mode + set with S39 (home-lab rule), never its grammar; S43 and S46 share voidNight and nothing else
(fly-through vs side truck/swing).
Sound: bed 13 "Hot Dogs" (`scripts/compose-warm-stars-audio-p13.mjs`): Part 12's giddy ostinato thins out, a clock-like
tick for "within weeks", a tiptoeing D-minor pizzicato for "a sneaky problem"; an F-major wonder pad with twinkly
arpeggios for the field and a comic low "boop-boop" on "hot dogs"; a quizzical rising pluck under her line, three
staccato stabs for the acronym, a quick run as the letters squeeze, a deadpan "wah-wah" for "not a snack"; a deep
C-minor drone and heartbeat for the buried black hole, a hush for "almost invisible", a big bright burst for "blazing";
a travelling pulse under the truck that brakes on "seven", a swooping rise into the swing and a bell when they line up;
a cool uncertain wash for the pixels, a plain C chord for "ordinary", and an unresolved warm Fmaj7(#11) swell for
"a mysterious warm glow", left open for Part 14. SFX from the library + existing synthesized ones (paper, marker,
stamp, shutter, switch, beep…); no new sfx files.

## Part 14 arc (548.95 – 594.90 s · global 32937 – 35694 · comp `WarmStars-P14`) — built directly (user: no storyboard review)
Part 13 approved 2026-12-09. Cut in the 1.12 s pause after "…likely background galaxies behind several more." (594.34 →
595.46); Part 15 opens on "But not all of them. A few of the seven still don't have a clear answer."
Through-line: **go and check (her probe) → the answer up close (calm star, a galaxy blazing behind it) → her deflation
(a callback bite) → how it was really checked (radio) → the tally (G + several more explained; three still warm)**.
S47 keeps running as the tail (`Sequence from={-P13.S47.duration}`; no new keys, its camera has settled).

| scene | frames (global) | seconds | emotion | world mode | camera grammar | exit |
|---|---|---|---|---|---|---|
| S47 tail | 32937 – 33013 | 548.95 – 550.22 | mystery | magentaPlasma | (S47's locked HUD) | matchMorph(sensor window → her laptop screen) |
| S48 Probe Launched | 32987 – 33363 | 549.78 – 556.05 | mischief → glee → focus | labViolet | locked on the laptop → long pull back → tilt up with the swoop → slow push onto the toy | matchMorph(toy → the real probe) |
| S49 Small, Red and Calm | 33337 – 33782 | 555.62 – 563.03 | travel → calm → "nothing here" | voidNight | perspective chase cam behind the probe, star swelling past on the right | whip(left) |
| S50 Look Past It | 33760 – 34260 | 562.67 – 571.00 | curiosity → reveal → blaze | magentaPlasma | probe-camera POV: pan off the star → lock-on → crash zoom ×1,000 → IR switch | matchMorph(galaxy → her hot dog) |
| S51 Not Aliens | 34234 – 34618 | 570.57 – 576.97 | deflation → shrug → comfort food | labViolet | static two-shot, slow drift → comic snap push on the bite | whip(right) |
| S52 Radio Did the Trip | 34596 – 34832 | 576.60 – 580.53 | grounded, daylight | dayBloom | crane up from among the dishes to the sky point | zDive(G in the sky) |
| S53 Several More | 34806 – 35694 (→ Part 15) | 580.10 – 594.90 | evidence → tally → open question | voidNight | ×8 lock on G + small parallax truck → one long pull back to the whole map | (continues in Part 15) |

Self-critique (rounds, rejected versions in brackets):
- **S47 tail → S48** [cut straight to space with a rocket launch: loses "imagine" and drops her line out of her lab;
  launching from a laptop button: a click is invisible] → S47's sensor square morphs into her laptop screen (the HUD was
  her screen), the camera pulls back to her eyeing a little gold probe she 3D-printed. "Imagine" = she plays with it like
  a kid with a toy plane: grabs it on "Okay", swoops it over her head on "probe launched", then glides it slowly at eye
  level, squinting, on "coming up on candidate G" while the camera pushes in until the toy fills the frame — and the toy
  becomes the real probe. One drawing serves both, so the morph is exact. Round 2: the launch trail was a long dotted
  line that read as a pole → a short comet tail.
- **S49** [the S46 side truck again: same grammar; the probe POV only: we never see "you"] → a chase camera behind the
  probe: G swells from a speck (tag G) and slides past on the right. "Small, red, calm" and "no mirrors, no swarm" are a
  probe readout that ticks itself off (✓ ✓ ✓ ✗ ✗) while a cyan scan fans over the star and rings ripple off it.
  Round 2: G's flare loops toned down (`loops` prop on RedDwarf) — it has to look calm.
- **S50** [a split-screen VISIBLE / INFRARED: the filter wheel of S45 did that; S47's square sensor HUD again] → the
  probe's own round viewfinder: pan off the star into the dark, a speck, lock brackets, a crash zoom (stars streak, ×1 →
  ×1,000), the HOT DOG tag, then the mode flips to INFRARED and the galaxy blazes in the heat code. Round 2: the speck
  was invisible → a soft glow under it.
- **S51** [a plain shrug at the desk: S36/S44 again; the probe view with her voice: home-lab rule] → the blazing galaxy
  morphs into the hot dog she hid in S44 (callback: the "hot dog" was a galaxy all along); deadpan "Not aliens" with a
  palm-up shrug, eyes roll on "really, really", then a big bite and chewing. Round 2: the snack is pushed right up to her
  mouth for the bite.
- **S52** [the S06 side-scroll of dishes; S13's snowy 1964 site] → today's array in golden-hour desert light (the first
  daylight in a long run of night scenes): the dishes swivel in a ripple to one sky point (G), a dotted ghost of her toy
  flies the trip and fades while radio waves come back down the same line. Round 2: wavefront arcs flattened (read as "C"s).
- **S53** [a radio-map card + a separate map scene: two locked-off scenes in a row] → one continuous zoom: radio contours
  bloom round G; "right behind it" is a parallax truck (the near star slides, the far source stays); the contours
  resolve into an edge-on galaxy whose core fires jets to lobes ("active black hole"); then a long pull back to S40's
  map — G's galaxy shrinks into a marker — two papers slap down (2025, 2026) and red arrows hand galaxies to three more
  stars, whose warm halos cool. Three stay warm and unlabelled for Part 15. Round 2: the truck holds through the galaxy
  beat so the galaxy is not hidden behind G.

Fingerprints: S48 `labViolet · laptop lock → pull back → tilt up → push onto toy · home lab, open laptop with G card, 3D-printed toy probe + stand, comet trail · centre-right/mid · matchMorph(toy → probe)`
· S49 `voidNight · perspective chase cam · gold probe from behind (thruster), calm red dwarf G, near-dust streaks, scan fan + rings, probe readout · centre-low/upper-right · whip(left)`
· S50 `magentaPlasma · POV pan → lock → crash zoom → IR switch · round viewfinder, speck, hot-dog galaxy blazing · centre/none · matchMorph(galaxy → hot dog)`
· S51 `labViolet · static two-shot → snap push on bite · home lab, hot dog callback, laptop shows the galaxy behind G, toy back on its stand · centre/mid · whip(right)`
· S52 `dayBloom · crane up · desert radio array, sky point G, ghost probe trip, radio wavefronts · diagonal row/upper-right · zDive(G)`
· S53 `voidNight · ×8 lock + parallax truck → long pull back · radio contours, radio galaxy with jets, S40 map, 2025/2026 papers, arrows, background galaxies · centre → map/right papers · continues (Part 15)`.
S48 and S51 share mode + set (home-lab rule), never grammar; S49 and S53 share voidNight and nothing else (chase cam vs zoom).
Sound: bed 14 "Probe Launched" (`scripts/compose-warm-stars-audio-p14.mjs`): Part 13's open Fmaj7(#11) carries "imagine",
a sly two-note on "check", a fast rising run + bright stab on "launched" and a bouncy F-major ostinato for "coming up";
a driving D-major flight pulse, three bells for small · red · calm and two falling "nope" notes; a held suspension, a ping
on "there", an accelerating rise under the crash zoom and a shimmering C-major blaze for infrared; a deflating slide for
"Not aliens", a lazy swung bass and a "chomp" button; a bright Bb add9 daylight pad with a ripple as the dishes turn; a
cool D-minor(9) wash with sonar pings, a sparkle for the jets, page stabs for 2025 / 2026, three bells for the galaxies,
ending on an unresolved suspended chord for Part 15. SFX: library + existing synthesized ones (servo, scan, ping, …).

## Part 15 arc (594.90 – 640.52 s · global 35694 – 38431 · comp `WarmStars-P15`) — built directly (user: no storyboard review)
Part 14 approved 2026-12-09. Cut in the 0.31 s pause after "…By our own test, Earth looks empty." (640.36 → 640.67);
Part 16 opens on her "So they'd scroll right past us?" (her catalogue card for our Sun, stamped EMPTY, is on screen).
Through-line: **an honest open question (three still warm, probably natural) → reverse the search (her telescope,
our Sun) → the numbers (one tile in 10,000; a rounding error next to the Sun) → the verdict (by our own test, empty)**.
S53 keeps running as the tail (`Sequence from={-P14.S53.duration}`; S53 got Part 15 keys, all after its Part 14 end, and
its map transforms only switch on after that frame, so Part 14 renders unchanged).

| scene | frames (global) | seconds | emotion | world mode | camera grammar | exit |
|---|---|---|---|---|---|---|
| S53 tail | 35694 – 36590 | 594.90 – 609.83 | honest doubt → play | voidNight | drift onto the three → pull back to Sun + her star → push into her star | zDive(her star) |
| S54 Anyone Out There | 36564 – 37064 | 609.40 – 617.73 | content → curious → mischief | labViolet | tight on her red star → pull back wide → small push → push past her onto the dome | zDive(telescope mouth) |
| S55 A Small Yellow Star | 37038 – 37282 | 617.30 – 621.37 | search → find → warmth | voidNight | POV fast slew (streaks) braking → lock → slow push | matchMorph(yellow star → laptop star) |
| S56 Let's See | 37258 – 37466 | 620.97 – 624.43 | glee → squint | labViolet | locked on laptop → snap pull back → push into the screen | zDive(laptop) |
| S57 A Rounding Error | 37440 – 38100 | 624.00 – 635.00 | tiny → tinier → comic | lavaHeat | one continuous log-zoom out (×56 → ×0.1) | matchMorph(Sun → card star) |
| S58 Earth Looks Empty | 38076 – 38431 (→ Part 16) | 634.60 – 640.52 | verdict | magentaPlasma | locked-off card, slow push | (continues in Part 16) |

Self-critique (rounds, rejected versions in brackets):
- **S53 tail** [a new "unexplained" scene: throws away the map the audience just learned; a big "?" over the map:
  generic] → stay on S40's map: the explained four dim, the camera drifts onto the three, their halos swell, a "?"
  pops on each; "probably something natural we haven't spotted yet" is a magnifier that sweeps them and finds
  nothing; the second "Probably." is the chip wobbling like a shrug. "Flip the telescope around" is literal and
  readable: a brass telescope pops on the Sun aimed at the three (cyan cone), tumbles end over end along an arc to HER
  star ~900 light years out (the number from Part 1, bracketed) and lands aimed back at the Sun (coral cone). [Rejected:
  spinning the telescope in place — a 180° turn on the Sun only points it at empty sky, not "them looking at us".]
- **S54** [S25's crane down/up again; an exterior of her house (S21)] → open tight on her red star with the finished
  swarm, pull back: laptop SWARM 100 %, hands behind her head ("done"); hand to chin ("curious"); she leans to the
  window ("anyone else out there?"); she taps the laptop and out on the skyline an observatory dome turns, its shutters
  part and a tube rises — her best telescope lives in her window, so the home-lab rule holds.
- **S55** [S50's round probe viewfinder + crash zoom: same grammar a part ago] → her own lavender HUD and a fast slew:
  a field of mostly red stars (red dwarfs are three in four) streaks past and brakes on the one small yellow star;
  brackets close, YELLOW · SMALL, then "ours".
- **S56** [her line over the telescope view: home-lab rule; a plain seated reaction] → the star morphs onto her
  laptop, snap pull back to her leaning in, rubbing her hands, grinning (own arm/brow track during her line); a scan
  line and "a normal star" tag, she squints; push back into the screen.
- **S57** [a bar chart 20 trillion vs 174 quadrillion: unreadable bars; a pie chart: a sliver no one can see] → one
  continuous zoom out: a single red tile → one tile of 10,000 equal tiles of sunlight over Earth's disc (tile size set
  so the disc holds exactly 10,000) → Earth a dot beside the Sun. "Rounding error" is literal: the Sun's output as a
  27-digit number, our 20 trillion rolls in as a red "2" deep in the zeros and rounds back to 0. Note: real figures put
  our heat at ≈ 0.012–0.016 % of the sunlight reaching Earth, a touch above the voiceover's "less than a hundredth of a
  percent", so the chip says "≈ 0.01 %" (honest, and still matches the voice).
- **S58** [stamp EMPTY on Earth itself: we never see Earth at that distance] → HER catalogue card for the small yellow
  star with S40's dashed "expected" ring and no halo; her readout ✗ swarm · none, ✗ warm glow · none; "by our own test"
  = S30's fingerprint card slides over the star — no match; "Earth" pops as a pale-blue dot, then EMPTY slams across.

Fingerprints: S54 `labViolet · tight window → pull back → push past her into the window · alien-sky window (swarm done), laptop SWARM 100 %, observatory dome on the skyline · centre-left/right · zDive(telescope)`
· S55 `voidNight · POV slew braking → lock → push · lavender HUD frame, red star field, small yellow star, brackets · centre/none · matchMorph(star → laptop)`
· S56 `labViolet · laptop lock → snap pull back → push into screen · laptop SunCard + scan, hand rub · centre-right/mid · zDive`
· S57 `lavaHeat · continuous log-zoom out · 10,000-tile sunlit Earth, red tile "us", Sun + light, 27-digit number, stamp · centre → left/bottom · matchMorph(Sun → card star)`
· S58 `magentaPlasma · locked-off card, slow push · SunCard ×2.6, her readout ✗✗, fingerprint template, Earth dot, EMPTY stamp · centre-left/right · continues (Part 16)`.
S54 and S56 share mode + set (home-lab rule), never grammar; S53 tail and S55 share voidNight and nothing else (map zoom vs POV slew).
Sound: bed 15 "Looking Back" (`scripts/compose-warm-stars-audio-p15.mjs`): Part 14's open Gsus sinks into an unsettled
E-minor(add9), three bells for the "?" tags, a questioning rising pluck for "probably" and a wobbling one for the
second; a tumbling run under the flip landing on bright D major; a settled A-major glow for "swarm done", A-lydian for
"curious", a lonely high bell for "anyone out there", stepped plucks as the dome turns; a braking run, a lock ping and
a warm C-major chord + bell for "ours"; a bouncy pizzicato for her line and a flat C chord for "normal"; a tight single
red-note pulse for the tile, widening fifths for the pull back, a huge E-major chord for the Sun and a comic descending
pluck for "rounding error"; two dull low "nope" notes, an open fifth for "our own test", a soft thud and an unresolved
A-minor(add9) left open for Part 16. SFX: library + existing synthesized ones; no new files.

## Part 16 arc (640.52 – 687.29 s · global 38431 – 41237 · comp `WarmStars-P16`) — built directly (user: no storyboard review)
Part 15 approved 2026-12-10. Cut in the 0.40 s pause after "…And we're still looking." (687.09 → 687.49): the end of
the whole heat story. Part 17 (the last part, ~38 s) opens on "But heat is only one way to find someone. In 1977, a
radio telescope in Ohio…" — S64 ends on a night ridge with observatories and a radio dish to hand off to.
Through-line: **the sting (they'd miss us too) → why a quiet sky proves nothing → three honest maybes → the turn to hope
(every miss teaches us; what we could become) → the open ending (still dim, still warm, still looking)**.
S58 keeps running as the tail (`Sequence from={-P15.S58.duration}`; no new keys, everything has settled).

| scene | frames (global) | seconds | emotion | world mode | camera grammar | exit |
|---|---|---|---|---|---|---|
| S58 tail | 38431 – 38461 | 640.52 – 641.02 | verdict | magentaPlasma | (S58's locked card) | matchMorph(card → her laptop screen) |
| S59 Scroll Right Past Us | 38437 – 38657 | 640.62 – 644.28 | small, hurt → resigned | labViolet | laptop insert → slow diagonal pull back onto her face → small push | whip(down) |
| S60 Missed Us Too | 38635 – 39075 | 643.92 – 651.25 | busy → comic sting | lavaHeat | locked wide of the tower → drop to the pour → follow our star down → land at the heap | matchMorph(our star → our star in the sky) |
| S61 Not Proof | 39049 – 39271 | 650.82 – 654.52 | hush → realisation | voidNight | tight on our star → smooth pull back → drift | whip(right) |
| S62 Three Maybes | 39249 – 39879 | 654.15 – 664.65 | curious, open | magentaPlasma | slow push toward "now" → ease back as the time axis stretches | matchMorph(our dot → her whiteboard star) |
| S63 What We Could Become | 39853 – 40717 | 664.22 – 678.62 | turning point → hope → wonder | labViolet | whiteboard insert → ease out → long lateral dolly right past her → push into the city window | zDive(window sky) |
| S64 Still Looking | 40691 – 41237 (→ Part 17) | 678.18 – 687.29 | mystery → resolve | voidNight | slow drift across the three → long tilt down to a night ridge | (continues in Part 17) |

Self-critique (rounds, rejected versions in brackets):
- **S59** [her line over the EMPTY card: home-lab rule; the alien-window lab again: she says "us" — she is one of us
  now] → the card lands on HER laptop in her Earth lab (night-city window back), and "scroll right past" is literal: a
  two-finger flick, our card slides away and ordinary star cards whizz past and coast to a stop. "They would." is her
  body answer: she sinks back, shoulders drop, eyes to her city. Grammar kept apart from S56 (snap pull back + push
  into the screen): a slow diagonal pull back that ends on her face.
- **S60** [the IRAS card drawer of S31: a second "cards scroll by" in a row; searchlights sweeping a sky: who is
  searching whom is unclear] → the brass sieve of S38 the audience already knows, now standing for every search
  (IRAS 1983 · WISE 2010 · HEPHAISTOS 2024 plaques), stars then little spiral galaxies pour in, and our own star — tag
  "us", a pale-blue dot circling it — rattles through two dishes, gets a grey "normal · no glow" tag on the third and is
  tipped down the reject chute onto the heap: "missed". Camera follows our star down instead of S38's crane.
- **S61** [a plain starry sky with "quiet ≠ alone" text: a slogan, not a picture] → the logic as a picture: S58's
  EMPTY stamp lands on us and ripples out over every neighbour (by our test the whole sky is empty); on "doesn't prove"
  OUR stamp peels away to show the pale-blue dot — we know we're here — and the ripple flips every other EMPTY to "?".
- **S62** [three separate dioramas in 10 s: three new worlds to read at speed; the S14 podium for "another way":
  needs a re-explanation] → one neon growth chart: energy use ↑ with the I / II / III rungs (S13–S14), time →.
  Maybe 1: our neighbours as faint little planets, all under a dashed "big enough to glow" line ("too faint"), us at
  0.73 (S17). Maybe 2: the assumed steep path to II and III draws on, is ✗-ed, and a teal path levels off: "another
  way?". Maybe 3: the time axis squeezes everything into a sliver at the left — 13.8 billion years in — and runs past an
  axis break to "stars keep shining for 100 trillion years". (True: star formation and red dwarfs last ~10¹³–10¹⁴ yr.)
- **S63** [her at the whiteboard crossing things off: the rig is seated, can't walk; the S29 swarm over a city:
  promises we WILL build one] → the board does the work: four red crosses (G, then the three galaxies-behind of S53),
  the three still-warm stars stay circled and keep pulsing (continuity with S53/S64); three sticky notes = what this
  hunt actually taught us (dust can fake a glow · galaxies hide behind stars · our heat is tiny). Then one long dolly
  right: she smiles back at the board → turns to her window — the city is "civilization" — and on "what we could
  become" a faint dotted arc of tiny gold mirrors sketches itself across her sky: a possibility, not a promise.
- **S64** [the S40 map again: flat, and ends nowhere for Part 17; the three as tiles on a chart] → the real sky: the
  three red dwarfs in the map's triangle with their "?" and their warm halos past the dashed "expected" ring; "still a
  little too dim" dims them (▼), "too warm" swells the halos (▲); "still looking" is a long tilt down to a night ridge
  where domes open their slits and a radio dish swings up, sight lines reaching for the three. The dish is the hand-off
  to Part 17's 1977 radio telescope.

Fingerprints: S59 `labViolet · laptop insert → slow diagonal pull back onto her face · home lab with the CITY window, laptop card list scrolling (EMPTY card away) · right → centre/mid · whip(down)`
· S60 `lavaHeat · locked wide → follow-cam down the tower · brass sieve with IRAS/WISE/HEPHAISTOS plaques, star + galaxy pour, our star tipped onto the reject heap · centre → lower-left/none · matchMorph(our star)`
· S61 `voidNight · tight → pull back → drift · neighbourhood starfield, EMPTY stamps → "?", pale-blue dot · centre/none · whip(right)`
· S62 `magentaPlasma · slow push → ease back while the time axis stretches · neon growth chart, I/II/III rungs, glow line, steep vs levelling path, squeezed time axis · centre-right → left/none · matchMorph(our dot → whiteboard)`
· S63 `labViolet · board insert → long lateral dolly → push into the window · home lab, crossed-off board, sticky-note lessons, city window, dotted mirror arc · left → right/mid · zDive(window sky)`
· S64 `voidNight · slow drift → long tilt down · three red dwarfs with halos + "?", STILL… readout, night ridge with domes and a radio dish · upper centre → low ridge/low · continues (Part 17)`.
S59 and S63 share mode + set (home-lab rule), never grammar; S61 and S64 share voidNight and nothing else.
Sound: bed 16 "Still Looking" (`scripts/compose-warm-stars-audio-p16.mjs`): Part 15's bare A-minor(add9) carries her
line with a lonely two-note fall, "They would." settles onto F; a busy D-minor pizzicato for every search, sparkling
falls for the pour of stars and lower ones for the galaxies, three falling notes as we bounce and a deflating slide
for "missed us too"; a hushed wide Am(add9) for the quiet sky lifting to Fmaj7 with three bells as the stamps flip;
each maybe opens on its own suspended chord with a questioning pluck, the steep path a rising run stopped by one low
note, "we're early" an airy Dadd9; then the heart of the part — D → Bm → G → A under the crossed-off stars, G-lydian
for "what kind of civilization is even possible", a full bright D major with a singing bell line for "what we could
become"; back to a glassy B-minor(add9) with a soft heartbeat for the strange stars, falling/rising pairs for dim/warm,
and an open Gsus2 / Dsus4 for "still looking", left unresolved for Part 17. SFX: library + existing synthesized ones.

## Part 17 arc (687.29 – 729.40 s · global 41237 – 43764 · comp `WarmStars-P17`) — the last part, built directly
Part 16 approved 2026-12-10. Opens on "But heat is only one way to find someone." and runs to the end of the voiceover
(725.39 s) plus a **3 s music tail** so the end card holds ~6 s for end-screen elements.
VO note: the audio at 706.00–707.05 is a whisper (no voiced pitch) tagged as the viewer — her scripted "What word?"
(the ASR hears "one word"). The narrator's "Wow." was never recorded, so **the page says it**: the red "Wow!" is
revealed visually in the pause after her whisper.
Through-line: **one more way to look (radio) → a real event with a real clock (1977, 72 s) → the artefact (the
printout) → her curiosity, our curiosity ("What word?" → Wow!) → the silence since → the hand-off: a teaser about your
own eyes → "right here"**.

| scene | frames (global) | seconds | emotion | world mode | camera grammar | exit |
|---|---|---|---|---|---|---|
| S64 tail | 41237 – 41437 | 687.29 – 690.62 | resolve → curiosity | voidNight | push from the ridge onto the dish's receiver | zDive(receiver) |
| S65 Seventy-Two Seconds | 41411 – 41971 | 690.18 – 699.52 | wonder, a real moment | magentaPlasma (re-hued cold 1977 night) | tight on the feed horns → pull back wide → tilt up to the beam | matchMorph(readout → printout) |
| S66 The Printout | 41947 – 42347 | 699.12 – 705.78 | rising excitement → suspense | lavaHeat (amber 1970s computer room) | locked on the paper → push to the column → slide to the margin | matchMorph(paper → the copy in her hands) |
| S67 What Word? | 42323 – 43003 | 705.38 – 716.72 | hush → delight → wistful → playful → turn | labViolet | paper insert → her face + paper → reveal push → wide with the radio → small pushes → push into her eye | zDive(her eye) |
| S68 Forty Minutes Blind | 42977 – 43433 | 716.28 – 723.88 | surprise → intrigue | dayBloom | arrive close → ease back → settle | matchMorph(iris → next-video frame) |
| S69 Right Here | 43409 – 43764 | 723.48 – 729.40 | warm goodbye | labViolet | wide, off-centre, slow drift | end of video |

Self-critique (rounds, rejected versions in brackets):
- **S64 tail** [cut straight to 1977: breaks the seamless chain; S64's dish was planted as the hand-off] → the gold
  infrared sight lines glow on "heat" then fade on "only one way"; the radio dish swings off the three, radio rings
  rise from its receiver on "find someone", and the camera pushes onto it → zDive.
- **S65** [a generic big dish: wrong for 1977 Ohio, and the audience saw dishes in S06 + S52; text-only "72 s"] →
  the real shape of that kind of instrument: a flat-field telescope (tilting flat reflector, a huge metal ground
  plane, a curved paraboloid wall, feed horns on a cart, the hut) over flat farmland. "picked up a signal" draws the
  signal's actual path sky → flat → paraboloid → horns → hut. Why 72 s is shown, not told: the sky drifts as Earth
  turns, one point crosses the narrow beam, and the readout draws the rise and fall while its clock runs to 72.
- **S66** [the astronomer as a full character: a second human for one beat, and the rig is the lead's; the printout as
  a flat graphic: no "so strong"] → a warm 1970s computer room, the line printer chattering out greenbar paper; the
  signal's column prints row by row (6 · E · Q · U · J · 5) while a STRENGTH gauge leaps (digits weak, letters strong;
  "≈ 30× the noise" at U). Only the astronomer's hand + red pen: rings the column, then writes in the margin — a
  left hand, so it covers the word as it writes (the reveal belongs to her).
- **S67** [the printout on her laptop: a screen again after S59/S63; her saying "Wow" — not in the audio] → the
  paper lands in her hands as a fan-fold copy with the margin folded over; she leans in to whisper "What word?",
  flips the fold: **Wow!** (eyes wide, a sparkle in the music). "Nobody has heard it since" is her radio — the
  SIGNAL pill of Parts 2–3 still dark, static only. "That's next time": a NEXT TIME sticky on the printout on her
  desk. "A fair warning": one finger up + a hazard-striped tag. "Before you trust what you see in the sky": she turns
  to her window's stars and the camera pushes into her eye.
- **S68** [a text card "40 min/day": no picture; the black flashes over the whole frame: a strobe] → a giant eye (her
  peach skin, auburn brow) under a bright day sky — the first daylight in a long while, so the blackouts hit hard;
  the eye darts between a bird, a plane, a cloud, the sun; only the SKY behind it drops to black for each dart
  (≥ 0.6 s apart, never a strobe) with a BLIND tag, and the music drops out with it. A 24-hour dial collects one
  black tick per dart, then the rest of the day's rain in and sweep into one ≈ 40 min wedge while a sun runs the
  ring once. "Never notice": one more dart and nothing goes black; a "?" pops. It teases the next video, so it never
  explains the mechanism.
- **S69** [a plain end screen: loses the lead at the very end; her centred: no room for the end-screen tile] → her
  lab one last time, framed on the left third; the iris becomes a glowing 16:9 frame on the right (a tiny version of
  the eye inside, kept clear for the end-screen video tile), a NEXT ▸ chip, she points on "right here" and grins
  back at us; the printout with NEXT TIME still on her desk.

Fingerprints: S65 `magentaPlasma · tight → wide → tilt up · flat-field radio telescope, signal path, drifting sky + beam, strip-chart readout · centre → left/low + right panel · matchMorph(readout)`
· S66 `lavaHeat · locked → push → slide · line printer, greenbar printout, strength gauge, red ring, pen hand · centre/mid · matchMorph(paper)`
· S67 `labViolet · insert → face → reveal push → wide → push into her eye · home lab after Part 16, held printout, radio, sticky note, warning tag · centre/mid · zDive(eye)`
· S68 `dayBloom · close → ease back · giant eye, day sky, dark darts, 24 h dial · centre-low + upper right · matchMorph(iris)`
· S69 `labViolet · wide off-centre drift · home lab + glowing next-video frame · left third + right frame · end`.
S67 and S69 share mode + set (home-lab rule), never grammar.
Sound: bed 17 "Wow" (`scripts/compose-warm-stars-audio-p17.mjs`): Part 16's open Gsus2 lifts to a mysterious
E-minor(add9) with a thin radio glide; a slow 1977 analog-synth arpeggio in E minor, a rising glide along the signal's
path and one long swell that rises and falls with the 72-second bump; a ticking B pedal under the printer clatter
(new synthesized `sfx-printer.wav`, one per row), a stab on U, three rising notes for the ring, a hushed suspension
for the word; near-silence for her whisper, a bright sparkle for the unspoken "Wow!", a falling A-minor for "nobody
has heard it since", a playful G → C for "next time", a low "uh-oh" for the warning; a bouncy D-major staccato for
the eye that **drops out with every dark dart**; a warm D → G → D cadence and a long ring-out under the end card.
