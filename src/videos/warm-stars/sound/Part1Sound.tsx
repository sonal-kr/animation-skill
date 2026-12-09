/**
 * Part 1 sound: the code-composed music bed (ducked under the voice) + subtle SFX on story beats.
 * All frames are global (Part 1 starts at 0).
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { W, P1 } from "../cues";

const A = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number };

const fire = W.away + 4; // rocket lifts off
const CUES: Cue[] = [
  { at: W.notOnEarth - 33, src: A("sfx-whoosh.wav"), vol: 0.45 },
  { at: 196 - 20, src: A("sfx-whoosh.wav"), vol: 0.28 },
  { at: 200, src: S("impact-soft-2.wav"), vol: 0.3 }, // light-speed punch
  // stars flying past on the light ride
  { at: 236 - 14, src: A("sfx-whoosh.wav"), vol: 0.13 },
  { at: 266 - 14, src: A("sfx-whoosh.wav"), vol: 0.13 },
  { at: 298 - 14, src: A("sfx-whoosh.wav"), vol: 0.13 },
  { at: 325 - 14, src: A("sfx-whoosh.wav"), vol: 0.11 },
  { at: W.onAWorld + 4, src: A("sfx-boom.wav"), vol: 0.5 },
  { at: W.theyNeed + 10, src: S("impact-soft-1.wav"), vol: 0.5 },
  { at: W.wayMore + 26, src: S("pop-1.wav"), vol: 0.55 },
  { at: 925, src: A("sfx-whoosh.wav"), vol: 0.3 },
  { at: W.away + 2, src: S("click-firm-1.wav"), vol: 0.8 },
  { at: fire, src: A("sfx-roar.wav"), vol: 0.45 },
  { at: fire + 6, src: S("impact-soft-2.wav"), vol: 0.35 },
  { at: fire + 6, src: A("sfx-whoosh.wav"), vol: 0.3 },
  { at: fire + 50, src: S("click-firm-1.wav"), vol: 0.35 }, // lower stage separates
  { at: fire + 70, src: S("pop-2.wav"), vol: 0.3 }, // fairing halves split
  { at: W.paperThin + 8, src: S("tick-1.wav"), vol: 0.3 },
  { at: W.aFew, src: S("tick-2.wav"), vol: 0.3 },
  { at: W.itUnfolds + 6, src: A("sfx-rustle.wav"), vol: 0.5 },
  { at: W.catching, src: A("sfx-chime.wav"), vol: 0.22 },
  { at: P1.S03.offset - 20, src: A("sfx-whoosh.wav"), vol: 0.38 },
  { at: W.another1 + 8, src: S("pop-1.wav"), vol: 0.3 },
  { at: W.another2 + 8, src: S("pop-2.wav"), vol: 0.3 },
  { at: W.now, src: A("sfx-swell.wav"), vol: 0.35 },
  { at: 2300, src: A("sfx-chime.wav"), vol: 0.14 },
  // counter ticks while 0 → 900 light-years counts up
  ...Array.from({ length: 12 }, (_, i) => ({ at: W.nine + 4 + i * 6, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.12 })),
  // accelerating ticks through the ten-thousand-year time-lapse
  ...Array.from({ length: 16 }, (_, i) => ({ at: W.ten + Math.round(Math.pow(i / 16, 0.75) * 100), src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.1 })),
];

export const Part1Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  // music ducking envelope from the word timings (fast attack, slow release)
  const duck = useMemo(() => {
    const n = P1.total + 120;
    const speaking = new Float32Array(n);
    for (const w of timeline?.words ?? []) for (let f = Math.max(0, w.startFrame - 6); f < Math.min(n, w.endFrame + 6); f++) speaking[f] = 1;
    const env = new Float32Array(n);
    let v = 0;
    for (let f = 0; f < n; f++) {
      v += (speaking[f] - v) * (speaking[f] > v ? 0.35 : 0.04);
      env[f] = v;
    }
    return env;
  }, [timeline]);

  return (
    <>
      <Audio src={A("music-p1.wav")} volume={(f) => 0.42 - 0.24 * (duck[f] ?? 0)} />
      {CUES.map((c, i) => (
        <Sequence key={i} from={Math.max(0, c.at)} durationInFrames={200} layout="none" name={`sfx-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
