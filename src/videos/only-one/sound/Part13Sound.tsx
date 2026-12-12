/**
 * Only One · Part 13 sound: music-p13 (ducked under the voice) + subtle SFX on story beats. GLOBAL frames.
 * music-p13 resolves Part 12's unresolved chord into a logistics march (150 t hit, a note per crate column, a brass
 * fanfare for the jets), races through the six-month time-lapse, drops to low drums and brass for CHAPTER FIVE, and
 * ends in the rain at the gate on a held D sus2 (into Part 14).
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { P13, W13 } from "../cues";

const A = (f: string) => staticFile(`only-one/audio/${f}`);
const WS = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const S49 = P13.S49.offset, S50 = P13.S50.offset, S51 = P13.S51.offset, S52 = P13.S52.offset;
/** as in the scenes */
const W0 = W13.n150 - 4, W1 = W13.tons + 2;
const POP0 = W13.ships - 8 + 10;
const NOSE = W13.crates + 10;
const LOAD0 = W13.several + 6;
const LANDS = Array.from({ length: 8 }, (_, i) => S50 + 20 + i * 32);
const MDROP = W13.machine + 4;
const DROPS = Array.from({ length: 12 }, (_, i) => W13.most + 2 + i * 4);
const NL0 = W13.netherlands - 6;
const SNAP = W13.not + 4;
const BACK0 = W13.one2End + 10;

const CUES: Cue[] = [
  // S48 → S49 · the sheet becomes the display
  { at: S49 - 2, src: WS("sfx-swell.wav"), vol: 0.05 },
  { at: S49 + 4, src: A("sfx-hum.wav"), vol: 0.03, len: 300 },
  // S49 · the weight, the crates, the jets
  ...Array.from({ length: 8 }, (_, i) => ({ at: W0 + i * 7, src: WS("sfx-beep.wav"), vol: 0.012 })),
  { at: W0 + 4, src: A("sfx-thunk.wav"), vol: 0.06 },
  { at: W1, src: S("impact-soft-2.wav"), vol: 0.08 },
  { at: W1 + 1, src: WS("sfx-ding.wav"), vol: 0.03 },
  { at: W13.ships - 8, src: WS("sfx-deflate.wav"), vol: 0.03 },
  ...Array.from({ length: 13 }, (_, i) => ({ at: POP0 + i * 6, src: A("sfx-crate.wav"), vol: 0.035 })),
  ...Array.from({ length: 9 }, (_, i) => ({ at: POP0 + 2 + i * 8, src: S(i % 2 ? "pop-1.wav" : "pop-2.wav"), vol: 0.02 })),
  { at: NOSE - 4, src: WS("sfx-servo.wav"), vol: 0.05 },
  { at: NOSE + 20, src: A("sfx-hiss.wav"), vol: 0.025 },
  { at: W13.several - 30, src: A("sfx-jet.wav"), vol: 0.07, len: 240 },
  { at: W13.cargo, src: A("sfx-jet.wav"), vol: 0.05, len: 240 },
  { at: LOAD0 - 8, src: A("sfx-belt.wav"), vol: 0.03, len: 150 },
  ...Array.from({ length: 10 }, (_, i) => ({ at: LOAD0 + 20 + i * 11, src: A("sfx-crate.wav"), vol: 0.018 })),
  { at: S50 - 6, src: WS("sfx-whoosh.wav"), vol: 0.12 },
  // S50 · the time-lapse, the modules, back together, the bubble wrap
  ...LANDS.flatMap((g, i) => [
    { at: g, src: A("sfx-thunk.wav"), vol: 0.035 },
    { at: g + 1, src: S(i % 2 ? "tick-1.wav" : "tick-2.wav"), vol: 0.03 },
  ]),
  { at: W13.together, src: A("sfx-shimmer.wav"), vol: 0.05 },
  { at: W13.together, src: WS("sfx-chime.wav"), vol: 0.03 },
  { at: W13.herSix - 10, src: A("sfx-bubblewrap.wav"), vol: 0.04 },
  { at: W13.herUnpack, src: WS("sfx-rustle.wav"), vol: 0.03 },
  { at: S51 + 2, src: WS("sfx-swell.wav"), vol: 0.05 },
  // S51 · the plate, the machine lands, the pieces, the pressure, the block
  { at: S51 + 34, src: WS("sfx-clang.wav"), vol: 0.02 },
  { at: MDROP, src: A("sfx-chess.wav"), vol: 0.09 },
  { at: MDROP, src: S("impact-soft-2.wav"), vol: 0.08 },
  ...DROPS.map((g, i) => ({ at: g, src: A("sfx-chess.wav"), vol: 0.04 + (i < 3 ? 0.02 : 0) })),
  { at: W13.pressure - 6, src: WS("sfx-slide.wav"), vol: 0.05 },
  { at: NL0 - 2, src: WS("sfx-slide.wav"), vol: 0.05 },
  { at: NL0 + 12, src: A("sfx-chess.wav"), vol: 0.08 },
  { at: NL0 + 13, src: WS("sfx-buzzer.wav"), vol: 0.015 },
  { at: S52 - 4, src: WS("sfx-whoosh.wav"), vol: 0.12 },
  // S52 · the rain, the truck, the chain, the lock
  ...[0, 1, 2].map((i) => ({ at: S52 + i * 300, src: A("sfx-rain.wav"), vol: 0.05, len: 360 })),
  { at: S52, src: A("sfx-rumble.wav"), vol: 0.035, len: 120 },
  { at: S52 + 92, src: A("sfx-brake.wav"), vol: 0.05 },
  { at: W13.sell - 6, src: A("sfx-chain.wav"), vol: 0.06 },
  { at: W13.machines, src: A("sfx-chain.wav"), vol: 0.04 },
  { at: SNAP, src: A("sfx-padlock.wav"), vol: 0.12 },
  { at: SNAP, src: S("impact-soft-1.wav"), vol: 0.05 },
  { at: BACK0, src: A("sfx-rumble.wav"), vol: 0.03, len: 150 },
  ...Array.from({ length: 6 }, (_, i) => ({ at: BACK0 + 6 + i * 26, src: WS("sfx-beep.wav"), vol: 0.012 })),
  { at: W13.herBuy - 4, src: WS("sfx-rustle.wav"), vol: 0.04 },
];

export const Part13Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P13.start + P13.total;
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
      <Sequence from={P13.start} layout="none" name="music-p13">
        <Audio src={A("music-p13.wav")} volume={(f) => 0.44 - 0.25 * (duck[f + P13.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx13-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
