/** Zombie Island Part 11 (432.5 to 480.0 s, frames 25948 to 28798): the ghost boats, two in the cold, six hundred at three walls, twenty days of food. Drawn on GLOBAL frames inside a shifted sequence. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { P11 } from "./cues";
import { IslandHUD } from "./hud/IslandHUD";
import { createPart11 } from "./part11/world";
import { ThreeFilm } from "./three/engine";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const Part11Hud: React.FC = () => (
  <IslandHUD
    show={[{ from: 25860, to: 25990, mode: "full" }, { from: 26652, to: 26770, mode: "full" }, { from: 26922, to: 27036, mode: "full" }, { from: 28650, to: 28830, mode: "full" }]}
    places={[
      { from: 26030, to: 26170, place: "cove", island: "cinder" }, { from: 26560, to: 26650, place: "stone", island: "cinder" }, { from: 26886, to: 26990, place: "coldstore", island: "cinder" },
      { from: 27350, to: 27480, place: "causeway", island: "juniper" }, { from: 28030, to: 28150, place: "pantry", island: "ledger" },
    ]}
  />
);
export const ZombieIslandPart11: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#05002A" }}>
    <Sequence from={-P11.start} layout="none" name="global-time">
      <ThreeFilm create={(_r, env) => createPart11(env)} />
      <Part11Hud />
    </Sequence>
    <Audio src={staticFile("zombie-island/audio/mix-p11.flac")} />
  </AbsoluteFill>
);
