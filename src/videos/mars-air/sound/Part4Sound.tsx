/** Mars Air · Part 4 sound cues (shared luck, fourth Mars, MOXIE, three tests). */
import React from "react";
import type { Timeline } from "../../../components/hybrid-kit";
import { P4, W4 as W } from "../cues";
import { A, Mix, S, WS, type Cue } from "./Mix";

const CUES: Cue[] = [
  { at: 7732, src: WS("sfx-whoosh.wav"), vol: 0.24 },
  { at: W.storms + 2, src: A("sfx-slam.wav"), vol: 0.26 },
  { at: W.storms, src: WS("sfx-wind.wav"), vol: 0.14, len: 80 },
  { at: W.broken + 4, src: A("sfx-slam.wav"), vol: 0.26 },
  { at: W.broken + 8, src: WS("sfx-static.wav"), vol: 0.1, len: 40 },
  { at: 7800, src: A("sfx-orb.wav"), vol: 0.2 },
  { at: W.hit + 5, src: A("sfx-strike.wav"), vol: 0.7 },
  { at: W.hit + 12, src: WS("sfx-wind.wav"), vol: 0.2, len: 150 },
  { at: 8046, src: WS("sfx-whoosh.wav"), vol: 0.26 },
  { at: W.fourth - 4, src: A("sfx-orb.wav"), vol: 0.26 },
  { at: 8118, src: WS("sfx-scan.wav"), vol: 0.14 },
  { at: 8170, src: A("sfx-glitch.wav"), vol: 0.22 },
  ...Array.from({ length: 7 }, (_, i) => ({ at: W.people - 10 + i * 5, src: S(i % 2 ? "impact-soft-2.wav" : "impact-soft-1.wav"), vol: 0.24 })),
  { at: W.elected, src: A("sfx-kept.wav"), vol: 0.36 },
  { at: W.governor - 4, src: S("pop-1.wav"), vol: 0.2 },
  { at: 8334, src: WS("sfx-whoosh.wav"), vol: 0.18 },
  { at: 8440, src: A("sfx-ascent.wav"), vol: 0.5 },
  // the real Mars
  { at: 8566, src: A("sfx-fly.wav"), vol: 0.46 },
  { at: 8600, src: WS("sfx-wind.wav"), vol: 0.1, len: 700 },
  { at: 8632, src: A("sfx-rover.wav"), vol: 0.22 },
  { at: 8752, src: A("sfx-rover.wav"), vol: 0.2, len: 60 },
  { at: 8782, src: WS("sfx-whoosh.wav"), vol: 0.18 },
  { at: 8860, src: A("sfx-diedrop.wav"), vol: 0.26, len: 24 },
  { at: W.microwave - 18, src: WS("sfx-notify.wav"), vol: 0.14 },
  ...Array.from({ length: 16 }, (_, i) => ({ at: Math.round(W.runs16 + i * 4.6), src: A("sfx-puffo2.wav"), vol: 0.3 })),
  { at: W.g122, src: A("sfx-slam.wav"), vol: 0.34 },
  { at: 9222, src: WS("sfx-whoosh.wav"), vol: 0.14 },
  { at: 9247, src: S("impact-soft-1.wav"), vol: 0.26 },
  { at: 9254, src: A("sfx-yip.wav"), vol: 0.2 },
  { at: 9272, src: A("sfx-pant.wav"), vol: 0.22 },
  ...Array.from({ length: 10 }, (_, i) => ({ at: W.breathes + i * 7, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.14 })),
  // 2,900
  { at: 9396, src: A("sfx-fly.wav"), vol: 0.32 },
  { at: 9408, src: A("sfx-field.wav"), vol: 0.46 },
  { at: W.n2900, src: A("sfx-slam.wav"), vol: 0.62 },
  { at: 9590, src: A("sfx-machines.wav"), vol: 0.24, len: 130 },
  // the sky show
  { at: 9712, src: A("sfx-flock.wav"), vol: 0.5 },
  { at: W.one - 24, src: A("sfx-flockshort.wav"), vol: 0.42 },
  { at: W.two - 26, src: A("sfx-flockshort.wav"), vol: 0.42 },
  { at: W.three3 - 22, src: A("sfx-flockshort.wav"), vol: 0.42 },
  { at: W.how - 12, src: A("sfx-flockshort.wav"), vol: 0.42 },
  ...[W.three, W.one + 4, W.two + 4, W.three3 + 8, W.how + 4].map((at) => ({ at, src: S("pop-2.wav"), vol: 0.14 })),
];

export const Part4Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <Mix timeline={timeline} part={P4} music="music-p4.wav" cues={CUES} trim={[[7728, 1.4], [7890, 1.4], [7906, 0.9], [8040, 1.2], [8080, 1.7], [8430, 1.7], [8560, 1.2], [8620, 1.7], [9050, 1.9], [9220, 1.9], [9380, 1.7], [9510, 1.0], [9700, 1.1], [9860, 1.1], [10758, 1.3]]} />
);
