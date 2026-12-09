/**
 * Part 12 sound: "Seven" music bed (ducked under the voice) + subtle SFX on story beats.
 * Rendered inside a Sequence shifted by −P12.start, so every frame here is GLOBAL.
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { W12, P12 } from "../cues";

const A = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

// S38 tail: the seven landing on the catch plate (same frames as the scene's OUT_AT + OUT_FALL)
const LAND = Array.from({ length: 7 }, (_, j) => W12.seven - 8 + 10 + j * 5 + 24);
// S42: one notification per post (same as the scene's postAt)
const POSTS = Array.from({ length: 8 }, (_, i) => W12.internet - 6 + i * 6);

const CUES: Cue[] = [
  // S38 tail · 5,000,000 in, seven out
  { at: W12.fiveM - 26, src: A("sfx-whoosh.wav"), vol: 0.1 },
  { at: W12.fiveM - 8, src: A("sfx-pour.wav"), vol: 0.07 },
  { at: W12.fiveM - 4, src: S("impact-soft-1.wav"), vol: 0.1 },
  { at: W12.went - 6, src: S("impact-soft-2.wav"), vol: 0.08 },
  { at: W12.seven - 10, src: A("sfx-lever.wav"), vol: 0.08 },
  { at: W12.seven - 8, src: A("sfx-clang.wav"), vol: 0.05 },
  ...LAND.map((at, j) => ({ at, src: S(j % 2 ? "pop-2.wav" : "pop-1.wav"), vol: 0.06 })),
  { at: W12.out - 4, src: A("sfx-stamp.wav"), vol: 0.08 },
  { at: P12.S39.offset - 2, src: A("sfx-whoosh.wav"), vol: 0.1 },
  // S39 · "Seven."
  ...Array.from({ length: 7 }, (_, i) => ({ at: W12.herSeven - 4 + i * 4, src: S("tick-1.wav"), vol: 0.035 })),
  { at: P12.S40.offset - 14, src: A("sfx-whoosh.wav"), vol: 0.14 },
  // S40 · the map
  ...Array.from({ length: 7 }, (_, i) => ({ at: W12.red - 6 + i * 4 + 4, src: S(i % 2 ? "pop-2.wav" : "pop-1.wav"), vol: 0.05 })),
  { at: W12.dwarfs - 6, src: S("pop-1.wav"), vol: 0.07 },
  { at: W12.within - 10, src: S("impact-soft-1.wav"), vol: 0.08 },
  { at: W12.within - 2, src: A("sfx-scan.wav"), vol: 0.05 },
  { at: W12.thousand - 4, src: S("pop-2.wav"), vol: 0.07 },
  { at: W12.glowing - 4, src: A("sfx-tink.wav"), vol: 0.05 },
  { at: W12.infrared - 6, src: A("sfx-swell.wav"), vol: 0.06 },
  { at: W12.more - 4, src: A("sfx-hum.wav"), vol: 0.04 },
  { at: W12.if - 8, src: A("sfx-whoosh.wav"), vol: 0.1 },
  { at: W12.swarm - 14, src: A("sfx-flutter.wav"), vol: 0.07 },
  { at: W12.some - 6, src: S("tick-2.wav"), vol: 0.05 },
  { at: W12.sixth - 6, src: S("impact-soft-2.wav"), vol: 0.1 },
  { at: W12.sixth - 4, src: A("sfx-chime.wav"), vol: 0.05 },
  { at: P12.S41.offset - 6, src: A("sfx-whoosh.wav"), vol: 0.12 },
  // S41 · candles
  { at: W12.most - 12, src: A("sfx-swell.wav"), vol: 0.05 },
  ...[0, 1, 2].map((k) => ({ at: W12.three - 10 + k * 5 + 10, src: S("impact-soft-1.wav"), vol: 0.08 })),
  { at: W12.three - 4, src: S("pop-1.wav"), vol: 0.06 },
  { at: W12.burn - 14, src: A("sfx-riser.wav"), vol: 0.06 },
  { at: W12.trillions - 4, src: S("impact-soft-2.wav"), vol: 0.07 },
  { at: W12.yearsEnd2, src: A("sfx-snuff.wav"), vol: 0.1 },
  { at: W12.home - 24, src: A("sfx-whoosh.wav"), vol: 0.07 },
  { at: W12.home - 6, src: A("sfx-flap.wav"), vol: 0.06 },
  { at: W12.pick - 6, src: A("sfx-ding.wav"), vol: 0.07 },
  { at: P12.S42.offset - 6, src: A("sfx-whoosh.wav"), vol: 0.16 },
  // S42 · the team; the internet
  { at: W12.aliens - 10, src: A("sfx-buzzer.wav"), vol: 0.04 },
  { at: W12.aliensEnd - 22, src: A("sfx-marker.wav"), vol: 0.08 },
  { at: W12.aliensEnd - 18, src: A("sfx-stamp.wav"), vol: 0.06 },
  { at: W12.these - 8, src: A("sfx-slide.wav"), vol: 0.07 },
  { at: W12.deserve - 8, src: S("pop-2.wav"), vol: 0.06 },
  ...POSTS.map((at, i) => ({ at, src: A("sfx-notify.wav"), vol: 0.05 + 0.01 * (i % 3) })),
];

export const Part12Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P12.start + P12.total;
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
      <Sequence from={P12.start} layout="none" name="music-p12">
        <Audio src={A("music-p12.wav")} volume={(f) => 0.42 - 0.24 * (duck[f + P12.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx12-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
