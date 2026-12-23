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

Preview: launch config `ts`, `http://localhost:4390/?j=[["sheet","name",[frames],2,960]]`, then `bash scripts/three-shops/job.sh`; pictures land in `out/ts/`.
