/**
 * Only One (video 3) compositions. Part 1: S01 → zDive → S02 → matchMorph → S03 → whip → S04 → zDive → S05.
 * Voiceover, amplitude and sound cues run on GLOBAL frames (public/only-one/timeline), so parts compose into
 * the full video later; each later part continues from the previous part's last frame.
 */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { SeamlessSeries, VoiceoverProvider, type Timeline } from "../../components/hybrid-kit";
import { P1, P2, P3, P4, P5, W5, P6, W6, P7, P8, P9, P10, P11, P12, P13, P14, P15, P16 } from "./cues";
import { S01InsideYourPhone } from "./scenes/S01-InsideYourPhone";
import { S02TwentyBillionSwitches, S02_RBC_PATH } from "./scenes/S02-TwentyBillionSwitches";
import { S03OneKindOfMachine, S03_PORT_PATH } from "./scenes/S03-OneKindOfMachine";
import { S04OneInTheWholeWorld } from "./scenes/S04-OneInTheWholeWorld";
import { S05ATinyStar } from "./scenes/S05-ATinyStar";
import { Part1Sound } from "./sound/Part1Sound";
import { S06CopyIt } from "./scenes/S06-CopyIt";
import { S07PrintingWithLight } from "./scenes/S07-PrintingWithLight";
import { S08FancySlideProjector } from "./scenes/S08-FancySlideProjector";
import { Part2Sound } from "./sound/Part2Sound";
import { S09HardLimit } from "./scenes/S09-HardLimit";
import { S10PaintRoller, S10_LAND } from "./scenes/S10-PaintRoller";
import { S11FourTimes } from "./scenes/S11-FourTimes";
import { S12FinerPen } from "./scenes/S12-FinerPen";
import { Part3Sound } from "./sound/Part3Sound";
import { S13AcrossAHair } from "./scenes/S13-AcrossAHair";
import { S14SwallowedByAir } from "./scenes/S14-SwallowedByAir";
import { S15OnlyMirrors } from "./scenes/S15-OnlyMirrors";
import { Part4Sound } from "./sound/Part4Sound";
import { S16LetsGoInside } from "./scenes/S16-LetsGoInside";
import { S17DropOfMoltenTin } from "./scenes/S17-DropOfMoltenTin";
import { S18IntoTheDark } from "./scenes/S18-IntoTheDark";
import { Part5Sound } from "./sound/Part5Sound";
import { ImaginationOverlay } from "./props/imagination";
import { S19TheRealOne } from "./scenes/S19-TheRealOne";
import { S20TenThousandTimes, S20_PORT_SCREEN } from "./scenes/S20-TenThousandTimes";
import { S21AStarForAMoment, S21_DROP_PATH } from "./scenes/S21-AStarForAMoment";
import { S22FiftyThousandASecond } from "./scenes/S22-FiftyThousandASecond";
import { Part6Sound } from "./sound/Part6Sound";
import { S23WhoMakesTheLight } from "./scenes/S23-WhoMakesTheLight";
import { S24AFootballField, S24_RING_PATH } from "./scenes/S24-AFootballField";
import { S25TinEverywhere, S25_STAR_PATH } from "./scenes/S25-TinEverywhere";
import { S26ACleaningCrew } from "./scenes/S26-ACleaningCrew";
import { Part7Sound } from "./sound/Part7Sound";
import { S27CatchItShapeItAimIt } from "./scenes/S27-CatchItShapeItAimIt";
import { S28ASmallGermanTown } from "./scenes/S28-ASmallGermanTown";
import { S29AHundredLayers, S29_DISC_PATH } from "./scenes/S29-AHundredLayers";
import { S30TheSizeOfGermany, S30_GERMANY_PATH } from "./scenes/S30-TheSizeOfGermany";
import { S31OneMillimeter } from "./scenes/S31-OneMillimeter";
import { Part8Sound } from "./sound/Part8Sound";
import { S32AThirdLost } from "./scenes/S32-AThirdLost";
import { S33ElevenMirrors } from "./scenes/S33-ElevenMirrors";
import { S34TheStencilIsAMirror } from "./scenes/S34-TheStencilIsAMirror";
import { Part9Sound } from "./sound/Part9Sound";
import { S35InPerfectSync } from "./scenes/S35-InPerfectSync";
import { S36AHandfulOfAtoms } from "./scenes/S36-AHandfulOfAtoms";
import { S37TwoHundredAnHour } from "./scenes/S37-TwoHundredAnHour";
import { S38HarderThanAFighterJet } from "./scenes/S38-HarderThanAFighterJet";
import { S39ItsOwnFloor } from "./scenes/S39-ItsOwnFloor";
import { Part10Sound } from "./sound/Part10Sound";
import { S40PlentyTried, S40_MARK } from "./scenes/S40-PlentyTried";
import { S41TheLongClimb, S41_GLOW_PATH } from "./scenes/S41-TheLongClimb";
import { S42TwentyTwoYears, S42_LID_PATH } from "./scenes/S42-TwentyTwoYears";
import { Part11Sound } from "./sound/Part11Sound";
import { S43BackTo2012, S43_CAL_PATH } from "./scenes/S43-BackTo2012";
import { S44ChippedIn, S44_FOLDER_PATH } from "./scenes/S44-ChippedIn";
import { S45NotAlone, S45_CLOUD_PATH } from "./scenes/S45-NotAlone";
import { S46ExactlyOne } from "./scenes/S46-ExactlyOne";
import { S47CantPhotocopyIt } from "./scenes/S47-CantPhotocopyIt";
import { Part12Sound } from "./sound/Part12Sound";
import { S48NothingToCopy, S48_SHEET_PATH } from "./scenes/S48-NothingToCopy";
import { S49HeavyCargo, S49_DISPLAY_PATH } from "./scenes/S49-HeavyCargo";
import { S50SixMonths, S50_BOOK_PATH } from "./scenes/S50-SixMonths";
import { S51FoughtOver, S51_BOARD_PATH } from "./scenes/S51-FoughtOver";
import { S52NotOne } from "./scenes/S52-NotOne";
import { Part13Sound } from "./sound/Part13Sound";
import { S53WhoeverHasThem, S53_FOCUS } from "./scenes/S53-WhoeverHasThem";
import { S54WhatTheyRun, S54_CHIP_PATH } from "./scenes/S54-WhatTheyRun";
import { S55FleetsInTaiwan, S55_ISLAND_PATH } from "./scenes/S55-FleetsInTaiwan";
import { S56ItsOwn } from "./scenes/S56-ItsOwn";
import { S57NoChipsYet } from "./scenes/S57-NoChipsYet";
import { S58WaitingOnEurope } from "./scenes/S58-WaitingOnEurope";
import { Part14Sound } from "./sound/Part14Sound";
import { S59PrettyMuch, S59_FOCUS } from "./scenes/S59-PrettyMuch";
import { S60NotStandingStill } from "./scenes/S60-NotStandingStill";
import { S61EightNanometers } from "./scenes/S61-EightNanometers";
import { S62ForThe2030s, S62_STAMP_PATH } from "./scenes/S62-ForThe2030s";
import { S63FewerThanOneAWeek, S63_HEADER_PATH } from "./scenes/S63-FewerThanOneAWeek";
import { Part15Sound } from "./sound/Part15Sound";
import { S64ThinkAboutIt, S64_MAGNET_PATH } from "./scenes/S64-ThinkAboutIt";
import { S65InYourPhone, S65_PHONE_PATH, S65_FOCUS } from "./scenes/S65-InYourPhone";
import { S66BornFromADrop, S66_LENS_PATH } from "./scenes/S66-BornFromADrop";
import { S67ReallyATeam, S67_PORT_PATH, S67_PHOTO_PATH } from "./scenes/S67-ReallyATeam";
import { S68StarsForALiving, S68_SCREEN_PATH } from "./scenes/S68-StarsForALiving";
import { Part16Sound } from "./sound/Part16Sound";

