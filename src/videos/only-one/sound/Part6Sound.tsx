/**
 * Only One · Part 6 sound: music-p6 (ducked under the voice) + subtle SFX on story beats. GLOBAL frames.
 * music-p6 opens with Part 5's unresolved brass + timpani still ringing.
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { P6, W6 } from "../cues";
import { PASS_F } from "../scenes/S20-TenThousandTimes";

const A = (f: string) => staticFile(`only-one/audio/${f}`);
const WS = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const S20 = P6.S20.offset, S21 = P6.S21.offset, S22 = P6.S22.offset;
const HIT = W6.youre - 3;
const EXP = W6.explode - 2;

const CUES: Cue[] = [
  // S19 · time freezes
  { at: W6.a + 2, src: A("sfx-slowmo.wav"), vol: 0.22 },
  { at: S20 - 6, src: WS("sfx-whoosh.wav"), vol: 0.3 },
  // S20 · the amplifier line
  { at: W6.laser - 2, src: A("sfx-seed.wav"), vol: 0.16 },
  { at: S20 + 48, src: A("sfx-prepulse.wav"), vol: 0.1 },
  ...PASS_F.map((f, k) => ({ at: S20 + Math.round(f) - 2, src: A("sfx-amp.wav"), vol: 0.12 + k * 0.05 })),
  { at: W6.more - 4, src: WS("sfx-ping.wav"), vol: 0.05 },
  { at: W6.on - 4, src: A("sfx-rumble.wav"), vol: 0.18 },
  { at: S21 - 4, src: WS("sfx-whoosh.wav"), vol: 0.26 },
  // S21 · the hit, the star
  { at: HIT - 1, src: A("sfx-blast.wav"), vol: 0.4 },
  { at: HIT + 20, src: A("sfx-sizzle.wav"), vol: 0.06, len: 140 },
  { at: HIT + 150, src: A("sfx-sizzle.wav"), vol: 0.05, len: 140 },
  { at: W6.plasma - 6, src: S("pop-1.wav"), vol: 0.08 },
  { at: W6.over - 10, src: WS("sfx-slide.wav"), vol: 0.07 },
  ...Array.from({ length: 8 }, (_, k) => ({ at: W6.n200000 - 2 + k * 11, src: S(k % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.05 })),
  { at: W6.roughly - 6, src: WS("sfx-slide.wav"), vol: 0.06 },
  { at: W6.hotter - 2, src: WS("sfx-stamp.wav"), vol: 0.18 },
  { at: W6.herStar - 2, src: WS("sfx-tink.wav"), vol: 0.06 },
  { at: W6.moment - 10, src: WS("sfx-chime.wav"), vol: 0.05 },
  { at: EXP - 1, src: A("sfx-burst.wav"), vol: 0.3 },
  { at: W6.glow - 4, src: A("sfx-shimmer.wav"), vol: 0.12 },
  { at: W6.light - 6, src: WS("sfx-swell.wav"), vol: 0.1 },
  { at: W6.thirteen - 6, src: S("pop-2.wav"), vol: 0.07 },
  { at: W6.then + 4, src: WS("sfx-snuff.wav"), vol: 0.12 },
  { at: W6.next - 8, src: WS("sfx-slide.wav"), vol: 0.06 },
  { at: W6.droplet + 30, src: A("sfx-plink.wav"), vol: 0.12 },
  { at: W6.already - 4, src: S("pop-1.wav"), vol: 0.05 },
  { at: S22 - 6, src: WS("sfx-whoosh.wav"), vol: 0.24 },
  // S22 · the real machine
  { at: W6.that - 4, src: WS("sfx-paper.wav"), vol: 0.14 }, // the tag peels off
  { at: S22 + 6, src: A("sfx-strobe.wav"), vol: 0.05, len: 180 },
  { at: S22 + 186, src: A("sfx-strobe.wav"), vol: 0.05, len: 180 },
  { at: W6.n50000 - 8, src: WS("sfx-beep.wav"), vol: 0.05 },
  { at: W6.hour - 6, src: A("sfx-clockspin.wav"), vol: 0.12 },
  { at: W6.day - 6, src: A("sfx-clockspin.wav"), vol: 0.14 },
  ...Array.from({ length: 4 }, (_, k) => ({ at: W6.day + 8 + k * 14, src: WS("sfx-flap.wav"), vol: 0.05 })),
];

export const Part6Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P6.start + P6.total;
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
      <Sequence from={P6.start} layout="none" name="music-p6">
        <Audio src={A("music-p6.wav")} volume={(f) => 0.44 - 0.25 * (duck[f + P6.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx6-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
