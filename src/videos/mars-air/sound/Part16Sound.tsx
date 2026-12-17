/** Mars Air · Part 16 sound cues (the third try, the fire, the key). */
import React from "react";
import type { Timeline } from "../../../components/hybrid-kit";
import { P16, W16 as W } from "../cues";
import { A, Mix, S, WS, type Cue } from "./Mix";
import { rollCues } from "./Part5Sound";

const BURN = W.disaster - 4;
const CUES: Cue[] = [
  { at: 40104, src: A("sfx-fly.wav"), vol: 0.4 },
  ...[W.tried - 12, W.twice - 8].flatMap((at) => [{ at, src: S("pop-1.wav"), vol: 0.18 }, { at: at + 14, src: S("click-firm-1.wav"), vol: 0.22 }]),
  { at: 40326, src: WS("sfx-whoosh.wav"), vol: 0.22 },
  { at: W.third - 30, src: A("sfx-cells.wav"), vol: 0.34, len: 60 },
  ...rollCues(40368, 40376, W.roll1 - 14, W.n96 + 16, false),
  { at: W.n96 + 18, src: A("sfx-disaster.wav"), vol: 0.34 },
  { at: BURN, src: A("sfx-ignite.wav"), vol: 0.72 },
  { at: BURN + 6, src: A("sfx-shortout.wav"), vol: 0.36 },
  { at: BURN + 30, src: A("sfx-firebed.wav"), vol: 0.46, len: 350 },
  { at: BURN + 24, src: A("sfx-riot.wav"), vol: 0.14, len: 110 },
  { at: W.people - 6, src: A("sfx-leaving.wav"), vol: 0.44, len: 130 },
  { at: 40868, src: A("sfx-wind.wav"), vol: 0.14, len: 350 },
  { at: W.writes - 6, src: S("pop-1.wav"), vol: 0.14 },
  ...W.w.map((at, i) => ({ at: at - 2, src: S(i % 2 ? "tick-2.wav" : "tick-1.wav"), vol: 0.08 })),
  { at: 41206, src: A("sfx-fly.wav"), vol: 0.34 },
  { at: W.asks - 18, src: A("sfx-key.wav"), vol: 0.34 },
  ...Array.from({ length: 8 }, (_, i) => ({ at: W.trained - 6 + i * 9, src: S("pop-2.wav"), vol: 0.15 })),
  ...rollCues(41516, W.o50 - 4, W.roll2 - 26, W.n73 + 4, false),
  ...Array.from({ length: 8 }, (_, i) => ({ at: W.vote + i * 3, src: S("click-firm-1.wav"), vol: 0.15 })),
  { at: W.no + 20, src: A("sfx-key.wav"), vol: 0.2 },
  { at: 41786, src: WS("sfx-whoosh.wav"), vol: 0.22 },
  { at: W.fire2, src: WS("sfx-slide.wav"), vol: 0.16, len: 40 },
  { at: W.themselves - 2, src: WS("sfx-slide.wav"), vol: 0.2, len: 60 },
];

export const Part16Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <Mix timeline={timeline} part={P16} music="music-p16.wav" cues={CUES} trim={[[40100, 1.4], [40370, 1.3], [40510, 1.05], [40740, 1.4], [40900, 1.6], [41230, 1.3], [41530, 1.4], [41740, 1.4], [42026, 1.5]]} />
);
