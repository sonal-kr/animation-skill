/**
 * Only One · Part 15 sound: music-p15 (ducked under the voice) + subtle SFX on story beats. GLOBAL frames.
 * music-p15 lets Part 14's A minor add9 ring out, drives a forward pulse through the integration hall (a landing hit
 * on "newest", a brass bloom for High-NA, a rising run while the price counts), a glassy note per printed line in the
 * cross-section, a pizzicato drafting figure and a stamp hit for "2030s", then a ripple per magnet up to a warm chord
 * on "48", a choir for the whole planet, and a thin suspended close on "fewer than one a week" (into Part 16).
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { P15, W15 } from "../cues";

const A = (f: string) => staticFile(`only-one/audio/${f}`);
const WS = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const S60 = P15.S60.offset, S61 = P15.S61.offset, S62 = P15.S62.offset, S63 = P15.S63.offset;
/** as in the scenes */
const LAND = W15.newest - 2;
const PRINT0 = W15.print - 2;
const STAMP_AT = W15.y2030s - 2;
const M0 = W15.n48End - 3 * 47;

const CUES: Cue[] = [
  // S59 · the queue, then the push
  { at: P15.start, src: A("sfx-birds.wav"), vol: 0.025, len: 100 },
  { at: S60 - 26, src: WS("sfx-whoosh.wav"), vol: 0.1 },
  // S60 · the integration hall
  { at: S60, src: A("sfx-hum.wav"), vol: 0.03, len: 530 },
  { at: S60 + 2, src: A("sfx-fan.wav"), vol: 0.015, len: 520 },
  { at: S60 + 20, src: A("sfx-roll.wav"), vol: 0.02, len: 300 },
  { at: W15.standing - 30, src: WS("sfx-servo.wav"), vol: 0.04 },
  { at: LAND, src: A("sfx-thunk.wav"), vol: 0.09 },
  { at: LAND, src: S("impact-soft-2.wav"), vol: 0.06 },
  { at: LAND + 4, src: WS("sfx-puff.wav"), vol: 0.03 },
  { at: LAND + 30, src: WS("sfx-servo.wav"), vol: 0.03 },
  { at: W15.highNa - 4, src: A("sfx-lights.wav"), vol: 0.04 },
  { at: W15.highNa - 2, src: S("pop-2.wav"), vol: 0.03 },
  { at: W15.cost - 6, src: WS("sfx-servo.wav"), vol: 0.03 },
  { at: W15.cost + 14, src: WS("sfx-rustle.wav"), vol: 0.03 },
  { at: W15.dollars + 20, src: A("sfx-register.wav"), vol: 0.04 },
  { at: S61 - 4, src: WS("sfx-whoosh.wav"), vol: 0.1 },
  // S61 · the lines
  { at: S61, src: A("sfx-shimmer.wav"), vol: 0.03 },
  { at: PRINT0 - 6, src: A("sfx-zap.wav"), vol: 0.03 },
  ...Array.from({ length: 13 }, (_, i) => ({ at: PRINT0 + i * 4, src: S(i % 2 ? "tick-1.wav" : "tick-2.wav"), vol: 0.014 })),
  { at: W15.n8 - 4, src: S("impact-soft-1.wav"), vol: 0.05 },
  { at: S62 - 4, src: WS("sfx-whoosh.wav"), vol: 0.12 },
  // S62 · the blueprint
  { at: S62 + 6, src: WS("sfx-paper.wav"), vol: 0.03 },
  { at: W15.bigger - 4, src: WS("sfx-pencil.wav"), vol: 0.05, len: 140 },
  { at: W15.already, src: WS("sfx-pencil.wav"), vol: 0.04, len: 120 },
  { at: STAMP_AT, src: WS("sfx-stamp.wav"), vol: 0.08 },
  { at: STAMP_AT, src: S("impact-soft-2.wav"), vol: 0.04 },
  { at: S63 - 4, src: WS("sfx-swell.wav"), vol: 0.04 },
  // S63 · the planner
  { at: S63, src: A("sfx-hum.wav"), vol: 0.015, len: 730 },
  ...[0, 1, 2, 3].map((i) => ({ at: W15.y2025 - 2 + i * 4, src: S("click-firm-1.wav"), vol: 0.03 })),
  ...Array.from({ length: 48 }, (_, j) => ({ at: M0 + j * 3 + 4, src: S(j % 2 ? "tick-1.wav" : "click-firm-1.wav"), vol: 0.012 + 0.006 * (j / 47) })),
  { at: W15.n48End + 2, src: WS("sfx-ding.wav"), vol: 0.035 },
  { at: W15.delivered - 4, src: A("sfx-roll.wav"), vol: 0.02, len: 90 },
  { at: W15.entire - 4, src: A("sfx-holo.wav"), vol: 0.03 },
  { at: W15.fewer - 4, src: S("pop-1.wav"), vol: 0.03 },
  { at: W15.one - 4, src: S("impact-soft-1.wav"), vol: 0.04 },
  { at: W15.week - 6, src: S("pop-2.wav"), vol: 0.025 },
];

export const Part15Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P15.start + P15.total;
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
      <Sequence from={P15.start} layout="none" name="music-p15">
        <Audio src={A("music-p15.wav")} volume={(f) => 0.44 - 0.25 * (duck[f + P15.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx15-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
