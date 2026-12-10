/**
 * Warm Stars (Video 2) — Part 1 composition: S01 → S02 → S03, voiceover, music bed, SFX.
 * Global frames come from public/warm-stars/timeline.json (60 fps). Parts are composable:
 * each later part continues from the previous part's last scene.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { SeamlessSeries, VoiceoverProvider, type Timeline } from "../../components/hybrid-kit";
import { P1, P2, P3, P4, P5, P6, P7, P8, P9, P10, P11, P12, P13, P14, P15, P16, P17 } from "./cues";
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
import { S19Tail, S19T_FOCUS, S20RawMaterial } from "./scenes/S20-RawMaterial";
import { S21TheWholePlanet, S21_PLANET_FOCUS } from "./scenes/S21-TheWholePlanet";
import { S22DoubleIt, S22_STAR_PATH } from "./scenes/S22-DoubleIt";
import { S23BadIdea } from "./scenes/S23-BadIdea";
import { Part7Sound } from "./sound/Part7Sound";
import { S24CloudOfMoths, S24_WIN_FOCUS } from "./scenes/S24-CloudOfMoths";
import { S25PoweredForGood, S25_STAR_PATH } from "./scenes/S25-PoweredForGood";
import { S26TooDim, S26_DOT_PATH, S26_MAG_FOCUS } from "./scenes/S26-TooDim";
import { S27RoomTemperatureGlow } from "./scenes/S27-RoomTemperatureGlow";
import { Part8Sound } from "./sound/Part8Sound";
import { S27Tail, S27T_YOU_PATH, S28LikeMe, S28_BUST_PATH } from "./scenes/S28-LikeMe";
import { S29StarWithAFever, S29_HALO_PATH } from "./scenes/S29-StarWithAFever";
import { S30TheFingerprint, S30_PRINT_PATH } from "./scenes/S30-TheFingerprint";
import { Part9Sound } from "./sound/Part9Sound";
import { S30Tail, S30T_FOCUS, S31QuarterMillion } from "./scenes/S31-QuarterMillion";
import { S32HundredThousandGalaxies, S32_DOT_FOCUS } from "./scenes/S32-HundredThousandGalaxies";
import { S33TabbysStar } from "./scenes/S33-TabbysStar";
import { S34ThatsTheOne, S34T_FOCUS } from "./scenes/S34-ThatsTheOne";
import { Part10Sound } from "./sound/Part10Sound";
import { S35BlueVersusRed, S35_CLOUD_PATH } from "./scenes/S35-BlueVersusRed";
import { S36OfCourseItWasDust, S36_LAPTOP_PATH, S36_BOARD_FOCUS } from "./scenes/S36-OfCourseItWasDust";
import { S37ProjectHephaistos } from "./scenes/S37-ProjectHephaistos";
import { S38TheFilter, S38T_PLATE_PATH } from "./scenes/S38-TheFilter";
import { S39Seven, S39_LABEL_PATH, S39_BOARD_FOCUS } from "./scenes/S39-Seven";
import { S40SevenRedDwarfs, S40_STAR_PATH } from "./scenes/S40-SevenRedDwarfs";
import { S41BuiltToLast } from "./scenes/S41-BuiltToLast";
import { S42ACloserLook, S42T_FOCUS } from "./scenes/S42-ACloserLook";
import { S43HotDogs, S43_GALAXY_PATH } from "./scenes/S43-HotDogs";
import { S44NotASnack, S44_DOG_PATH } from "./scenes/S44-NotASnack";
import { S45BuriedInDust, S45_APERTURE_PATH } from "./scenes/S45-BuriedInDust";
import { S46BillionsBehind, S46_GALAXY_PATH } from "./scenes/S46-BillionsBehind";
import { S47ASingleDot } from "./scenes/S47-ASingleDot";
import { Part13Sound } from "./sound/Part13Sound";
import { S48ProbeLaunched, S48_SCREEN_PATH, S48_TOY_PATH } from "./scenes/S48-ProbeLaunched";
import { S49SmallRedCalm, S49_PROBE_PATH } from "./scenes/S49-SmallRedCalm";
import { S50LookPastIt, S50_GALAXY_PATH } from "./scenes/S50-LookPastIt";
import { S51NotAliens, S51_DOG_PATH } from "./scenes/S51-NotAliens";
import { S52RadioDidTheTrip, S52_SKY_FOCUS } from "./scenes/S52-RadioDidTheTrip";
import { S53SeveralMore, S53T_FOCUS } from "./scenes/S53-SeveralMore";
import { S54AnyoneOutThere, S54_FOCUS } from "./scenes/S54-AnyoneOutThere";
import { S55ASmallYellowStar, S55_STAR_PATH } from "./scenes/S55-ASmallYellowStar";
import { S56LetsSee, S56_STAR_PATH, S56_FOCUS } from "./scenes/S56-LetsSee";
import { S57ARoundingError, S57_SUN_PATH } from "./scenes/S57-ARoundingError";
import { S58EarthLooksEmpty, S58_STAR_PATH } from "./scenes/S58-EarthLooksEmpty";
import { Part15Sound } from "./sound/Part15Sound";
import { S58_CARD } from "./scenes/S58-EarthLooksEmpty";
import { S59ScrollRightPastUs, S59_SCREEN_PATH } from "./scenes/S59-ScrollRightPastUs";
import { S60MissedUsToo, S60_STAR_PATH } from "./scenes/S60-MissedUsToo";
import { S61NotProof, S61_STAR_PATH } from "./scenes/S61-NotProof";
import { S62ThreeMaybes, S62_US_PATH } from "./scenes/S62-ThreeMaybes";
import { S63WhatWeCouldBecome, S63_STAR_PATH, S63_FOCUS } from "./scenes/S63-WhatWeCouldBecome";
import { S64StillLooking, S64T_FOCUS } from "./scenes/S64-StillLooking";
import { S65SeventyTwoSeconds, S65_PANEL_PATH } from "./scenes/S65-SeventyTwoSeconds";
import { S66ThePrintout, S66_PAPER_PATH, S66_END_PATH } from "./scenes/S66-ThePrintout";
import { S67WhatWord, S67_PAPER_PATH, S67_FOCUS } from "./scenes/S67-WhatWord";
import { S68FortyMinutesBlind, S68_IRIS_PATH } from "./scenes/S68-FortyMinutesBlind";
import { S69RightHere } from "./scenes/S69-RightHere";
import { endFramePath } from "./props/wow";
import { Part17Sound } from "./sound/Part17Sound";
import { Part16Sound } from "./sound/Part16Sound";
import { Part14Sound } from "./sound/Part14Sound";
import { Part12Sound } from "./sound/Part12Sound";
import { Part11Sound } from "./sound/Part11Sound";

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
        out: { kind: "zDive", frames: P2.S04.out, props: { focusX: 0.5, focusY: 0.306, openX: 0.595, openY: 0.475, depth: 10, rim: "#FF8A3A" } },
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

const S23_STAR_PATH = "M 840 540 A 120 120 0 1 0 1080 540 A 120 120 0 1 0 840 540 Z";

/** Part 7: S19 tail → zDive(her window's red star) → S20 (survey, the plan) → whip(up) → S21 (outside her window) → zDive(the reflected planet) → S22 (robots, 40 doublings) → matchMorph(star) → S23 (the solid shell). */
export const Part7Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S19-tail",
        durationInFrames: P7.S19T.duration,
        node: <S19Tail />,
        out: { kind: "zDive", frames: P7.S19T.out, props: { focusX: S19T_FOCUS.x, focusY: S19T_FOCUS.y, openX: 0.5, openY: 0.5, depth: 10, rim: "#FF8A5A" } },
      },
      {
        id: "S20-raw-material",
        durationInFrames: P7.S20.duration,
        node: <S20RawMaterial />,
        out: { kind: "whip", frames: P7.S20.out, props: { direction: "up", slabColors: ["#4A1240", "#FF8A5A", "#3E164A"] } },
      },
      {
        id: "S21-the-whole-planet",
        durationInFrames: P7.S21.duration,
        node: <S21TheWholePlanet />,
        out: { kind: "zDive", frames: P7.S21.out, props: { focusX: S21_PLANET_FOCUS.x, focusY: S21_PLANET_FOCUS.y, openX: 0.5, openY: 0.62, depth: 12, rim: "#FF9A5A" } },
      },
      {
        id: "S22-double-it",
        durationInFrames: P7.S22.duration,
        node: <S22DoubleIt />,
        out: { kind: "matchMorph", frames: P7.S22.out, props: { fromPath: S22_STAR_PATH, toPath: S23_STAR_PATH, fromColor: "#FF6A3A", toColor: "#FF7A3A", rim: "#FFB27A" } },
      },
      { id: "S23-bad-idea", durationInFrames: P7.S23.duration, node: <S23BadIdea /> },
    ]}
  />
);

