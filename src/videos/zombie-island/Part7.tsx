/** Zombie Island Part 7 (258.5 to 304.0 s, frames 15510 to 18240): the outbreak on two islands, Juniper's diary, turn two, Cinder's road goes up. Drawn on GLOBAL frames inside a shifted sequence. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { P7 } from "./cues";
import { IslandHUD } from "./hud/IslandHUD";
import { createPart7 } from "./part7/world";
import { ThreeFilm } from "./three/engine";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const Part7Hud: React.FC = () => (
  <IslandHUD
    show={[{ from: 15378, to: 15556, mode: "full" }, { from: 15698, to: 15850, mode: "full" }, { from: 16292, to: 16590, mode: "full" }, { from: 17974, to: 18120, mode: "full" }]}
    places={[
      { from: 15556, to: 15700, place: "streets", island: "humans" }, { from: 15910, to: 16060, place: "town", island: "juniper" }, { from: 17210, to: 17350, place: "causeway", island: "cinder" },
    ]}
  />
);
export const ZombieIslandPart7: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#05002A" }}>
    <Sequence from={-P7.start} layout="none" name="global-time">
      <ThreeFilm create={(_r, env) => createPart7(env)} />
      <Part7Hud />
    </Sequence>
    <Audio src={staticFile("zombie-island/audio/mix-p7.flac")} />
  </AbsoluteFill>
);
