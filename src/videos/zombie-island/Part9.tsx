/** Zombie Island Part 9 (351.6 to 389.9 s, frames 21096 to 23392): do you let them in? Juniper, Ledger and the humans decide. Drawn on GLOBAL frames inside a shifted sequence. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { P9 } from "./cues";
import { IslandHUD } from "./hud/IslandHUD";
import { createPart9 } from "./part9/world";
import { ThreeFilm } from "./three/engine";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const Part9Hud: React.FC = () => (
  <IslandHUD
    show={[{ from: 21752, to: 21846, mode: "full" }, { from: 22334, to: 22536, mode: "full" }, { from: 22558, to: 22680, mode: "full" }, { from: 22836, to: 23008, mode: "full" }, { from: 23296, to: 23410, mode: "full" }]}
    places={[
      { from: 21296, to: 21420, place: "council", island: "juniper" }, { from: 21870, to: 21990, place: "school", island: "juniper" }, { from: 22690, to: 22810, place: "dock", island: "ledger" },
      { from: 23050, to: 23150, place: "gate", island: "humans" },
    ]}
  />
);
export const ZombieIslandPart9: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#05002A" }}>
    <Sequence from={-P9.start} layout="none" name="global-time">
      <ThreeFilm create={(_r, env) => createPart9(env)} />
      <Part9Hud />
    </Sequence>
    <Audio src={staticFile("zombie-island/audio/mix-p9.flac")} />
  </AbsoluteFill>
);
