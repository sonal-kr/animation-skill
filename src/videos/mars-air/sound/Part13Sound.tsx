/** Mars Air · Part 13 sound cues (month 26, the scan, the worst rolls, the Long Dark). */
import React from "react";
import type { Timeline } from "../../../components/hybrid-kit";
import { P13, W13 as W } from "../cues";
import { A, Mix, S, WS, type Cue } from "./Mix";
import { rollCues } from "./Part5Sound";

const CUES: Cue[] = [
  { at: 32546, src: WS("sfx-whoosh.wav"), vol: 0.24 },
  ...Array.from({ length: 10 }, (_, i) => ({ at: 32553 + i * 4, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.15 })),
  { at: W.month, src: A("sfx-slam.wav"), vol: 0.38 },
  { at: 32652, src: A("sfx-touchdown.wav"), vol: 0.66 },
  { at: W.hundred, src: A("sfx-slam.wav"), vol: 0.3 },
  { at: W.colonists - 4, src: S("pop-1.wav"), vol: 0.18 },
  { at: 32902, src: A("sfx-fly.wav"), vol: 0.32 },
  { at: 32944, src: A("sfx-crates.wav"), vol: 0.46 },
  { at: W.n400, src: A("sfx-slam.wav"), vol: 0.36 },
  { at: 33066, src: WS("sfx-whoosh.wav"), vol: 0.24 },
  { at: W.scans - 6, src: A("sfx-scan.wav"), vol: 0.34 },
  ...rollCues(33284, W.o75 - 4, W.roll1 - 28, W.n48 + 4),
  { at: 33490, src: A("sfx-scan.wav"), vol: 0.26, len: 84 },
  ...Array.from({ length: 10 }, (_, i) => ({ at: W.finds - 2 + i * 6, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.18 })),
  { at: W.all, src: A("sfx-slam.wav"), vol: 0.34 },
  { at: 33580, src: A("sfx-case.wav"), vol: 0.4 },
  { at: 33628, src: A("sfx-spiders.wav"), vol: 0.2, len: 34 },
  { at: 33648, src: A("sfx-lidshut.wav"), vol: 0.6 },
  { at: 33664, src: A("sfx-weld.wav"), vol: 0.16, len: 42 },
  { at: 33746, src: A("sfx-fly.wav"), vol: 0.36 },
  { at: 33782, src: A("sfx-slam.wav"), vol: 0.46 },
  { at: W.o10 - 4, src: WS("sfx-rail.wav"), vol: 0.18, len: 40 },
  { at: W.roll2 - 20, src: A("sfx-giantroll.wav"), vol: 0.75, len: 70 },
  { at: W.n1 + 4, src: A("sfx-disaster.wav"), vol: 0.3 },
  { at: 34198, src: A("sfx-slam.wav"), vol: 0.34 },
  { at: W.roll3 - 20, src: A("sfx-giantroll.wav"), vol: 0.75, len: 74 },
  { at: W.n3 + 3, src: A("sfx-disaster.wav"), vol: 0.32 },
  { at: 34318, src: A("sfx-dustwall.wav"), vol: 0.72 },
  { at: 34452, src: A("sfx-strike.wav"), vol: 0.34 },
  ...[34456, 34780].map((at) => ({ at, src: A("sfx-wind.wav"), vol: 0.32, len: at === 34780 ? 160 : 340 })),
  { at: W.long, src: A("sfx-slam.wav"), vol: 0.5 },
  ...Array.from({ length: 12 }, (_, i) => ({ at: W.hundred2 - 2 + i * 4, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.13 })),
  { at: W.days, src: A("sfx-slam.wav"), vol: 0.36 },
  { at: W.two + 2, src: A("sfx-winddown.wav"), vol: 0.5 },
  { at: W.banks + 8, src: A("sfx-winddown.wav"), vol: 0.56, len: 134 },
  ...[0, 1].map((i) => ({ at: W.broken - 5 + i * 8, src: S("pop-2.wav"), vol: 0.2 })),
];

export const Part13Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <Mix timeline={timeline} part={P13} music="music-p13.wav" cues={CUES} trim={[[32540, 1.4], [32736, 1.15], [33080, 1.3], [33300, 1.45], [33540, 1.25], [33640, 1.5], [33800, 1.3], [34150, 1.0], [34460, 1.2], [34700, 1.4], [34800, 1.1], [34940, 1.2]]} />
);
