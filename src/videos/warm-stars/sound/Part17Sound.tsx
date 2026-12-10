/**
 * Part 17 sound: "Wow" music bed (ducked under the voice; it drops out with the eye's dark darts) + subtle SFX.
 * Rendered inside a Sequence shifted by −P17.start, so every frame here is GLOBAL.
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { W17, P17 } from "../cues";

const A = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

/** S66's printer rows (local frames → global) */
const PRINT = [6, 22, 38, 54, 70, 86, 104, 122].map((t) => P17.S66.offset + t);

const CUES: Cue[] = [
  // S64 tail · the dish swings round and listens
  { at: W17.only - 6, src: A("sfx-servo.wav"), vol: 0.05 },
  { at: W17.find - 4, src: A("sfx-ping.wav"), vol: 0.03 },
  { at: P17.S65.offset - 10, src: A("sfx-whoosh.wav"), vol: 0.1 },
  // S65 · 1977 · the signal's path · the readout
  { at: W17.y1977 - 6, src: S("impact-soft-1.wav"), vol: 0.06 },
  { at: W17.ohio - 4, src: S("pop-1.wav"), vol: 0.04 },
  { at: W17.picked - 2, src: A("sfx-scan.wav"), vol: 0.035 },
  { at: W17.it - 14, src: S("pop-2.wav"), vol: 0.04 },
  { at: W17.seconds - 6, src: A("sfx-stamp.wav"), vol: 0.05 },
  { at: P17.S66.offset - 8, src: A("sfx-whoosh.wav"), vol: 0.07 },
  // S66 · the printer · the gauge · the ring · the word
  ...PRINT.map((at) => ({ at: at - 2, src: A("sfx-printer.wav"), vol: 0.07 })),
  { at: P17.S66.offset + 56, src: A("sfx-ding.wav"), vol: 0.03 },
  { at: W17.circled - 6, src: A("sfx-marker.wav"), vol: 0.06 },
  { at: W17.wrote + 4, src: A("sfx-marker.wav"), vol: 0.05 },
  { at: W17.word + 2, src: A("sfx-marker.wav"), vol: 0.045 },
  { at: P17.S67.offset - 6, src: A("sfx-paper.wav"), vol: 0.05 },
  // S67 · the fold opens · the radio · the note · the warning · she looks up
  { at: W17.whatWordEnd - 6, src: A("sfx-paper.wav"), vol: 0.07 },
  { at: W17.whatWordEnd - 2, src: A("sfx-chime.wav"), vol: 0.035 },
  { at: W17.and + 6, src: A("sfx-paper.wav"), vol: 0.04 },
  { at: W17.nobody - 4, src: A("sfx-static.wav"), vol: 0.035, len: 110 },
  { at: W17.next - 6, src: A("sfx-stamp.wav"), vol: 0.05 },
  { at: W17.fair - 6, src: S("pop-2.wav"), vol: 0.045 },
  { at: W17.sky - 10, src: A("sfx-swell.wav"), vol: 0.03 },
  { at: P17.S68.offset - 10, src: A("sfx-whoosh.wav"), vol: 0.08 },
  // S68 · the darts (a soft shutter on each dark one) · the dial ticks · the "?"
  ...[W17.own - 4, W17.blind - 4, W17.about + 2, W17.every - 2].map((at) => ({ at, src: A("sfx-shutter.wav"), vol: 0.035 })),
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => ({ at: W17.forty - 6 + k * 7, src: S(k % 2 ? "tick-1.wav" : "tick-2.wav"), vol: 0.025 })),
  { at: W17.notice - 6, src: S("pop-1.wav"), vol: 0.05 },
  { at: P17.S69.offset - 6, src: A("sfx-whoosh.wav"), vol: 0.07 },
  // S69 · NEXT
  { at: W17.right - 6, src: S("pop-2.wav"), vol: 0.045 },
];

export const Part17Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P17.start + P17.total;
  const duck = useMemo(() => {
    const n = end + 120;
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
      <Sequence from={P17.start} layout="none" name="music-p17">
        <Audio src={A("music-p17.wav")} volume={(f) => 0.42 - 0.24 * (duck[f + P17.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx17-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
