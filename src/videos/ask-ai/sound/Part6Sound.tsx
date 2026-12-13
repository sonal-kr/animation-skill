/**
 * Ask AI · Part 6 sound: the training loop, 15 trillion tokens, 80,000 years, the dials carve themselves, chips and light. Music cue (ducked under the voice)
 * + subtle SFX. Every frame here is GLOBAL (Part 6 starts at 12880).
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { P6, W6 } from "../cues";

const A = (f: string) => staticFile(`ask-ai/audio/${f}`);
const WS = (f: string) => staticFile(`warm-stars/audio/${f}`);
const OO = (f: string) => staticFile(`only-one/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const CUES: Cue[] = [
  // read-along, guess
  ...[W6.the, W6.cat, W6.sat, W6.on, W6.the2].map((f) => ({ at: f, src: S("tick-1.wav"), vol: 0.06 })),
  { at: W6.let - 6, src: WS("sfx-slide.wav"), vol: 0.12 },
  { at: W6.guess - 2, src: WS("sfx-whoosh.wav"), vol: 0.1 },
  { at: W6.guess + 14, src: S("impact-soft-2.wav"), vol: 0.18 },
  // check: buzz, cross, mat slides in
  { at: W6.check - 6, src: WS("sfx-slide.wav"), vol: 0.12 },
  { at: W6.real - 2, src: WS("sfx-buzzer.wav"), vol: 0.07 },
  { at: W6.answerEnd + 4, src: WS("sfx-whoosh.wav"), vol: 0.08 },
  { at: W6.answerEnd + 18, src: WS("sfx-ding.wav"), vol: 0.12 },
  // nudge: sweep + tiny tick
  { at: W6.nudge - 6, src: OO("sfx-shimmer.wav"), vol: 0.12 },
  { at: W6.nudge - 8, src: S("pop-1.wav"), vol: 0.1 },
  { at: W6.tiny - 2, src: S("click-firm-1.wav"), vol: 0.12 },
  { at: W6.right - 4, src: WS("sfx-tink.wav"), vol: 0.1 },
  // repeat trillions
  { at: W6.repeat - 4, src: OO("sfx-splitflap.wav"), vol: 0.1, len: 160 },
  ...Array.from({ length: 8 }, (_, i) => ({ at: W6.repeat - 2 + i * 6, src: WS("sfx-whoosh.wav"), vol: 0.05 })),
  { at: W6.timesEnd - 4, src: WS("sfx-ding.wav"), vol: 0.12 },
  { at: P6.S20.offset - 2, src: WS("sfx-whoosh.wav"), vol: 0.24 },
  // token waterfall, counter
  { at: P6.S20.offset + 10, src: OO("sfx-rain.wav"), vol: 0.06, len: 320 },
  { at: W6.n15 - 8, src: OO("sfx-roll.wav"), vol: 0.14 },
  { at: W6.tokens + 4, src: S("impact-soft-1.wav"), vol: 0.2 },
  // book, timeline
  { at: W6.for - 14, src: WS("sfx-whoosh.wav"), vol: 0.14 },
  { at: W6.person - 6, src: WS("sfx-paper.wav"), vol: 0.12 },
  ...Array.from({ length: 7 }, (_, i) => ({ at: W6.would + i * 14 - 6, src: S(i % 2 ? "pop-2.wav" : "pop-1.wav"), vol: 0.1 })),
  { at: W6.n80000 - 6, src: WS("sfx-stamp.wav"), vol: 0.2 },
  { at: P6.S21.offset, src: WS("sfx-whoosh.wav"), vol: 0.22 },
  // dials organize, zones, carve
  { at: W6.predict - 6, src: S("pop-1.wav"), vol: 0.1 },
  { at: W6.slowly - 10, src: WS("sfx-servo.wav"), vol: 0.12 },
  { at: W6.slowly, src: OO("sfx-clockspin.wav"), vol: 0.08 },
  ...[W6.grammar, W6.facts, W6.map].map((f) => ({ at: f - 4, src: S("impact-soft-2.wav"), vol: 0.16 })),
  ...[W6.grammar, W6.facts, W6.map].map((f) => ({ at: f - 2, src: WS("sfx-chime.wav"), vol: 0.06 })),
  { at: W6.placed - 6, src: WS("sfx-stamp.wav"), vol: 0.22 },
  { at: W6.prediction - 6, src: WS("sfx-scan.wav"), vol: 0.14 },
  { at: W6.carved - 4, src: OO("sfx-sizzle.wav"), vol: 0.08 },
  { at: P6.S22.offset, src: WS("sfx-whoosh.wav"), vol: 0.24 },
  // data hall, months, chips
  { at: P6.S22.offset + 6, src: OO("sfx-fan.wav"), vol: 0.06, len: 300 },
  { at: W6.months - 8, src: WS("sfx-flap.wav"), vol: 0.1 },
  ...Array.from({ length: 8 }, (_, i) => ({ at: W6.months + i * 8, src: S("tick-2.wav"), vol: 0.05 })),
  { at: W6.tens - 6, src: S("pop-2.wav"), vol: 0.12 },
  { at: W6.each - 12, src: WS("sfx-swell.wav"), vol: 0.14 },
  { at: W6.billions - 10, src: WS("sfx-whoosh.wav"), vol: 0.12 },
  { at: W6.billions - 4, src: OO("sfx-strobe.wav"), vol: 0.06 },
  { at: W6.printed - 6, src: OO("sfx-zap.wav"), vol: 0.08 },
  { at: W6.light - 2, src: OO("sfx-holo.wav"), vol: 0.1 },
  { at: W6.machine - 22, src: OO("sfx-hum.wav"), vol: 0.1, len: 160 },
  { at: W6.remember - 4, src: WS("sfx-chime.wav"), vol: 0.1 },
];

export const Part6Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P6.start + P6.total;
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
      <Sequence from={P6.start} layout="none" name="music-p6">
        <Audio src={A("music-p6.wav")} volume={(f) => 0.44 - 0.25 * (duck[f + P6.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx6-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
