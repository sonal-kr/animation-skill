---
name: tactile-hybrid-motion
description: Turn a script + voiceover (audio file, JSON word/character timestamps, raw dialogue with Narrator and Character labels) into a high-energy hybrid 2D + 3D explainer animation in Remotion at 60 fps. Enforces heavy, snappy, magnetic spring physics; zero hard cuts; a bespoke environment and visual metaphor per scene; stylised geometric male/female human characters that appear only when the script needs a human experiencer and lip-sync only on their own lines. Use whenever the user asks to animate, storyboard, blueprint, or build scenes/videos from a script or voiceover, or invokes "tactile hybrid motion".
---

# Tactile Hybrid Motion

A production system for explainer animation that looks like **precision-machined toys in a glowing world**:
flat-vector clarity (2D SVG) fused with real volumetric depth (3D via `@remotion/three`), driven by heavy,
snappy spring physics at **60 fps**, with every scene flowing physically into the next.

Everything here is a contract. If a rule and a shortcut conflict, the rule wins.

## Files in this skill

| file | what it holds | read it |
|---|---|---|
| `design-tokens.json` | palettes per world mode, skin/hair tones, glow falloff, 2.5D shading, 3D materials & lights, geometry, depth layers, spring presets, character proportions & wardrobes | always (the kit imports it directly) |
| `references/visual-language.md` | colour & luminance hierarchy, shape grammar, 2.5D lighting recipes, 2D-vs-3D decisions, 4K performance rules | before designing any scene |
| `references/motion-physics.md` | spring presets, 3-phase entry, impact ripple, cascade, living motion, camera physics, timing tables | before animating |
| `references/transitions.md` | Z-dive, match-morph, whip-parallax — how to choose, stage and time them | before linking scenes |
| `references/voiceover-and-characters.md` | JSON formats, timeline parsing, narrator-driven beats, character casting, rig, lip-sync, reactions | when audio/characters are involved |
| `references/environment-engine.md` | the anti-template engine: metaphor invention, camera grammar, world-mode selection, layout fingerprints | Step 2 of every video |
| `references/self-critique-checklist.md` | the gate every scene must pass before it is done | Step 4 |
| `templates/blueprint.md` | the Scene & Metaphor Blueprint to fill in | Step 2 |
| `layout-ledger.md` | fingerprints of every scene already made, across all videos | Step 2 (read) and Step 4 (append) |

The reusable code lives in `src/components/hybrid-kit/` (import from `src/components/hybrid-kit`).

## Non-negotiables (the soul of the style)

1. **60 fps, spring physics only.** Every visible move uses `motionPhysics.ts`: `HEAVY_SLAM {1.4, 280, 18}` for heroes,
   `SNAPPY_POP {0.7, 360, 16}` for icons/callouts, `TACTILE_WEIGHT {2.2, 180, 22}` for camera/slabs/terrain,
   `ELASTIC_SQUASH` for landings/gestures (scaleX = 1 + b, scaleY = 1 − b). No linear motion. No floaty eases.
2. **Anticipation → overshoot → settle** for every major element: a 3–5 frame dip (to 0.85 / pull back 15 px),
   an explosive snap that peaks at **exactly 1.08**, a crisp settle to 1.0 (`threePhaseEntry`, `KineticWrapper`, `Kinetic3D`).
   Major elements never just fade in.
3. **Impacts ripple.** A heavy landing makes neighbours, ground shadows and particles react within **2–4 frames**
   (`impactReaction`, `useImpactReaction`, `ImpactBurst`, `ContactShadow spread`).
4. **Never simultaneous.** Groups cascade with a strict **3–5 frame stagger** (`Cascade`, `staggerDelay`, `radialStagger`).
5. **Zero static frames.** Between beats everything breathes: bobbing, slow orbital tilt, particle drift,
   glow breathing, audio-reactive pulses (`ambientDrift`, `breathe`, `useVoiceAmplitude`).
6. **Zero hard cuts.** Every scene exits through a Z-axis dive, a geometric match-morph or a directional whip-parallax
   (`SeamlessSeries` throws if a cut is missing).
7. **Never a template.** Each scene gets a bespoke environment, camera angle and visual metaphor invented from that
   script's words and emotion, checked against `layout-ledger.md`. `TactileStage` paints no scenery on purpose.
8. **Narrator drives the world, characters live in it.** Narrator timestamps key camera beats, reveals and transitions.
   A character's own timestamps + live amplitude drive its mouth, nods, gestures and squash — only on its lines; during
   narration it holds expressive reaction poses. Characters appear **only** when the script needs a human experiencer.
9. **Deterministic.** No `Math.random()`, no `Date`, no wall-clock. Use `random(seed)` / `rand()` from the kit. Frames
   must render identically in any order or chunk.
10. **Style lock.** No black outlines, tinted (never grey) shadows, one luminance focal point per frame, rounded
    primitives, thick rounded detail strokes, 3 tonal steps + rim light on every solid form, matte 3D (roughness 0.65–0.85).
