/** Mars Air · Part 2 sound: score ducked under the voice + effects on story beats. All frames GLOBAL. */
import React, { useMemo } from "react";
import { Audio, Sequence, interpolate, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { P2, W2 as W } from "../cues";

const A = (f: string) => staticFile(`mars-air/audio/${f}`);
const WS = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);
type Cue = { at: number; src: string; vol: number; len?: number };

const CUES: Cue[] = [
  { at: 2536, src: A("sfx-rockwall.wav"), vol: 0.6 },
  // Ledger's floor
  { at: 2566, src: A("sfx-office.wav"), vol: 0.16, len: 345 },
  { at: W.ledger + 22, src: A("sfx-slam.wav"), vol: 0.42 },
  ...Array.from({ length: 9 }, (_, i) => ({ at: W.colonists + 6 + i * 7, src: S(i % 2 ? "pop-2.wav" : "pop-1.wav"), vol: 0.15 })),
  { at: W.price - 22, src: WS("sfx-whoosh.wav"), vol: 0.22 },
  { at: W.price - 2, src: A("sfx-coinflip.wav"), vol: 0.22 },
  { at: W.unless - 2, src: WS("sfx-glass.wav"), vol: 0.2 },
  { at: W.breaks - 6, src: WS("sfx-paper.wav"), vol: 0.34 },
  { at: W.never - 2, src: S("click-firm-1.wav"), vol: 0.42 },
  ...[W.breaks2, W.a2 - 2, W.contract2 + 8].map((at) => ({ at: at + 4, src: A("sfx-kept.wav"), vol: 0.5 })),
  { at: 3190, src: WS("sfx-paper.wav"), vol: 0.2 },
  { at: W.diary - 14, src: A("sfx-orb.wav"), vol: 0.12 },
  ...W.w.map((at) => ({ at: at - 2, src: WS("sfx-marker.wav"), vol: 0.1, len: 16 })),
  { at: 3478, src: A("sfx-coinflip.wav"), vol: 0.14 },
  { at: 3524, src: A("sfx-coinflip.wav"), vol: 0.14 },
  { at: 3572, src: A("sfx-coinflip.wav"), vol: 0.3 },
  { at: 3616, src: A("sfx-fly.wav"), vol: 0.5, len: 90 },
  // Cinder's reactor
  { at: 3640, src: A("sfx-reactor.wav"), vol: 0.3 },
  { at: 3678, src: A("sfx-slam.wav"), vol: 0.5 },
  { at: 3697, src: A("sfx-coinburn.wav"), vol: 0.5 },
  ...W.r.map((at, i) => ({ at: at - 1, src: A("sfx-slam.wav"), vol: i === 7 ? 0.5 : 0.22 })),
  ...[0, 1, 2, 3].map((i) => ({ at: W.everything - 12 + i * 6, src: S(i % 2 ? "impact-soft-2.wav" : "impact-soft-1.wav"), vol: 0.26 })),
  ...[W.privacy + 10, W.votes + 8, W.comfort + 12, W.freedom + 10].map((at) => ({ at: at - 1, src: A("sfx-burstword.wav"), vol: 0.46 })),
  { at: 4286, src: A("sfx-tunnel.wav"), vol: 0.5 },
  // night, ship
  { at: 4344, src: WS("sfx-wind.wav"), vol: 0.13, len: 420 },
  ...Array.from({ length: 14 }, (_, i) => ({ at: 4364 + i * 3, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.15 })),
  { at: W.two + 2, src: A("sfx-slam.wav"), vol: 0.66 },
  { at: 4536, src: WS("sfx-switch.wav"), vol: 0.22 },
  { at: 4606, src: WS("sfx-switch.wav"), vol: 0.18 },
  { at: 4638, src: A("sfx-landing.wav"), vol: 0.62, len: 260 },
  { at: 4776, src: A("sfx-hatch.wav"), vol: 0.46 },
  ...[W.free - 5, W.seat - 4, W.home - 4].map((at) => ({ at, src: S("pop-1.wav"), vol: 0.2 })),
  { at: 4866, src: WS("sfx-servo.wav"), vol: 0.2 },
  // three to choose from
  ...[W.keep + 4, W.colony - 10, W.mind + 4].flatMap((at) => [{ at: at - 22, src: A("sfx-lift.wav"), vol: 0.13, len: 60 }, { at: at + 6, src: A("sfx-spot.wav"), vol: 0.4 }]),
];

export const Part2Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P2.start + P2.total;
  const duck = useMemo(() => {
    const n = end + 240, on = new Float32Array(n), env = new Float32Array(n);
    for (const w of timeline?.words ?? []) for (let f = Math.max(0, w.startFrame - 6); f < Math.min(n, w.endFrame + 6); f++) on[f] = 1;
    for (let f = 0, v = 0; f < n; f++) { v += (on[f] - v) * (on[f] > v ? 0.35 : 0.04); env[f] = v; }
    return env;
  }, [timeline, end]);
  /** section trim: Ledger's dry groove sits as loud as Cinder's drones */
  const trim = (f: number) => interpolate(f, [2529, 3200, 3240, 3590, 3700, 4330, 4400, 4660, 4960, 5197], [1.7, 1.7, 1.9, 1.7, 0.82, 0.82, 0.95, 1.05, 1.5, 1.5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <>
      <Sequence from={P2.start} layout="none" name="music-p2">
        <Audio src={A("music-p2.wav")} volume={(f) => Math.min(1.9, (0.98 - 0.42 * (duck[f + P2.start] ?? 0)) * trim(f + P2.start))} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 220} layout="none" name={`sfx2-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
