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
**Metaphor (revised 2026-12-09):** isometric cutaway of a space-station module (padded walls, rails, porthole, trusses +
solar wings) drifting slowly while Earth scrolls by underneath; the lead floats gently inside; the warm star on the wall screen; an "ALIENS?" dial whose needle is the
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
