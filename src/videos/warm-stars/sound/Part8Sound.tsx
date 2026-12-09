/**
 * Part 8 sound: "Moths" music bed (ducked under the voice) + subtle SFX on story beats.
 * Rendered inside a Sequence shifted by −P8.start, so every frame here is GLOBAL.
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { W8, P8 } from "../cues";

const A = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

// S24 shard → collector pops (a handful, spread over the landings) and the year ticks
const POPS = [8, 22, 37, 51, 66].map((k) => W8.so - 8 + k);
const YEAR_TICKS = Array.from({ length: 10 }, (_, k) => Math.round(W8.aFew + k * ((W8.laterEnd - W8.aFew) / 10)));

const CUES: Cue[] = [
  // S24 · the swarm
  { at: W8.so - 10, src: A("sfx-whoosh.wav"), vol: 0.12 },
  ...POPS.map((at, k) => ({ at, src: S(k % 2 ? "pop-2.wav" : "pop-1.wav"), vol: 0.09 })),
  { at: W8.countless, src: A("sfx-scan.wav"), vol: 0.06 },
  { at: W8.each - 4, src: S("tick-1.wav"), vol: 0.08 },
  { at: W8.own - 2, src: S("tick-2.wav"), vol: 0.08 },
  { at: W8.like - 4, src: S("impact-soft-1.wav"), vol: 0.14 },
  { at: W8.cloud - 2, src: A("sfx-flutter.wav"), vol: 0.1 },
  { at: W8.candle - 6, src: A("sfx-swell.wav"), vol: 0.06 },
  ...YEAR_TICKS.map((at, k) => ({ at, src: S(k % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.06 })),
  { at: W8.aFew + 4, src: A("sfx-riser.wav"), vol: 0.06 },
  { at: W8.your - 8, src: A("sfx-whoosh.wav"), vol: 0.14 },
  { at: W8.covers, src: A("sfx-chime.wav"), vol: 0.08 },
  { at: W8.sun - 12, src: A("sfx-ping.wav"), vol: 0.07 },
  { at: P8.S25.offset - 10, src: A("sfx-whoosh.wav"), vol: 0.22 },
  { at: P8.S25.offset + 14, src: A("sfx-glass.wav"), vol: 0.06 },
  // S25 · her lab, powered for good
  { at: W8.bright - 6, src: A("sfx-switch.wav"), vol: 0.12 },
  { at: W8.bright - 2, src: A("sfx-hum.wav"), vol: 0.05, len: 240 },
  { at: W8.warm - 6, src: A("sfx-swell.wav"), vol: 0.07 },
  { at: W8.powered - 8, src: S("pop-1.wav"), vol: 0.12 },
  { at: W8.powered + 4, src: A("sfx-riser.wav"), vol: 0.05 },
  { at: W8.forGood - 2, src: S("impact-soft-2.wav"), vol: 0.2 },
  { at: W8.forGood, src: A("sfx-chime.wav"), vol: 0.1 },
  { at: W8.but - 6, src: A("sfx-whoosh.wav"), vol: 0.14 },
  { at: P8.S26.offset - 4, src: A("sfx-whoosh.wav"), vol: 0.18 },
  // S26 · the far-away eyepiece
  { at: W8.yourStar, src: A("sfx-scan.wav"), vol: 0.06 },
  { at: W8.strange - 4, src: S("pop-2.wav"), vol: 0.08 },
  { at: W8.swarm3 - 8, src: S("impact-soft-1.wav"), vol: 0.16 },
  { at: W8.catches + 6, src: A("sfx-tink.wav"), vol: 0.05 },
  { at: W8.catches + 26, src: A("sfx-tink.wav"), vol: 0.04 },
  { at: W8.visible - 6, src: S("pop-1.wav"), vol: 0.08 },
  { at: W8.distance - 14, src: A("sfx-slide.wav"), vol: 0.08 },
  { at: W8.too - 2, src: A("sfx-stamp.wav"), vol: 0.12 },
  { at: P8.S27.offset - 6, src: A("sfx-whoosh.wav"), vol: 0.2 },
  // S27 · one collector: heat, room temperature, 10 µm
  { at: W8.uses - 4, src: S("pop-2.wav"), vol: 0.08 },
  { at: W8.leaks - 4, src: A("sfx-swell.wav"), vol: 0.07 },
  { at: W8.not - 18, src: S("pop-1.wav"), vol: 0.1 },
  { at: W8.scorching - 8, src: A("sfx-riser.wav"), vol: 0.07 },
  { at: W8.scorchingEnd - 14, src: A("sfx-buzzer.wav"), vol: 0.07 },
  { at: W8.room - 8, src: A("sfx-slide.wav"), vol: 0.08 },
  { at: W8.temperature + 10, src: A("sfx-ding.wav"), vol: 0.08 },
  { at: W8.hundred - 6, src: S("pop-2.wav"), vol: 0.08 },
  { at: W8.anything - 12, src: A("sfx-whoosh.wav"), vol: 0.12 },
  { at: W8.glows - 8, src: S("impact-soft-2.wav"), vol: 0.16 },
  { at: W8.infrared - 6, src: A("sfx-swell.wav"), vol: 0.06 },
  { at: W8.ten - 12, src: S("impact-soft-2.wav"), vol: 0.22 },
  { at: W8.ten - 8, src: A("sfx-chime.wav"), vol: 0.12 },
];

export const Part8Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P8.start + P8.total;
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
      <Sequence from={P8.start} layout="none" name="music-p8">
        <Audio src={A("music-p8.wav")} volume={(f) => 0.42 - 0.24 * (duck[f + P8.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx8-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
