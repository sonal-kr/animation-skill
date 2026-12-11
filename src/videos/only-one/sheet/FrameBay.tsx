/**
 * Look sheet · frame 2 · THE MACHINE IN ITS BAY: amber-lit lithography clean room (yellow light so the resist is
 * not exposed), ceiling filter grid, perforated raised floor with a glossy reflection, the EUV machine as a wall
 * of white modules with violet glow in its ports, and her in a clean-room suit at its foot for scale.
 */
import React from "react";
import { TactileStage, DepthLayer, ContactShadow, mix } from "../../../components/hybrid-kit";
import { EuvMachine, FloorReflection } from "../props/machine";
import { Shaft, Motes, Bokeh, Grade, Flare, SVG, Defocus } from "../props/cine";
import { SuitLeadFigure } from "./SuitLeadFigure";

const VP = { x: 980, y: 470 };
const FLOOR_Y = 900;
const AMBER = "#FFC24A";
const KEY = "#FFE6A8";

export const FrameBay: React.FC<{ t: number }> = ({ t }) => {
  // ceiling filter-unit rows (one-point perspective toward VP)
  const ceilRows = Array.from({ length: 7 }, (_, i) => i);
  const tiles = Array.from({ length: 23 }, (_, i) => i - 11);
  return (
    <TactileStage mode="dayBloom" baseColor="#2A1408" palette={{ shadow: "#2A0E2A", accents: [AMBER, "#B46BFF", "#5BE0FF"] }} vignette={0.5} grain={0.05}>
      <DepthLayer depth="farSky">
        <svg width={1920} height={1080} style={SVG}>
          <defs>
            <linearGradient id="bay-wall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#B8762A" />
              <stop offset="1" stopColor="#E8A848" />
            </linearGradient>
            <linearGradient id="bay-ceil" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#4A2812" />
              <stop offset="1" stopColor="#9A5A22" />
            </linearGradient>
            <linearGradient id="bay-floor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#C88A3C" />
              <stop offset="0.5" stopColor="#7A4420" />
              <stop offset="1" stopColor="#2E1408" />
            </linearGradient>
          </defs>
          {/* ceiling */}
          <rect x={0} y={0} width={1920} height={250} fill="url(#bay-ceil)" />
          {ceilRows.map((r) => {
            const y0 = 10 + r * 34;
            const k = (y0 - VP.y) / (0 - VP.y);
            return tiles.map((c) => {
              const xa = VP.x + (c * 170 - 0) * k, xb = VP.x + (c * 170 + 120) * k;
              const k2 = (y0 + 22 - VP.y) / (0 - VP.y);
              const xc = VP.x + (c * 170 + 120) * k2, xd = VP.x + c * 170 * k2;
              return <path key={`${r}-${c}`} d={`M ${xa} ${y0} L ${xb} ${y0} L ${xc} ${y0 + 22 * (k2 / k)} L ${xd} ${y0 + 22 * (k2 / k)} Z`} fill={mix("#FFF3C8", AMBER, 0.25 + r * 0.08)} opacity={0.95 - r * 0.09} />;
            });
          })}
          {/* back wall with panels + a corridor window strip */}
          <rect x={0} y={250} width={1920} height={FLOOR_Y - 250 - 160} fill="url(#bay-wall)" />
          {Array.from({ length: 16 }, (_, i) => <rect key={i} x={i * 124} y={252} width={6} height={480} fill="#9A5A22" opacity={0.5} />)}
          <rect x={0} y={300} width={1920} height={70} fill="#5A2E16" opacity={0.55} />
          <rect x={0} y={300} width={1920} height={8} fill="#FFE6A8" opacity={0.5} />
          {/* floor */}
          <rect x={0} y={FLOOR_Y - 160} width={1920} height={1080 - FLOOR_Y + 160} fill="url(#bay-floor)" />
          {tiles.map((c) => <line key={c} x1={VP.x + c * 40} y1={FLOOR_Y - 160} x2={VP.x + c * 230} y2={1080} stroke="#3A1A0A" strokeOpacity={0.35} strokeWidth={2} />)}
          {[0, 1, 2, 3, 4, 5].map((r) => {
            const y = FLOOR_Y - 160 + Math.pow(r / 5, 1.7) * (1080 - FLOOR_Y + 160);
            return <line key={r} x1={0} y1={y} x2={1920} y2={y} stroke="#3A1A0A" strokeOpacity={0.3} strokeWidth={2} />;
          })}
        </svg>
        <Shaft id="b1" x1={420} y1={40} x2={380} y2={900} w1={160} w2={420} color="#FFE6A8" opacity={0.2} />
        <Shaft id="b2" x1={1500} y1={40} x2={1560} y2={900} w1={160} w2={420} color="#FFE6A8" opacity={0.18} />
      </DepthLayer>

      <DepthLayer depth="midground">
        <svg width={1920} height={1080} style={SVG}>
          <FloorReflection y={FLOOR_Y} id="bay" opacity={0.3} fade={220}>
            <EuvMachine x={150} y={FLOOR_Y} s={1.08} t={t} keyLight={KEY} ambient={AMBER} id="bay-r" />
          </FloorReflection>
          <EuvMachine x={150} y={FLOOR_Y} s={1.08} t={t} keyLight={KEY} ambient={AMBER} id="bay" />
        </svg>
        <Motes seed="bay" n={90} color="#FFF1C8" t={t} area={{ x: 0, y: 60, w: 1920, h: 860 }} size={2.6} opacity={0.6} />
      </DepthLayer>

      <DepthLayer depth="subject">
        <ContactShadow x={1650} y={1010} width={170} color="#1A0806" />
        <SuitLeadFigure x={1650} y={1010} h={340} keys={[{ frame: 0, pose: { lean: -4, headTilt: -14, headTurn: -0.35, brow: 0.9, browAngle: 0.35, eyeOpen: 1.25, smile: 0.35, jaw: 0.25, armL: 16, foreL: 110, armR: 14, foreR: 110 } }]} lookAt={{ x: -0.7, y: -0.8 }} rim="#B46BFF" keyLight={KEY} />
      </DepthLayer>

      <DepthLayer depth="foreground">
        {/* out-of-focus railing post + amber bokeh framing the left edge */}
        <Defocus px={10}>
          <svg width={1920} height={1080} style={SVG}>
            <rect x={-40} y={0} width={150} height={1080} fill="#1A0A06" />
            <rect x={-40} y={610} width={420} height={26} rx={13} fill="#2A140A" />
            <rect x={90} y={0} width={10} height={1080} fill="#FFC24A" opacity={0.5} />
          </svg>
        </Defocus>
        <Bokeh seed="bay-fg" n={7} colors={["#FFC24A", "#FFE6A8"]} rMin={40} rMax={90} area={{ x: 0, y: 0, w: 420, h: 1080 }} opacity={0.35} blur={10} />
        <Flare x={1012} y={444} color="#B46BFF" size={0.7} streak={700} opacity={0.65} />
        <Grade shadows="#3A0E4A" highlights="#FFE6A8" strength={0.45} />
      </DepthLayer>
    </TactileStage>
  );
};

