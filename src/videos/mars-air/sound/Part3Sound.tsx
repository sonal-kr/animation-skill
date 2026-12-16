/** Mars Air · Part 3 sound cues (how the game works). */
import React from "react";
import type { Timeline } from "../../../components/hybrid-kit";
import { P3, W3 as W } from "../cues";
import { A, Mix, S, WS, type Cue } from "./Mix";

const CUES: Cue[] = [
  { at: 5208, src: A("sfx-ascent.wav"), vol: 0.5 },
  { at: 5300, src: A("sfx-fly.wav"), vol: 0.4 },
  ...[0, 1, 2].map((i) => ({ at: W.copy - 5 + i * 5, src: A("sfx-orb.wav"), vol: 0.16 })),
  ...[W.people, W.machines, W.n125].flatMap((at) => [0, 1, 2].map((i) => ({ at: at - 6 + i * 5, src: S(i % 2 ? "pop-2.wav" : "pop-1.wav"), vol: 0.17 }))),
  { at: 5750, src: WS("sfx-whoosh.wav"), vol: 0.24 },
  ...[5822, 5830, 5840, 5848, 5856, 5868, 5880, 5892].map((at, i) => ({ at, src: S(i % 2 ? "impact-soft-2.wav" : "impact-soft-1.wav"), vol: 0.22 })),
  { at: 5930, src: WS("sfx-whoosh.wav"), vol: 0.22 },
  ...[0, 1, 2].map((i) => ({ at: W.each - 6 + i * 6, src: A("sfx-lift.wav"), vol: 0.14, len: 70 })),
  ...[0, 1, 2].map((i) => ({ at: W.moves - 18 + i * 9, src: WS("sfx-slide.wav"), vol: 0.24 })),
  ...[0, 1, 2].map((i) => ({ at: W.writes - 4 + i * 5, src: WS("sfx-marker.wav"), vol: 0.14, len: 40 })),
  { at: W.separate - 14, src: A("sfx-orb.wav"), vol: 0.32 },
  { at: W.sets - 6, src: A("sfx-slam.wav"), vol: 0.36 },
  { at: W.odds - 8, src: WS("sfx-rail.wav"), vol: 0.2, len: 70 },
  { at: W.every2 + 24, src: S("click-firm-1.wav"), vol: 0.36 },
  { at: 6586, src: A("sfx-orb.wav"), vol: 0.22 },
  { at: 6764, src: A("sfx-diedrop.wav"), vol: 0.6 },
  { at: 6768, src: A("sfx-roll1.wav"), vol: 0.5 },
  { at: W.works1 - 2, src: WS("sfx-ding.wav"), vol: 0.26 },
  { at: W.fifth - 2, src: WS("sfx-scan.wav"), vol: 0.14 },
  { at: 7005, src: A("sfx-roll2.wav"), vol: 0.52 },
  { at: W.huge, src: WS("sfx-chime.wav"), vol: 0.3 },
  { at: W.n96 - 2, src: WS("sfx-buzzer.wav"), vol: 0.08, len: 30 },
  { at: 7207, src: A("sfx-roll3.wav"), vol: 0.52 },
  { at: W.disaster - 5, src: A("sfx-disaster.wav"), vol: 0.5 },
  { at: W.whatever, src: WS("sfx-rail.wav"), vol: 0.18, len: 60 },
  { at: W.everyRoll - 8, src: A("sfx-slam.wav"), vol: 0.26 },
  ...[0, 1, 2].map((i) => ({ at: W.everyRoll + 28 + i * 11, src: WS("sfx-clang.wav"), vol: 0.14, len: 60 })),
  { at: W.locked - 4, src: A("sfx-lockbar.wav"), vol: 0.6 },
  { at: W.including - 14, src: WS("sfx-whoosh.wav"), vol: 0.2 },
  { at: 7662, src: WS("sfx-glass.wav"), vol: 0.34 },
  { at: 7664, src: A("sfx-diedrop.wav"), vol: 0.3 },
  { at: W.roll4 + 2, src: A("sfx-kept.wav"), vol: 0.5 },
];

export const Part3Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <Mix timeline={timeline} part={P3} music="music-p3.wav" cues={CUES} trim={[[5197, 1.2], [5400, 1.15], [5440, 1.9], [5740, 1.9], [5820, 1.1], [6030, 1.9], [6230, 1.8], [6260, 1.4], [6580, 1.6], [6760, 1.6], [6900, 1.2], [6980, 1.7], [7080, 1.0], [7150, 1.2], [7276, 0.9], [7420, 1.5], [7728, 1.5]]} />
);
