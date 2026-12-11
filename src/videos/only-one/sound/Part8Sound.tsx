/**
 * Only One · Part 8 sound: music-p8 (ducked under the voice) + subtle SFX on story beats. GLOBAL frames.
 * music-p8 opens on Part 7's glassy Fmaj7 and ends on an F add9 that rings into Part 9.
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { P8, W8 } from "../cues";

const A = (f: string) => staticFile(`only-one/audio/${f}`);
const WS = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const S28 = P8.S28.offset, S29 = P8.S29.offset, S30 = P8.S30.offset, S31 = P8.S31.offset;

const CUES: Cue[] = [
  // S27 · the plate, the burst, catch / shape / aim, ZEISS
  { at: P8.start, src: WS("sfx-swell.wav"), vol: 0.07 },
  { at: P8.start + 2, src: A("sfx-plate.wav"), vol: 0.16 },
  { at: P8.start + 36, src: A("sfx-shimmer.wav"), vol: 0.07 },
  { at: W8.light - 6, src: WS("sfx-ping.wav"), vol: 0.05 },
  { at: W8.explodes - 12, src: WS("sfx-whoosh.wav"), vol: 0.16 },
  { at: W8.explodes - 2, src: A("sfx-burst.wav"), vol: 0.18 },
  { at: W8.outward, src: A("sfx-sizzle.wav"), vol: 0.04, len: 150 },
  { at: W8.catch - 6, src: A("sfx-mirror.wav"), vol: 0.1 },
  { at: W8.shape - 4, src: WS("sfx-ding.wav"), vol: 0.07 },
  { at: W8.aim - 2, src: WS("sfx-scan.wav"), vol: 0.07 },
  ...Array.from({ length: 9 }, (_, k) => ({ at: W8.with + 8 + k * 6, src: WS("sfx-tink.wav"), vol: 0.035 })),
  ...Array.from({ length: 9 }, (_, k) => ({ at: W8.mirrors2 - 4 + k * 4, src: S(k % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.05 })),
  { at: W8.zeiss - 6, src: S("pop-1.wav"), vol: 0.1 },
  { at: W8.zeiss - 4, src: WS("sfx-tink.wav"), vol: 0.06 },
  ...Array.from({ length: 6 }, (_, k) => ({ at: W8.zeiss + 10 + k * 6, src: WS("sfx-key.wav"), vol: 0.035 })),
  { at: S28 - 6, src: WS("sfx-whoosh.wav"), vol: 0.24 },
  // S28 · morning in the valley
  { at: S28, src: WS("sfx-wind.wav"), vol: 0.05, len: 210 },
  { at: S28 + 6, src: A("sfx-birds.wav"), vol: 0.07, len: 220 },
  { at: W8.oberkochen - 4, src: S("pop-2.wav"), vol: 0.05 },
  { at: S29 - 4, src: WS("sfx-whoosh.wav"), vol: 0.18 },
  // S29 · the optics hall
  { at: S29 + 10, src: A("sfx-hum.wav"), vol: 0.05, len: 520 },
  { at: W8.built - 8, src: WS("sfx-slide.wav"), vol: 0.12 },
  { at: W8.around + 8, src: WS("sfx-whoosh.wav"), vol: 0.08 },
  { at: W8.molybdenum - 4, src: S("pop-1.wav"), vol: 0.07 },
  { at: W8.silicon - 4, src: S("pop-2.wav"), vol: 0.07 },
  { at: W8.few - 6, src: WS("sfx-marker.wav"), vol: 0.07 },
  { at: W8.nanometers - 4, src: A("sfx-shimmer.wav"), vol: 0.06 },
  { at: W8.thickEnd + 2, src: WS("sfx-slide.wav"), vol: 0.09 },
  { at: W8.flat - 10, src: WS("sfx-glass.wav"), vol: 0.07 },
  { at: W8.absurdly - 6, src: S("pop-2.wav"), vol: 0.07 },
  ...Array.from({ length: 6 }, (_, k) => ({ at: W8.absurdly + k * 10, src: S("tick-2.wav"), vol: 0.04 })),
  { at: W8.if - 4, src: WS("sfx-servo.wav"), vol: 0.07 },
  { at: S30 - 20, src: WS("sfx-swell.wav"), vol: 0.08 },
  { at: S30 - 2, src: WS("sfx-whoosh.wav"), vol: 0.12 },
  // S30 · the size of Germany
  { at: S30 + 10, src: WS("sfx-wind.wav"), vol: 0.04, len: 200 },
  { at: S30 + 30, src: S("pop-1.wav"), vol: 0.06 },
  { at: W8.germany - 6, src: WS("sfx-glass.wav"), vol: 0.06 },
  { at: W8.germany - 2, src: WS("sfx-marker.wav"), vol: 0.06 },
  { at: W8.tallest - 6, src: S("pop-1.wav"), vol: 0.07 },
  { at: W8.bump - 6, src: WS("sfx-ding.wav"), vol: 0.05 },
  { at: S31 - 4, src: WS("sfx-whoosh.wav"), vol: 0.2 },
  // S31 · the ant, the bump, the lens, her line
  ...Array.from({ length: 10 }, (_, k) => ({ at: S31 + 4 + k * 7, src: S("tick-2.wav"), vol: 0.025 })),
  { at: W8.millimeter - 4, src: WS("sfx-tink.wav"), vol: 0.07 },
  { at: W8.herOne - 40, src: WS("sfx-whoosh.wav"), vol: 0.09 },
  { at: W8.herAcross - 6, src: WS("sfx-swell.wav"), vol: 0.07 },
  { at: W8.herCountry - 6, src: S("pop-2.wav"), vol: 0.07 },
];

export const Part8Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P8.start + P8.total;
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
      <Sequence from={P8.start} layout="none" name="music-p8">
        <Audio src={A("music-p8.wav")} volume={(f) => 0.44 - 0.25 * (duck[f + P8.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx8-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
