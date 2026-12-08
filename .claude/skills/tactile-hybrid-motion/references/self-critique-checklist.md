# Self-critique verification checklist

Run for every scene before calling it done. Render stills (`--scale=0.5`) at: the hero's anticipation frame, its
overshoot peak (`impactFrameOf(...) + 5`), a mid-beat frame, a character-speaking frame (if any), and the exit
transition midpoint. Inspect each image. Mark every line ✅ / ❌; fix all ❌ and re-render before reporting.

## A. Heavy motion
- [ ] Every visible move comes from a kit spring preset; no `interpolate` with linear easing drives visible motion.
- [ ] Hero entry shows the 3–5 frame dip (scale ≈ 0.82–0.85 or 15 px pull-back) and peaks at 1.08 (check the stills).
- [ ] Preset matches role: hero `HEAVY_SLAM`, props/icons `SNAPPY_POP`, camera/slabs `TACTILE_WEIGHT`, landings `ELASTIC_SQUASH`.
- [ ] Every landing has squash, neighbour reactions 2–4 frames later, shadow spread, and an `ImpactBurst` or particle response.
- [ ] No group starts simultaneously; stagger step 3–5 frames, pattern chosen for meaning.
- [ ] No static frame: pick 3 random frames 2 apart and confirm something moves between them (ambient drift, camera, particles).
- [ ] Camera has a move on every narrator sentence, keyed to the timeline, with `TACTILE_WEIGHT`.

## B. Transitions
- [ ] The scene enters and exits through `zDive`, `matchMorph` or `whip` — no hard cut anywhere (`SeamlessSeries` builds).
- [ ] The transition kind fits the narrative link (scale → dive, "becomes" → morph, "next/elsewhere" → whip).
- [ ] The dive focus / morph shape is the luminance focal point at the transition start.
- [ ] Not the same transition kind three times in a row; no repeated dive object or morph pair in the video.
- [ ] Transition sits inside a narrator pause, never across a word.

## C. Visual language
- [ ] No black outlines; strokes are interior detail with round caps.
- [ ] Exactly one luminance focal point; contrast target met (`contrastRatio`).
- [ ] Shadows/AO are tinted shades, nothing grey or pure black.
- [ ] Every solid form has base / shade / light steps and a rim light on the glow-facing edge.
- [ ] 3D materials matte (roughness 0.65–0.85); hero's main face points into the key light (not a dark hole).
- [ ] Depth: at least 4 layers in use; foreground framing mass present in ≥ half the shots.
- [ ] Grain + vignette present; no CSS blur/drop-shadow on large or zooming layers.
- [ ] Minimal text, on chips or glowing; no captions.

## D. Anti-template
- [ ] Environment, metaphor and hero are specific to this scene's words (could not be pasted into another script).
- [ ] Camera grammar differs from the previous scene; hero position not centre-centre twice in a row.
- [ ] Fingerprint passes the ledger rules (≤ 2 fields shared with any ledger entry, ≤ 1 with each of the last 3 scenes).
- [ ] Nothing copied from `KitShowcase` or a previous video's scene file.

## E. Voice & characters
- [ ] Character present only where the blueprint states a reason (experiencer / emotion / dialogue / human scale).
- [ ] Mouth moves only during that character's own segments; closed and reacting during narration.
- [ ] Reaction poses change with narrator beats; no pose held > ~4 s without a micro-change; blinks + breathing visible.
- [ ] Gesture springs in at line start, nods on words, squash/pump on stressed words.
- [ ] Character style lock: rounded primitives, minimal face, rim light, AO at neck/collar/cuffs, contact shadow.
- [ ] Wardrobe matches the setting; cast varies in gender / skin / hair across the video where there are several characters.

## F. Technical
- [ ] `npm run check` passes.
- [ ] No `Math.random`, `Date`, timers or CSS animations; all randomness seeded.
- [ ] fps 60, 1920×1080 design space; durations come from the timeline.
- [ ] Global → local frame offsets correct (narrator beats line up with the audio in the studio).
- [ ] No third-party channel, studio or brand names anywhere (code, comments, text, file names).

## Report format
```
Scene S03 · membrane-gate — A 7/7 · B 5/5 · C 8/8 · D 4/4 · E 6/6 · F 5/5
Fixed: hero face was dark (rotated toward key light); cascade used center-out → edges-in to match "closing in".
Fingerprint: magentaPlasma · macro cross-section · porous membrane disk · low-left/curved · zDive(pore)
```
