/**
 * Only One · Part 14 sound: music-p14 (ducked under the voice) + subtle SFX on story beats. GLOBAL frames.
 * music-p14 lifts Part 13's held D sus2 into a low geopolitical pulse (a hit per container: AI, smartphones, weapons),
 * a glassy arpeggio over the night map that thickens for "fleets", a dark synth pulse in Shenzhen, a bright swell when
 * the prototype makes light and a hollow chord for "no chips yet", a deflating figure on "later", and a quiet
 * waiting-room tick under her line, ending unresolved on an A minor add9 (into Part 15).
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { P14, W14 } from "../cues";

const A = (f: string) => staticFile(`only-one/audio/${f}`);
const WS = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const S54 = P14.S54.offset, S55 = P14.S55.offset, S56 = P14.S56.offset, S57 = P14.S57.offset, S58 = P14.S58.offset;
/** as in the scenes */
const STEPS = [W14.machines + 8, W14.aiEnd + 2, W14.smartphones + 36];
const ARRIVE = STEPS.map((g) => g + 26);
const IGN = W14.light - 4;
const FLAPS = [W14.light, W14.target - 4, W14.y2028 - 4, W14.many + 2, W14.experts + 18, W14.later - 8];

const CUES: Cue[] = [
  // S53 → S54 · through the gate into the X-ray hall
  { at: S54 - 4, src: WS("sfx-whoosh.wav"), vol: 0.1 },
  { at: S54, src: A("sfx-rain.wav"), vol: 0.02, len: 360 },
  { at: S54 + 2, src: A("sfx-hum.wav"), vol: 0.03, len: 380 },
  { at: S54 + 4, src: A("sfx-lights.wav"), vol: 0.05 },
  ...STEPS.map((g) => ({ at: g, src: A("sfx-belt.wav"), vol: 0.03, len: 70 })),
  ...ARRIVE.flatMap((g) => [
    { at: g - 6, src: A("sfx-thunk.wav"), vol: 0.06 },
    { at: g - 6, src: S("impact-soft-2.wav"), vol: 0.04 },
    { at: g, src: WS("sfx-scan.wav"), vol: 0.04 },
    { at: g + 10, src: A("sfx-shimmer.wav"), vol: 0.025 },
  ]),
  { at: S55 - 2, src: WS("sfx-swell.wav"), vol: 0.05 },
  // S55 · the night map, one company, the zoom into the fleet
  { at: W14.most - 4, src: A("sfx-holo.wav"), vol: 0.03 },
  { at: W14.one - 2, src: WS("sfx-ding.wav"), vol: 0.03 },
  { at: W14.one - 2, src: S("impact-soft-1.wav"), vol: 0.04 },
  { at: W14.tsmc - 4, src: S("pop-2.wav"), vol: 0.03 },
  { at: W14.running - 24, src: WS("sfx-whoosh.wav"), vol: 0.07 },
  { at: W14.running, src: A("sfx-strobe.wav"), vol: 0.02 },
  { at: W14.running + 4, src: A("sfx-hum.wav"), vol: 0.035, len: 90 },
  { at: S56 - 4, src: WS("sfx-whoosh.wav"), vol: 0.12 },
  // S56 · the Shenzhen backstreet
  { at: S56, src: A("sfx-city.wav"), vol: 0.05, len: 680 },
  { at: S56 + 10, src: A("sfx-neon.wav"), vol: 0.02, len: 400 },
  { at: W14.build - 6, src: A("sfx-shimmer.wav"), vol: 0.04 },
  { at: W14.own, src: WS("sfx-chime.wav"), vol: 0.02 },
  { at: W14.late - 6, src: WS("sfx-slide.wav"), vol: 0.04 },
  ...Array.from({ length: 9 }, (_, i) => ({ at: W14.late + i * 7, src: S(i % 2 ? "tick-1.wav" : "tick-2.wav"), vol: 0.015 })),
  { at: W14.secret - 4, src: A("sfx-rollshutter.wav"), vol: 0.06 },
  ...Array.from({ length: 6 }, (_, i) => ({ at: W14.shenzhen + i * 6, src: S(i % 2 ? "tick-1.wav" : "tick-2.wav"), vol: 0.015 })),
  { at: W14.former, src: S("pop-1.wav"), vol: 0.025 },
  { at: W14.former + 6, src: S("pop-2.wav"), vol: 0.025 },
  { at: S57 - 4, src: WS("sfx-whoosh.wav"), vol: 0.1 },
  // S57 · the prototype lab, the board
  { at: S57, src: A("sfx-hum.wav"), vol: 0.03, len: 520 },
  { at: S57 + 6, src: A("sfx-neon.wav"), vol: 0.012, len: 500 },
  { at: IGN, src: A("sfx-ignite.wav"), vol: 0.08 },
  { at: IGN, src: S("impact-soft-2.wav"), vol: 0.05 },
  { at: W14.but - 18, src: A("sfx-mirror.wav"), vol: 0.03 },
  { at: W14.chips3 - 2, src: WS("sfx-buzzer.wav"), vol: 0.012 },
  ...FLAPS.map((g) => ({ at: g, src: A("sfx-splitflap.wav"), vol: 0.05 })),
  { at: S58 - 4, src: WS("sfx-whoosh.wav"), vol: 0.12 },
  // S58 · the queue
  { at: S58, src: A("sfx-birds.wav"), vol: 0.03, len: 280 },
  { at: S58 + 20, src: WS("sfx-ding.wav"), vol: 0.02 },
  { at: W14.herWaiting - 8, src: WS("sfx-rustle.wav"), vol: 0.03 },
];

export const Part14Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P14.start + P14.total;
  const duck = useMemo(() => {
    const n = end + 300;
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
      <Sequence from={P14.start} layout="none" name="music-p14">
        <Audio src={A("music-p14.wav")} volume={(f) => 0.44 - 0.25 * (duck[f + P14.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx14-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
