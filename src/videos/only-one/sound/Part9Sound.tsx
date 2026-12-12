/**
 * Only One · Part 9 sound: music-p9 (ducked under the voice) + subtle SFX on story beats. GLOBAL frames.
 * music-p9 opens on Part 8's F add9 and ends on a low C with a quiet tick that leads into Part 10.
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { P9, W9 } from "../cues";

const A = (f: string) => staticFile(`only-one/audio/${f}`);
const WS = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const S33 = P9.S33.offset, S34 = P9.S34.offset;
const STRIKE = W9.even + 22;
/** S33 bounce frames (collector, then mirrors 2–11), wafer */
const BOUNCES = [S33 + 12, ...Array.from({ length: 10 }, (_, k) => S33 + 16 + 26 * (k + 1))];

const CUES: Cue[] = [
  // S32 · the beam strikes the endless mirror
  { at: W9.even - 6, src: S("pop-2.wav"), vol: 0.04 },
  { at: STRIKE - 14, src: WS("sfx-whoosh.wav"), vol: 0.12 },
  { at: STRIKE, src: A("sfx-zap.wav"), vol: 0.12 },
  { at: STRIKE + 1, src: S("impact-soft-1.wav"), vol: 0.12 },
  { at: STRIKE + 2, src: WS("sfx-glass.wav"), vol: 0.07 },
  { at: W9.bounce - 8, src: WS("sfx-ping.wav"), vol: 0.05 },
  { at: W9.each - 8, src: S("pop-1.wav"), vol: 0.06 },
  { at: W9.loses, src: A("sfx-sizzle.wav"), vol: 0.035, len: 120 },
  { at: W9.loses + 6, src: S("pop-2.wav"), vol: 0.06 },
  { at: W9.third - 6, src: S("pop-1.wav"), vol: 0.07 },
  { at: S33 - 16, src: WS("sfx-whoosh.wav"), vol: 0.22 },
  // S33 · the road: a tink per bounce, each quieter
  { at: S33, src: A("sfx-hum.wav"), vol: 0.05, len: 800 },
  ...BOUNCES.map((g, n) => ({ at: g, src: WS("sfx-tink.wav"), vol: Math.max(0.012, 0.08 * Math.pow(0.82, n)) })),
  ...BOUNCES.map((g, n) => ({ at: g + 1, src: S(n % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.035 })),
  { at: W9.math - 10, src: S("pop-2.wav"), vol: 0.06 },
  { at: W9.n2 - 6, src: WS("sfx-beep.wav"), vol: 0.04 },
  { at: W9.makes - 6, src: S("pop-1.wav"), vol: 0.05 },
  { at: W9.chip + 8, src: WS("sfx-servo.wav"), vol: 0.06 },
  { at: W9.star - 8, src: WS("sfx-swell.wav"), vol: 0.07 },
  { at: W9.bright - 6, src: A("sfx-burst.wav"), vol: 0.08 },
  { at: W9.lost - 8, src: S("pop-2.wav"), vol: 0.06 },
  { at: W9.most, src: A("sfx-sizzle.wav"), vol: 0.03, len: 160 },
  { at: W9.silicon - 4, src: WS("sfx-tink.wav"), vol: 0.03 },
  { at: W9.even2 - 26, src: WS("sfx-ding.wav"), vol: 0.06 },
  { at: S34 - 24, src: WS("sfx-whoosh.wav"), vol: 0.18 },
  // S34 · the mask, the bounce, the wafer, off target
  { at: W9.stencil - 10, src: A("sfx-shimmer.wav"), vol: 0.06 },
  { at: W9.mirror - 10, src: S("pop-1.wav"), vol: 0.06 },
  { at: W9.light2 - 10, src: A("sfx-zap.wav"), vol: 0.07 },
  { at: W9.through - 6, src: A("sfx-thunk.wav"), vol: 0.08 },
  ...Array.from({ length: 7 }, (_, k) => ({ at: W9.chip2 + k * 16, src: WS("sfx-stamp.wav"), vol: 0.025 })),
  { at: W9.pattern - 6, src: S("pop-2.wav"), vol: 0.05 },
  { at: W9.reflective - 8, src: WS("sfx-glass.wav"), vol: 0.06 },
  { at: W9.reflective - 6, src: S("pop-1.wav"), vol: 0.05 },
  { at: W9.light3 - 14, src: A("sfx-zap.wav"), vol: 0.06 },
  { at: W9.bounces - 6, src: A("sfx-mirror.wav"), vol: 0.08 },
  { at: W9.toward - 30, src: WS("sfx-whoosh.wav"), vol: 0.1 },
  { at: W9.toward - 2, src: WS("sfx-tink.wav"), vol: 0.05 },
  { at: W9.carrying - 22, src: WS("sfx-slide.wav"), vol: 0.07 },
  { at: W9.designEnd - 6, src: S("impact-soft-2.wav"), vol: 0.08 },
  { at: W9.but - 16, src: WS("sfx-servo.wav"), vol: 0.06 },
  { at: W9.perfect + 6, src: WS("sfx-marker.wav"), vol: 0.05 },
  { at: W9.wrong - 4, src: WS("sfx-buzzer.wav"), vol: 0.06 },
  { at: W9.wrong - 4, src: WS("sfx-stamp.wav"), vol: 0.1 },
];

export const Part9Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P9.start + P9.total;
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
      <Sequence from={P9.start} layout="none" name="music-p9">
        <Audio src={A("music-p9.wav")} volume={(f) => 0.44 - 0.25 * (duck[f + P9.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx9-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
