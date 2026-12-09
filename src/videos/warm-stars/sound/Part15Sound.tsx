/**
 * Part 15 sound: "Looking Back" music bed (ducked under the voice) + subtle SFX on story beats.
 * Rendered inside a Sequence shifted by −P15.start, so every frame here is GLOBAL.
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { W15, P15 } from "../cues";

const A = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const CUES: Cue[] = [
  // S53 tail · not all of them · probably · the telescope flips
  { at: W15.but - 8, src: A("sfx-slide.wav"), vol: 0.05 },
  { at: W15.but + 2, src: A("sfx-paper.wav"), vol: 0.05 },
  ...[W15.few, W15.still, W15.clear].map((g, k) => ({ at: g - 4, src: S(k % 2 ? "pop-2.wav" : "pop-1.wav"), vol: 0.05 })),
  { at: W15.probably + 8, src: A("sfx-scan.wav"), vol: 0.04 },
  { at: W15.probably2 - 4, src: A("sfx-deflate.wav"), vol: 0.035 },
  { at: W15.so - 6, src: S("pop-1.wav"), vol: 0.05 },
  { at: W15.flip - 4, src: A("sfx-whoosh.wav"), vol: 0.1 },
  { at: W15.aroundEnd, src: S("click-firm-1.wav"), vol: 0.05 },
  { at: W15.back + 6, src: A("sfx-riser.wav"), vol: 0.04 },
  { at: P15.S54.offset - 6, src: A("sfx-whoosh.wav"), vol: 0.12 },
  // S54 · her lab · the observatory turns
  { at: W15.done - 4, src: A("sfx-chime.wav"), vol: 0.05 },
  { at: W15.point, src: A("sfx-key.wav"), vol: 0.06 },
  { at: W15.point + 4, src: A("sfx-servo.wav"), vol: 0.06 },
  { at: W15.best, src: A("sfx-servo.wav"), vol: 0.04 },
  { at: P15.S55.offset - 6, src: A("sfx-whoosh.wav"), vol: 0.12 },
  // S55 · the slew · lock · ours
  { at: P15.S55.offset + 2, src: A("sfx-wind.wav"), vol: 0.05 },
  { at: W15.yellow - 4, src: S("click-firm-1.wav"), vol: 0.06 },
  { at: W15.yellow - 2, src: A("sfx-ping.wav"), vol: 0.04 },
  { at: W15.ours - 4, src: S("impact-soft-1.wav"), vol: 0.05 },
  { at: P15.S56.offset - 4, src: A("sfx-whoosh.wav"), vol: 0.08 },
  // S56 · let's see · normal star
  { at: W15.youd, src: A("sfx-scan.wav"), vol: 0.04 },
  { at: W15.normal - 4, src: S("pop-2.wav"), vol: 0.04 },
  { at: P15.S57.offset - 6, src: A("sfx-whoosh.wav"), vol: 0.1 },
  // S57 · one tile · the pull back · rounding error
  { at: W15.trillion - 6, src: A("sfx-stamp.wav"), vol: 0.04 },
  { at: W15.less - 4, src: A("sfx-swell.wav"), vol: 0.05 },
  { at: W15.hundredth - 4, src: S("pop-1.wav"), vol: 0.04 },
  { at: W15.next - 8, src: A("sfx-whoosh.wav"), vol: 0.08 },
  { at: W15.sun - 6, src: A("sfx-hum.wav"), vol: 0.05 },
  { at: W15.sun + 14, src: A("sfx-tink.wav"), vol: 0.05 },
  { at: W15.rounding + 2, src: A("sfx-rail.wav"), vol: 0.035 },
  { at: W15.error - 4, src: A("sfx-stamp.wav"), vol: 0.07 },
  { at: P15.S58.offset - 4, src: A("sfx-whoosh.wav"), vol: 0.08 },
  // S58 · her test · empty
  { at: W15.swarm2 - 4, src: A("sfx-buzzer.wav"), vol: 0.025 },
  { at: W15.glow - 4, src: A("sfx-buzzer.wav"), vol: 0.025 },
  { at: W15.by - 8, src: A("sfx-slide.wav"), vol: 0.05 },
  { at: W15.test - 2, src: A("sfx-beep.wav"), vol: 0.04 },
  { at: W15.earth2 - 6, src: S("pop-2.wav"), vol: 0.04 },
  { at: W15.empty - 4, src: A("sfx-stamp.wav"), vol: 0.09 },
  { at: W15.empty - 2, src: S("impact-soft-2.wav"), vol: 0.06 },
];

export const Part15Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P15.start + P15.total;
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
      <Sequence from={P15.start} layout="none" name="music-p15">
        <Audio src={A("music-p15.wav")} volume={(f) => 0.42 - 0.24 * (duck[f + P15.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx15-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
