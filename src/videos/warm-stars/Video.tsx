/**
 * Warm Stars (Video 2) — Part 1 composition: S01 → S02 → S03, voiceover, music bed, SFX.
 * Global frames come from public/warm-stars/timeline.json (60 fps). Parts are composable:
 * each later part continues from the previous part's last scene.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { SeamlessSeries, VoiceoverProvider, type Timeline } from "../../components/hybrid-kit";
import { P1, P2, P3, P4, P5, P6 } from "./cues";
import { S01NineHundredLightYears } from "./scenes/S01-NineHundredLightYears";
import { S02MirrorOne } from "./scenes/S02-MirrorOne";
import { S03TenThousandYears } from "./scenes/S03-TenThousandYears";
import { Part1Sound } from "./sound/Part1Sound";
import { S04FiveMillionStars } from "./scenes/S04-FiveMillionStars";
import { S05MaybeNot } from "./scenes/S05-MaybeNot";
import { S06PointAGiantDish } from "./scenes/S06-PointAGiantDish";
import { Part2Sound } from "./sound/Part2Sound";
import { S07NotTalking, S07_LENS_FOCUS } from "./scenes/S07-NotTalking";
import { S08CantHide, S08_HEAD_PATH } from "./scenes/S08-CantHide";
import { S09TheBiggerItGlows, S09_WINDOW_PATH } from "./scenes/S09-TheBiggerItGlows";
import { Part3Sound } from "./sound/Part3Sound";
import { S10AWildIdea, S10_STAR_FOCUS } from "./scenes/S10-AWildIdea";
import { S11SurroundTheStar, S11_BALL_PATH } from "./scenes/S11-SurroundTheStar";
import { S12FromSciFi, S12_ART_PATH } from "./scenes/S12-FromSciFi";
import { Part4Sound } from "./sound/Part4Sound";
import { S13RankByEnergy, S13_BOLT_FOCUS } from "./scenes/S13-RankByEnergy";
import { S14ThreeTypes } from "./scenes/S14-ThreeTypes";
import { S15FliesOff, S15_EARTH_PATH } from "./scenes/S15-FliesOff";
import { S16Wasteful, S16_WINDOW_PATH } from "./scenes/S16-Wasteful";
import { Part5Sound } from "./sound/Part5Sound";
import { S17InBetweenScores, S17_BEAD_FOCUS } from "./scenes/S17-InBetweenScores";
import { S18FiveHundredBulbs, S18_STAR_PATH } from "./scenes/S18-FiveHundredBulbs";
import { S19MeAgain, S19_STAR_PATH } from "./scenes/S19-MeAgain";
import { Part6Sound } from "./sound/Part6Sound";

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

/** Part 2: S04 → zDive → S05 → whip → S06. Opens on the last image of Part 1 (the story orb) and morphs it in-scene. */
export const Part2Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S04-five-million-stars",
        durationInFrames: P2.S04.duration,
        node: <S04FiveMillionStars />,
        out: { kind: "zDive", frames: P2.S04.out, props: { focusX: 0.5, focusY: 0.5, openX: 0.594, openY: 0.562, depth: 10, rim: "#FF8A3A" } },
      },
      {
        id: "S05-maybe-not",
        durationInFrames: P2.S05.duration,
        node: <S05MaybeNot />,
        out: { kind: "whip", frames: P2.S05.out, props: { direction: "right", slabColors: ["#3FF0D0", "#FFC72C", "#4FB548"] } },
      },
      { id: "S06-point-a-giant-dish", durationInFrames: P2.S06.duration, node: <S06PointAGiantDish /> },
    ]}
  />
);

/**
 * Part 2 composition. Everything inside the outer Sequence runs on GLOBAL frames (voiceover, amplitude,
 * sound cues); the scenes sit in a nested Sequence starting at P2.start so they get local frames.
 */
export const WarmStarsPart2: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P2.start} durationInFrames={P2.start + P2.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("warm-stars/voiceover-amp.wav")}>
        <Sequence from={P2.start} durationInFrames={P2.total} name="part-2">
          <Part2Scenes />
        </Sequence>
        <Audio src={staticFile("warm-stars/voiceover.mp3")} />
        <Part2Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Part 3: S07 (home lab) → zDive into the thermal camera → S08 (thermal POV) → matchMorph(head → window) → S09. */
export const Part3Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S07-not-talking",
        durationInFrames: P3.S07.duration,
        node: <S07NotTalking />,
        out: { kind: "zDive", frames: P3.S07.out, props: { focusX: S07_LENS_FOCUS.x, focusY: S07_LENS_FOCUS.y, openX: 0.5, openY: 0.5, depth: 11, rim: "#FF9A3A" } },
      },
      {
        id: "S08-cant-hide",
        durationInFrames: P3.S08.duration,
        node: <S08CantHide />,
        out: { kind: "matchMorph", frames: P3.S08.out, props: { fromPath: S08_HEAD_PATH, toPath: S09_WINDOW_PATH, fromColor: "#FF9A3A", toColor: "#3A1470", rim: "#FF9A3A" } },
      },
      { id: "S09-the-bigger-it-glows", durationInFrames: P3.S09.duration, node: <S09TheBiggerItGlows /> },
    ]}
  />
);

