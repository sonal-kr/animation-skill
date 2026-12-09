/**
 * Part 13 sound: "Hot Dogs" music bed (ducked under the voice) + subtle SFX on story beats.
 * Rendered inside a Sequence shifted by −P13.start, so every frame here is GLOBAL.
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { W13, P13 } from "../cues";

const A = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const CUES: Cue[] = [
  // S42 tail · within weeks, a sneaky problem
  { at: W13.within - 8, src: A("sfx-whoosh.wav"), vol: 0.07 },
  { at: W13.within - 2, src: S("pop-1.wav"), vol: 0.05 },
  ...[W13.weeks - 8, W13.weeks + 6, W13.other - 4].map((at) => ({ at, src: A("sfx-paper.wav"), vol: 0.06 })),
  { at: W13.other - 4, src: A("sfx-slide.wav"), vol: 0.07 },
  { at: W13.other + 4, src: S("impact-soft-1.wav"), vol: 0.07 },
  { at: W13.pointed - 6, src: A("sfx-marker.wav"), vol: 0.08 },
  { at: W13.pointed + 14, src: S("pop-2.wav"), vol: 0.06 },
  { at: W13.sneaky - 4, src: A("sfx-swell.wav"), vol: 0.04 },
  { at: W13.sneaky + 2, src: A("sfx-stamp.wav"), vol: 0.09 },
  { at: P13.S43.offset - 10, src: A("sfx-whoosh.wav"), vol: 0.14 },
  // S43 · the field of hot dogs
  { at: P13.S43.offset + 4, src: A("sfx-wind.wav"), vol: 0.04 },
  ...Array.from({ length: 6 }, (_, k) => ({ at: W13.hot - 8 + k * 4, src: S(k % 2 ? "pop-2.wav" : "pop-1.wav"), vol: 0.05 })),
  { at: W13.hot - 8 + 24, src: S("impact-soft-2.wav"), vol: 0.08 },
  { at: P13.S44.offset - 2, src: A("sfx-whoosh.wav"), vol: 0.1 },
  // S44 · "Hot dogs?" · the acronym · not a snack
  { at: W13.herHot - 6, src: A("sfx-whoosh.wav"), vol: 0.06 },
  { at: W13.hot2 - 2, src: S("impact-soft-1.wav"), vol: 0.08 },
  { at: W13.dust - 2, src: S("impact-soft-2.wav"), vol: 0.08 },
  { at: W13.galaxies2 - 2, src: S("impact-soft-1.wav"), vol: 0.08 },
  { at: W13.galaxiesEnd - 40, src: A("sfx-tape-zip.wav"), vol: 0.05 },
  { at: W13.galaxiesEnd - 12, src: A("sfx-ding.wav"), vol: 0.06 },
  { at: W13.not - 4, src: A("sfx-stamp.wav"), vol: 0.07 },
  { at: P13.S45.offset - 6, src: A("sfx-whoosh.wav"), vol: 0.14 },
  // S45 · the buried black hole · the filter wheel
  { at: W13.giant - 16, src: A("sfx-riser.wav"), vol: 0.05 },
  { at: W13.black - 6, src: A("sfx-hum.wav"), vol: 0.05 },
  { at: W13.buried - 8, src: A("sfx-wind.wav"), vol: 0.07 },
  { at: W13.buried + 10, src: A("sfx-rustle.wav"), vol: 0.05 },
  { at: W13.almost - 26, src: A("sfx-shutter.wav"), vol: 0.08 },
  { at: W13.almost - 18, src: S("impact-soft-2.wav"), vol: 0.07 },
  { at: W13.blazing - 10, src: A("sfx-switch.wav"), vol: 0.09 },
  { at: W13.blazing - 8, src: A("sfx-clang.wav"), vol: 0.035 },
  { at: W13.blazing - 2, src: A("sfx-swell.wav"), vol: 0.07 },
  { at: P13.S46.offset - 4, src: A("sfx-whoosh.wav"), vol: 0.1 },
  // S46 · billions behind · from Earth they line up
  { at: W13.billions - 8, src: A("sfx-whoosh.wav"), vol: 0.16 },
  { at: W13.billions - 4, src: A("sfx-rail.wav"), vol: 0.04 },
  { at: W13.seven - 8, src: S("impact-soft-1.wav"), vol: 0.07 },
  { at: W13.seven - 6, src: S("pop-1.wav"), vol: 0.05 },
  { at: W13.starsEnd - 14, src: A("sfx-whoosh.wav"), vol: 0.07 },
  { at: W13.from - 4, src: S("pop-2.wav"), vol: 0.05 },
  { at: W13.from + 2, src: S("pop-1.wav"), vol: 0.05 },
  { at: W13.earth - 4, src: A("sfx-whoosh.wav"), vol: 0.12 },
  { at: W13.up - 6, src: A("sfx-ding.wav"), vol: 0.07 },
  { at: W13.up - 4, src: S("click-firm-1.wav"), vol: 0.06 },
  { at: P13.S47.offset - 8, src: A("sfx-whoosh.wav"), vol: 0.1 },
  // S47 · one dot · a mysterious warm glow
  { at: W13.star - 6, src: S("pop-1.wav"), vol: 0.05 },
  { at: W13.galaxy - 6, src: S("pop-2.wav"), vol: 0.05 },
  { at: W13.blur - 8, src: A("sfx-static.wav"), vol: 0.035 },
  { at: W13.blur + 18, src: A("sfx-beep.wav"), vol: 0.035 },
  { at: W13.single - 6, src: A("sfx-beep.wav"), vol: 0.04 },
  { at: W13.dot - 4, src: A("sfx-beep.wav"), vol: 0.045 },
  { at: W13.dot - 2, src: S("impact-soft-2.wav"), vol: 0.06 },
  { at: W13.suddenly - 6, src: A("sfx-switch.wav"), vol: 0.07 },
  { at: W13.ordinary - 4, src: A("sfx-chime.wav"), vol: 0.05 },
  { at: W13.mysterious - 6, src: A("sfx-swell.wav"), vol: 0.07 },
  { at: W13.warm - 4, src: A("sfx-hum.wav"), vol: 0.04 },
];

export const Part13Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P13.start + P13.total;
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
      <Sequence from={P13.start} layout="none" name="music-p13">
        <Audio src={A("music-p13.wav")} volume={(f) => 0.42 - 0.24 * (duck[f + P13.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx13-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
