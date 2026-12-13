/**
 * Ask AI (video 4) compositions. Part 1: S01 → zDive → S02 → whip → S03 → matchMorph → S04 → zDive → S05 → whip → S06.
 * Voiceover, amplitude and sound cues run on GLOBAL frames (public/ask-ai/timeline), so parts compose into
 * the full video later; each later part continues from the previous part's last frame.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { SeamlessSeries, VoiceoverProvider, springAt, rgba, type Timeline } from "../../components/hybrid-kit";
import { P1, P2, P3, W3 } from "./cues";
import { PAL } from "./props/palette";
import { S01PressEnter } from "./scenes/S01-PressEnter";
import { S02BillionsInABlink } from "./scenes/S02-BillionsInABlink";
import { S03NoIdeaHowItEnds, S03_BLOCK_PATH } from "./scenes/S03-NoIdeaHowItEnds";
import { S04JustGuessing, S04_SCREEN_PATH } from "./scenes/S04-JustGuessing";
import { S05TheMicroscope } from "./scenes/S05-TheMicroscope";
import { S06FollowYourQuestion } from "./scenes/S06-FollowYourQuestion";
import { S07ChoppedIntoPieces } from "./scenes/S07-ChoppedIntoPieces";
import { S08Strawberry } from "./scenes/S08-Strawberry";
import { S09RowOfNumbers } from "./scenes/S09-RowOfNumbers";
import { S10SomethingRicher, S10_PIN_PATH } from "./scenes/S10-SomethingRicher";
import { S11MeaningMap, S11_PIN_PATH } from "./scenes/S11-MeaningMap";
import { Part1Sound } from "./sound/Part1Sound";
import { Part2Sound } from "./sound/Part2Sound";
import { Part3Sound } from "./sound/Part3Sound";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const ASK_AI_SLUG = "ask-ai";

export const AskAiPart1Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S01-press-enter",
        durationInFrames: P1.S01.duration,
        node: <S01PressEnter />,
        out: { kind: "zDive", frames: P1.S01.out, props: { focusX: 0.5, focusY: 0.5, openX: 0.5, openY: 0.5, depth: 12, rim: PAL.yellow } },
      },
      {
        id: "S02-billions-in-a-blink",
        durationInFrames: P1.S02.duration,
        node: <S02BillionsInABlink />,
        out: { kind: "whip", frames: P1.S02.out, props: { direction: "left", slabColors: [PAL.yellow, PAL.pink, PAL.violet] } },
      },
      {
        id: "S03-no-idea-how-it-ends",
        durationInFrames: P1.S03.duration,
        node: <S03NoIdeaHowItEnds />,
        out: { kind: "matchMorph", frames: P1.S03.out, props: { fromPath: S03_BLOCK_PATH, toPath: S04_SCREEN_PATH, fromColor: PAL.lime, toColor: PAL.blue, rim: PAL.cyan } },
      },
      {
        id: "S04-just-guessing",
        durationInFrames: P1.S04.duration,
        node: <S04JustGuessing />,
        out: { kind: "zDive", frames: P1.S04.out, props: { focusX: 0.5, focusY: 0.5, openX: 0.5, openY: 0.5, depth: 12, rim: PAL.cyan } },
      },
      {
        id: "S05-the-microscope",
        durationInFrames: P1.S05.duration,
        node: <S05TheMicroscope />,
        out: { kind: "whip", frames: P1.S05.out, props: { direction: "left", slabColors: [PAL.lime, PAL.cyan, PAL.blue] } },
      },
      { id: "S06-follow-your-question", durationInFrames: P1.S06.duration, node: <S06FollowYourQuestion /> },
    ]}
  />
);

export const AskAiPart1: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: PAL.ink }}>
    <Sequence from={-P1.start} durationInFrames={P1.start + P1.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("ask-ai/voiceover-amp.wav")}>
        <Sequence from={P1.start} durationInFrames={P1.total} name="part-1">
          <AskAiPart1Scenes />
        </Sequence>
        <Audio src={staticFile("ask-ai/voiceover.mp3")} />
        <Part1Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** S06 continued: its settled last frames (springs at rest, dashes and motes still moving), so Part 1 → Part 2 has no seam. */
const S06Hold: React.FC = () => (
  <Sequence from={-P1.S06.duration} name="s06-continued">
    <S06FollowYourQuestion />
  </Sequence>
);

