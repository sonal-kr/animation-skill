/** Mars Air Part 19 (785.93–827.47 s): seven keys, the dark beacon, one word. Global frames. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm } from "./three/engine";
import { createPart19 } from "./part19/world";
import { Part19Sound } from "./sound/Part19Sound";
import type { Timeline } from "../../components/hybrid-kit";
import { P19 } from "./cues";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const MarsAirPart19: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#0A0022" }}>
    <Sequence from={-P19.start} durationInFrames={P19.start + P19.total} layout="none" name="global-time">
      <ThreeFilm create={(r, env) => createPart19(r, env)} />
      <Audio src={staticFile("mars-air/voiceover.mp3")} />
      <Part19Sound timeline={timeline} />
    </Sequence>
  </AbsoluteFill>
);
