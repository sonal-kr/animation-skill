/**
 * Look sheet · frame 4 · A STAR IN A BOX (IMAGINATION): inside the vacuum vessel at droplet scale. The red main pulse
 * has just hit; she is a violet-white plasma ball with her face glowing inside; the next droplets queue above like
 * beads; the huge iridescent collector curves behind; tin sparks fly. The IMAGINATION tag design sits top-left.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { TactileStage, DepthLayer, rand } from "../../../components/hybrid-kit";
import { TinDroplet } from "../props/droplet";
import { Bokeh, Grade, Flare, Shaft, SVG, Defocus, FONT } from "../props/cine";

export const ImaginationTag: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `scale(${s})`, transformOrigin: "0 0", opacity: o, display: "flex", alignItems: "center", gap: 12, padding: "10px 22px 10px 16px", borderRadius: 999, background: "rgba(20,8,48,0.72)", border: "3px dashed #E9C4FF", color: "#F6ECFF", fontFamily: FONT, fontWeight: 900, fontSize: 28, letterSpacing: 5 }}>
    <svg width={30} height={30} viewBox="-15 -15 30 30">
      <path d="M 0 -13 C 1.5 -3 3 -1.5 13 0 C 3 1.5 1.5 3 0 13 C -1.5 3 -3 1.5 -13 0 C -3 -1.5 -1.5 -3 0 -13 Z" fill="#FFE36A" />
    </svg>
    IMAGINATION
  </div>
);

const C = { x: 1010, y: 560 };

export const FrameStar: React.FC<{ t: number }> = ({ t }) => (
  <TactileStage mode="magentaPlasma" baseColor="#06030F" palette={{ shadow: "#05020C", accents: ["#B46BFF", "#FF3A4A", "#E9C4FF"] }} vignette={0.6} grain={0.06}>
    <DepthLayer depth="farSky">
      <AbsoluteFill style={{ background: "radial-gradient(circle at 53% 52%, #3A1478 0%, #160A3A 35%, #06030F 75%)" }} />
      {/* the collector: a giant iridescent dish curving behind, its centre hole at frame left */}
      <Defocus px={3}>
        <svg width={1920} height={1080} style={SVG}>
          <defs>
            <linearGradient id="st-irid" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#5BE0FF" />
              <stop offset="0.3" stopColor="#B98CFF" />
              <stop offset="0.55" stopColor="#FF9AD8" />
              <stop offset="0.8" stopColor="#FFE36A" />
              <stop offset="1" stopColor="#7FF5C8" />
            </linearGradient>
          </defs>
          <path d="M 220 -80 C -120 300, -120 780, 220 1160" fill="none" stroke="url(#st-irid)" strokeWidth={90} opacity={0.55} />
          <path d="M 300 -80 C -20 300, -20 780, 300 1160" fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.35} />
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${170 - i * 3} ${120 + i * 100} l 60 0`} stroke="#0A0620" strokeWidth={4} opacity={0.4} />)}
        </svg>
      </Defocus>
    </DepthLayer>
    <DepthLayer depth="background">
      {/* the red main pulse arriving from the collector's centre hole */}
      <Shaft id="laser" x1={-40} y1={C.y + 10} x2={C.x - 60} y2={C.y} w1={120} w2={260} color="#FF2A3A" opacity={0.55} />
      <svg width={1920} height={1080} style={SVG}>
        <line x1={-40} y1={C.y + 8} x2={C.x - 80} y2={C.y + 1} stroke="#FF6A6A" strokeWidth={16} strokeLinecap="round" opacity={0.9} />
        <line x1={-40} y1={C.y + 8} x2={C.x - 80} y2={C.y + 1} stroke="#FFE0D8" strokeWidth={4} strokeLinecap="round" />
      </svg>
    </DepthLayer>
    <DepthLayer depth="midground">
      <svg width={1920} height={1080} style={SVG}>
        {/* nozzle above and the queue of next droplets, beads on a string */}
        <rect x={C.x - 40} y={-30} width={80} height={110} rx={20} fill="#2A2C48" />
        <rect x={C.x - 14} y={70} width={28} height={30} rx={8} fill="#6A7098" />
        {[150, 250, 345].map((yy, i) => (
          <TinDroplet key={i} id={`q${i}`} x={C.x} y={yy} r={26 - i * 2} face={{ eyeOpen: 0 }} rim="#B46BFF" env={{ sky: "#6A3AD8", ground: "#06030F" }} />
        ))}
        {/* tin sparks */}
        {Array.from({ length: 40 }, (_, i) => {
          const a = rand(`sp-a${i}`) * Math.PI * 2;
          const d = rand(`sp-d${i}`, 220, 620);
          const x = C.x + Math.cos(a) * d, y = C.y + Math.sin(a) * d * 0.8;
          const L = rand(`sp-l${i}`, 10, 34);
          return <line key={i} x1={x} y1={y} x2={x - Math.cos(a) * L} y2={y - Math.sin(a) * L * 0.8} stroke={i % 3 ? "#E9C4FF" : "#FFFFFF"} strokeWidth={rand(`sp-w${i}`, 2, 5)} strokeLinecap="round" opacity={rand(`sp-o${i}`, 0.4, 0.95)} />;
        })}
      </svg>
    </DepthLayer>
    <DepthLayer depth="subject">
      <svg width={1920} height={1080} style={SVG}>
        <TinDroplet id="hero" x={C.x} y={C.y} r={120} plasma={1} face={{ eyeOpen: 1.35, brow: 1, browAngle: 0.25, smile: 0.25, jaw: 0.55, look: { x: -0.1, y: 0.1 } }} t={t} />
      </svg>
    </DepthLayer>
    <DepthLayer depth="foreground">
      <Bokeh seed="star-fg" n={9} colors={["#B46BFF", "#FF9AD8", "#FFFFFF"]} rMin={30} rMax={80} opacity={0.35} blur={12} />
      <Flare x={C.x} y={C.y + 150} color="#C77BFF" size={0.6} streak={1500} opacity={0.5} ghosts={false} line={false} />
      <Flare x={C.x} y={C.y} color="#C77BFF" size={1.4} streak={0} opacity={0.8} line={false} />
      <ImaginationTag x={60} y={52} />
      <Grade shadows="#1A0640" highlights="#FFE0FF" strength={0.45} />
    </DepthLayer>
  </TactileStage>
);
