/**
 * Warm Stars (Video 2) — Part 1 composition: S01 → S02 → S03, voiceover, music bed, SFX.
 * Global frames come from public/warm-stars/timeline.json (60 fps). Parts are composable:
 * each later part continues from the previous part's last scene.
 */
import React from "react";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { SeamlessSeries, VoiceoverProvider, type Timeline } from "../../components/hybrid-kit";
import { P1 } from "./cues";
import { S01NineHundredLightYears } from "./scenes/S01-NineHundredLightYears";
import { S02MirrorOne } from "./scenes/S02-MirrorOne";
import { S03TenThousandYears } from "./scenes/S03-TenThousandYears";
import { Part1Sound } from "./sound/Part1Sound";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const WARM_STARS_SLUG = "warm-stars";

export const Part1Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S01-nine-hundred-light-years",
        durationInFrames: P1.S01.duration,
        node: <S01NineHundredLightYears />,
        out: { kind: "zDive", frames: P1.S01.out, props: { focusX: 0.49, focusY: 0.5, openX: 0.62, openY: 0.42, depth: 10, rim: "#FFB21E" } },
      },
      {
        id: "S02-mirror-one",
        durationInFrames: P1.S02.duration,
        node: <S02MirrorOne />,
        out: { kind: "whip", frames: P1.S02.out, props: { direction: "left", slabColors: ["#1E1580", "#FFE36A", "#13105A"] } },
      },
      { id: "S03-ten-thousand-years", durationInFrames: P1.S03.duration, node: <S03TenThousandYears /> },
    ]}
  />
);

export const WarmStarsPart1: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <VoiceoverProvider timeline={timeline} audioSrc={staticFile("warm-stars/voiceover-amp.wav")}>
    <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
      <Part1Scenes />
      <Audio src={staticFile("warm-stars/voiceover.mp3")} />
      <Part1Sound timeline={timeline} />
    </AbsoluteFill>
  </VoiceoverProvider>
);