loadFont("normal", { weights: ["800", "900"], subsets: ["latin"] });

export const ONLY_ONE_SLUG = "only-one";

export const OnlyOnePart1Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S01-inside-your-phone",
        durationInFrames: P1.S01.duration,
        node: <S01InsideYourPhone />,
        out: { kind: "zDive", frames: P1.S01.out, props: { focusX: 0.5, focusY: 0.5, openX: 0.5, openY: 0.45, depth: 12, rim: "#B46BFF" } },
      },
      {
        id: "S02-twenty-billion-switches",
        durationInFrames: P1.S02.duration,
        node: <S02TwentyBillionSwitches />,
        out: { kind: "matchMorph", frames: P1.S02.out, props: { fromPath: S02_RBC_PATH, toPath: S03_PORT_PATH, fromColor: "#C8182E", toColor: "#7A3AE0", rim: "#E9C4FF" } },
      },
      {
        id: "S03-one-kind-of-machine",
        durationInFrames: P1.S03.duration,
        node: <S03OneKindOfMachine />,
        out: { kind: "whip", frames: P1.S03.out, props: { direction: "up", slabColors: ["#DDE2F4", "#B46BFF", "#1A1450"] } },
      },
      {
        id: "S04-one-in-the-whole-world",
        durationInFrames: P1.S04.duration,
        node: <S04OneInTheWholeWorld />,
        out: { kind: "zDive", frames: P1.S04.out, props: { focusX: 0.5, focusY: 0.5, openX: 0.526, openY: 0.52, depth: 12, rim: "#C77BFF" } },
      },
      { id: "S05-a-tiny-star", durationInFrames: P1.S05.duration, node: <S05ATinyStar /> },
    ]}
  />
);

export const OnlyOnePart1: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P1.start} durationInFrames={P1.start + P1.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("only-one/voiceover-amp.wav")}>
        <Sequence from={P1.start} durationInFrames={P1.total} name="part-1">
          <OnlyOnePart1Scenes />
        </Sequence>
        <Audio src={staticFile("only-one/voiceover.mp3")} />
        <Part1Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Part 2: S06 (viewfinder → evidence wall → title) → whip(up) → S07 (chapter card stencil → bench) → zDive(die) → S08. */
export const OnlyOnePart2Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S06-copy-it",
        durationInFrames: P2.S06.duration,
        node: <S06CopyIt />,
        out: { kind: "whip", frames: P2.S06.out, props: { direction: "up", slabColors: ["#B46BFF", "#FFC24A", "#2A1408"] } },
      },
      {
        id: "S07-printing-with-light",
        durationInFrames: P2.S07.duration,
        node: <S07PrintingWithLight />,
        out: { kind: "zDive", frames: P2.S07.out, props: { focusX: 0.5, focusY: 0.5, openX: 0.5, openY: 0.5, depth: 10, rim: "#FFC24A" } },
      },
      { id: "S08-fancy-slide-projector", durationInFrames: P2.S08.duration, node: <S08FancySlideProjector /> },
    ]}
  />
);

export const OnlyOnePart2: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P2.start} durationInFrames={P2.start + P2.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("only-one/voiceover-amp.wav")}>
        <Sequence from={P2.start} durationInFrames={P2.total} name="part-2">
          <OnlyOnePart2Scenes />
        </Sequence>
        <Audio src={staticFile("only-one/voiceover.mp3")} />
        <Part2Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Part 3: S09 (bay, resolution chart) → zDive(smear) → S10 (desk: light nib, roller, 193 nm, tricks) → whip →
 *  S11 (print shop: four passes, her line) → zDive(sheet) → S12 (desk: finer pen, 13.5 nm, EUV). */
