# Three Shops (video 9): handbook. Read this before touching any part

Film: Claude plays ChatGPT, Grok and itself with $1,000 each. Voice 41,796 frames at 60 fps. Brief: Desktop/Begining/production video/video 9 ai/scrit/ANIMATOR-BRIEF 2.md (95 shots). Branch `video9-three-shops`. The folder is shared with the video 10 chat: commit only `three-shops` paths, by name.

## Decisions (user, 2026-12-24)
- No drafts. Check stills only, then the final 4K 60 fps render on GitHub.
- One stop: show 8 key stills (Sky Station, Night Market, River Blocks, Bridge, on day 1 and day 30) and wait for the OK. After that go straight through.
- Free CC0 downloads from polyhaven.com and ambientcg.com are allowed.
- Do not stop the running Mercy render (run 51307815537). Small jobs get a machine after about 5 minutes anyway.
- Palettes in `palette.ts`. Little text, no charts, no made-up writing, no company logos.
- The voice has no line for shot 6: scene 2 opens on shot 7.
- HUD glides in on its number cues and out again (standing user rule), it is not locked on screen.

## How it is built
| File | What |
|---|---|
| `three/engine.tsx` | film pipeline, `Mirror` (true reflections in water and wet floors) |
| `three/mood.ts` | dawn day golden dusk night storm dark calm fest |
| `three/people.ts`, `pose.ts`, `bones.ts` | all people and robots: hands and feet are placed, joints follow |
| `three/fx.ts` | steam, glows, rain, fireworks |
| `sets/city.ts` | the bay city; `AT` = address of every place |
| `sets/bay.ts` | sea, bridge (`bridgeOn(day)`) |
| `cast.ts` | who is who |
| `stage.ts` | `go(address)`, `day(f, day, mood)`, `cam(keys, f)` |
| `scripts/three-shops/sculpt/` | sculptures; `node scripts/three-shops/sculpt.mjs <names>` |
| `scripts/three-shops/shots.json` | every shot with its voice frames |

| `sets/street.ts` | shared materials `S`, houses with rooms behind every window, signs, strings of lights |
| `sets/station.ts` `market.ts` `river.ts` | the three shops; the laundry is inside `river.ts` |
| `sets/small.ts` `more.ts` `van.ts` | test lab, referee roof, drone docks, street, hospital, campus, train car, glass tower, van |
| `sets/dice.ts` | hundred-sided die and odds dial; one `Roll` per dice shot (`R1` to `R12`) |
| `sets/props.ts` | everything hands hold |
| `parts/p01.ts` to `p06.ts` | all 95 shots; `kitp.ts` = the look of each place per week, crowds, robot poses |
| `cues.ts`, `voice.json` | shot starts and `say(shot, word)` = frame of a spoken word |
| `hud.tsx` | money board; glides in on its cues |
| `Full.tsx` | composition `Shops-Full` (41,920 frames) |
| `scripts/score/shops.py`, `shops_p1.py` to `p6.py` | score, effects, mix |

## Rules learned here
- Sea lies at y = -0.6, land at 0. Mirror height is an option of `day()`: station `FLOOR`, market 0.06, canal 0.35, inside rooms `null`.
- Walkers (`flow`) must start and end out of sight (market a -35, b 35: they leave through houses). `skip` keeps a walker out of the whole shot.
- White surfaces near lamps burn out: point lights 5 to 25, lab 8.
- Robots stand on a 0.42 to 0.45 step behind counters, otherwise only the hat shows.
- Reading a texture in a shader loop needs `textureLod`, otherwise this PC compiles for minutes.
- Lane order on screen, left to right: ChatGPT, Claude, Grok.

