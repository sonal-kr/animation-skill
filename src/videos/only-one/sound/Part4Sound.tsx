/**
 * Only One · Part 4 sound: music-p4 (ducked under the voice) + subtle SFX on story beats. GLOBAL frames.
 * music-p4 opens with Part 3's "Extreme ultraviolet" chord still ringing.
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { P4, W4 } from "../cues";

const A = (f: string) => staticFile(`only-one/audio/${f}`);
const WS = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const S14 = P4.S14.offset, S15 = P4.S15.offset;
const POP0 = W4.only + 2;

const CUES: Cue[] = [
  // S13 · the loupe, the hair, 6,000 lines
  { at: W4.lines - 12, src: WS("sfx-slide.wav"), vol: 0.18 },
  { at: W4.n13 - 2, src: WS("sfx-tink.wav"), vol: 0.1 },
  { at: W4.six - 6, src: WS("sfx-flutter.wav"), vol: 0.07 },
  { at: W4.six + 14, src: WS("sfx-slide.wav"), vol: 0.1 },
  { at: W4.of - 20, src: WS("sfx-whoosh.wav"), vol: 0.16 },
  ...Array.from({ length: 16 }, (_, k) => ({ at: W4.of - 2 + Math.round(k * 5.4), src: S(k % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.05 })),
  { at: W4.would - 6, src: WS("sfx-ding.wav"), vol: 0.1 },
  { at: W4.hair - 4, src: WS("sfx-chime.wav"), vol: 0.08 },
  { at: S14 - 16, src: WS("sfx-whoosh.wav"), vol: 0.32 },
  // S14 · the beam dies in glass and air
  { at: W4.problem - 6, src: WS("sfx-switch.wav"), vol: 0.22 },
  { at: W4.problem - 5, src: A("sfx-fizzle.wav"), vol: 0.2 },
  { at: W4.problem, src: WS("sfx-hum.wav"), vol: 0.04, len: W4.nope - W4.problem },
  { at: W4.swallowed - 4, src: S("pop-2.wav"), vol: 0.1 },
  { at: W4.glass - 16, src: WS("sfx-slide.wav"), vol: 0.14 },
  { at: W4.glass - 2, src: WS("sfx-tink.wav"), vol: 0.12 },
  { at: W4.glass, src: A("sfx-fizzle.wav"), vol: 0.12 },
  { at: W4.air - 10, src: WS("sfx-slide.wav"), vol: 0.12 },
  { at: W4.air + 4, src: WS("sfx-snuff.wav"), vol: 0.12 },
  { at: W4.few - 4, src: S("pop-1.wav"), vol: 0.1 },
  { at: W4.nope + 2, src: WS("sfx-switch.wav"), vol: 0.18 },
  { at: W4.nope + 3, src: A("sfx-fizzle.wav"), vol: 0.16 },
  { at: S15 - 16, src: WS("sfx-whoosh.wav"), vol: 0.32 },
  // S15 · x-ray, vacuum, the lens, the mirrors, the empty socket
  { at: W4.so - 8, src: WS("sfx-scan.wav"), vol: 0.2 },
  { at: W4.lives - 8, src: A("sfx-pump.wav"), vol: 0.26 },
  { at: W4.vacuum - 2, src: S("impact-soft-1.wav"), vol: 0.12 },
  { at: W4.lenses - 4, src: A("sfx-thunk.wav"), vol: 0.14 },
  { at: W4.lenses + 8, src: A("sfx-fizzle.wav"), vol: 0.12 },
  { at: W4.absorb - 2, src: WS("sfx-buzzer.wav"), vol: 0.07 },
  { at: W4.only - 6, src: WS("sfx-whoosh.wav"), vol: 0.1 },
  ...Array.from({ length: 11 }, (_, k) => ({ at: POP0 + 4 + k * 7, src: A("sfx-mirror.wav"), vol: 0.08 + k * 0.004 })),
  { at: W4.lightItself - 6, src: S("impact-soft-2.wav"), vol: 0.12 },
  { at: W4.which - 6, src: WS("sfx-flutter.wav"), vol: 0.05 },
  ...[W4.almost2 - 2, W4.nothing + 6, W4.earth - 2].map((f) => ({ at: f, src: WS("sfx-snuff.wav"), vol: 0.1 })),
  { at: W4.naturally - 4, src: WS("sfx-swell.wav"), vol: 0.1 },
];

export const Part4Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P4.start + P4.total;
  const duck = useMemo(() => {
    const n = end + 300;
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
      <Sequence from={P4.start} layout="none" name="music-p4">
        <Audio src={A("music-p4.wav")} volume={(f) => 0.44 - 0.25 * (duck[f + P4.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx4-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
