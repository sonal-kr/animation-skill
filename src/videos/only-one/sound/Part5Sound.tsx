/**
 * Only One · Part 5 sound: music-p5 (ducked under the voice) + subtle SFX on story beats. GLOBAL frames.
 * music-p5 opens with Part 4's suspended A sus2 and heartbeat still ringing.
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { P5, W5 } from "../cues";

const A = (f: string) => staticFile(`only-one/audio/${f}`);
const WS = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const S17 = P5.S17.offset, S18 = P5.S18.offset;

const CUES: Cue[] = [
  // S16 · into the "?"
  { at: W5.lets - 6, src: WS("sfx-swell.wav"), vol: 0.12 },
  { at: S17 - 10, src: WS("sfx-whoosh.wav"), vol: 0.3 },
  // S17 · the plate, the stamp, the lift
  ...[10380, 10393, 10405].map((f, i) => ({ at: f, src: A("sfx-zap.wav"), vol: 0.14 - i * 0.02 })),
  { at: W5.imagine - 4, src: WS("sfx-stamp.wav"), vol: 0.3 },
  { at: W5.moment - 10, src: A("sfx-plate.wav"), vol: 0.22 },
  { at: W5.moment + 10, src: A("sfx-lights.wav"), vol: 0.08 },
  { at: W5.drop - 4, src: A("sfx-melt.wav"), vol: 0.16 },
  { at: W5.tin - 6, src: WS("sfx-pour.wav"), vol: 0.06 },
  { at: W5.tin + 2, src: A("sfx-plink.wav"), vol: 0.08 },
  { at: W5.tin + 58, src: A("sfx-plink.wav"), vol: 0.12 },
  { at: W5.youre2 - 18, src: WS("sfx-flutter.wav"), vol: 0.07 },
  ...[0, 1].map((k) => ({ at: W5.third - 4 + k * 6, src: S(k ? "pop-2.wav" : "pop-1.wav"), vol: 0.08 })),
  { at: W5.hair - 8, src: WS("sfx-tink.wav"), vol: 0.08 },
  { at: W5.youve + 6, src: A("sfx-hum.wav"), vol: 0.06 },
  { at: W5.fired - 3, src: A("sfx-launch.wav"), vol: 0.28 },
  { at: S18 - 12, src: WS("sfx-whoosh.wav"), vol: 0.3 },
  // S18 · the fall, the dark
  { at: S18 + 4, src: WS("sfx-wind.wav"), vol: 0.08, len: W5.darkness - S18 },
  ...Array.from({ length: 10 }, (_, k) => ({ at: W5.n250 - 4 + k * 7, src: S(k % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.05 })),
  { at: W5.darkness - 6, src: WS("sfx-snuff.wav"), vol: 0.12 },
  // the pre-pulse, the pancake
  { at: W5.hits - 20, src: A("sfx-prepulse.wav"), vol: 0.2 },
  { at: W5.hits - 1, src: S("impact-soft-1.wav"), vol: 0.14 },
  { at: W5.weak - 6, src: WS("sfx-beep.wav"), vol: 0.05 },
  { at: W5.flatten - 6, src: A("sfx-squish.wav"), vol: 0.2 },
  { at: W5.pancake - 4, src: S("pop-1.wav"), vol: 0.08 },
  { at: W5.herRound - 6, src: S("pop-2.wav"), vol: 0.06 },
  // the real one arrives
  { at: W5.then2 - 6, src: A("sfx-rumble.wav"), vol: 0.26 },
];

export const Part5Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P5.start + P5.total;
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
      <Sequence from={P5.start} layout="none" name="music-p5">
        <Audio src={A("music-p5.wav")} volume={(f) => 0.44 - 0.25 * (duck[f + P5.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx5-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
