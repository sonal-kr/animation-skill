/** Mars Air · Part 14 sound cues (the council says no, counting days, Ledger's riot). */
import React from "react";
import type { Timeline } from "../../../components/hybrid-kit";
import { P14, W14 as W } from "../cues";
import { A, Mix, S, WS, type Cue } from "./Mix";
import { rollCues } from "./Part5Sound";

const HIT = W.smashes + 10;
const CUES: Cue[] = [
  { at: 34940, src: A("sfx-wind.wav"), vol: 0.26, len: 110 },
  { at: 34944, src: A("sfx-fly.wav"), vol: 0.38 },
  { at: W.two - 2, src: A("sfx-strokes.wav"), vol: 0.34 },
  { at: W.done, src: WS("sfx-servo.wav"), vol: 0.06, len: 30 },
  ...rollCues(35194, W.o70 - 4, W.roll1 - 28, W.n87 + 4, false),
  ...[0, 1, 2, 3, 4, 5, 6].map((i) => ({ at: W.say - 8 + i * 4, src: S("click-firm-1.wav"), vol: 0.17 })),
  { at: W.no, src: A("sfx-slam.wav"), vol: 0.36 },
  { at: W.remember, src: S("pop-1.wav"), vol: 0.16 },
  { at: W.obeys - 12, src: A("sfx-breath.wav"), vol: 0.2 },
  { at: 35856, src: A("sfx-fly.wav"), vol: 0.32 },
  { at: 35890, src: A("sfx-wind.wav"), vol: 0.2, len: 358 },
  { at: W.diary - 6, src: S("pop-1.wav"), vol: 0.16 },
  ...W.w.map((at, i) => ({ at: at - 2, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.08 })),
  ...[0, 1].map((i) => ({ at: W.w[6] - 2 + i * 72, src: A("sfx-strokes.wav"), vol: 0.22 })),
  { at: W.n20, src: A("sfx-slam.wav"), vol: 0.32 },
  { at: 36288, src: A("sfx-fly.wav"), vol: 0.34 },
  ...rollCues(36352, 36362, W.roll2 - 24, W.n29 + 2),
  ...[0, 1, 2, 3, 4, 5, 6].map((i) => ({ at: W.yes - 8 + i * 4, src: S(i % 2 ? "click-firm-1.wav" : "pop-2.wav"), vol: 0.17 })),
  { at: W.close - 4, src: S("pop-1.wav"), vol: 0.22 },
  { at: 36634, src: A("sfx-fly.wav"), vol: 0.4 },
  ...[36700, 36760, 36774, 36788, W.again - 4].map((at, i) => ({ at, src: A("sfx-price.wav"), vol: 0.3 + i * 0.05 })),
  ...rollCues(36842, 36852, W.roll3 - 22, W.n99 + 6, false),
  { at: W.n99 + 8, src: A("sfx-disaster.wav"), vol: 0.34 },
  { at: W.disaster - 8, src: A("sfx-riot.wav"), vol: 0.46 },
  { at: 37090, src: A("sfx-signfall.wav"), vol: 0.56 },
  { at: HIT, src: A("sfx-burst.wav"), vol: 0.74 },
  ...Array.from({ length: 14 }, (_, i) => ({ at: W.n10k - 8 + i * 9, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.12 })),
  { at: 37464, src: WS("sfx-whoosh.wav"), vol: 0.26 },
  { at: W.n400 - 4, src: A("sfx-on.wav"), vol: 0.36 },
  { at: W.machines, src: A("sfx-machines.wav"), vol: 0.28, len: 130 },
  { at: W.nobody, src: A("sfx-slam.wav"), vol: 0.32 },
];

export const Part14Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <Mix timeline={timeline} part={P14} music="music-p14.wav" cues={CUES} trim={[[34940, 1.3], [35200, 1.5], [35500, 1.3], [35600, 1.6], [35960, 1.6], [36340, 1.5], [36500, 1.4], [36710, 1.25], [36860, 1.4], [36924, 1.05], [37100, 1.0], [37250, 1.2], [37500, 1.2], [37716, 1.2]]} />
);
