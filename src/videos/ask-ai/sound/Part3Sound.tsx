/**
 * Ask AI · Part 3 sound: tag → tape → coordinates → the meaning map. Music cue (ducked under the voice) + subtle SFX.
 * Every frame here is GLOBAL (Part 3 starts at 5510).
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { P3, W3 } from "../cues";

const A = (f: string) => staticFile(`ask-ai/audio/${f}`);
const WS = (f: string) => staticFile(`warm-stars/audio/${f}`);
const OO = (f: string) => staticFile(`only-one/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

/** pin landings (global) = cue − 6 + 9, same as the scene */
const LANDS = [W3.cat, W3.dog, W3.paris, W3.london, W3.cloud, W3.king, W3.man, W3.woman, W3.queen].map((f) => f + 3);

const CUES: Cue[] = [
  // S09 hold: spotlight + ring on the "sky" tag, dive
  { at: W3.number - 6, src: OO("sfx-lights.wav"), vol: 0.1 },
  { at: W3.like - 4, src: S("pop-1.wav"), vol: 0.14 },
  { at: P3.S10.offset - 2, src: WS("sfx-whoosh.wav"), vol: 0.28 },
  // S10: "?" marks, chapter card
  ...[0, 1, 2].map((i) => ({ at: W3.means - 4 + i * 4, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.1 })),
  { at: W3.nothing - 8, src: S("impact-soft-1.wav"), vol: 0.26 },
  { at: W3.onItsOwn - 4, src: S("pop-1.wav"), vol: 0.16 },
  { at: W3.ownEnd + 8, src: WS("sfx-whoosh.wav"), vol: 0.12 },
  // tag opens, tape unspools, counter
  { at: W3.becomes - 2, src: OO("sfx-squish.wav"), vol: 0.14 },
  { at: W3.becomes + 2, src: WS("sfx-servo.wav"), vol: 0.1 },
  { at: W3.something - 4, src: WS("sfx-tape-zip.wav"), vol: 0.2 },
  ...Array.from({ length: 14 }, (_, i) => ({ at: W3.something - 2 + Math.round(80 * (1 - Math.sqrt(1 - (i + 1) / 15))), src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.06 })),
  { at: W3.list - 22, src: WS("sfx-whoosh.wav"), vol: 0.14 },
  { at: W3.list - 12, src: OO("sfx-splitflap.wav"), vol: 0.1, len: 120 },
  { at: W3.thousands - 6, src: OO("sfx-roll.wav"), vol: 0.14 },
  { at: W3.numbersEnd, src: WS("sfx-ding.wav"), vol: 0.14 },
  // coordinates
  { at: W3.think - 12, src: S("impact-soft-2.wav"), vol: 0.2 },
  ...[W3.think - 4, W3.them - 4, W3.as - 2].flatMap((f) => [
    { at: f, src: WS("sfx-whoosh.wav"), vol: 0.06 },
    { at: f + 14, src: WS("sfx-tink.wav"), vol: 0.1 },
  ]),
  { at: W3.coordinates - 2, src: WS("sfx-scan.wav"), vol: 0.1 },
  { at: W3.coordinates + 5, src: S("pop-2.wav"), vol: 0.2 },
  { at: W3.address - 2, src: S("impact-soft-1.wav"), vol: 0.22 },
  { at: W3.for - 4, src: WS("sfx-slide.wav"), vol: 0.12 },
  { at: W3.meaning, src: WS("sfx-chime.wav"), vol: 0.1 },
  // S11: morph, map reveal, compass, burst
  { at: P3.S11.offset, src: WS("sfx-whoosh.wav"), vol: 0.22 },
  { at: W3.map - 6, src: WS("sfx-swell.wav"), vol: 0.14 },
  { at: W3.map - 2, src: OO("sfx-holo.wav"), vol: 0.1 },
  { at: W3.two - 6, src: WS("sfx-servo.wav"), vol: 0.1 },
  { at: W3.north - 4, src: WS("sfx-tink.wav"), vol: 0.12 },
  { at: W3.east - 4, src: WS("sfx-tink.wav"), vol: 0.12 },
  { at: W3.thousands2 - 8, src: OO("sfx-burst.wav"), vol: 0.12 },
  { at: W3.thousands2 - 4, src: OO("sfx-shimmer.wav"), vol: 0.14 },
  // camera glides
  ...[W3.onThisMap - 8, W3.paris - 32, W3.sky - 34, W3.even - 4, W3.start - 24].map((f) => ({ at: f, src: WS("sfx-whoosh.wav"), vol: 0.1 })),
  // pins land
  ...LANDS.flatMap((f) => [
    { at: f, src: S("impact-soft-1.wav"), vol: 0.16 },
    { at: f + 1, src: S("pop-1.wav"), vol: 0.08 },
  ]),
  ...[W3.dogEnd, W3.londonEnd, W3.cloudEnd].map((f) => ({ at: f - 4, src: WS("sfx-ping.wav"), vol: 0.07 })),
  { at: W3.sky - 2, src: S("pop-2.wav"), vol: 0.12 },
  // man → woman, copied onto king → queen
  { at: W3.to - 4, src: WS("sfx-marker.wav"), vol: 0.16 },
  { at: W3.and - 6, src: WS("sfx-slide.wav"), vol: 0.12 },
  { at: W3.land + 4, src: WS("sfx-tink.wav"), vol: 0.12 },
  { at: W3.queen + 3, src: WS("sfx-ding.wav"), vol: 0.12 },
  { at: W3.queen + 8, src: S("pop-1.wav"), vol: 0.14 },
  // nobody drew it; the AI built it
  { at: W3.nobody - 8, src: WS("sfx-whoosh.wav"), vol: 0.16 },
  { at: W3.drew - 2, src: WS("sfx-stamp.wav"), vol: 0.3 },
  { at: W3.theAi - 6, src: WS("sfx-flutter.wav"), vol: 0.14 },
  { at: W3.built + 2, src: OO("sfx-shimmer.wav"), vol: 0.14 },
  { at: W3.built - 4, src: S("pop-1.wav"), vol: 0.14 },
  { at: W3.wellSee - 4, src: S("impact-soft-2.wav"), vol: 0.2 },
  { at: W3.how - 4, src: S("pop-1.wav"), vol: 0.14 },
];

export const Part3Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P3.start + P3.total;
  const duck = useMemo(() => {
    const n = end + 240;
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
        <Audio src={A("music-p3.wav")} volume={(f) => 0.44 - 0.25 * (duck[f + P3.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx3-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
