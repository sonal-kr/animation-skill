/**
 * Only One · Part 16 sound: music-p16 (ducked under the voice) + subtle SFX on story beats. GLOBAL frames.
 * music-p16 resolves Part 15's G sus4 into C, walks gently under the dusk street, booms when the star is born, rings a
 * bell per mirror, adds one voice per country, runs a quickening clock through the decades, swells to a full chord on
 * "team", then settles under her line, darkens with the night and ends on G → C with a long ring-out under the end card.
 * The alignment stretches the last narrator line; its words are rescaled for the duck (the speech ends at 36942).
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { P16, W16 } from "../cues";

const A = (f: string) => staticFile(`only-one/audio/${f}`);
const WS = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const S65 = P16.S65.offset, S66 = P16.S66.offset, S67 = P16.S67.offset, S68 = P16.S68.offset;
/** as in the scenes */
const R0 = W16.bounced, R1 = W16.made + 14;
const passAt = (k: number) => R0 + ((k + 1) / 10) * (R1 - R0);
const END_LINE = 36599;
const rescale = (f: number) => (f >= END_LINE ? END_LINE + (f - END_LINE) * 0.7424 : f);

const CUES: Cue[] = [
  // S64 · the planner, the push
  { at: P16.start + 30, src: WS("sfx-swell.wav"), vol: 0.035 },
  // S65 · the street at dusk
  { at: S65, src: A("sfx-city.wav"), vol: 0.02, len: 380 },
  { at: W16.chip - 10, src: WS("sfx-scan.wav"), vol: 0.035 },
  { at: W16.chip + 2, src: WS("sfx-ping.wav"), vol: 0.03 },
  { at: W16.servers + 4, src: A("sfx-zap.wav"), vol: 0.02 },
  { at: W16.running - 4, src: A("sfx-holo.wav"), vol: 0.03 },
  ...[0, 1, 2, 3, 4, 5].map((k) => ({ at: W16.every + k * 18, src: WS("sfx-notify.wav"), vol: 0.012 })),
  { at: W16.they - 6, src: A("sfx-shimmer.wav"), vol: 0.035 },
  { at: S66 - 4, src: WS("sfx-whoosh.wav"), vol: 0.1 },
  // S66 · drop → star → mirrors → wafer
  { at: S66 + 10, src: A("sfx-plink.wav"), vol: 0.03 },
  { at: W16.born - 2, src: A("sfx-ignite.wav"), vol: 0.06 },
  { at: W16.born, src: S("impact-soft-2.wav"), vol: 0.06 },
  ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => ({ at: Math.round(passAt(k)), src: k === 4 ? S("tick-2.wav") : A("sfx-mirror.wav"), vol: k === 4 ? 0.012 : 0.016 })),
  { at: W16.landed, src: S("impact-soft-1.wav"), vol: 0.05 },
  { at: W16.within - 8, src: WS("sfx-glass.wav"), vol: 0.025 },
  { at: W16.atoms + 6, src: S("pop-1.wav"), vol: 0.025 },
  { at: W16.meant - 6, src: WS("sfx-ding.wav"), vol: 0.035 },
  // S67 · the team
  { at: S67 + 30, src: A("sfx-hum.wav"), vol: 0.018, len: 950 },
  ...[W16.dutch, W16.german, W16.american, W16.japanese, W16.korean].map((g) => ({ at: g - 4, src: S("pop-2.wav"), vol: 0.025 })),
  ...[W16.dutch, W16.american, W16.korean].map((g) => ({ at: g + 10, src: A("sfx-lights.wav"), vol: 0.02 })),
  { at: W16.decades - 6, src: A("sfx-clockspin.wav"), vol: 0.03, len: 160 },
  { at: W16.team - 3, src: WS("sfx-shutter.wav"), vol: 0.09 },
  { at: W16.team - 1, src: S("impact-soft-2.wav"), vol: 0.04 },
  { at: S68 + 6, src: WS("sfx-swell.wav"), vol: 0.035 },
  // S68 · the yard, night, the end card
  { at: S68 + 20, src: WS("sfx-wind.wav"), vol: 0.015, len: 820 },
  { at: W16.herStars - 2, src: WS("sfx-tink.wav"), vol: 0.025 },
  { at: W16.heat - 16, src: WS("sfx-chime.wav"), vol: 0.025 },
  { at: W16.that - 4, src: A("sfx-holo.wav"), vol: 0.03 },
  { at: W16.right + 4, src: S("pop-1.wav"), vol: 0.03 },
];

export const Part16Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P16.start + P16.total;
  const duck = useMemo(() => {
    const n = end + 300;
    const speaking = new Float32Array(n);
    for (const w of timeline?.words ?? []) {
      const s = Math.round(rescale(w.startFrame)), e = Math.round(rescale(w.endFrame));
      for (let f = Math.max(0, s - 6); f < Math.min(n, e + 6); f++) speaking[f] = 1;
    }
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
      <Sequence from={P16.start} layout="none" name="music-p16">
        <Audio src={A("music-p16.wav")} volume={(f) => (f + P16.start > W16.speechEnd ? 0.5 : 0.44) - 0.25 * (duck[f + P16.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx16-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
