# Anti-template & script-adaptive environment engine

The kit gives physics, layering, light and transitions. It never gives scenery. Every scene's world is invented from
the exact words and emotion of its narration, and checked against everything made before.

## 1. Metaphor invention method (per scene)

1. **Extract** from the scene's narrator beats: the *claim* (what is true), the *mechanism* (how it works), the
   *quantity/scale* (how big, how many, how fast), the *feeling* (what the viewer should feel).
2. **Ask four questions** and write one candidate per question:
   - *Physical*: if this idea were a machine, place or object you could touch, what would it be?
   - *Scale shift*: what does it look like 10⁶× bigger or smaller than reality?
   - *Everyday mirror*: what daily human experience has the same structure (queue, traffic, kitchen, library, post office)?
   - *Living*: if it were a creature or ecosystem, how would it behave?
3. **Score** candidates 1–5 on: instantly readable without text · can *move* (has a mechanism to animate) · matches the
   feeling · new vs. ledger · lets the camera do something interesting. Keep the highest total.
4. **Make it literal and specific**: not "data flows" but "glowing pill-shaped parcels sliding down a spiral chute into
   a sorting dome"; not "the immune system attacks" but "orange spiky hunters swimming in formation along a dashed
   magenta trail toward a wall of green capsule cells".
5. **Choose the hero** (one object carrying the idea) and its **mechanism beat** (the moment it does the thing — usually
   on the narrator's most stressed word).

Metaphors must come from *this* script. Never pick from a stock list; examples elsewhere in this skill only show the
level of specificity required.

## 2. Camera grammar catalogue

Pick per scene; never the same grammar in two consecutive scenes; at least 4 different grammars per 10 minutes.

| grammar | stage setup | good for |
|---|---|---|
| macro cross-section | sliced object, layers visible, slow orbit 4–8°, `ExtrudedPath` slices in 3D | insides, structure, "made of" |
| isometric cutaway | 30° iso grid ground, `orbit` locked, pans along the grid | systems, cities, processes, flows |
| orbital wide | horizon curve + hero sphere, `orbit` sweep 10–20°, farSky stars | scale, overview, cosmic context |
| subterranean layer | horizontal strata, camera descending (`y` springs down per beat) | history, depth, hidden causes |
| abstract data void | voidNight, floating rounded chips + glowing paths, deep `push` | numbers, information, comparisons |
| through-frame POV | dark foreground frame (cockpit, window, microscope ring, doorway) 30–40 % of edge | experience, discovery, "you" scenes |
| worm's-eye | ground plane tilted up, hero towering, `tilt` −6° | awe, threat, scale against humans |
| top-down map | flat plan view, paths animating, slow push | journeys, spreading, territory |
| tracking side-scroll | side elevation, layers whipping at depth factors, character walking | stories, sequences, time passing |
| dolly-through | camera travels along a tunnel/chute of repeating elements | processes, pipelines, journeys inward |
| split-plane | two worlds separated by a membrane/horizon, camera crossing it | comparisons, before/after, inside/outside |

## 3. World-mode selection
Choose from the scene's *feeling*, then shift hues for uniqueness:
- wonder, mystery, cosmic, information → `voidNight`
- everyday, safety, nature, resolution → `dayBloom`
- energy, transformation, infection, power → `magentaPlasma`
- crisis, heat, pressure, danger → `lavaHeat`
- explanation, investigation, workshop → `labViolet`

Within a video, don't stay in one mode for more than 2 consecutive scenes; a mode change should coincide with an
emotional turn in the narration. Bespoke hue shift: rotate the mode's accents by 10–30° or swap one accent for a
family colour from `design-tokens.json`, keeping the luminance logic.

## 4. Layout variety rules
- Hero position varies: rule-of-thirds left/right, low centre, high corner, off-frame-entering. Never centre-centre in two
  consecutive scenes.
- Horizon / ground line height varies (none · low · high · tilted · curved).
- Depth plan varies: some scenes 3D-hero-heavy, some pure 2D with deep parallax, some character-led.
- Foreground framing mass changes material each time (foliage, rock, glass rim, cells, clouds, machinery).
- Density varies with pacing: calm scenes 40–80 particles, energetic 150–220.

## 5. Fingerprints & the ledger
Each scene gets a fingerprint of 5 fields:

`world-mode · camera-grammar · hero-archetype · layout(hero-position/horizon) · exit-transition(object)`

e.g. `magentaPlasma · macro cross-section · porous membrane disk · low-left/curved · zDive(pore)`

Rules (checked in Step 2, recorded in Step 4):
1. A new fingerprint may match any **ledger** entry on at most 2 fields.
2. It may match each of the **previous 3 scenes** of the same video on at most 1 field (world mode excepted when the
   story stays in one place).
3. Exact repeats of a hero archetype + camera grammar pair across videos are forbidden.
Append new fingerprints to `../layout-ledger.md` with the video slug and scene id.