/** Part 2: S06 hold → zDive (into station 1, TOKENS) → S07 → whip → S08 → zDive (into the middle chunk) → S09. */
export const AskAiPart2Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S06-hold",
        durationInFrames: P2.S06H.duration,
        node: <S06Hold />,
        out: { kind: "zDive", frames: P2.S06H.out, props: { focusX: 739 / 1920, focusY: 709 / 1080, openX: 0.5, openY: 0.5, depth: 12, rim: PAL.cyan } },
      },
      {
        id: "S07-chopped-into-pieces",
        durationInFrames: P2.S07.duration,
        node: <S07ChoppedIntoPieces />,
        out: { kind: "whip", frames: P2.S07.out, props: { direction: "left", slabColors: [PAL.magenta, PAL.lime, PAL.violet] } },
      },
      {
        id: "S08-strawberry",
        durationInFrames: P2.S08.duration,
        node: <S08Strawberry />,
        out: { kind: "zDive", frames: P2.S08.out, props: { focusX: 910 / 1920, focusY: 551 / 1080, openX: 0.33, openY: 0.42, depth: 12, rim: PAL.yellow } },
      },
      { id: "S09-row-of-numbers", durationInFrames: P2.S09.duration, node: <S09RowOfNumbers /> },
    ]}
  />
);

export const AskAiPart2: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: PAL.ink }}>
    <Sequence from={-P2.start} durationInFrames={P2.start + P2.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("ask-ai/voiceover-amp.wav")}>
        <Sequence from={P2.start} durationInFrames={P2.total} name="part-2">
          <AskAiPart2Scenes />
        </Sequence>
        <Audio src={staticFile("ask-ai/voiceover.mp3")} />
        <Part2Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** the "sky" tag in S09's final row (index 3 of 6, scaled 1.25) */
const SKY_TAG = { x: 960 + 0.5 * 250, y: 540, w: (5 * 26 + 56) * 1.25, h: 74 * 1.25 };

/** S09 continued (settled), then a spotlight finds the "sky" tag on "a number like that". */
const S09Hold: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P3.S09H.offset;
  const spot = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W3.number) - 6));
  const ring = springAt(frame, fps, "SNAPPY_POP", L(W3.like) - 4);
  return (
    <AbsoluteFill>
      <Sequence from={-P2.S09.duration} name="s09-continued">
        <S09RowOfNumbers />
      </Sequence>
      <AbsoluteFill style={{ background: `radial-gradient(circle at ${SKY_TAG.x}px ${SKY_TAG.y}px, transparent 0px, transparent 150px, ${rgba(PAL.ink, 0.7 * spot)} 420px)` }} />
      {ring > 0.01 ? (
        <div style={{ position: "absolute", left: SKY_TAG.x, top: SKY_TAG.y, width: SKY_TAG.w + 30, height: SKY_TAG.h + 30, transform: `translate(-50%, -50%) scale(${0.8 + 0.3 * Math.min(1.08, ring)})`, borderRadius: 999, border: `6px solid ${PAL.azure}`, boxShadow: `0 0 40px ${rgba(PAL.azure, 0.8)}`, opacity: Math.min(1, ring) }} />
      ) : null}
    </AbsoluteFill>
  );
};

/** Part 3: S09 hold → zDive (into the "sky" tag) → S10 → matchMorph (pin → map pin) → S11. */
export const AskAiPart3Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S09-hold",
        durationInFrames: P3.S09H.duration,
        node: <S09Hold />,
        out: { kind: "zDive", frames: P3.S09H.out, props: { focusX: SKY_TAG.x / 1920, focusY: SKY_TAG.y / 1080, openX: 0.5, openY: 0.5, depth: 12, rim: PAL.azure } },
      },
      {
        id: "S10-something-richer",
        durationInFrames: P3.S10.duration,
        node: <S10SomethingRicher />,
        out: { kind: "matchMorph", frames: P3.S10.out, props: { fromPath: S10_PIN_PATH, toPath: S11_PIN_PATH, fromColor: PAL.cyan, toColor: PAL.cyan, rim: PAL.pink } },
      },
      { id: "S11-meaning-map", durationInFrames: P3.S11.duration, node: <S11MeaningMap /> },
    ]}
  />
);

export const AskAiPart3: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: PAL.ink }}>
    <Sequence from={-P3.start} durationInFrames={P3.start + P3.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("ask-ai/voiceover-amp.wav")}>
        <Sequence from={P3.start} durationInFrames={P3.total} name="part-3">
          <AskAiPart3Scenes />
        </Sequence>
        <Audio src={staticFile("ask-ai/voiceover.mp3")} />
        <Part3Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);
