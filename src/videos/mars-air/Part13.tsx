/** Mars Air Part 13 (542.33–582.33 s): month 26, the scan, the Long Dark. Global frames. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm } from "./three/engine";
import { createPart13 } from "./part13/world";
import { Part13Sound } from "./sound/Part13Sound";
import type { Timeline } from "../../components/hybrid-kit";
import { P13 } from "./cues";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const MarsAirPart13: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#0A0022" }}>
    <Sequence from={-P13.start} durationInFrames={P13.start + P13.total} layout="none" name="global-time">
      <ThreeFilm create={(r, env) => createPart13(r, env)} />
      <Audio src={staticFile("mars-air/voiceover.mp3")} />
      <Part13Sound timeline={timeline} />
    </Sequence>
  </AbsoluteFill>
);
