/**
 * Look sheet · frame 3 · THE LIGHT PATH: the machine cut open like an architectural section; tin stream, the star,
 * the collector, ~11 mirrors, the reflective mask and the wafer. The beam visibly thins at every bounce.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { TactileStage, DepthLayer } from "../../../components/hybrid-kit";
import { LightPath, CutShell } from "../props/cutaway";
import { Bokeh, Grade, Flare } from "../props/cine";

export const FramePath: React.FC<{ t: number }> = ({ t }) => (
  <TactileStage mode="labViolet" baseColor="#0A0820" palette={{ shadow: "#06041A", accents: ["#B46BFF", "#FF5A5A", "#5BE0FF"] }} vignette={0.5} grain={0.05} camera={{ push: -0.06 }}>
    <DepthLayer depth="farSky">
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 80% 70% at 40% 55%, #2A1A6A 0%, #120C36 55%, #06041A 100%)" }} />
      <Bokeh seed="path-bg" n={22} colors={["#B46BFF", "#5BE0FF"]} rMin={8} rMax={26} opacity={0.25} blur={5} />
    </DepthLayer>
    <DepthLayer depth="subject" parallax={1}>
      <CutShell />
      <LightPath reveal={1} t={t} focus={4} />
    </DepthLayer>
    <DepthLayer depth="foreground">
      <Flare x={440} y={640} color="#B46BFF" size={1.1} streak={520} opacity={0.75} line={false} />
      <Grade shadows="#1A0650" highlights="#F0D8FF" strength={0.4} />
    </DepthLayer>
  </TactileStage>
);
