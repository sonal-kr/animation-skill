/** Zombie Island Part 1 (0 to 39.3 s): one continuous 3D shot + scoreboard when it matters + one finished voice-first mix. */
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { W1 } from "./cues";
import { IslandHUD } from "./hud/IslandHUD";
import { createPart1 } from "./part1/world";
import { ThreeFilm } from "./three/engine";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const Part1Hud: React.FC = () => (
  <IslandHUD
    show={[{ from: W1.keep - 10, to: 1496, mode: "alive", fill: true }]}
    places={[{ from: 404, to: 548, place: "mainland", island: "all" }, { from: W1.stone, to: 800, place: "causeway", island: "juniper" }, { from: 1100, to: 1240, place: "town", island: "juniper" }, { from: 1712, to: 1850, place: "lighthouse", island: "juniper" }]}
  />
);
export const ZombieIslandPart1: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#05002A" }}>
    <ThreeFilm create={(_r, env) => createPart1(env)} />
    <Part1Hud />
    <Audio src={staticFile("zombie-island/audio/mix-p1.flac")} />
  </AbsoluteFill>
);
