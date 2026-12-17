/** Mars Air Part 12 (503.53–542.33 s): the toll, a message to Earth, the twenty, the strike. Global frames. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm } from "./three/engine";
import { createPart12 } from "./part12/world";
import { Part12Sound } from "./sound/Part12Sound";
import type { Timeline } from "../../components/hybrid-kit";
import { P12 } from "./cues";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const MarsAirPart12: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#0A0022" }}>
    <Sequence from={-P12.start} durationInFrames={P12.start + P12.total} layout="none" name="global-time">
      <ThreeFilm create={(r, env) => createPart12(r, env)} />
      <Audio src={staticFile("mars-air/voiceover.mp3")} />
      <Part12Sound timeline={timeline} />
    </Sequence>
  </AbsoluteFill>
);
