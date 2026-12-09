/**
 * Part 14 sound: "Probe Launched" music bed (ducked under the voice) + subtle SFX on story beats.
 * Rendered inside a Sequence shifted by −P14.start, so every frame here is GLOBAL.
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { W14, P14 } from "../cues";

const A = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const CUES: Cue[] = [
  // S47 tail → S48 · her lab, the toy probe
  { at: P14.S48.offset - 6, src: A("sfx-whoosh.wav"), vol: 0.08 },
  { at: W14.check - 4, src: A("sfx-tink.wav"), vol: 0.05 },
  { at: W14.okay - 6, src: S("click-firm-1.wav"), vol: 0.05 },
  { at: W14.probe + 4, src: A("sfx-whoosh.wav"), vol: 0.14 },
  { at: W14.launched - 2, src: A("sfx-riser.wav"), vol: 0.04 },
  { at: W14.launched + 6, src: S("pop-2.wav"), vol: 0.05 },
  { at: W14.coming, src: A("sfx-wind.wav"), vol: 0.035 },
  { at: P14.S49.offset - 6, src: A("sfx-whoosh.wav"), vol: 0.12 },
  // S49 · the fly-by
  { at: P14.S49.offset + 4, src: A("sfx-hum.wav"), vol: 0.045 },
  { at: W14.pass - 4, src: S("impact-soft-1.wav"), vol: 0.05 },
  { at: W14.star, src: A("sfx-whoosh.wav"), vol: 0.06 },
  ...[W14.small, W14.red, W14.calm].map((at) => ({ at: at - 4, src: A("sfx-beep.wav"), vol: 0.035 })),
  { at: W14.no - 6, src: A("sfx-scan.wav"), vol: 0.06 },
  { at: W14.mirrors - 4, src: A("sfx-buzzer.wav"), vol: 0.025 },
  { at: W14.swarm - 4, src: A("sfx-buzzer.wav"), vol: 0.025 },
  { at: P14.S50.offset - 4, src: A("sfx-whoosh.wav"), vol: 0.14 },
  // S50 · look past it · crash zoom · infrared
  { at: W14.look - 4, src: A("sfx-servo.wav"), vol: 0.05 },
  { at: W14.there2 - 6, src: A("sfx-ping.wav"), vol: 0.05 },
  { at: W14.there2 - 4, src: S("click-firm-1.wav"), vol: 0.06 },
  { at: W14.far - 6, src: A("sfx-riser.wav"), vol: 0.06 },
  { at: W14.galaxy - 6, src: S("impact-soft-2.wav"), vol: 0.07 },
  { at: W14.infrared - 10, src: A("sfx-switch.wav"), vol: 0.08 },
  { at: W14.infrared - 4, src: A("sfx-swell.wav"), vol: 0.07 },
  { at: P14.S51.offset - 2, src: A("sfx-whoosh.wav"), vol: 0.08 },
  // S51 · not aliens · the bite
  { at: W14.not - 4, src: A("sfx-stamp.wav"), vol: 0.06 },
  { at: W14.far2 - 6, src: S("pop-1.wav"), vol: 0.05 },
  { at: W14.galaxy2End + 2, src: S("pop-2.wav"), vol: 0.07 },
  { at: W14.galaxy2End + 3, src: S("impact-soft-1.wav"), vol: 0.05 },
  { at: P14.S52.offset - 2, src: A("sfx-whoosh.wav"), vol: 0.13 },
  // S52 · radio telescopes
  { at: P14.S52.offset + 6, src: A("sfx-wind.wav"), vol: 0.04 },
  ...[0, 1, 2, 3].map((k) => ({ at: W14.radio - 8 + k * 10, src: A("sfx-servo.wav"), vol: 0.035 })),
  { at: W14.trip - 8, src: A("sfx-ping.wav"), vol: 0.035 },
  { at: P14.S53.offset - 8, src: A("sfx-whoosh.wav"), vol: 0.1 },
  // S53 · radio source · jets · papers · several more
  { at: W14.g2 - 4, src: S("pop-1.wav"), vol: 0.05 },
  { at: W14.radio2 - 6, src: A("sfx-scan.wav"), vol: 0.05 },
  { at: W14.right - 6, src: A("sfx-slide.wav"), vol: 0.04 },
  { at: W14.distant - 4, src: A("sfx-swell.wav"), vol: 0.05 },
  { at: W14.active - 4, src: A("sfx-hum.wav"), vol: 0.05 },
  { at: W14.active - 2, src: S("impact-soft-2.wav"), vol: 0.06 },
  { at: W14.papers - 14, src: A("sfx-whoosh.wav"), vol: 0.09 },
  { at: W14.y2025 - 6, src: A("sfx-paper.wav"), vol: 0.08 },
  { at: W14.y2025 - 2, src: S("impact-soft-1.wav"), vol: 0.05 },
  { at: W14.y2026 - 6, src: A("sfx-paper.wav"), vol: 0.08 },
  { at: W14.y2026 - 2, src: S("impact-soft-1.wav"), vol: 0.05 },
  ...[0, 1, 2].map((k) => ({ at: W14.found + 6 + k * 46, src: A("sfx-marker.wav"), vol: 0.05 })),
  ...[0, 1, 2].map((k) => ({ at: W14.found + 26 + k * 46, src: S(k % 2 ? "pop-2.wav" : "pop-1.wav"), vol: 0.05 })),
];

export const Part14Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P14.start + P14.total;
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
      <Sequence from={P14.start} layout="none" name="music-p14">
        <Audio src={A("music-p14.wav")} volume={(f) => 0.42 - 0.24 * (duck[f + P14.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx14-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
