/** Zombie Island Part 20 (794.5 to 843.5 s, frames 47670 to 50610): one lantern for every life, four lines on the flight deck, 85 percent. Drawn on GLOBAL frames inside a shifted sequence. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { P20 } from "./cues";
import { IslandHUD } from "./hud/IslandHUD";
import { createPart20 } from "./part20/world";
import { ThreeFilm } from "./three/engine";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const Part20Hud: React.FC = () => (
  <IslandHUD
    show={[{ from: 50296, to: 50412, mode: "full" }]}
    places={[
      { from: 48800, to: 48930, place: "deck", island: "humans" }, { from: 50080, to: 50200, place: "dock", island: "juniper" },
    ]}
  />
);
export const ZombieIslandPart20: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#05002A" }}>
    <Sequence from={-P20.start} layout="none" name="global-time">
      <ThreeFilm create={(_r, env) => createPart20(env)} />
      <Part20Hud />
    </Sequence>
    <Audio src={staticFile("zombie-island/audio/mix-p20.flac")} />
  </AbsoluteFill>
);
