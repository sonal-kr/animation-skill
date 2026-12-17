/** Mars Air Part 16 (668.33–700.43 s): the third try, nobody takes the key. Global frames. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm } from "./three/engine";
import { createPart16 } from "./part16/world";
import { Part16Sound } from "./sound/Part16Sound";
import type { Timeline } from "../../components/hybrid-kit";
import { P16 } from "./cues";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const MarsAirPart16: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#0A0022" }}>
    <Sequence from={-P16.start} durationInFrames={P16.start + P16.total} layout="none" name="global-time">
      <ThreeFilm create={(r, env) => createPart16(r, env)} />
      <Audio src={staticFile("mars-air/voiceover.mp3")} />
      <Part16Sound timeline={timeline} />
    </Sequence>
  </AbsoluteFill>
);
