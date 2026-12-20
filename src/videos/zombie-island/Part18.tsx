/** Zombie Island Part 18 (713.2 to 753.8 s, frames 42790 to 45230): the call, the beam, the shelter, eleven in the cold, Dorran voted out. Drawn on GLOBAL frames inside a shifted sequence. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { P18 } from "./cues";
import { IslandHUD } from "./hud/IslandHUD";
import { createPart18 } from "./part18/world";
import { ThreeFilm } from "./three/engine";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const Part18Hud: React.FC = () => (
  <IslandHUD
    show={[{ from: 43556, to: 43640, mode: "full" }, { from: 44384, to: 44474, mode: "full" }, { from: 44566, to: 44640, mode: "full" }, { from: 44892, to: 44950, mode: "full" }, { from: 45112, to: 45260, mode: "full" }]}
    places={[
      { from: 43078, to: 43140, place: "home", island: "juniper" }, { from: 43976, to: 44080, place: "ring", island: "ledger" }, { from: 44184, to: 44270, place: "square", island: "ledger" }, { from: 44500, to: 44562, place: "stone", island: "cinder" }, { from: 44780, to: 44860, place: "coldstore", island: "cinder" },
    ]}
  />
);
export const ZombieIslandPart18: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#05002A" }}>
    <Sequence from={-P18.start} layout="none" name="global-time">
      <ThreeFilm create={(_r, env) => createPart18(env)} />
      <Part18Hud />
    </Sequence>
    <Audio src={staticFile("zombie-island/audio/mix-p18.flac")} />
  </AbsoluteFill>
);
