/**
 * S31 · One Millimeter (global 18850–19238, offset 18850) — Part 8's last scene. The zDive lands at ant's-eye
 * level on the country-size mirror: sky above, its perfect reflection below, a soft iridescent seam at the horizon.
 * An ant walks in and stops beside a gentle swelling in the mirror: the tallest bump. "about one millimeter high":
 * a bracket, 1 mm (the ant is ~5 mm long, so the bump is lower than its back). Then the view shrinks into the lens
 * of a magnifier, and the camera pulls back: she stands on the endless mirror in her clean-room suit (gloves: you
 * don't touch a mirror bare-handed), her reflection under her, holding the magnifier low over the bump. Her line:
 * "One millimeter!" (she looks up at us, amazed), "Across a whole country!" (the camera flies back and up: she
 * shrinks toward the endless mirror, the horizon stays put); a pill: 1 mm over ≈ 870 km. Part 9 ("Even so, each bounce loses about a third of the light…") continues from here.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ContactShadow, springAt, useCharacterDrive, type PoseKey } from "../../../components/hybrid-kit";
import { FocusLayer, Pill } from "../props/camera";
import { Grade, SVG, Motes } from "../props/cine";
import { VBracket } from "../props/printshop";
import { Loupe } from "../props/absorb";
import { joints } from "../props/lead";
import { MirrorPlain, Bump, Ant, HORIZON } from "../props/germany";
import { SuitLeadFigure } from "../sheet/SuitLeadFigure";
import { P8, W8 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** her, standing on the mirror */
const HER = { x: 1120, y: 930, h: 460 };
const LENS_R = 62;
const BUMP = { x: 1060, y: 780, w: 760, h: 60 };
const ANCHOR = { x: 1060, y: 740 };

/** the ant's-eye view (also what the lens shows) */
const Macro: React.FC<{ frame: number; t: number; mm: number }> = ({ frame, t, mm }) => {
  const walk = interpolate(frame, [0, 70], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) * (1 - x) });
  const antX = -220 + 760 * walk;
  const step = frame < 70 ? frame * 0.55 : 70 * 0.55;
  const look = interpolate(frame, [80, 96], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <MirrorPlain t={t} horizon={430} />
      <svg width={1920} height={1080} style={SVG}>
        {/* the bump's reflection of the sky bends a little over it */}
        <Bump x={BUMP.x} y={BUMP.y} w={BUMP.w} h={BUMP.h} id="s31b" />
        <Ant x={antX} y={BUMP.y} L={300} step={step} look={look} />
        {/* reflection of the ant in the mirror */}
        <g transform={`translate(0 ${2 * BUMP.y}) scale(1 -1)`} opacity={0.35}>
          <Ant x={antX} y={BUMP.y} L={300} step={step} look={look} />
        </g>
        <line x1={BUMP.x} y1={BUMP.y - BUMP.h} x2={1520} y2={BUMP.y - BUMP.h} stroke="#FFE36A" strokeWidth={3} strokeDasharray="10 8" opacity={Math.min(1, mm * 2)} />
        <line x1={BUMP.x + BUMP.w / 2} y1={BUMP.y} x2={1520} y2={BUMP.y} stroke="#FFE36A" strokeWidth={3} strokeDasharray="10 8" opacity={Math.min(1, mm * 2)} />
        <VBracket x={1540} y0={BUMP.y - BUMP.h} y1={BUMP.y} color="#FFE36A" label="1 mm" p={mm} size={64} />
      </svg>
    </AbsoluteFill>
  );
};

