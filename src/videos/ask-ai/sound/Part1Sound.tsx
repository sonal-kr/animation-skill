/**
 * Ask AI · Part 1 sound: cold-open music cue (ducked under the voice) + subtle SFX on story beats.
 * Every frame here is GLOBAL (Part 1 starts at 0; later parts shift by −Pn.start the same way).
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { P1, W1 } from "../cues";

const A = (f: string) => staticFile(`ask-ai/audio/${f}`);
const WS = (f: string) => staticFile(`warm-stars/audio/${f}`); // shared synth SFX from video 2
const OO = (f: string) => staticFile(`only-one/audio/${f}`); // and video 3
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const QUESTION = "Why is the sky blue?";
const typeAt = (i: number) => Math.round(W1.why - 4 + i * 4.3);
const PICKS = [W1.guesses, W1.one + 26, W1.piece - 4, W1.time - 4];
const partAt = (i: number) => W1.microscope - 6 - (5 - i) * 7;

const CUES: Cue[] = [
  // S01 keyboard
  { at: 4, src: WS("sfx-swell.wav"), vol: 0.1 },
  ...QUESTION.split("").map((_, i) => ({ at: typeAt(i), src: WS("sfx-key.wav"), vol: 0.16 + (i % 3) * 0.03 })),
  { at: W1.enter - 2, src: A("sfx-enter.wav"), vol: 0.5 },
  { at: W1.enter, src: WS("sfx-whoosh.wav"), vol: 0.16 },
  { at: W1.less - 6, src: S("tick-1.wav"), vol: 0.18 },
  ...Array.from({ length: 10 }, (_, i) => ({ at: W1.words + i * 7, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.1 })),
  { at: W1.inThat - 10, src: WS("sfx-whoosh.wav"), vol: 0.34 },
  // S02 data hall
  { at: P1.S02.offset + 4, src: A("sfx-matrix.wav"), vol: 0.14, len: 180 },
  { at: P1.S02.offset + 180, src: A("sfx-matrix.wav"), vol: 0.16, len: 180 },
  { at: W1.machine - 4, src: OO("sfx-lights.wav"), vol: 0.12 },
  { at: W1.hundreds - 4, src: OO("sfx-roll.wav"), vol: 0.22 },
  { at: W1.calculations + 30, src: S("pop-1.wav"), vol: 0.26 },
  { at: W1.word + 6, src: S("impact-soft-1.wav"), vol: 0.36 },
  { at: W1.word + 8, src: WS("sfx-ding.wav"), vol: 0.12 },
  { at: P1.S03.offset - 14, src: WS("sfx-whoosh.wav"), vol: 0.34 },
  // S03 bridge
  { at: P1.S03.offset, src: WS("sfx-wind.wav"), vol: 0.07, len: 700 },
  { at: W1.doesnt - 8, src: WS("sfx-slide.wav"), vol: 0.16 },
  { at: W1.sentences - 2, src: WS("sfx-stamp.wav"), vol: 0.34 },
  { at: W1.sentencesEnd + 4, src: WS("sfx-shatter.wav"), vol: 0.22 },
  ...PICKS.flatMap((f) => [
    { at: f - 24, src: S("pop-2.wav"), vol: 0.1 },
    { at: f - 20, src: S("pop-2.wav"), vol: 0.08 },
    { at: f - 16, src: S("pop-2.wav"), vol: 0.07 },
    { at: f + 10, src: A("sfx-plank.wav"), vol: 0.42 },
  ]),
  { at: P1.S04.offset - 10, src: WS("sfx-whoosh.wav"), vol: 0.26 },
  // S04 her + laptop
  { at: W1.herWait - 4, src: WS("sfx-flutter.wav"), vol: 0.1 },
  { at: W1.guessing - 10, src: WS("sfx-whoosh.wav"), vol: 0.2 },
  ...Array.from({ length: 12 }, (_, i) => ({ at: W1.guessing + i * 3, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.07 })),
  { at: W1.incredibly + 2, src: WS("sfx-chime.wav"), vol: 0.16 },
  ...[0, 1, 2, 3, 4].map((i) => ({ at: W1.well - 6 + i * 4, src: WS("sfx-tink.wav"), vol: 0.1 })),
  { at: P1.S05.offset - 8, src: WS("sfx-whoosh.wav"), vol: 0.34 },
  // S05 microscope
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ at: partAt(i), src: A("sfx-part.wav"), vol: 0.3 + (i === 5 ? 0.1 : 0) })),
  { at: W1.look - 6, src: WS("sfx-scan.wav"), vol: 0.2 },
  { at: W1.they - 4, src: WS("sfx-servo.wav"), vol: 0.16 },
  { at: W1.hiding - 6, src: A("sfx-glint.wav"), vol: 0.22 },
  { at: W1.guessesN + 4, src: A("sfx-glint.wav"), vol: 0.16 },
  { at: W1.something2 - 4, src: S("pop-1.wav"), vol: 0.26 },
  { at: P1.S06.offset - 10, src: WS("sfx-whoosh.wav"), vol: 0.32 },
  // S06 title + route
  ...Array.from({ length: 9 }, (_, k) => ({ at: W1.toSee - 6 + k * 4, src: S(k % 2 ? "impact-soft-2.wav" : "impact-soft-1.wav"), vol: 0.1 })),
  { at: W1.follow - 4, src: WS("sfx-paper.wav"), vol: 0.2 },
  { at: W1.questionN + 14, src: A("sfx-plank.wav"), vol: 0.34 },
  ...Array.from({ length: 7 }, (_, i) => ({ at: W1.every - 4 + i * 5, src: S(i % 2 ? "pop-2.wav" : "pop-1.wav"), vol: 0.12 })),
  { at: W1.press2 + 2, src: A("sfx-enter.wav"), vol: 0.46 },
  { at: W1.press2 + 4, src: A("sfx-tube.wav"), vol: 0.34 },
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
