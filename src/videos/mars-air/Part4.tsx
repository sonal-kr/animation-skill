/** Mars Air Part 4 (128.80–179.30 s): shared luck, the fourth Mars, MOXIE, the three tests. Global frames. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm } from "./three/engine";
import { createPart4 } from "./part4/world";
import { Part4Sound } from "./sound/Part4Sound";
import type { Timeline } from "../../components/hybrid-kit";
import { P4 } from "./cues";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const MarsAirPart4: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#0A0022" }}>
    <Sequence from={-P4.start} durationInFrames={P4.start + P4.total} layout="none" name="global-time">
      <ThreeFilm create={(r, env) => createPart4(r, env)} />
      <Audio src={staticFile("mars-air/voiceover.mp3")} />
      <Part4Sound timeline={timeline} />
    </Sequence>
  </AbsoluteFill>
);