/** Part 3 composition (same global-time trick as Part 2). */
export const WarmStarsPart3: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P3.start} durationInFrames={P3.start + P3.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("warm-stars/voiceover-amp.wav")}>
        <Sequence from={P3.start} durationInFrames={P3.total} name="part-3">
          <Part3Scenes />
        </Sequence>
        <Audio src={staticFile("warm-stars/voiceover.mp3")} />
        <Part3Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Part 4: S10 (1960 study) → zDive into the pencil star → S11 (swarm) → matchMorph(IR ball → book-cover star) → S12. */
export const Part4Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S10-a-wild-idea",
        durationInFrames: P4.S10.duration,
        node: <S10AWildIdea />,
        out: { kind: "zDive", frames: P4.S10.out, props: { focusX: S10_STAR_FOCUS.x, focusY: S10_STAR_FOCUS.y, openX: 0.5, openY: 0.5, depth: 11, rim: "#FFC94A" } },
      },
      {
        id: "S11-surround-the-star",
        durationInFrames: P4.S11.duration,
        node: <S11SurroundTheStar />,
        out: { kind: "matchMorph", frames: P4.S11.out, props: { fromPath: S11_BALL_PATH, toPath: S12_ART_PATH, fromColor: "#FF9A3A", toColor: "#14485A", rim: "#FFC94A" } },
      },
      { id: "S12-from-sci-fi", durationInFrames: P4.S12.duration, node: <S12FromSciFi /> },
    ]}
  />
);

/** Part 4 composition (same global-time trick as Part 2). */
export const WarmStarsPart4: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P4.start} durationInFrames={P4.start + P4.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("warm-stars/voiceover-amp.wav")}>
        <Sequence from={P4.start} durationInFrames={P4.total} name="part-4">
          <Part4Scenes />
        </Sequence>
        <Audio src={staticFile("warm-stars/voiceover.mp3")} />
        <Part4Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Part 5: S13 (1964 observatory, rank board) → zDive(⚡ tile) → S14 (podium) → whip → S15 (Sun) → matchMorph(Earth → window) → S16 (her lab). */
export const Part5Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S13-rank-by-energy",
        durationInFrames: P5.S13.duration,
        node: <S13RankByEnergy />,
        out: { kind: "zDive", frames: P5.S13.out, props: { focusX: S13_BOLT_FOCUS.x, focusY: S13_BOLT_FOCUS.y, openX: 0.5, openY: 0.5, depth: 11, rim: "#FFC72C" } },
      },
      {
        id: "S14-three-types",
        durationInFrames: P5.S14.duration,
        node: <S14ThreeTypes />,
        out: { kind: "whip", frames: P5.S14.out, props: { direction: "left", slabColors: ["#FF9A2A", "#FFE36A", "#2A0A10"] } },
      },
      {
        id: "S15-flies-off",
        durationInFrames: P5.S15.duration,
        node: <S15FliesOff />,
        out: { kind: "matchMorph", frames: P5.S15.out, props: { fromPath: S15_EARTH_PATH, toPath: S16_WINDOW_PATH, fromColor: "#1E6FD0", toColor: "#2A1E7A", rim: "#5AB8FF" } },
      },
      { id: "S16-wasteful", durationInFrames: P5.S16.duration, node: <S16Wasteful /> },
    ]}
  />
);

/** Part 5 composition (same global-time trick as Part 2). */
export const WarmStarsPart5: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P5.start} durationInFrames={P5.start + P5.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("warm-stars/voiceover-amp.wav")}>
        <Sequence from={P5.start} durationInFrames={P5.total} name="part-5">
          <Part5Scenes />
        </Sequence>
        <Audio src={staticFile("warm-stars/voiceover.mp3")} />
        <Part5Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Part 6: S17 (her lab, tape measure; continues S16) → zDive(Earth bead) → S18 (500 bulbs → Type II star) → matchMorph(star → red star in her window) → S19. */
export const Part6Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S17-in-between-scores",
        durationInFrames: P6.S17.duration,
        node: <S17InBetweenScores />,
        out: { kind: "zDive", frames: P6.S17.out, props: { focusX: S17_BEAD_FOCUS.x, focusY: S17_BEAD_FOCUS.y, openX: 0.5, openY: 0.5, depth: 11, rim: "#7FE0FF" } },
      },
      {
        id: "S18-five-hundred-bulbs",
        durationInFrames: P6.S18.duration,
        node: <S18FiveHundredBulbs />,
        out: { kind: "matchMorph", frames: P6.S18.out, props: { fromPath: S18_STAR_PATH, toPath: S19_STAR_PATH, fromColor: "#FF6A3A", toColor: "#E8402A", rim: "#FFB27A" } },
      },
      { id: "S19-me-again", durationInFrames: P6.S19.duration, node: <S19MeAgain /> },
    ]}
  />
);

/** Part 6 composition (same global-time trick as Part 2). */
export const WarmStarsPart6: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P6.start} durationInFrames={P6.start + P6.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("warm-stars/voiceover-amp.wav")}>
        <Sequence from={P6.start} durationInFrames={P6.total} name="part-6">
          <Part6Scenes />
        </Sequence>
        <Audio src={staticFile("warm-stars/voiceover.mp3")} />
        <Part6Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);
