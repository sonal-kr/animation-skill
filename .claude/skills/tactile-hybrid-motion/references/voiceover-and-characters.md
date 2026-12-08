# Voiceover sync & the experiencer characters

## Part A — Audio-driven timeline

### Inputs
| file | content |
|---|---|
| `public/<slug>/voiceover.wav` (or mp3) | the final mixed voiceover, Narrator + Character(s) |
| `public/<slug>/timestamps.json` | word or character timing export from the TTS / alignment tool |
| `public/<slug>/script.txt` | raw dialogue with speaker labels |

### Accepted JSON shapes (auto-detected; an array of any of them = clips played back to back)
- **Character alignment**: `{ alignment | normalized_alignment: { characters[], character_start_times_seconds[],
  character_end_times_seconds[] }, voice_segments?: [{ voice_id, character_start_index, character_end_index }] }`
  — or the alignment object alone. Text in `[square brackets]` (inline emotion/audio tags) is skipped.
- **Word list**: `{ words: [{ text | word, start, end, speaker? | speaker_id?, type? }] }` (non-`word` types skipped).
- **Segment list**: `{ segments: [{ speaker, text, start, end, words? }] }` or a bare array of those. Without word
  timings, words are spread across the segment weighted by length (mark the timeline provisional).

### Script labels
`[NARRATOR] text`, `NARRATOR: text`, `**Maya:** text`, `Maya (whispering): text`. Bracketed labels must be UPPERCASE
(lowercase `[curious]` is an emotion tag). Unlabelled lines continue the previous speaker. `narrator`, `narration`, `vo`,
`voiceover` map to the off-screen narrator; every other label is an on-screen character id (lower-cased).

Speaker resolution: script labels (fuzzy sequential word alignment) > speaker fields in the JSON > `--voice id=name`
map > narrator.

### Output (`buildTimeline` / `npm run timeline`)
```ts
Timeline {
  fps, durationSeconds, durationInFrames, speakers[],
  words:    TWord[]     // text, start/end (s), startFrame/endFrame, speaker, stress
  segments: TSegment[]  // contiguous same-speaker runs (split on pauses > 1.1 s)
  beats:    TSegment[]  // sentence-level units — narrator beats drive the camera
}
```
`stress` = ALL-CAPS word or one carrying `!`/`?` → accents, squash bounces, forearm pumps, emphasis re-slams.
Frames = `round(seconds × 60) + leadInFrames`.

### Runtime
```tsx
// Root.tsx
calculateMetadata={async () => {
  const timeline = await loadTimeline("<slug>/timestamps.json", { scriptPath: "<slug>/script.txt", fps: 60 });
  return { durationInFrames: timeline.durationInFrames, props: { timeline } };
}}

// Video.tsx
<VoiceoverProvider timeline={timeline} audioSrc={staticFile("<slug>/voiceover.wav")}>
  <Audio src={staticFile("<slug>/voiceover.wav")} />
  <SeamlessSeries scenes={…} />
</VoiceoverProvider>
```
- `useNarratorBeat(offset)` → `{ beat, index, progress, beats, next, previous }` — key `springTrack` camera moves,
  reveals and cascades to `beat.startFrame - offset`. Transitions sit in narrator pauses.
- `useSpeech(id, offset)` → `{ isSpeaking, segment, word, wordProgress, stressFrames, wordFrames, mouth, amplitude }`.
- `useVoiceAmplitude()` → live 0..1 speech energy from `useWindowedAudioData` + `visualizeAudio` (20 s windows, so long
  voiceovers never load whole into memory); damped between words to avoid flapping.

### Who drives what
| driver | drives |
|---|---|
| Narrator sentence starts | camera keys, scene/shot changes, hero entries, infographic reveals, cascades |
| Narrator stressed words | `emphasizeAt` re-slams, impact bursts, glow pulses |
| Narrator pauses (> 0.6 s) | transitions, big camera moves |
| Character segment start/end | gesture spring in/out, reaction pose ↔ talking pose |
| Character words | lip-sync visemes, head nods |
| Character stressed words | squash bounce (6 %), forearm pump |
| Live amplitude | mouth opening scale (0.55×–1.25×), subtle audio pulse on glows |

## Part B — Stylised Western human characters

### When to show a character (casting gate)
Show a human **only** when the script calls for: a human experiencer of the phenomenon ("you feel…", "imagine you…"),
an emotional reaction that the metaphor alone can't carry, spoken dialogue by a character, or scale reference against
the human body. Pure conceptual / macro / cosmic scenes stay environment-and-metaphor only. Record the reason in the
blueprint. A character that has no reason to be in a shot is cut.

