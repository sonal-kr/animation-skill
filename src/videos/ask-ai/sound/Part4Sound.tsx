/**
 * Ask AI · Part 4 sound: the bank problem → attention → the pull → a hundred layers. Music cue (ducked under the voice)
 * + subtle SFX. Every frame here is GLOBAL (Part 4 starts at 7806).
 */
import React, { useMemo } from "react";
import { Audio, Sequence, staticFile } from "remotion";
import type { Timeline } from "../../../components/hybrid-kit";
import { P4, W4 } from "../cues";

const A = (f: string) => staticFile(`ask-ai/audio/${f}`);
const WS = (f: string) => staticFile(`warm-stars/audio/${f}`);
const OO = (f: string) => staticFile(`only-one/audio/${f}`);
const S = (f: string) => staticFile(`sfx/${f}`);

type Cue = { at: number; src: string; vol: number; len?: number };

const CUES: Cue[] = [
  // S11 hold: the problem ping, dive
  { at: W4.problem - 6, src: WS("sfx-buzzer.wav"), vol: 0.06 },
  { at: W4.problem + 2, src: S("impact-soft-1.wav"), vol: 0.22 },
  { at: P4.S12.offset - 4, src: WS("sfx-whoosh.wav"), vol: 0.26 },
  // S12: bank lands, cards, ghosts, tags, merge
  { at: W4.bank + 1, src: S("impact-soft-2.wav"), vol: 0.24 },
  { at: W4.bank + 2, src: S("pop-1.wav"), vol: 0.1 },
  { at: W4.river - 14, src: WS("sfx-slide.wav"), vol: 0.12 },
  { at: W4.river - 4, src: WS("sfx-pour.wav"), vol: 0.07 },
  { at: W4.the - 8, src: WS("sfx-slide.wav"), vol: 0.12 },
  { at: W4.money - 6, src: OO("sfx-coins.wav"), vol: 0.08 },
  { at: W4.same - 2, src: S("pop-2.wav"), vol: 0.16 },
  { at: W4.same + 6, src: S("pop-2.wav"), vol: 0.14 },
  { at: W4.token - 4, src: WS("sfx-tink.wav"), vol: 0.14 },
  { at: W4.same2 - 4, src: WS("sfx-scan.wav"), vol: 0.08 },
  { at: W4.same2 + 6, src: S("impact-soft-1.wav"), vol: 0.2 },
  { at: W4.starting - 4, src: WS("sfx-ping.wav"), vol: 0.08 },
  { at: P4.S13.offset - 6, src: WS("sfx-whoosh.wav"), vol: 0.24 },
  // S13: blocks land, eyes open, the web draws, bank asks, river answers, title
  ...Array.from({ length: 6 }, (_, i) => ({ at: W4.so - 2 + i * 5, src: S(i % 2 ? "impact-soft-2.wav" : "impact-soft-1.wav"), vol: 0.12 })),
  ...Array.from({ length: 6 }, (_, i) => ({ at: W4.look - 6 + i * 3, src: S(i % 2 ? "pop-2.wav" : "pop-1.wav"), vol: 0.06 })),
  { at: W4.every2 - 6, src: OO("sfx-shimmer.wav"), vol: 0.1 },
  { at: W4.ask - 2, src: S("pop-1.wav"), vol: 0.14 },
  ...[W4.which, W4.of, W4.you, W4.changes, W4.what].map((f) => ({ at: f - 2, src: S("tick-1.wav"), vol: 0.06 })),
  { at: W4.mean - 6, src: WS("sfx-swell.wav"), vol: 0.1 },
  { at: W4.mean - 2, src: WS("sfx-ding.wav"), vol: 0.12 },
  { at: W4.trick - 4, src: S("pop-2.wav"), vol: 0.14 },
  { at: W4.attention - 6, src: WS("sfx-stamp.wav"), vol: 0.24 },
  { at: P4.S14.offset, src: WS("sfx-whoosh.wav"), vol: 0.2 },
  // S14: river rises, tether, pull; loan rises, copy, drift; nudges
  { at: W4.if - 6, src: WS("sfx-slide.wav"), vol: 0.1 },
  { at: W4.river2 + 3, src: S("impact-soft-2.wav"), vol: 0.16 },
  { at: W4.nearby - 4, src: OO("sfx-zap.wav"), vol: 0.06 },
  { at: W4.pulled - 4, src: WS("sfx-rail.wav"), vol: 0.1 },
  { at: W4.water + 2, src: WS("sfx-pour.wav"), vol: 0.08 },
  { at: W4.water + 2, src: S("pop-1.wav"), vol: 0.12 },
  { at: W4.if2 - 6, src: WS("sfx-slide.wav"), vol: 0.1 },
  { at: W4.loan + 3, src: S("impact-soft-2.wav"), vol: 0.16 },
  { at: W4.nearby2 - 4, src: OO("sfx-zap.wav"), vol: 0.06 },
  { at: W4.it - 6, src: S("pop-2.wav"), vol: 0.12 },
  { at: W4.drifts - 4, src: WS("sfx-rail.wav"), vol: 0.1 },
  { at: W4.money2 + 2, src: OO("sfx-coins.wav"), vol: 0.08 },
  { at: W4.money2End - 4, src: S("pop-1.wav"), vol: 0.12 },
  { at: W4.every3 - 8, src: WS("sfx-whoosh.wav"), vol: 0.12 },
  { at: W4.nudges - 6, src: WS("sfx-flutter.wav"), vol: 0.12 },
  { at: P4.S15.offset - 4, src: WS("sfx-whoosh.wav"), vol: 0.24 },
  // S15: each floor, the climb, a hundred, grammar, ideas, roles, joke gauge
  ...[W4.then, W4.again, W4.again2].map((f) => ({ at: f - 8, src: WS("sfx-servo.wav"), vol: 0.1 })),
  ...[W4.then, W4.again, W4.again2].map((f) => ({ at: f + 6, src: S("click-firm-1.wav"), vol: 0.1 })),
  { at: W4.in - 6, src: WS("sfx-whoosh.wav"), vol: 0.18 },
  { at: W4.biggest - 6, src: S("pop-2.wav"), vol: 0.12 },
  { at: W4.your2 - 20, src: OO("sfx-splitflap.wav"), vol: 0.08, len: 280 },
  { at: W4.layers - 6, src: WS("sfx-ding.wav"), vol: 0.14 },
  { at: W4.early - 10, src: WS("sfx-whoosh.wav"), vol: 0.14 },
  ...Array.from({ length: 6 }, (_, i) => ({ at: W4.sortOut - 4 + i * 4, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.08 })),
  { at: W4.grammar - 2, src: WS("sfx-marker.wav"), vol: 0.1 },
  { at: W4.later - 8, src: WS("sfx-whoosh.wav"), vol: 0.14 },
  { at: W4.ideas - 6, src: WS("sfx-switch.wav"), vol: 0.14 },
  { at: W4.ideas - 4, src: WS("sfx-chime.wav"), vol: 0.1 },
  ...[W4.who, W4.did, W4.to].map((f) => ({ at: f - 4, src: S("impact-soft-1.wav"), vol: 0.12 })),
  { at: W4.whether - 6, src: S("pop-1.wav"), vol: 0.12 },
  { at: W4.joke - 6, src: WS("sfx-lever.wav"), vol: 0.1 },
];

export const Part4Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => {
  const end = P4.start + P4.total;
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
      <Sequence from={P4.start} layout="none" name="music-p4">
        <Audio src={A("music-p4.wav")} volume={(f) => 0.44 - 0.25 * (duck[f + P4.start] ?? 0)} />
      </Sequence>
      {CUES.map((c, i) => (
        <Sequence key={i} from={c.at} durationInFrames={c.len ?? 200} layout="none" name={`sfx4-${i}`}>
          <Audio src={c.src} volume={c.vol} />
        </Sequence>
      ))}
    </>
  );
};
