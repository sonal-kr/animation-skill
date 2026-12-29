import { MercyFull, MercyPart } from "./videos/mercy/Part";
import { MothFull } from "./videos/moth/Full";
import { TOTAL as MOTH_TOTAL } from "./videos/moth/cues";
import { CrashFull } from "./videos/crash/Full";
import { TOTAL as CRASH_TOTAL } from "./videos/crash/cues";
import { NorhavenFull, NorhavenPart } from "./videos/norhaven/Part";
import { PARTS as NH_PARTS, TOTAL as NH_TOTAL } from "./videos/norhaven/cues";
import { PARTS as MERCY_PARTS, total as mercyTotal } from "./videos/mercy/cues";
import React from "react";
import { Composition } from "remotion";
import { KitShowcase } from "./showcase/KitShowcase";
import { CharacterSheet } from "./videos/warm-stars/sheet/CharacterSheet";
import { WarmStarsThumbnail } from "./videos/warm-stars/thumbnail/Thumbnail";
import { WarmStarsThumbnailV2 } from "./videos/warm-stars/thumbnail/ThumbnailV2";
import { OnlyOneLookSheet, LOOK_SHEET_FRAMES } from "./videos/only-one/sheet/LookSheet";
import { OnlyOnePart1, OnlyOnePart2, OnlyOnePart3, OnlyOnePart4, OnlyOnePart5, OnlyOnePart6, OnlyOnePart7, OnlyOnePart8, OnlyOnePart9, OnlyOnePart10, OnlyOnePart11, OnlyOnePart12, OnlyOnePart13, OnlyOnePart14, OnlyOnePart15, OnlyOnePart16, OnlyOneFull, ONLY_ONE_TOTAL } from "./videos/only-one/Video";
import { P1 as OO_P1, P2 as OO_P2, P3 as OO_P3, P4 as OO_P4, P5 as OO_P5, P6 as OO_P6, P7 as OO_P7, P8 as OO_P8, P9 as OO_P9, P10 as OO_P10, P11 as OO_P11, P12 as OO_P12, P13 as OO_P13, P14 as OO_P14, P15 as OO_P15, P16 as OO_P16 } from "./videos/only-one/cues";
import { loadTimeline, type Timeline } from "./components/hybrid-kit";
import { AskAiPart1, AskAiPart2, AskAiPart3, AskAiPart4, AskAiPart5, AskAiPart6, AskAiPart7, AskAiFull, ASK_AI_TOTAL } from "./videos/ask-ai/Video";
import { P1 as AA_P1, P2 as AA_P2, P3 as AA_P3, P4 as AA_P4, P5 as AA_P5, P6 as AA_P6, P7 as AA_P7 } from "./videos/ask-ai/cues";
import { RoguePart } from "./videos/rogue-ai/Part";
import { RogueAIFull } from "./videos/rogue-ai/Full";
import { FILM_END as RA_END, PARTS as RA_PARTS } from "./videos/rogue-ai/cues";
import { ZombieIslandPart1 } from "./videos/zombie-island/Part1";
import { ZombieIslandPart2 } from "./videos/zombie-island/Part2";
import { ZombieIslandPart3 } from "./videos/zombie-island/Part3";
import { ZombieIslandPart4 } from "./videos/zombie-island/Part4";
import { ZombieIslandPart5 } from "./videos/zombie-island/Part5";
import { ZombieIslandPart6 } from "./videos/zombie-island/Part6";
import { ZombieIslandPart7 } from "./videos/zombie-island/Part7";
import { ZombieIslandPart8 } from "./videos/zombie-island/Part8";
import { ZombieIslandPart9 } from "./videos/zombie-island/Part9";
import { ZombieIslandPart10 } from "./videos/zombie-island/Part10";
import { ZombieIslandPart11 } from "./videos/zombie-island/Part11";
import { ZombieIslandPart12 } from "./videos/zombie-island/Part12";
import { ZombieIslandPart13 } from "./videos/zombie-island/Part13";
import { ZombieIslandPart14 } from "./videos/zombie-island/Part14";
import { ZombieIslandPart15 } from "./videos/zombie-island/Part15";
import { ZombieIslandPart16 } from "./videos/zombie-island/Part16";
import { ZombieIslandPart17 } from "./videos/zombie-island/Part17";
import { ZombieIslandPart18 } from "./videos/zombie-island/Part18";
import { ZombieIslandPart19 } from "./videos/zombie-island/Part19";
import { ZombieIslandPart20 } from "./videos/zombie-island/Part20";
import { ZombieIslandPart21 } from "./videos/zombie-island/Part21";
import { P1 as ZI_P1, P2 as ZI_P2, P3 as ZI_P3, P4 as ZI_P4, P5 as ZI_P5, P6 as ZI_P6, P7 as ZI_P7, P8 as ZI_P8, P9 as ZI_P9, P10 as ZI_P10, P11 as ZI_P11, P12 as ZI_P12, P13 as ZI_P13, P14 as ZI_P14, P15 as ZI_P15, P16 as ZI_P16, P17 as ZI_P17, P18 as ZI_P18, P19 as ZI_P19, P20 as ZI_P20, P21 as ZI_P21 } from "./videos/zombie-island/cues";
import { MarsAirLookDev } from "./videos/mars-air/LookDev";
import { MarsAirPart1 } from "./videos/mars-air/Part1";
import { MarsAirPart2 } from "./videos/mars-air/Part2";
import { MarsAirPart3 } from "./videos/mars-air/Part3";
import { P1 as MA_P1, P2 as MA_P2, P3 as MA_P3, P4 as MA_P4, P5 as MA_P5, P6 as MA_P6, P7 as MA_P7, P8 as MA_P8, P9 as MA_P9, P10 as MA_P10, P11 as MA_P11, P12 as MA_P12, P13 as MA_P13, P14 as MA_P14, P15 as MA_P15, P16 as MA_P16, P17 as MA_P17, P18 as MA_P18, P19 as MA_P19, P20 as MA_P20, P21 as MA_P21, P22 as MA_P22 } from "./videos/mars-air/cues";
import { MarsAirPart22 } from "./videos/mars-air/Part22";
import { ZOMBIE_ISLAND_TOTAL, ZombieIslandFull } from "./videos/zombie-island/Full";
import { MARS_AIR_TOTAL, MarsAirFull } from "./videos/mars-air/Full";
import { MarsAirPart21 } from "./videos/mars-air/Part21";
import { MarsAirPart20 } from "./videos/mars-air/Part20";
import { MarsAirPart19 } from "./videos/mars-air/Part19";
import { MarsAirPart18 } from "./videos/mars-air/Part18";
import { MarsAirPart17 } from "./videos/mars-air/Part17";
import { MarsAirPart16 } from "./videos/mars-air/Part16";
import { MarsAirPart15 } from "./videos/mars-air/Part15";
import { MarsAirPart14 } from "./videos/mars-air/Part14";
import { MarsAirPart13 } from "./videos/mars-air/Part13";
import { MarsAirPart12 } from "./videos/mars-air/Part12";
import { MarsAirPart11 } from "./videos/mars-air/Part11";
import { MarsAirPart10 } from "./videos/mars-air/Part10";
import { MarsAirPart9 } from "./videos/mars-air/Part9";
import { MarsAirPart8 } from "./videos/mars-air/Part8";
import { MarsAirPart7 } from "./videos/mars-air/Part7";
import { MarsAirPart6 } from "./videos/mars-air/Part6";
import { MarsAirPart5 } from "./videos/mars-air/Part5";
import { MarsAirPart4 } from "./videos/mars-air/Part4";
import { WarmStarsPart1, WarmStarsPart2, WarmStarsPart3, WarmStarsPart4, WarmStarsPart5, WarmStarsPart6, WarmStarsPart7, WarmStarsPart8, WarmStarsPart9, WarmStarsPart10, WarmStarsPart11, WarmStarsPart12, WarmStarsPart13, WarmStarsPart14, WarmStarsPart15, WarmStarsPart16, WarmStarsPart17, WarmStarsFull, WARM_STARS_TOTAL } from "./videos/warm-stars/Video";
import { P1, P2, P3, P4, P5, P6, P7, P8, P9, P10, P11, P12, P13, P14, P15, P16, P17 } from "./videos/warm-stars/cues";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="KitShowcase"
      component={KitShowcase}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={942}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("demo/timestamps.json", { scriptPath: "demo/script.txt", fps: 60 });
        return { props: { timeline } };
      }}
    />
    
    <Composition id="ZombieIsland-P1" component={ZombieIslandPart1} fps={60} width={1920} height={1080} durationInFrames={ZI_P1.total} />
    <Composition id="ZombieIsland-P2" component={ZombieIslandPart2} fps={60} width={1920} height={1080} durationInFrames={ZI_P2.total} />
    <Composition id="ZombieIsland-P3" component={ZombieIslandPart3} fps={60} width={1920} height={1080} durationInFrames={ZI_P3.total} />
    <Composition id="ZombieIsland-P4" component={ZombieIslandPart4} fps={60} width={1920} height={1080} durationInFrames={ZI_P4.total} />
    <Composition id="ZombieIsland-P5" component={ZombieIslandPart5} fps={60} width={1920} height={1080} durationInFrames={ZI_P5.total} />
    <Composition id="ZombieIsland-P6" component={ZombieIslandPart6} fps={60} width={1920} height={1080} durationInFrames={ZI_P6.total} />
    <Composition id="ZombieIsland-P7" component={ZombieIslandPart7} fps={60} width={1920} height={1080} durationInFrames={ZI_P7.total} />
    <Composition id="ZombieIsland-P8" component={ZombieIslandPart8} fps={60} width={1920} height={1080} durationInFrames={ZI_P8.total} />
    <Composition id="ZombieIsland-P9" component={ZombieIslandPart9} fps={60} width={1920} height={1080} durationInFrames={ZI_P9.total} />
    <Composition id="ZombieIsland-P10" component={ZombieIslandPart10} fps={60} width={1920} height={1080} durationInFrames={ZI_P10.total} />
    <Composition id="ZombieIsland-P11" component={ZombieIslandPart11} fps={60} width={1920} height={1080} durationInFrames={ZI_P11.total} />
    <Composition id="ZombieIsland-P12" component={ZombieIslandPart12} fps={60} width={1920} height={1080} durationInFrames={ZI_P12.total} />
    <Composition id="ZombieIsland-P13" component={ZombieIslandPart13} fps={60} width={1920} height={1080} durationInFrames={ZI_P13.total} />
    <Composition id="ZombieIsland-P14" component={ZombieIslandPart14} fps={60} width={1920} height={1080} durationInFrames={ZI_P14.total} />
    <Composition id="ZombieIsland-P15" component={ZombieIslandPart15} fps={60} width={1920} height={1080} durationInFrames={ZI_P15.total} />
    <Composition id="ZombieIsland-P16" component={ZombieIslandPart16} fps={60} width={1920} height={1080} durationInFrames={ZI_P16.total} />
    <Composition id="ZombieIsland-P17" component={ZombieIslandPart17} fps={60} width={1920} height={1080} durationInFrames={ZI_P17.total} />
    <Composition id="ZombieIsland-P18" component={ZombieIslandPart18} fps={60} width={1920} height={1080} durationInFrames={ZI_P18.total} />
    <Composition id="ZombieIsland-P19" component={ZombieIslandPart19} fps={60} width={1920} height={1080} durationInFrames={ZI_P19.total} />
    <Composition id="ZombieIsland-P20" component={ZombieIslandPart20} fps={60} width={1920} height={1080} durationInFrames={ZI_P20.total} />
    <Composition id="ZombieIsland-P21" component={ZombieIslandPart21} fps={60} width={1920} height={1080} durationInFrames={ZI_P21.total} />
    <Composition id="ZombieIsland-Full" component={ZombieIslandFull} fps={60} width={1920} height={1080} durationInFrames={ZOMBIE_ISLAND_TOTAL} />
    {RA_PARTS.map((p, i) => <Composition key={i} id={`RogueAI-P${i + 1}`} component={RoguePart} defaultProps={{ n: i + 1 }} fps={60} width={1920} height={1080} durationInFrames={p.end - p.start} />)}
    <Composition id="RogueAI-Full" component={RogueAIFull} fps={60} width={1920} height={1080} durationInFrames={RA_END} />
    <Composition
      id="MarsAir-P1"
      component={MarsAirPart1}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={MA_P1.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("mars-air/timestamps.json", { scriptPath: "mars-air/script.txt", fps: 60 });
        return { durationInFrames: MA_P1.total, props: { timeline } };
      }}
    />
    <Composition
      id="MarsAir-P2"
      component={MarsAirPart2}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={MA_P2.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("mars-air/timestamps.json", { scriptPath: "mars-air/script.txt", fps: 60 });
        return { durationInFrames: MA_P2.total, props: { timeline } };
      }}
    />
    <Composition
      id="MarsAir-P3"
      component={MarsAirPart3}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={MA_P3.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("mars-air/timestamps.json", { scriptPath: "mars-air/script.txt", fps: 60 });
        return { durationInFrames: MA_P3.total, props: { timeline } };
      }}
    />
    <Composition
      id="MarsAir-P4"
      component={MarsAirPart4}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={MA_P4.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("mars-air/timestamps.json", { scriptPath: "mars-air/script.txt", fps: 60 });
        return { durationInFrames: MA_P4.total, props: { timeline } };
      }}
    />
    <Composition
      id="MarsAir-P5"
      component={MarsAirPart5}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={MA_P5.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("mars-air/timestamps.json", { scriptPath: "mars-air/script.txt", fps: 60 });
        return { durationInFrames: MA_P5.total, props: { timeline } };
      }}
    />
    <Composition
      id="MarsAir-P6"
      component={MarsAirPart6}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={MA_P6.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("mars-air/timestamps.json", { scriptPath: "mars-air/script.txt", fps: 60 });
        return { durationInFrames: MA_P6.total, props: { timeline } };
      }}
    />
    <Composition
      id="MarsAir-P7"
      component={MarsAirPart7}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={MA_P7.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("mars-air/timestamps.json", { scriptPath: "mars-air/script.txt", fps: 60 });
        return { durationInFrames: MA_P7.total, props: { timeline } };
      }}
    />
    <Composition
      id="MarsAir-P8"
      component={MarsAirPart8}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={MA_P8.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("mars-air/timestamps.json", { scriptPath: "mars-air/script.txt", fps: 60 });
        return { durationInFrames: MA_P8.total, props: { timeline } };
      }}
    />
    <Composition
      id="MarsAir-P9"
      component={MarsAirPart9}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={MA_P9.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("mars-air/timestamps.json", { scriptPath: "mars-air/script.txt", fps: 60 });
        return { durationInFrames: MA_P9.total, props: { timeline } };
      }}
    />
    <Composition
      id="MarsAir-P10"
      component={MarsAirPart10}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={MA_P10.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("mars-air/timestamps.json", { scriptPath: "mars-air/script.txt", fps: 60 });
        return { durationInFrames: MA_P10.total, props: { timeline } };
      }}
    />
    <Composition
      id="MarsAir-P11"
      component={MarsAirPart11}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={MA_P11.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("mars-air/timestamps.json", { scriptPath: "mars-air/script.txt", fps: 60 });
        return { durationInFrames: MA_P11.total, props: { timeline } };
      }}
    />
    <Composition
      id="MarsAir-P12"
      component={MarsAirPart12}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={MA_P12.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("mars-air/timestamps.json", { scriptPath: "mars-air/script.txt", fps: 60 });
        return { durationInFrames: MA_P12.total, props: { timeline } };
      }}
    />
    <Composition
      id="MarsAir-P13"
      component={MarsAirPart13}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={MA_P13.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("mars-air/timestamps.json", { scriptPath: "mars-air/script.txt", fps: 60 });
        return { durationInFrames: MA_P13.total, props: { timeline } };
      }}
    />
    <Composition
      id="MarsAir-P14"
      component={MarsAirPart14}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={MA_P14.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("mars-air/timestamps.json", { scriptPath: "mars-air/script.txt", fps: 60 });
        return { durationInFrames: MA_P14.total, props: { timeline } };
      }}
    />
    <Composition
      id="MarsAir-P15"
      component={MarsAirPart15}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={MA_P15.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("mars-air/timestamps.json", { scriptPath: "mars-air/script.txt", fps: 60 });
        return { durationInFrames: MA_P15.total, props: { timeline } };
      }}
    />
    <Composition
      id="MarsAir-P16"
      component={MarsAirPart16}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={MA_P16.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("mars-air/timestamps.json", { scriptPath: "mars-air/script.txt", fps: 60 });
        return { durationInFrames: MA_P16.total, props: { timeline } };
      }}
    />
    <Composition
      id="MarsAir-P17"
      component={MarsAirPart17}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={MA_P17.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("mars-air/timestamps.json", { scriptPath: "mars-air/script.txt", fps: 60 });
        return { durationInFrames: MA_P17.total, props: { timeline } };
      }}
    />
    <Composition
      id="MarsAir-P18"
      component={MarsAirPart18}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={MA_P18.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("mars-air/timestamps.json", { scriptPath: "mars-air/script.txt", fps: 60 });
        return { durationInFrames: MA_P18.total, props: { timeline } };
      }}
    />
    <Composition
      id="MarsAir-P19"
      component={MarsAirPart19}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={MA_P19.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("mars-air/timestamps.json", { scriptPath: "mars-air/script.txt", fps: 60 });
        return { durationInFrames: MA_P19.total, props: { timeline } };
      }}
    />
    <Composition
      id="MarsAir-P20"
      component={MarsAirPart20}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={MA_P20.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("mars-air/timestamps.json", { scriptPath: "mars-air/script.txt", fps: 60 });
        return { durationInFrames: MA_P20.total, props: { timeline } };
      }}
    />
    <Composition
      id="MarsAir-P21"
      component={MarsAirPart21}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={MA_P21.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("mars-air/timestamps.json", { scriptPath: "mars-air/script.txt", fps: 60 });
        return { durationInFrames: MA_P21.total, props: { timeline } };
      }}
    />
    <Composition
      id="MarsAir-P22"
      component={MarsAirPart22}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={MA_P22.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("mars-air/timestamps.json", { scriptPath: "mars-air/script.txt", fps: 60 });
        return { durationInFrames: MA_P22.total, props: { timeline } };
      }}
    />
    <Composition id="MarsAir-Full" component={MarsAirFull} fps={60} width={1920} height={1080} durationInFrames={MARS_AIR_TOTAL} />
    <Composition id="MarsAir-LookDev" component={MarsAirLookDev} fps={60} width={1920} height={1080} durationInFrames={6} />
    <Composition
      id="AskAi-P1"
      component={AskAiPart1}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={AA_P1.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("ask-ai/timestamps.json", { fps: 60 });
        return { durationInFrames: AA_P1.total, props: { timeline } };
      }}
    />
    <Composition
      id="AskAi-P2"
      component={AskAiPart2}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={AA_P2.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("ask-ai/timestamps.json", { fps: 60 });
        return { durationInFrames: AA_P2.total, props: { timeline } };
      }}
    />
    <Composition
      id="AskAi-P3"
      component={AskAiPart3}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={AA_P3.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("ask-ai/timestamps.json", { fps: 60 });
        return { durationInFrames: AA_P3.total, props: { timeline } };
      }}
    />
    <Composition
      id="AskAi-P4"
      component={AskAiPart4}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={AA_P4.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("ask-ai/timestamps.json", { fps: 60 });
        return { durationInFrames: AA_P4.total, props: { timeline } };
      }}
    />
    <Composition
      id="AskAi-P5"
      component={AskAiPart5}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={AA_P5.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("ask-ai/timestamps.json", { fps: 60 });
        return { durationInFrames: AA_P5.total, props: { timeline } };
      }}
    />
    <Composition
      id="AskAi-P6"
      component={AskAiPart6}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={AA_P6.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("ask-ai/timestamps.json", { fps: 60 });
        return { durationInFrames: AA_P6.total, props: { timeline } };
      }}
    />
    <Composition
      id="AskAi-P7"
      component={AskAiPart7}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={AA_P7.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("ask-ai/timestamps.json", { fps: 60 });
        return { durationInFrames: AA_P7.total, props: { timeline } };
      }}
    />
    <Composition
      id="AskAi-Full"
      component={AskAiFull}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={ASK_AI_TOTAL}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("ask-ai/timestamps.json", { fps: 60 });
        return { durationInFrames: ASK_AI_TOTAL, props: { timeline } };
      }}
    />
    <Composition id="WarmStars-Thumbnail" component={WarmStarsThumbnail} fps={60} width={1920} height={1080} durationInFrames={3} />
    <Composition id="WarmStars-Thumbnail-V2" component={WarmStarsThumbnailV2} fps={60} width={1920} height={1080} durationInFrames={1} />
    <Composition
      id="OnlyOne-P1"
      component={OnlyOnePart1}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={OO_P1.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("only-one/timestamps.json", { fps: 60 });
        return { durationInFrames: OO_P1.total, props: { timeline } };
      }}
    />
    <Composition
      id="OnlyOne-P2"
      component={OnlyOnePart2}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={OO_P2.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("only-one/timestamps.json", { fps: 60 });
        return { durationInFrames: OO_P2.total, props: { timeline } };
      }}
    />
    <Composition
      id="OnlyOne-P3"
      component={OnlyOnePart3}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={OO_P3.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("only-one/timestamps.json", { fps: 60 });
        return { durationInFrames: OO_P3.total, props: { timeline } };
      }}
    />
    <Composition
      id="OnlyOne-P4"
      component={OnlyOnePart4}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={OO_P4.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("only-one/timestamps.json", { fps: 60 });
        return { durationInFrames: OO_P4.total, props: { timeline } };
      }}
    />
    <Composition
      id="OnlyOne-P5"
      component={OnlyOnePart5}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={OO_P5.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("only-one/timestamps.json", { fps: 60 });
        return { durationInFrames: OO_P5.total, props: { timeline } };
      }}
    />
    <Composition
      id="OnlyOne-P6"
      component={OnlyOnePart6}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={OO_P6.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("only-one/timestamps.json", { fps: 60 });
        return { durationInFrames: OO_P6.total, props: { timeline } };
      }}
    />
    <Composition
      id="OnlyOne-P7"
      component={OnlyOnePart7}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={OO_P7.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("only-one/timestamps.json", { fps: 60 });
        return { durationInFrames: OO_P7.total, props: { timeline } };
      }}
    />
    <Composition
      id="OnlyOne-P8"
      component={OnlyOnePart8}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={OO_P8.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("only-one/timestamps.json", { fps: 60 });
        return { durationInFrames: OO_P8.total, props: { timeline } };
      }}
    />
    <Composition
      id="OnlyOne-P9"
      component={OnlyOnePart9}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={OO_P9.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("only-one/timestamps.json", { fps: 60 });
        return { durationInFrames: OO_P9.total, props: { timeline } };
      }}
    />
    <Composition
      id="OnlyOne-P10"
      component={OnlyOnePart10}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={OO_P10.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("only-one/timestamps.json", { fps: 60 });
        return { durationInFrames: OO_P10.total, props: { timeline } };
      }}
    />
    <Composition
      id="OnlyOne-P11"
      component={OnlyOnePart11}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={OO_P11.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("only-one/timestamps.json", { fps: 60 });
        return { durationInFrames: OO_P11.total, props: { timeline } };
      }}
    />
    <Composition
      id="OnlyOne-P12"
      component={OnlyOnePart12}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={OO_P12.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("only-one/timestamps.json", { fps: 60 });
        return { durationInFrames: OO_P12.total, props: { timeline } };
      }}
    />
    <Composition
      id="OnlyOne-P13"
      component={OnlyOnePart13}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={OO_P13.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("only-one/timestamps.json", { fps: 60 });
        return { durationInFrames: OO_P13.total, props: { timeline } };
      }}
    />
    <Composition
      id="OnlyOne-P14"
      component={OnlyOnePart14}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={OO_P14.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("only-one/timestamps.json", { fps: 60 });
        return { durationInFrames: OO_P14.total, props: { timeline } };
      }}
    />
    <Composition
      id="OnlyOne-P15"
      component={OnlyOnePart15}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={OO_P15.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("only-one/timestamps.json", { fps: 60 });
        return { durationInFrames: OO_P15.total, props: { timeline } };
      }}
    />
    <Composition
      id="OnlyOne-P16"
      component={OnlyOnePart16}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={OO_P16.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("only-one/timestamps.json", { fps: 60 });
        return { durationInFrames: OO_P16.total, props: { timeline } };
      }}
    />
    {/* The whole video (Parts 1-16). Final: render at 4K 60 fps via coldframe.yml quality=4k */}
    <Composition
      id="OnlyOne-Full"
      component={OnlyOneFull}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={ONLY_ONE_TOTAL}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("only-one/timestamps.json", { fps: 60 });
        return { durationInFrames: ONLY_ONE_TOTAL, props: { timeline } };
      }}
    />
    <Composition id="OnlyOne-LookSheet" component={OnlyOneLookSheet} fps={60} width={1920} height={1080} durationInFrames={LOOK_SHEET_FRAMES} />
    <Composition id="WarmStarsCharacterSheet" component={CharacterSheet} fps={60} width={1920} height={1080} durationInFrames={120} />
    <Composition
      id="WarmStars-P1"
      component={WarmStarsPart1}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={P1.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("warm-stars/timestamps.json", { scriptPath: "warm-stars/script.txt", fps: 60 });
        return { durationInFrames: P1.total, props: { timeline } };
      }}
    />
    <Composition
      id="WarmStars-P2"
      component={WarmStarsPart2}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={P2.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("warm-stars/timestamps.json", { scriptPath: "warm-stars/script.txt", fps: 60 });
        return { durationInFrames: P2.total, props: { timeline } };
      }}
    />
    <Composition
      id="WarmStars-P3"
      component={WarmStarsPart3}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={P3.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("warm-stars/timestamps.json", { scriptPath: "warm-stars/script.txt", fps: 60 });
        return { durationInFrames: P3.total, props: { timeline } };
      }}
    />
    <Composition
      id="WarmStars-P4"
      component={WarmStarsPart4}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={P4.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("warm-stars/timestamps.json", { scriptPath: "warm-stars/script.txt", fps: 60 });
        return { durationInFrames: P4.total, props: { timeline } };
      }}
    />
    <Composition
      id="WarmStars-P5"
      component={WarmStarsPart5}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={P5.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("warm-stars/timestamps.json", { scriptPath: "warm-stars/script.txt", fps: 60 });
        return { durationInFrames: P5.total, props: { timeline } };
      }}
    />
    <Composition
      id="WarmStars-P6"
      component={WarmStarsPart6}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={P6.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("warm-stars/timestamps.json", { scriptPath: "warm-stars/script.txt", fps: 60 });
        return { durationInFrames: P6.total, props: { timeline } };
      }}
    />
    <Composition
      id="WarmStars-P7"
      component={WarmStarsPart7}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={P7.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("warm-stars/timestamps.json", { scriptPath: "warm-stars/script.txt", fps: 60 });
        return { durationInFrames: P7.total, props: { timeline } };
      }}
    />
    <Composition
      id="WarmStars-P8"
      component={WarmStarsPart8}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={P8.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("warm-stars/timestamps.json", { scriptPath: "warm-stars/script.txt", fps: 60 });
        return { durationInFrames: P8.total, props: { timeline } };
      }}
    />