/** Part 7 composition (same global-time trick as Part 2). */
export const WarmStarsPart7: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P7.start} durationInFrames={P7.start + P7.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("warm-stars/voiceover-amp.wav")}>
        <Sequence from={P7.start} durationInFrames={P7.total} name="part-7">
          <Part7Scenes />
        </Sequence>
        <Audio src={staticFile("warm-stars/voiceover.mp3")} />
        <Part7Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Part 8: S24 (continues S23: shards → collectors → candle → time-lapse → her horizon) → zDive(her lit window) → S25 (her lab, powered for good) → matchMorph(her window's star → a far dim dot) → S26 (the eyepiece: too dim) → zDive(the magnifier) → S27 (one collector: heat, room temperature, 10 µm). */
export const Part8Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S24-cloud-of-moths",
        durationInFrames: P8.S24.duration,
        node: <S24CloudOfMoths />,
        out: { kind: "zDive", frames: P8.S24.out, props: { focusX: S24_WIN_FOCUS.x, focusY: S24_WIN_FOCUS.y, openX: 0.5, openY: 0.44, depth: 12, rim: "#FFC56A" } },
      },
      {
        id: "S25-powered-for-good",
        durationInFrames: P8.S25.duration,
        node: <S25PoweredForGood />,
        out: { kind: "matchMorph", frames: P8.S25.out, props: { fromPath: S25_STAR_PATH, toPath: S26_DOT_PATH, fromColor: "#E8402A", toColor: "#FF6A3A", rim: "#FFB27A" } },
      },
      {
        id: "S26-too-dim",
        durationInFrames: P8.S26.duration,
        node: <S26TooDim />,
        out: { kind: "zDive", frames: P8.S26.out, props: { focusX: S26_MAG_FOCUS.x, focusY: S26_MAG_FOCUS.y, openX: 0.52, openY: 0.5, depth: 11, rim: "#D8CCFF" } },
      },
      { id: "S27-room-temperature-glow", durationInFrames: P8.S27.duration, node: <S27RoomTemperatureGlow /> },
    ]}
  />
);

