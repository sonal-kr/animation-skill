# Crash (video 11): three AIs crash the stock market of Auren

Branch `video11-crash`, worktree `.claude/worktrees/video11`. 43,080 frames at 60 fps, composition `Crash-Full`. Shot list: `ANIMATOR-BRIEF.md` in the video 11 folder on the Desktop.

## How it is built
- One world, one camera. Every place stands somewhere in Auren (`sets/world.ts`); far places are reached by diving through a surface in which the next place is already visible (`dive` in `parts/kit.ts`, `Gate` in `stage.ts`). One blackout only: the key in shot 4.
- `stage.ts` holds the camera path (keys `K(frame, position, look, fov)`), light, weather and gates. A key exactly on a gate frame belongs to the place before the gate.
- `parts/p1..p8.ts` = scenes 1 to 8, joined by `parts/all.ts`. A shot is `shot(n, draw)` or `span(a, b, draw)`.
- `market.ts` is the only truth for tower heights, market number, money. Towers, `hud.tsx` and `scripts/score/crash.py` follow it.
- `say(shot, "word", k)` gives the frame of a spoken word. The words are whisper spellings ("role" for roll, "nour" or "nor" for Noor, "880" is "eight hundred eighty").
- Lane order Juniper, Ledger, Cinder from left to right: looking to +z Juniper stands on +x, looking to -z on -x.
- Textures and most people come from `public/moth`; paths with `@` come from `public/crash`.
- The control room cuts through the wall of the hall: fins of the hall are interrupted there (`sets/floor.ts`).
- People close to the lens are `s.people.add(adult(i), …)`; `T.folk` figures are only for more than about 12 m.

## Tools (`scripts/crash`)
- `dry.mjs <first> <last> <step>`: runs the film without drawing: errors, fast camera turns.
- `cloud.sh <tag> '<jobs>' "message"`: type check, commit, push, stills on GitHub, download to `out/cr/<tag>`. `sets.py` writes job lists. Run it in the background.
- `timeline.py` cues, `sculpt.mjs` robots and heads, `holes.mjs` and `cap.mjs` find and close cut-off hair.
- `score.sh <run>`: fetches the music run and prints the levels.

## Sound
- `scripts/score/crash.py` through `score.yml` (`script=crash.py slug=crash`), result `public/crash/final-mix.m4a`. Silence after the key (shot 4), in the five counted seconds (shot 76), after 770, before the last bell.
- `public/crash/voice-original.mp3` is the recording as delivered. It ends with "It was Sam Pell."; the last line of the script is missing. `voiceover.mp3` repeats "Two hundred and twelve workers." (from shot 21) at 712.1 s.

## Final render
- `gh workflow run final.yml --ref video11-crash -f composition=Crash-Full -f cues=src/videos/crash/cues.ts -f audio=public/crash/final-mix.m4a -f piece=172 -f concurrency=2 -f parallel=20 -f output-name=Crash-Full-4K60` (253 pieces). Started 2026-12-29, run 52557700560 (the first one, 52504445486, was stopped: flaws in motion). `scripts/crash/watch.sh <run> <n>` waits for it.
- After the download: `node scripts/film/sync.mjs --check <film> 43080` must say IN SYNC.
- Repairing one shot later: render only its pieces with `only`, then join with `reuse` (run ids) as described at the top of `final.yml`.

## Lessons
- Only five lamps can shine at a time; `lampsOn` in `stage.ts` picks the ones that matter most to the lens. Before that, far stadium lights stole the places and faces stayed dark.
- A dive into a phone must come along the line in front of its screen: `turn` the phone towards the lens so that the camera does not pass through its owner.
- Stills do not show motion flaws. Before a final: `scripts/crash/pops.py` (jobs for `cloud.sh`) lists every step that jumps against its neighbours, with before/after pictures. `motion.py` does the same on finished 4K pieces, `grab.sh` takes frames out of a piece.
- `cover` in `stage.ts` keeps every dive open to the end: what stands in front of the opening melts away. `air: true` on a gate = nothing real to dive into, the next place fades in with soft edges.