<Composition
      id="WarmStars-P9"
      component={WarmStarsPart9}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={P9.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("warm-stars/timestamps.json", { scriptPath: "warm-stars/script.txt", fps: 60 });
        return { durationInFrames: P9.total, props: { timeline } };
      }}
    />
    <Composition
      id="WarmStars-P10"
      component={WarmStarsPart10}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={P10.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("warm-stars/timestamps.json", { scriptPath: "warm-stars/script.txt", fps: 60 });
        return { durationInFrames: P10.total, props: { timeline } };
      }}
    />
    <Composition
      id="WarmStars-P11"
      component={WarmStarsPart11}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={P11.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("warm-stars/timestamps.json", { scriptPath: "warm-stars/script.txt", fps: 60 });
        return { durationInFrames: P11.total, props: { timeline } };
      }}
    />
    <Composition
      id="WarmStars-P12"
      component={WarmStarsPart12}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={P12.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("warm-stars/timestamps.json", { scriptPath: "warm-stars/script.txt", fps: 60 });
        return { durationInFrames: P12.total, props: { timeline } };
      }}
    />
    <Composition
      id="WarmStars-P13"
      component={WarmStarsPart13}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={P13.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("warm-stars/timestamps.json", { scriptPath: "warm-stars/script.txt", fps: 60 });
        return { durationInFrames: P13.total, props: { timeline } };
      }}
    />
    <Composition
      id="WarmStars-P14"
      component={WarmStarsPart14}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={P14.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("warm-stars/timestamps.json", { scriptPath: "warm-stars/script.txt", fps: 60 });
        return { durationInFrames: P14.total, props: { timeline } };
      }}
    />
    <Composition
      id="WarmStars-P15"
      component={WarmStarsPart15}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={P15.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("warm-stars/timestamps.json", { scriptPath: "warm-stars/script.txt", fps: 60 });
        return { durationInFrames: P15.total, props: { timeline } };
      }}
    />
    <Composition
      id="WarmStars-P16"
      component={WarmStarsPart16}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={P16.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("warm-stars/timestamps.json", { scriptPath: "warm-stars/script.txt", fps: 60 });
        return { durationInFrames: P16.total, props: { timeline } };
      }}
    />
    <Composition
      id="WarmStars-P17"
      component={WarmStarsPart17}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={P17.total}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("warm-stars/timestamps.json", { scriptPath: "warm-stars/script.txt", fps: 60 });
        return { durationInFrames: P17.total, props: { timeline } };
      }}
    />
    {/* The whole video (Parts 1–17). Final: render at 4K 60 fps via coldframe.yml quality=4k */}
    <Composition
      id="WarmStars-Full"
      component={WarmStarsFull}
      fps={60}
      width={1920}
      height={1080}
      durationInFrames={WARM_STARS_TOTAL}
      defaultProps={{ timeline: null as Timeline | null }}
      calculateMetadata={async () => {
        const timeline = await loadTimeline("warm-stars/timestamps.json", { scriptPath: "warm-stars/script.txt", fps: 60 });
        return { durationInFrames: WARM_STARS_TOTAL, props: { timeline } };
      }}
    />
    {/* Video 8: "I Gave an AI 500 Years to Cure Every Disease on Earth" */}
    <Composition id="Moth-Full" component={MothFull} fps={60} width={1920} height={1080} durationInFrames={MOTH_TOTAL} />
    <Composition id="Crash-Full" component={CrashFull} fps={60} width={1920} height={1080} durationInFrames={CRASH_TOTAL} />
    <Composition id="Norhaven-Full" component={NorhavenFull} fps={60} width={1920} height={1080} durationInFrames={NH_TOTAL} />
    {NH_PARTS.map((p, i) => (
      <Composition key={i} id={`Norhaven-P${i + 1}`} component={NorhavenPart} fps={60} width={1920} height={1080} durationInFrames={p.end - p.start} defaultProps={{ n: i + 1 }} />
    ))}
    <Composition id="Mercy-Full" component={MercyFull} fps={60} width={1920} height={1080} durationInFrames={MERCY_PARTS[MERCY_PARTS.length - 1].end} />
    {MERCY_PARTS.map((_, i) => (
      <Composition key={i} id={`Mercy-P${i + 1}`} component={MercyPart} fps={60} width={1920} height={1080} durationInFrames={mercyTotal(i + 1)} defaultProps={{ n: i + 1 }} />
    ))}
  </>
);
