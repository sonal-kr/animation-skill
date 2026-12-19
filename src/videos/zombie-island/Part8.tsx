/** Zombie Island Part 8 (304.0 to 351.6 s, frames 18240 to 21096): four hundred on three roads, Juniper's wall breaks, sixty people on boats, Samoa 1918. Drawn on GLOBAL frames inside a shifted sequence. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { P8 } from "./cues";
import { IslandHUD } from "./hud/IslandHUD";
import { createPart8 } from "./part8/world";
import { ThreeFilm } from "./three/engine";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const Part8Hud: React.FC = () => (
  <IslandHUD
    show={[{ from: 19044, to: 19168, mode: "full" }, { from: 19484, to: 19752, mode: "full" }]}
    places={[
      { from: 18400, to: 18560, place: "causeway", island: "all" }, { from: 18936, to: 19036, place: "wall", island: "juniper" }, { from: 19978, to: 20086, place: "dock", island: "all" },
      { from: 20346, to: 20450, place: "samoa", island: "all" },
    ]}
  />
);
export const ZombieIslandPart8: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#05002A" }}>
    <Sequence from={-P8.start} layout="none" name="global-time">
      <ThreeFilm create={(_r, env) => createPart8(env)} />
      <Part8Hud />
    </Sequence>
    <Audio src={staticFile("zombie-island/audio/mix-p8.flac")} />
  </AbsoluteFill>
);
