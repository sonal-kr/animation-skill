/**
 * Only One · Part 12 sound: music-p12 (ducked under the voice) + subtle SFX on story beats. GLOBAL frames.
 * music-p12 opens on Part 11's held A sus2/E, lands a serious D minor on 2012, warms through the dinner, hushes for the
 * secret, sparkles for 5,000 suppliers, tolls once per ONLY ONE flare, runs an office-machine ostinato under the
 * copier, stops dead on "40 years" and holds an unresolved chord after "nobody wrote down" (into Part 13).
 */
import React, { useMemo } from "react";
import { Audio, Sequence, interpolate, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { P12, W12 } from "../cues";

const A = (f: string) => staticFile(`only-one/audio/${f}`);
const WS = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const S44 = P12.S44.offset, S45 = P12.S45.offset, S46 = P12.S46.offset, S47 = P12.S47.offset;
/** S43: the calendar's flips 2019 → 2012, as in S42's tail */
const FLIPS_2012 = (() => {
  const out: number[] = [];
  const g0 = W12.y2012 - 36, g1 = W12.y2012 + 2;
  let prev = 2019;
  for (let g = g0; g <= g1; g++) {
    const v = Math.ceil(interpolate(g, [g0, g1], [2019, 2012], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (x) => 1 - Math.pow(1 - x, 2.2) }));
    if (v !== prev) out.push(g);
    prev = v;
  }
  return out;
})();
const GUESTS = [W12.intel, W12.samsung, W12.tsmc];
/** S45: the burst + the tags */
const BURST = W12.alone + 2;
/** S47: the copier, as in the scene */
const NOBODY = W12.nobody - 2;
const B0 = W12.hundreds - 6, B1 = W12.forty - 10;
const LAUNCH = Array.from({ length: 64 }, (_, i) => Math.round(B0 + (B1 - B0) * Math.sqrt(i / 64)));

