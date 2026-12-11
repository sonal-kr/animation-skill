/**
 * Only One · Part 7 sound: music-p7 (ducked under the voice) + subtle SFX on story beats. GLOBAL frames.
 * music-p7 opens on Part 6's unresolved G sus4 and resolves it on "The laser".
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { P7, W7 } from "../cues";

const A = (f: string) => staticFile(`only-one/audio/${f}`);
const WS = (f: string) => staticFile(`warm-stars/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const S24 = P7.S24.offset, S25 = P7.S25.offset, S26 = P7.S26.offset;

const CUES: Cue[] = [
  // S23 · the clean room → the sub-fab
  { at: P7.start, src: A("sfx-strobe.wav"), vol: 0.04, len: 180 },
  { at: P7.start + 10, src: WS("sfx-slide.wav"), vol: 0.06 },
  { at: W7.laser - 10, src: WS("sfx-scan.wav"), vol: 0.07 },
  { at: W7.laser - 8, src: WS("sfx-servo.wav"), vol: 0.12 },
  { at: W7.german - 24, src: A("sfx-hum.wav"), vol: 0.07, len: 300 },
  { at: W7.german - 4, src: S("tick-1.wav"), vol: 0.06 },
  { at: W7.trumpf - 6, src: S("pop-1.wav"), vol: 0.1 },
  { at: W7.trumpf - 4, src: WS("sfx-tink.wav"), vol: 0.06 },
  { at: W7.light - 8, src: WS("sfx-servo.wav"), vol: 0.08 },
  { at: W7.source - 4, src: S("tick-1.wav"), vol: 0.06 },
  { at: W7.cymer - 4, src: S("pop-1.wav"), vol: 0.1 },
  { at: W7.cymer - 2, src: WS("sfx-tink.wav"), vol: 0.06 },
  ...Array.from({ length: 6 }, (_, k) => ({ at: W7.san - 4 + k * 7, src: WS("sfx-key.wav"), vol: 0.035 })),
  { at: S24 - 6, src: WS("sfx-whoosh.wav"), vol: 0.28 },
  // S24 · dusk aerial, the synchrotron, the pitch
  { at: S24, src: WS("sfx-wind.wav"), vol: 0.08, len: 420 },
  { at: W7.make - 14, src: A("sfx-orbit.wav"), vol: 0.07, len: 300 },
  { at: W7.lightLike - 6, src: A("sfx-shimmer.wav"), vol: 0.06 },
  { at: W7.particle - 4, src: S("pop-2.wav"), vol: 0.07 },
  { at: W7.football - 26, src: WS("sfx-slide.wav"), vol: 0.06 },
  { at: W7.football - 1, src: A("sfx-thunk.wav"), vol: 0.22 },
  { at: W7.field - 4, src: A("sfx-whistle.wav"), vol: 0.06 },
  { at: S25 - 22, src: WS("sfx-swell.wav"), vol: 0.08 },
  // S25 · tin everywhere, the time-lapse
  { at: S25 + 4, src: A("sfx-sizzle.wav"), vol: 0.04, len: 150 },
  { at: S25 + 56, src: WS("sfx-tink.wav"), vol: 0.06 },
  { at: S25 + 81, src: WS("sfx-tink.wav"), vol: 0.04 },
  { at: W7.n50000 - 8, src: A("sfx-spray.wav"), vol: 0.1, len: 300 },
  { at: W7.n50000 - 4, src: S("pop-1.wav"), vol: 0.06 },
  { at: W7.everywhere - 4, src: A("sfx-spray.wav"), vol: 0.07, len: 300 },
  { at: W7.coat - 14, src: A("sfx-clockspin.wav"), vol: 0.12 },
  { at: W7.mirror - 4, src: A("sfx-clockspin.wav"), vol: 0.1 },
  { at: W7.within, src: A("sfx-fizzle.wav"), vol: 0.1 },
  { at: W7.hours + 8, src: WS("sfx-stamp.wav"), vol: 0.16 },
  { at: S26 - 8, src: WS("sfx-tape-zip.wav"), vol: 0.14 },
  { at: S26 - 6, src: WS("sfx-whoosh.wav"), vol: 0.18 },
  // S26 · hydrogen, the magnifier, the pump, back in the room
  { at: W7.flushed - 6, src: A("sfx-hiss.wav"), vol: 0.1, len: 420 },
  { at: W7.flushed + 400, src: A("sfx-hiss.wav"), vol: 0.06, len: 420 },
  { at: W7.hydrogen - 4, src: S("pop-1.wav"), vol: 0.06 },
  { at: W7.hydrogen2 - 6, src: S("pop-2.wav"), vol: 0.08 },
  ...Array.from({ length: 4 }, (_, k) => ({ at: W7.grabs - 4 + 15 * (k + 1), src: S(k % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.07 })),
  { at: W7.turns + 4, src: WS("sfx-puff.wav"), vol: 0.1 },
  { at: W7.carries, src: WS("sfx-whoosh.wav"), vol: 0.07 },
  { at: W7.pumps - 10, src: A("sfx-pump.wav"), vol: 0.12 },
  { at: W7.machine2 - 10, src: WS("sfx-swell.wav"), vol: 0.08 },
  { at: W7.constantly, src: A("sfx-strobe.wav"), vol: 0.035, len: 180 },
  { at: W7.herStar - 4, src: WS("sfx-ding.wav"), vol: 0.06 },
  { at: W7.herCleaning - 4, src: S("pop-2.wav"), vol: 0.07 },
  { at: W7.herCrew, src: WS("sfx-chime.wav"), vol: 0.05 },
];

export const Part7Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P7.start + P7.total;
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
      <Sequence from={P7.start} layout="none" name="music-p7">
        <Audio src={A("music-p7.wav")} volume={(f) => 0.44 - 0.25 * (duck[f + P7.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx7-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
