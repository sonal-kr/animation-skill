/**
 * Only One · Part 10 sound: music-p10 (ducked under the voice) + subtle SFX on story beats. GLOBAL frames.
 * music-p10 opens on Part 9's low C and ticking and ends on an unresolved Gsus4 that leads into Part 11.
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { P10, W10 } from "../cues";

const A = (f: string) => staticFile(`only-one/audio/${f}`);
const WS = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const S36 = P10.S36.offset, S37 = P10.S37.offset, S38 = P10.S38.offset, S39 = P10.S39.offset;
/** S35: the stages turn around every half period (t0 = still − 8, period 56) */
const TURNS = Array.from({ length: 10 }, (_, k) => W10.still - 8 + 14 + 28 * k).filter((g) => g < S36 - 6);
/** S36: the layer landings */
const LANDS = [W10.every + 2, W10.layer + 2, W10.landing + 4, W10.landing + 26, W10.last - 4];
/** S37: the first wafers out (emit(k) as in the scene) */
const EMITS = [0, 1, 2, 3, 4].map((k) => S37 + Math.round(16 + 175 * Math.pow(k / 199, 0.35)));
/** S38: the stage strokes (start, end), as in the scene */
const STROKES: [number, number][] = [
  [W10.accelerate, W10.accelerate + 38],
  [W10.harder + 16, W10.harder + 64],
  [W10.dead - 48, W10.dead],
  [W10.again - 22, W10.again + 10],
  [W10.again + 18, W10.again + 50],
  [W10.again + 58, W10.again + 90],
];
for (let s = W10.again + 98; s < S39 - 4; s += 34) STROKES.push([s, s + 30]);