export const S31OneMillimeter: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P8.S31.offset;
  const L = (g: number) => g - o;
  const t = frame + 1200;

  const mm = springAt(frame, fps, "SNAPPY_POP", L(W8.millimeter) - 4);

  // her pose (standing: she holds the magnifier out low toward the bump, then lifts her eyes to us)
  const keys: PoseKey[] = [
    { frame: 0, pose: { lean: -8, headTilt: 16, headTurn: -0.25, brow: 0.3, browAngle: 0.2, eyeOpen: 0.95, smile: 0.2, stance: 12, armL: 40, foreL: 34, armR: 12, foreR: 30 } },
    { frame: L(W8.herOne) - 10, pose: { lean: -2, headTilt: 2, headTurn: 0, brow: 1, browAngle: 0.3, eyeOpen: 1.3, smile: 0.55, jaw: 0.1, stance: 12, armL: 36, foreL: 40, armR: 14, foreR: 40 } },
    { frame: L(W8.herAcross) - 8, pose: { lean: 3, headTilt: -4, headTurn: 0.25, brow: 0.9, browAngle: 0.1, eyeOpen: 1.2, smile: 0.85, stance: 12, armL: 36, foreL: 40, armR: 60, foreR: 20 } },
  ];
  const drive = useCharacterDrive("viewer", keys, o);
  const pts = joints(drive.pose, HER.x, HER.y, HER.h);
  const hand = pts.handL;
  const lens = { x: hand.x - 2.4 * LENS_R * 0.79, y: hand.y - 2.4 * LENS_R * 0.62 };
  const lookAt = frame < L(W8.herOne) - 10 ? { x: -0.6, y: 0.7 } : frame < L(W8.herAcross) - 8 ? { x: 0, y: 0 } : { x: 0.5, y: -0.1 };

  // macro → the lens; the camera pulls back from the lens to the wide shot
  const s = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W8.herOne) - 44));
  const R0 = 1600;
  const R = R0 * Math.pow(LENS_R / R0, s);
  const k = Math.max(0.3, Math.min(1, R / R0));
  const wideZoom = 2.6 * Math.pow(1 / 2.6, s);
  // "Across a whole country!": the camera flies back and up; the endless mirror stays, she shrinks toward it
  const pb = 1 - 0.42 * springAt(frame, fps, "TACTILE_WEIGHT", L(W8.herAcross) - 4);
  const PB = { x: HER.x, y: 640 };
  const onScreen = (p: { x: number; y: number }) => ({ x: PB.x + (p.x - PB.x) * pb, y: PB.y + (p.y - PB.y) * pb });
  const lensScreen = onScreen(lens);
  const C = { x: ANCHOR.x + (lensScreen.x - ANCHOR.x) * s, y: ANCHOR.y + (lensScreen.y - ANCHOR.y) * s };
  const loupeO = interpolate(R, [260, 520], [1, 0], clamp);
  const sway = Math.sin(frame / 50) * 0.004;

  const herLayer = (
    <>
      <ContactShadow x={HER.x} y={HER.y} width={200} color="#1A3A70" opacity={0.3} />
      <SuitLeadFigure x={HER.x} y={HER.y} h={HER.h} keys={keys} lookAt={lookAt} facing={1} rim="#B46BFF" keyLight="#FFFFFF" offset={o} />
      <svg width={1920} height={1080} style={SVG}>
        <Loupe id="s31l" x={lens.x} y={lens.y} R={LENS_R} lift={0.4} />
      </svg>
    </>
  );

  return (
    <TactileStage mode="dayBloom" baseColor="#8CC0F0" palette={{ shadow: "#1A3A70", accents: ["#B46BFF", "#FFE36A", "#FFFFFF"] }} vignette={0.35} grain={0.04}>
      {/* the wide shot: her on the endless mirror */}
      <DepthLayer depth="subject">
        <MirrorPlain t={t} horizon={HORIZON} />
        <FocusLayer zoom={pb} focus={PB} p={1}>
          <FocusLayer zoom={wideZoom * (1 + sway)} focus={lens} p={1}>
            {/* her reflection */}
            <AbsoluteFill style={{ transform: `translateY(${2 * HER.y}px) scaleY(-1)`, transformOrigin: "0 0", opacity: 0.38 }}>{herLayer}</AbsoluteFill>
            {herLayer}
          </FocusLayer>
        </FocusLayer>
        <Motes seed="s31" n={20} color="#FFFFFF" t={t} area={{ x: 0, y: 100, w: 1920, h: 700 }} size={2} opacity={0.35} />
      </DepthLayer>
      {/* the ant's-eye view, shrinking into her lens */}
      <DepthLayer depth="foreground">
        {R > LENS_R + 1 ? (
          <AbsoluteFill style={{ clipPath: `circle(${R}px at ${C.x}px ${C.y}px)` }}>
            <AbsoluteFill style={{ transform: `translate(${C.x}px, ${C.y}px) scale(${k}) translate(${-ANCHOR.x}px, ${-ANCHOR.y}px)`, transformOrigin: "0 0" }}>
              <Macro frame={frame} t={t} mm={mm} />
            </AbsoluteFill>
          </AbsoluteFill>
        ) : (
          <AbsoluteFill style={{ clipPath: `circle(${LENS_R * pb}px at ${lensScreen.x}px ${lensScreen.y}px)` }}>
            <AbsoluteFill style={{ transform: `translate(${lensScreen.x}px, ${lensScreen.y}px) scale(${0.3 * pb}) translate(${-ANCHOR.x}px, ${-ANCHOR.y}px)`, transformOrigin: "0 0" }}>
              <Macro frame={frame} t={t} mm={mm} />
            </AbsoluteFill>
          </AbsoluteFill>
        )}
        {loupeO > 0.01 && R > LENS_R + 1 ? (
          <svg width={1920} height={1080} style={SVG} opacity={loupeO}>
            <circle cx={C.x} cy={C.y} r={R + R * 0.06} fill="none" stroke="#1E1812" strokeWidth={R * 0.12} />
          </svg>
        ) : null}
        <Pill frame={frame} fps={fps} at={L(W8.herCountry) - 6} x={960} y={96} color="#FFE36A" bg="rgba(10,20,50,0.85)" size={48}>
          1 mm over ≈ 870 km
        </Pill>
        <Grade shadows="#1A3A70" highlights="#FFFFFF" strength={0.18} />
      </DepthLayer>
    </TactileStage>
  );
};
