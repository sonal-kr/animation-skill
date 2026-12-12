/**
 * Only One · Part 11 sound: music-p11 (ducked under the voice) + subtle SFX on story beats. GLOBAL frames.
 * music-p11 opens on Part 10's unresolved Gsus4, lands the chapter stinger on the disc, plays the long-road theme up
 * the mountain (archive crackle until 2013), and ends on a held, unresolved chord after her line (into Part 12).
 */
import React, { useMemo } from "react";
import { Audio, Sequence, interpolate, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { P11, W11 } from "../cues";

const A = (f: string) => staticFile(`only-one/audio/${f}`);
const WS = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const S41 = P11.S41.offset, S42 = P11.S42.offset;
const IMPACT = W11.tried + 11; // S40's disc slam
/** S41: the small team's climb, as in the scene */
const CLIMB0 = S41 + 1100, SUMMIT = S41 + 1272;
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const yearA = (g: number) => 1997 + 16 * ease(Math.max(0, Math.min(1, (g - CLIMB0) / (SUMMIT - CLIMB0))));
const passG = (yr: number) => {
  for (let g = CLIMB0; g <= SUMMIT; g++) if (yearA(g) >= yr) return g;
  return SUMMIT;
};
const SNUFFS = [passG(1998), passG(1999.5), passG(2002.2), passG(2003.6)];
/** S42: the calendar's flips (each year change), as in the scene */
const flips = (g0: number, g1: number, y0: number, y1: number, e: (x: number) => number) => {
  const out: number[] = [];
  let prev = Math.floor(y0);
  for (let g = g0; g <= g1; g++) {
    const v = Math.floor(interpolate(g, [g0, g1], [y0, y1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: e }));
    if (v !== prev) out.push(g);
    prev = v;
  }
  return out;
};
const FLIPS_2019 = flips(W11.y2019 - 26, W11.y2019 + 4, 2013, 2019, (x) => 1 - (1 - x) * (1 - x));
const FLIPS_22 = flips(W11.herTwentyTwo - 4, W11.herYearsEnd + 8, 1997, 2019, (x) => Math.pow(x, 0.85));

const CUES: Cue[] = [
  // S40 · the pills drop, the "?" flips, the disc slams
  { at: P11.start + 2, src: S("pop-2.wav"), vol: 0.035 },
  { at: P11.start + 6, src: S("pop-1.wav"), vol: 0.035 },
  { at: P11.start + 10, src: S("pop-2.wav"), vol: 0.035 },
  { at: P11.start + 6, src: A("sfx-spin.wav"), vol: 0.05 },
  { at: P11.start + 8, src: WS("sfx-whoosh.wav"), vol: 0.06 },
  { at: IMPACT - 1, src: A("sfx-plate.wav"), vol: 0.12 },
  { at: IMPACT, src: S("impact-soft-2.wav"), vol: 0.1 },
  { at: IMPACT, src: WS("sfx-clang.wav"), vol: 0.04 },
  ...[12, 16, 20, 25, 30].map((d) => ({ at: W11.tried + d, src: WS("sfx-stamp.wav"), vol: 0.025 })),
  { at: W11.triedEnd + 2, src: A("sfx-shimmer.wav"), vol: 0.05 },
  { at: W11.idea - 12, src: WS("sfx-ping.wav"), vol: 0.04 },
  { at: S41 - 26, src: WS("sfx-whoosh.wav"), vol: 0.16 },
  // S41 · the mountain (archive projector purr until dawn)
  { at: S41 + 2, src: A("sfx-projector.wav"), vol: 0.03, len: 1300 },
  { at: S41 + 4, src: WS("sfx-wind.wav"), vol: 0.045, len: 700 },
  { at: S41 + 10, src: A("sfx-birds.wav"), vol: 0.025, len: 300 },
  { at: W11.japan - 4, src: A("sfx-ignite.wav"), vol: 0.07 },
  { at: W11.japan - 2, src: WS("sfx-chime.wav"), vol: 0.035 },
  { at: W11.mid1980s - 8, src: S("pop-1.wav"), vol: 0.04 },
  { at: W11.nineties - 30, src: WS("sfx-whoosh.wav"), vol: 0.06 },
  { at: W11.american, src: A("sfx-ignite.wav"), vol: 0.05 },
  { at: W11.national - 8, src: S("pop-1.wav"), vol: 0.04 },
  { at: W11.poured - 8, src: A("sfx-coins.wav"), vol: 0.07 },
  ...[0, 1, 2].map((i) => ({ at: W11.money + 14 + i * 5, src: S(i % 2 ? "pop-1.wav" : "pop-2.wav"), vol: 0.03 })),
  { at: W11.nikon - 40, src: WS("sfx-whoosh.wav"), vol: 0.06 },
  { at: W11.nikon - 6, src: WS("sfx-flap.wav"), vol: 0.06 },
  { at: W11.nikon - 2, src: S("impact-soft-1.wav"), vol: 0.06 },
  { at: W11.nikon, src: A("sfx-ignite.wav"), vol: 0.04 },
  { at: W11.canon - 6, src: WS("sfx-flap.wav"), vol: 0.06 },
  { at: W11.canon - 2, src: S("impact-soft-1.wav"), vol: 0.06 },
  { at: W11.canon, src: A("sfx-ignite.wav"), vol: 0.04 },
  { at: W11.giants - 6, src: S("pop-1.wav"), vol: 0.04 },
  { at: W11.chased - 10, src: WS("sfx-rustle.wav"), vol: 0.05 },
  { at: W11.asml - 12, src: WS("sfx-whoosh.wav"), vol: 0.07 },
  { at: W11.asml + 6, src: A("sfx-ignite.wav"), vol: 0.035 },
  { at: W11.asml + 8, src: WS("sfx-tink.wav"), vol: 0.04 },
  { at: W11.y1997 - 8, src: S("pop-2.wav"), vol: 0.04 },
  { at: W11.backThen2 - 8, src: WS("sfx-whoosh.wav"), vol: 0.06 },
  { at: W11.smaller - 6, src: WS("sfx-marker.wav"), vol: 0.04 },
  { at: W11.smaller - 4, src: S("pop-1.wav"), vol: 0.04 },
  { at: CLIMB0 - 4, src: WS("sfx-riser.wav"), vol: 0.05 },
  { at: CLIMB0 + 40, src: WS("sfx-wind.wav"), vol: 0.06, len: 220 },
  ...SNUFFS.map((g) => ({ at: g, src: WS("sfx-snuff.wav"), vol: 0.05 })),
  ...SNUFFS.map((g) => ({ at: g + 1, src: A("sfx-fizzle.wav"), vol: 0.03 })),
  { at: SUMMIT - 40, src: WS("sfx-swell.wav"), vol: 0.06 },
  { at: SUMMIT - 2, src: A("sfx-thunk.wav"), vol: 0.1 },
  { at: SUMMIT, src: S("impact-soft-2.wav"), vol: 0.08 },
  { at: SUMMIT + 4, src: WS("sfx-flap.wav"), vol: 0.05 },
  { at: W11.y2013 - 6, src: S("pop-1.wav"), vol: 0.045 },
  { at: S41 + 1316, src: A("sfx-hum.wav"), vol: 0.05, len: 120 },
  { at: S42 - 24, src: WS("sfx-whoosh.wav"), vol: 0.12 },
  // S42 · the box, the phone, the calendar, her line
  { at: W11.the - 2, src: A("sfx-lid.wav"), vol: 0.07 },
  { at: W11.phone - 14, src: WS("sfx-slide.wav"), vol: 0.05 },
  { at: W11.euvMade - 8, src: WS("sfx-scan.wav"), vol: 0.06 },
  { at: W11.euvMade + 26, src: A("sfx-shimmer.wav"), vol: 0.05 },
  { at: W11.euvMade + 22, src: S("pop-1.wav"), vol: 0.04 },
  ...FLIPS_2019.map((g, k) => ({ at: g, src: S(k % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.05 })),
  { at: W11.y2019 + 2, src: WS("sfx-ding.wav"), vol: 0.04 },
  { at: W11.herTwentyTwo - 30, src: WS("sfx-riffle.wav"), vol: 0.06 },
  ...FLIPS_22.map((g, k) => ({ at: g, src: S(k % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.04 })),
  { at: W11.herYearsEnd + 8, src: WS("sfx-ding.wav"), vol: 0.05 },
  { at: W11.herOne - 4, src: WS("sfx-ping.wav"), vol: 0.05 },
  { at: W11.herOne - 2, src: A("sfx-shimmer.wav"), vol: 0.035 },
];

export const Part11Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P11.start + P11.total;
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
      <Sequence from={P11.start} layout="none" name="music-p11">
        <Audio src={A("music-p11.wav")} volume={(f) => 0.44 - 0.25 * (duck[f + P11.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx11-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
