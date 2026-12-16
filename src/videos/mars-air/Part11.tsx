/** Mars Air Part 11 (459.33–503.53 s): Ledger runs dry, forty-four; no AI, a hundred and three. Global frames. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm } from "./three/engine";
import { createPart11 } from "./part11/world";
import { Part11Sound } from "./sound/Part11Sound";
import type { Timeline } from "../../components/hybrid-kit";
import { P11 } from "./cues";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const MarsAirPart11: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#0A0022" }}>
    <Sequence from={-P11.start} durationInFrames={P11.start + P11.total} layout="none" name="global-time">
      <ThreeFilm create={(r, env) => createPart11(r, env)} />
      <Audio src={staticFile("mars-air/voiceover.mp3")} />
      <Part11Sound timeline={timeline} />
    </Sequence>
  </AbsoluteFill>
);
