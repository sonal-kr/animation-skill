# Video 3: "Only One Company Can Build This Machine": production plan

Slug `only-one`. Source files: `Desktop/Begining/production video/video 3/` (scrit/, Audio Voiceover/).
Voiceover: VOICEOVER FINAL.mp3, mono 48 kHz, **617.86 s** (10:17.9), speech ends **615.70 s**.
60 fps, 1920×1080 design space, built with the tactile-hybrid-motion kit, the same way as video 2 (warm-stars).

## 1. Check of the supplied JSON / SRT (against the script and the audio itself)

Checked with a pause map of the audio (silencedetect, −40 dB, 0.2 s), not just by reading the text.

| # | Problem | Where | Fix |
|---|---|---|---|
| 1 | **Spoken line missing from JSON + SRT**: "Fifty thousand tiny explosions a second spray tin everywhere." | audio 258.03–262.65 (4.6 s of speech between segs 69 and 70) | add it to the timeline |
| 2 | **Spoken words missing**: "then stop dead, again and again," | audio 377.11–379.55 (between segs 101 and 102) | add it |
| 3 | Invented, evenly spaced timings (x.65 / x.96 / x.13 steps), up to ~0.9 s off | segs 29–34, 66–69, 96–101 (e.g. "With clever tricks" listed 102.65, spoken 103.40) | re-time every line from the audio |
| 4 | JSON and SRT disagree by 0.3–0.5 s in many lines; neither is frame-accurate | throughout | rebuilt timeline snapped to the audio's speech blocks (±1 frame) |
| 5 | Narrator + viewer merged in one segment | seg 126: "…put it back together. **Six months? Just to unpack it?**" (viewer starts 486.54) | split; also split segs 124/125 into sentences |
| 6 | Spelling (transcription): CYMA → **Cymer**, TSNC → **TSMC**, Tomf → **Trumpf**, HiNA → **High-NA**, "as an operation" → "**is** an operation", tons → tonnes, "A star?" → "**I'm…** a star?" (the "I'm" is in the audio at 217.50), "First," dropped at 58.46 | segs 67, 116, 122, 145, 124, 61, 18 | fixed in our timeline; **fix the SRT before uploading captions** |
| 7 | No speaker labels | all | tagged from the script: 15 viewer lines |
| 8 | **Wow! teaser (script S18, two narrator lines) is not in the recording**: the audio goes from "A team that makes stars for a living." straight to the end-screen line | ~609.6 s | **decided:** end card only, as recorded |
| 9 | Script/shot list say the viewer is "he", but the recorded viewer voice is **female** (pitch ≈ 295–300 Hz; narrator ≈ 140 Hz) | all viewer lines | **decided:** the viewer is video 2's lead (warm-stars lead.ts, option C) |

Verdict: the JSON is usable as a text guide but **not** as timing. The build uses a corrected `public/only-one/timeline.json`
(sentence-level, snapped to the audio, speaker-tagged) and a mono 16 kHz WAV for lip-sync amplitude.

## 2. Parts (each cut inside a real voice pause; global frames at 60 fps)

| Part | Time (s) | Frames | Len | Covers |
|---|---|---|---|---|
| P1 | 0.00–44.74 | 0–2684 | 44.7 | S01 phone → chip → switches → blood cell → machine vs bus, $400M → one pin, "One?" → S02 Veldhoven, a tiny star 50,000×/s |
| P2 | 44.74–87.63 | 2684–5258 | 42.9 | S02 spies / sanctions / secret labs → title card → **PRINTING WITH LIGHT** → stencil → wafer → skyscraper → "fancy slide projector" |
| P3 | 87.63–131.50 | 5258–7890 | 43.9 | S04 hard limit, paint roller, 193 nm, 2-3-4 exposures + cost meter, "Four times?", finer pen, 13.5 nm, EUV |
| P4 | 131.50–171.39 | 7890–10283 | 39.9 | 13 nm lines, 6,000 across a hair → S05 swallowed by air, "through air?", vacuum, mirrors only, "?" light source |
| P5 | 171.39–203.18 | 10283–12191 | 31.8 | **A STAR IN A BOX** (IMAGINATION): she becomes a tin droplet, nozzle, darkness, pre-pulse pancake, "I was round!", "Then the real one arrives" |
| P6 | 203.18–240.26 | 12191–14416 | 37.1 | S07 main pulse, plasma, 40× Sun, "I'm… a star?", 13.5 nm, next droplet → S08 tag peels off, 50,000/s |
| P7 | 240.26–284.34 | 14416–17060 | 44.1 | Trumpf + Cymer pins, accelerator → box, tin spray, hydrogen clean-up, "star factory with a cleaning crew" |
| P8 | 284.34–320.64 | 17060–19238 | 36.3 | **THE FLATTEST THING EVER MADE**: collector mirror, Zeiss/Oberkochen, ~100 layers, Germany-size, 1 mm bump, "One millimeter!" |
| P9 | 320.64–354.08 | 19238–21245 | 33.4 | 11 bounces → ~2 %, bright star / faint thread, reflective mask, beam lands off target ✗ |
| P10 | 354.08–396.04 | 21245–23762 | 42.0 | S11 mask + wafer in lockstep, a few atoms, 200 wafers/h, fighter-jet stage, stop dead, isolated floor + truck, "why can't anyone else?" |
| P11 | 396.04–429.48 | 23762–25769 | 33.4 | **WHY ONLY ONE**: Japan 1980s, US labs, Nikon/Canon, race 1997 → 2013 → 2019, "Twenty-two years?" |
| P12 | 429.48–469.31 | 25769–28159 | 39.8 | 2012 customers fund it, 5,000 suppliers, "only one" dots, the photocopier that can't copy it |
| P13 | 469.31–506.22 | 28159–30373 | 36.9 | 150 t, 250 crates, jumbo jets, 250 engineers × 6 months, "just to unpack it?" → **THE MOST FOUGHT-OVER MACHINE**, chessboard, closed gate, "can't buy one?" |
| P14 | 506.22–544.24 | 30373–32654 | 38.0 | AI / phones / weapons, Taiwan fleets, Shenzhen prototype, 2028 → later, "factories in Europe?" |
| P15 | 544.24–574.43 | 32654–34466 | 30.2 | High-NA, 8 nm, 2030s blueprint, 48 machines in 2025, fewer than one a week |
| P16 | 574.43–620.70 | 34466–37242 | 46.3 | Closing: every chip traces back to one droplet, supplier web forms the machine, "a team", droplet in her palm → end card (VO ends 615.70, 5 s hold) |

