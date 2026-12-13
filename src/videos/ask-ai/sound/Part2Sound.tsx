/**
 * Ask AI · Part 2 sound: factory → strawberry → drawer-wall music cue (ducked under the voice) + subtle SFX.
 * Every frame here is GLOBAL (Part 2 starts at 2952).
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { P2, W2 } from "../cues";

const A = (f: string) => staticFile(`ask-ai/audio/${f}`);
const WS = (f: string) => staticFile(`warm-stars/audio/${f}`);
const OO = (f: string) => staticFile(`only-one/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

/** S09 swap starts (global), same schedule as the scene */
const SWAPS = [W2.chunk - 8, W2.swapped - 6, W2.swapped + 22, W2.number + 4, W2.fixed - 6, W2.list + 10];

const CUES: Cue[] = [
  // dive into station 1 + chapter card
  { at: P2.start + 18, src: WS("sfx-whoosh.wav"), vol: 0.3 },
  { at: W2.first - 6, src: S("impact-soft-1.wav"), vol: 0.26 },
  { at: W2.surprise - 2, src: S("pop-1.wav"), vol: 0.18 },
  // S07 factory
  { at: P2.S07.offset + 6, src: OO("sfx-belt.wav"), vol: 0.05, len: 900 },
  { at: W2.never - 4, src: WS("sfx-slide.wav"), vol: 0.14 },
  { at: W2.never + 13, src: WS("sfx-clang.wav"), vol: 0.28 },
  { at: W2.sees, src: WS("sfx-buzzer.wav"), vol: 0.1 },
  { at: W2.chopped - 17, src: A("sfx-press.wav"), vol: 0.46 },
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ at: W2.chunks - 4 + i * 4, src: S(i % 2 ? "pop-2.wav" : "pop-1.wav"), vol: 0.1 })),
  { at: W2.tokens - 4, src: S("impact-soft-1.wav"), vol: 0.2 },
  { at: W2.aToken - 22, src: WS("sfx-whoosh.wav"), vol: 0.16 },
  ...[W2.whole, W2.part, W2.few].map((f) => ({ at: f - 4, src: OO("sfx-holo.wav"), vol: 0.12 })),
  ...[W2.whole, W2.part, W2.few].map((f) => ({ at: f, src: S("pop-1.wav"), vol: 0.14 })),
  { at: W2.part + 8, src: WS("sfx-snuff.wav"), vol: 0.1 },
  { at: W2.common - 30, src: WS("sfx-whoosh.wav"), vol: 0.16 },
  ...[0, 1, 2].map((k) => ({ at: W2.common + 35 + k * 16, src: WS("sfx-ding.wav"), vol: 0.08 })),
  { at: W2.rarer + 4, src: OO("sfx-thunk.wav"), vol: 0.28 },
  { at: W2.broken - 4, src: OO("sfx-zap.wav"), vol: 0.22 },
  ...[0, 1, 2].map((k) => ({ at: W2.up + 6 + k * 7, src: WS("sfx-tink.wav"), vol: 0.08 })),
  { at: P2.S08.offset - 6, src: WS("sfx-whoosh.wav"), vol: 0.3 },
  // S08 strawberry
  { at: P2.S08.offset + 10, src: S("impact-soft-2.wav"), vol: 0.24 },
  ...Array.from({ length: 10 }, (_, i) => ({ at: W2.strawberry - 6 + i * 2, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.08 })),
  { at: W2.three - 4, src: WS("sfx-scan.wav"), vol: 0.12 },
  ...[W2.sS, W2.sT, W2.sR, W2.sA, W2.sW, W2.berry].map((f) => ({ at: f - 2, src: S("tick-1.wav"), vol: 0.16 })),
  ...[W2.sR + 4, W2.sW + 6, W2.berry - 2].map((f) => ({ at: f, src: A("sfx-slice.wav"), vol: 0.3 })),
  ...[W2.sR + 10, W2.sW + 12, W2.berry + 4].map((f) => ({ at: f, src: S("pop-2.wav"), vol: 0.16 })),
  { at: W2.berryEnd + 6, src: WS("sfx-slide.wav"), vol: 0.1 },
  { at: W2.thats + 8, src: WS("sfx-notify.wav"), vol: 0.16 },
  { at: W2.famously - 14, src: S("pop-1.wav"), vol: 0.16 },
  ...Array.from({ length: 12 }, (_, i) => ({ at: W2.struggled + 8 + i * 3.5, src: WS("sfx-key.wav"), vol: 0.07 })).map((c) => ({ ...c, at: Math.round(c.at) })),
  { at: W2.rs + 6, src: WS("sfx-stamp.wav"), vol: 0.34 },
  { at: W2.rs + 8, src: WS("sfx-buzzer.wav"), vol: 0.08 },
  { at: W2.it - 8, src: WS("sfx-whoosh.wav"), vol: 0.16 },
  ...[0, 1, 2].map((k) => ({ at: W2.letters2 - 10 + k * 5, src: WS("sfx-tink.wav"), vol: 0.1 })),
  { at: W2.only - 4, src: OO("sfx-lid.wav"), vol: 0.24 },
  { at: W2.chunks3 - 6, src: WS("sfx-scan.wav"), vol: 0.16 },
  { at: P2.S09.offset - 4, src: WS("sfx-whoosh.wav"), vol: 0.3 },
  // S09 drawer wall
  { at: P2.S09.offset + 4, src: S("impact-soft-1.wav"), vol: 0.18 },
  ...SWAPS.flatMap((s) => [
    { at: s, src: OO("sfx-splitflap.wav"), vol: 0.1, len: 30 },
    { at: s + 10, src: A("sfx-drawer.wav"), vol: 0.26 },
    { at: s + 30, src: S("pop-2.wav"), vol: 0.14 },
  ]),
  { at: W2.fixed - 6, src: S("impact-soft-2.wav"), vol: 0.2 },
  { at: W2.big - 10, src: WS("sfx-whoosh.wav"), vol: 0.14 },
  { at: W2.holds - 4, src: OO("sfx-roll.wav"), vol: 0.18 },
  { at: W2.thousand + 4, src: WS("sfx-ding.wav"), vol: 0.14 },
  { at: W2.yourQ - 6, src: WS("sfx-swell.wav"), vol: 0.1 },
  { at: W2.row - 4, src: WS("sfx-rail.wav"), vol: 0.18 },
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ at: W2.numbers - 2 + i * 4, src: WS("sfx-tink.wav"), vol: 0.06 })),
];

export const Part2Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P2.start + P2.total;
  const duck = useMemo(() => {
    const n = end + 240;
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
      <Sequence from={P2.start} layout="none" name="music-p2">
        <Audio src={A("music-p2.wav")} volume={(f) => 0.44 - 0.25 * (duck[f + P2.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx2-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