/** Part 8 composition (same global-time trick as Part 2). */
export const WarmStarsPart8: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P8.start} durationInFrames={P8.start + P8.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("warm-stars/voiceover-amp.wav")}>
        <Sequence from={P8.start} durationInFrames={P8.total} name="part-8">
          <Part8Scenes />
        </Sequence>
        <Audio src={staticFile("warm-stars/voiceover.mp3")} />
        <Part8Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Part 9: S27 tail (the "you" curve) → matchMorph(the lavender hump → her glowing bust) → S28 (her lab: "…like me?"; her, her dog, her coffee) → whip(up) → S29 (through an infrared camera: a star with a fever) → matchMorph(the fever halo → a fingerprint) → S30 (the fingerprint, decades of hunting, IRAS maps the infrared sky). */
export const Part9Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S27-tail",
        durationInFrames: P9.S27T.duration,
        node: <S27Tail />,
        out: { kind: "matchMorph", frames: P9.S27T.out, props: { fromPath: S27T_YOU_PATH, toPath: S28_BUST_PATH, fromColor: "#D8CCFF", toColor: "#FF9A3A", rim: "#FFF3B0" } },
      },
      {
        id: "S28-like-me",
        durationInFrames: P9.S28.duration,
        node: <S28LikeMe />,
        out: { kind: "whip", frames: P9.S28.out, props: { direction: "up", slabColors: ["#561890", "#F04E5A", "#2A1238"] } },
      },
      {
        id: "S29-star-with-a-fever",
        durationInFrames: P9.S29.duration,
        node: <S29StarWithAFever />,
        out: { kind: "matchMorph", frames: P9.S29.out, props: { fromPath: S29_HALO_PATH, toPath: S30_PRINT_PATH, fromColor: "#AE2A8E", toColor: "#3A1250", rim: "#FFC56A" } },
      },
      { id: "S30-the-fingerprint", durationInFrames: P9.S30.duration, node: <S30TheFingerprint /> },
    ]}
  />
);

/** Part 9 composition (same global-time trick as Part 2). */
export const WarmStarsPart9: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P9.start} durationInFrames={P9.start + P9.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("warm-stars/voiceover-amp.wav")}>
        <Sequence from={P9.start} durationInFrames={P9.total} name="part-9">
          <Part9Scenes />
        </Sequence>
        <Audio src={staticFile("warm-stars/voiceover.mp3")} />
        <Part9Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Part 10: S30 tail (the IRAS map) → zDive(one source) → S31 (the card drawer, a quarter of a million sources) → whip(right) → S32 (WISE; 100,000 galaxies; nothing that big) → zDive(the last dot) → S33 (Tabby's star, the chart recorder, −22 %, something huge) → whip(left) → S34 (her lab: "that's the one!"). */
export const Part10Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S30-tail",
        durationInFrames: P10.S30T.duration,
        node: <S30Tail />,
        out: { kind: "zDive", frames: P10.S30T.out, props: { focusX: S30T_FOCUS.x, focusY: S30T_FOCUS.y, openX: 0.45, openY: 0.45, depth: 12, rim: "#FFC56A" } },
      },
      {
        id: "S31-quarter-million",
        durationInFrames: P10.S31.duration,
        node: <S31QuarterMillion />,
        out: { kind: "whip", frames: P10.S31.out, props: { direction: "right", slabColors: ["#7A3A22", "#2FD5C8", "#10062A"] } },
      },
      {
        id: "S32-hundred-thousand-galaxies",
        durationInFrames: P10.S32.duration,
        node: <S32HundredThousandGalaxies />,
        out: { kind: "zDive", frames: P10.S32.out, props: { focusX: S32_DOT_FOCUS.x, focusY: S32_DOT_FOCUS.y, openX: 0.5, openY: 0.33, depth: 12, rim: "#FFE9A6" } },
      },
      {
        id: "S33-tabbys-star",
        durationInFrames: P10.S33.duration,
        node: <S33TabbysStar />,
        out: { kind: "whip", frames: P10.S33.out, props: { direction: "left", slabColors: ["#3A1A80", "#FFE9A6", "#1E1650"] } },
      },
      { id: "S34-thats-the-one", durationInFrames: P10.S34.duration, node: <S34ThatsTheOne /> },
    ]}
  />
);

/** Part 10 composition (same global-time trick as Part 2). */
export const WarmStarsPart10: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P10.start} durationInFrames={P10.start + P10.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("warm-stars/voiceover-amp.wav")}>
        <Sequence from={P10.start} durationInFrames={P10.total} name="part-10">
          <Part10Scenes />
        </Sequence>
        <Audio src={staticFile("warm-stars/voiceover.mp3")} />
        <Part10Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Part 11: S34 tail (her lab: "It wasn't.") → zDive(her laptop screen) → S35 (the light bench: blue dims more than red; mirror vs dust) → matchMorph(the dust cloud → her laptop screen) → S36 ("Of course it was dust.", lid slapped shut) → zDive(the seven circled stars) → S37 (the forge: 2024, Project Hephaistos, three telescopes, 5,000,000 stars) → whip(down) → S38 (the three-tier filter; continues into Part 12). */
