/** Mars Air · Part 1 sound: score ducked under the voice + effects on story beats. All frames GLOBAL. */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { P1, W1 as W } from "../cues";

const A = (f: string) => staticFile(`mars-air/audio/${f}`);
const WS = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);
type Cue = { at: number; src: string; vol: number; len?: number };

const CUES: Cue[] = [
  // ridge: three faces ignite
  { at: 0, src: WS("sfx-wind.wav"), vol: 0.12, len: 360 },
  { at: W.three - 14, src: A("sfx-visor-a.wav"), vol: 0.34 },
  { at: W.three + 4, src: A("sfx-visor-b.wav"), vol: 0.34 },
  { at: W.three + 24, src: A("sfx-visor-c.wav"), vol: 0.46 },
  { at: 84, src: WS("sfx-whoosh.wav"), vol: 0.16 },
  ...[0, 1, 2].map((i) => ({ at: W.thousand - 6 + i * 5, src: S("pop-1.wav"), vol: 0.18 })),
  ...Array.from({ length: 10 }, (_, i) => ({ at: W.notEnough + i * 5, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.14 })),
  { at: W.airEnd - 8, src: WS("sfx-buzzer.wav"), vol: 0.07, len: 40 },
  { at: 318, src: A("sfx-fly.wav"), vol: 0.46 },
  // machines
  { at: W.machines - 12, src: A("sfx-machines.wav"), vol: 0.3, len: 235 },
  { at: W.n600, src: A("sfx-slam.wav"), vol: 0.5 },
  { at: W.oxygen - 12, src: S("pop-2.wav"), vol: 0.16 },
  { at: 676, src: WS("sfx-whoosh.wav"), vol: 0.26 },
  // people
  { at: W.breathe - 30, src: A("sfx-breath.wav"), vol: 0.34 },
  { at: W.n840, src: A("sfx-slam.wav"), vol: 0.52 },
  { at: 820, src: A("sfx-fly.wav"), vol: 0.28 },
  // tank + countdown
  { at: W.tanks - 4, src: A("sfx-drain.wav"), vol: 0.16 },
  { at: W.n125, src: A("sfx-slam.wav"), vol: 0.6 },
  { at: W.days, src: A("sfx-slam.wav"), vol: 0.34 },
  ...Array.from({ length: 16 }, (_, i) => ({ at: W.daysEnd - 4 + i * 4, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.2 })),
  { at: W.daysEnd - 2, src: A("sfx-drain.wav"), vol: 0.42 },
  ...[0, 1, 2, 3].map((i) => ({ at: 1120 + i * 22, src: WS("sfx-switch.wav"), vol: 0.22 })),
  { at: 1214, src: WS("sfx-deflate.wav"), vol: 0.1, len: 60 },
  { at: 1222, src: A("sfx-tunnel.wav"), vol: 0.55 },
  // hall
  { at: W.oneJob - 10, src: A("sfx-orb.wav"), vol: 0.34 },
  { at: W.breathing - 12, src: A("sfx-breath.wav"), vol: 0.18 },
  ...[W.each2 + 6, W.plays, W.plays + 24].map((at) => ({ at, src: A("sfx-spot.wav"), vol: 0.5 })),
  { at: W.juniper - 4, src: A("sfx-slam.wav"), vol: 0.32 },
  { at: W.polite - 12, src: WS("sfx-servo.wav"), vol: 0.14 },
  { at: 1768, src: A("sfx-lift.wav"), vol: 0.34 },
  // council
  ...[0, 1, 2, 3, 4, 5, 6].map((i) => ({ at: W.seven + i * 11, src: S(i % 2 ? "click-firm-1.wav" : "pop-2.wav"), vol: 0.2 })),
  { at: W.before - 4, src: WS("sfx-scan.wav"), vol: 0.12 },
  { at: W.big + 2, src: WS("sfx-chime.wav"), vol: 0.2 },
  { at: 2054, src: WS("sfx-whoosh.wav"), vol: 0.14 },
  { at: W.off - 1, src: A("sfx-off.wav"), vol: 0.6 },
  { at: W.like - 1, src: A("sfx-on.wav"), vol: 0.4 },
  // diary
  { at: W.diary - 12, src: A("sfx-orb.wav"), vol: 0.13 },
  ...W.w.map((at) => ({ at: at - 2, src: WS("sfx-marker.wav"), vol: 0.1, len: 16 })),
  { at: W.w[4], src: WS("sfx-tink.wav"), vol: 0.1 },
  { at: W.w[7], src: WS("sfx-tink.wav"), vol: 0.1 },
];

export const Part1Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P1.start + P1.total;
  const duck = useMemo(() => {
    const n = end + 240, on = new Float32Array(n), env = new Float32Array(n);
    for (const w of timeline?.words ?? []) for (let f = Math.max(0, w.startFrame - 6); f < Math.min(n, w.endFrame + 6); f++) on[f] = 1;
    for (let f = 0, v = 0; f < n; f++) { v += (on[f] - v) * (on[f] > v ? 0.35 : 0.04); env[f] = v; }
    return env;
  }, [timeline, end]);
  return (
    <>
      <Sequence from={P1.start} layout="none" name="music-p1">
        <Audio src={A("music-p1.wav")} volume={(f) => 0.98 - 0.42 * (duck[f + P1.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 220} layout="none" name={`sfx1-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
