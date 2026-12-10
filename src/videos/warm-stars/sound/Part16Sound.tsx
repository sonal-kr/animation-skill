/**
 * Part 16 sound: "Still Looking" music bed (ducked under the voice) + subtle SFX on story beats.
 * Rendered inside a Sequence shifted by −P16.start, so every frame here is GLOBAL.
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { W16, P16 } from "../cues";

const A = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const CUES: Cue[] = [
  // S58 tail → her laptop · the scroll · "They would."
  { at: P16.S59.offset - 4, src: A("sfx-whoosh.wav"), vol: 0.06 },
  { at: W16.scroll, src: A("sfx-riffle.wav"), vol: 0.05 },
  { at: W16.they + 4, src: A("sfx-deflate.wav"), vol: 0.025 },
  { at: P16.S60.offset - 6, src: A("sfx-whoosh.wav"), vol: 0.12 },
  // S60 · plaques · the pour · we fall out
  { at: W16.search - 6, src: A("sfx-clang.wav"), vol: 0.035 },
  { at: W16.search + 18, src: A("sfx-clang.wav"), vol: 0.03 },
  { at: W16.run - 4, src: A("sfx-clang.wav"), vol: 0.035 },
  { at: W16.all - 8, src: A("sfx-pour.wav"), vol: 0.05, len: 260 },
  { at: W16.all - 8, src: A("sfx-sieve.wav"), vol: 0.035, len: 260 },
  { at: W16.galaxies - 2, src: S("pop-1.wav"), vol: 0.04 },
  { at: W16.missed + 2, src: S("pop-2.wav"), vol: 0.04 },
  { at: W16.us2 - 4, src: A("sfx-paper.wav"), vol: 0.05 },
  { at: W16.too - 8, src: A("sfx-slide.wav"), vol: 0.06 },
  { at: W16.tooEnd - 14, src: A("sfx-stamp.wav"), vol: 0.06 },
  { at: P16.S61.offset - 4, src: A("sfx-whoosh.wav"), vol: 0.07 },
  // S61 · EMPTY stamps · ours peels · "?"
  { at: W16.quiet - 14, src: A("sfx-stamp.wav"), vol: 0.06 },
  ...[0, 6, 12, 18, 24].map((d) => ({ at: W16.quiet - 4 + d, src: A("sfx-stamp.wav"), vol: 0.02 })),
  { at: W16.doesnt - 4, src: A("sfx-paper.wav"), vol: 0.06 },
  { at: W16.prove - 6, src: S("pop-2.wav"), vol: 0.05 },
  ...[0, 8, 16].map((d, k) => ({ at: W16.alone - 12 + d, src: S(k % 2 ? "pop-1.wav" : "pop-2.wav"), vol: 0.03 })),
  { at: P16.S62.offset - 6, src: A("sfx-whoosh.wav"), vol: 0.1 },
  // S62 · the three maybes
  { at: W16.maybe - 6, src: S("click-firm-1.wav"), vol: 0.05 },
  ...[0, 5, 10, 15, 20, 25].map((d, k) => ({ at: W16.nobody - 6 + d, src: S(k % 2 ? "pop-1.wav" : "pop-2.wav"), vol: 0.025 })),
  { at: W16.big - 8, src: A("sfx-marker.wav"), vol: 0.04 },
  { at: W16.maybe2 - 4, src: S("click-firm-1.wav"), vol: 0.05 },
  { at: W16.real - 4, src: A("sfx-riser.wav"), vol: 0.035 },
  { at: W16.dont - 4, src: A("sfx-buzzer.wav"), vol: 0.025 },
  { at: W16.grow - 2, src: A("sfx-marker.wav"), vol: 0.04 },
  { at: W16.maybe3 - 4, src: S("click-firm-1.wav"), vol: 0.05 },
  { at: W16.maybe3 + 8, src: A("sfx-rail.wav"), vol: 0.04 },
  { at: W16.early - 4, src: A("sfx-tink.wav"), vol: 0.05 },
  { at: P16.S63.offset - 4, src: A("sfx-whoosh.wav"), vol: 0.07 },
  // S63 · crosses · notes · the window
  ...[0, 16, 32, 48].map((d) => ({ at: W16.cross - 30 + d, src: A("sfx-marker.wav"), vol: 0.045 })),
  ...[-4, 12, 29].map((d) => ({ at: W16.teaches + d, src: A("sfx-paper.wav"), vol: 0.045 })),
  { at: W16.learning - 6, src: A("sfx-swell.wav"), vol: 0.035 },
  { at: W16.kind2 - 8, src: A("sfx-chime.wav"), vol: 0.035 },
  { at: P16.S64.offset - 8, src: A("sfx-whoosh.wav"), vol: 0.1 },
  // S64 · still dim · still warm · still looking
  { at: W16.strange - 4, src: S("pop-1.wav"), vol: 0.035 },
  { at: W16.dim - 6, src: A("sfx-beep.wav"), vol: 0.03 },
  { at: W16.warm - 6, src: A("sfx-hum.wav"), vol: 0.035 },
  { at: W16.still4 - 14, src: A("sfx-servo.wav"), vol: 0.05 },
  { at: W16.looking2 - 4, src: A("sfx-servo.wav"), vol: 0.04 },
];

export const Part16Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P16.start + P16.total;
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
      <Sequence from={P16.start} layout="none" name="music-p16">
        <Audio src={A("music-p16.wav")} volume={(f) => 0.42 - 0.24 * (duck[f + P16.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx16-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