11. **No third-party names.** Never put channel names, studio names or brand names in scripts, code, comments,
    on-screen text or file names.

## Mandatory workflow

Run these four steps **in order** for every new script. Do not write scene code before Step 2 is approved by the
user (show the blueprint and ask), unless the user explicitly says to go straight through.

### Step 1 — Script + speaker timestamp parsing

Inputs expected in `public/<slug>/`: `voiceover.(wav|mp3)`, `timestamps.json`, `script.txt` (raw dialogue with labels
like `[NARRATOR] …`, `NARRATOR: …`, `Maya: …`; lowercase `[tags]` are treated as audio/emotion tags, not speakers).

1. Run `npm run timeline -- public/<slug>/timestamps.json public/<slug>/script.txt` (add `--voice <id>=<speaker>` if the
   JSON carries voice ids but no script is given). It writes `timeline.json` + `timeline.md` next to the input.
2. Read `timeline.md`. Report to the user: duration (s / frames @ 60), speakers and their on-mic seconds, number of
   narrator beats, every character line with its frame range, and any words whose speaker looks wrong.
3. Derive **beat anchors**: narrator sentence starts (camera moves, reveals), stressed words (`stress: true` → accents,
   impacts), long pauses > 0.6 s (transition windows), character line starts/ends (gesture springs, reaction swaps).
4. Group beats into **scenes of 1.2–6 s shots** inside **8–25 s scenes**; cut points go in narrator pauses, never mid-word.

Details and accepted JSON shapes: `references/voiceover-and-characters.md`.

### Step 2 — Bespoke environment & metaphor blueprint

Copy `templates/blueprint.md` to `src/videos/<slug>/blueprint.md` and fill it for every scene:

