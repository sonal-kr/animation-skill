/**
 * Only One · Part 3 sound: music-p3 (ducked under the voice) + subtle SFX on story beats. GLOBAL frames.
 * Part 2's music tail rings into the first second; music-p3 cuts it on "hard limit".
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { P3, W3 } from "../cues";

const A = (f: string) => staticFile(`only-one/audio/${f}`);
const WS = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const S10 = P3.S10.offset, S11 = P3.S11.offset, S12 = P3.S12.offset;
const PASS = [W3.printing + 2, W3.two - 3, W3.three - 3, W3.four - 3];

const CUES: Cue[] = [
  // S09 · the projector clicks to the chart, LIMIT slams
  { at: W3.hard - 8, src: A("sfx-clack.wav"), vol: 0.3 },
  { at: W3.hard - 6, src: A("sfx-fan.wav"), vol: 0.06, len: 110 },
  { at: W3.limit - 2, src: WS("sfx-stamp.wav"), vol: 0.22 },
  { at: W3.limit - 2, src: S("impact-soft-1.wav"), vol: 0.2 },
  { at: S10 - 16, src: WS("sfx-whoosh.wav"), vol: 0.3 },
  // S10 · desk: chart sheet away, the light nib, the roller, DUV
  { at: W3.you + 4, src: WS("sfx-paper.wav"), vol: 0.16 },
  { at: W3.draw - 10, src: WS("sfx-hum.wav"), vol: 0.05, len: 190 },
  { at: W3.line - 2, src: WS("sfx-marker.wav"), vol: 0.18 },
  { at: W3.thinner - 2, src: S("pop-1.wav"), vol: 0.12 },
  { at: W3.light, src: WS("sfx-marker.wav"), vol: 0.16 },
  { at: W3.with - 4, src: WS("sfx-buzzer.wav"), vol: 0.08 },
  { at: W3.its - 2, src: WS("sfx-slide.wav"), vol: 0.2 },
  { at: W3.sign - 4, src: WS("sfx-whoosh.wav"), vol: 0.12 },
  { at: W3.name - 4, src: A("sfx-paint.wav"), vol: 0.22 },
  { at: W3.roller + 6, src: A("sfx-splat.wav"), vol: 0.32 },
  { at: W3.rollerEnd + 4, src: WS("sfx-whoosh.wav"), vol: 0.1 },
  { at: W3.forYears - 2, src: WS("sfx-slide.wav"), vol: 0.18 },
  { at: W3.forYears + 8, src: S("click-firm-1.wav"), vol: 0.16 },
  { at: W3.chip - 8, src: WS("sfx-slide.wav"), vol: 0.16 },
  { at: W3.deep - 4, src: WS("sfx-switch.wav"), vol: 0.16 },
  { at: W3.deep - 2, src: WS("sfx-hum.wav"), vol: 0.06, len: 460 },
  { at: W3.n193 - 4, src: S("impact-soft-2.wav"), vol: 0.18 },
  ...[W3.with2 + 2, W3.tricks + 4, W3.pushed - 2, W3.amazingly + 6].flatMap((f, i) => [
    { at: f, src: S(i % 2 ? "pop-2.wav" : "pop-1.wav"), vol: 0.14 },
    { at: f + 4, src: WS("sfx-pencil.wav"), vol: 0.1 - i * 0.015 },
  ]),
  { at: W3.far - 2, src: WS("sfx-ding.wav"), vol: 0.1 },
  { at: S11 - 14, src: WS("sfx-whoosh.wav"), vol: 0.34 },
  // S11 · four passes, the clock, the meter, the error
  ...PASS.flatMap((p, i) => [
    { at: p - 1, src: WS("sfx-stamp.wav"), vol: 0.36 },
    { at: p, src: A("sfx-thunk.wav"), vol: 0.22 },
    { at: p + 6, src: S("tick-2.wav"), vol: 0.08 },
    { at: p + 8, src: WS("sfx-ding.wav"), vol: 0.03 + i * 0.005 },
  ]),
  ...Array.from({ length: 18 }, (_, k) => ({ at: W3.slow - 4 + Math.round(k * 3.1), src: S(k % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.08 })),
  { at: W3.expensive + 2, src: A("sfx-register.wav"), vol: 0.3 },
  { at: W3.error - 2, src: WS("sfx-buzzer.wav"), vol: 0.12 },
  { at: W3.errorEnd + 4, src: A("sfx-thunk.wav"), vol: 0.14 }, // stamp set down
  { at: W3.herPainful + 2, src: WS("sfx-flutter.wav"), vol: 0.06 },
  { at: S12 - 16, src: WS("sfx-whoosh.wav"), vol: 0.28 },
  // S12 · the finer pen, 13.5 nm, EUV
  { at: W3.needed - 2, src: WS("sfx-whoosh.wav"), vol: 0.2 },
  { at: W3.finer - 14, src: WS("sfx-slide.wav"), vol: 0.2 },
  { at: W3.pen - 6, src: A("sfx-lid.wav"), vol: 0.26 },
  { at: W3.pen + 6, src: WS("sfx-chime.wav"), vol: 0.08 },
  { at: W3.so + 6, src: WS("sfx-whoosh.wav"), vol: 0.08 },
  { at: W3.lightE - 4, src: WS("sfx-hum.wav"), vol: 0.06, len: 380 },
  { at: W3.n13 - 2, src: S("impact-soft-2.wav"), vol: 0.14 },
  { at: W3.shorter - 2, src: WS("sfx-ding.wav"), vol: 0.08 },
  { at: W3.extreme - 4, src: A("sfx-zap.wav"), vol: 0.2 },
  { at: W3.extreme - 2, src: WS("sfx-swell.wav"), vol: 0.14 },
];

export const Part3Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P3.start + P3.total;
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
      <Sequence from={P3.start} layout="none" name="music-p3">
        <Audio src={A("music-p3.wav")} volume={(f) => 0.44 - 0.25 * (duck[f + P3.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx3-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
