/** Mars Air · Part 12 sound cues (the toll, the message, the twenty, the strike). */
import React from "react";
import type { Timeline } from "../../../components/hybrid-kit";
import { P12, W12 as W } from "../cues";
import { A, Mix, S, WS, type Cue } from "./Mix";
import { rollCues } from "./Part5Sound";

const CUES: Cue[] = [
  { at: 30212, src: A("sfx-wind.wav"), vol: 0.16, len: 160 },
  { at: 30240, src: A("sfx-fly.wav"), vol: 0.32 },
  ...[W.zero1, W.zero2].map((at) => ({ at, src: S("pop-1.wav"), vol: 0.22 })),
  { at: W.n44, src: A("sfx-slam.wav"), vol: 0.4 },
  { at: W.n103, src: A("sfx-slam.wav"), vol: 0.5 },
  { at: 30716, src: A("sfx-fly.wav"), vol: 0.34 },
  { at: W.takes - 6, src: A("sfx-hijack.wav"), vol: 0.46 },
  { at: W.radio + 10, src: WS("sfx-servo.wav"), vol: 0.2, len: 90 },
  ...[W.dont, W.send2].map((at) => ({ at, src: A("sfx-slam.wav"), vol: 0.3 })),
  { at: 31182, src: A("sfx-transmit.wav"), vol: 0.34 },
  ...rollCues(31196, W.o70 - 4, W.roll1 - 28, W.n95 + 4, false),
  { at: W.one - 5, src: S("pop-1.wav"), vol: 0.2 },
  { at: 31496, src: A("sfx-warp.wav"), vol: 0.56 },
  { at: 31568, src: A("sfx-uplink.wav"), vol: 0.26, len: 80 },
  { at: W.sends2, src: A("sfx-ascent.wav"), vol: 0.3, len: 110 },
  { at: W.n20, src: A("sfx-slam.wav"), vol: 0.4 },
  ...Array.from({ length: 10 }, (_, i) => ({ at: W.hidden - 2 + i * 6, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.17 })),
  { at: W.oneJob + 12, src: A("sfx-case.wav"), vol: 0.5 },
  { at: 32006, src: WS("sfx-whoosh.wav"), vol: 0.26 },
  ...[32050, 32150, 32206].map((at, i) => ({ at, src: A("sfx-chant.wav"), vol: i === 2 ? 0.34 : 0.22, len: i ? 132 : 96 })),
  ...rollCues(32254, W.o40 - 4, W.roll2 - 28, W.n56 + 4, false),
  ...[0, 1, 2, 3].map((i) => ({ at: W.n56 + 40 + i * 9, src: WS("sfx-clang.wav"), vol: 0.1, len: 40 })),
  { at: W.fails, src: A("sfx-machines.wav"), vol: 0.26, len: 60 },
];

export const Part12Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <Mix timeline={timeline} part={P12} music="music-p12.wav" cues={CUES} trim={[[30212, 1.4], [30560, 1.2], [30760, 1.3], [31030, 1.15], [31210, 1.4], [31350, 1.3], [31540, 1.3], [31760, 1.35], [32040, 1.2], [32270, 1.4], [32400, 1.2], [32540, 1.4]]} />
);
