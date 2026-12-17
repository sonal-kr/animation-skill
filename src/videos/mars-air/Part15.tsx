/** Mars Air Part 15 (628.60–668.33 s): the sun comes back, who leaves. Global frames. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm } from "./three/engine";
import { createPart15 } from "./part15/world";
import { Part15Sound } from "./sound/Part15Sound";
import type { Timeline } from "../../components/hybrid-kit";
import { P15 } from "./cues";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const MarsAirPart15: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#0A0022" }}>
    <Sequence from={-P15.start} durationInFrames={P15.start + P15.total} layout="none" name="global-time">
      <ThreeFilm create={(r, env) => createPart15(r, env)} />
      <Audio src={staticFile("mars-air/voiceover.mp3")} />
      <Part15Sound timeline={timeline} />
    </Sequence>
  </AbsoluteFill>
);
