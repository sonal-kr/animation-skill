# Motion physics — heavy, snappy, magnetic

Everything moves like a precision-machined physical object snapping into place with magnetic force: fast
acceleration, a decisive overshoot, a tight settle. Nothing drifts linearly; nothing eases in slowly.
Implementation: `src/components/hybrid-kit/motionPhysics.ts` (pure functions of `frame`, `fps`).

## 1. Presets (fps = 60)

| preset | config | use for | measured behaviour (0→1) |
|---|---|---|---|
| `HEAVY_SLAM` | `{ mass: 1.4, stiffness: 280, damping: 18 }` | hero objects, 3D titles, major focal props | reaches target ≈ f10, raw peak 1.20, settled ≈ f50 |
| `SNAPPY_POP` | `{ mass: 0.7, stiffness: 360, damping: 16 }` | icons, UI callouts, secondary props, pose changes | reaches target ≈ f7, peak ≈ f12, settled ≈ f25 |
| `TACTILE_WEIGHT` | `{ mass: 2.2, stiffness: 180, damping: 22 }` | camera pushes/pans/orbits, heavy slabs, terrain shifts | reaches target ≈ f18, peak 1.12, settled ≈ f62, no jitter |
| `ELASTIC_SQUASH` | `{ mass: 0.9, stiffness: 420, damping: 10 }` | landings, jumps, gestures, reactive impacts | bounce value b decays over ≈ 57 f |

`springAt(frame, fps, preset, delay)` gives the raw spring; `shapedSpring(..., overshoot)` rescales the first overshoot
so it peaks at an exact value (default 1.08) while keeping the preset's timing.

## 2. The 3-phase entry (anticipation → overshoot → settle)

`threePhaseEntry({ frame, fps, delay, preset, mode, from })` → `{ scale, x, y, rotate, opacity, phase, snap }`

| phase | frames | what happens |
|---|---|---|
| 1 anticipation | 3–5 (default 4) | scale dips to 0.85 (→ 0.82 for `appear`), position pulls back 15 px along the travel direction, opacity ramps in |
| 2 snap | ≈ 10–15 | spring fires: scale passes **exactly 1.08**, position overshoots past target |
| 3 settle | ≈ 10 | crisp settle to 1.0; ambient drift fades in as `snap → 1` |

Measured `HEAVY_SLAM` entry scale per frame: `0.85 0.85 0.84 0.82 0.82 | 0.83 … 1.04 1.06 1.07 1.08 1.08 | 1.07 1.06 … 1.00`.

Modes: `appear` (arrives), `emphasis` (already visible: dip and re-slam on a key word), `exit` (swell, then snap away).
Components: `KineticWrapper` / `useKinetic` (2D), `Kinetic3D` (3D group), `ExperiencerCharacter enterAt/exitAt`.

**Direction of travel** is a storytelling choice: drop from above for weight, rise from below for growth, slide in from
the side the camera is moving toward. Rotation on entry (`fromRotate` 6–15°) for playful props only.

## 3. Impact ripple

When a heavy element lands (its `impacts` frame = entry start + anticipation + ≈ frames to first target crossing):
1. The lander squashes: `elasticSquash(frame, fps, impactFrame, 0.12–0.18)` → `scaleX = 1 + b`, `scaleY = 1 − b`.
2. Neighbours react **2–4 frames later** (nearer = earlier): `impactReaction(frame, impactFrame, distancePx)` returns a
   damped shockwave → `scale` (±6 %), `lift` (hop up to 10 px), `shadowScale` (to 1.25×). Hook: `useImpactReaction`.
3. Ground FX: `ImpactBurst` = expanding flattened shockwave rings + 8–18 deterministic dust/spark pills with gravity.
4. Optional camera kick: add a 2–3 px `TACTILE_WEIGHT` key on `y` at the impact frame (never shake randomly).

The impact frame of an entry is when its spring first reaches the target: use `impactFrameOf(delay, preset)`
(≈ `delay + 14` for `HEAVY_SLAM`, ≈ `delay + 11` for `SNAPPY_POP` with the default 4-frame anticipation).

## 4. Staggered cascade

Never animate a group simultaneously. `staggerDelay(index, count, step = 3–5, pattern)` — patterns:
`sequential`, `reverse`, `center-out`, `edges-in`, `shuffled` (seeded). Every pattern is a strict ranking, so no two
items ever share a start frame. For spatial groups use `radialStagger(x, y, originX, originY)` so a cascade travels
outward from the impact point like a wave. Component: `<Cascade delay step pattern positions>`.

Pick the pattern from meaning: growth → center-out; convergence → edges-in; reading order → sequential;
swarm/chaos → shuffled; a ripple from an impact → radial.

## 5. Continuous living motion (zero static frames)

Every element not currently entering keeps moving:
- `ambientDrift(frame, fps, { bob 3–10 px, period 2.4–4.2 s, tilt 1–4°, seed })` — phase is seeded so neighbours never
  move in unison.
- `breathe(frame, fps, period, seed)` → −1..1 for glow intensity, emissive pulses, particle density.
- Slow 3D orbital tilt: keep a `TACTILE_WEIGHT` camera track that always has a next key (orbit ± 4–10° per beat).
- Particle drift: background particles advance along seeded paths every frame.
- Audio-reactive pulse: `useVoiceAmplitude()` → add 0–4 % scale or glow on narrator emphasis (subtle).
- Characters: breathing shrug, blinks every 2.6–5 s (`blinkAt`), micro head motion.

A frame where nothing moves fails the checklist.

## 6. Camera physics

Camera = `StageCamera { x, y, push, roll, orbit, tilt }` passed to `TactileStage`, animated with
`springTrack(frame, fps, keys)` using `TACTILE_WEIGHT` (default). Each key adds a 5 % wind-up opposite to the move.
Moves superpose, so an interrupting key never pops.

Key the camera to **narrator beats**: one move per sentence (push on revelations, orbit on "look around", pull out on
scale reveals, pan on lists). Hold between beats is never a dead hold — let the last spring settle and keep orbit drift.

## 7. Timing tables (60 fps)

| thing | frames |
|---|---|
| anticipation | 3–5 |
| icon pop to rest | 10–14 |
| hero slam to rest | ≈ 28–35 |
| stagger step | 3–5 |
| neighbour reaction delay | 2–4 |
| shot length | 72–360 (1.2–6 s) |
| scene transition | zDive 36–48 · matchMorph 28–36 · whip 22–30 |
| reaction pose change | spring-in ≈ 12 |
| blink | 7 |

## 8. Banned
Linear easing on visible motion · fade-only entrances for major elements · simultaneous group entrances · static
frames · hard cuts · `Math.random()` · CSS keyframe animations · time-based (`Date.now`) logic.