export const OnlyOnePart3Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S09-hard-limit",
        durationInFrames: P3.S09.duration,
        node: <S09HardLimit />,
        out: { kind: "zDive", frames: P3.S09.out, props: { focusX: 0.66, focusY: 0.43, openX: 0.5, openY: 0.5, depth: 10, rim: "#FF7A5A" } },
      },
      {
        id: "S10-paint-roller",
        durationInFrames: P3.S10.duration,
        node: <S10PaintRoller />,
        out: { kind: "whip", frames: P3.S10.out, props: { direction: "left", slabColors: ["#6F6BFF", "#FFC77A", "#2A140C"] } },
      },
      {
        id: "S11-four-times",
        durationInFrames: P3.S11.duration,
        node: <S11FourTimes />,
        out: { kind: "zDive", frames: P3.S11.out, props: { focusX: 0.5, focusY: 0.5, openX: 0.5, openY: 0.5, depth: 9, rim: "#FFC77A" } },
      },
      { id: "S12-finer-pen", durationInFrames: P3.S12.duration, node: <S12FinerPen /> },
    ]}
  />
);

export const OnlyOnePart3: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P3.start} durationInFrames={P3.start + P3.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("only-one/voiceover-amp.wav")}>
        <Sequence from={P3.start} durationInFrames={P3.total} name="part-3">
          <OnlyOnePart3Scenes />
        </Sequence>
        <Audio src={staticFile("only-one/voiceover.mp3")} />
        <Part3Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

export { S10_LAND };

/** Part 4: S13 (S12's desk continues: loupe, 13 nm, a hair, 6,000 lines) → whip(left) → S14 (print shop: the
 *  beam dies in glass and air, her line) → whip(right) → S15 (bay: x-ray → vacuum → no lenses, only mirrors → "?"). */
export const OnlyOnePart4Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S13-across-a-hair",
        durationInFrames: P4.S13.duration,
        node: <S13AcrossAHair />,
        out: { kind: "whip", frames: P4.S13.out, props: { direction: "left", slabColors: ["#B46BFF", "#FFC77A", "#2A140C"] } },
      },
      {
        id: "S14-swallowed-by-air",
        durationInFrames: P4.S14.duration,
        node: <S14SwallowedByAir />,
        out: { kind: "whip", frames: P4.S14.out, props: { direction: "right", slabColors: ["#FFC77A", "#B46BFF", "#120E2C"] } },
      },
      { id: "S15-only-mirrors", durationInFrames: P4.S15.duration, node: <S15OnlyMirrors /> },
    ]}
  />
);

export const OnlyOnePart4: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P4.start} durationInFrames={P4.start + P4.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("only-one/voiceover-amp.wav")}>
        <Sequence from={P4.start} durationInFrames={P4.total} name="part-4">
          <OnlyOnePart4Scenes />
        </Sequence>
        <Audio src={staticFile("only-one/voiceover.mp3")} />
        <Part4Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Part 5: S16 (S15 continues, push into the "?") → zDive → S17 (CHAPTER TWO plate, the vessel, she melts into a
 *  tin drop, the hair, fired) → whip (camera falls) → S18 (the dark, the pre-pulse, the pancake, the real one). */
export const OnlyOnePart5Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S16-lets-go-inside",
        durationInFrames: P5.S16.duration,
        node: <S16LetsGoInside />,
        out: { kind: "zDive", frames: P5.S16.out, props: { focusX: 0.5, focusY: 0.5, openX: 0.5, openY: 0.5, depth: 10, rim: "#C77BFF" } },
      },
      {
        id: "S17-drop-of-molten-tin",
        durationInFrames: P5.S17.duration,
        node: <S17DropOfMoltenTin />,
        out: { kind: "whip", frames: P5.S17.out, props: { direction: "up", slabColors: ["#C9A8FF", "#2A1460", "#06030F"] } },
      },
      { id: "S18-into-the-dark", durationInFrames: P5.S18.duration, node: <S18IntoTheDark /> },
    ]}
  />
);

export const OnlyOnePart5: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P5.start} durationInFrames={P5.start + P5.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("only-one/voiceover-amp.wav")}>
        <Sequence from={P5.start} durationInFrames={P5.total} name="part-5">
          <OnlyOnePart5Scenes />
        </Sequence>
        <ImaginationOverlay stampAt={W5.imagine} flyAt={W5.moment - 8} />
        <Audio src={staticFile("only-one/voiceover.mp3")} />
        <Part5Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Part 6: S19 (S18 continues in bullet time) → whip(right, upstream) → S20 (the amplifier line, ×10,000) →
 *  zDive(the port) → S21 (the hit, a star for a moment, 13.5 nm, gone, the next drop) → matchMorph(drop → the real
 *  machine's porthole) → S22 (50,000 a second, hour after hour, day after day; the IMAGINATION tag peels off). */
export const OnlyOnePart6Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S19-the-real-one",
        durationInFrames: P6.S19.duration,
        node: <S19TheRealOne />,
        out: { kind: "whip", frames: P6.S19.out, props: { direction: "right", slabColors: ["#FF2A3A", "#FF7AC8", "#0A0614"] } },
      },
      {
        id: "S20-ten-thousand-times",
        durationInFrames: P6.S20.duration,
        node: <S20TenThousandTimes />,
        out: { kind: "zDive", frames: P6.S20.out, props: { focusX: S20_PORT_SCREEN.x / 1920, focusY: S20_PORT_SCREEN.y / 1080, openX: 0.5, openY: 0.52, depth: 11, rim: "#FF2A3A" } },
      },
      {
        id: "S21-a-star-for-a-moment",
        durationInFrames: P6.S21.duration,
        node: <S21AStarForAMoment />,
        out: { kind: "matchMorph", frames: P6.S21.out, props: { fromPath: S21_DROP_PATH, toPath: S03_PORT_PATH, fromColor: "#A6ADC6", toColor: "#7A3AE0", rim: "#E9C4FF" } },
      },
      { id: "S22-fifty-thousand-a-second", durationInFrames: P6.S22.duration, node: <S22FiftyThousandASecond /> },
    ]}
  />
);

