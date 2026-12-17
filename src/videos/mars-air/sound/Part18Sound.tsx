/** Mars Air · Part 18 sound cues (the ark, year four, free air, fifteen slices). */
import React from "react";
import type { Timeline } from "../../../components/hybrid-kit";
import { P18, W18 as W } from "../cues";
import { A, Mix, S, WS, type Cue } from "./Mix";
import { rollCues } from "./Part5Sound";

const CUES: Cue[] = [
  { at: 44872, src: A("sfx-fly.wav"), vol: 0.34 },
  { at: 44990, src: A("sfx-iceclose.wav"), vol: 0.56 },
  ...Array.from({ length: 12 }, (_, i) => ({ at: 45066 + i * 9, src: A("sfx-clamp.wav"), vol: 0.13 })),
  { at: W.two, src: A("sfx-slam.wav"), vol: 0.34 },
  { at: W.ark, src: A("sfx-slam.wav"), vol: 0.5 },
  { at: W.only + 12, src: A("sfx-vaultbolts.wav"), vol: 0.66 },
  { at: 45442, src: A("sfx-iceclose.wav"), vol: 0.5 },
  { at: 45484, src: A("sfx-icedrill.wav"), vol: 0.22, len: 60 },
  { at: 45498, src: A("sfx-slam.wav"), vol: 0.42 },
  ...[45566, 45660].map((at) => ({ at, src: A("sfx-chant.wav"), vol: 0.26, len: at === 45660 ? 80 : 94 })),
  ...rollCues(45718, W.o45 - 4, W.roll1 - 28, W.n5 + 4),
  { at: W.n5 + 12, src: A("sfx-riot.wav"), vol: 0.16, len: 130 },
  { at: 45990, src: WS("sfx-whoosh.wav"), vol: 0.26 },
  { at: W.air, src: WS("sfx-slide.wav"), vol: 0.24, len: 20 },
  { at: W.free - 2, src: A("sfx-bigstamp.wav"), vol: 0.66 },
  { at: W.contract - 30, src: A("sfx-papers.wav"), vol: 0.5 },
  { at: W.forever - 4, src: S("pop-1.wav"), vol: 0.26 },
  { at: 46226, src: WS("sfx-whoosh.wav"), vol: 0.22 },
  { at: 46270, src: S("pop-1.wav"), vol: 0.24 },
  { at: W.sell - 6, src: A("sfx-strokes.wav"), vol: 0.34, len: 50 },
  ...Array.from({ length: 8 }, (_, i) => ({ at: W.whole + 34 + i * 8, src: S("pop-2.wav"), vol: 0.14 })),
  ...rollCues(46574, 46582, W.roll2 - 14, W.n10 + 4),
  { at: W.accept - 4, src: A("sfx-riot.wav"), vol: 0.13, len: 80 },
  { at: W.writes - 4, src: S("pop-1.wav"), vol: 0.16 },
  ...W.w.map((at, i) => ({ at: at - 2, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.09 })),
];

export const Part18Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <Mix timeline={timeline} part={P18} music="music-p18.wav" cues={CUES} trim={[[44866, 1.4], [45030, 1.4], [45280, 1.1], [45480, 1.2], [45740, 1.4], [45860, 1.05], [46000, 1.1], [46240, 1.4], [46590, 1.4], [46650, 1.2], [46790, 1.5], [47156, 1.4]]} />
);
