/** Zombie Island Part 21 (843.5 to 880.6 s, frames 50610 to 52836): the end: one gate, two islands, the last entry. Drawn on GLOBAL frames inside a shifted sequence. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { P21 } from "./cues";
import { IslandHUD } from "./hud/IslandHUD";
import { createPart21 } from "./part21/world";
import { ThreeFilm } from "./three/engine";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const Part21Hud: React.FC = () => (
  <IslandHUD
    show={[{ from: 1, to: 2, mode: "full" }]}
    places={[
      { from: 51640, to: 51760, place: "bedrooms", island: "cinder" }, { from: 51880, to: 51980, place: "council", island: "juniper" }, { from: 52266, to: 52370, place: "coldstore", island: "cinder" },
    ]}
  />
);
export const ZombieIslandPart21: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#05002A" }}>
    <Sequence from={-P21.start} layout="none" name="global-time">
      <ThreeFilm create={(_r, env) => createPart21(env)} />
      <Part21Hud />
    </Sequence>
    <Audio src={staticFile("zombie-island/audio/mix-p21.flac")} />
  </AbsoluteFill>
);