export const OnlyOnePart6: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P6.start} durationInFrames={P6.start + P6.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("only-one/voiceover-amp.wav")}>
        <Sequence from={P6.start} durationInFrames={P6.total} name="part-6">
          <OnlyOnePart6Scenes />
        </Sequence>
        <ImaginationOverlay peelAt={W6.that - 2} />
        <Audio src={staticFile("only-one/voiceover.mp3")} />
        <Part6Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Part 7: S23 (clean room → section through the floor: the laser line, TRUMPF; up to the source, CYMER) →
 *  whip(down: the camera rises into the sky) → S24 (dusk aerial: a synchrotron, a football pitch drops onto it) →
 *  matchMorph(ring → star) → S25 (cutaway: tin everywhere, a time-lapse coats every mirror) → whip(right: rewind) →
 *  S26 (hydrogen flush, Sn + 4 H → SnH₄ → the pumps; pull back into the clean room; her line). */
export const OnlyOnePart7Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S23-who-makes-the-light",
        durationInFrames: P7.S23.duration,
        node: <S23WhoMakesTheLight />,
        out: { kind: "whip", frames: P7.S23.out, props: { direction: "down", slabColors: ["#FFB070", "#7A3A8A", "#1E1448"] } },
      },
      {
        id: "S24-a-football-field",
        durationInFrames: P7.S24.duration,
        node: <S24AFootballField />,
        out: { kind: "matchMorph", frames: P7.S24.out, props: { fromPath: S24_RING_PATH, toPath: S25_STAR_PATH, fromColor: "#C9C6D8", toColor: "#B46BFF", rim: "#E9C4FF" } },
      },
      {
        id: "S25-tin-everywhere",
        durationInFrames: P7.S25.duration,
        node: <S25TinEverywhere />,
        out: { kind: "whip", frames: P7.S25.out, props: { direction: "right", slabColors: ["#7FE6FF", "#B46BFF", "#120E2C"] } },
      },
      { id: "S26-a-cleaning-crew", durationInFrames: P7.S26.duration, node: <S26ACleaningCrew /> },
    ]}
  />
);

export const OnlyOnePart7: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P7.start} durationInFrames={P7.start + P7.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("only-one/voiceover-amp.wav")}>
        <Sequence from={P7.start} durationInFrames={P7.total} name="part-7">
          <OnlyOnePart7Scenes />
        </Sequence>
        <Audio src={staticFile("only-one/voiceover.mp3")} />
        <Part7Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Part 8 (chapter three, THE FLATTEST THING EVER MADE): S27 (S26 continues → the mirror chapter plate → the light
 *  bursts, the collector catches it, shapes it, the mirrors aim it; ZEISS) → whip(left) → S28 (morning in Oberkochen)
 *  → zDive(the plant) → S29 (the optics hall: ~100 Mo/Si layers, flat, absurdly flat; crane overhead) →
 *  matchMorph(the round mirror → Germany) → S30 (a mirror the size of Germany, ≈ 870 km, the tallest bump) →
 *  zDive(the bump) → S31 (1 mm beside an ant, through her magnifier; her line). */
export const OnlyOnePart8Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S27-catch-it-shape-it-aim-it",
        durationInFrames: P8.S27.duration,
        node: <S27CatchItShapeItAimIt />,
        out: { kind: "whip", frames: P8.S27.out, props: { direction: "left", slabColors: ["#B46BFF", "#FFE6B0", "#6FA4E0"] } },
      },
      {
        id: "S28-a-small-german-town",
        durationInFrames: P8.S28.duration,
        node: <S28ASmallGermanTown />,
        out: { kind: "zDive", frames: P8.S28.out, props: { focusX: 0.5, focusY: 560 / 1080, openX: 0.5, openY: 0.5, depth: 10, rim: "#E9C4FF" } },
      },
      {
        id: "S29-a-hundred-layers",
        durationInFrames: P8.S29.duration,
        node: <S29AHundredLayers />,
        out: { kind: "matchMorph", frames: P8.S29.out, props: { fromPath: S29_DISC_PATH, toPath: S30_GERMANY_PATH, fromColor: "#C8D6F0", toColor: "#DCE6FF", rim: "#E9C4FF" } },
      },
      {
        id: "S30-the-size-of-germany",
        durationInFrames: P8.S30.duration,
        node: <S30TheSizeOfGermany />,
        out: { kind: "zDive", frames: P8.S30.out, props: { focusX: 0.5, focusY: 0.5, openX: 0.55, openY: 0.68, depth: 11, rim: "#FFE36A" } },
      },
      { id: "S31-one-millimeter", durationInFrames: P8.S31.duration, node: <S31OneMillimeter /> },
    ]}
  />
);

export const OnlyOnePart8: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P8.start} durationInFrames={P8.start + P8.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("only-one/voiceover-amp.wav")}>
        <Sequence from={P8.start} durationInFrames={P8.total} name="part-8">
          <OnlyOnePart8Scenes />
        </Sequence>
        <Audio src={staticFile("only-one/voiceover.mp3")} />
        <Part8Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Part 9 (the light's long road): S32 (S31 continues: a beam bounces off the endless mirror and leaves a third
 *  behind) → whip(left: chase the beam) → S33 (the light path unrolled: 11 reflections, 100 % → 2 %, the star must be
 *  bright, ≈ 98 % lost; mirror 6 is the mask) → zDive(the mask) → S34 (the stencil is a mirror: the pattern rides the
 *  reflected beam down to the wafer; it lands off target ✕). */
