/** Zombie Island Part 17 (679.7 to 713.2 s, frames 40780 to 42790): day 100, two thousand, the council's one point, the switch. Drawn on GLOBAL frames inside a shifted sequence. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { P17 } from "./cues";
import { IslandHUD } from "./hud/IslandHUD";
import { createPart17 } from "./part17/world";
import { ThreeFilm } from "./three/engine";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const Part17Hud: React.FC = () => (
  <IslandHUD
    show={[{ from: 40690, to: 40880, mode: "full" }]}
    places={[
      { from: 41330, to: 41440, place: "council", island: "juniper" }, { from: 42226, to: 42340, place: "wall", island: "juniper" }, { from: 42460, to: 42560, place: "lamp", island: "juniper" },
    ]}
  />
);
export const ZombieIslandPart17: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#05002A" }}>
    <Sequence from={-P17.start} layout="none" name="global-time">
      <ThreeFilm create={(_r, env) => createPart17(env)} />
      <Part17Hud />
    </Sequence>
    <Audio src={staticFile("zombie-island/audio/mix-p17.flac")} />
  </AbsoluteFill>
);
