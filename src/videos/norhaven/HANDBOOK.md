# Norhaven (video 10, "Leave 3 AIs alone"): read this before touching anything

Voice 711.504 s = 42,690 frames at 60 fps + 200 tail = 42,890. Brief: Desktop/Begining/production video/video 10 ai/scrit/ANIMATOR-BRIEF.md (111 shots).

## Decisions (user, 2026-12-24)
- Juniper green, Ledger hot pink, Cinder orange (LANE). Ledger's coins stay gold. Robots: new premium design.
- No drafts, no approval stops: build in parts, check with stills, finish the sound, then the final 4K 60 fps render on GitHub.
- Look tests at most 5 cloud machines while video 8 renders (video 9 has the same limit). Video 9 works in the main folder; never touch it.
- Old rules still hold: no empty papers, no readable or made-up writing, few words on screen, palette only, HUD only when a number matters, voice always leads.

## Where things are
| File | What |
|---|---|
| `cues.ts` | made by `scripts/norhaven/timeline.py`: SHOT[n] = first frame, last frame, day. Word offsets inside each shot: `out/tl.txt` (run the script again to print them) |
| `blocks.ts` | who owns which of the 120 blocks at any frame; `scripts/norhaven/check.ts` compares it with the brief's score table |
| `stage.ts` | `Stage`: `city`, `bot(w, f, pose)`, `teams[w].put()`, `tomas.pose()`, `dice`, `motes`, `props`, `letter`, `set(name)` = detail set in the city, `room(name)` = indoor place |
| `sets/city-geo.ts`, `city.ts` | the whole city on a 60 m grid (x east, z to the sea, gate at z = -334, sea wall at z = 330); street lamps every 20 m are worked out in the shader (`LAMP_GLSL`) |
| `sets/sky.ts` | `MOOD`: weather and time of day |
| `sets/gate, street, tower, town, tram, rooms` | the places; `*-geo.ts` = pure geometry for the light baker (`sets/bakes.ts`) |
| `three/robot.ts`, `tomas.ts`, `dice.ts`, `mats.ts` | cast, die, windows with rooms |
| `parts/pN.ts` | shots of scene N; `parts/kit.ts` = shortcuts (`at(n, w)`, `shot(n, draw)`) |

## Commands
- Look test: `bash scripts/norhaven/look.sh <tag> '[[["sheet","a",[frames],3,960]]]'` → `out/look10/<tag>/` (one inner list = one machine; frames 900000+ are test pictures from `lookdev.ts`)
- Bundle check: `npx esbuild scripts/norhaven/main.ts --bundle --format=esm --jsx=automatic --outfile=out/nh/main.js`. Types: `npx tsc -p scripts/norhaven/tsconfig.json` (slow, run in the background)
- Dry run (no graphics, 1 s per scene): `npx esbuild scripts/norhaven/dry.ts --bundle --platform=node --format=esm --jsx=automatic --outfile=out/nh/dry.mjs --define:process.env.NODE_ENV='"production"'` then `node out/nh/dry.mjs <scene> 6 0.15,0.5,0.88`: crashes, camera jumps, and where every character stands in the frame
- Sheets for all shots: `bash scripts/norhaven/look.sh f3 "$(python scripts/norhaven/sheets.py 0.3,0.82)"`, or only some: add `s4 23 88`
- Soundtrack: `gh workflow run score.yml --ref video10-alone -f script=norhaven.py -f slug=norhaven`
- `tint` of a scanned material is its real final colour (`MEAN` in kit.ts divides the dark scans out)
- `node_modules` here is a junction to the main folder: never delete it with a recursive delete.

## Final render
- The soundtrack is finished: `public/norhaven/final-mix.m4a` (714.83 s, voice 17.5 dB over the music)
- Full-film frames with the scoreboard: `gh workflow run stills.yml --ref video10-alone -f composition=Norhaven-Full -f frames="3118 13518"`
- Start: `gh workflow run final.yml --ref video10-alone -f composition=Norhaven-Full -f cues=src/videos/norhaven/cues.ts -f audio=public/norhaven/final-mix.m4a -f piece=170 -f concurrency=2 -f parallel=15 -f output-name=Norhaven-Full-4K60`; failed pieces: `gh run rerun <id> --failed`
- Runs on GitHub alone, PC off (`scripts/norhaven/relay.sh`): run 1 = 51480764754 (pieces 0-59), run 2 = 60-174 on 5 machines, run 3 = 175-254 starts itself when video 9's final is over (at the latest when run 2 is out of pieces), waits for runs 1 and 2, repeats failed pieces, joins the film. Never change drawing code while they run.
- The join (`scripts/film/join.sh`, from main) sets exact frame times and must print IN SYNC; after the download check again with `node scripts/film/sync.mjs --check <film.mp4> 42890`
- Machines (agreed with the video 9 chat): 5 each while video 8 renders, then 10 each; a final may use 15 while the other stays at 5. Tell the other chat before starting a final.
