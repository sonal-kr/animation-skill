/** Mars Air Part 8 (319.20–362.87 s): the twelve, the sealed module, two days of air. Global frames. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm } from "./three/engine";
import { createPart8 } from "./part8/world";
import { Part8Sound } from "./sound/Part8Sound";
import type { Timeline } from "../../components/hybrid-kit";
import { P8 } from "./cues";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const MarsAirPart8: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#0A0022" }}>
    <Sequence from={-P8.start} durationInFrames={P8.start + P8.total} layout="none" name="global-time">
      <ThreeFilm create={(r, env) => createPart8(r, env)} />
      <Audio src={staticFile("mars-air/voiceover.mp3")} />
      <Part8Sound timeline={timeline} />
    </Sequence>
  </AbsoluteFill>
);
