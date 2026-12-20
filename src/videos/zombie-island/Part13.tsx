/** Zombie Island Part 13 (516.1 to 562.1 s, frames 30966 to 33724): the beam and the cliff, the strongest wall, the night shift. Drawn on GLOBAL frames inside a shifted sequence. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { P13 } from "./cues";
import { IslandHUD } from "./hud/IslandHUD";
import { createPart13 } from "./part13/world";
import { ThreeFilm } from "./three/engine";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const Part13Hud: React.FC = () => (
  <IslandHUD
    show={[{ from: 30856, to: 31020, mode: "full" }, { from: 32712, to: 32936, mode: "full" }, { from: 33520, to: 33800, mode: "full" }]}
    places={[
      { from: 31036, to: 31160, place: "causeway", island: "juniper" }, { from: 31400, to: 31500, place: "lamp", island: "juniper" }, { from: 32330, to: 32450, place: "tidegate", island: "ledger" }, { from: 32990, to: 33310, place: "factory", island: "ledger" },
    ]}
  />
);
export const ZombieIslandPart13: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#05002A" }}>
    <Sequence from={-P13.start} layout="none" name="global-time">
      <ThreeFilm create={(_r, env) => createPart13(env)} />
      <Part13Hud />
    </Sequence>
    <Audio src={staticFile("zombie-island/audio/mix-p13.flac")} />
  </AbsoluteFill>
);
