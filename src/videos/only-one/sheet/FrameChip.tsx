/**
 * Look sheet · frame 1 · COLD OPEN: macro over the chip, a night city of switches seen at a low tilt (copper streets,
 * cyan transistor blocks, haze toward the horizon); a red blood cell hangs above it like a moon, a row of switches
 * lit edge to edge beneath it.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { TactileStage, DepthLayer, rand } from "../../../components/hybrid-kit";
import { Bokeh, Grade, SVG, Defocus } from "../props/cine";

const GW = 2600, GH = 1700;
const BLOCKS = Array.from({ length: 26 * 16 }, (_, i) => ({ c: i % 26, r: Math.floor(i / 26) }));

const City: React.FC = () => (
  <svg width={GW} height={GH} style={{ position: "absolute", left: 0, top: 0 }}>
    <rect width={GW} height={GH} fill="#070B26" />
    {/* copper streets */}
    {Array.from({ length: 27 }, (_, i) => <rect key={`v${i}`} x={i * 100 - 6} y={0} width={12} height={GH} fill="#C98A3A" opacity={0.55} />)}
    {Array.from({ length: 17 }, (_, i) => <rect key={`h${i}`} x={0} y={i * 106 - 6} width={GW} height={12} fill="#E0A048" opacity={0.6} />)}
    {/* blocks of switches */}
    {BLOCKS.map(({ c, r }) => {
      const x = c * 100 + 12, y = r * 106 + 12;
      const kind = Math.floor(rand(`cb${c}-${r}`) * 4);
      const hue = ["#1FC8F0", "#2F7BFF", "#7FF5EA", "#B46BFF"][kind];
      const n = 3 + Math.floor(rand(`cn${c}-${r}`) * 4);
      return (
        <g key={`${c}-${r}`}>
          <rect x={x} y={y} width={76} height={82} rx={6} fill="#0E1640" />
          {Array.from({ length: n }, (_, k) => (
            <rect key={k} x={x + 6 + k * (64 / n)} y={y + 8} width={(64 / n) * 0.55} height={66} rx={3} fill={hue} opacity={0.35 + 0.6 * rand(`co${c}-${r}-${k}`)} />
          ))}
          {rand(`cg${c}-${r}`) > 0.8 ? <rect x={x + 4} y={y + 36} width={68} height={10} rx={5} fill="#FFD36A" opacity={0.9} /> : null}
        </g>
      );
    })}
    {/* the row under the blood cell: switches lit gold edge to edge */}
    {Array.from({ length: 26 }, (_, c) => <rect key={c} x={c * 100 + 14} y={6 * 106 + 30} width={72} height={30} rx={8} fill="#FFE36A" />)}
  </svg>
);

export const FrameChip: React.FC<{ t: number }> = () => (
  <TactileStage mode="voidNight" baseColor="#03051A" palette={{ shadow: "#02030F", accents: ["#FF3A4A", "#FFD36A", "#1FC8F0"] }} vignette={0.55} grain={0.06}>
    <DepthLayer depth="background">
      {/* the die surface, tilted away from camera */}
      <AbsoluteFill style={{ perspective: 1300, perspectiveOrigin: "50% 10%" }}>
        <div style={{ position: "absolute", left: (1920 - GW) / 2, top: 120, width: GW, height: GH, transform: "rotateX(62deg)", transformOrigin: "50% 0%" }}>
          <City />
        </div>
      </AbsoluteFill>
      {/* horizon haze + far defocus */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, #050826 0%, #0A1648 18%, rgba(10,22,72,0.6) 30%, rgba(10,22,72,0) 52%)" }} />
      <Bokeh seed="chip-far" n={30} colors={["#1FC8F0", "#FFD36A", "#B46BFF"]} rMin={6} rMax={22} area={{ x: 0, y: 120, w: 1920, h: 200 }} opacity={0.5} blur={5} />
    </DepthLayer>
    <DepthLayer depth="subject">
      <svg width={1920} height={1080} style={SVG}>
        <defs>
          <radialGradient id="rbc" cx="0.45" cy="0.4" r="0.6">
            <stop offset="0" stopColor="#8A0A22" />
            <stop offset="0.45" stopColor="#B8122E" />
            <stop offset="0.72" stopColor="#F0303E" />
            <stop offset="0.9" stopColor="#FF6A5A" />
            <stop offset="1" stopColor="#C8182E" />
          </radialGradient>
          <filter id="rbc-sh"><feGaussianBlur stdDeviation="22" /></filter>
        </defs>
        {/* soft red shadow / light spill on the grid */}
        <ellipse cx={980} cy={780} rx={380} ry={70} fill="#FF2A3A" opacity={0.28} filter="url(#rbc-sh)" />
        {/* the cell: biconcave disc at a 3/4 tilt */}
        <g transform="translate(980 430) rotate(-10)">
          <ellipse rx={330} ry={190} fill="#7A0618" />
          <ellipse cy={-10} rx={330} ry={186} fill="url(#rbc)" />
          <ellipse cy={-6} rx={170} ry={88} fill="#7A0618" opacity={0.55} />
          <ellipse cx={-30} cy={-24} rx={150} ry={70} fill="#9A0A24" opacity={0.6} />
          <path d="M -280 -90 C -200 -170, 60 -200, 200 -150" stroke="#FFB0A8" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.55} />
          <ellipse cy={-10} rx={330} ry={186} fill="none" stroke="#FF8A7A" strokeWidth={6} opacity={0.6} />
        </g>
        {/* edge-to-edge measuring marks */}
        <g opacity={0.9}>
          <line x1={650} y1={680} x2={1310} y2={680} stroke="#FFE36A" strokeWidth={4} strokeDasharray="2 14" strokeLinecap="round" />
          <circle cx={650} cy={680} r={9} fill="#FFE36A" />
          <circle cx={1310} cy={680} r={9} fill="#FFE36A" />
        </g>
      </svg>
    </DepthLayer>
    <DepthLayer depth="foreground">
      <Defocus px={14}>
        <Bokeh seed="chip-fg" n={8} colors={["#FFD36A", "#1FC8F0"]} rMin={50} rMax={120} area={{ x: 0, y: 820, w: 1920, h: 300 }} opacity={0.4} blur={0} />
      </Defocus>
      <Grade shadows="#020A3A" highlights="#FFE6C8" strength={0.45} />
    </DepthLayer>
  </TactileStage>
);
