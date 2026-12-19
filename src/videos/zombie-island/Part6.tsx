/** Zombie Island Part 6 (213.7 to 258.5 s, frames 12820 to 15510): Cinder's first night, the first frozen person, night two begins. Drawn on GLOBAL frames inside a shifted sequence. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { P6 } from "./cues";
import { IslandHUD } from "./hud/IslandHUD";
import { createPart6 } from "./part6/world";
import { ThreeFilm } from "./three/engine";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const Part6Hud: React.FC = () => (
  <IslandHUD
    show={[{ from: 12730, to: 12880, mode: "full" }, { from: 14456, to: 14604, mode: "full" }, { from: 15378, to: 15556, mode: "full" }, { from: 15698, to: 15850, mode: "full" }]}
    places={[
      { from: 13104, to: 13240, place: "bedrooms", island: "cinder" }, { from: 13796, to: 13872, place: "cannery", island: "cinder" }, { from: 13934, to: 14060, place: "coldstore", island: "cinder" },
      { from: 15168, to: 15300, place: "streets", island: "ledger" },
    ]}
  />
);
export const ZombieIslandPart6: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#05002A" }}>
    <Sequence from={-P6.start} layout="none" name="global-time">
      <ThreeFilm create={(_r, env) => createPart6(env)} />
      <Part6Hud />
    </Sequence>
    <Audio src={staticFile("zombie-island/audio/mix-p6.flac")} />
  </AbsoluteFill>
);
