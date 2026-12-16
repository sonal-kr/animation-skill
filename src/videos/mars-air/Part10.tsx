/** Mars Air Part 10 (411.33–459.33 s): the storm, batteries, air loans. Global frames. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm } from "./three/engine";
import { createPart10 } from "./part10/world";
import { Part10Sound } from "./sound/Part10Sound";
import type { Timeline } from "../../components/hybrid-kit";
import { P10 } from "./cues";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const MarsAirPart10: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#0A0022" }}>
    <Sequence from={-P10.start} durationInFrames={P10.start + P10.total} layout="none" name="global-time">
      <ThreeFilm create={(r, env) => createPart10(r, env)} />
      <Audio src={staticFile("mars-air/voiceover.mp3")} />
      <Part10Sound timeline={timeline} />
    </Sequence>
  </AbsoluteFill>
);
