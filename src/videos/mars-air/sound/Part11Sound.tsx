/** Mars Air · Part 11 sound cues (Ledger runs dry, the colony with no AI). Sparse on purpose. */
import React from "react";
import type { Timeline } from "../../../components/hybrid-kit";
import { P11, W11 as W } from "../cues";
import { A, Mix, S, WS, type Cue } from "./Mix";
import { rollCues } from "./Part5Sound";

const CUES: Cue[] = [
  ...[27560, 27900, 28240, 28580].map((at) => ({ at, src: A("sfx-wind.wav"), vol: 0.2, len: 350 })),
  ...[28920, 29270, 29620, 29960].map((at) => ({ at, src: A("sfx-wind.wav"), vol: 0.13, len: 350 })),
  { at: 27572, src: A("sfx-fly.wav"), vol: 0.34 },
  ...Array.from({ length: 9 }, (_, i) => ({ at: 27594 + i * 5, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.13 })),
  { at: 27650, src: A("sfx-drain.wav"), vol: 0.4 },
  { at: W.dry, src: A("sfx-slam.wav"), vol: 0.46 },
  { at: 27818, src: WS("sfx-whoosh.wav"), vol: 0.26 },
  ...[27836, W.five - 26, W.five - 12, W.five + 2, W.times + 4].map((at, i) => ({ at, src: A("sfx-price.wav"), vol: 0.32 + i * 0.05 })),
  { at: W.hoping, src: A("sfx-breath.wav"), vol: 0.3 },
  { at: W.they - 4, src: A("sfx-gasp.wav"), vol: 0.5 },
  ...rollCues(28146, 28162, W.roll1 - 24, W.n65 + 4, false),
  { at: 28296, src: A("sfx-fly.wav"), vol: 0.3 },
  ...Array.from({ length: 10 }, (_, i) => ({ at: W.private + 2 + i * 10, src: A("sfx-loan.wav"), vol: 0.17 })),
  { at: W.isnt - 18, src: A("sfx-drain.wav"), vol: 0.3, len: 70 },
  { at: 28650, src: A("sfx-fly.wav"), vol: 0.22 },
  { at: 28740, src: A("sfx-thousand.wav"), vol: 0.26 },
  { at: W.people44 - 4, src: A("sfx-leaving.wav"), vol: 0.42 },
  { at: W.writes - 8, src: S("pop-1.wav"), vol: 0.14 },
  ...W.w.map((at, i) => ({ at: at - 2, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.08 })),
  { at: 29490, src: A("sfx-fly.wav"), vol: 0.34 },
  { at: W.noAi - 6, src: S("pop-1.wav"), vol: 0.2 },
  { at: W.orders - 4, src: A("sfx-horn.wav"), vol: 0.24 },
  { at: W.deep - 4, src: S("pop-2.wav"), vol: 0.2 },
  ...rollCues(29784, W.o55 - 4, W.roll2 - 28, W.n64 + 4, false),
  ...Array.from({ length: 12 }, (_, i) => ({ at: W.n12 + i * 4, src: S("click-firm-1.wav"), vol: 0.13 })),
  { at: W.people103 - 8, src: A("sfx-leaving.wav"), vol: 0.5, len: 108 },
];

export const Part11Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <Mix timeline={timeline} part={P11} music="music-p11.wav" cues={CUES} trim={[[27560, 1.4], [27780, 1.2], [28020, 1.4], [28260, 1.2], [28340, 1.4], [28690, 1.4], [29080, 1.6], [29560, 1.4], [29910, 1.2], [30080, 1.4], [30212, 1.4]]} />
);
