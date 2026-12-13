/**
 * Ask AI · Part 7 sound: finishing school to the end screen. Music cue (ducked under the voice)
 * + subtle SFX. Every frame here is GLOBAL (Part 7 starts at 15770).
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { P7, W7 } from "../cues";

const A = (f: string) => staticFile(`ask-ai/audio/${f}`);
const WS = (f: string) => staticFile(`warm-stars/audio/${f}`);
const OO = (f: string) => staticFile(`only-one/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const CUES: Cue[] = [
  // transitions
  ...[P7.S23.offset, P7.S24.offset, P7.S25.offset, P7.S26.offset, P7.S27.offset, P7.S28.offset, P7.S29.offset, P7.S30.offset, P7.S31.offset, P7.S32.offset, P7.S33.offset, P7.S34.offset, P7.S35.offset, P7.S36.offset, P7.S37.offset].map((f) => ({ at: f - 4, src: WS("sfx-whoosh.wav"), vol: 0.2 })),
  // finishing school
  { at: W7.finishing - 6, src: S("pop-1.wav"), vol: 0.12 },
  ...Array.from({ length: 6 }, (_, i) => ({ at: W7.rate - 6 + i * 5 + 8, src: S("impact-soft-2.wav"), vol: 0.1 })),
  { at: W7.nudged - 6, src: WS("sfx-servo.wav"), vol: 0.1 },
  { at: W7.toward - 4, src: WS("sfx-slide.wav"), vol: 0.14 },
  { at: W7.helpful - 2, src: WS("sfx-tink.wav"), vol: 0.1 },
  { at: W7.polite - 2, src: WS("sfx-tink.wav"), vol: 0.1 },
  { at: W7.rambling - 6, src: WS("sfx-paper.wav"), vol: 0.16 },
  // her: phone suggestions
  ...[0, 1, 2].map((i) => ({ at: W7.herFancy - 6 + i * 5, src: S("pop-2.wav"), vol: 0.08 })),
  // leaderboard
  { at: W7.inAWay - 4, src: S("pop-1.wav"), vol: 0.12 },
  { at: W7.watch - 6, src: WS("sfx-stamp.wav"), vol: 0.22 },
  { at: W7.after - 6, src: WS("sfx-riser.wav"), vol: 0.08 },
  { at: W7.layer + 4, src: WS("sfx-ding.wav"), vol: 0.1 },
  { at: W7.score - 6, src: OO("sfx-zap.wav"), vol: 0.08 },
  { at: W7.every - 4, src: OO("sfx-splitflap.wav"), vol: 0.1, len: 260 },
  { at: W7.the - 6, src: S("impact-soft-1.wav"), vol: 0.18 },
  { at: W7.sunlight - 6, src: S("impact-soft-2.wav"), vol: 0.14 },
  { at: W7.because - 6, src: S("impact-soft-2.wav"), vol: 0.12 },
  { at: W7.way - 6, src: WS("sfx-whoosh.wav"), vol: 0.16 },
  { at: W7.banana - 6, src: OO("sfx-squish.wav"), vol: 0.14 },
  // dice
  { at: W7.top - 8, src: S("pop-2.wav"), vol: 0.1 },
  { at: W7.temperature - 6, src: OO("sfx-fizzle.wav"), vol: 0.08 },
  { at: W7.roll - 14, src: OO("sfx-roll.wav"), vol: 0.16 },
  { at: W7.dice + 16, src: OO("sfx-clack.wav"), vol: 0.16 },
  { at: W7.dice + 18, src: WS("sfx-ping.wav"), vol: 0.08 },
  { at: W7.two - 10, src: WS("sfx-slide.wav"), vol: 0.12 },
  // the loop
  { at: W7.end - 26, src: WS("sfx-whoosh.wav"), vol: 0.1 },
  { at: W7.end, src: S("impact-soft-1.wav"), vol: 0.16 },
  { at: W7.whole - 6, src: WS("sfx-servo.wav"), vol: 0.1 },
  { at: W7.word - 22, src: WS("sfx-whoosh.wav"), vol: 0.1 },
  { at: W7.word + 4, src: S("impact-soft-1.wav"), vol: 0.16 },
  { at: W7.looks - 6, src: OO("sfx-shimmer.wav"), vol: 0.1 },
  { at: W7.how - 6, src: S("pop-1.wav"), vol: 0.1 },
  ...Array.from({ length: 24 }, (_, i) => ({ at: 19640 + Math.round(i * 14 * Math.pow(0.95, i)), src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.05 })),
  { at: W7.n650 - 6, src: WS("sfx-ding.wav"), vol: 0.12 },
  // her: make things up
  { at: W7.herMake - 4, src: S("pop-2.wav"), vol: 0.1 },
  // invented
  { at: W7.likely - 6, src: WS("sfx-servo.wav"), vol: 0.08 },
  { at: W7.match - 2, src: WS("sfx-tink.wav"), vol: 0.1 },
  { at: W7.dont - 4, src: WS("sfx-buzzer.wav"), vol: 0.07 },
  { at: W7.smooth - 8, src: WS("sfx-slide.wav"), vol: 0.14 },
  ...Array.from({ length: 6 }, (_, i) => ({ at: W7.confident - 8 + i * 4, src: S("pop-1.wav"), vol: 0.06 })),
  { at: W7.completely - 2, src: WS("sfx-stamp.wav"), vol: 0.26 },
  // recap
  ...Array.from({ length: 6 }, (_, i) => ({ at: W7.so - 10 + i * 6, src: WS("sfx-tink.wav"), vol: 0.06 })),
  { at: W7.no - 4, src: WS("sfx-stamp.wav"), vol: 0.24 },
  { at: W7.atLeast - 4, src: OO("sfx-neon.wav"), vol: 0.1 },
  // microscope
  { at: W7.then3 - 4, src: S("impact-soft-2.wav"), vol: 0.16 },
  ...Array.from({ length: 6 }, (_, i) => ({ at: W7.researchers - 4 + i * 7, src: WS("sfx-clang.wav"), vol: 0.06 })),
  { at: W7.microscope - 8, src: WS("sfx-stamp.wav"), vol: 0.2 },
  { at: W7.shows - 8, src: OO("sfx-holo.wav"), vol: 0.1 },
  { at: W7.asked - 8, src: WS("sfx-slide.wav"), vol: 0.12 },
  ...Array.from({ length: 9 }, (_, i) => ({ at: W7.firstLine - 8 + Math.round(i * 13), src: WS("sfx-key.wav"), vol: 0.08 })),
  { at: W7.rabbit - 6, src: WS("sfx-swell.wav"), vol: 0.14 },
  { at: W7.picked - 4, src: S("pop-2.wav"), vol: 0.1 },
  ...Array.from({ length: 6 }, (_, i) => ({ at: W7.wroteLine - 6 + i * 13, src: WS("sfx-key.wav"), vol: 0.07 })),
  { at: W7.rabbitOff - 2, src: WS("sfx-switch.wav"), vol: 0.2 },
  ...Array.from({ length: 6 }, (_, i) => ({ at: W7.newLine - 8 + i * 13, src: WS("sfx-key.wav"), vol: 0.07 })),
  { at: W7.habit - 14, src: WS("sfx-chime.wav"), vol: 0.1 },
  // Dallas
  { at: W7.ask - 8, src: WS("sfx-slide.wav"), vol: 0.12 },
  ...[W7.dallas, W7.texas, W7.austin].map((f) => ({ at: f + 2, src: S("impact-soft-1.wav"), vol: 0.14 })),
  ...[W7.texas, W7.austin].map((f) => ({ at: f - 22, src: WS("sfx-whoosh.wav"), vol: 0.06 })),
  // two paths
  { at: W7.adds2 - 8, src: S("impact-soft-2.wav"), vol: 0.16 },
  { at: W7.paths - 10, src: OO("sfx-hiss.wav"), vol: 0.06 },
  { at: W7.meet - 4, src: WS("sfx-ding.wav"), vol: 0.14 },
  { at: W7.howDid - 8, src: S("pop-1.wav"), vol: 0.1 },
  { at: W7.describes - 6, src: WS("sfx-marker.wav"), vol: 0.1 },
  { at: W7.notWhat - 4, src: WS("sfx-stamp.wav"), vol: 0.24 },
  // neither do you
  { at: W7.neurons - 10, src: OO("sfx-strobe.wav"), vol: 0.06 },
  { at: W7.justGet - 6, src: S("pop-2.wav"), vol: 0.1 },
  { at: W7.story - 8, src: S("pop-1.wav"), vol: 0.1 },
  ...[W7.grammar, W7.rhyme2, W7.planning].map((f) => ({ at: f - 2, src: WS("sfx-stamp.wav"), vol: 0.14 })),
  // understanding
  { at: W7.engineers - 6, src: S("impact-soft-2.wav"), vol: 0.14 },
  { at: W7.fed - 8, src: WS("sfx-flutter.wav"), vol: 0.12 },
  { at: W7.builtSomething - 10, src: WS("sfx-swell.wav"), vol: 0.14 },
  { at: W7.still - 10, src: WS("sfx-whoosh.wav"), vol: 0.12 },
  // end
  { at: W7.chips - 10, src: OO("sfx-hum.wav"), vol: 0.08, len: 200 },
  { at: W7.printed - 6, src: OO("sfx-zap.wav"), vol: 0.08 },
  { at: W7.thatStory - 6, src: WS("sfx-whoosh.wav"), vol: 0.14 },
  { at: W7.rightHere - 4, src: WS("sfx-chime.wav"), vol: 0.12 },
];

export const Part7Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P7.start + P7.total;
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
