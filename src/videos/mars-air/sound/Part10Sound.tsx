/** Mars Air · Part 10 sound cues (the storm, batteries three ways, air loans). */
import React from "react";
import type { Timeline } from "../../../components/hybrid-kit";
import { P10, W10 as W } from "../cues";
import { A, Mix, S, WS, type Cue } from "./Mix";
import { rollCues } from "./Part5Sound";

const WIND = [25036, 25390, 25744, 26098, 26740, 27094, 27448];
const CUES: Cue[] = [
  { at: 24680, src: A("sfx-wind.wav"), vol: 0.3, len: 200 },
  { at: 24722, src: A("sfx-slam.wav"), vol: 0.46 },
  { at: W.o25 - 4, src: WS("sfx-rail.wav"), vol: 0.18, len: 40 },
  { at: W.roll1 - 12, src: A("sfx-giantroll.wav"), vol: 0.75, len: 66 },
  { at: W.n13 + 4, src: A("sfx-disaster.wav"), vol: 0.26 },
  { at: 24900, src: A("sfx-dustwall.wav"), vol: 0.72 },
  { at: 25034, src: A("sfx-strike.wav"), vol: 0.34 },
  ...WIND.map((at) => ({ at, src: A("sfx-wind.wav"), vol: at < 25300 ? 0.36 : 0.2, len: 354 })),
  ...Array.from({ length: 12 }, (_, i) => ({ at: 25054 + i * 4, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.14 })),
  { at: W.days, src: A("sfx-slam.wav"), vol: 0.46 },
  { at: 25214, src: WS("sfx-whoosh.wav"), vol: 0.24 },
  { at: W.drops - 22, src: A("sfx-paneldrop.wav"), vol: 0.4 },
  { at: W.n90, src: A("sfx-slam.wav"), vol: 0.52 },
  { at: 25382, src: A("sfx-fly.wav"), vol: 0.34 },
  ...[0, 1, 2, 3].map((i) => ({ at: 25406 + i * 6, src: S("pop-2.wav"), vol: 0.2 })),
  { at: W.less - 20, src: A("sfx-drain.wav"), vol: 0.34 },
  // Cinder
  { at: 25572, src: A("sfx-fly.wav"), vol: 0.34 },
  { at: W.robots - 8, src: A("sfx-cells.wav"), vol: 0.5 },
  { at: W.robots, src: A("sfx-spiders.wav"), vol: 0.22 },
  { at: W.batteries + 4, src: A("sfx-on.wav"), vol: 0.34 },
  // Juniper
  { at: 25990, src: A("sfx-fly.wav"), vol: 0.34 },
  { at: W.build - 16, src: A("sfx-cells.wav"), vol: 0.34, len: 70 },
  ...rollCues(26140, W.o50 - 4, W.roll2 - 28, W.n59 + 4, false),
  { at: W.n59 + 10, src: A("sfx-shortout.wav"), vol: 0.5 },
  { at: W.remember - 2, src: S("pop-1.wav"), vol: 0.3 },
  { at: W.that - 8, src: S("pop-2.wav"), vol: 0.2 },
  { at: 26410, src: WS("sfx-whoosh.wav"), vol: 0.24 },
  ...[26490, 26580].map((at) => ({ at, src: A("sfx-breath.wav"), vol: 0.2 })),
  { at: W.losing - 6, src: S("pop-1.wav"), vol: 0.2 },
  // Ledger
  { at: 26706, src: A("sfx-fly.wav"), vol: 0.36 },
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ at: W.borrow - 4 + i * 17, src: A("sfx-loan.wav"), vol: 0.3 })),
  ...[0, 1, 2].map((i) => ({ at: W.build2 + i * 15, src: A("sfx-slam.wav"), vol: 0.3 })),
  { at: W.machinesEnd, src: A("sfx-machines.wav"), vol: 0.24, len: 80 },
  ...rollCues(27166, 27182, W.roll3 - 26, W.n8 + 2),
  { at: W.n8 + 10, src: A("sfx-cash.wav"), vol: 0.28 },
  { at: 27318, src: WS("sfx-whoosh.wav"), vol: 0.26 },
  ...rollCues(27376, 27392, W.roll4 - 28, W.n77 + 4, false),
  { at: W.n77 + 10, src: A("sfx-shortout.wav"), vol: 0.66 },
  { at: W.n77 + 14, src: A("sfx-off.wav"), vol: 0.34 },
];

export const Part10Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <Mix timeline={timeline} part={P10} music="music-p10.wav" cues={CUES} trim={[[24680, 1.4], [24800, 1.3], [24990, 1.0], [25060, 1.3], [25330, 1.2], [25600, 1.25], [26010, 1.5], [26310, 1.4], [26440, 1.5], [26840, 1.25], [27290, 1.1], [27400, 1.4], [27500, 1.0], [27560, 1.1]]} />
);
