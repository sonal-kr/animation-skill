/** Mars Air Part 1 (0–42.15 s): picture = one continuous 3D shot; sound on global frames. */
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm } from "./three/engine";
import { createPart1 } from "./part1/world";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const MarsAirPart1: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#0A0022" }}>
    <ThreeFilm create={(_r, env) => createPart1(env)} />
    <Audio src={staticFile("mars-air/voiceover.mp3")} />
  </AbsoluteFill>
);
