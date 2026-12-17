/** Mars Air · Part 19 sound cues (seven keys, the dark beacon, one word). */
import React from "react";
import type { Timeline } from "../../../components/hybrid-kit";
import { P19, W19 as W } from "../cues";
import { A, Mix, S, WS, type Cue } from "./Mix";
import { rollCues } from "./Part5Sound";

const CUES: Cue[] = [
  { at: 47162, src: A("sfx-fly.wav"), vol: 0.38 },
  { at: W.asks, src: A("sfx-key.wav"), vol: 0.34 },
  ...Array.from({ length: 12 }, (_, i) => ({ at: W.teens - 4 + i * 6, src: S("pop-2.wav"), vol: 0.13 })),
  ...rollCues(47506, W.o60 - 4, W.roll1 - 26, W.n32 + 4),
  { at: W.yes - 6, src: A("sfx-riot.wav"), vol: 0.15, len: 110 },
  { at: W.yes + 4, src: A("sfx-key.wav"), vol: 0.3 },
  ...[47782, 47808].map((at) => ({ at, src: WS("sfx-clang.wav"), vol: 0.1, len: 30 })),
  { at: W.adviser - 4, src: S("pop-1.wav"), vol: 0.22 },
  { at: 47870, src: WS("sfx-whoosh.wav"), vol: 0.24 },
  { at: W.buries, src: WS("sfx-slide.wav"), vol: 0.26, len: 70 },
  { at: 47998, src: A("sfx-vaultbolts.wav"), vol: 0.34 },
  ...Array.from({ length: 7 }, (_, i) => ({ at: W.gives + 46 + i * 6, src: S("click-firm-1.wav"), vol: 0.18 })),
  { at: 48138, src: A("sfx-fly.wav"), vol: 0.34 },
  { at: 48176, src: A("sfx-beaconturn.wav"), vol: 0.4 },
  { at: W.off - 14, src: A("sfx-lever.wav"), vol: 0.66 },
  { at: 48480, src: A("sfx-wind.wav"), vol: 0.22, len: 260 },
  ...rollCues(48548, W.o70 - 4, W.roll2 - 26, W.n87 + 4, false),
  { at: TOUCH() - 80, src: A("sfx-touchdown.wav"), vol: 0.66 },
  ...rollCues(49272, W.o35 - 4, W.roll3 - 28, W.n60 + 4, false),
  { at: 48842, src: WS("sfx-whoosh.wav"), vol: 0.2 },
  ...[W.humans - 4, W.cinder3 - 4].map((at) => ({ at, src: S("pop-1.wav"), vol: 0.24 })),
  { at: W.no, src: A("sfx-slam.wav"), vol: 0.62 },
];
function TOUCH() { return 48832; }

export const Part19Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <Mix timeline={timeline} part={P19} music="music-p19.wav" cues={CUES} trim={[[47156, 1.4], [47510, 1.4], [47650, 1.2], [47900, 1.4], [48150, 1.3], [48452, 1.2], [48560, 1.4], [48730, 1.2], [48880, 1.5], [49290, 1.4], [49480, 1.5], [49600, 1.0], [49648, 1.0]]} />
);
