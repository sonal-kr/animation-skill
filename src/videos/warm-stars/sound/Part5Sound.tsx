/**
 * Part 5 sound: "Ranked" music bed (ducked under the voice) + subtle SFX on story beats.
 * Rendered inside a Sequence shifted by −P5.start, so every frame here is GLOBAL.
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { W5, P5 } from "../cues";

const A = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const CUES: Cue[] = [
  // S13 · 1964 observatory → the rank board
  { at: P5.start + 4, src: A("sfx-wind.wav"), vol: 0.1, len: 320 },
  { at: P5.start + 10, src: A("sfx-whoosh.wav"), vol: 0.14 },
  { at: W5.y1964 + 6, src: S("impact-soft-1.wav"), vol: 0.22 },
  { at: W5.soviet, src: S("pop-1.wav"), vol: 0.14 },
  { at: W5.nikolai, src: S("pop-2.wav"), vol: 0.14 },
  { at: W5.found - 26, src: A("sfx-whoosh.wav"), vol: 0.22 },
  { at: W5.rank, src: A("sfx-flap.wav"), vol: 0.16 },
  ...[0, 4, 8].map((d, i) => ({ at: W5.civilizations + d, src: S(i % 2 ? "pop-2.wav" : "pop-1.wav"), vol: 0.13 })),
  { at: W5.art, src: A("sfx-flap.wav"), vol: 0.2 },
  { at: W5.or1, src: A("sfx-stamp.wav"), vol: 0.24 },
  { at: W5.kindness, src: A("sfx-flap.wav"), vol: 0.2 },
  { at: W5.or2, src: A("sfx-stamp.wav"), vol: 0.24 },
  { at: W5.follower, src: A("sfx-flap.wav"), vol: 0.2 },
  { at: W5.count + 22, src: A("sfx-stamp.wav"), vol: 0.24 },
  { at: W5.energy - 14, src: A("sfx-lever.wav"), vol: 0.3 },
  { at: W5.energy, src: A("sfx-flap.wav"), vol: 0.24 },
  { at: W5.energy + 8, src: S("impact-soft-2.wav"), vol: 0.3 },
  { at: W5.energy + 10, src: A("sfx-flap.wav"), vol: 0.14 },
  { at: P5.S14.offset - 2, src: A("sfx-whoosh.wav"), vol: 0.3 },
  // S14 · the podium
  { at: W5.type1 - 2, src: A("sfx-switch.wav"), vol: 0.14 },
  { at: W5.type1 + 4, src: A("sfx-boom.wav"), vol: 0.16 },
  { at: W5.uses1 - 2, src: S("impact-soft-1.wav"), vol: 0.2 },
  { at: W5.uses1 + 20, src: A("sfx-scan.wav"), vol: 0.08 },
  { at: W5.planet, src: A("sfx-chime.wav"), vol: 0.08 },
  { at: W5.type2 - 2, src: A("sfx-switch.wav"), vol: 0.14 },
  { at: W5.type2 + 8, src: A("sfx-boom.wav"), vol: 0.22 },
  { at: W5.uses2 - 4, src: S("impact-soft-2.wav"), vol: 0.22 },
  ...Array.from({ length: 7 }, (_, i) => ({ at: W5.uses2 + 16 + i * 8, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.11 })),
  { at: W5.type3 - 30, src: A("sfx-riser.wav"), vol: 0.2 },
  { at: W5.type3 + 4, src: A("sfx-whoosh.wav"), vol: 0.26 },
  { at: W5.uses3 - 4, src: S("impact-soft-2.wav"), vol: 0.28 },
  { at: W5.galaxy, src: A("sfx-glass.wav"), vol: 0.16 },
  { at: W5.jumps - 6, src: A("sfx-whoosh.wav"), vol: 0.2 },
  { at: W5.enormous + 6, src: S("impact-soft-1.wav"), vol: 0.2 },
  { at: W5.enormous + 18, src: S("impact-soft-2.wav"), vol: 0.26 },
  { at: P5.S15.offset - 6, src: A("sfx-whoosh.wav"), vol: 0.3 },
  // S15 · the Sun pours, Earth catches a sliver
  { at: W5.pours - 6, src: A("sfx-roar.wav"), vol: 0.12 },
  { at: W5.watts400 + 6, src: S("impact-soft-2.wav"), vol: 0.28 },
  { at: W5.earth - 26, src: A("sfx-whoosh.wav"), vol: 0.26 },
  { at: W5.catches, src: A("sfx-ping.wav"), vol: 0.1 },
  { at: W5.billionth, src: S("impact-soft-1.wav"), vol: 0.22 },
  { at: W5.nearly - 8, src: A("sfx-whoosh.wav"), vol: 0.2 },
  { at: W5.flies - 4, src: S("pop-1.wav"), vol: 0.14 },
  { at: W5.flies, src: A("sfx-swell.wav"), vol: 0.16 },
  { at: P5.S16.offset, src: A("sfx-glass.wav"), vol: 0.1 },
];

export const Part5Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P5.start + P5.total;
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
      <Sequence from={P5.start} layout="none" name="music-p5">
        <Audio src={A("music-p5.wav")} volume={(f) => 0.42 - 0.24 * (duck[f + P5.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx5-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
