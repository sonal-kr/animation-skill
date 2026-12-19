/** Zombie Island Part 2 (39.3 to 81.8 s, frames 2356 to 4906): the same camera move goes on. Drawn on GLOBAL frames inside a shifted sequence. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { P2, W2 } from "./cues";
import { IslandHUD } from "./hud/IslandHUD";
import { createPart2 } from "./part2/world";
import { ThreeFilm } from "./three/engine";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const Part2Hud: React.FC = () => (
  <IslandHUD
    show={[]}
    places={[
      { from: 2500, to: 2640, place: "town", island: "ledger" }, { from: 3176, to: 3320, place: "cliff", island: "cinder" },
      { from: 3600, to: 3770, place: "later", island: "all" }, { from: 3826, to: 3990, place: "later", island: "all" }, { from: 4150, to: 4300, place: "later", island: "all" },
      { from: W2.end + 30, to: 4670, place: "end", island: "all" },
    ]}
  />
);
export const ZombieIslandPart2: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#05002A" }}>
    <Sequence from={-P2.start} layout="none" name="global-time">
      <ThreeFilm create={(_r, env) => createPart2(env)} />
      <Part2Hud />
    </Sequence>
    <Audio src={staticFile("zombie-island/audio/mix-p2.flac")} />
  </AbsoluteFill>
);