### Design (style lock)
- Built only from rounded geometry: capsule limbs with round caps, sphere joints/hands, circle/ellipse head, single-shape
  hair silhouettes, rounded-trapezoid torso. 5.2 heads tall. No outlines, no pores, no realistic nose/lips/teeth detail.
- Face = white sclera + dark pupil + single highlight; brows as rounded capsules (main emotion carrier); tiny nose
  shape; clean viseme mouth (`#7A1E3E` with teeth/tongue only when open); optional blush.
- 2.5D shading: radial skin gradient (light top-left → shade bottom-right), highlight streaks on limbs, accent rim
  light on the right edge of head and torso, AO as darker local shades at neck/collar/belt/cuffs/joints, tinted contact
  shadow.
- **Male**: broader shoulders (66), narrower hips (44), thicker limbs (arm 30 / leg 40), hair `short | buzz | curly |
  beanie | bald`, optional `facialHair` (`stubble | beard | mustache`).
- **Female**: narrower shoulders (54), waist taper, wider hips (48), slimmer limbs (25 / 34), hair `bob | long | bun |
  ponytail | curly`, one lash flick per eye, warmer closed-mouth colour, optional `skirt`.
- **Wardrobes** (adapt to setting, override any colour via `look.colors`): `casualModern`, `labCoat`, `explorer`
  (with hat), `spaceSuit` (helmet bubble), `cozy`. Invent new wardrobes per video by passing `colors` and adding props.
- **Skin tones**: `porcelain`, `peach`, `coral`, `tan`, `bronze`, `umber`, `deep` — vary across a cast.
  Hair tones: `black`, `darkBrown`, `auburn`, `chestnut`, `blonde`, `platinum`, `silver`, `ginger`.

```tsx
<ExperiencerCharacter
  id="maya" x={1420} y={930} height={460} enterAt={b(4)} exitAt={b(9)}
  look={{ gender: "female", skin: "tan", hairStyle: "ponytail", hairColor: "darkBrown", wardrobe: "explorer" }}
  reactions={[{ frame: 0, pose: "idle" }, { frame: b(5), pose: "curious" }, { frame: b(7), pose: "shocked" }]}
  lookAt={{ x: -0.5, y: -0.2 }} jumps={[{ at: b(8), height: 90, duration: 26 }]} timelineOffset={offset}
/>
```

### Behaviour (`useCharacterDrive`)
1. **Narrator speaking** → the character holds the blueprint's reaction pose for that beat (`curious`, `shocked`,
   `overwhelmed`, `triumphant`, `thinking`, `sad`, `relieved`, `determined`, `pointing`, `waving`, `explaining`…).
   Pose changes spring in with `SNAPPY_POP` (lively overshoot). Mouth closed; blinking + breathing continue.
2. **Character speaking** → springs into one of 5 deterministic talking gestures at segment start, nods on every word
   onset, pumps forearms + squash-bounces on stressed words, lip-syncs (letters → visemes `MBP AI E O U FV L WQ TH rest`,
   blended over 3 frames, scaled by live amplitude). Springs back to the reaction pose (TACTILE_WEIGHT) after the line.
3. **Entrances/exits** use the 3-phase entry (`enterAt`, `exitAt`); jumps use anticipation crouch → parabola →
   ELASTIC_SQUASH landing with contact-shadow shrink/spread.

Reaction choice per narrator beat: map the beat's emotion → pose. Escalate across a scene (idle → curious → shocked →
relieved), never hold one pose longer than ~4 s without a micro-change (head tilt, look target, brow).

### 2D or 3D character?
- Default: `ExperiencerCharacter` (SVG) — crisp, cheap, matches the flat world.
- When the camera orbits around the character, or a scene is fully 3D, use the twin:
  `const drive = useCharacterDrive("maya", reactions, offset)` then
  `<Stage3D><ExperiencerCharacter3D look={look} drive={drive} /></Stage3D>` (same skeleton, poses, mouth, materials).
- Both can share one `drive` for a match-morph from flat to volumetric.

### Arm angle convention (for custom poses)
`armL/armR`: upper-arm angle from hanging straight down, + swings outward/up (180 = straight up).
`foreL/foreR`: + bends the forearm inward across the body (hand to chest/chin), − bends outward (open palm, waving).
Screen-left arm = `L`. Custom poses: `{ frame, pose: { ...POSES.curious, armR: 120, foreR: -30 } }`.
