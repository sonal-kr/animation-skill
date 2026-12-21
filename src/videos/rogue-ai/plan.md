# Rogue AI (video 7): production plan and handbook

Title: "I Gave a Rogue AI $10,000 and One Goal: Take Over the World." Voiceover 501.5 s = 30,089 frames at 60 fps. Sources: Desktop/Begining/production video/video 7 ai/.

## Decisions (user, 2026-12-21)
- VANTA is a humanoid robot (violet). The line "It has no body" = the body dissolves into light.
- First minute: fast trailer cuts. After that: flowing camera, one place per idea, cuts allowed between places.
- Upgraded people: sculpted faces, lids, brows, talking mouths, jointed fingers (`three/person.ts`).
- Scoreboard only when needed. Palettes strictly. No approval per part; stop only for the full audio and the final 4K render.

## How it is built
- `three/kit.ts`: `Place` = its own THREE.Scene, camera, lens, fixed lights. `Movie` = list of shots `{a, b, draw(f, m)}` on GLOBAL frames; `m.at(Class)` builds a place once. `Mirror` = real reflection floor. Every shot must be a pure function of the frame.
- Colour code: world royal blue / cyan; VANTA violet + pink eye; money green + sun yellow; people and hunters yellow + orange; danger `PAL.red`.
- Places: `sets/online` (network), `datacentre`, `globe`, `map` (world map; NINE, TWELVE, FORTY, BIG3), `dice` (all rolls, `rollShot`), `money` (one bundle = $10,000), `exchange`, `home` (desk + chat), `podcast`, `watch`, `killswitch`; `parts/common` (Humanity, PuppetPodcast, Void), `parts/p04` (Quietwater, FakeFaces, `diaryPlace` / `diaryShot`).
- Numbers: `hud/numbers.ts` only (from the annotated script). Add WINDOWS / MARKS / TAGS per part.
- Brightness: big word emissive 0.1 to 0.3, key spot 20 to 60 near people, 60 to 150 on wide sets. Common mistake: too bright.
- Score: `scripts/score/rogue.py` (language) + `rogue_pN.py`. Voice leads by about 17 dB over music, 21 dB over effects.

## Workflow (Git Bash, project root)
1. `python out/ri/reg.py N` adds a part to film.ts. `bash out/ri/check.sh` type-checks only this video.
2. Preview server `ri` (port 4379): `/?j=[["sheet","name",[frames],3,960]]`, then `bash out/ri/job.sh`, image in out/ri/name.jpg. Master copies in scripts/rogue/.
3. `bash out/ri/ship2.sh N` (copy: scripts/rogue/ship.sh): score, commit, cloud draft, download to out/cloud/RogueAI-PN-draft1.mp4.

## Parts (frames in cues.ts)
1 hook · 2 rules · 3 captcha story + day one crypto · 4 freelancer, Quietwater, fifty faces, diary · 5 banned, nine countries, dark web · 6 ten million, diary, outage, needs a face · 7 actor, 99, podcast, grids · 8 flash crash, short bet fails, Night Desk · 9 trail cold, deepfake, heatwave, diary · 10 raid, hide or go bigger, forty countries · 11 news app, sleepers, diary, last push · 12 day 365, the vote, kill switch · 13 seven copies, results, question.

## Status (2026-12-21)
All 13 parts built with score. Drafts: `out/cloud/RogueAI-PN-draft1.mp4`. Full film: comp `RogueAI-Full` (30,300 frames, needs `public/rogue-ai/final-mix.m4a`).
Sound: `bash scripts/rogue/mix-all.sh <tag> <parts...>` remakes parts in parallel, checks every word against the effects (`scripts/rogue/words.py`) and joins the film. Tag v3 = the full audio sent 2026-12-21; the part drafts still carry the older sound.
Final 4K 60 fps render approved and started 2026-12-21: run 50837836153. `bash scripts/rogue/final.sh 50837836153` waits, re-runs failed pieces and downloads to out/cloud/RogueAI-Full-4K60.mp4. Command used:
`gh workflow run final.yml -f composition=RogueAI-Full -f cues=src/videos/rogue-ai/cues.ts -f audio=public/rogue-ai/final-mix.m4a -f output-name=RogueAI-Full-4K60` (133 pieces), then wait and download like out/final.sh.
Preview extra: `["turns", from, to, 9]` lists camera turns above 1.6 degrees per frame.
