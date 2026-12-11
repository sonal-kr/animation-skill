/**
 * Look sheet · frame 0 · CAST: the lead (casual / clean-room suit) and her three tin-droplet states,
 * lined up on a glossy violet studio cyc with a back rim light, so shapes, colours and faces can be judged together.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, ContactShadow } from "../../../components/hybrid-kit";
import { LEAD } from "../props/lead";
import { SuitLeadFigure } from "./SuitLeadFigure";
import { TinDroplet } from "../props/droplet";
import { Bokeh, Shaft, Grade, SVG } from "../props/cine";

const FLOOR = 880;

export const FrameCast: React.FC<{ t: number }> = ({ t }) => (
  <TactileStage mode="labViolet" baseColor="#120A36" palette={{ shadow: "#0A0624", accents: ["#B46BFF", "#FFC75A", "#5BE0FF"] }} vignette={0.55} grain={0.05}>
    <DepthLayer depth="farSky">
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 60% at 50% 38%, #4A2AA8 0%, #2A1670 45%, #120A36 100%)" }} />
      <Shaft id="c1" x1={760} y1={-60} x2={700} y2={900} w1={80} w2={520} color="#C9A8FF" opacity={0.22} />
      <Shaft id="c2" x1={1260} y1={-60} x2={1300} y2={900} w1={80} w2={560} color="#FFB0E0" opacity={0.16} />
      <Bokeh seed="cast-bg" n={26} colors={["#B46BFF", "#5BE0FF", "#FF9AD8"]} rMin={10} rMax={34} area={{ x: 0, y: 80, w: 1920, h: 520 }} opacity={0.35} blur={4} />
    </DepthLayer>
    <DepthLayer depth="background">
      {/* glossy cyc floor with a soft horizon curve */}
      <svg width={1920} height={1080} style={SVG}>
        <defs>
          <linearGradient id="cast-floor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3A2390" />
            <stop offset="0.4" stopColor="#24145E" />
            <stop offset="1" stopColor="#0E0830" />
          </linearGradient>
        </defs>
        <path d={`M 0 ${FLOOR - 140} Q 960 ${FLOOR - 190} 1920 ${FLOOR - 140} V 1080 H 0 Z`} fill="url(#cast-floor)" />
        <path d={`M 0 ${FLOOR - 140} Q 960 ${FLOOR - 190} 1920 ${FLOOR - 140}`} stroke="#C9A8FF" strokeOpacity={0.35} strokeWidth={3} fill="none" />
        {/* floor reflections of the droplets' light */}
        <ellipse cx={1690} cy={FLOOR + 40} rx={220} ry={30} fill="#B46BFF" opacity={0.22} />
      </svg>
    </DepthLayer>
    <DepthLayer depth="subject">
      <ContactShadow x={300} y={FLOOR} width={190} color="#05021A" />
      <ExperiencerCharacter id="viewer" x={300} y={FLOOR} height={500} look={LEAD} rim="#FFB0E0" reactions={[{ frame: 0, pose: "waving" }]} lookAt={{ x: 0.1, y: 0 }} />
      <ContactShadow x={640} y={FLOOR} width={190} color="#05021A" />
      <SuitLeadFigure x={640} y={FLOOR} h={500} keys={[{ frame: 0, pose: "curious" }]} lookAt={{ x: 0.5, y: -0.1 }} keyLight="#E9DFFF" />
      <svg width={1920} height={1080} style={SVG}>
        {/* the three droplet states on small glass plinths */}
        {[1000, 1330, 1690].map((x, i) => (
          <g key={i}>
            <ellipse cx={x} cy={FLOOR} rx={110} ry={20} fill="#05021A" opacity={0.6} />
            <rect x={x - 70} y={FLOOR - 150} width={140} height={150} rx={18} fill="#3A2390" opacity={0.55} />
            <rect x={x - 70} y={FLOOR - 150} width={140} height={10} rx={5} fill="#C9A8FF" opacity={0.6} />
          </g>
        ))}
        <TinDroplet id="cast-round" x={1000} y={FLOOR - 270} r={92} face={{ eyeOpen: 1.15, brow: 0.7, browAngle: 0.35, smile: 0.1, look: { x: 0.4, y: -0.2 } }} rim="#B46BFF" env={{ sky: "#6A4AD8", ground: "#120A36" }} t={t} />
        <TinDroplet id="cast-pan" x={1330} y={FLOOR - 205} r={92} squash={1} face={{ eyeOpen: 0.9, brow: 0.2, browAngle: -0.8, smile: -0.8, jaw: 0.4 }} rim="#FF3A4A" env={{ sky: "#6A4AD8", ground: "#120A36" }} t={t} />
        <TinDroplet id="cast-star" x={1690} y={FLOOR - 290} r={92} plasma={1} face={{ eyeOpen: 1.3, brow: 1, browAngle: 0.2, smile: 0.3, jaw: 0.5 }} t={t} />
      </svg>
    </DepthLayer>
    <DepthLayer depth="foreground">
      <Bokeh seed="cast-fg" n={6} colors={["#B46BFF", "#FFB0E0"]} rMin={50} rMax={110} area={{ x: 0, y: 900, w: 1920, h: 220 }} opacity={0.3} blur={14} />
      <Grade shadows="#2A0A6A" highlights="#FFE0F4" strength={0.4} />
    </DepthLayer>
  </TactileStage>
);