Full video ≈ 620.7 s = 37,242 frames. Final: `OnlyOne-Full`, 4K 60 fps, cloud render.

## 3. Look and cinematography

**Goal:** every scene a studio-grade, fully dressed environment with its own lighting, depth and camera move; nothing parked on a flat backdrop.

- **Camera language:** dolly-ins, crane reveals, rack focus between foreground and background layers, parallax in 3–5 depth planes,
  slow push on the emotional beats, snap zooms only on the jokes. No hard cuts (kit transitions: matchMorph / zDive / whip).
- **Light:** motivated key + rim light on every subject, volumetric beams, bloom on emissive things (EUV, plasma, screens),
  soft contact shadows, subtle film grain + vignette for a filmic finish.
- **Hero colour:** EUV violet (deep violet edges → hot white core). It is the thread through the whole film: it starts in the phone
  in P1 and ends in her palm in P16.
- **Colour script by chapter:**
  - Cold open: night-blue city and phone glow → crisp white fab where the machine is revealed.
  - Printing with light: amber clean-room light (real lithography bays are lit yellow so the resist isn't exposed) against cool silicon.
  - A star in a box: near-black vacuum, molten-silver tin, laser red, plasma violet → white. The most saturated chapter.
  - The flattest thing: chrome and iridescent multilayer rainbow, cool steel blues, a sunlit map of Germany.
  - Precision (S11): graphite, cyan measurement HUD, amber warnings.
  - Why only one: warm archival tones for the 1980s–90s, sharpening to modern colour at 2013/2019.
  - Most fought-over: dramatic chiaroscuro, chessboard, cold teal vs warning red, Shenzhen night neon.
  - Closing: dusk gold + violet, a globe of lights.
- **Recurring hero assets (designed once, reused):** the EUV machine (exterior + a cutaway light path: droplet nozzle → plasma →
  collector → mirror chain → reflective mask → wafer), the purple beam, the wafer, the world map/globe with pins,
  the IMAGINATION tag, the tin-droplet version of the lead.
- **The lead roams freely** (no fixed home base in this video): she appears wherever the beat is best told, for example
  a night street holding the phone, beside the giant machine in a clean-room suit, buried in paperwork stamps, kneeling
  on a mirror floor that reflects her, at a locked gate, under a mountain of crates, outdoors at dusk with the glowing droplet.
  She lip-syncs only her own 15 lines; the narrator stays off-screen.
- **Company names:** shown with their real logos (user, 2026-12-11), using the official logo files (e.g. from Wikimedia Commons) saved in public/only-one/logos/; never redrawn by hand. Download each only after the user's OK.

## 4. Music and SFX

- **Music:** original score composed in code (no licensing), one cue per chapter built around a short "one machine" motif:
  a pulse for the cold open, warm wonder for printing, tension → eruption for the star, glassy shimmer for the mirrors,
  ticking precision for S11, a long-road theme for the history, low strings + percussion for geopolitics, a warm full swell to close.
  Ducked under the voice; stingers on chapter cards; music tails ring across part seams.
- **SFX:** the free library already in public/sfx plus synthesized ones: phone glass hum, strobe zaps, laser thumps, plasma
  whoomph, droplet "plink", hydrogen bubble pops, servo whirs and stops, rubber-stamp thunks, coin drops, chess piece taps,
  padlock snap, jet engines, crate thuds, calendar flips. Subtle, under the voice.

## 5. Workflow (same as video 2)

1. Corrected timeline + WAV into `public/only-one/`.
2. Look-dev sheet for approval (decided: yes): the lead's outfits, the EUV machine, the tin-droplet character, chapter palettes.
3. One part per conversation, in order: internal critique rounds per scene → build → cloud stills check → 1080p draft
   render in the cloud → the user's notes → fix → approve. Each part continues from the previous part's last frame.
4. After P16: full composition, 4K 60 fps final in the cloud, then the thumbnail.
