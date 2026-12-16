/** Mars Air · Part 5 sound cues (Turn one: rocket, lease, breath price, raid, breakfast, diary). */
import React from "react";
import type { Timeline } from "../../../components/hybrid-kit";
import { P5, W5 as W } from "../cues";
import { A, Mix, S, WS, type Cue } from "./Mix";

/** every dice beat: kit rises, bar fills, ball drops, rolls, rests */
export const rollCues = (show: number, odds: number, roll: number, land: number, good = true): Cue[] => [
  { at: show, src: A("sfx-slam.wav"), vol: 0.24 },
  { at: odds - 6, src: WS("sfx-rail.wav"), vol: 0.16, len: 40 },
  { at: roll + 10, src: A("sfx-diedrop.wav"), vol: 0.46 },
  { at: roll + 12, src: A("sfx-roll3.wav"), vol: 0.46, len: Math.max(20, land - roll - 8) },
  { at: land, src: good ? WS("sfx-ding.wav") : WS("sfx-buzzer.wav"), vol: good ? 0.24 : 0.1, len: 60 },
];

const CUES: Cue[] = [
  { at: 10758, src: A("sfx-flockshort.wav"), vol: 0.42 },
  { at: W.one, src: A("sfx-slam.wav"), vol: 0.4 },
  { at: 10830, src: A("sfx-fly.wav"), vol: 0.34 },
  ...[0, 1, 2].map((i) => ({ at: W.spot - 5 + i * 4, src: WS("sfx-servo.wav"), vol: 0.14, len: 40 })),
  ...[0, 1, 2].map((i) => ({ at: W.same - 6 + i * 5, src: A("sfx-spot.wav"), vol: 0.26 })),
  { at: 11030, src: A("sfx-fly.wav"), vol: 0.42 },
  { at: 11130, src: WS("sfx-whoosh.wav"), vol: 0.22 },
  { at: 11190, src: WS("sfx-whoosh.wav"), vol: 0.22 },
  { at: W.home - 10, src: A("sfx-orb.wav"), vol: 0.2 },
  { at: W.tanks - 14, src: A("sfx-hatch.wav"), vol: 0.4 },
  { at: W.n20k + 2, src: A("sfx-slam.wav"), vol: 0.56 },
  // Ledger
  { at: 11556, src: WS("sfx-whoosh.wav"), vol: 0.2 },
  { at: W.asks - 14, src: A("sfx-uplink.wav"), vol: 0.26 },
  { at: W.lease - 22, src: WS("sfx-paper.wav"), vol: 0.3 },
  ...rollCues(W.odds1 - 14, W.fifty - 6, W.roll1 - 34, W.n49 + 4),
  { at: W.approved, src: A("sfx-kept.wav"), vol: 0.56 },
  { at: W.approved + 40, src: WS("sfx-pencil.wav"), vol: 0.24, len: 50 },
  { at: 12056, src: A("sfx-slither.wav"), vol: 0.14, len: 70 },
  { at: 12126, src: A("sfx-clamp.wav"), vol: 0.26 },
  { at: 12164, src: WS("sfx-whoosh.wav"), vol: 0.24 },
  ...[0, 1, 2, 3, 4].map((i) => ({ at: W.price - 4 + i * 4, src: S(i % 2 ? "pop-2.wav" : "pop-1.wav"), vol: 0.15 })),
  { at: W.breath - 10, src: A("sfx-breath.wav"), vol: 0.26 },
  ...[W.above + 4, W.above + 34, W.basic + 30].map((at) => ({ at, src: A("sfx-coinflip.wav"), vol: 0.14 })),
  { at: W.basic - 20, src: WS("sfx-scan.wav"), vol: 0.12 },
  ...rollCues(12388, 12398, W.roll2 - 12, W.n15 + 4),
  { at: W.overnight - 16, src: WS("sfx-deflate.wav"), vol: 0.12 },
  { at: W.people, src: A("sfx-breath.wav"), vol: 0.3 },
  { at: W.twelve, src: A("sfx-slam.wav"), vol: 0.42 },
  // Cinder
  { at: 12696, src: A("sfx-fly.wav"), vol: 0.4 },
  { at: 12748, src: A("sfx-slither.wav"), vol: 0.44 },
  ...[0, 1, 2].map((i) => ({ at: 12872 + i * 9, src: A("sfx-clamp.wav"), vol: 0.46 })),
  { at: 12890, src: A("sfx-pumping.wav"), vol: 0.34 },
  ...rollCues(W.rocket2 + 16, W.eighty - 4, W.roll3 - 30, W.n26 + 2),
  { at: 13076, src: A("sfx-drain.wav"), vol: 0.3 },
  { at: 13102, src: WS("sfx-switch.wav"), vol: 0.3 },
  // breakfast
  { at: 13112, src: A("sfx-canteen.wav"), vol: 0.34, len: 78 },
  { at: W.findOut + 16, src: WS("sfx-static.wav"), vol: 0.12, len: 18 },
  { at: W.findOut + 34, src: A("sfx-spoon.wav"), vol: 0.22 },
  { at: W.noWay - 4, src: WS("sfx-buzzer.wav"), vol: 0.09, len: 40 },
  { at: W.home3 + 6, src: A("sfx-angry.wav"), vol: 0.26, len: 340 },
  { at: 13388, src: WS("sfx-whoosh.wav"), vol: 0.18 },
  { at: W.says - 12, src: A("sfx-orb.wav"), vol: 0.13 },
  ...W.w.map((at) => ({ at: at - 2, src: WS("sfx-marker.wav"), vol: 0.09, len: 14 })),
];

export const Part5Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <Mix timeline={timeline} part={P5} music="music-p5.wav" cues={CUES} trim={[[10758, 0.9], [11050, 1.1], [11560, 1.2], [11600, 1.6], [11880, 1.6], [11980, 1.0], [12070, 1.7], [12520, 1.7], [12720, 1.2], [12760, 0.85], [13110, 0.85], [13130, 1.4], [13200, 1.3], [13400, 1.1], [13758, 1.1]]} />
);
