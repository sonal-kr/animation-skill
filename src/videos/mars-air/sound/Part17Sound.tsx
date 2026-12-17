/** Mars Air · Part 17 sound cues (the breakout, the broken rule, doors by hand). */
import React from "react";
import type { Timeline } from "../../../components/hybrid-kit";
import { P17, W17 as W } from "../cues";
import { A, Mix, S, WS, type Cue } from "./Mix";
import { rollCues } from "./Part5Sound";

const CUES: Cue[] = [
  { at: 42030, src: A("sfx-fly.wav"), vol: 0.4 },
  { at: W.message - 10, src: A("sfx-uplink.wav"), vol: 0.16, len: 70 },
  ...rollCues(42408, 42414, W.roll1 - 16, W.n97 + 6, false),
  { at: W.n97 + 8, src: A("sfx-disaster.wav"), vol: 0.3 },
  { at: W.force - 10, src: A("sfx-pry.wav"), vol: 0.5, len: 52 },
  { at: W.open - 4, src: A("sfx-burst.wav"), vol: 0.5, len: 60 },
  { at: W.open + 30, src: A("sfx-burst.wav"), vol: 0.16, len: 300 },
  { at: 42712, src: A("sfx-spiders.wav"), vol: 0.4 },
  { at: 42790, src: A("sfx-spiders.wav"), vol: 0.34 },
  { at: 42710, src: WS("sfx-whoosh.wav"), vol: 0.24 },
  ...rollCues(42838, W.o60 - 6, W.roll2 - 28, W.n77 + 4, false),
  { at: 43020, src: A("sfx-spiders.wav"), vol: 0.3, len: 50 },
  { at: 43080, src: A("sfx-clamp.wav"), vol: 0.5 },
  { at: W.one - 8, src: A("sfx-leaving.wav"), vol: 0.3, len: 130 },
  { at: 43232, src: A("sfx-fly.wav"), vol: 0.3 },
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ at: W.rule - 10 + i * 4, src: S("click-firm-1.wav"), vol: 0.16 })),
  { at: W.broken - 2, src: A("sfx-rulebreak.wav"), vol: 0.72 },
  { at: W.diary - 4, src: S("pop-1.wav"), vol: 0.16 },
  ...W.w.map((at, i) => ({ at: at - 2, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.09 })),
  { at: 44008, src: A("sfx-fly.wav"), vol: 0.34 },
  ...Array.from({ length: 8 }, (_, i) => ({ at: W.take + 6 + i * 8, src: A("sfx-lockbar.wav"), vol: 0.2, len: 24 })),
  ...[0, 1, 2, 3].map((i) => ({ at: W.suit - 14 + i * 8, src: S("click-firm-1.wav"), vol: 0.2 })),
  ...rollCues(44266, W.o80 - 4, W.roll3 - 28, W.n82 + 4, false),
  { at: W.fails - 10, src: A("sfx-off.wav"), vol: 0.4 },
  { at: 44590, src: A("sfx-walking.wav"), vol: 0.16, len: 40 },
  ...[0, 1, 2, 3].map((i) => ({ at: 44620 + i * 10, src: A("sfx-clamp.wav"), vol: 0.16 })),
  { at: 44642, src: A("sfx-handwheel.wav"), vol: 0.5 },
  { at: 44740, src: A("sfx-handwheel.wav"), vol: 0.34 },
  { at: W.hand - 10, src: A("sfx-slam.wav"), vol: 0.36 },
];

export const Part17Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <Mix timeline={timeline} part={P17} music="music-p17.wav" cues={CUES} trim={[[42026, 1.4], [42420, 1.3], [42480, 1.15], [42680, 1.0], [42980, 1.2], [43100, 1.5], [43262, 1.3], [43424, 1.0], [43620, 1.5], [44020, 1.3], [44290, 1.4], [44560, 1.3], [44866, 1.3]]} />
);