export const OnlyOnePart9Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S32-a-third-lost",
        durationInFrames: P9.S32.duration,
        node: <S32AThirdLost />,
        out: { kind: "whip", frames: P9.S32.out, props: { direction: "left", slabColors: ["#B46BFF", "#8CC0F0", "#120E2C"] } },
      },
      {
        id: "S33-eleven-mirrors",
        durationInFrames: P9.S33.duration,
        node: <S33ElevenMirrors />,
        out: { kind: "zDive", frames: P9.S33.out, props: { focusX: 0.5, focusY: 0.5, openX: 0.5, openY: 0.6, depth: 10, rim: "#FFE36A" } },
      },
      { id: "S34-the-stencil-is-a-mirror", durationInFrames: P9.S34.duration, node: <S34TheStencilIsAMirror /> },
    ]}
  />
);

export const OnlyOnePart9: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P9.start} durationInFrames={P9.start + P9.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("only-one/voiceover-amp.wav")}>
        <Sequence from={P9.start} durationInFrames={P9.total} name="part-9">
          <OnlyOnePart9Scenes />
        </Sequence>
        <Audio src={staticFile("only-one/voiceover.mp3")} />
        <Part9Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Part 10 (precision): S35 (S34 continues: the target moves; stencil and wafer race in opposite directions under
 *  the fixed slit, in perfect sync) → zDive(the wafer) → S36 (one die from above: layer after layer lands on the last,
 *  ≈ 2 nm, 8 atoms) → whip(left) → S37 (a time-lapse hour: 200 wafers; one wafer, hundreds of chips) → zDive(the
 *  wafer) → S38 (the stage: harder than a fighter jet, stop dead, again and again, a coin on its edge never wobbles)
 *  → whip(down: the camera rises) → S39 (its own floor, isolated; a passing truck shakes the building, not the
 *  machine; her line: why can't anyone else build one?). */
export const OnlyOnePart10Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S35-in-perfect-sync",
        durationInFrames: P10.S35.duration,
        node: <S35InPerfectSync />,
        out: { kind: "zDive", frames: P10.S35.out, props: { focusX: 0.81, focusY: 0.65, openX: 0.5, openY: 0.5, depth: 9, rim: "#5BE0FF" } },
      },
      {
        id: "S36-a-handful-of-atoms",
        durationInFrames: P10.S36.duration,
        node: <S36AHandfulOfAtoms />,
        out: { kind: "whip", frames: P10.S36.out, props: { direction: "left", slabColors: ["#5BE0FF", "#B46BFF", "#14161F"] } },
      },
      {
        id: "S37-two-hundred-an-hour",
        durationInFrames: P10.S37.duration,
        node: <S37TwoHundredAnHour />,
        out: { kind: "zDive", frames: P10.S37.out, props: { focusX: 0.5, focusY: 0.48, openX: 0.38, openY: 0.58, depth: 9, rim: "#B46BFF" } },
      },
      {
        id: "S38-harder-than-a-fighter-jet",
        durationInFrames: P10.S38.duration,
        node: <S38HarderThanAFighterJet />,
        out: { kind: "whip", frames: P10.S38.out, props: { direction: "down", slabColors: ["#5BE0FF", "#FFC24A", "#14161F"] } },
      },
      { id: "S39-its-own-floor", durationInFrames: P10.S39.duration, node: <S39ItsOwnFloor /> },
    ]}
  />
);

export const OnlyOnePart10: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P10.start} durationInFrames={P10.start + P10.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("only-one/voiceover-amp.wav")}>
        <Sequence from={P10.start} durationInFrames={P10.total} name="part-10">
          <OnlyOnePart10Scenes />
        </Sequence>
        <Audio src={staticFile("only-one/voiceover.mp3")} />
        <Part10Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Part 11 (WHY ONLY ONE): S40 (S39 plays on; the "?" flips into the CHAPTER FOUR benchmark disc) → zDive(its ▲)
 *  → S41 (the mountain whose altitude is time: Japan, the US labs + Intel, Nikon and Canon, the small ASML camp;
 *  one team reaches the summit in 2013) → matchMorph(the porthole's glow → the phone box lid) → S42 (2019: the
 *  first phone with EUV-made chips; her line: twenty-two years? for one machine?). */
export const OnlyOnePart11Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S40-plenty-tried",
        durationInFrames: P11.S40.duration,
        node: <S40PlentyTried />,
        out: { kind: "zDive", frames: P11.S40.out, props: { focusX: S40_MARK.x / 1920, focusY: (540 + (S40_MARK.y - 540) * 1.06) / 1080, openX: 0.5, openY: 0.5, depth: 10, rim: "#FFE6A0" } },
      },
      {
        id: "S41-the-long-climb",
        durationInFrames: P11.S41.duration,
        node: <S41TheLongClimb />,
        out: { kind: "matchMorph", frames: P11.S41.out, props: { fromPath: S41_GLOW_PATH, toPath: S42_LID_PATH, fromColor: "#9A4AF0", toColor: "#F6F4FC", rim: "#E9C4FF" } },
      },
      { id: "S42-twenty-two-years", durationInFrames: P11.S42.duration, node: <S42TwentyTwoYears /> },
    ]}
  />
);

export const OnlyOnePart11: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P11.start} durationInFrames={P11.start + P11.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("only-one/voiceover-amp.wav")}>
        <Sequence from={P11.start} durationInFrames={P11.total} name="part-11">
          <OnlyOnePart11Scenes />
        </Sequence>
        <Audio src={staticFile("only-one/voiceover.mp3")} />
        <Part11Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Part 12 (the bill + the supplier web): S43 (S42 plays on; the calendar riffles back to 2012) → matchMorph(the
 *  calendar → the bill folder) → S44 (the dinner table: three place cards chip in, the machine rises over the tray)
 *  → whip(right) → S45 (the real secret: the machine comes apart, 5,000 suppliers) → matchMorph(the parts' cloud →
 *  the globe) → S46 (the night globe of suppliers; exactly one for the hardest parts) → whip(right) → S47 (the
 *  copier that cannot copy it). */
