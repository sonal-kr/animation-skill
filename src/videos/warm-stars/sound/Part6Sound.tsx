/**
 * Part 6 sound: "Scale" music bed (ducked under the voice) + subtle SFX on story beats.
 * Rendered inside a Sequence shifted by −P6.start, so every frame here is GLOBAL.
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { W6, P6 } from "../cues";

const A = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const DEC0 = W6.inBetween - 4;
const DEC_R = W6.scores + 10 - DEC0;
const GL0 = W6.mirrors - 4;
const GL_R = W6.work + 30 - GL0;

const CUES: Cue[] = [
  // S17 · the tape measure
  { at: W6.and + 7, src: S("impact-soft-1.wav"), vol: 0.22 },
  { at: W6.where + 2, src: A("sfx-tape-zip.wav"), vol: 0.18 },
  { at: W6.where + 16, src: S("click-firm-1.wav"), vol: 0.12 },
  { at: W6.carl, src: S("pop-1.wav"), vol: 0.12 },
  ...Array.from({ length: 9 }, (_, k) => ({ at: Math.round(DEC0 + (DEC_R * k) / 12), src: S(k % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.12 })),
  { at: W6.scores + 6, src: A("sfx-scan.wav"), vol: 0.05 },
  { at: W6.humanity + 9, src: S("pop-2.wav"), vol: 0.14 },
  { at: W6.sits - 4, src: A("sfx-whoosh.wav"), vol: 0.08 },
  { at: W6.n073, src: A("sfx-ding.wav"), vol: 0.1 },
  { at: W6.not + 6, src: A("sfx-tape-zip.wav"), vol: 0.26 },
  { at: W6.not + 8, src: A("sfx-slide.wav"), vol: 0.12 },
  { at: P6.S18.offset, src: A("sfx-whoosh.wav"), vol: 0.24 },
  // S18 · one bulb, 500 bulbs, a star
  { at: W6.power - 2, src: S("impact-soft-1.wav"), vol: 0.16 },
  { at: W6.car - 4, src: A("sfx-whoosh.wav"), vol: 0.08 },
  { at: W6.phone - 4, src: S("pop-1.wav"), vol: 0.1 },
  { at: W6.phone + 2, src: S("pop-2.wav"), vol: 0.1 },
  { at: W6.phone + 7, src: S("pop-1.wav"), vol: 0.1 },
  { at: W6.together, src: A("sfx-switch.wav"), vol: 0.16 },
  { at: W6.together + 6, src: A("sfx-hum.wav"), vol: 0.07, len: 280 },
  { at: W6.tw20 - 2, src: S("impact-soft-2.wav"), vol: 0.24 },
  { at: W6.type1 - 6, src: A("sfx-whoosh.wav"), vol: 0.3 },
  { at: W6.type1 + 34, src: S("impact-soft-1.wav"), vol: 0.18 },
  ...Array.from({ length: 10 }, (_, k) => ({ at: W6.x500 - 4 + k * 4, src: S(k % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.1 })),
  { at: W6.x500, src: A("sfx-chime.wav"), vol: 0.12 },
  { at: W6.so - 4, src: A("sfx-switch.wav"), vol: 0.08 },
  { at: W6.far - 22, src: A("sfx-whoosh.wav"), vol: 0.22 },
  { at: W6.how - 10, src: A("sfx-boom.wav"), vol: 0.16 },
  { at: W6.build - 6, src: A("sfx-swell.wav"), vol: 0.08 },
  { at: W6.type2, src: S("impact-soft-2.wav"), vol: 0.2 },
  { at: W6.twoEnd - 6, src: S("pop-2.wav"), vol: 0.12 },
  { at: W6.lets + 6, src: A("sfx-swell.wav"), vol: 0.1 },
  { at: P6.S19.offset, src: A("sfx-glass.wav"), vol: 0.12 },
  // S19 · her lab, the alien sky
  { at: W6.me - 12, src: S("pop-1.wav"), vol: 0.08 },
  ...Array.from({ length: 7 }, (_, k) => ({ at: Math.round(GL0 + (GL_R * k) / 9), src: A("sfx-ping.wav"), vol: 0.05 })),
  { at: W6.work - 4, src: S("pop-2.wav"), vol: 0.12 },
  { at: W6.billions - 8, src: A("sfx-scan.wav"), vol: 0.08 },
  { at: W6.billions + 6, src: S("impact-soft-1.wav"), vol: 0.2 },
];

export const Part6Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P6.start + P6.total;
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
      <Sequence from={P6.start} layout="none" name="music-p6">
        <Audio src={A("music-p6.wav")} volume={(f) => 0.42 - 0.24 * (duck[f + P6.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx6-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
