/** Zombie Island Part 10 (389.9 to 432.5 s, frames 23392 to 25948): Cinder draws the line at the water, then three walls go up. Drawn on GLOBAL frames inside a shifted sequence. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { P10 } from "./cues";
import { IslandHUD } from "./hud/IslandHUD";
import { createPart10 } from "./part10/world";
import { ThreeFilm } from "./three/engine";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const Part10Hud: React.FC = () => (
  <IslandHUD
    show={[{ from: 24980, to: 25186, mode: "full" }, { from: 25434, to: 25532, mode: "full" }, { from: 25860, to: 25990, mode: "full" }]}
    places={[
      { from: 23440, to: 23570, place: "cove", island: "cinder" }, { from: 24690, to: 24820, place: "gate", island: "ledger" }, { from: 25220, to: 25340, place: "stone", island: "cinder" },
      { from: 25556, to: 25680, place: "wall", island: "juniper" },
    ]}
  />
);
export const ZombieIslandPart10: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#05002A" }}>
    <Sequence from={-P10.start} layout="none" name="global-time">
      <ThreeFilm create={(_r, env) => createPart10(env)} />
      <Part10Hud />
    </Sequence>
    <Audio src={staticFile("zombie-island/audio/mix-p10.flac")} />
  </AbsoluteFill>
);