export const OnlyOnePart12Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S43-back-to-2012",
        durationInFrames: P12.S43.duration,
        node: <S43BackTo2012 />,
        out: { kind: "matchMorph", frames: P12.S43.out, props: { fromPath: S43_CAL_PATH, toPath: S44_FOLDER_PATH, fromColor: "#1A1422", toColor: "#5A2A18", rim: "#FFD27A" } },
      },
      {
        id: "S44-chipped-in",
        durationInFrames: P12.S44.duration,
        node: <S44ChippedIn />,
        out: { kind: "whip", frames: P12.S44.out, props: { direction: "right", slabColors: ["#FFC24A", "#B46BFF", "#14101A"] } },
      },
      {
        id: "S45-not-alone",
        durationInFrames: P12.S45.duration,
        node: <S45NotAlone />,
        out: { kind: "matchMorph", frames: P12.S45.out, props: { fromPath: S45_CLOUD_PATH, toPath: S45_CLOUD_PATH, fromColor: "#1A3A6A", toColor: "#0B1A3E", rim: "#9FD8FF" } },
      },
      {
        id: "S46-exactly-one",
        durationInFrames: P12.S46.duration,
        node: <S46ExactlyOne />,
        out: { kind: "whip", frames: P12.S46.out, props: { direction: "right", slabColors: ["#FF4A5A", "#5BE0FF", "#0E1A1E"] } },
      },
      { id: "S47-cant-photocopy-it", durationInFrames: P12.S47.duration, node: <S47CantPhotocopyIt /> },
    ]}
  />
);

export const OnlyOnePart12: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P12.start} durationInFrames={P12.start + P12.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("only-one/voiceover-amp.wav")}>
        <Sequence from={P12.start} durationInFrames={P12.total} name="part-12">
          <OnlyOnePart12Scenes />
        </Sequence>
        <Audio src={staticFile("only-one/voiceover.mp3")} />
        <Part12Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Part 13 (delivering it + CHAPTER FIVE): S48 (S47 plays on, push onto the blank sheet) → matchMorph(the sheet → the
 *  weighbridge display) → S49 (the cargo apron: 150 t, 250 crates, jumbo jets) → whip(up) → S50 (the receiving bay:
 *  six months of time-lapse, 250 engineers, her line with the booklet) → matchMorph(the booklet → the chessboard) →
 *  S51 (CHAPTER FIVE: the machine on a chessboard, the US leans on the Netherlands) → whip(right) → S52 (the export
 *  gate: the truck for China, the padlock on "not one", her line with an empty bag). */
export const OnlyOnePart13Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S48-nothing-to-copy",
        durationInFrames: P13.S48.duration,
        node: <S48NothingToCopy />,
        out: { kind: "matchMorph", frames: P13.S48.out, props: { fromPath: S48_SHEET_PATH, toPath: S49_DISPLAY_PATH, fromColor: "#FBFCF8", toColor: "#0A0606", rim: "#FFB070" } },
      },
      {
        id: "S49-heavy-cargo",
        durationInFrames: P13.S49.duration,
        node: <S49HeavyCargo />,
        out: { kind: "whip", frames: P13.S49.out, props: { direction: "up", slabColors: ["#FFC27A", "#5A7AC8", "#0A1030"] } },
      },
      {
        id: "S50-six-months",
        durationInFrames: P13.S50.duration,
        node: <S50SixMonths />,
        out: { kind: "matchMorph", frames: P13.S50.out, props: { fromPath: S50_BOOK_PATH, toPath: S51_BOARD_PATH, fromColor: "#F4F6FA", toColor: "#3A2012", rim: "#C99BFF" } },
      },
      {
        id: "S51-fought-over",
        durationInFrames: P13.S51.duration,
        node: <S51FoughtOver />,
        out: { kind: "whip", frames: P13.S51.out, props: { direction: "right", slabColors: ["#FF4A5A", "#BFF6FF", "#06121A"] } },
      },
      { id: "S52-not-one", durationInFrames: P13.S52.duration, node: <S52NotOne /> },
    ]}
  />
);

export const OnlyOnePart13: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P13.start} durationInFrames={P13.start + P13.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("only-one/voiceover-amp.wav")}>
        <Sequence from={P13.start} durationInFrames={P13.total} name="part-13">
          <OnlyOnePart13Scenes />
        </Sequence>
        <Audio src={staticFile("only-one/voiceover.mp3")} />
        <Part13Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Part 14 (why it matters, Taiwan, China's own attempt): S53 (S52 plays on, push through the gate) → zDive → S54 (the
 *  container X-ray hall: AI, smartphones, modern weapons) → matchMorph(the missile's chip → Taiwan) → S55 (the night
 *  map: chips to the world, TSMC, the zoom into a fab fleet) → whip(left) → S56 (a Shenzhen backstreet: the outline
 *  built behind frosted glass, the report band, former ASML engineers) → zDive(window) → S57 (the prototype lab: light
 *  ✓, chips 0, the board slips 2028 → later) → whip(left) → S58 (the queue to a few factories in Europe, her line). */
