/**
 * Only One · Part 1 sound: cold-open music cue (ducked under the voice) + subtle SFX on story beats.
 * Every frame here is GLOBAL (Part 1 starts at 0; later parts shift by −Pn.start the same way).
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { P1, W1 } from "../cues";
import { flashFrames } from "../scenes/S05-ATinyStar";

const A = (f: string) => staticFile(`only-one/audio/${f}`);
const WS = (f: string) => staticFile(`warm-stars/audio/${f}`); // shared synth SFX from video 2
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const flashes = flashFrames(W1.star - 4 - P1.S05.offset, P1.S05.duration + 4).map((f) => f + P1.S05.offset);
const CUES: Cue[] = [
  // S01 street → phone
  { at: 0, src: WS("sfx-wind.wav"), vol: 0.06, len: 290 },
  { at: W1.phone - 6, src: WS("sfx-whoosh.wav"), vol: 0.16 },
  { at: W1.chip - 10, src: WS("sfx-scan.wav"), vol: 0.2 },
  { at: W1.chip + 14, src: A("sfx-hum.wav"), vol: 0.1, len: 240 },
  { at: W1.chip + 14, src: S("pop-1.wav"), vol: 0.22 },
  { at: W1.fingernail - 4, src: WS("sfx-slide.wav"), vol: 0.18 },
  { at: P1.S02.offset - 4, src: WS("sfx-whoosh.wav"), vol: 0.34 },
  // S02 chip city
  ...Array.from({ length: 16 }, (_, i) => ({ at: W1.onIt + 2 + Math.round(Math.pow(i / 16, 0.8) * 110), src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.07 })),
  { at: W1.printed - 12, src: WS("sfx-swell.wav"), vol: 0.16 },
  { at: W1.printed - 4, src: WS("sfx-scan.wav"), vol: 0.22 },
  { at: W1.tiny - 4, src: WS("sfx-whoosh.wav"), vol: 0.18 },
  { at: W1.tiny + 12, src: S("impact-soft-2.wav"), vol: 0.3 },
  { at: W1.lineUp - 6, src: A("sfx-roll.wav"), vol: 0.14 },
  { at: W1.red, src: WS("sfx-ding.wav"), vol: 0.1 },
  { at: P1.S03.offset - 6, src: WS("sfx-whoosh.wav"), vol: 0.3 },
  // S03 machine
  { at: W1.machine - 24, src: WS("sfx-riser.wav"), vol: 0.12 },
  ...Array.from({ length: 7 }, (_, r) => ({ at: W1.machine - 24 + r * 4, src: A("sfx-lights.wav"), vol: 0.1 })),
  { at: W1.machine - 6, src: WS("sfx-boom.wav"), vol: 0.4 },
  { at: W1.bigger - 8, src: WS("sfx-whoosh.wav"), vol: 0.24 },
  { at: W1.bigger + 14, src: S("impact-soft-1.wav"), vol: 0.3 },
  { at: W1.costs - 10, src: WS("sfx-static.wav"), vol: 0.06, len: 20 },
  { at: W1.dollars - 22, src: WS("sfx-whoosh.wav"), vol: 0.2 },
  { at: W1.dollars - 10, src: S("click-firm-1.wav"), vol: 0.3 },
  { at: W1.dollars - 4, src: A("sfx-roll.wav"), vol: 0.2 },
  { at: W1.million, src: WS("sfx-ding.wav"), vol: 0.12 },
  { at: W1.only - 6, src: S("pop-2.wav"), vol: 0.2 },
  { at: P1.S04.offset - 14, src: WS("sfx-whoosh.wav"), vol: 0.36 },
  // S04 globe
  { at: P1.S04.offset + 4, src: A("sfx-spin.wav"), vol: 0.12 },
  { at: W1.build + 6, src: A("sfx-thunk.wav"), vol: 0.4 },
  { at: W1.herOne + 16, src: A("sfx-spin.wav"), vol: 0.22 },
  { at: W1.herIn + 2, src: A("sfx-spin.wav"), vol: 0.26 },
  { at: W1.one - 2, src: S("impact-soft-1.wav"), vol: 0.3 },
  { at: W1.one, src: WS("sfx-chime.wav"), vol: 0.12 },
  { at: W1.dutch - 4, src: S("pop-1.wav"), vol: 0.26 },
  { at: W1.andTo + 6, src: S("pop-2.wav"), vol: 0.18 },
  { at: P1.S05.offset - 4, src: WS("sfx-whoosh.wav"), vol: 0.34 },
  // S05 star: one zap per early flash, then a sustained buzz
  ...flashes.slice(0, 7).map((f, i) => ({ at: f, src: A("sfx-zap.wav"), vol: 0.3 - i * 0.025 })),
  { at: flashes[7] ?? W1.fifty, src: WS("sfx-hum.wav"), vol: 0.12, len: 240 },
];

export const Part1Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P1.start + P1.total;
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
      <Sequence from={P1.start} layout="none" name="music-p1">
        <Audio src={A("music-p1.wav")} volume={(f) => 0.44 - 0.25 * (duck[f + P1.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx1-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
