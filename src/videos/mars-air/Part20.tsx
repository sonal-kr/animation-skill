/** Mars Air Part 20 (827.47–874.20 s): the three tests. Global frames. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm } from "./three/engine";
import { createPart20 } from "./part20/world";
import { Part20Sound } from "./sound/Part20Sound";
import type { Timeline } from "../../components/hybrid-kit";
import { P20 } from "./cues";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const MarsAirPart20: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#0A0022" }}>
    <Sequence from={-P20.start} durationInFrames={P20.start + P20.total} layout="none" name="global-time">
      <ThreeFilm create={(r, env) => createPart20(r, env)} />
      <Audio src={staticFile("mars-air/voiceover.mp3")} />
      <Part20Sound timeline={timeline} />
    </Sequence>
  </AbsoluteFill>
);
