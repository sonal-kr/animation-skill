/** Zombie Island Part 3 (81.8 to 127.2 s, frames 4906 to 7634): how the game works. Drawn on GLOBAL frames inside a shifted sequence. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { P3, W3 } from "./cues";
import { IslandHUD } from "./hud/IslandHUD";
import { createPart3 } from "./part3/world";
import { ThreeFilm } from "./three/engine";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const Part3Hud: React.FC = () => (
  <IslandHUD
    show={[{ from: W3.watch - 6, to: 7636, mode: "full", fill: true }]}
    marks={[
      { from: 7326, to: 7390, row: "alive", text: "WHO'S ALIVE" }, { from: 7396, to: 7446, row: "lost", text: "WHO'S LOST" },
      { from: 7452, to: 7532, row: "wall", text: "HOW STRONG THE WALL IS" }, { from: 7540, to: 7602, row: "food", text: "DAYS OF FOOD LEFT" },
    ]}
    places={[{ from: 5026, to: 5130, place: "maproom", island: "all" }]}
  />
);
export const ZombieIslandPart3: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#05002A" }}>
    <Sequence from={-P3.start} layout="none" name="global-time">
      <ThreeFilm create={(_r, env) => createPart3(env)} />
      <Part3Hud />
    </Sequence>
    <Audio src={staticFile("zombie-island/audio/mix-p3.flac")} />
  </AbsoluteFill>
);
