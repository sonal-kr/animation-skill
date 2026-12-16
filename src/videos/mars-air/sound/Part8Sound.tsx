/** Mars Air · Part 8 sound cues (the twelve, the sealed module, two days of air). */
import React from "react";
import type { Timeline } from "../../../components/hybrid-kit";
import { P8, W8 as W } from "../cues";
import { A, Mix, S, WS, type Cue } from "./Mix";
import { rollCues } from "./Part5Sound";

const SLAM = W.n82 + 12;
const CUES: Cue[] = [
  { at: 19160, src: A("sfx-fly.wav"), vol: 0.3 },
  ...Array.from({ length: 14 }, (_, i) => ({ at: 19166 + i * 5, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.1 })),
  { at: W.cut - 4, src: A("sfx-cutters.wav"), vol: 0.3 },
  { at: W.cut + 74, src: A("sfx-cutters.wav"), vol: 0.22 },
  ...rollCues(19382, W.o25 - 4, W.roll1 - 28, W.n82 + 4, false),
  { at: SLAM, src: A("sfx-armour.wav"), vol: 0.62 },
  { at: SLAM + 24, src: A("sfx-floods.wav"), vol: 0.44 },
  { at: W.cinder - 4, src: A("sfx-visor-c.wav"), vol: 0.36 },
  { at: W.diary - 8, src: S("pop-1.wav"), vol: 0.2 },
  ...W.w.map((at, i) => ({ at: at - 2, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.1 })),
  ...Array.from({ length: 6 }, (_, i) => ({ at: W.w[1] + i * 6, src: S("click-firm-1.wav"), vol: 0.14 })),
  { at: W.doesnt, src: WS("sfx-switch.wav"), vol: 0.2 },
  { at: 20250, src: A("sfx-fly.wav"), vol: 0.34 },
  // sealed
  { at: W.seals - 12, src: WS("sfx-whoosh.wav"), vol: 0.26 },
  { at: W.seals + 4, src: A("sfx-seal.wav"), vol: 0.66 },
  { at: W.plenty - 6, src: A("sfx-breath.wav"), vol: 0.3 },
  ...[0, 1, 2, 3, 4].map((i) => ({ at: W.nothing - 4 + i * 6, src: S("pop-2.wav"), vol: 0.15 })),
  // the mine
  { at: 20652, src: A("sfx-fly.wav"), vol: 0.38 },
  { at: 20736, src: A("sfx-icedrill.wav"), vol: 0.32, len: 84 },
  { at: W.fails + 3, src: A("sfx-drilldie.wav"), vol: 0.56 },
  ...rollCues(20862, W.o40 - 4, W.roll2 - 28, W.n45 + 6, false),
  ...[0, 1, 2, 3, 4].map((i) => ({ at: W.five - 6 + i * 5, src: S("click-firm-1.wav"), vol: 0.18 })),
  { at: W.short - 5, src: S("pop-1.wav"), vol: 0.2 },
  // two days
  { at: 21146, src: A("sfx-fly.wav"), vol: 0.34 },
  { at: W.month9 - 10, src: A("sfx-slam.wav"), vol: 0.4 },
  { at: 21206, src: A("sfx-drain.wav"), vol: 0.4 },
  ...Array.from({ length: 18 }, (_, i) => ({ at: 21214 + i * 7, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.13 })),
  { at: W.kg + 30, src: A("sfx-slam.wav"), vol: 0.42 },
  { at: 21442, src: WS("sfx-whoosh.wav"), vol: 0.26 },
  { at: 21470, src: A("sfx-thousand.wav"), vol: 0.4 },
  { at: W.two, src: A("sfx-slam.wav"), vol: 0.56 },
  { at: 21606, src: A("sfx-fly.wav"), vol: 0.4 },
  { at: 21668, src: WS("sfx-whoosh.wav"), vol: 0.22 },
  { at: 21738, src: A("sfx-sit.wav"), vol: 0.5 },
];

export const Part8Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <Mix timeline={timeline} part={P8} music="music-p8.wav" cues={CUES} trim={[[19152, 1.5], [19400, 1.5], [19560, 1.1], [19620, 1.4], [20240, 1.5], [20340, 1.2], [20500, 1.6], [20680, 1.4], [20860, 1.5], [21170, 1.3], [21560, 1.1], [21660, 1.4], [21772, 1.4]]} />
);
