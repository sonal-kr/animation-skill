/** Zombie Island Part 14 (562.1 to 598.0 s, frames 33724 to 35880): the contract, the electric beaches, the election, Cinder goes dark. Drawn on GLOBAL frames inside a shifted sequence. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { P14 } from "./cues";
import { IslandHUD } from "./hud/IslandHUD";
import { createPart14 } from "./part14/world";
import { ThreeFilm } from "./three/engine";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const Part14Hud: React.FC = () => (
  <IslandHUD
    show={[{ from: 33520, to: 33800, mode: "full" }, { from: 34258, to: 34362, mode: "full" }, { from: 34500, to: 34572, mode: "full" }, { from: 35838, to: 35976, mode: "full" }]}
    places={[
      { from: 34066, to: 34200, place: "northSands", island: "cinder" }, { from: 34392, to: 34494, place: "coldstore", island: "cinder" }, { from: 34602, to: 34700, place: "square", island: "humans" }, { from: 35160, to: 35260, place: "bedrooms", island: "cinder" }, { from: 35390, to: 35520, place: "lamp", island: "cinder" },
    ]}
  />
);
export const ZombieIslandPart14: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#05002A" }}>
    <Sequence from={-P14.start} layout="none" name="global-time">
      <ThreeFilm create={(_r, env) => createPart14(env)} />
      <Part14Hud />
    </Sequence>
    <Audio src={staticFile("zombie-island/audio/mix-p14.flac")} />
  </AbsoluteFill>
);
