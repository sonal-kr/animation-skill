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
