/** Mars Air Part 2 (42.15–86.62 s): the shot continues; everything runs on global frames. */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { ThreeFilm } from "./three/engine";
import { createPart2 } from "./part2/world";
import type { Timeline } from "../../components/hybrid-kit";
import { P2 } from "./cues";
import { Part2Sound } from "./sound/Part2Sound";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const MarsAirPart2: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
    <AbsoluteFill style={{ backgroundColor: "#0A0022" }}>
      <Sequence from={-P2.start} durationInFrames={P2.start + P2.total} layout="none" name="global-time">
        <ThreeFilm create={(_r, env) => createPart2(env)} />
        <Audio src={staticFile("mars-air/voiceover.mp3")} />
        <Part2Sound timeline={timeline} />
      </Sequence>
    </AbsoluteFill>
);
