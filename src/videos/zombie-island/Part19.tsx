/** Zombie Island Part 19 (753.8 to 794.5 s, frames 45230 to 47670): day 120, the station, the island not for sale, the tags stay, test one. Drawn on GLOBAL frames inside a shifted sequence. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { P19 } from "./cues";
import { IslandHUD } from "./hud/IslandHUD";
import { createPart19 } from "./part19/world";
import { ThreeFilm } from "./three/engine";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const Part19Hud: React.FC = () => (
  <IslandHUD
    show={[{ from: 45112, to: 45260, mode: "full" }, { from: 45640, to: 45720, mode: "full" }]}
    places={[
      { from: 45430, to: 45560, place: "dock", island: "humans" }, { from: 45760, to: 45860, place: "council", island: "juniper" }, { from: 46550, to: 46660, place: "square", island: "cinder" },
    ]}
  />
);
export const ZombieIslandPart19: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#05002A" }}>
    <Sequence from={-P19.start} layout="none" name="global-time">
      <ThreeFilm create={(_r, env) => createPart19(env)} />
      <Part19Hud />
    </Sequence>
    <Audio src={staticFile("zombie-island/audio/mix-p19.flac")} />
  </AbsoluteFill>
);
