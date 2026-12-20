/**
 * Zombie Island, the whole film: 21 unbroken shots on one clock, one approved soundtrack.
 * Every part keeps its own 3D world and is drawn on GLOBAL frames with its own scoreboard layer.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import * as cues from "./cues";
import { ThreeFilm } from "./three/engine";
import { Part1Hud } from "./Part1";
import { createPart1 } from "./part1/world";
import { Part2Hud } from "./Part2";
import { createPart2 } from "./part2/world";
import { Part3Hud } from "./Part3";
import { createPart3 } from "./part3/world";
import { Part4Hud } from "./Part4";
import { createPart4 } from "./part4/world";
import { Part5Hud } from "./Part5";
import { createPart5 } from "./part5/world";
import { Part6Hud } from "./Part6";
import { createPart6 } from "./part6/world";
import { Part7Hud } from "./Part7";
import { createPart7 } from "./part7/world";
import { Part8Hud } from "./Part8";
import { createPart8 } from "./part8/world";
import { Part9Hud } from "./Part9";
import { createPart9 } from "./part9/world";
import { Part10Hud } from "./Part10";
import { createPart10 } from "./part10/world";
import { Part11Hud } from "./Part11";
import { createPart11 } from "./part11/world";
import { Part12Hud } from "./Part12";
import { createPart12 } from "./part12/world";
import { Part13Hud } from "./Part13";
import { createPart13 } from "./part13/world";
import { Part14Hud } from "./Part14";
import { createPart14 } from "./part14/world";
import { Part15Hud } from "./Part15";
import { createPart15 } from "./part15/world";
import { Part16Hud } from "./Part16";
import { createPart16 } from "./part16/world";
import { Part17Hud } from "./Part17";
import { createPart17 } from "./part17/world";
import { Part18Hud } from "./Part18";
import { createPart18 } from "./part18/world";
import { Part19Hud } from "./Part19";
import { createPart19 } from "./part19/world";
import { Part20Hud } from "./Part20";
import { createPart20 } from "./part20/world";
import { Part21Hud } from "./Part21";
import { createPart21 } from "./part21/world";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

type Create = React.ComponentProps<typeof ThreeFilm>["create"];
const PARTS: { at: { start: number; total: number }; create: Create; Hud: React.FC }[] = [
  { at: cues.P1, create: (_r, env) => createPart1(env), Hud: Part1Hud },
  { at: cues.P2, create: (_r, env) => createPart2(env), Hud: Part2Hud },
  { at: cues.P3, create: (_r, env) => createPart3(env), Hud: Part3Hud },
  { at: cues.P4, create: (_r, env) => createPart4(env), Hud: Part4Hud },
  { at: cues.P5, create: (_r, env) => createPart5(env), Hud: Part5Hud },
  { at: cues.P6, create: (_r, env) => createPart6(env), Hud: Part6Hud },
  { at: cues.P7, create: (_r, env) => createPart7(env), Hud: Part7Hud },
  { at: cues.P8, create: (_r, env) => createPart8(env), Hud: Part8Hud },
  { at: cues.P9, create: (_r, env) => createPart9(env), Hud: Part9Hud },
  { at: cues.P10, create: (_r, env) => createPart10(env), Hud: Part10Hud },
  { at: cues.P11, create: (_r, env) => createPart11(env), Hud: Part11Hud },
  { at: cues.P12, create: (_r, env) => createPart12(env), Hud: Part12Hud },
  { at: cues.P13, create: (_r, env) => createPart13(env), Hud: Part13Hud },
  { at: cues.P14, create: (_r, env) => createPart14(env), Hud: Part14Hud },
  { at: cues.P15, create: (_r, env) => createPart15(env), Hud: Part15Hud },
  { at: cues.P16, create: (_r, env) => createPart16(env), Hud: Part16Hud },
  { at: cues.P17, create: (_r, env) => createPart17(env), Hud: Part17Hud },
  { at: cues.P18, create: (_r, env) => createPart18(env), Hud: Part18Hud },
  { at: cues.P19, create: (_r, env) => createPart19(env), Hud: Part19Hud },
  { at: cues.P20, create: (_r, env) => createPart20(env), Hud: Part20Hud },
  { at: cues.P21, create: (_r, env) => createPart21(env), Hud: Part21Hud },
];
export const ZOMBIE_ISLAND_TOTAL = cues.P21.start + cues.P21.total;

export const ZombieIslandFull: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#05002A" }}>
    {PARTS.map(({ at, create, Hud }, i) => (
      <Sequence key={i} from={at.start} durationInFrames={at.total} layout="none" name={`part-${i + 1}`}>
        <Sequence from={-at.start} durationInFrames={at.start + at.total} layout="none" name="global-time">
          <ThreeFilm create={create} />
          <Hud />
        </Sequence>
      </Sequence>
    ))}
    <Audio src={staticFile("zombie-island/final-mix.m4a")} />
  </AbsoluteFill>
);
