/**
 * Look sheet · frame 5 · THE FLATTEST THING EVER MADE: a Zeiss-style mirror blank on a steel-blue stage, a wedge cut
 * out like cake so the ~100 alternating molybdenum / silicon layers show on the cut face; the chrome top catches a
 * violet beam and throws it on; caustics ripple on the back wall.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { TactileStage, DepthLayer, rand } from "../../../components/hybrid-kit";
import { Bokeh, Grade, Flare, SVG, Shaft } from "../props/cine";

const CX = 960, CY = 600, RX = 430, RY = 150, H = 190;

export const FrameMirror: React.FC<{ t: number }> = () => {
  // wedge cut from angle a0 to a1 (front-right of the disc)
  const a0 = -0.15, a1 = 0.95;
  const P = (a: number, dy = 0) => ({ x: CX + Math.cos(a) * RX, y: CY + Math.sin(a) * RY + dy });
  const p0 = P(a0), p1 = P(a1);
  const top = `M ${CX} ${CY} L ${p1.x} ${p1.y} A ${RX} ${RY} 0 1 1 ${p0.x} ${p0.y} Z`;
  const layers = 40;
  const LH = 0.62;
  return (
    <TactileStage mode="labViolet" baseColor="#0A1430" palette={{ shadow: "#050A1C", accents: ["#B46BFF", "#5BE0FF", "#FFE36A"] }} vignette={0.5} grain={0.05}>
      <DepthLayer depth="farSky">
        <AbsoluteFill style={{ background: "radial-gradient(ellipse 70% 60% at 50% 35%, #2A4A8A 0%, #142A5A 45%, #0A1430 100%)" }} />
        {/* caustic dapples on the back wall (light bounced off the mirror) */}
        <AbsoluteFill style={{ filter: "blur(18px)", mixBlendMode: "screen" }}>
          {Array.from({ length: 40 }, (_, i) => {
            const x = rand(`ca-x${i}`, 120, 1800), y = rand(`ca-y${i}`, 40, 420), w = rand(`ca-w${i}`, 40, 140), h = w * rand(`ca-h${i}`, 0.3, 0.6);
            return <div key={i} style={{ position: "absolute", left: x - w / 2, top: y - h / 2, width: w, height: h, borderRadius: "50%", transform: `rotate(${rand(`ca-r${i}`, -30, 30)}deg)`, background: "radial-gradient(closest-side, rgba(170,220,255,0.0) 35%, rgba(170,220,255,0.32) 80%, rgba(170,220,255,0) 100%)" }} />;
          })}
        </AbsoluteFill>
        <Bokeh seed="mir-bg" n={18} colors={["#5BE0FF", "#B46BFF"]} rMin={8} rMax={24} area={{ x: 0, y: 40, w: 1920, h: 420 }} opacity={0.3} blur={4} />
      </DepthLayer>
      <DepthLayer depth="background">
        <svg width={1920} height={1080} style={SVG}>
          {/* stage floor */}
          <ellipse cx={CX} cy={CY + H + 40} rx={760} ry={120} fill="#0E1E44" />
          <ellipse cx={CX} cy={CY + H + 30} rx={520} ry={70} fill="#050A1C" opacity={0.7} />
        </svg>
      </DepthLayer>
      <DepthLayer depth="subject">
        {/* incoming and reflected beams */}
        <Shaft id="mir-in" x1={260} y1={-40} x2={CX + 40} y2={CY - 10} w1={50} w2={30} color="#C77BFF" opacity={0.7} />
        <Shaft id="mir-out" x1={CX + 40} y1={CY - 10} x2={1820} y2={-60} w1={30} w2={60} color="#C77BFF" opacity={0.55} />
        <svg width={1920} height={1080} style={SVG}>
          <defs>
            <linearGradient id="mir-side" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#2A3460" />
              <stop offset="0.5" stopColor="#6A78A8" />
              <stop offset="1" stopColor="#1A2246" />
            </linearGradient>
            <linearGradient id="mir-top" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#FFFFFF" />
              <stop offset="0.3" stopColor="#C8D6F0" />
              <stop offset="0.5" stopColor="#7A8AC0" />
              <stop offset="0.7" stopColor="#E6EEFF" />
              <stop offset="1" stopColor="#9AA8D8" />
            </linearGradient>
            <linearGradient id="mir-irid" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#5BE0FF" stopOpacity="0.5" />
              <stop offset="0.4" stopColor="#B98CFF" stopOpacity="0.35" />
              <stop offset="0.7" stopColor="#FF9AD8" stopOpacity="0.3" />
              <stop offset="1" stopColor="#FFE36A" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          {/* outer wall (back arc visible on the far side) */}
          <path d={`M ${CX - RX} ${CY} A ${RX} ${RY} 0 0 0 ${p0.x} ${p0.y} L ${p0.x} ${p0.y + H} A ${RX} ${RY} 0 0 1 ${CX - RX} ${CY + H} Z`} fill="url(#mir-side)" />
          <path d={`M ${CX - RX + 30} ${CY + 30} A ${RX} ${RY} 0 0 0 ${p0.x - 40} ${p0.y + 40}`} stroke="#FFFFFF" strokeOpacity={0.25} strokeWidth={10} fill="none" />
          {/* the two cut faces with the multilayer stripes */}
          {[{ a: a0, p: p0 }, { a: a1, p: p1 }].map(({ p }, k) => (
            <g key={k}>
              <path d={`M ${CX} ${CY} L ${p.x} ${p.y} L ${p.x} ${p.y + H} L ${CX} ${CY + H} Z`} fill={k ? "#2A3260" : "#3A4478"} />
              {Array.from({ length: layers }, (_, i) => {
                const y0 = ((i + 0.5) / layers) * H * LH;
                return <path key={i} d={`M ${CX} ${CY + y0} L ${p.x} ${p.y + y0}`} stroke={i % 2 ? "#E2EAFF" : "#25286A"} strokeWidth={(H * LH) / layers + 0.5} opacity={1} />;
              })}
              <path d={`M ${CX} ${CY} L ${p.x} ${p.y} L ${p.x} ${p.y + H * LH} L ${CX} ${CY + H * LH} Z`} fill="url(#mir-irid)" style={{ mixBlendMode: "screen" }} />
              <path d={`M ${CX} ${CY + H * LH} L ${p.x} ${p.y + H * LH} L ${p.x} ${p.y + H} L ${CX} ${CY + H} Z`} fill={k ? "#4A5078" : "#5A6290"} />
            </g>
          ))}
          {/* chrome top with the wedge missing */}
          <path d={top} fill="url(#mir-top)" />
          <path d={top} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.7} />
          {/* reflection of the beam on the top */}
          <ellipse cx={CX + 40} cy={CY - 10} rx={70} ry={22} fill="#E9C4FF" opacity={0.85} />
        </svg>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Flare x={CX + 40} y={CY - 10} color="#C77BFF" size={1} streak={1200} opacity={0.75} />
        <Bokeh seed="mir-fg" n={6} colors={["#5BE0FF", "#FFFFFF"]} rMin={50} rMax={100} area={{ x: 0, y: 860, w: 1920, h: 260 }} opacity={0.25} blur={12} />
        <Grade shadows="#050A3A" highlights="#E8F2FF" strength={0.4} />
      </DepthLayer>
    </TactileStage>
  );
};
