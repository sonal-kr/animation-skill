# Scene & Metaphor Blueprint — <video title>

slug: `<slug>` · duration: <s> s / <frames> f @ 60 · speakers: narrator, <ids> · timeline: `public/<slug>/timeline.md`

## Video arc
| scene | frames (global) | narrator beats | emotion | world mode | camera grammar | exit |
|---|---|---|---|---|---|---|
| S01 | 0–900 | 0–6 | wonder | voidNight | orbital wide | zDive(crater) |
| … | | | | | | |

Check: modes never > 2 in a row · grammar never repeats consecutively · transition kinds never 3 in a row.

---

## S01 · <short-name>

**Narration (beats n–m):** "<exact words>"
**Core idea:** <one sentence>
**Emotion:** <feeling> → <feeling at the end of the scene>

### Metaphor
| candidate | readable | can move | feeling | new | camera | total |
|---|---|---|---|---|---|---|
| physical: … | | | | | | |
| scale shift: … | | | | | | |
| everyday mirror: … | | | | | | |
| living: … | | | | | | |

**Chosen:** <literal, specific description of the world and its mechanism>
**Hero:** <object> — 2D / 3D (`ExtrudedPath` / slab / sphere …) — entry: <preset>, from <direction>, at beat <n>
**Mechanism beat:** <stressed word> (frame <f>) → <what the hero does>

### World
- Mode: `<mode>` + bespoke shift: <accent rotation / swaps>
- Camera grammar: <grammar> · hero position: <…> · horizon: <…>
- Depth plan:
  - farSky: …
  - background: …
  - midground: …
  - subject (3D?): …
  - foreground framing mass: …
  - overlayFx: …

### Motion beats
| local frame | from timeline | event | preset / helper |
|---|---|---|---|
| 0 | scene start | camera pulling back from previous dive | TACTILE_WEIGHT springTrack |
| | beat n start | hero slam | HEAVY_SLAM · impacts · ImpactBurst |
| | +2–4 | neighbours ripple | impactReaction |
| | beat n+1 | props cascade (pattern: …) | Cascade step 4 |
| | stressed "<word>" | emphasis re-slam | emphasizeAt |
| | pause | exit transition | zDive / matchMorph / whip |

### Character
- Presence: none / reacting / speaking — **reason:** <experiencer · emotion · dialogue · human scale>
- Cast: id `<id>`, gender, skin, hair style + colour, wardrobe (+ colour overrides), glasses / facial hair
- Reactions per narrator beat: beat n → `curious`, beat n+1 → `shocked`, …
- Lines spoken here: <frames>, gestures: auto · jumps / entrances: …

### Exit
- Kind: <zDive | matchMorph | whip> · through / from: <object or shapes> · frames: <n>
- Next scene receives: <how it absorbs the momentum>

**Fingerprint:** `<mode> · <grammar> · <hero archetype> · <hero-pos>/<horizon> · <transition>(<object>)`
Ledger check: max shared fields with ledger = <n> (≤ 2) · with last 3 scenes = <n> (≤ 1) ✅
