/**
 * Part 2 sound: "Survey" music bed (ducked under the voice) + subtle SFX on story beats.
 * Rendered inside a Sequence shifted by −P2.start, so every frame here is GLOBAL.
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { W2, P2 } from "../cues";

const A = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const scan0 = W2.searched + 6;
const seven = W2.seven - 8;
const card = [W2.howWe + 4, W2.whatThey + 4, W2.andWhat + 4];
const CUES: Cue[] = [
  // S04
  { at: scan0, src: A("sfx-scan.wav"), vol: 0.22 },
  { at: scan0 + 56, src: A("sfx-scan.wav"), vol: 0.18 },
  { at: scan0 + 102, src: A("sfx-scan.wav"), vol: 0.15 },
  ...Array.from({ length: 18 }, (_, i) => ({ at: scan0 + Math.round(Math.pow(i / 18, 0.8) * 136), src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.09 })),
  ...Array.from({ length: 7 }, (_, k) => ({ at: seven + k * 4, src: A("sfx-ping.wav"), vol: 0.12 + 0.01 * k })),
  { at: W2.seven + 14, src: S("impact-soft-1.wav"), vol: 0.3 },
  { at: W2.theOne - 10, src: A("sfx-swell.wav"), vol: 0.18 },
  { at: P2.S05.offset - 16, src: A("sfx-whoosh.wav"), vol: 0.36 },
  // S05
  { at: W2.wait + 18, src: S("impact-soft-2.wav"), vol: 0.35 },
  { at: W2.aliens - 2, src: S("click-firm-1.wav"), vol: 0.4 },
  { at: W2.aliens + 4, src: S("pop-2.wav"), vol: 0.3 },
  { at: W2.maybe + 8, src: S("tick-1.wav"), vol: 0.35 },
  { at: W2.probably + 8, src: S("tick-2.wav"), vol: 0.35 },
  { at: card[0], src: S("pop-1.wav"), vol: 0.3 },
  { at: card[1], src: S("pop-2.wav"), vol: 0.3 },
  { at: card[2], src: S("pop-1.wav"), vol: 0.3 },
  { at: W2.thats + 6, src: S("impact-soft-1.wav"), vol: 0.3 },
  { at: W2.stranger, src: A("sfx-chime.wav"), vol: 0.14 },
  { at: P2.S06.offset - 12, src: A("sfx-whoosh.wav"), vol: 0.36 },
  // S06
  { at: W2.so + 4, src: S("pop-1.wav"), vol: 0.28 },
  { at: W2.radio - 6, src: A("sfx-whoosh.wav"), vol: 0.2 },
  { at: W2.radio + 6, src: A("sfx-boom.wav"), vol: 0.42 },
  { at: W2.radio + 6, src: S("impact-soft-2.wav"), vol: 0.35 },
  { at: W2.point, src: A("sfx-servo.wav"), vol: 0.22 },
  { at: W2.listen - 6, src: A("sfx-static.wav"), vol: 0.1, len: 330 },
  { at: W2.weve, src: A("sfx-whoosh.wav"), vol: 0.22 },
  { at: W2.y1960 - 4, src: S("tick-1.wav"), vol: 0.25 },
  { at: W2.but2 - 4, src: S("click-firm-1.wav"), vol: 0.4 },
  { at: W2.catch, src: A("sfx-swell.wav"), vol: 0.16 },
  { at: W2.toUs - 8, src: A("sfx-ping.wav"), vol: 0.08 },
  { at: W2.sending + 1, src: A("sfx-switch.wav"), vol: 0.35 },
  { at: W2.right + 4, src: S("tick-2.wav"), vol: 0.3 },
];

export const Part2Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P2.start + P2.total;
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
      <Sequence from={P2.start} layout="none" name="music-p2">
        <Audio src={A("music-p2.wav")} volume={(f) => 0.42 - 0.24 * (duck[f + P2.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx2-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