export const Part11Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S34-tail",
        durationInFrames: P11.S34T.duration,
        node: (
          <Sequence from={-P10.S34.duration} name="S34-continued">
            <S34ThatsTheOne />
          </Sequence>
        ),
        out: { kind: "zDive", frames: P11.S34T.out, props: { focusX: S34T_FOCUS.x, focusY: S34T_FOCUS.y, openX: 0.5, openY: 0.5, depth: 12, rim: "#FFE9A6" } },
      },
      {
        id: "S35-blue-versus-red",
        durationInFrames: P11.S35.duration,
        node: <S35BlueVersusRed />,
        out: { kind: "matchMorph", frames: P11.S35.out, props: { fromPath: S35_CLOUD_PATH, toPath: S36_LAPTOP_PATH, fromColor: "#B88A6A", toColor: "#0E0A2E", rim: "#FFE9A6" } },
      },
      {
        id: "S36-of-course-it-was-dust",
        durationInFrames: P11.S36.duration,
        node: <S36OfCourseItWasDust />,
        out: { kind: "zDive", frames: P11.S36.out, props: { focusX: S36_BOARD_FOCUS.x, focusY: S36_BOARD_FOCUS.y, openX: 0.4, openY: 0.6, depth: 12, rim: "#FFC56A" } },
      },
      {
        id: "S37-project-hephaistos",
        durationInFrames: P11.S37.duration,
        node: <S37ProjectHephaistos />,
        out: { kind: "whip", frames: P11.S37.out, props: { direction: "down", slabColors: ["#B8401E", "#FFE9A6", "#3E1418"] } },
      },
      { id: "S38-the-filter", durationInFrames: P11.S38.duration, node: <S38TheFilter /> },
    ]}
  />
);

/** Part 11 composition (same global-time trick as Part 2). */
export const WarmStarsPart11: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P11.start} durationInFrames={P11.start + P11.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("warm-stars/voiceover-amp.wav")}>
        <Sequence from={P11.start} durationInFrames={P11.total} name="part-11">
          <Part11Scenes />
        </Sequence>
        <Audio src={staticFile("warm-stars/voiceover.mp3")} />
        <Part11Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Part 12: S38 tail (the whole tower: 5,000,000 in, the outlet opens, seven out) → matchMorph(catch plate → her whiteboard label) → S39 (her lab: "Seven.") → zDive(the seven circled stars) → S40 (seven red dwarfs within 1,000 light years, too warm; one sixth covered) → matchMorph(that star → a red marble) → S41 (3 in 4 stars; candles: trillions of years; a home that lasts) → whip(right) → S42 (the team: never said aliens, a closer look; the internet did not wait). */
export const Part12Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S38-tail",
        durationInFrames: P12.S38T.duration,
        node: (
          <Sequence from={-P11.S38.duration} name="S38-continued">
            <S38TheFilter />
          </Sequence>
        ),
        out: { kind: "matchMorph", frames: P12.S38T.out, props: { fromPath: S38T_PLATE_PATH, toPath: S39_LABEL_PATH, fromColor: "#6A3414", toColor: "#F2EEFF", rim: "#FFE9A6" } },
      },
      {
        id: "S39-seven",
        durationInFrames: P12.S39.duration,
        node: <S39Seven />,
        out: { kind: "zDive", frames: P12.S39.out, props: { focusX: S39_BOARD_FOCUS.x, focusY: S39_BOARD_FOCUS.y, openX: 0.45, openY: 0.45, depth: 12, rim: "#E2368F" } },
      },
      {
        id: "S40-seven-red-dwarfs",
        durationInFrames: P12.S40.duration,
        node: <S40SevenRedDwarfs />,
        out: { kind: "matchMorph", frames: P12.S40.out, props: { fromPath: S40_STAR_PATH, toPath: S41_MARBLE_PATH, fromColor: "#E8402A", toColor: "#E8402A", rim: "#FFC56A" } },
      },
      {
        id: "S41-built-to-last",
        durationInFrames: P12.S41.duration,
        node: <S41BuiltToLast />,
        out: { kind: "whip", frames: P12.S41.out, props: { direction: "right", slabColors: ["#7A2A8A", "#FFE36A", "#1E0C66"] } },
      },
      { id: "S42-a-closer-look", durationInFrames: P12.S42.duration, node: <S42ACloserLook /> },
    ]}
  />
);

/** the red marble at S41's first frame (centre, r 189) */
const S41_MARBLE_PATH = "M 771 540 A 189 189 0 1 0 1149 540 A 189 189 0 1 0 771 540 Z";

/** Part 12 composition (same global-time trick as Part 2). */
export const WarmStarsPart12: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P12.start} durationInFrames={P12.start + P12.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("warm-stars/voiceover-amp.wav")}>
        <Sequence from={P12.start} durationInFrames={P12.total} name="part-12">
          <Part12Scenes />
        </Sequence>
        <Audio src={staticFile("warm-stars/voiceover.mp3")} />
        <Part12Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Part 13: S42 tail (the team lab: within weeks, a reply paper points at G, a sneaky problem) → zDive(candidate G) → S43 (a fly-through: the universe is full of hot-dog galaxies) → matchMorph(hero galaxy → the hot dog in her hand) → S44 (her lab: "Hot dogs?"; Hot Dust-Obscured Galaxies; not a snack) → whip(up) → S45 (a black hole buried in dust; the filter wheel: almost invisible → blazing in infrared) → matchMorph(aperture → the blazing galaxy) → S46 (billions of light years behind G; from Earth they line up) → zDive → S47 (one dot; an ordinary red dwarf with a mysterious warm glow). */
