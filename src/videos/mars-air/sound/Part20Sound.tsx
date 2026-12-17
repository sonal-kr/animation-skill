/** Mars Air · Part 20 sound cues (the three tests). */
import React from "react";
import type { Timeline } from "../../../components/hybrid-kit";
import { P20, W20 as W } from "../cues";
import { A, Mix, S, WS, type Cue } from "./Mix";

const CUES: Cue[] = [
  { at: 49656, src: A("sfx-fly.wav"), vol: 0.42 },
  { at: W.n52, src: A("sfx-slam.wav"), vol: 0.5 },
  ...[W.tests - 36, W.two - 22, W.three - 22].map((at) => ({ at, src: A("sfx-swarm-rise.wav"), vol: 0.44 })),
  ...[W.one - 8, W.two - 4, W.three - 8].map((at) => ({ at, src: S("pop-1.wav"), vol: 0.24 })),
  ...[0, 1, 2, 3].map((i) => ({ at: 49938 + i * 6, src: S("pop-2.wav"), vol: 0.2 })),
  { at: W.make - 56, src: A("sfx-pumping.wav"), vol: 0.34 },
  ...[0, 1, 2].map((i) => ({ at: W.breathe - 6 + i * 9, src: S("pop-1.wav"), vol: 0.2 })),
  { at: W.humans, src: S("pop-1.wav"), vol: 0.3 },
  ...[W.n103, W.n44, W.n16, W.n1].map((at, i) => ({ at, src: A("sfx-slam.wav"), vol: [0.5, 0.42, 0.36, 0.3][i] })),
  { at: W.all2 - 4, src: A("sfx-firebed.wav"), vol: 0.2, len: 110 },
  { at: 51180, src: A("sfx-fly.wav"), vol: 0.3 },
  { at: W.n300, src: A("sfx-slam.wav"), vol: 0.36 },
  { at: 51420, src: A("sfx-walking.wav"), vol: 0.34 },
  { at: 51700, src: A("sfx-walking.wav"), vol: 0.3, len: 160 },
  ...[W.n110, W.n93, W.n76].map((at) => ({ at, src: A("sfx-slam.wav"), vol: 0.36 })),
  { at: 51852, src: A("sfx-fly.wav"), vol: 0.36 },
  { at: 51874, src: A("sfx-price.wav"), vol: 0.34 },
  { at: 52146, src: A("sfx-fly.wav"), vol: 0.34 },
  { at: W.n69, src: A("sfx-slam.wav"), vol: 0.5 },
  { at: 52276, src: WS("sfx-whoosh.wav"), vol: 0.26 },
  { at: W.most - 2, src: A("sfx-slam.wav"), vol: 0.4 },
  { at: 52310, src: A("sfx-riot.wav"), vol: 0.15, len: 140 },
];

export const Part20Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <Mix timeline={timeline} part={P20} music="music-p20.wav" cues={CUES} trim={[[49648, 1.1], [49760, 1.3], [49940, 1.3], [50300, 1.4], [50480, 1.2], [50800, 1.4], [51210, 1.3], [51870, 1.5], [52200, 1.2], [52452, 1.2]]} />
);