export const OnlyOnePart14Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S53-whoever-has-them",
        durationInFrames: P14.S53.duration,
        node: <S53WhoeverHasThem />,
        out: { kind: "zDive", frames: P14.S53.out, props: { focusX: S53_FOCUS.x / 1920, focusY: S53_FOCUS.y / 1080, openX: 0.5, openY: 0.5, depth: 10, rim: "#BFF4FF" } },
      },
      {
        id: "S54-what-they-run",
        durationInFrames: P14.S54.duration,
        node: <S54WhatTheyRun />,
        out: { kind: "matchMorph", frames: P14.S54.out, props: { fromPath: S54_CHIP_PATH, toPath: S55_ISLAND_PATH, fromColor: "#E9D6FF", toColor: "#1E3A34", rim: "#B46BFF" } },
      },
      {
        id: "S55-fleets-in-taiwan",
        durationInFrames: P14.S55.duration,
        node: <S55FleetsInTaiwan />,
        out: { kind: "whip", frames: P14.S55.out, props: { direction: "left", slabColors: ["#FF4AD8", "#2A0E48", "#4AE8FF"] } },
      },
      {
        id: "S56-its-own",
        durationInFrames: P14.S56.duration,
        node: <S56ItsOwn />,
        out: { kind: "zDive", frames: P14.S56.out, props: { focusX: 0.5, focusY: 0.5, openX: 0.5, openY: 0.5, depth: 12, rim: "#C99BFF" } },
      },
      {
        id: "S57-no-chips-yet",
        durationInFrames: P14.S57.duration,
        node: <S57NoChipsYet />,
        out: { kind: "whip", frames: P14.S57.out, props: { direction: "left", slabColors: ["#EFE4D4", "#8E9CB0", "#C8C0B4"] } },
      },
      { id: "S58-waiting-on-europe", durationInFrames: P14.S58.duration, node: <S58WaitingOnEurope /> },
    ]}
  />
);

export const OnlyOnePart14: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P14.start} durationInFrames={P14.start + P14.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("only-one/voiceover-amp.wav")}>
        <Sequence from={P14.start} durationInFrames={P14.total} name="part-14">
          <OnlyOnePart14Scenes />
        </Sequence>
        <Audio src={staticFile("only-one/voiceover.mp3")} />
        <Part14Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Part 15 (what comes next, and how few there are): S59 (S58 plays on, "Pretty much.", push onto the ASML factory)
 *  → zDive → S60 (the integration hall: the crane lowers the last module onto the High-NA, the price tag on the hook)
 *  → zDive(the viewing window) → S61 (the lines in cross-section: 13 nm vs 8 nm) → whip(right) → S62 (the blueprint:
 *  an even bigger outline, stamped 2030s) → matchMorph(the stamp → the 2025 header) → S63 (the dispatch office: 48
 *  machines in a 52-week planner, the whole planet's supply, four empty weeks). */
export const OnlyOnePart15Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S59-pretty-much",
        durationInFrames: P15.S59.duration,
        node: <S59PrettyMuch />,
        out: { kind: "zDive", frames: P15.S59.out, props: { focusX: S59_FOCUS.x / 1920, focusY: S59_FOCUS.y / 1080, openX: 0.5, openY: 0.5, depth: 10, rim: "#FFE2B0" } },
      },
      {
        id: "S60-not-standing-still",
        durationInFrames: P15.S60.duration,
        node: <S60NotStandingStill />,
        out: { kind: "zDive", frames: P15.S60.out, props: { focusX: 0.5, focusY: 0.5, openX: 0.5, openY: 0.5, depth: 12, rim: "#C99BFF" } },
      },
      {
        id: "S61-eight-nanometers",
        durationInFrames: P15.S61.duration,
        node: <S61EightNanometers />,
        out: { kind: "whip", frames: P15.S61.out, props: { direction: "right", slabColors: ["#B46BFF", "#1F4E9C", "#3E2214"] } },
      },
      {
        id: "S62-for-the-2030s",
        durationInFrames: P15.S62.duration,
        node: <S62ForThe2030s />,
        out: { kind: "matchMorph", frames: P15.S62.out, props: { fromPath: S62_STAMP_PATH, toPath: S63_HEADER_PATH, fromColor: "#FF4A5A", toColor: "#1A1438", rim: "#FFC77A" } },
      },
      { id: "S63-fewer-than-one-a-week", durationInFrames: P15.S63.duration, node: <S63FewerThanOneAWeek /> },
    ]}
  />
);

