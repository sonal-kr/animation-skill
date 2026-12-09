/**
 * Part 9 sound: "Fever" music bed (ducked under the voice) + subtle SFX on story beats.
 * Rendered inside a Sequence shifted by −P9.start, so every frame here is GLOBAL.
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { W9, P9 } from "../cues";

const A = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const HOPS = [0, 1, 2, 3, 4].map((k) => W9.hunting - 4 + k * 22);
const DECADE_TICKS = [0, 1, 2, 3, 4].map((k) => W9.decades - 12 + k * 4);

const CUES: Cue[] = [
  // S27 tail · the "you" curve
  { at: W9.fun - 4, src: S("pop-1.wav"), vol: 0.07 },
  { at: W9.you - 10, src: S("impact-soft-1.wav"), vol: 0.14 },
  { at: W9.you - 6, src: A("sfx-swell.wav"), vol: 0.06 },
  { at: W9.almost - 6, src: S("pop-2.wav"), vol: 0.08 },
  { at: W9.too, src: A("sfx-chime.wav"), vol: 0.07 },
  { at: P9.S28.offset - 4, src: A("sfx-whoosh.wav"), vol: 0.18 },
  // S28 · her lab
  { at: W9.alien - 4, src: S("pop-1.wav"), vol: 0.09 },
  { at: W9.glow2 - 6, src: A("sfx-swell.wav"), vol: 0.06 },
  { at: W9.you2, src: A("sfx-ping.wav"), vol: 0.06 },
  { at: W9.dog - 12, src: S("pop-2.wav"), vol: 0.11 },
  { at: W9.dog - 2, src: S("impact-soft-1.wav"), vol: 0.12 },
  { at: W9.and2 - 2, src: A("sfx-tink.wav"), vol: 0.06 },
  { at: W9.coffee - 8, src: A("sfx-swell.wav"), vol: 0.05 },
  { at: P9.S29.offset - 12, src: A("sfx-whoosh.wav"), vol: 0.22 },
  // S29 · a star with a fever
  { at: W9.through - 8, src: S("impact-soft-2.wav"), vol: 0.18 },
  { at: W9.through - 4, src: A("sfx-servo.wav"), vol: 0.05 },
  { at: W9.dyson - 6, src: A("sfx-chime.wav"), vol: 0.06 },
  { at: W9.dyson + 10, src: A("sfx-tink.wav"), vol: 0.04 },
  { at: W9.wouldnt - 2, src: A("sfx-scan.wav"), vol: 0.1 },
  { at: W9.machine - 14, src: A("sfx-whoosh.wav"), vol: 0.1 },
  { at: W9.fever - 14, src: S("pop-1.wav"), vol: 0.09 },
  { at: W9.fever - 8, src: A("sfx-beep.wav"), vol: 0.06 },
  { at: W9.aStar - 6, src: S("pop-2.wav"), vol: 0.08 },
  { at: W9.too2 - 6, src: A("sfx-slide.wav"), vol: 0.07 },
  { at: W9.warm2 - 6, src: A("sfx-swell.wav"), vol: 0.07 },
  { at: W9.warm2 - 4, src: A("sfx-riser.wav"), vol: 0.04 },
  { at: P9.S30.offset - 2, src: A("sfx-whoosh.wav"), vol: 0.16 },
  // S30 · the fingerprint, the hunt, IRAS
  { at: P9.S30.offset + 8, src: A("sfx-pencil.wav"), vol: 0.05 },
  { at: W9.fingerprint - 10, src: A("sfx-stamp.wav"), vol: 0.12 },
  { at: W9.and3 - 4, src: A("sfx-whoosh.wav"), vol: 0.1 },
  ...HOPS.map((at, k) => ({ at, src: S(k % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.07 })),
  ...DECADE_TICKS.map((at, k) => ({ at, src: S(k % 2 ? "pop-2.wav" : "pop-1.wav"), vol: 0.06 })),
  { at: W9.eighties - 10, src: A("sfx-ding.wav"), vol: 0.08 },
  { at: W9.space - 14, src: A("sfx-whoosh.wav"), vol: 0.12 },
  { at: W9.space - 2, src: S("impact-soft-2.wav"), vol: 0.24 },
  { at: W9.iras - 6, src: S("pop-1.wav"), vol: 0.09 },
  { at: W9.mapped - 14, src: A("sfx-servo.wav"), vol: 0.05 },
  { at: W9.mapped - 4, src: A("sfx-scan.wav"), vol: 0.08 },
  { at: W9.mapped, src: A("sfx-riser.wav"), vol: 0.04 },
  { at: W9.sky, src: A("sfx-chime.wav"), vol: 0.08 },
];

export const Part9Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P9.start + P9.total;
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
      <Sequence from={P9.start} layout="none" name="music-p9">
        <Audio src={A("music-p9.wav")} volume={(f) => 0.42 - 0.24 * (duck[f + P9.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx9-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
