/** Mars Air · Part 21 sound cues (the verdict). */
import React from "react";
import type { Timeline } from "../../../components/hybrid-kit";
import { P21, W21 as W } from "../cues";
import { A, Mix, S, WS, type Cue } from "./Mix";

const CUES: Cue[] = [
  { at: 52458, src: A("sfx-fly.wav"), vol: 0.36 },
  { at: 52498, src: A("sfx-slam.wav"), vol: 0.3 },
  ...[W.lives, W.staying, W.best].map((at) => ({ at: at - 1, src: A("sfx-medal.wav"), vol: 0.44 })),
  { at: 52836, src: WS("sfx-whoosh.wav"), vol: 0.24 },
  ...[W.band - 10, W.counts + 8, W.breath - 4].map((at) => ({ at, src: A("sfx-band.wav"), vol: 0.26 })),
  { at: 52880, src: A("sfx-breath.wav"), vol: 0.22 },
  { at: 53008, src: WS("sfx-whoosh.wav"), vol: 0.22 },
  { at: W.vote - 1, src: A("sfx-slam.wav"), vol: 0.36 },
  { at: 53150, src: A("sfx-fly.wav"), vol: 0.34 },
  { at: 53178, src: A("sfx-drain.wav"), vol: 0.3 },
  { at: W.two, src: A("sfx-slam.wav"), vol: 0.36 },
  { at: W.n16, src: A("sfx-slam.wav"), vol: 0.26 },
  { at: W.handed, src: A("sfx-key.wav"), vol: 0.34 },
  { at: W.keys, src: A("sfx-slam.wav"), vol: 0.28 },
  { at: 53728, src: A("sfx-warp.wav"), vol: 0.5 },
  ...[W.prediction - 18, W.judgment + 2, W.one + 2].map((at) => ({ at, src: WS("sfx-whoosh.wav"), vol: 0.2 })),
  ...Array.from({ length: 5 }, (_, i) => ({ at: W.odds + i * 19, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.16 })),
  { at: 54096, src: A("sfx-roll1.wav"), vol: 0.5 },
  { at: 54300, src: A("sfx-warp.wav"), vol: 0.5 },
  { at: 54348, src: A("sfx-pumping.wav"), vol: 0.28, len: 90 },
  ...[0, 1, 2, 3].map((i) => ({ at: W.every3 - 4 + i * 11, src: S("pop-1.wav"), vol: 0.2 })),
  { at: 54562, src: WS("sfx-whoosh.wav"), vol: 0.24 },
  { at: 54576, src: A("sfx-key.wav"), vol: 0.4 },
  ...[0, 1, 2, 3].map((i) => ({ at: W.deciding - 12 + i * 12, src: WS("sfx-servo.wav"), vol: 0.1, len: 30 })),
  { at: W.who, src: A("sfx-slam.wav"), vol: 0.44 },
];

export const Part21Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <Mix timeline={timeline} part={P21} music="music-p21.wav" cues={CUES} trim={[[52452, 1.3], [52850, 1.4], [53180, 1.5], [53580, 1.3], [53760, 1.4], [54100, 1.2], [54340, 1.25], [54600, 1.4], [54792, 1.3]]} />
);