export const Part13Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S42-tail",
        durationInFrames: P13.S42T.duration,
        node: (
          <Sequence from={-P12.S42.duration} name="S42-continued">
            <S42ACloserLook />
          </Sequence>
        ),
        out: { kind: "zDive", frames: P13.S42T.out, props: { focusX: S42T_FOCUS.x, focusY: S42T_FOCUS.y, openX: 0.5, openY: 0.5, depth: 12, rim: "#FF9A3A" } },
      },
      {
        id: "S43-hot-dogs",
        durationInFrames: P13.S43.duration,
        node: <S43HotDogs />,
        out: { kind: "matchMorph", frames: P13.S43.out, props: { fromPath: S43_GALAXY_PATH, toPath: S44_DOG_PATH, fromColor: "#F2A65A", toColor: "#E9A55A", rim: "#FFE9A6" } },
      },
      {
        id: "S44-not-a-snack",
        durationInFrames: P13.S44.duration,
        node: <S44NotASnack />,
        out: { kind: "whip", frames: P13.S44.out, props: { direction: "up", slabColors: ["#5E2A1E", "#FFE9A6", "#14060A"] } },
      },
      {
        id: "S45-buried-in-dust",
        durationInFrames: P13.S45.duration,
        node: <S45BuriedInDust />,
        out: { kind: "matchMorph", frames: P13.S45.out, props: { fromPath: S45_APERTURE_PATH, toPath: S46_GALAXY_PATH, fromColor: "#FF9A3A", toColor: "#F04E5A", rim: "#FFE9A6" } },
      },
      {
        id: "S46-billions-behind",
        durationInFrames: P13.S46.duration,
        node: <S46BillionsBehind />,
        out: { kind: "zDive", frames: P13.S46.out, props: { focusX: 0.5, focusY: 0.5, openX: 0.5, openY: 0.48, depth: 12, rim: "#A8FFF8" } },
      },
      { id: "S47-a-single-dot", durationInFrames: P13.S47.duration, node: <S47ASingleDot /> },
    ]}
  />
);

/** Part 13 composition (same global-time trick as Part 2). */
export const WarmStarsPart13: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P13.start} durationInFrames={P13.start + P13.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("warm-stars/voiceover-amp.wav")}>
        <Sequence from={P13.start} durationInFrames={P13.total} name="part-13">
          <Part13Scenes />
        </Sequence>
        <Audio src={staticFile("warm-stars/voiceover.mp3")} />
        <Part13Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** S47's sensor window at its final camera (push 0.26, y −10): the match-morph into her laptop screen starts here */
const S47T_SENSOR_PATH = (() => {
  const s = Math.exp(0.9 * 0.26);
  const cx = 960, cy = 540 + 10 + s * (520 - 540), h = 380 * s, r = 6 * s;
  const x0 = cx - h, x1 = cx + h, y0 = cy - h, y1 = cy + h;
  return `M ${x0 + r} ${y0} L ${x1 - r} ${y0} Q ${x1} ${y0} ${x1} ${y0 + r} L ${x1} ${y1 - r} Q ${x1} ${y1} ${x1 - r} ${y1} L ${x0 + r} ${y1} Q ${x0} ${y1} ${x0} ${y1 - r} L ${x0} ${y0 + r} Q ${x0} ${y0} ${x0 + r} ${y0} Z`;
})();

/** Part 14: S47 tail (the catalogue card for G, "Imagine you could fly out there…") → matchMorph(sensor → her laptop screen) → S48 (her lab: the toy probe, "Okay, probe launched, coming up on candidate G") → matchMorph(toy → the real probe) → S49 (chase cam past G: small, red, calm; no mirrors, no swarm) → whip(left) → S50 (the probe camera looks past it: a galaxy blazing in infrared) → matchMorph(galaxy → her hot dog) → S51 ("Not aliens. Just a really, really far away galaxy." + bite) → whip(right) → S52 (radio telescopes did that trip for us) → zDive(G in the sky) → S53 (radio source behind G, active black hole; papers 2025/2026: several more). */
export const Part14Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S47-tail",
        durationInFrames: P14.S47T.duration,
        node: (
          <Sequence from={-P13.S47.duration} name="S47-continued">
            <S47ASingleDot />
          </Sequence>
        ),
        out: { kind: "matchMorph", frames: P14.S47T.out, props: { fromPath: S47T_SENSOR_PATH, toPath: S48_SCREEN_PATH, fromColor: "#12062A", toColor: "#12062A", rim: "#FFC56A" } },
      },
      {
        id: "S48-probe-launched",
        durationInFrames: P14.S48.duration,
        node: <S48ProbeLaunched />,
        out: { kind: "matchMorph", frames: P14.S48.out, props: { fromPath: S48_TOY_PATH, toPath: S49_PROBE_PATH, fromColor: "#E9B23A", toColor: "#E9B23A", rim: "#A8FFF8" } },
      },
      {
        id: "S49-small-red-calm",
        durationInFrames: P14.S49.duration,
        node: <S49SmallRedCalm />,
        out: { kind: "whip", frames: P14.S49.out, props: { direction: "left", slabColors: ["#2A1580", "#A8FFF8", "#05040F"] } },
      },
      {
        id: "S50-look-past-it",
        durationInFrames: P14.S50.duration,
        node: <S50LookPastIt />,
        out: { kind: "matchMorph", frames: P14.S50.out, props: { fromPath: S50_GALAXY_PATH, toPath: S51_DOG_PATH, fromColor: "#FF9A3A", toColor: "#E9A55A", rim: "#FFE9A6" } },
      },
      {
        id: "S51-not-aliens",
        durationInFrames: P14.S51.duration,
        node: <S51NotAliens />,
        out: { kind: "whip", frames: P14.S51.out, props: { direction: "right", slabColors: ["#5A4BB0", "#FFE0B0", "#4FA8E8"] } },
      },
      {
        id: "S52-radio-did-the-trip",
        durationInFrames: P14.S52.duration,
        node: <S52RadioDidTheTrip />,
        out: { kind: "zDive", frames: P14.S52.out, props: { focusX: S52_SKY_FOCUS.x, focusY: S52_SKY_FOCUS.y, openX: 0.5, openY: 0.5, depth: 12, rim: "#7FF5EA" } },
      },
      { id: "S53-several-more", durationInFrames: P14.S53.duration, node: <S53SeveralMore /> },
    ]}
  />
);

