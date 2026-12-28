# Moth (video 13): how this film works

"I told an AI it has 24 hours to live." 107 shots, 34,388 frames at 60 fps, one single take. Composition `Moth-Full`, branch `video13-moth`, own worktree `.claude/worktrees/video13`.

## The idea
- One world (Kestrel Bay) and **one camera path**. No cuts: distant places are joined by flights or by going *into a light and out of another light* (portals).
- The world is a pure function of the frame (`film.ts` → `Stage.update(f)`), so any frame can be drawn alone.
- Colour rule: the city is warm, Moth is ice blue, danger is one of five red lamps. The narrator is a lens in the key wall.

## Files
- `cues.ts` + `voice.json`: shot table and word timing, `say(shot, "word", nth)` gives a global frame. A word that is not in the shot throws.
- `stage.ts`: camera keys `K(frame, position, look, fov, {on, ap, fo, roll})`, portals `{f, a, b, rev, c, c2}`, lights, `s.place()`, `s.lamp/shine/glow/moth`.
- `parts/s1..s8.ts`: the scenes (`S1K` = camera, `S1` = shots, `D1` = portals, `clock1` = hour of day). `parts/trio.ts`: the two mornings at the wall. `parts/kit.ts`: shortcuts.
- `sets/*.ts`: world, city, pier, switch room, depot, trams, harbour, hospital, homes, civic, attic + shadow plays, roof, dice. `things.ts`: what people hold, memory pictures.
- `three/people.ts` + `scripts/moth/sculpt*`: sculpted people (`node scripts/moth/sculpt.mjs B-nell`), written to `public/moth/mesh`.
- `hud.tsx`: hours, copies and red lamps glide in only when they matter. `Full.tsx`: the composition.
- `scripts/score/moth.py`: the soundtrack (score.yml, `script=moth.py slug=moth`). `public/moth/final-mix.m4a` is the finished sound.

## Colour grade
- `three/grade.ts` is the whole grade: one shader (OKLab, last step before the grain) and `CUES`, the look per stretch of film `[middle frame, half length of the change, look]`. Changes sit inside the light passages or drift slowly, so they are never seen.
- Moth's ice blue and the red lamps are protected; orange is held back to natural skin (`skin: 0` in the shadow plays, where the wall is meant to glow), neon green and heavy blue are folded in.
- Tune it in seconds without drawing the world: `node scripts/moth/gradelab.mjs '<job json>'` runs the same shader on stills that were drawn without the grade (`out/mo/g0`) and prints light and colour numbers before and after. Never feed it stills that are already graded.

## Checks
- Stills: `bash scripts/moth/cloud.sh <tag> "$(python scripts/moth/big.py 100 200 300 400)" "message"` → `out/mo/<tag>/`. Wide sheets: `scripts/moth/sheets.py first last step`.
- Camera speed without drawing: `scripts/moth/cam.ts` (degrees per frame; more than 4 is a whip).
- Sound levels: `python scripts/score/levels.py <log of the score run>`: voice must stay about 15 dB over the music.

## Final render
`gh workflow run final.yml --ref video13-moth -f composition=Moth-Full -f cues=src/videos/moth/cues.ts -f audio=public/moth/final-mix.m4a -f piece=150 -f concurrency=2 -f parallel=20 -f output-name=Moth-Full-4K60`
It must print IN SYNC; check the download with `node scripts/film/sync.mjs --check <film> 34388`.
Speed test 2026-12-28 (4K, two tabs): 38 s per frame on the bridge, slower in the ward; 150 frames per piece stays far below the limit of 340 minutes. Short test pieces: `-f cues=scripts/moth/test-cues.ts -f only="96 109"`.
