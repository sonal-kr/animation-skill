/**
 * S30 · The Size of Germany (global 18680–18880, offset 18680). The matchMorph lands the round mirror on a sunlit
 * map as the shape of Germany: the whole country is a mirror (clouds drift across its reflection, an iridescent
 * rim), the North Sea and the Baltic glitter, the neighbours are plain land. Oberkochen gets a small violet pin
 * (where the mirror came from). "Germany": a shine sweeps the country, a bracket N–S reads ≈ 870 km. "its tallest
 * bump": a glint near the middle with a pulsing ring; the camera pushes in → zDive down onto it (S31).
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack } from "../../../components/hybrid-kit";
import { FocusLayer, Pill } from "../props/camera";
import { Grade, SVG, FONT } from "../props/cine";
import { VBracket } from "../props/printshop";
import { GermanyMap, GERMANY_PATH, mapXY, OBERKOCHEN, BUMP_LL, DE_TOP, DE_BOT } from "../props/germany";
import { P8, W8 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const S30_GERMANY_PATH = GERMANY_PATH;

export const S30TheSizeOfGermany: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P8.S30.offset;
  const L = (g: number) => g - o;
  const t = frame + 900;
  const bump = mapXY(BUMP_LL);
  const ober = mapXY(OBERKOCHEN);

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.0, fx: 960, fy: 540, c: 0 } },
    { frame: L(W8.tallest) - 6, value: { z: 2.4, fx: bump.x, fy: bump.y, c: 1 }, preset: "TACTILE_WEIGHT" },
  ]);
  const shine = interpolate(frame, [L(W8.germany) - 10, L(W8.germany) + 50], [0, 1], clamp);
  const pin = springAt(frame, fps, "SNAPPY_POP", 30);
  const km = springAt(frame, fps, "SNAPPY_POP", L(W8.germany) - 4);
  const bumpP = springAt(frame, fps, "SNAPPY_POP", L(W8.tallest) - 6);
  const ring = (frame % 30) / 30;

  return (
    <TactileStage mode="dayBloom" baseColor="#1C4272" palette={{ shadow: "#0A1A30", accents: ["#B46BFF", "#5BE0FF", "#FFE36A"] }} vignette={0.4} grain={0.04}>
      <DepthLayer depth="subject">
        <FocusLayer zoom={cam.z} focus={{ x: cam.fx, y: cam.fy }} carry={cam.c} to={{ x: 960, y: 540 }} p={1}>
          <GermanyMap t={t} shine={shine} />
          <svg width={1920} height={1080} style={SVG}>
            {/* Oberkochen: where the mirror came from */}
            {pin > 0.01 ? (
              <g transform={`translate(${ober.x} ${ober.y}) scale(${Math.min(1.1, pin)})`}>
                <path d="M 0 0 C -6 -10 -16 -18 -16 -30 C -16 -40 -8 -46 0 -46 C 8 -46 16 -40 16 -30 C 16 -18 6 -10 0 0 Z" fill="#B46BFF" stroke="#FFFFFF" strokeWidth={3} />
                <circle cx={0} cy={-30} r={6} fill="#FFFFFF" />
                <text x={22} y={-24} fontFamily={FONT} fontWeight={900} fontSize={26} fill="#2A1A5A" stroke="#FFFFFF" strokeWidth={6} paintOrder="stroke">Oberkochen</text>
              </g>
            ) : null}
            {/* the tallest bump */}
            {bumpP > 0.01 ? (
              <g>
                <circle cx={bump.x} cy={bump.y} r={10 * Math.min(1.1, bumpP)} fill="#FFFFFF" />
                <circle cx={bump.x} cy={bump.y} r={26 * bumpP} fill="#FFFFFF" opacity={0.4} style={{ filter: "blur(6px)" }} />
                <circle cx={bump.x} cy={bump.y} r={20 + 40 * ring} fill="none" stroke="#FFE36A" strokeWidth={3} opacity={(1 - ring) * bumpP} />
                <circle cx={bump.x} cy={bump.y} r={34} fill="none" stroke="#FFE36A" strokeWidth={3} strokeDasharray="8 6" opacity={bumpP} />
              </g>
            ) : null}
            <VBracket x={1350} y0={DE_TOP} y1={DE_BOT} color="#FFE36A" label="≈ 870 km" p={km} size={48} />
          </svg>
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Pill frame={frame} fps={fps} at={L(W8.germany) - 6} out={L(W8.tallest) - 10} x={960} y={78} color="#E9C4FF" size={46}>
          a mirror the size of Germany
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W8.bump) - 6} x={960} y={78} color="#FFE36A" size={46}>
          its tallest bump?
        </Pill>
        <Grade shadows="#0A1A30" highlights="#FFF8E8" strength={0.2} />
      </DepthLayer>
    </TactileStage>
  );
};
