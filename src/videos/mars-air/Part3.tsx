/** Mars Air Part 3 (86.62–128.80 s): how the game works. Global frames. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm } from "./three/engine";
import { createPart3 } from "./part3/world";
import type { Timeline } from "../../components/hybrid-kit";
import { P3 } from "./cues";
import { Part3Sound } from "./sound/Part3Sound";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const MarsAirPart3: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#0A0022" }}>
    <Sequence from={-P3.start} durationInFrames={P3.start + P3.total} layout="none" name="global-time">
      <ThreeFilm create={(r, env) => createPart3(r, env)} />
      <Audio src={staticFile("mars-air/voiceover.mp3")} />
      <Part3Sound timeline={timeline} />
    </Sequence>
  </AbsoluteFill>
);