/** Part 14 composition (same global-time trick as Part 2). */
export const WarmStarsPart14: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P14.start} durationInFrames={P14.start + P14.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("warm-stars/voiceover-amp.wav")}>
        <Sequence from={P14.start} durationInFrames={P14.total} name="part-14">
          <Part14Scenes />
        </Sequence>
        <Audio src={staticFile("warm-stars/voiceover.mp3")} />
        <Part14Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Part 15: S53 tail (the three still-warm stars, "probably", the telescope flips over to her star) → zDive(her star) → S54 (her lab: swarm done, curious, the observatory turns) → zDive(telescope) → S55 (her telescope slews onto a small yellow star: ours) → matchMorph(star → her laptop) → S56 ("Let's see what they've got." — a normal star) → zDive(laptop) → S57 (one red tile in 10,000 of Earth's sunlight; next to the Sun a rounding error) → matchMorph(Sun → card star) → S58 (no swarm, no glow, EMPTY). */
export const Part15Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S53-tail",
        durationInFrames: P15.S53T.duration,
        node: (
          <Sequence from={-P14.S53.duration} name="S53-continued">
            <S53SeveralMore />
          </Sequence>
        ),
        out: { kind: "zDive", frames: P15.S53T.out, props: { focusX: S53T_FOCUS.x, focusY: S53T_FOCUS.y, openX: 0.5, openY: 0.5, depth: 12, rim: "#FF8A5A" } },
      },
      {
        id: "S54-anyone-out-there",
        durationInFrames: P15.S54.duration,
        node: <S54AnyoneOutThere />,
        out: { kind: "zDive", frames: P15.S54.out, props: { focusX: S54_FOCUS.x, focusY: S54_FOCUS.y, openX: 0.5, openY: 0.5, depth: 12, rim: "#B3A4F5" } },
      },
      {
        id: "S55-a-small-yellow-star",
        durationInFrames: P15.S55.duration,
        node: <S55ASmallYellowStar />,
        out: { kind: "matchMorph", frames: P15.S55.out, props: { fromPath: S55_STAR_PATH, toPath: S56_STAR_PATH, fromColor: "#FFE36A", toColor: "#FFE36A", rim: "#FFF6C8" } },
      },
      {
        id: "S56-lets-see",
        durationInFrames: P15.S56.duration,
        node: <S56LetsSee />,
        out: { kind: "zDive", frames: P15.S56.out, props: { focusX: S56_FOCUS.x, focusY: S56_FOCUS.y, openX: 0.5, openY: 0.5, depth: 12, rim: "#FFE36A" } },
      },
      {
        id: "S57-a-rounding-error",
        durationInFrames: P15.S57.duration,
        node: <S57ARoundingError />,
        out: { kind: "matchMorph", frames: P15.S57.out, props: { fromPath: S57_SUN_PATH, toPath: S58_STAR_PATH, fromColor: "#FFD24A", toColor: "#FFE36A", rim: "#FFF6C8" } },
      },
      { id: "S58-earth-looks-empty", durationInFrames: P15.S58.duration, node: <S58EarthLooksEmpty /> },
    ]}
  />
);

/** Part 15 composition (same global-time trick as Part 2). */
export const WarmStarsPart15: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P15.start} durationInFrames={P15.start + P15.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("warm-stars/voiceover-amp.wav")}>
        <Sequence from={P15.start} durationInFrames={P15.total} name="part-15">
          <Part15Scenes />
        </Sequence>
        <Audio src={staticFile("warm-stars/voiceover.mp3")} />
        <Part15Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** S58's card at its last camera (push 0.12 about the screen centre): the match-morph onto her laptop starts here */
