/** Mars Air · Part 7 sound cues (the question, TURN 2, ice rights, wristbands). */
import React from "react";
import type { Timeline } from "../../../components/hybrid-kit";
import { P7, W7 as W } from "../cues";
import { A, Mix, S, WS, type Cue } from "./Mix";
import { rollCues } from "./Part5Sound";

const CUES: Cue[] = [
  { at: 16640, src: A("sfx-pumping.wav"), vol: 0.26, len: 70 },
  { at: W.writes - 14, src: S("pop-1.wav"), vol: 0.2 },
  ...W.w.map((at, i) => ({ at: at - 2, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.1 })),
  { at: 17012, src: A("sfx-fly.wav"), vol: 0.36 },
  { at: 17020, src: A("sfx-swarm-rise.wav"), vol: 0.5 },
  { at: 17098, src: A("sfx-swarm-rise.wav"), vol: 0.46, len: 60 },
  { at: W.two, src: A("sfx-slam.wav"), vol: 0.5 },
  { at: 17172, src: A("sfx-fly.wav"), vol: 0.4 },
  // the ice and the deal
  { at: 17212, src: A("sfx-icedrill.wav"), vol: 0.3 },
  { at: 17340, src: A("sfx-icedrill.wav"), vol: 0.14 },
  { at: W.ice, src: S("pop-1.wav"), vol: 0.22 },
  { at: W.company - 6, src: S("pop-2.wav"), vol: 0.24 },
  { at: 17364, src: WS("sfx-whoosh.wav"), vol: 0.26 },
  { at: 17405, src: A("sfx-cash.wav"), vol: 0.3 },
  { at: W.supply - 8, src: A("sfx-fly.wav"), vol: 0.3 },
  { at: W.carry, src: A("sfx-crates.wav"), vol: 0.44 },
  { at: W.n400, src: A("sfx-slam.wav"), vol: 0.42 },
  { at: W.machines - 22, src: S("pop-1.wav"), vol: 0.18 },
  ...rollCues(17766, W.o60 - 4, W.roll1 - 26, W.n7 + 4),
  { at: W.win1 - 2, src: A("sfx-cash.wav"), vol: 0.26 },
  { at: 18062, src: WS("sfx-whoosh.wav"), vol: 0.26 },
  ...Array.from({ length: 13 }, (_, i) => ({ at: 18068 + i * 7, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.14 })),
  { at: W.month - 2, src: A("sfx-slam.wav"), vol: 0.42 },
  // Cinder's block
  { at: 18238, src: A("sfx-fly.wav"), vol: 0.36 },
  { at: W.hands - 12, src: WS("sfx-servo.wav"), vol: 0.14, len: 50 },
  ...[0, 1, 2, 3, 4].map((i) => ({ at: 18326 + i * 8, src: A("sfx-band.wav"), vol: 0.34 })),
  ...[18398, 18432, 18466].map((at) => ({ at, src: A("sfx-breath.wav"), vol: 0.22 })),
  { at: W.gyms + 2, src: A("sfx-gate.wav"), vol: 0.56 },
  { at: W.locked - 4, src: A("sfx-clamp.wav"), vol: 0.4 },
  ...Array.from({ length: 9 }, (_, i) => ({ at: W.sleep + 10 + i * 5, src: WS("sfx-slide.wav"), vol: 0.12, len: 18 })),
  { at: 18666, src: WS("sfx-switch.wav"), vol: 0.2 },
  ...rollCues(18688, W.o65 - 4, W.roll2 - 26, W.n4 + 4),
  { at: 18950, src: WS("sfx-whoosh.wav"), vol: 0.28 },
  { at: 18968, src: A("sfx-thousand.wav"), vol: 0.5 },
  { at: W.n20, src: A("sfx-slam.wav"), vol: 0.5 },
  { at: W.less - 4, src: S("pop-1.wav"), vol: 0.2 },
];

export const Part7Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <Mix timeline={timeline} part={P7} music="music-p7.wav" cues={CUES} trim={[[16640, 1.4], [17000, 1.5], [17130, 1.1], [17220, 1.3], [17900, 1.15], [18080, 1.5], [18280, 1.25], [18400, 1.5], [18520, 1.25], [18850, 1.1], [19000, 1.3], [19152, 1.3]]} />
);
