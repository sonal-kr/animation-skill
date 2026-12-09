/**
 * Part 7 sound: "Forge" music bed (ducked under the voice) + subtle SFX on story beats.
 * Rendered inside a Sequence shifted by −P7.start, so every frame here is GLOBAL.
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { W7, P7 } from "../cues";

const A = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

// S22 mirror launches + doublings (global frames), mirroring the scene's timings
const S22 = P7.S22.offset;
const SHOTS = [W7.mirrors - 6, W7.then + 4, W7.moreMirrors - 4, W7.moreMirrors + 18, W7.every + 4, W7.every + 20];
const K0 = W7.double + 4;
const K1 = W7.timesEnd + 22;
const TICKS = Array.from({ length: 40 }, (_, k) => Math.round(K0 + (K1 - K0) * Math.pow(k / 40, 1 / 1.7)));
// S23
const T_HIT = W7.nudge + 12;
const T_CRASH = W7.into - 2;

const CUES: Cue[] = [
  // S19 tail → dive through her window
  { at: P7.S19T.offset + 50, src: A("sfx-whoosh.wav"), vol: 0.26 },
  { at: P7.S20.offset + 30, src: A("sfx-glass.wav"), vol: 0.08 },
  // S20 · survey
  { at: W7.solar + 4, src: A("sfx-scan.wav"), vol: 0.08 },
  { at: W7.solar + 12, src: S("tick-1.wav"), vol: 0.12 },
  { at: W7.raw - 4, src: S("pop-1.wav"), vol: 0.1 },
  { at: W7.raw + 10, src: S("tick-2.wav"), vol: 0.12 },
  { at: W7.spot - 14, src: A("sfx-whoosh.wav"), vol: 0.12 },
  { at: W7.spot, src: A("sfx-ding.wav"), vol: 0.12 },
  { at: W7.small - 2, src: S("pop-2.wav"), vol: 0.1 },
  { at: W7.rocky - 2, src: S("pop-1.wav"), vol: 0.1 },
  { at: W7.close - 2, src: S("pop-2.wav"), vol: 0.1 },
  { at: W7.take, src: A("sfx-scan.wav"), vol: 0.07 },
  { at: W7.apart - 4, src: S("impact-soft-2.wav"), vol: 0.22 },
  { at: W7.apart + 8, src: S("pop-1.wav"), vol: 0.1 },
  { at: P7.S21.offset, src: A("sfx-whoosh.wav"), vol: 0.24 },
  // S21 · outside her window
  { at: P7.S21.offset + 10, src: A("sfx-wind.wav"), vol: 0.05, len: 260 },
  { at: W7.whole - 12, src: S("pop-2.wav"), vol: 0.08 },
  { at: W7.whole2 + 34, src: S("click-firm-1.wav"), vol: 0.06 },
  { at: S22 - 10, src: A("sfx-whoosh.wav"), vol: 0.24 },
  // S22 · robots, factories, doublings
  { at: W7.robots - 10, src: A("sfx-servo.wav"), vol: 0.08 },
  { at: W7.mine - 16, src: S("tick-1.wav"), vol: 0.08 },
  { at: W7.mine - 6, src: S("tick-2.wav"), vol: 0.08 },
  ...SHOTS.map((at) => ({ at, src: A("sfx-rail.wav"), vol: 0.1 })),
  { at: W7.build2, src: S("pop-1.wav"), vol: 0.14 },
  { at: W7.build3 - 10, src: S("impact-soft-1.wav"), vol: 0.18 },
  { at: W7.every - 6, src: A("sfx-whoosh.wav"), vol: 0.16 },
  { at: W7.fleet + 8, src: S("pop-2.wav"), vol: 0.1 },
  { at: W7.fleet + 16, src: S("pop-1.wav"), vol: 0.1 },
  { at: W7.doubles + 14, src: S("pop-2.wav"), vol: 0.08 },
  { at: W7.doubles + 26, src: S("pop-1.wav"), vol: 0.08 },
  { at: W7.start - 14, src: A("sfx-whoosh.wav"), vol: 0.14 },
  { at: W7.one - 8, src: A("sfx-ding.wav"), vol: 0.08 },
  { at: W7.double - 8, src: A("sfx-whoosh.wav"), vol: 0.2 },
  ...TICKS.map((at, k) => ({ at, src: S(k % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.06 + 0.002 * k })),
  { at: K0 + 20, src: A("sfx-riser.wav"), vol: 0.08 },
  { at: W7.trillion - 4, src: S("impact-soft-2.wav"), vol: 0.26 },
  { at: W7.trillion - 2, src: A("sfx-chime.wav"), vol: 0.12 },
  // S23 · the solid shell
  { at: W7.picture - 6, src: A("sfx-swell.wav"), vol: 0.07 },
  { at: W7.ball - 16, src: A("sfx-whoosh.wav"), vol: 0.14 },
  { at: W7.ball + 6, src: A("sfx-clang.wav"), vol: 0.16 },
  { at: W7.bad - 2, src: A("sfx-buzzer.wav"), vol: 0.1 },
  { at: W7.shell - 6, src: A("sfx-servo.wav"), vol: 0.08 },
  { at: W7.cant - 2, src: S("pop-1.wav"), vol: 0.08 },
  { at: T_HIT, src: A("sfx-tink.wav"), vol: 0.14 },
  { at: W7.drifts - 4, src: A("sfx-riser.wav"), vol: 0.06 },
  { at: T_CRASH, src: A("sfx-boom.wav"), vol: 0.26 },
  { at: T_CRASH + 2, src: A("sfx-roar.wav"), vol: 0.1 },
  { at: T_CRASH + 22, src: A("sfx-shatter.wav"), vol: 0.16 },
];

export const Part7Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P7.start + P7.total;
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
      <Sequence from={P7.start} layout="none" name="music-p7">
        <Audio src={A("music-p7.wav")} volume={(f) => 0.42 - 0.24 * (duck[f + P7.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx7-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
