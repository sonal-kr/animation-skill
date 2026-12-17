/** Mars Air · Part 22 sound cues (the end). */
import React from "react";
import type { Timeline } from "../../../components/hybrid-kit";
import { P22, W22 as W } from "../cues";
import { A, Mix, S, WS, type Cue } from "./Mix";

const CUES: Cue[] = [
  { at: 54798, src: WS("sfx-whoosh.wav"), vol: 0.22 },
  { at: 54898, src: A("sfx-iceclose.wav"), vol: 0.42 },
  { at: 54976, src: S("pop-1.wav"), vol: 0.2 },
  { at: W.door - 3, src: A("sfx-vaultbolts.wav"), vol: 0.4 },
  { at: W.key - 5, src: A("sfx-key.wav"), vol: 0.38 },
  { at: W.hold - 6, src: A("sfx-clamp.wav"), vol: 0.3 },
  { at: 55390, src: A("sfx-iceclose.wav"), vol: 0.4 },
  { at: 55500, src: WS("sfx-whoosh.wav"), vol: 0.22 },
  { at: W.you - 6, src: A("sfx-sit.wav"), vol: 0.34 },
  { at: 55628, src: A("sfx-fly.wav"), vol: 0.34 },
  ...[W.juniper, W.ledger, W.cinder2].map((at) => ({ at, src: A("sfx-slam.wav"), vol: 0.32 })),
  ...Array.from({ length: 5 }, (_, i) => ({ at: W.comments - 38 + i * 11, src: S("pop-1.wav"), vol: 0.15 })),
  { at: W.comments - 26, src: S("pop-1.wav"), vol: 0.3 },
  { at: 55988, src: WS("sfx-whoosh.wav"), vol: 0.26 },
  { at: 56056, src: A("sfx-band.wav"), vol: 0.34 },
  { at: 56014, src: A("sfx-yourbreath.wav"), vol: 0.16 },
  { at: 56239, src: A("sfx-yourbreath.wav"), vol: 0.42 },
  { at: 56464, src: A("sfx-yourbreath.wav"), vol: 0.3, len: 84 },
];

export const Part22Sound: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <Mix timeline={timeline} part={P22} music="music-p22.wav" cues={CUES} trim={[[54792, 1.3], [54944, 1.5], [55428, 1.25], [55990, 1.4], [56249, 1.2], [56500, 1.0], [56549, 0]]} />
);
