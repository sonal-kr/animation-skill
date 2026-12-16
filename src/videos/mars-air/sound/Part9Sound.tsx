/** Mars Air · Part 9 sound cues (your vote, every spare hand, dust season, the sleeping rover). */
import React from "react";
import type { Timeline } from "../../../components/hybrid-kit";
import { P9, W9 as W } from "../cues";
import { A, Mix, S, WS, type Cue } from "./Mix";
import { rollCues } from "./Part5Sound";

const CUES: Cue[] = [
  ...[W.two - 8, W.stop - 6, W.sleep - 4].map((at) => ({ at, src: S("pop-1.wav"), vol: 0.2 })),
  { at: W.vote - 6, src: S("pop-2.wav"), vol: 0.22 },
  ...rollCues(22286, W.o55 - 4, W.roll1 - 28, W.n42 + 4),
  { at: W.yes - 4, src: S("click-firm-1.wav"), vol: 0.34 },
  ...[1, 2, 3, 4, 5, 6].map((i) => ({ at: W.yes + i * 4, src: S(i % 2 ? "pop-2.wav" : "click-firm-1.wav"), vol: 0.15 })),
  { at: 22500, src: A("sfx-fly.wav"), vol: 0.4 },
  // pull
  { at: 22584, src: A("sfx-rope.wav"), vol: 0.4 },
  { at: 22660, src: A("sfx-clamp.wav"), vol: 0.44 },
  { at: W.once, src: A("sfx-icedrill.wav"), vol: 0.3, len: 110 },
  ...rollCues(22796, W.o40 - 4, W.roll2 - 28, W.n7 + 4),
  { at: W.n7 + 8, src: A("sfx-geyser.wav"), vol: 0.5 },
  // eleven times
  { at: 23054, src: A("sfx-fly.wav"), vol: 0.34 },
  { at: W.diary - 4, src: S("pop-1.wav"), vol: 0.2 },
  ...W.w.map((at, i) => ({ at: at - 2, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.1 })),
  ...Array.from({ length: 11 }, (_, i) => ({ at: Math.round(W.w[2] + 4 + i * 7.4), src: S("pop-2.wav"), vol: 0.12 })),
  // everyone, yet
  { at: 23488, src: A("sfx-fly.wav"), vol: 0.4 },
  { at: W.closest - 4, src: WS("sfx-switch.wav"), vol: 0.2 },
  ...[0, 1, 2, 3].map((i) => ({ at: W.nobody - 2 + i * 5, src: A("sfx-slam.wav"), vol: 0.2 })),
  { at: W.yet - 8, src: A("sfx-dustwall.wav"), vol: 0.7 },
  { at: W.month, src: A("sfx-slam.wav"), vol: 0.56 },
  { at: W.dust, src: A("sfx-slam.wav"), vol: 0.56 },
  // 2018
  { at: 24060, src: A("sfx-slam.wav"), vol: 0.3 },
  { at: W.real - 4, src: S("pop-1.wav"), vol: 0.16 },
  { at: 24160, src: A("sfx-wind.wav"), vol: 0.22, len: 200 },
  { at: 24288, src: A("sfx-fly.wav"), vol: 0.36 },
  { at: 24330, src: A("sfx-wind.wav"), vol: 0.46, len: 350 },
  { at: 24500, src: A("sfx-beep.wav"), vol: 0.16 },
  { at: W.sleep2 - 20, src: A("sfx-roversleep.wav"), vol: 0.34 },
  { at: 24600, src: A("sfx-beep.wav"), vol: 0.1 },
  { at: 24640, src: A("sfx-beep.wav"), vol: 0.05 },
];

export const Part9Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <Mix timeline={timeline} part={P9} music="music-p9.wav" cues={CUES} trim={[[21772, 1.4], [22300, 1.5], [22480, 1.3], [22560, 1.15], [22810, 1.4], [22945, 1.1], [23090, 1.6], [23560, 1.4], [23740, 1.2], [23860, 1.0], [24040, 1.5], [24340, 1.6], [24680, 1.5]]} />
);
