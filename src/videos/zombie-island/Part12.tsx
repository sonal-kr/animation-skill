/** Zombie Island Part 12 (480.0 to 516.1 s, frames 28798 to 30966): the dead walk along the sea floor, every North Sands, Ledger pawns its island. Drawn on GLOBAL frames inside a shifted sequence. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { P12 } from "./cues";
import { IslandHUD } from "./hud/IslandHUD";
import { createPart12 } from "./part12/world";
import { ThreeFilm } from "./three/engine";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const Part12Hud: React.FC = () => (
  <IslandHUD
    show={[{ from: 28640, to: 28890, mode: "full" }, { from: 30856, to: 31060, mode: "full" }]}
    places={[
      { from: 29716, to: 29768, place: "northSands", island: "juniper" }, { from: 29780, to: 29834, place: "northSands", island: "ledger" }, { from: 29845, to: 29898, place: "northSands", island: "humans" }, { from: 29912, to: 30060, place: "northSands", island: "cinder" },
    ]}
  />
);
export const ZombieIslandPart12: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#05002A" }}>
    <Sequence from={-P12.start} layout="none" name="global-time">
      <ThreeFilm create={(_r, env) => createPart12(env)} />
      <Part12Hud />
    </Sequence>
    <Audio src={staticFile("zombie-island/audio/mix-p12.flac")} />
  </AbsoluteFill>
);
