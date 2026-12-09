/**
 * Part 11 sound: "Forge" music bed (ducked under the voice) + subtle SFX on story beats.
 * Rendered inside a Sequence shifted by −P11.start, so every frame here is GLOBAL.
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { W11, P11 } from "../cues";

const A = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

// the hammer strikes in S37 (same frames as the scene's STRIKES, in global time)
const STRIKES = [W11.y2024 + 8, W11.y2024End - 14, W11.project + 2, W11.hephaistos + 22, W11.forges + 2];
const TRAYS = [0, 1, 2].map((i) => W11.built - 8 + i * 5 + 8);

const CUES: Cue[] = [
  // S34 tail · "It wasn't."
  { at: W11.wasnt - 14, src: A("sfx-deflate.wav"), vol: 0.09 },
  { at: P11.S35.offset - 8, src: A("sfx-whoosh.wav"), vol: 0.16 },
  // S35 · blue vs red
  { at: W11.dimming - 14, src: A("sfx-wind.wav"), vol: 0.05 },
  { at: W11.blue - 4, src: S("pop-1.wav"), vol: 0.07 },
  { at: W11.red - 4, src: S("pop-2.wav"), vol: 0.07 },
  { at: W11.redEnd - 4, src: A("sfx-tink.wav"), vol: 0.06 },
  { at: W11.solid - 6, src: A("sfx-flap.wav"), vol: 0.08 },
  { at: W11.block - 6, src: A("sfx-servo.wav"), vol: 0.05 },
  { at: W11.same - 6, src: S("click-firm-1.wav"), vol: 0.1 },
  { at: W11.wayEnd + 2, src: A("sfx-stamp.wav"), vol: 0.1 },
  { at: W11.fine - 6, src: A("sfx-rustle.wav"), vol: 0.09 },
  { at: W11.fine - 4, src: A("sfx-shatter.wav"), vol: 0.04 },
  { at: W11.dust - 6, src: A("sfx-servo.wav"), vol: 0.05 },
  { at: W11.doesnt - 6, src: A("sfx-ding.wav"), vol: 0.06 },
  { at: W11.it2 - 8, src: S("pop-1.wav"), vol: 0.08 },
  { at: P11.S36.offset - 4, src: A("sfx-whoosh.wav"), vol: 0.1 },
  // S36 · "Of course it was dust."
  { at: W11.it3 - 12, src: A("sfx-slide.wav"), vol: 0.07 },
  { at: W11.dust3 - 6, src: S("impact-soft-1.wav"), vol: 0.13 },
  { at: W11.dust3 - 4, src: A("sfx-puff.wav"), vol: 0.1 },
  { at: P11.S37.offset - 6, src: A("sfx-whoosh.wav"), vol: 0.16 },
  // S37 · the forge
  { at: W11.y2024 - 16, src: A("sfx-whoosh.wav"), vol: 0.07 },
  { at: W11.y2024 - 6, src: S("impact-soft-2.wav"), vol: 0.16 },
  ...STRIKES.map((at, k) => ({ at, src: A("sfx-clang.wav"), vol: k === 4 ? 0.1 : 0.07 })),
  { at: W11.team - 8, src: S("pop-1.wav"), vol: 0.07 },
  { at: W11.called - 10, src: A("sfx-rail.wav"), vol: 0.05 },
  { at: W11.called - 2, src: S("impact-soft-1.wav"), vol: 0.1 },
  { at: W11.greek - 8, src: S("pop-2.wav"), vol: 0.07 },
  { at: W11.fire - 8, src: A("sfx-roar.wav"), vol: 0.06 },
  { at: W11.combined - 14, src: A("sfx-whoosh.wav"), vol: 0.07 },
  { at: W11.combined - 4, src: A("sfx-rail.wav"), vol: 0.05 },
  { at: W11.gaia - 6, src: A("sfx-pour.wav"), vol: 0.08 },
  { at: W11.wise - 6, src: A("sfx-pour.wav"), vol: 0.08 },
  { at: W11.twoMass - 6, src: A("sfx-pour.wav"), vol: 0.08 },
  { at: W11.fiveM - 8, src: S("impact-soft-1.wav"), vol: 0.12 },
  { at: W11.fiveM - 4, src: A("sfx-chime.wav"), vol: 0.06 },
  { at: P11.S38.offset - 4, src: A("sfx-whoosh.wav"), vol: 0.2 },
  // S38 · the filter
  ...TRAYS.map((at) => ({ at, src: A("sfx-clang.wav"), vol: 0.05 })),
  { at: TRAYS[2], src: S("impact-soft-2.wav"), vol: 0.12 },
  { at: W11.filter - 6, src: A("sfx-stamp.wav"), vol: 0.07 },
  { at: W11.filter + 10, src: A("sfx-rustle.wav"), vol: 0.07 },
  { at: W11.out1 - 14, src: A("sfx-whoosh.wav"), vol: 0.06 },
  { at: W11.young - 6, src: S("pop-1.wav"), vol: 0.07 },
  { at: W11.natural - 6, src: S("pop-2.wav"), vol: 0.06 },
  { at: W11.dust4 - 10, src: A("sfx-sieve.wav"), vol: 0.08 },
  { at: W11.dust4End, src: A("sfx-rustle.wav"), vol: 0.06 },
  { at: W11.out2 - 16, src: A("sfx-whoosh.wav"), vol: 0.06 },
  { at: W11.blurry - 6, src: S("pop-1.wav"), vol: 0.07 },
  { at: W11.blended - 6, src: S("pop-2.wav"), vol: 0.07 },
  { at: W11.noisy - 6, src: A("sfx-static.wav"), vol: 0.04 },
  { at: W11.noisyEnd - 12, src: A("sfx-sieve.wav"), vol: 0.08 },
  { at: W11.out3, src: A("sfx-rustle.wav"), vol: 0.06 },
  { at: W11.boring - 6, src: A("sfx-tink.wav"), vol: 0.06 },
  { at: W11.explanationEnd - 34, src: A("sfx-sieve.wav"), vol: 0.08 },
];

export const Part11Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P11.start + P11.total;
  const duck = useMemo(() => {
    const n = end + 120;
    const speaking = new Float32Array(n);
    for (const w of timeline?.words ?? []) for (let f = Math.max(0, w.startFrame - 6); f < Math.min(n, w.endFrame + 6); f++) speaking[f] = 1;
    const env = new Float32Array(n);
    let v = 0;
    for (let f = 0; f < n; f++) {
      v += (speaking[f] - v) * (speaking[f] > v ? 0.35 : 0.04);
      env[f] = v;
    }
    return env;
  }, [timeline, end]);

  return (
    <>
      <Sequence from={P11.start} layout="none" name="music-p11">
        <Audio src={A("music-p11.wav")} volume={(f) => 0.42 - 0.24 * (duck[f + P11.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx11-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
