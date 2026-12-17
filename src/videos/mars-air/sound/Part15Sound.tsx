/** Mars Air · Part 15 sound cues (day one, good night, the sun, the ship home). */
import React from "react";
import type { Timeline } from "../../../components/hybrid-kit";
import { P15, W15 as W } from "../cues";
import { A, Mix, S, WS, type Cue } from "./Mix";

const CUES: Cue[] = [
  { at: 37720, src: A("sfx-fly.wav"), vol: 0.4 },
  { at: 37740, src: A("sfx-wind.wav"), vol: 0.2, len: 350 },
  { at: W.learned, src: A("sfx-horn.wav"), vol: 0.2 },
  { at: W.ration - 12, src: S("pop-2.wav"), vol: 0.2 },
  { at: W.ration, src: A("sfx-slam.wav"), vol: 0.32 },
  { at: W.nobody, src: A("sfx-slam.wav"), vol: 0.3 },
  { at: 38030, src: A("sfx-fly.wav"), vol: 0.34 },
  { at: W.wristbands, src: A("sfx-goodnight.wav"), vol: 0.46 },
  { at: W.sleep - 4, src: WS("sfx-switch.wav"), vol: 0.2 },
  { at: 38236, src: A("sfx-fly.wav"), vol: 0.26 },
  { at: W.almost, src: A("sfx-slam.wav"), vol: 0.32 },
  { at: 38488, src: A("sfx-sunrise.wav"), vol: 0.56 },
  { at: 38530, src: A("sfx-fly.wav"), vol: 0.3 },
  { at: W.n300, src: A("sfx-slam.wav"), vol: 0.38 },
  { at: 38748, src: A("sfx-walking.wav"), vol: 0.4 },
  { at: 39010, src: A("sfx-walking.wav"), vol: 0.34, len: 180 },
  ...[W.n122, W.n72a, W.n72b].map((at) => ({ at, src: A("sfx-slam.wav"), vol: 0.38 })),
  { at: 39176, src: WS("sfx-whoosh.wav"), vol: 0.26 },
  { at: 39196, src: A("sfx-belt.wav"), vol: 0.4 },
  { at: 39462, src: WS("sfx-whoosh.wav"), vol: 0.24 },
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ at: W.offered - 6 + i * 6, src: S(i % 2 ? "pop-2.wav" : "pop-1.wav"), vol: 0.13 })),
  ...[0, 1, 2, 3, 4, 5].map((i) => ({ at: W.refuse + i * 4, src: S("click-firm-1.wav"), vol: 0.17 })),
  { at: 39690, src: A("sfx-fly.wav"), vol: 0.32 },
  { at: W.three, src: A("sfx-slam.wav"), vol: 0.34 },
  ...[0, 1, 2, 3].map((i) => ({ at: W.debt - 20 + i * 10, src: WS("sfx-slide.wav"), vol: 0.13, len: 24 })),
  { at: W.everyone - 4, src: A("sfx-cash.wav"), vol: 0.3 },
  ...Array.from({ length: 8 }, (_, i) => ({ at: W.everyone + i * 5, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.17 })),
  { at: W.paid, src: A("sfx-cash.wav"), vol: 0.24 },
];

export const Part15Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <Mix timeline={timeline} part={P15} music="music-p15.wav" cues={CUES} trim={[[37716, 1.3], [38050, 1.4], [38300, 1.45], [38480, 1.2], [38560, 1.0], [38700, 1.25], [39180, 1.35], [39490, 1.5], [39700, 1.4], [40000, 1.3], [40100, 1.3]]} />
);