const CUES: Cue[] = [
  // S35 · the crane back, the race, the lock
  { at: W10.target - 14, src: WS("sfx-servo.wav"), vol: 0.06 },
  { at: W10.still - 8, src: S("click-firm-1.wav"), vol: 0.06 },
  { at: W10.still - 6, src: A("sfx-thunk.wav"), vol: 0.05 },
  { at: W10.stencil - 12, src: A("sfx-hum.wav"), vol: 0.04, len: 220 },
  { at: W10.stencil - 6, src: S("pop-1.wav"), vol: 0.05 },
  { at: W10.wafer - 6, src: S("pop-2.wav"), vol: 0.05 },
  { at: W10.race - 6, src: WS("sfx-rail.wav"), vol: 0.05 },
  ...TURNS.map((g, k) => ({ at: g, src: S(k % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.03 })),
  { at: W10.sync - 2, src: WS("sfx-ding.wav"), vol: 0.06 },
  { at: W10.sync - 2, src: S("click-firm-1.wav"), vol: 0.05 },
  { at: S36 - 24, src: WS("sfx-whoosh.wav"), vol: 0.16 },
  // S36 · layers snap on; the caliper; the atoms
  ...LANDS.map((g) => ({ at: g, src: WS("sfx-stamp.wav"), vol: 0.045 })),
  ...LANDS.map((g) => ({ at: g + 1, src: S("tick-1.wav"), vol: 0.04 })),
  { at: LANDS[0] + 2, src: WS("sfx-ping.wav"), vol: 0.05 },
  { at: W10.within - 8, src: WS("sfx-servo.wav"), vol: 0.05 },
  { at: W10.couple - 6, src: WS("sfx-marker.wav"), vol: 0.05 },
  { at: W10.thats - 6, src: WS("sfx-swell.wav"), vol: 0.05 },
  { at: W10.thats + 4, src: A("sfx-shimmer.wav"), vol: 0.05 },
  ...Array.from({ length: 8 }, (_, k) => ({ at: W10.handful - 10 + k * 5, src: S(k % 2 ? "pop-2.wav" : "pop-1.wav"), vol: 0.035 })),
  { at: W10.handful + 30, src: WS("sfx-beep.wav"), vol: 0.04 },
  { at: S37 - 20, src: WS("sfx-whoosh.wav"), vol: 0.2 },
  // S37 · the hour, 200, hundreds of chips
  { at: W10.it - 10, src: S("pop-2.wav"), vol: 0.05 },
  ...EMITS.map((g, k) => ({ at: g, src: WS("sfx-slide.wav"), vol: 0.04 * Math.pow(0.8, k) })),
  { at: S37 + 20, src: A("sfx-clockspin.wav"), vol: 0.05 },
  { at: S37 + 60, src: WS("sfx-riser.wav"), vol: 0.04 },
  { at: S37 + 195, src: WS("sfx-ding.wav"), vol: 0.06 },
  { at: W10.each - 34, src: WS("sfx-slide.wav"), vol: 0.06 },
  { at: W10.holding - 22, src: WS("sfx-servo.wav"), vol: 0.05 },
  { at: W10.hundreds - 14, src: A("sfx-shimmer.wav"), vol: 0.06 },
  { at: W10.hundreds - 8, src: S("pop-1.wav"), vol: 0.05 },
  { at: S38 - 24, src: WS("sfx-whoosh.wav"), vol: 0.16 },
  // S38 · strokes, the jet, stop dead, the coin
  { at: W10.parts - 6, src: S("pop-1.wav"), vol: 0.05 },
  ...STROKES.map(([s]) => ({ at: s, src: WS("sfx-servo.wav"), vol: 0.035 })),
  ...STROKES.map(([, e]) => ({ at: e, src: A("sfx-thunk.wav"), vol: 0.05 })),
  ...STROKES.map(([, e]) => ({ at: e, src: S("click-firm-1.wav"), vol: 0.04 })),
  { at: W10.harder - 22, src: WS("sfx-whoosh.wav"), vol: 0.1 },
  { at: W10.harder - 6, src: WS("sfx-roar.wav"), vol: 0.09 },
  { at: W10.dead - 2, src: WS("sfx-stamp.wav"), vol: 0.1 },
  { at: W10.dead, src: S("impact-soft-2.wav"), vol: 0.1 },
  { at: W10.without - 24, src: WS("sfx-tink.wav"), vol: 0.05 },
  { at: W10.shaking - 6, src: WS("sfx-beep.wav"), vol: 0.04 },
  { at: W10.few - 6, src: WS("sfx-ding.wav"), vol: 0.05 },
  { at: S39 - 20, src: WS("sfx-whoosh.wav"), vol: 0.2 },
  // S39 · its own floor, the truck, her question
  { at: W10.whole - 12, src: WS("sfx-servo.wav"), vol: 0.04 },
  { at: W10.own - 6, src: S("pop-1.wav"), vol: 0.05 },
  { at: W10.isolated - 6, src: WS("sfx-scan.wav"), vol: 0.05 },
  { at: W10.because - 12, src: WS("sfx-whoosh.wav"), vol: 0.1 },
  { at: W10.passing - 14, src: A("sfx-rumble.wav"), vol: 0.12, len: 260 },
  { at: W10.truck, src: S("impact-soft-1.wav"), vol: 0.05 },
  { at: W10.passing - 4, src: S("pop-2.wav"), vol: 0.04 },
  { at: W10.could - 8, src: WS("sfx-buzzer.wav"), vol: 0.04 },
  { at: W10.could - 8, src: S("pop-1.wav"), vol: 0.05 },
  { at: W10.printEnd + 6, src: WS("sfx-whoosh.wav"), vol: 0.1 },
  { at: W10.herLasers - 4, src: S("pop-1.wav"), vol: 0.05 },
  { at: W10.herTin - 4, src: S("pop-2.wav"), vol: 0.05 },
  { at: W10.herMirrors - 4, src: S("pop-1.wav"), vol: 0.05 },
  { at: W10.herWhy - 4, src: WS("sfx-ping.wav"), vol: 0.05 },
];

export const Part10Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P10.start + P10.total;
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
      <Sequence from={P10.start} layout="none" name="music-p10">
        <Audio src={A("music-p10.wav")} volume={(f) => 0.44 - 0.25 * (duck[f + P10.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx10-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
