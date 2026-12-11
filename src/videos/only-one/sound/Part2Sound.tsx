/**
 * Only One · Part 2 sound: music-p2 (ducked under the voice) + subtle SFX on story beats. GLOBAL frames.
 * The strobe hum from Part 1 rings on for the first second (Part 1's cue tail), then the shutter cuts it.
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { P2, W2 } from "../cues";

const A = (f: string) => staticFile(`only-one/audio/${f}`);
const WS = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const S06 = P2.S06.offset, S07 = P2.S07.offset;
const SHUT = W2.copy + 8;
const CARD = [W2.spies - 6, W2.sanctions - 4, W2.secret + 4];
const REP0 = W2.repeat + 2;

const CUES: Cue[] = [
  // S06 · viewfinder → shutter → evidence wall
  { at: S06 + 4, src: WS("sfx-servo.wav"), vol: 0.08 }, // lens focusing
  { at: S06 + 54, src: WS("sfx-beep.wav"), vol: 0.06 }, // focus lock
  { at: SHUT - 4, src: WS("sfx-shutter.wav"), vol: 0.4 },
  { at: SHUT + 6, src: WS("sfx-whoosh.wav"), vol: 0.2 },
  { at: SHUT + 46, src: A("sfx-thunk.wav"), vol: 0.32 }, // photo pinned
  { at: SHUT + 50, src: WS("sfx-tape-zip.wav"), vol: 0.08 }, // strings
  ...CARD.flatMap((c, i) => [
    { at: c + 8, src: WS("sfx-paper.wav"), vol: 0.18 },
    { at: c + 11, src: A("sfx-thunk.wav"), vol: 0.3 - i * 0.03 },
    { at: c + 14, src: WS("sfx-tape-zip.wav"), vol: 0.07 },
  ]),
  { at: CARD[1] + 18, src: WS("sfx-stamp.wav"), vol: 0.32 }, // DENIED
  { at: CARD[2] + 16, src: WS("sfx-beep.wav"), vol: 0.07 }, // keypad
  { at: W2.impossible - 6, src: WS("sfx-paper.wav"), vol: 0.14 },
  { at: W2.impossible + 6, src: WS("sfx-marker.wav"), vol: 0.2 },
  { at: W2.answer - 8, src: WS("sfx-swell.wav"), vol: 0.14 },
  { at: W2.answer + 12, src: WS("sfx-scan.wav"), vol: 0.22 },
  { at: W2.answer + 32, src: WS("sfx-scan.wav"), vol: 0.16 },
  { at: S07 - 12, src: WS("sfx-whoosh.wav"), vol: 0.34 },
  // S07 · chapter card + bench
  { at: W2.first, src: WS("sfx-switch.wav"), vol: 0.24 },
  { at: W2.first + 2, src: WS("sfx-hum.wav"), vol: 0.06, len: 200 },
  { at: W2.use - 26, src: A("sfx-plate.wav"), vol: 0.24 },
  { at: W2.stencil - 14, src: WS("sfx-slide.wav"), vol: 0.24 },
  { at: W2.stencil - 2, src: S("click-firm-1.wav"), vol: 0.26 },
  { at: W2.shine - 4, src: WS("sfx-switch.wav"), vol: 0.2 },
  { at: W2.shine - 2, src: WS("sfx-hum.wav"), vol: 0.08, len: 900 },
  { at: W2.shrink - 6, src: WS("sfx-riser.wav"), vol: 0.06 },
  { at: W2.coated - 6, src: A("sfx-spin.wav"), vol: 0.14 },
  { at: W2.lands - 4, src: A("sfx-zap.wav"), vol: 0.16 },
  { at: W2.lands - 4, src: S("impact-soft-2.wav"), vol: 0.2 },
  { at: W2.wash - 4, src: WS("sfx-pour.wav"), vol: 0.16 },
  { at: W2.etch, src: WS("sfx-static.wav"), vol: 0.07, len: 24 },
  { at: W2.etch + 2, src: WS("sfx-tink.wav"), vol: 0.12 },
  ...Array.from({ length: 14 }, (_, k) => ({ at: Math.round(REP0 + (k + 1) * 2.6), src: S(k % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.09 })),
  { at: P2.S08.offset - 2, src: WS("sfx-whoosh.wav"), vol: 0.3 },
  // S08 · layers, skyscraper, projector
  ...Array.from({ length: 10 }, (_, i) => ({ at: W2.dozens - 6 + Math.round(145 * Math.pow(i / 10, 0.72)), src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.07 })),
  { at: W2.skyscraper - 2, src: S("impact-soft-1.wav"), vol: 0.24 },
  { at: W2.skyscraper, src: WS("sfx-ding.wav"), vol: 0.08 },
  { at: W2.skyscraperEnd - 26, src: A("sfx-clack.wav"), vol: 0.34 },
  { at: W2.skyscraperEnd - 22, src: WS("sfx-whoosh.wav"), vol: 0.18 },
  { at: W2.skyscraperEnd - 20, src: A("sfx-fan.wav"), vol: 0.07, len: 360 },
  { at: W2.skyscraperEnd + 300, src: A("sfx-fan.wav"), vol: 0.07, len: 220 },
  { at: W2.basically - 2, src: A("sfx-clack.wav"), vol: 0.28 },
  { at: W2.just - 6, src: WS("sfx-whoosh.wav"), vol: 0.16 },
  { at: W2.billion - 4, src: A("sfx-zap.wav"), vol: 0.12 },
  { at: W2.precise, src: WS("sfx-chime.wav"), vol: 0.08 },
];

export const Part2Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P2.start + P2.total;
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
      <Sequence from={P2.start} layout="none" name="music-p2">
        <Audio src={A("music-p2.wav")} volume={(f) => 0.44 - 0.25 * (duck[f + P2.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx2-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
