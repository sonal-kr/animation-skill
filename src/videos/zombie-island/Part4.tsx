/** Zombie Island Part 4 (127.2 to 173.0 s, frames 7634 to 10380): what is real, what our dead can do, the three tests. Drawn on GLOBAL frames inside a shifted sequence. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { P4, W3 } from "./cues";
import { IslandHUD } from "./hud/IslandHUD";
import { createPart4 } from "./part4/world";
import { ThreeFilm } from "./three/engine";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

/** the scoreboard only finishes leaving here; real places and our zombies have no score */
export const Part4Hud: React.FC = () => (
  <IslandHUD
    show={[{ from: W3.watch - 6, to: 7672, mode: "full", fill: true }]}
    places={[
      { from: 7772, to: 8010, place: "holyisland", island: "all" }, { from: 8496, to: 8740, place: "rainforest", island: "all" },
      { from: 8996, to: 9200, place: "causeway", island: "all" }, { from: 9752, to: 9850, place: "maproom", island: "all" },
    ]}
  />
);
export const ZombieIslandPart4: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#05002A" }}>
    <Sequence from={-P4.start} layout="none" name="global-time">
      <ThreeFilm create={(_r, env) => createPart4(env)} />
      <Part4Hud />
    </Sequence>
    <Audio src={staticFile("zombie-island/audio/mix-p4.flac")} />
  </AbsoluteFill>
);