export const OnlyOnePart15: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P15.start} durationInFrames={P15.start + P15.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("only-one/voiceover-amp.wav")}>
        <Sequence from={P15.start} durationInFrames={P15.total} name="part-15">
          <OnlyOnePart15Scenes />
        </Sequence>
        <Audio src={staticFile("only-one/voiceover.mp3")} />
        <Part15Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Part 16 (the close): S64 (S63 plays on, push onto one machine magnet) → matchMorph(magnet → phone) → S65 (the S01
 *  street at dusk: the chip in your phone, the data centre, threads rising to one point) → zDive(the point) → S66 (the
 *  light's whole journey in the cutaway: drop → star → mirrors → wafer, a few atoms) → matchMorph(the lens → the
 *  porthole) → S67 (ASML's hall: the teams walk in by country, decades pass, the group photo) → matchMorph(the photo →
 *  her phone's screen) → S68 (the yard at dusk: her line, night, the warm star, the end card). */
export const OnlyOnePart16Scenes: React.FC = () => (
  <SeamlessSeries
    scenes={[
      {
        id: "S64-think-about-it",
        durationInFrames: P16.S64.duration,
        node: <S64ThinkAboutIt />,
        out: { kind: "matchMorph", frames: P16.S64.out, props: { fromPath: S64_MAGNET_PATH, toPath: S65_PHONE_PATH, fromColor: "#FFFFFF", toColor: "#2C2A4A", rim: "#C99BFF" } },
      },
      {
        id: "S65-in-your-phone",
        durationInFrames: P16.S65.duration,
        node: <S65InYourPhone />,
        out: { kind: "zDive", frames: P16.S65.out, props: { focusX: S65_FOCUS.x / 1920, focusY: S65_FOCUS.y / 1080, openX: 0.5, openY: 0.5, depth: 12, rim: "#E2B4FF" } },
      },
      {
        id: "S66-born-from-a-drop",
        durationInFrames: P16.S66.duration,
        node: <S66BornFromADrop />,
        out: { kind: "matchMorph", frames: P16.S66.out, props: { fromPath: S66_LENS_PATH, toPath: S67_PORT_PATH, fromColor: "#24305A", toColor: "#9B4DFF", rim: "#F0E6FF" } },
      },
      {
        id: "S67-really-a-team",
        durationInFrames: P16.S67.duration,
        node: <S67ReallyATeam />,
        out: { kind: "matchMorph", frames: P16.S67.out, props: { fromPath: S67_PHOTO_PATH, toPath: S68_SCREEN_PATH, fromColor: "#FBF8F0", toColor: "#1A1430", rim: "#FFE2B0" } },
      },
      { id: "S68-stars-for-a-living", durationInFrames: P16.S68.duration, node: <S68StarsForALiving /> },
    ]}
  />
);

export const OnlyOnePart16: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <Sequence from={-P16.start} durationInFrames={P16.start + P16.total} name="global-time">
      <VoiceoverProvider timeline={timeline} audioSrc={staticFile("only-one/voiceover-amp.wav")}>
        <Sequence from={P16.start} durationInFrames={P16.total} name="part-16">
          <OnlyOnePart16Scenes />
        </Sequence>
        <Audio src={staticFile("only-one/voiceover.mp3")} />
        <Part16Sound timeline={timeline} />
      </VoiceoverProvider>
    </Sequence>
  </AbsoluteFill>
);

/** Every part in order: its global start, length, scenes, sound, and any part-level overlay (global frames). */
const PARTS: readonly { n: number; start: number; total: number; Scenes: React.FC; Sound: React.FC<{ timeline: Timeline | null }>; Overlay?: React.FC }[] = [
  { n: 1, start: P1.start, total: P1.total, Scenes: OnlyOnePart1Scenes, Sound: Part1Sound },
  { n: 2, start: P2.start, total: P2.total, Scenes: OnlyOnePart2Scenes, Sound: Part2Sound },
  { n: 3, start: P3.start, total: P3.total, Scenes: OnlyOnePart3Scenes, Sound: Part3Sound },
  { n: 4, start: P4.start, total: P4.total, Scenes: OnlyOnePart4Scenes, Sound: Part4Sound },
  { n: 5, start: P5.start, total: P5.total, Scenes: OnlyOnePart5Scenes, Sound: Part5Sound, Overlay: () => <ImaginationOverlay stampAt={W5.imagine} flyAt={W5.moment - 8} /> },
  { n: 6, start: P6.start, total: P6.total, Scenes: OnlyOnePart6Scenes, Sound: Part6Sound, Overlay: () => <ImaginationOverlay peelAt={W6.that - 2} /> },
  { n: 7, start: P7.start, total: P7.total, Scenes: OnlyOnePart7Scenes, Sound: Part7Sound },
  { n: 8, start: P8.start, total: P8.total, Scenes: OnlyOnePart8Scenes, Sound: Part8Sound },
  { n: 9, start: P9.start, total: P9.total, Scenes: OnlyOnePart9Scenes, Sound: Part9Sound },
  { n: 10, start: P10.start, total: P10.total, Scenes: OnlyOnePart10Scenes, Sound: Part10Sound },
  { n: 11, start: P11.start, total: P11.total, Scenes: OnlyOnePart11Scenes, Sound: Part11Sound },
  { n: 12, start: P12.start, total: P12.total, Scenes: OnlyOnePart12Scenes, Sound: Part12Sound },
  { n: 13, start: P13.start, total: P13.total, Scenes: OnlyOnePart13Scenes, Sound: Part13Sound },
  { n: 14, start: P14.start, total: P14.total, Scenes: OnlyOnePart14Scenes, Sound: Part14Sound },
  { n: 15, start: P15.start, total: P15.total, Scenes: OnlyOnePart15Scenes, Sound: Part15Sound },
  { n: 16, start: P16.start, total: P16.total, Scenes: OnlyOnePart16Scenes, Sound: Part16Sound },
];

// The parts must tile the timeline with no gap or overlap.
PARTS.forEach((p, i) => {
  const prev = PARTS[i - 1];
  if (prev && prev.start + prev.total !== p.start) throw new Error(`Part ${p.n} starts at ${p.start}, part ${prev.n} ends at ${prev.start + prev.total}`);
});

export const ONLY_ONE_TOTAL = P16.start + P16.total;

/**
 * The whole video: one voiceover, every part's scenes on its own global range (exactly as each part comp was
 * approved), part-level overlays clipped to their part, and every part's sound tree on global frames. A part's
 * sound starts at its part but is not cut at its end, so music tails ring out over the seam.
 */
export const OnlyOneFull: React.FC<{ timeline: Timeline | null }> = ({ timeline }) => (
  <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
    <VoiceoverProvider timeline={timeline} audioSrc={staticFile("only-one/voiceover-amp.wav")}>
      {PARTS.map(({ n, start, total, Scenes }) => (
        <Sequence key={`v${n}`} from={start} durationInFrames={total} name={`part-${n}`}>
          <Scenes />
        </Sequence>
      ))}
      {PARTS.map(({ n, start, total, Overlay }) =>
        Overlay ? (
          <Sequence key={`o${n}`} from={start} durationInFrames={total} name={`overlay-${n}`}>
            <Sequence from={-start} name="global-time">
              <Overlay />
            </Sequence>
          </Sequence>
        ) : null,
      )}
      <Audio src={staticFile("only-one/voiceover.mp3")} />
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
