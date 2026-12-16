/** Mars Air Part 1 (0–42.15 s): picture = one continuous 3D shot; sound on global frames. */
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm } from "./three/engine";
import { createPart1 } from "./part1/world";
import { Part1Sound } from "./sound/Part1Sound";
import type { Timeline } from "../../components/hybrid-kit";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const MarsAirPart1: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#0A0022" }}>
    <ThreeFilm create={(_r, env) => createPart1(env)} />
    <Audio src={staticFile("mars-air/voiceover.mp3")} />
    <Part1Sound timeline={timeline} />
  </AbsoluteFill>
);