const S58T_CARD_PATH = (() => {
  const s = Math.exp(0.9 * 0.12);
  const cx = 960 + s * (S58_CARD.x - 960), cy = 540 + s * (S58_CARD.y - 540);
  const hw = 206 * S58_CARD.s * s, hh = 146 * S58_CARD.s * s, r = 14 * S58_CARD.s * s;
  const x0 = cx - hw, x1 = cx + hw, y0 = cy - hh, y1 = cy + hh;
  return `M ${x0 + r} ${y0} L ${x1 - r} ${y0} Q ${x1} ${y0} ${x1} ${y0 + r} L ${x1} ${y1 - r} Q ${x1} ${y1} ${x1 - r} ${y1} L ${x0 + r} ${y1} Q ${x0} ${y1} ${x0} ${y1 - r} L ${x0} ${y0 + r} Q ${x0} ${y0} ${x0 + r} ${y0} Z`;
})();

/** Part 16: S58 tail (EMPTY) → matchMorph(card → her laptop) → S59 (her lab on Earth: "So they'd scroll right past us?" · "They would.") → whip(down) → S60 (the sieve of every search: all those stars, all those galaxies — we fall out as "normal") → matchMorph(our star → our star in the sky) → S61 (a quiet sky of EMPTY stamps; ours peels off — "?" everywhere) → whip(right) → S62 (three maybes on one growth chart: too faint · another way · we're early) → matchMorph(our dot → her whiteboard) → S63 (crossed-off stars, lessons, the city window: what we could become) → zDive(window sky) → S64 (the three strange stars: still dim, still warm, still looking). */
export const Part16Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S58-tail",
        durationInFrames: P16.S58T.duration,
        node: (
          <Sequence from={-P15.S58.duration} name="S58-continued">
            <S58EarthLooksEmpty />
          </Sequence>
        ),
        out: { kind: "matchMorph", frames: P16.S58T.out, props: { fromPath: S58T_CARD_PATH, toPath: S59_SCREEN_PATH, fromColor: "#1A0B34", toColor: "#160A30", rim: "#B3A4F5" } },
      },
      {
        id: "S59-scroll-right-past-us",
        durationInFrames: P16.S59.duration,
        node: <S59ScrollRightPastUs />,
        out: { kind: "whip", frames: P16.S59.out, props: { direction: "down", slabColors: ["#2C2170", "#C8803A", "#1A0810"] } },
      },
      {
        id: "S60-missed-us-too",
        durationInFrames: P16.S60.duration,
        node: <S60MissedUsToo />,
        out: { kind: "matchMorph", frames: P16.S60.out, props: { fromPath: S60_STAR_PATH, toPath: S61_STAR_PATH, fromColor: "#FFE36A", toColor: "#FFE36A", rim: "#FFF6C8" } },
      },
      {
        id: "S61-not-proof",
        durationInFrames: P16.S61.duration,
        node: <S61NotProof />,
        out: { kind: "whip", frames: P16.S61.out, props: { direction: "right", slabColors: ["#05040F", "#B3A4F5", "#3A1450"] } },
      },
      {
        id: "S62-three-maybes",
        durationInFrames: P16.S62.duration,
        node: <S62ThreeMaybes />,
        out: { kind: "matchMorph", frames: P16.S62.out, props: { fromPath: S62_US_PATH, toPath: S63_STAR_PATH, fromColor: "#7FB8FF", toColor: "#E2368F", rim: "#F2EEFF" } },
      },
      {
        id: "S63-what-we-could-become",
        durationInFrames: P16.S63.duration,
        node: <S63WhatWeCouldBecome />,
        out: { kind: "zDive", frames: P16.S63.out, props: { focusX: S63_FOCUS.x, focusY: S63_FOCUS.y, openX: 0.5, openY: 0.5, depth: 12, rim: "#FFC75A" } },
      },
      { id: "S64-still-looking", durationInFrames: P16.S64.duration, node: <S64StillLooking /> },
    ]}
  />
);

/** Part 16 composition (same global-time trick as Part 2). */
export const WarmStarsPart16: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P16.start} durationInFrames={P16.start + P16.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("warm-stars/voiceover-amp.wav")}>
        <Sequence from={P16.start} durationInFrames={P16.total} name="part-16">
          <Part16Scenes />
        </Sequence>
        <Audio src={staticFile("warm-stars/voiceover.mp3")} />
        <Part16Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Part 17 (the last part): S64 tail (the dish swings off the three: heat is only one way) → zDive(its receiver) → S65 (1977, Ohio: the flat-field radio telescope, the signal's path, 72 seconds through the beam) → matchMorph(readout → printout) → S66 (the line printer: 6EQUJ5, the red ring, a word written in the margin) → matchMorph(paper → the copy in her hands) → S67 (her lab: "What word?", the fold opens on "Wow!", the silent radio, NEXT TIME, a fair warning, she looks up) → zDive(her eye) → S68 (the eye darts, the sky goes black each time: 40 minutes a day) → matchMorph(iris → the next-video frame) → S69 (she points: "right here"). */
export const Part17Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S64-tail",
        durationInFrames: P17.S64T.duration,
        node: (
          <Sequence from={-P16.S64.duration} name="S64-continued">
            <S64StillLooking />
          </Sequence>
        ),
        out: { kind: "zDive", frames: P17.S64T.out, props: { focusX: S64T_FOCUS.x, focusY: S64T_FOCUS.y, openX: 0.5, openY: 0.5, depth: 12, rim: "#7FF5EA" } },
      },
      {
        id: "S65-seventy-two-seconds",
        durationInFrames: P17.S65.duration,
        node: <S65SeventyTwoSeconds />,
        out: { kind: "matchMorph", frames: P17.S65.out, props: { fromPath: S65_PANEL_PATH, toPath: S66_PAPER_PATH, fromColor: "#060E1E", toColor: "#F6F4E8", rim: "#7FF5EA" } },
      },
      {
        id: "S66-the-printout",
        durationInFrames: P17.S66.duration,
        node: <S66ThePrintout />,
        out: { kind: "matchMorph", frames: P17.S66.out, props: { fromPath: S66_END_PATH, toPath: S67_PAPER_PATH, fromColor: "#F6F4E8", toColor: "#F6F4E8", rim: "#D8202A" } },
      },
      {
        id: "S67-what-word",
        durationInFrames: P17.S67.duration,
        node: <S67WhatWord />,
        out: { kind: "zDive", frames: P17.S67.out, props: { focusX: S67_FOCUS.x, focusY: S67_FOCUS.y, openX: 0.5, openY: 0.5, depth: 12, rim: "#FFE9A6" } },
      },
      {
        id: "S68-forty-minutes-blind",
        durationInFrames: P17.S68.duration,
        node: <S68FortyMinutesBlind />,
        out: { kind: "matchMorph", frames: P17.S68.out, props: { fromPath: S68_IRIS_PATH, toPath: endFramePath(), fromColor: "#7A4A24", toColor: "#A8DCFF", rim: "#F2EEFF" } },
      },
      { id: "S69-right-here", durationInFrames: P17.S69.duration, node: <S69RightHere /> },
    ]}
  />
);

