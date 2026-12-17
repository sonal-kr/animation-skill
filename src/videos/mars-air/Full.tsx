/**
 * Mars Air, the whole film: 22 unbroken shots on one clock, one approved soundtrack.
 * Every part keeps its own 3D world and is drawn on GLOBAL frames; the sound is the finished whole-film mix (scripts/mix-mars-air.mjs).
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm } from "./three/engine";
import * as cues from "./cues";
import { createPart1 } from "./part1/world";
import { createPart2 } from "./part2/world";
import { createPart3 } from "./part3/world";
import { createPart4 } from "./part4/world";
import { createPart5 } from "./part5/world";
import { createPart6 } from "./part6/world";
import { createPart7 } from "./part7/world";
import { createPart8 } from "./part8/world";
import { createPart9 } from "./part9/world";
import { createPart10 } from "./part10/world";
import { createPart11 } from "./part11/world";
import { createPart12 } from "./part12/world";
import { createPart13 } from "./part13/world";
import { createPart14 } from "./part14/world";
import { createPart15 } from "./part15/world";
import { createPart16 } from "./part16/world";
import { createPart17 } from "./part17/world";
import { createPart18 } from "./part18/world";
import { createPart19 } from "./part19/world";
import { createPart20 } from "./part20/world";
import { createPart21 } from "./part21/world";
import { createPart22 } from "./part22/world";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

type Create = React.ComponentProps<typeof ThreeFilm>["create"];
const PARTS: { at: { start: number; total: number }; create: Create }[] = [
  { at: cues.P1, create: (_r, env) => createPart1(env) },
  { at: cues.P2, create: (_r, env) => createPart2(env) },
  { at: cues.P3, create: (r, env) => createPart3(r, env) },
  { at: cues.P4, create: (r, env) => createPart4(r, env) },
  { at: cues.P5, create: (r, env) => createPart5(r, env) },
  { at: cues.P6, create: (r, env) => createPart6(r, env) },
  { at: cues.P7, create: (r, env) => createPart7(r, env) },
  { at: cues.P8, create: (r, env) => createPart8(r, env) },
  { at: cues.P9, create: (r, env) => createPart9(r, env) },
  { at: cues.P10, create: (r, env) => createPart10(r, env) },
  { at: cues.P11, create: (r, env) => createPart11(r, env) },
  { at: cues.P12, create: (r, env) => createPart12(r, env) },
  { at: cues.P13, create: (r, env) => createPart13(r, env) },
  { at: cues.P14, create: (r, env) => createPart14(r, env) },
  { at: cues.P15, create: (r, env) => createPart15(r, env) },
  { at: cues.P16, create: (r, env) => createPart16(r, env) },
  { at: cues.P17, create: (r, env) => createPart17(r, env) },
  { at: cues.P18, create: (r, env) => createPart18(r, env) },
  { at: cues.P19, create: (r, env) => createPart19(r, env) },
  { at: cues.P20, create: (r, env) => createPart20(r, env) },
  { at: cues.P21, create: (r, env) => createPart21(r, env) },
  { at: cues.P22, create: (r, env) => createPart22(r, env) },
];
export const MARS_AIR_TOTAL = cues.P22.start + cues.P22.total;

export const MarsAirFull: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0A0022" }}>
    {PARTS.map(({ at, create }, i) => (
      <Sequence key={i} from={at.start} durationInFrames={at.total} layout="none" name={`part-${i + 1}`}>
        <Sequence from={-at.start} durationInFrames={at.start + at.total} layout="none" name="global-time">
          <ThreeFilm create={create} />
        </Sequence>
      </Sequence>
    ))}
    <Audio src={staticFile("mars-air/final-mix.m4a")} />
  </AbsoluteFill>
);