const CUES: Cue[] = [
  // S43 · the calendar riffles back to 2012
  { at: W12.y2012 - 38, src: WS("sfx-riffle.wav"), vol: 0.05 },
  ...FLIPS_2012.map((g, k) => ({ at: g, src: S(k % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.05 })),
  { at: W12.y2012 + 2, src: S("impact-soft-1.wav"), vol: 0.06 },
  { at: W12.y2012 + 3, src: WS("sfx-ding.wav"), vol: 0.04 },
  { at: S44 - 4, src: WS("sfx-whoosh.wav"), vol: 0.1 },
  // S44 · the bill, the guests, the machine rises
  { at: S44 + 6, src: WS("sfx-flap.wav"), vol: 0.05 },
  { at: S44 + 14, src: WS("sfx-tape-zip.wav"), vol: 0.03 },
  { at: S44 + 18, src: A("sfx-register.wav"), vol: 0.05 },
  ...GUESTS.flatMap((g) => [
    { at: g - 10, src: S("pop-1.wav"), vol: 0.035 },
    { at: g - 6, src: WS("sfx-slide.wav"), vol: 0.04 },
    { at: g + 9, src: A("sfx-chink.wav"), vol: 0.09 },
    { at: g + 9, src: S("impact-soft-1.wav"), vol: 0.05 },
  ]),
  { at: W12.billions, src: A("sfx-coins.wav"), vol: 0.07 },
  { at: W12.euros + 6, src: WS("sfx-stamp.wav"), vol: 0.06 },
  { at: W12.just + 4, src: A("sfx-holo.wav"), vol: 0.06 },
  { at: W12.exist - 2, src: A("sfx-shimmer.wav"), vol: 0.05 },
  { at: W12.exist, src: S("pop-2.wav"), vol: 0.04 },
  { at: S45 - 4, src: WS("sfx-whoosh.wav"), vol: 0.14 },
  // S45 · the spotlight, the burst, 5,000 parts
  { at: W12.heres - 4, src: WS("sfx-switch.wav"), vol: 0.07 },
  { at: W12.heres - 3, src: A("sfx-thunk.wav"), vol: 0.04 },
  { at: W12.asml - 4, src: WS("sfx-ping.wav"), vol: 0.03 },
  { at: BURST - 6, src: WS("sfx-servo.wav"), vol: 0.04 },
  { at: BURST, src: S("impact-soft-2.wav"), vol: 0.1 },
  { at: BURST, src: WS("sfx-clang.wav"), vol: 0.035 },
  { at: BURST + 1, src: WS("sfx-whoosh.wav"), vol: 0.08 },
  ...Array.from({ length: 8 }, (_, i) => ({ at: BURST + 12 + i * 4, src: S(i % 2 ? "pop-1.wav" : "pop-2.wav"), vol: 0.03 })),
  ...Array.from({ length: 12 }, (_, i) => ({ at: W12.assembles + Math.round(i * i * 1.3), src: WS("sfx-tink.wav"), vol: 0.025 })),
  { at: S46 - 4, src: WS("sfx-whoosh.wav"), vol: 0.1 },
  // S46 · the globe, the hardest parts, only one
  { at: S46 + 2, src: A("sfx-hum.wav"), vol: 0.04, len: 330 },
  { at: W12.hardest - 4, src: WS("sfx-deflate.wav"), vol: 0.03 },
  ...[W12.exactly, W12.one, W12.company].flatMap((g) => [
    { at: g - 4, src: WS("sfx-ping.wav"), vol: 0.05 },
    { at: g - 2, src: S("pop-1.wav"), vol: 0.035 },
  ]),
  ...[0, 1, 2].map((i) => ({ at: W12.world - 6 + i * 4, src: S("pop-2.wav"), vol: 0.025 })),
  { at: S47 - 4, src: WS("sfx-whoosh.wav"), vol: 0.12 },
  // S47 · the copier
  { at: W12.copy - 6, src: WS("sfx-lever.wav"), vol: 0.04 },
  { at: W12.copy + 4, src: A("sfx-lid.wav"), vol: 0.07 },
  { at: W12.copy + 10, src: WS("sfx-beep.wav"), vol: 0.035 },
  { at: W12.wouldnt - 4, src: WS("sfx-scan.wav"), vol: 0.05 },
  { at: W12.machine3, src: WS("sfx-buzzer.wav"), vol: 0.025 },
  { at: W12.youd, src: WS("sfx-scan.wav"), vol: 0.05 },
  { at: W12.youd + 4, src: A("sfx-copier.wav"), vol: 0.035, len: 140 },
  { at: W12.zeiss - 16, src: WS("sfx-paper.wav"), vol: 0.06 },
  { at: W12.zeiss, src: S("pop-1.wav"), vol: 0.04 },
  { at: W12.trumpf - 16, src: WS("sfx-paper.wav"), vol: 0.06 },
  { at: W12.trumpf, src: S("pop-2.wav"), vol: 0.04 },
  { at: B0, src: A("sfx-copier.wav"), vol: 0.05, len: 145 },
  { at: B0 + 140, src: A("sfx-copier.wav"), vol: 0.05, len: B1 - B0 - 130 },
  ...LAUNCH.filter((_, i) => i % 3 === 0).map((g, k) => ({ at: g, src: WS("sfx-paper.wav"), vol: 0.025 + (k % 2) * 0.01 })),
  { at: W12.forty - 2, src: S("click-firm-1.wav"), vol: 0.05 },
  { at: W12.forty + 4, src: WS("sfx-scan.wav"), vol: 0.05 },
  { at: W12.mistakes - 10, src: WS("sfx-paper.wav"), vol: 0.06 },
  { at: NOBODY, src: WS("sfx-buzzer.wav"), vol: 0.035 },
  ...[0, 1, 2, 3].map((i) => ({ at: NOBODY + 24 * i + 1, src: WS("sfx-beep.wav"), vol: 0.02 })),
  { at: NOBODY + 8, src: WS("sfx-flutter.wav"), vol: 0.04 },
];

export const Part12Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P12.start + P12.total;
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
      <Sequence from={P12.start} layout="none" name="music-p12">
        <Audio src={A("music-p12.wav")} volume={(f) => 0.44 - 0.25 * (duck[f + P12.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx12-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
