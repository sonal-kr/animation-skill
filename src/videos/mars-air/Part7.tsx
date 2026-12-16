/** Mars Air Part 7 (277.33–319.20 s): the question, TURN 2, ice rights, wristbands. Global frames. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm } from "./three/engine";
import { createPart7 } from "./part7/world";
import { Part7Sound } from "./sound/Part7Sound";
import type { Timeline } from "../../components/hybrid-kit";
import { P7 } from "./cues";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const MarsAirPart7: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#0A0022" }}>
    <Sequence from={-P7.start} durationInFrames={P7.start + P7.total} layout="none" name="global-time">
      <ThreeFilm create={(r, env) => createPart7(r, env)} />
      <Audio src={staticFile("mars-air/voiceover.mp3")} />
      <Part7Sound timeline={timeline} />
    </Sequence>
  </AbsoluteFill>
);
