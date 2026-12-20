/** Zombie Island Part 15 (598.0 to 639.3 s, frames 35880 to 38360): the second core, the thaw, the rule broken twice, the fever patrol. Drawn on GLOBAL frames inside a shifted sequence. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { P15 } from "./cues";
import { IslandHUD } from "./hud/IslandHUD";
import { createPart15 } from "./part15/world";
import { ThreeFilm } from "./three/engine";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const Part15Hud: React.FC = () => (
  <IslandHUD
    show={[{ from: 35838, to: 35976, mode: "full" }, { from: 36164, to: 36250, mode: "full" }, { from: 36932, to: 37046, mode: "full" }]}
    places={[
      { from: 35930, to: 36050, place: "windfarm", island: "cinder" }, { from: 36284, to: 36380, place: "coldstore", island: "cinder" }, { from: 37950, to: 38060, place: "streets", island: "humans" },
    ]}
  />
);
export const ZombieIslandPart15: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#05002A" }}>
    <Sequence from={-P15.start} layout="none" name="global-time">
      <ThreeFilm create={(_r, env) => createPart15(env)} />
      <Part15Hud />
    </Sequence>
    <Audio src={staticFile("zombie-island/audio/mix-p15.flac")} />
  </AbsoluteFill>
);
