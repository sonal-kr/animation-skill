/** Mars Air Part 6 (229.30–277.33 s): Juniper's turn, the shared breakdown, day 127. Global frames. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm } from "./three/engine";
import { createPart6 } from "./part6/world";
import { Part6Sound } from "./sound/Part6Sound";
import type { Timeline } from "../../components/hybrid-kit";
import { P6 } from "./cues";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const MarsAirPart6: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#0A0022" }}>
    <Sequence from={-P6.start} durationInFrames={P6.start + P6.total} layout="none" name="global-time">
      <ThreeFilm create={(r, env) => createPart6(r, env)} />
      <Audio src={staticFile("mars-air/voiceover.mp3")} />
      <Part6Sound timeline={timeline} />
    </Sequence>
  </AbsoluteFill>
);