/** Part 17 composition (same global-time trick as Part 2). */
export const WarmStarsPart17: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P17.start} durationInFrames={P17.start + P17.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("warm-stars/voiceover-amp.wav")}>
        <Sequence from={P17.start} durationInFrames={P17.total} name="part-17">
          <Part17Scenes />
        </Sequence>
        <Audio src={staticFile("warm-stars/voiceover.mp3")} />
        <Part17Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Every part in order: its global start, length, scenes and sound. */
const PARTS = [
  { n: 1, start: 0, total: P1.total, Scenes: Part1Scenes, Sound: Part1Sound },
  { n: 2, start: P2.start, total: P2.total, Scenes: Part2Scenes, Sound: Part2Sound },
  { n: 3, start: P3.start, total: P3.total, Scenes: Part3Scenes, Sound: Part3Sound },
  { n: 4, start: P4.start, total: P4.total, Scenes: Part4Scenes, Sound: Part4Sound },
  { n: 5, start: P5.start, total: P5.total, Scenes: Part5Scenes, Sound: Part5Sound },
  { n: 6, start: P6.start, total: P6.total, Scenes: Part6Scenes, Sound: Part6Sound },
  { n: 7, start: P7.start, total: P7.total, Scenes: Part7Scenes, Sound: Part7Sound },
  { n: 8, start: P8.start, total: P8.total, Scenes: Part8Scenes, Sound: Part8Sound },
  { n: 9, start: P9.start, total: P9.total, Scenes: Part9Scenes, Sound: Part9Sound },
  { n: 10, start: P10.start, total: P10.total, Scenes: Part10Scenes, Sound: Part10Sound },
  { n: 11, start: P11.start, total: P11.total, Scenes: Part11Scenes, Sound: Part11Sound },
  { n: 12, start: P12.start, total: P12.total, Scenes: Part12Scenes, Sound: Part12Sound },
  { n: 13, start: P13.start, total: P13.total, Scenes: Part13Scenes, Sound: Part13Sound },
  { n: 14, start: P14.start, total: P14.total, Scenes: Part14Scenes, Sound: Part14Sound },
  { n: 15, start: P15.start, total: P15.total, Scenes: Part15Scenes, Sound: Part15Sound },
  { n: 16, start: P16.start, total: P16.total, Scenes: Part16Scenes, Sound: Part16Sound },
  { n: 17, start: P17.start, total: P17.total, Scenes: Part17Scenes, Sound: Part17Sound },
] as const;

// The parts must tile the timeline with no gap or overlap.
PARTS.forEach((p, i) => {
  const prev = PARTS[i - 1];
  if (prev && prev.start + prev.total !== p.start) throw new Error(`Part ${p.n} starts at ${p.start}, part ${prev.n} ends at ${prev.start + prev.total}`);
});

export const WARM_STARS_TOTAL = P17.start + P17.total;

/**
 * The whole video: one voiceover, every part's scenes on its own global range (exactly as each part
 * comp was approved), and every part's sound tree on global frames. A part's sound starts at its part
 * (cues before it stay silent, as in the part comps) but is not cut at its end, so music tails ring
 * out over the seam instead of clicking off.
 */
export const WarmStarsFull: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <VoiceoverProvider timeline={timeline} audioSrc={staticFile("warm-stars/voiceover-amp.wav")}>
      {PARTS.map(({ n, start, total, Scenes }) => (
        <Sequence key={`v${n}`} from={start} durationInFrames={total} name={`part-${n}`}>
          <Scenes />
        </Sequence>
      ))}
      <Audio src={staticFile("warm-stars/voiceover.mp3")} />
      {PARTS.map(({ n, start, Sound }) => (
        <Sequence key={`a${n}`} from={start} layout="none" name={`sound-${n}`}>
          <Sequence from={-start} layout="none" name="global-time">
            <Sound timeline={timeline} />
          </Sequence>
        </Sequence>
      ))}
    </VoiceoverProvider>
  </AbsoluteFill>
);
