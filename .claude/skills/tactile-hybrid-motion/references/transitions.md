# Seamless transitions — zero hard cuts

Every scene physically flows into the next. Build the video with `SeamlessSeries` (or `TransitionSeries` with the kit
presentations); a scene without an `out` link throws an error.

```tsx
<SeamlessSeries scenes={[
  { id: "S01-orbit", durationInFrames: 900, node: <S01 offset={0} />,
    out: { kind: "zDive", frames: 42, props: { focusX: 0.62, focusY: 0.44, rim: "#34E8F5" } } },
  { id: "S02-cell", durationInFrames: 780, node: <S02 offset={858} />,
    out: { kind: "matchMorph", frames: 32, props: { fromPath, toPath, fromColor: "#8A3BFF", toColor: "#8CFF2A" } } },
  { id: "S03-street", durationInFrames: 840, node: <S03 offset={1606} />,
    out: { kind: "whip", frames: 26, props: { direction: "left", slabColors: ["#2F9E44", "#7BE04A", "#FFC72C"] } } },
  …
]} />
```

Scene offsets: a scene starts at `sum(previous durations) − sum(previous transition frames)`. Pass that offset to the
scene so it can convert global timeline frames (narrator beats, character words) to local ones.

## 1. Z-axis camera dive — `zDive({ focusX, focusY, openX?, openY?, depth?, rim? })`

The camera pushes straight *through* an object (doorway, lens, atom, pupil, screen, tunnel, cell pore, crater) and the
next world opens from inside it.

- Exiting scene scales up to `depth` (default 9×) around the focus point with a cubic ease-in, fading only in its last 25 %.
- Entering scene appears through a growing circular iris at the focus, scaling 0.35 → 1 and drifting to `openX/openY`;
  a glowing rim (`rim`, the "lens edge") flashes at the iris boundary.
- Timing: `heavyTiming(36–48)` (TACTILE_WEIGHT spring).

Staging rules:
1. In the last ~1 s of the exiting scene, push the stage camera toward the same focus (`push` 0.3 → 0.6) so the dive
   continues an existing move — the transition is the climax of the push, not a separate event.
2. The focus object must be the luminance focal point when the dive starts (brightest, centred within 20 % of frame).
3. The entering scene's first camera key should still be pulling back (`push` 0.3 → 0 over 20 frames) to absorb momentum.
4. Use for: scale changes (planet → city → cell → atom), entering a mind/screen/document, "let's look inside".

## 2. Geometric match-cut morph — `matchMorph({ fromPath, toPath, fromColor, toColor, rim? })`

The primary shape of scene A transforms into the focal object of scene B.

- Paths are SVG `d` strings in 1920×1080 frame coordinates (single closed outline each). Build them with
  `@remotion/shapes` (`makeCircle`, `makeRect`, `makePolygon`, `makeStar` …, then `translatePath` from `@remotion/paths`)
  or bespoke paths. Both outlines are resampled to 128 matched points with the same winding and a best-fit start point
  (`prepareMorph` / `morphPath`), so any two closed shapes morph without twisting.
- Scene A fades under the travelling shape (35 % → 60 %); scene B fades in (40 % → 65 %); the shape holds full opacity
  until 85 %, then hands off to B's real focal object, which should start its own `emphasis` entry at the handoff frame
  so the shape seems to *become* it.
- Colour crossfades `fromColor → toColor`; a rim stroke pulses mid-flight.
- Timing: `slamTiming(28–36)` (HEAVY_SLAM spring — the shape lands with weight).

Pairing ideas (invent new ones per script): planet → cell nucleus · coin → clock face · raindrop → eye · hexagon tile →
beehive cell → molecule ring · speech bubble → cloud · heart → apple · city block → circuit chip · tree rings → vinyl → galaxy.
For a 2D → 3D upgrade, have B's hero be an `ExtrudedPath` of the same `toPath` with `inflate` animating 0 → 1.

## 3. Directional whip-parallax — `whipParallax({ direction, slabColors })`

Foreground layers wipe across the frame at **2× speed** while background layers slide at **0.5×**.

- The presentation provides a `WhipContext` offset; every `DepthLayer`/`Stage3D` multiplies it by its depth factor
  (farSky 0.25 · background 0.5 · midground 0.8 · subject 1 · foreground 2 · overlayFx 2.4).
  → Scenes built from DepthLayers get true multi-plane parallax for free.
- 2–4 capsule slabs in the *incoming* world's colours sweep across at 2× and fully cover the seam at the midpoint, where
  the scenes swap.
- Timing: `heavyTiming(22–30)`.

Use for: lateral story moves (meanwhile / elsewhere / next step / lists / timelines), same-scale location changes,
energetic tonal shifts. Direction follows narrative flow (left = forward in time/progress, up = rising, down = digging).

## 4. Timing
`heavyTiming(n)` / `slamTiming(n)` are `physicsTiming(preset, n)`: the preset's spring is time-scaled so it first
reaches the target at 80 % of the transition and spends the rest in its overshoot/settle. (A settle-stretched spring
would finish the visible move in the first third and read like a cut.)

## 5. Choosing

| narrative link | transition |
|---|---|
| zoom in / out in scale, "inside", "deeper", "within" | `zDive` |
| A *is like* B, A *becomes* B, same shape different meaning | `matchMorph` |
| next item, elsewhere, meanwhile, contrast, time skip | `whip` |

Never use the same transition kind three times in a row. Never reuse the same dive object or morph pair in one video.
Record the transition in each scene's fingerprint (`layout-ledger.md`).

## 6. In-scene transitions
Inside a scene (shot changes within one environment) the camera itself carries continuity: `springTrack` moves,
foreground framing masses wiping past the lens, or a `KineticWrapper exitAt` + new `Cascade`. Still no cuts.
