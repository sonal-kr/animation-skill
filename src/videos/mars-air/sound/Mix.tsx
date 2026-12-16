/** One part's sound: score (ducked under the voice, with section trims) + effect cues. All frames GLOBAL. */
import React, { useMemo } from "react";
import { Audio, Sequence, interpolate, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";

export const A = (f: string) => staticFile(`mars-air/audio/${f}`);
export const WS = (f: string) => staticFile(`warm-stars/audio/${f}`);
export const S = (f: string) => staticFile(`sfx/${f}`);
export type Cue = { at: number; src: string; vol: number; len?: number };

export const Mix: React.FC<{ timeline: Timeline | null; part: { start: number; total: number }; music: string; cues: Cue[]; trim: [number, number][] }> = ({ timeline, part, music, cues, trim }) => {
  const end = part.start + part.total;
  const duck = useMemo(() => {
    const n = end + 240, on = new Float32Array(n), env = new Float32Array(n);
    for (const w of timeline?.words ?? []) for (let f = Math.max(0, w.startFrame - 6); f < Math.min(n, w.endFrame + 6); f++) on[f] = 1;
    for (let f = 0, v = 0; f < n; f++) { v += (on[f] - v) * (on[f] > v ? 0.35 : 0.04); env[f] = v; }
    return env;
  }, [timeline, end]);
  const tr = (f: number) => interpolate(f, trim.map((t) => t[0]), trim.map((t) => t[1]), { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Sequence from={part.start} layout="none" name={music}>
        <Audio src={A(music)} volume={(f) => Math.min(2.2, (0.98 - 0.42 * (duck[f + part.start] ?? 0)) * tr(f + part.start))} />
      </Sequence>
      {cues.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 220} layout="none" name={`sfx-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
