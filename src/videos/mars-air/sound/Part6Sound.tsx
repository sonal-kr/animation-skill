/** Mars Air · Part 6 sound cues (Juniper's turn, shared breakdown, day 127). */
import React from "react";
import type { Timeline } from "../../../components/hybrid-kit";
import { P6, W6 as W } from "../cues";
import { A, Mix, S, WS, type Cue } from "./Mix";
import { rollCues } from "./Part5Sound";

const CUES: Cue[] = [
  { at: 13770, src: A("sfx-fly.wav"), vol: 0.34 },
  { at: W.leaves, src: WS("sfx-servo.wav"), vol: 0.12, len: 50 },
  { at: 13934, src: WS("sfx-whoosh.wav"), vol: 0.22 },
  { at: W.cooler - 6, src: A("sfx-frost.wav"), vol: 0.26 },
  ...[W.cooler - 6, W.sleep - 6, W.breathes - 8].map((at) => ({ at, src: S("pop-1.wav"), vol: 0.18 })),
  { at: W.breathes - 10, src: A("sfx-breath.wav"), vol: 0.22 },
  ...[0, 1, 2, 3, 4, 5, 6].map((i) => ({ at: W.they + 2 + i * 4, src: S(i % 2 ? "click-firm-1.wav" : "pop-2.wav"), vol: 0.16 })),
  { at: 14262, src: WS("sfx-whoosh.wav"), vol: 0.24 },
  // the machine that fails
  ...Array.from({ length: 9 }, (_, i) => ({ at: 14312 + i * 12, src: WS(i % 2 ? "sfx-clang.wav" : "sfx-slide.wav"), vol: 0.12, len: 30 })),
  ...rollCues(14434, W.o45 - 4, W.roll1 - 28, W.n85 + 4, false),
  { at: W.n85 + 14, src: A("sfx-fallapart.wav"), vol: 0.5 },
  { at: W.n85 + 18, src: WS("sfx-deflate.wav"), vol: 0.12 },
  // month two
  { at: 14650, src: A("sfx-fly.wav"), vol: 0.4 },
  { at: W.two - 2, src: A("sfx-slam.wav"), vol: 0.5 },
  { at: 14762, src: A("sfx-slam.wav"), vol: 0.5 },
  { at: W.o20 - 4, src: WS("sfx-rail.wav"), vol: 0.18, len: 40 },
  { at: W.roll2 - 46, src: A("sfx-giantroll.wav"), vol: 0.75 },
  { at: W.n10 + 4, src: A("sfx-disaster.wav"), vol: 0.22 },
  { at: 15188, src: A("sfx-strike.wav"), vol: 0.44 },
  { at: 15188, src: A("sfx-winddown.wav"), vol: 0.72, len: 230 },
  { at: 15288, src: WS("sfx-switch.wav"), vol: 0.2 },
  // twenty days, six weeks
  { at: 15424, src: A("sfx-spiders.wav"), vol: 0.34 },
  ...[15486, 15510, 15528].map((at) => ({ at, src: A("sfx-weld.wav"), vol: 0.2, len: 34 })),
  { at: W.twenty, src: A("sfx-slam.wav"), vol: 0.36 },
  { at: 15548, src: A("sfx-machines.wav"), vol: 0.26, len: 70 },
  { at: 15584, src: WS("sfx-whoosh.wav"), vol: 0.26 },
  ...[15626, 15652, 15690, 15716].map((at) => ({ at, src: WS("sfx-clang.wav"), vol: 0.13, len: 50 })),
  { at: W.six, src: A("sfx-slam.wav"), vol: 0.36 },
  // day 127
  { at: 15730, src: A("sfx-fly.wav"), vol: 0.36 },
  { at: 15800, src: A("sfx-drain.wav"), vol: 0.34 },
  { at: 15900, src: A("sfx-drain.wav"), vol: 0.3 },
  ...Array.from({ length: 22 }, (_, i) => ({ at: 15816 + i * 6, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.14 })),
  { at: W.n127 + 1, src: A("sfx-slam.wav"), vol: 0.5 },
  { at: W.empty, src: A("sfx-slam.wav"), vol: 0.56 },
  { at: 16074, src: A("sfx-ascent.wav"), vol: 0.22, len: 60 },
  // the rocket after all
  { at: 16148, src: WS("sfx-whoosh.wav"), vol: 0.24 },
  { at: W.rocket2 - 8, src: S("pop-1.wav"), vol: 0.2 },
  ...rollCues(16262, W.o75 - 4, W.roll3 - 26, W.n44 + 4),
  ...[0, 1, 2, 3, 4, 5, 6].map((i) => ({ at: W.vote - 8 + i * 4, src: S(i % 2 ? "click-firm-1.wav" : "pop-2.wav"), vol: 0.18 })),
  { at: 16544, src: WS("sfx-whoosh.wav"), vol: 0.24 },
  { at: 16556, src: A("sfx-slither.wav"), vol: 0.2, len: 40 },
  { at: 16590, src: A("sfx-clamp.wav"), vol: 0.4 },
  { at: 16596, src: A("sfx-pumping.wav"), vol: 0.3, len: 60 },
];

export const Part6Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <Mix timeline={timeline} part={P6} music="music-p6.wav" cues={CUES} trim={[[13758, 1.3], [14280, 1.4], [14500, 1.5], [14690, 1.1], [15180, 1.0], [15230, 1.2], [15420, 1.4], [15600, 1.7], [15760, 1.3], [16050, 1.0], [16110, 1.7], [16500, 1.4], [16640, 1.4]]} />
);