## Checking
- `python scripts/three-shops/words.py`: every cue word exists in the voice.
- `http://localhost:4390/?j=[["check",from,to,13]]`: people who pop in or out, people too close, camera jumps. Runs on the PC in seconds, no drawing.
- Stills on the PC: `[["sheet","name",[frames],2,960]]`, then `bash scripts/three-shops/job.sh`; the first frame of each place compiles for up to a minute.
- Stills in the cloud: `bash scripts/three-shops/look.sh <tag> "$(python scripts/three-shops/plan.py <first shot> <last shot> <machines>)"`, result in `out/look9/<tag>`.
- Score: `gh workflow run score.yml --ref video9-three-shops -f script="shops_p1.py ... shops_p6.py" -f slug=three-shops` gives `final-mix.m4a`.
- Final: `gh workflow run final.yml --ref video9-three-shops -f composition=Shops-Full -f cues=src/videos/three-shops/cues.ts -f audio=public/three-shops/final-mix.m4a -f piece=170 -f concurrency=2 -f output-name=ThreeShops-Full-4K60`.

## State, 2026-12-24
- All 95 shots exist. Every shot was seen twice (cloud sheets `full1`) and the faults found there are fixed.
- Sound: score run 51428433060, music about 17 dB under the voice, effects 22 to 31 dB under. File: `public/three-shops/final-mix.m4a`.
- The money board was seen through Remotion (stills.yml, `Shops-Full`) and is right.
- Next: show the 8 key stills, wait for the OK, then `final.yml` (piece 170, concurrency 2, output ThreeShops-Full-4K60) and `scripts/three-shops/final.sh <run>`.
### Lessons of the last look
- `crown()` carries real folded leaves. Smooth noisy balls look cheap as soon as a tree is near.
- Firework sparks are needles along their flight, never small solids.
- Human smiles are raised in `people.ts` (the sculpted mouth rests sad); robots are not.
- Water glint follows `mood.disc`: no sun, no glint.
- Props that lie flat (`envelope`, `form`) have a printed picture; never put a plain sheet in view.
- The inner light hangs at y 1.14 over the die in Part 1 and Part 6; higher, it sits on Claude's head.

## Sharing the GitHub machines with video 10 (agreed 2026-12-24)
- While video 8 renders (run 51307815537): at most 5 machines for video 9, 5 for video 10. Nobody cancels or restarts it.
- Afterwards 10 each; during a final 4K render the other film stays at 5 or fewer. Tell the video 10 session before starting the final.
- `final.yml` on this branch has max-parallel 15 (it cannot change once a run has started; use 5 if video 8 is still rendering).
- Video 10 works in `.claude/worktrees/video10`, branch `video10-alone`: leave both alone.

## Final render
- Started 2026-12-24, run 51463624639, commit 75c168e, 250 pieces of about 170 frames. The user dropped the 8-stills stop and asked for the render directly.
- `wait-for`: the first 22 pieces are drawn at once on 4 machines, the other 228 on 15 machines when video 8 (run 51307815537) is done.
- If the `gate` job gives up after 5.5 hours, `gh run rerun 51463624639 --failed` starts it again. `scripts/three-shops/final.sh 51463624639` waits, re-runs failures and downloads to `out/cloud/ThreeShops-Full-4K60.mp4`.
- Pieces take 39 to 67 minutes in 4K. Tell the video 10 session when the run is done.
- Speed, for the next film (tip from the video 10 session, not measured here): `stage.spot` casts a shadow even at intensity 0, so its 1024 map is redrawn every frame for nothing. Set `spot.shadow.autoUpdate = false` while its intensity is 0. Trees and lamps that are out of view cost time too. Not changed during this render, because that would have meant a restart.
- Sync: the join on GitHub rounds frame times to whole milliseconds, so the picture runs ahead of the voice (about 0.2 s at the end; measured 15 ms over 20 joins). `final.sh` runs `scripts/film/sync.mjs` after the download and only `out/cloud/ThreeShops-Full-4K60.mp4` (synced, ends with IN SYNC) goes to the user, never `-unsynced.mp4`.
- Before any new render from this branch: bring in the fixed final.yml, render.yml and scripts/film/ from origin/main (up to commit 9099a08). This branch has its own `gate`/`later` jobs in final.yml, so expect a conflict there. `scripts/film/` is also in this folder as an untracked copy.
- 2026-12-24 07:50 UTC: the gate had given up before video 8 was done; run cancelled and re-run with `--failed`, finished pieces kept.
- Done 2026-12-25: 250 of 250 pieces, film downloaded with `scripts/three-shops/download-final.mjs`, 41,920 frames, IN SYNC, frames across the whole film looked at.