- **Core idea** of the scene in one sentence (from the narrator's words) and its **emotion** (wonder, dread, relief…).
- **Visual metaphor** invented for *this* sentence (method in `references/environment-engine.md`): what physical
  object/world makes the idea obvious without text?
- **World mode** (`voidNight`, `dayBloom`, `magentaPlasma`, `lavaHeat`, `labViolet`) + bespoke hue shifts.
- **Camera grammar** (macro cross-section, isometric cutaway, orbital wide, subterranean layer, abstract data void,
  cockpit/through-frame POV, worm's-eye, top-down map, tracking side-scroll …) — no two consecutive scenes share one.
- **Depth plan**: what lives on farSky / background / midground / subject (3D?) / foreground framing mass.
- **Hero element** and its entry (preset, anticipation direction, impact frame, ripple victims).
- **Motion beats** table: frame → event, keyed to Step-1 anchors.
- **Character presence**: none / reacting / speaking — and *why the script needs a human here*. Casting (gender,
  look, wardrobe matched to setting), reaction pose per narrator beat.
- **Exit transition** (`zDive` / `matchMorph` / `whip`) and the physical object it travels through or morphs from.
- **Fingerprint** line (format in `layout-ledger.md`) — must not match any existing ledger entry or the previous 3 scenes
  on more than 2 of its 5 fields.

Show the blueprint to the user and wait for approval or edits.

### Step 3 — Modular Remotion component generation

Project layout per video:

```
public/<slug>/            voiceover.wav, timestamps.json, script.txt, timeline.json
src/videos/<slug>/
  blueprint.md
  Video.tsx               SeamlessSeries of scenes + <Audio> + VoiceoverProvider
  scenes/S01-<name>.tsx   one file per scene, built ONLY from kit primitives + bespoke drawing
  props/                  bespoke SVG/3D props invented for this video
```

Register the composition in `src/Root.tsx` with `fps={60}`, `width={1920}`, `height={1080}` and a `calculateMetadata`
that loads the timeline (`loadTimeline`) and sets `durationInFrames` from it.

Scene skeleton (structure, not look — fill every layer with bespoke art):

```tsx
import { useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, Stage3D, springTrack, useNarratorBeat } from "../../../components/hybrid-kit";
// + KineticWrapper / Kinetic3D / Cascade / ImpactBurst / ExperiencerCharacter as the blueprint requires

export const S03Membrane: React.FC<{ offset: number }> = ({ offset }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { beats } = useNarratorBeat(offset);                 // global → local via offset
  const b = (i: number) => (beats[i]?.startFrame ?? 0) - offset;
  const cam = springTrack(frame, fps, [                      // camera keyed to narrator beats
    { frame: 0, value: { x: 0, y: 0, push: -0.1, orbit: 0 } },
    { frame: b(7), value: { x: 60, y: -20, push: 0.25, orbit: 8 } },
    { frame: b(8), value: { x: -40, y: 0, push: 0.6, orbit: -4 }, preset: "TACTILE_WEIGHT" },
  ]);
  return (
    <TactileStage mode="magentaPlasma" camera={cam}>
      <DepthLayer depth="farSky">{/* bespoke backdrop */}</DepthLayer>
      <DepthLayer depth="midground">{/* bespoke props, Cascade, ImpactBurst */}</DepthLayer>
      <Stage3D rim="#8CFF2A">{/* Kinetic3D hero with impacts */}</Stage3D>
      <DepthLayer depth="foreground">{/* dark framing mass */}</DepthLayer>
    </TactileStage>
  );
};
```

Rules while generating:
- Use kit primitives for physics, layering, lighting, transitions, characters; draw **all scenery bespoke** per scene.
- Hero/focal objects that benefit from volume → `Stage3D` + `Kinetic3D` + tactile geometry (`ExtrudedPath` lets the same
  SVG path exist in 2D and 3D for match-cuts). Dense detail, text chips, particles → 2D layers.
- Every element: entry preset chosen by role; every group: `Cascade`; every landing: `impacts` + `ImpactBurst` + neighbour
  reactions; everything idle: `ambient` on.
- Characters: `<ExperiencerCharacter id="<speaker>" …>` with `reactions` from the blueprint; 3D twin via
  `useCharacterDrive` + `ExperiencerCharacter3D` inside `Stage3D`.
- Wrap the video in `<VoiceoverProvider timeline audioSrc>` once; add `<Audio src={staticFile("<slug>/voiceover.wav")} />`.
- Keep each scene file focused (< ~300 lines); extract bespoke props into `props/`.
- Run `npm run check` (tsc) after each scene. Preview with `npm run studio`. Verify with **single stills only**
  (`npx remotion still <id> out/s.png --frame=<f> --scale=0.5`). Never render full videos on a weak local machine —
  final 4K renders go to the user's remote render setup (`--scale=2`).

### Step 4 — Self-critique verification

Before calling any scene done, run `references/self-critique-checklist.md` against it: render 3–5 stills per scene
(entry anticipation frame, overshoot peak, mid-beat, transition midpoint), inspect them, and fix every failed item.
Report the checklist results to the user, then append the scene fingerprints to `layout-ledger.md`.

## Kit quick reference (`src/components/hybrid-kit`)

| module | key exports |
|---|---|
| `motionPhysics.ts` | `HEAVY_SLAM` `SNAPPY_POP` `TACTILE_WEIGHT` `ELASTIC_SQUASH` · `springAt` `shapedSpring` · `threePhaseEntry` `impactFrameOf` · `elasticSquash` `multiSquash` · `impactReaction` · `staggerDelay` `radialStagger` · `ambientDrift` `breathe` · `springTrack` · `rand` `randInt` `sec` |
| `tokens.ts` | `TOKENS` `world(mode)` `skin` `hair` `wardrobe` `mergeWardrobe` · `shade` `light` `tones` `mix` `rgba` `contrastRatio` |
| `TactileStage.tsx` | `TactileStage` (palette, camera, grain, vignette, shared filters) · `DepthLayer` (parallax + push + whip) · `Stage3D` (3D layer locked to the same camera) · `useStage` · `px()` world-unit converter |
| `Tactile3D.tsx` | `TactileLights` · `TactileMaterial` (matte / `flatBands` toon) · `RoundedSlab` `Capsule3D` `Sphere3D` `ExtrudedPolygon` `ExtrudedPath` · `GlowSprite3D` `ContactShadow3D` · `Kinetic3D` |
| `Fx2D.tsx` | `TactileDefs` (`url(#thm-z1/z2/z3)` drop shadows, `url(#thm-rim)`) · `Glow` · `SvgGlowGradient` · `GrainOverlay` · `Vignette` · `ContactShadow` |
| `KineticWrapper.tsx` | `KineticWrapper` / `useKinetic` (entry, exit, emphasis, squash, ambient, audio) · `Cascade` · `useImpactReaction` · `ImpactBurst` |
| `SeamlessTransition.tsx` | `zDive` `matchMorph` `whipParallax` presentations · `physicsTiming` `heavyTiming` `slamTiming` · `prepareMorph` `morphPath` · `SeamlessSeries` (no-hard-cut guard) |
| `ExperiencerCharacter.tsx` / `…3D.tsx` | SVG 2.5D rig and 3D capsule rig sharing one skeleton (`character/rig.ts`) |
| `character/poses.ts` | `POSES` (idle, curious, shocked, overwhelmed, triumphant, talking, explaining, thinking, pointing, sad, waving, determined, relieved) · `useCharacterDrive` · `blinkAt` |
| `character/lipSync.ts` | `wordVisemes` `visemeAt` `VISEMES` |
| `voiceover/*` | `buildTimeline` `parseScript` `timelineToMarkdown` · `loadTimeline` · `VoiceoverProvider` · `useNarratorBeat` · `useSpeech` · `useVoiceAmplitude` |

`src/showcase/KitShowcase.tsx` is a smoke test proving the parts work together. **Never copy its layout into a video.**

## When the user asks for something smaller

- "Just blueprint it" → Steps 1–2 only.
- "Add/redo scene N" → read that scene's blueprint row + ledger, then Steps 3–4 for that scene.
- "Make a character" → casting from `references/voiceover-and-characters.md`, render a turnaround of poses as stills.
- No voiceover yet → estimate timings at 2.6 words/s, mark the timeline as provisional, and re-run Step 1 when audio arrives.
