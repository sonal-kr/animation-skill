/**
 * Ask AI · Part 5 sound: the 2017 paper, the T, her question, dials, random start, gibberish, training begins. Music cue (ducked under the voice)
 * + subtle SFX. Every frame here is GLOBAL (Part 5 starts at 10471).
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { P5, W5 } from "../cues";

const A = (f: string) => staticFile(`ask-ai/audio/${f}`);
const WS = (f: string) => staticFile(`warm-stars/audio/${f}`);
const OO = (f: string) => staticFile(`only-one/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const CUES: Cue[] = [
  // whip down into the reading room
  { at: P5.S16.offset - 6, src: WS("sfx-whoosh.wav"), vol: 0.24 },
  { at: W5.design - 8, src: OO("sfx-lights.wav"), vol: 0.1 },
  // the paper flutters down and lands, 2017 stamp
  { at: W5.y2017 - 26, src: WS("sfx-paper.wav"), vol: 0.18 },
  { at: W5.y2017 - 4, src: WS("sfx-stamp.wav"), vol: 0.22 },
  { at: W5.paper - 4, src: S("impact-soft-2.wav"), vol: 0.16 },
  ...Array.from({ length: 8 }, (_, i) => ({ at: W5.researchers - 6 + i * 3, src: S(i % 2 ? "pop-2.wav" : "pop-1.wav"), vol: 0.06 })),
  { at: W5.by - 2, src: WS("sfx-pencil.wav"), vol: 0.1 },
  ...[W5.attention, W5.attention + 8, W5.all, W5.all + 16, W5.need].map((f) => ({ at: f - 4, src: WS("sfx-key.wav"), vol: 0.12 })),
  { at: W5.need + 4, src: WS("sfx-marker.wav"), vol: 0.08 },
  // C h a t G P T, the T, TRANSFORMER
  { at: W5.its - 12, src: WS("sfx-slide.wav"), vol: 0.12 },
  ...Array.from({ length: 7 }, (_, i) => ({ at: W5.its - 4 + i * 3 + 8, src: S(i % 2 ? "impact-soft-2.wav" : "impact-soft-1.wav"), vol: 0.08 })),
  { at: W5.tea - 4, src: WS("sfx-ding.wav"), vol: 0.14 },
  { at: W5.transformer - 4, src: WS("sfx-tape-zip.wav"), vol: 0.16 },
  { at: W5.transformerEnd, src: WS("sfx-chime.wav"), vol: 0.1 },
  { at: P5.S17.offset, src: WS("sfx-whoosh.wav"), vol: 0.22 },
  // her room: the bank pin pops on the screen
  { at: W5.herBank - 4, src: S("pop-2.wav"), vol: 0.12 },
  { at: W5.nobody - 26, src: WS("sfx-swell.wav"), vol: 0.12 },
  { at: P5.S18.offset, src: WS("sfx-whoosh.wav"), vol: 0.24 },
  // NOBODY.
  { at: W5.nobody - 2, src: S("impact-soft-1.wav"), vol: 0.26 },
  { at: W5.most - 4, src: S("pop-1.wav"), vol: 0.12 },
  // learned things fly in, number cells, parameters
  ...Array.from({ length: 7 }, (_, i) => ({ at: W5.knows - 12 + i * 4, src: WS("sfx-whoosh.wav"), vol: 0.04 })),
  { at: W5.huge - 10, src: OO("sfx-splitflap.wav"), vol: 0.1, len: 90 },
  { at: W5.parameters - 6, src: S("impact-soft-2.wav"), vol: 0.2 },
  // cells become dials
  { at: W5.dials - 10, src: WS("sfx-servo.wav"), vol: 0.12 },
  ...Array.from({ length: 10 }, (_, i) => ({ at: W5.dials - 8 + i * 3, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.06 })),
  // pull back: hundreds of billions
  { at: W5.big - 6, src: WS("sfx-swell.wav"), vol: 0.14 },
  { at: W5.hundreds - 8, src: OO("sfx-roll.wav"), vol: 0.14 },
  { at: W5.billionsEnd, src: WS("sfx-ding.wav"), vol: 0.12 },
  // every dial spins to random
  { at: W5.every - 10, src: OO("sfx-clockspin.wav"), vol: 0.14 },
  { at: W5.random + 2, src: OO("sfx-clack.wav"), vol: 0.14 },
  // gibberish
  { at: W5.ask - 8, src: WS("sfx-slide.wav"), vol: 0.12 },
  ...Array.from({ length: 12 }, (_, i) => ({ at: W5.spits - 6 + i * 4, src: S(i % 2 ? "pop-2.wav" : "pop-1.wav"), vol: 0.06 })),
  { at: W5.gibberish - 4, src: WS("sfx-buzzer.wav"), vol: 0.08 },
  { at: W5.gibberish - 2, src: WS("sfx-stamp.wav"), vol: 0.18 },
  // TRAINING
  { at: W5.then - 10, src: WS("sfx-whoosh.wav"), vol: 0.14 },
  { at: W5.training - 6, src: WS("sfx-stamp.wav"), vol: 0.24 },
  // the hidden word
  ...Array.from({ length: 5 }, (_, i) => ({ at: W5.sentence - 14 + i * 4 + 6, src: S("impact-soft-1.wav"), vol: 0.1 })),
  { at: W5.last - 8, src: S("pop-1.wav"), vol: 0.12 },
  { at: W5.hidden - 8, src: WS("sfx-shutter.wav"), vol: 0.2 },
  { at: W5.hidden + 2, src: S("impact-soft-2.wav"), vol: 0.18 },
];

export const Part5Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P5.start + P5.total;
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
      <Sequence from={P5.start} layout="none" name="music-p5">
        <Audio src={A("music-p5.wav")} volume={(f) => 0.44 - 0.25 * (duck[f + P5.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx5-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
