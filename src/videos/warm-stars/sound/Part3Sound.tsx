/**
 * Part 3 sound: "Warm Signal" music bed (ducked under the voice) + subtle SFX on story beats.
 * Rendered inside a Sequence shifted by −P3.start, so every frame here is GLOBAL.
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { W3, P3 } from "../cues";

const A = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const CUES: Cue[] = [
  // S07 home lab: faint radio static, headphones off, grab, click, dive
  { at: P3.start, src: A("sfx-static.wav"), vol: 0.06, len: 230 },
  { at: W3.so + 16, src: A("sfx-rustle.wav"), vol: 0.14 },
  { at: W3.cant + 4, src: S("click-firm-1.wav"), vol: 0.18 },
  { at: W3.their - 4, src: A("sfx-whoosh.wav"), vol: 0.14 },
  { at: W3.heat + 2, src: A("sfx-shutter.wav"), vol: 0.32 },
  { at: P3.S08.offset - 8, src: A("sfx-whoosh.wav"), vol: 0.32 },
  // S08 thermal tour
  { at: W3.heres - 2, src: S("impact-soft-1.wav"), vol: 0.26 },
  { at: W3.machine - 4, src: A("sfx-servo.wav"), vol: 0.1 },
  { at: W3.machine - 4, src: S("tick-1.wav"), vol: 0.22 },
  { at: W3.city - 4, src: S("tick-2.wav"), vol: 0.22 },
  { at: W3.living - 4, src: S("tick-1.wav"), vol: 0.22 },
  { at: W3.leaking - 4, src: A("sfx-swell.wav"), vol: 0.12 },
  { at: W3.energy2 + 4, src: A("sfx-scan.wav"), vol: 0.12 },
  { at: W3.disappears + 4, src: A("sfx-ping.wav"), vol: 0.1 },
  { at: W3.phone - 4, src: S("pop-1.wav"), vol: 0.22 },
  { at: W3.laptop - 4, src: S("pop-2.wav"), vol: 0.22 },
  { at: W3.you - 12, src: A("sfx-whoosh.wav"), vol: 0.22 },
  { at: W3.warm3 - 4, src: S("pop-1.wav"), vol: 0.18 },
  // S09 pull-out, lens, spectrum
  { at: W3.civilization - 6, src: A("sfx-whoosh.wav"), vol: 0.28 },
  { at: W3.bigger - 4, src: S("impact-soft-2.wav"), vol: 0.18 },
  { at: W3.more - 8, src: A("sfx-swell.wav"), vol: 0.16 },
  { at: W3.notIn, src: A("sfx-glass.wav"), vol: 0.22 },
  { at: W3.see - 4, src: A("sfx-glass.wav"), vol: 0.16 },
  { at: W3.infrared - 8, src: A("sfx-glass.wav"), vol: 0.22 },
  { at: W3.infrared + 4, src: S("tick-2.wav"), vol: 0.2 },
  { at: W3.heatLight, src: A("sfx-chime.wav"), vol: 0.12 },
];

export const Part3Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P3.start + P3.total;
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
      <Sequence from={P3.start} layout="none" name="music-p3">
        <Audio src={A("music-p3.wav")} volume={(f) => 0.42 - 0.24 * (duck[f + P3.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx3-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
