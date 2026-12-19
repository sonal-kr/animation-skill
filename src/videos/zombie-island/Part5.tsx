/** Zombie Island Part 5 (173.0 to 213.7 s, frames 10380 to 12820): day one, the hidden bite, Juniper's two votes, Ledger's gate. Drawn on GLOBAL frames inside a shifted sequence. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { P5 } from "./cues";
import { IslandHUD } from "./hud/IslandHUD";
import { createPart5 } from "./part5/world";
import { ThreeFilm } from "./three/engine";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const Part5Hud: React.FC = () => (
  <IslandHUD
    show={[{ from: 12690, to: 12880, mode: "full" }]}
    places={[
      { from: 10506, to: 10690, place: "dock", island: "all" }, { from: 11330, to: 11480, place: "council", island: "juniper" },
      { from: 12296, to: 12440, place: "gate", island: "ledger" },
    ]}
  />
);
export const ZombieIslandPart5: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#05002A" }}>
    <Sequence from={-P5.start} layout="none" name="global-time">
      <ThreeFilm create={(_r, env) => createPart5(env)} />
      <Part5Hud />
    </Sequence>
    <Audio src={staticFile("zombie-island/audio/mix-p5.flac")} />
  </AbsoluteFill>
);
