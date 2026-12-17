/** Mars Air Part 21 (874.20–913.20 s): the verdict. Global frames. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm } from "./three/engine";
import { createPart21 } from "./part21/world";
import { Part21Sound } from "./sound/Part21Sound";
import type { Timeline } from "../../components/hybrid-kit";
import { P21 } from "./cues";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const MarsAirPart21: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#0A0022" }}>
    <Sequence from={-P21.start} durationInFrames={P21.start + P21.total} layout="none" name="global-time">
      <ThreeFilm create={(r, env) => createPart21(r, env)} />
      <Audio src={staticFile("mars-air/voiceover.mp3")} />
      <Part21Sound timeline={timeline} />
    </Sequence>
  </AbsoluteFill>
);
