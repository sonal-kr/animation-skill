/**
 * Part 4 sound: "Paper Sun" music bed (ducked under the voice) + subtle SFX on story beats.
 * Rendered inside a Sequence shifted by −P4.start, so every frame here is GLOBAL.
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { W4, P4 } from "../cues";

const A = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const T0 = W4.freeman - 6; // first key of the byline (see S10)
const CUES: Cue[] = [
  // S10 · 1960 study
  { at: P4.start + 12, src: A("sfx-whoosh.wav"), vol: 0.16 },
  { at: W4.y1960 + 22, src: A("sfx-paper.wav"), vol: 0.2 },
  ...Array.from({ length: 16 }, (_, i) => ({ at: T0 + i * 4, src: A("sfx-key.wav"), vol: 0.14 + (i % 3) * 0.02 })),
  { at: W4.short, src: A("sfx-ding.wav"), vol: 0.16 },
  { at: W4.short + 2, src: A("sfx-servo.wav"), vol: 0.06, len: 40 },
  { at: W4.paper, src: A("sfx-paper.wav"), vol: 0.18 },
  { at: W4.wild - 8, src: A("sfx-whoosh.wav"), vol: 0.2 },
  { at: W4.wild + 4, src: S("impact-soft-1.wav"), vol: 0.22 },
  { at: W4.wild + 18, src: A("sfx-pencil.wav"), vol: 0.1, len: 36 },
  { at: W4.idea, src: S("pop-1.wav"), vol: 0.18 },
  { at: W4.if + 4, src: A("sfx-pencil.wav"), vol: 0.1, len: 20 },
  ...[4, 22, 38, 52, 66].map((d) => ({ at: W4.civilization + d, src: S("tick-1.wav"), vol: 0.12 })),
  { at: W4.oneDay + 2, src: A("sfx-pencil.wav"), vol: 0.1, len: 50 },
  { at: W4.all, src: A("sfx-swell.wav"), vol: 0.12 },
  { at: W4.star - 6, src: A("sfx-pencil.wav"), vol: 0.12, len: 34 },
  { at: P4.S11.offset - 2, src: A("sfx-whoosh.wav"), vol: 0.3 },
  // S11 · the swarm
  ...Array.from({ length: 7 }, (_, i) => ({ at: W4.surround - 4 + i * 5, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.13 })),
  { at: W4.collectors - 2, src: S("pop-2.wav"), vol: 0.18 },
  { at: W4.and, src: A("sfx-scan.wav"), vol: 0.1 },
  { at: W4.captured, src: A("sfx-chime.wav"), vol: 0.08 },
  { at: W4.come - 4, src: A("sfx-swell.wav"), vol: 0.14 },
  { at: W4.warm - 6, src: A("sfx-glass.wav"), vol: 0.2 },
  { at: W4.glow, src: S("impact-soft-2.wav"), vol: 0.16 },
  { at: P4.S12.offset, src: A("sfx-whoosh.wav"), vol: 0.22 },
  // S12 · her home lab
  { at: P4.S12.offset + 22, src: A("sfx-rustle.wav"), vol: 0.12 },
  { at: W4.not - 2, src: S("pop-1.wav"), vol: 0.2 },
  { at: W4.lab + 4, src: A("sfx-marker.wav"), vol: 0.16, len: 24 },
  { at: W4.science, src: S("impact-soft-1.wav"), vol: 0.22 },
  { at: W4.y1937 + 6, src: S("impact-soft-2.wav"), vol: 0.28 },
  { at: W4.it + 4, src: S("pop-1.wav"), vol: 0.18 },
  { at: W4.more + 2, src: S("pop-2.wav"), vol: 0.18 },
  { at: W4.but + 4, src: A("sfx-rustle.wav"), vol: 0.1 },
  { at: W4.bigger - 6, src: A("sfx-whoosh.wav"), vol: 0.2 },
  ...Array.from({ length: 7 }, (_, i) => ({ at: W4.who + i * 4, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.1 })),
  { at: W4.need2 - 2, src: A("sfx-marker.wav"), vol: 0.16, len: 22 },
  { at: W4.much - 2, src: A("sfx-marker.wav"), vol: 0.16 },
];

export const Part4Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P4.start + P4.total;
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
      <Sequence from={P4.start} layout="none" name="music-p4">
        <Audio src={A("music-p4.wav")} volume={(f) => 0.42 - 0.24 * (duck[f + P4.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx4-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
