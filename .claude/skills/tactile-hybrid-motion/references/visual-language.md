# Visual language

Extracted from the reference set (a 30-frame space-journey contact sheet and 11 scene stills: isometric eco-city,
hologram dome, isometric town square, forest camp, alien sage, macro cell blob, bacteria vs. cell colony, fossil lab,
membrane probe, street greeting, patient reading). All exact values live in `../design-tokens.json`.

## 1. Colour & luminance system

### The five world modes
Every scene picks one mode, then shifts hues to make it bespoke. Modes describe *luminance logic*, not fixed art.

| mode | luminance logic | where it came from in the references |
|---|---|---|
| `voidNight` | near-black indigo field (`#05040F → #170F4A`), neon accents carry all the light | space approach, planet rims, hologram vault, deep-space cross-sections |
| `dayBloom` | bright mint/aqua sky (`#3FF0D0 → #DFFFE8`), saturated mid-value props, warm accents | isometric cities, forest clearing, street scene, patient room |
| `magentaPlasma` | plum/violet dark (`#1A0838 → #6A1E9E`) with hot magenta/yellow cores | cell blob, portal swirls, membrane probe |
| `lavaHeat` | inverted: the *background* is the brightest (`#E3164E → #FFB21E`); subjects read as dark silhouettes | molten-planet surface |
| `labViolet` | mid-violet interiors (`#4A23B8 → #8A5BF0`) lifted by a lavender spotlight cone | fossil lab, workshop rooms |

### Hierarchy rules
1. **One luminance focal point per frame**: the brightest *and* most saturated thing is the subject. Everything else is
   at least one tonal step darker or 15 % less saturated.
2. **Contrast targets**: void scenes ≥ 9:1 accent vs. background; light scenes ≥ 4.5:1 subject vs. background
   (check with `contrastRatio()`).
3. **Saturation climbs toward the subject**: farSky 0.8×, background 0.9×, midground 1×, subject 1.1×, foreground dark mass.
4. **Shadows are hue-shifted, never grey**: use the mode's `shadowTint` (indigo / violet / deep teal / wine). A shadow
   on a light coat is a *darker shade of the coat*, not a grey overlay.
5. **Accent budget**: max 3 accent hues per scene (e.g. aqua + magenta + yellow). The 4th colour must come from the midtones.
6. **Complementary rim**: rim light uses the scene accent opposite the subject's base hue (violet object → cyan/lime rim,
   green object → magenta rim).

### Glow falloff
Two-stage: a tight core (alpha ≈ 0.9, near-white tinted with the accent) and a wide halo 3–5× the core radius at
alpha 0.18–0.35 in the accent hue. Halo colour is the accent, **never white**. Implement with `Glow` (CSS radial
gradient), `SvgGlowGradient`, or `GlowSprite3D` (additive). Never with CSS `blur()`/`drop-shadow` on large layers.

## 2. Geometric language

- **Primitives only**: capsules, circles, superellipses, rounded triangles/hexagons, stacked-circle clouds, pill
  particles, concentric rings, smooth blobs (6–10 point closed splines). Corners always rounded (12–50 % of short side).
- **No outlines around silhouettes.** Strokes are *interior detail* only: window bars, panel seams, dashed paths,
  tentacles, ribs, rope. Weights: 3 / 6 / 10 / 16 px, always `round` caps and joins.
- **Silhouette test**: every important object must read as a solid shape at 64 px tall.
- **Scale contrast**: hero 35–60 % of frame height, props 5–15 %, particles 0.3–1.2 %. Big calm masses, readable
  mid-size props, tiny sparkle detail — dense but hierarchical.
- **Organic subjects = concentric offset layers**: glowing outer rim → darker body → bright nucleus (cells, planets,
  eyes, portals).
- **Architecture = extruded rounded boxes** with repeated window capsules; isometric 30°/2:1 grids at 18 % alpha.
- **Clouds/foliage = clustered circles** in 2–3 tones with a flat-ish base and a lighter top-left lobe.
- **Framing mass**: in at least half the shots a dark foreground shape (cockpit rim, leaves, cell clusters, clouds,
  rocks) occupies 20–40 % of one frame edge.

## 3. 2.5D / hybrid 3D upgrade

### Tonal steps for every solid form (2D)
`base` + `shade` (−12 % L, hue 8° toward violet) on the side away from the key light (key = top-left) + `light`
(+10 % L, hue 4° toward yellow) as a highlight streak. Helpers: `tones(base)`, `shade()`, `light()`.
Add a 2–6 px **rim light** on the edge facing the strongest glow (accent colour in dark modes).

### Ambient occlusion & contact
- Contact shadow ellipse under every grounded object (`ContactShadow` / `ContactShadow3D`), width 1.1×, height 0.18×,
  shrinking + fading with height, spreading 1.25× on impact.
- AO at creases: under chin, collars, cuffs, belt line, knees, under props, between stacked shapes — as darker shades of
  the local colour.

### Drop shadows (2D)
`filter="url(#thm-z1|z2|z3)"` — tinted `<feDropShadow>` levels for small/medium, non-zooming elements (icons, chips,
characters < 40 % of frame). Large or zooming slabs get a baked gradient shadow shape instead.

### Real 3D (`Stage3D`)
- Materials: `TactileMaterial` = `meshStandardMaterial` roughness clamped to **0.65–0.85**, metalness ≤ 0.08.
  `flatBands` switches to a 3-step toon ramp when a 3D object must sit inside a flat 2D world.
- Lighting rig (`TactileLights`): hemisphere (accent-tinted sky / shadow-tint ground), warm key from top-left-front,
  accent rim from back-right, soft bounce from below in the ground midtone. No pure-white lights.
- Geometry: `RoundedSlab`, `Capsule3D`, `Sphere3D`, `ExtrudedPolygon`, `ExtrudedPath` (bevel 6–10 % of short side,
  depth 12–35 % of width). Make sure a hero's main face points into the key light, or it reads as a dark hole.
- Depth lock: `Stage3D` applies the stage camera inversely to its world group, so DOM layers and 3D parallax match.

### Finishing passes
`GrainOverlay` (fractal noise, 5–9 % opacity, overlay blend, re-seeded every 2 frames, half-res) and `Vignette`
(shadow tint, 35–60 %). Both are on by default in `TactileStage`.

## 4. 2D or 3D? (decide per element)

| use 3D when | use 2D when |
|---|---|
| the object is the hero and benefits from rotation, volume, light sweeping across it | dense detail, many small props, text chips, particles |
| the camera orbits, dives through, or reveals a cross-section | flat-graphic metaphors (maps, charts, diagrams) |
| a 2D silhouette should "inflate" into a real object (match-cut via `ExtrudedPath`) | far backgrounds (painted gradients + shapes) |
| impacts need real perspective (slabs slamming onto a floor) | foreground framing masses (cheap, crisp) |

A typical shot: 2D farSky + 2D background + 2D midground detail + **3D hero** + 2D foreground framing + FX.

## 5. Typography (minimal)
Rounded geometric sans, weight 900 for titles, 700 uppercase tracked labels. No captions. Text sits on a rounded chip
or glows; never bare text on busy art. One small corner tag chip is the only persistent label style.

## 6. 4K / chunked-render performance rules
- No CSS `blur()` / `drop-shadow()` on large or zooming layers — use gradients.
- `feDropShadow` only on small elements; `feTurbulence` only through `GrainOverlay`.
- Keep 3D polycounts modest (sphere 40×28, capsule 8×24 segments); one `Stage3D` per scene where possible.
- Everything deterministic (seeded `random`), so chunks rendered on different machines match.
