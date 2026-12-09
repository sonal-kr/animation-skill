/**
 * Part 10 sound: "Archive" music bed (ducked under the voice) + subtle SFX on story beats.
 * Rendered inside a Sequence shifted by −P10.start, so every frame here is GLOBAL.
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { W10, P10 } from "../cues";

const A = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const ODD = [0, 1, 2, 3, 4].map((i) => W10.handful - 6 + i * 4);
const STAMPS = [0, 1, 2, 3, 4].map((i) => W10.none - 6 + i * 7);

const CUES: Cue[] = [
  // S30 tail
  { at: W10.years - 8, src: S("pop-1.wav"), vol: 0.07 },
  { at: P10.S31.offset - 6, src: A("sfx-whoosh.wav"), vol: 0.16 },
  // S31 · the drawer
  { at: W10.went - 14, src: A("sfx-slide.wav"), vol: 0.06 },
  { at: W10.went - 10, src: A("sfx-riffle.wav"), vol: 0.12, len: 160 },
  { at: W10.through + 60, src: A("sfx-riffle.wav"), vol: 0.09, len: 160 },
  { at: W10.million - 4, src: S("click-firm-1.wav"), vol: 0.12 },
  { at: W10.million - 6, src: S("impact-soft-1.wav"), vol: 0.12 },
  { at: W10.looking - 10, src: A("sfx-whoosh.wav"), vol: 0.07 },
  { at: W10.dyson - 8, src: S("pop-2.wav"), vol: 0.07 },
  ...ODD.map((at, k) => ({ at, src: S(k % 2 ? "pop-2.wav" : "pop-1.wav"), vol: 0.08 })),
  ...STAMPS.map((at) => ({ at, src: A("sfx-stamp.wav"), vol: 0.07 })),
  { at: W10.convincing - 8, src: S("impact-soft-2.wav"), vol: 0.1 },
  { at: P10.S32.offset - 4, src: A("sfx-whoosh.wav"), vol: 0.2 },
  // S32 · WISE, galaxies
  { at: W10.came - 8, src: A("sfx-servo.wav"), vol: 0.05 },
  { at: W10.wise - 6, src: S("pop-1.wav"), vol: 0.08 },
  { at: W10.sharper - 6, src: A("sfx-scan.wav"), vol: 0.08 },
  { at: W10.one2 - 10, src: A("sfx-swell.wav"), vol: 0.07 },
  { at: W10.check - 6, src: A("sfx-scan.wav"), vol: 0.07 },
  { at: W10.hundredK - 8, src: S("impact-soft-1.wav"), vol: 0.12 },
  { at: W10.type - 12, src: S("impact-soft-2.wav"), vol: 0.16 },
  { at: W10.three - 4, src: A("sfx-swell.wav"), vol: 0.06 },
  { at: W10.nothing - 6, src: A("sfx-buzzer.wav"), vol: 0.05 },
  { at: W10.no - 6, src: A("sfx-stamp.wav"), vol: 0.12 },
  { at: W10.none2 - 6, src: A("sfx-slide.wav"), vol: 0.06 },
  { at: W10.big - 4, src: A("sfx-tink.wav"), vol: 0.07 },
  { at: P10.S33.offset - 6, src: A("sfx-whoosh.wav"), vol: 0.14 },
  // S33 · Tabby's star
  { at: W10.then2 - 16, src: A("sfx-servo.wav"), vol: 0.05 },
  { at: W10.y2015 - 10, src: S("impact-soft-2.wav"), vol: 0.18 },
  { at: W10.exciting - 6, src: A("sfx-beep.wav"), vol: 0.04 },
  { at: W10.tabbys - 8, src: S("pop-1.wav"), vol: 0.09 },
  { at: W10.explain - 12, src: S("pop-2.wav"), vol: 0.06 },
  { at: W10.explain - 4, src: S("pop-1.wav"), vol: 0.06 },
  { at: W10.pct - 6, src: A("sfx-stamp.wav"), vol: 0.1 },
  { at: W10.something2 - 12, src: A("sfx-wind.wav"), vol: 0.07 },
  { at: W10.huge - 6, src: A("sfx-roar.wav"), vol: 0.04 },
  { at: P10.S34.offset - 2, src: A("sfx-whoosh.wav"), vol: 0.2 },
  // S34 · her lab
  { at: W10.okay - 8, src: S("pop-2.wav"), vol: 0.1 },
  { at: W10.it2 - 24, src: A("sfx-slide.wav"), vol: 0.07 },
  { at: W10.one3 - 4, src: S("impact-soft-1.wav"), vol: 0.14 },
  { at: W10.one3 - 2, src: A("sfx-ding.wav"), vol: 0.08 },
];

export const Part10Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P10.start + P10.total;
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
      <Sequence from={P10.start} layout="none" name="music-p10">
        <Audio src={A("music-p10.wav")} volume={(f) => 0.42 - 0.24 * (duck[f + P10.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx10-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
