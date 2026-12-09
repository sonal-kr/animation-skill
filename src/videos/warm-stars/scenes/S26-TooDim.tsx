/**
 * S26 · Too Dim (global 18311–18894, offset 18311)
 * voidNight · far-away telescope eyepiece POV + a magnifier callout.
 * The red star in her window shrinks (matchMorph) into one dot at the centre of a stranger's eyepiece, far away,
 * among ordinary neighbour stars. "Your star now looks very strange": it flickers, a "?" tag. "The swarm catches
 * visible starlight": a magnifier bubble pops out of the dot — the star close up, its swarm, short colourful
 * visible waves leaving it: most stop at the collectors with a spark, a few get out. "So from a distance the star
 * looks too dim": the dot fades to a fraction of its neighbours (a dashed ring shows where it should be) and the
 * VISIBLE bar drains below its expected mark. Exit: zDive into the magnifier (one collector, S27).
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, springAt, springTrack, breathe } from "../../../components/hybrid-kit";
import { Starfield, Chip } from "../props/space";
import { EYE, DOT, MAG, NEIGHBOURS, StarDot, EyepieceBarrel, Magnifier, BrightBar } from "../props/eyepiece";
import { P8, W8 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const o = P8.S26.offset;
const L = (g: number) => g - o;
const K = (z: number, cx: number, cy: number) => ({ lz: Math.log(z), cx, cy });
const Z0 = 0.92;
const KEND = K(1.02, 980, 520);
const CAM_KEYS = [
  { frame: 0, value: K(Z0, DOT.x, DOT.y) },
  { frame: L(W8.yourStar), value: K(1.0, DOT.x, DOT.y), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W8.catches) - 12, value: K(0.97, 1010, 500), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W8.starlightEnd) - 4, value: KEND, preset: "TACTILE_WEIGHT" as const },
];
const circle = (x: number, y: number, r: number) => `M ${x - r} ${y} A ${r} ${r} 0 1 0 ${x + r} ${y} A ${r} ${r} 0 1 0 ${x - r} ${y} Z`;
/** the dot as the scene opens (morph target) */
export const S26_DOT_PATH = circle(960, 540, DOT.r * Z0 * 1.5);
/** the magnifier on screen at the end (zDive focus) */
const zE = Math.exp(KEND.lz);
export const S26_MAG_FOCUS = { x: (960 + zE * (MAG.x - KEND.cx)) / 1920, y: (540 + zE * (MAG.y - KEND.cy)) / 1080 };

export const S26TooDim: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);

  const c = springTrack(frame, fps, CAM_KEYS);
  const z = Math.exp(c.lz);

  const flicker = prog(L(W8.very) - 6, L(W8.strange)) * (1 - prog(L(W8.strangeEnd) + 10, L(W8.the)));
  const dimS = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W8.distance) - 14));
  const b = (1 - 0.72 * dimS) * (1 - 0.35 * flicker * (0.5 + 0.5 * Math.sin(frame * 0.9)));
  const ghost = prog(L(W8.distance) - 4, L(W8.distance) + 20);

  const magPop = springAt(frame, fps, "HEAVY_SLAM", L(W8.swarm3) - 8);
  const magO = Math.min(1, magPop * 1.4);
  const rays = prog(L(W8.catches) - 10, L(W8.catches) + 20);
  const barO = Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W8.visible) - 6));
  const level = 1 - 0.7 * dimS;
  const warn = prog(L(W8.too) - 4, L(W8.too) + 8);

  return (
    <TactileStage mode="voidNight" camera={{ x: 0, y: 0, push: 0, roll: 0.15 * breathe(frame, fps, 8, "s26roll") }} baseColor="#05040F" palette={{ shadow: "#03020A", accents: ["#FF6A3A", "#7FF5EA", "#D8CCFF"] }} vignette={0.5}>
      <DepthLayer depth="subject" parallax={0}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: `translate(${960 - z * c.cx}px, ${540 - z * c.cy}px) scale(${z})` }}>
          {/* the sky inside the eyepiece */}
          <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, clipPath: `circle(${EYE.r}px at ${EYE.x}px ${EYE.y}px)`, background: "radial-gradient(circle at 46% 48%, #120E36 0%, #080620 55%, #05040F 100%)" }}>
            <Starfield count={140} seed="s26" opacity={0.75} colors={["#FFE9F2", "#D8CCFF", "#FFD6A8"]} />
            <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
              {NEIGHBOURS.map((n, i) => (
                <StarDot key={i} x={n.x} y={n.y} r={n.r} c={n.c} b={1} twinkle={Math.sin(frame / (14 + i * 3) + i)} />
              ))}
              {ghost > 0.01 ? <circle cx={DOT.x} cy={DOT.y} r={DOT.r * 1.7} fill="none" stroke="#FFE36A" strokeWidth={3} strokeDasharray="6 6" opacity={0.85 * ghost} /> : null}
              <StarDot x={DOT.x} y={DOT.y} r={DOT.r} c="#FF6A3A" b={b} twinkle={Math.sin(frame / 11)} />
            </svg>
          </div>
          <EyepieceBarrel frame={frame} />
          <Magnifier frame={frame} o={magO} s={Math.max(0, magPop)} rays={rays} />
        </div>
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <BrightBar level={level} o={barO} warn={warn} />
        <KineticWrapper delay={L(W8.strange) - 4} exitAt={L(W8.swarm3) - 10} preset="SNAPPY_POP" style={{ left: 980, top: 420 }} origin="0% 100%" from={{ x: -20, y: 20 }}>
          <Chip text="strange?" size={40} color="#2A0E44" bg="#D8CCFF" />
        </KineticWrapper>
        <KineticWrapper delay={L(W8.catches) - 2} exitAt={L(W8.distance) - 4} preset="SNAPPY_POP" style={{ left: 1240, top: 590 }} origin="50% 0%" from={{ x: 0, y: -20 }}>
          <Chip text="caught by the swarm" size={36} color="#2A0E44" bg="#FFE36A" />
        </KineticWrapper>
        <KineticWrapper delay={L(W8.too) - 2} preset="HEAVY_SLAM" style={{ left: 1300, top: 900 }} origin="0% 50%" from={{ x: -30, y: 0 }}>
          <Chip text="too dim" size={52} color="#FFF3F8" bg="#FF2A5A" />
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
