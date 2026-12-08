/**
 * TactileStage.tsx — the hybrid 2D + 3D stage: world palette, camera rig, Z-ordered
 * parallax depth layers (SVG/DOM), an optional 3D layer (@remotion/three) whose camera is
 * locked to the same rig, and finishing passes (grain, vignette, shared SVG filters).
 *
 * It deliberately paints NOTHING scene-specific: every scene builds its own bespoke
 * environment inside the layers (anti-template rule).
 *
 *   <TactileStage mode="voidNight" camera={cam}>
 *     <DepthLayer depth="background"> …bespoke backdrop… </DepthLayer>
 *     <Stage3D> …3D hero… </Stage3D>
 *     <DepthLayer depth="foreground"> …framing mass… </DepthLayer>
 *   </TactileStage>
 */
import React, { createContext, useContext, useMemo } from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { TactileDefs, GrainOverlay, Vignette } from "./Fx2D";
import { depthLayer, world, type DepthName, type WorldMode, type WorldPalette } from "./tokens";
import { TactileLights } from "./Tactile3D";

export interface StageCamera {
  /** px pan (positive = camera moves right, world slides left) */
  x: number;
  /** px pan (positive = camera moves down) */
  y: number;
  /** dolly / push-in. 0 = neutral, 1 ≈ 2.5× on the subject layer, negative = pull out */
  push: number;
  /** degrees, camera roll */
  roll: number;
  /** degrees, 3D orbit around the subject (yaw). DOM layers fake it with a horizontal shear-free slide. */
  orbit: number;
  /** degrees, 3D tilt (pitch) */
  tilt: number;
}

export const NEUTRAL_CAMERA: StageCamera = { x: 0, y: 0, push: 0, roll: 0, orbit: 0, tilt: 0 };

interface StageCtx {
  camera: StageCamera;
  palette: WorldPalette;
  mode: WorldMode;
}
const StageContext = createContext<StageCtx>({ camera: NEUTRAL_CAMERA, palette: world("voidNight"), mode: "voidNight" });
export const useStage = () => useContext(StageContext);

/** Extra offset injected by the whip-parallax transition (see SeamlessTransition). */
export const WhipContext = createContext<{ dx: number; dy: number }>({ dx: 0, dy: 0 });
/** How strongly each depth follows a whip (foreground 2×, background 0.5×). */
export const WHIP_FACTOR: Record<DepthName, number> = {
  farSky: 0.25,
  background: 0.5,
  midground: 0.8,
  subject: 1,
  foreground: 2,
  overlayFx: 2.4,
};

export const TactileStage: React.FC<{
  mode: WorldMode;
  camera?: Partial<StageCamera>;
  /** Override palette entries for a bespoke world (keep the mode's logic, change hues). */
  palette?: Partial<WorldPalette>;
  /** Base fill under everything. Defaults to the mode's deepest background colour. */
  baseColor?: string;
  grain?: number | false;
  vignette?: number | false;
  children: React.ReactNode;
}> = ({ mode, camera, palette, baseColor, grain = 0.07, vignette = 0.45, children }) => {
  const pal = useMemo(() => ({ ...world(mode), ...palette }), [mode, palette]);
  const cam = { ...NEUTRAL_CAMERA, ...camera };
  return (
    <StageContext.Provider value={{ camera: cam, palette: pal, mode }}>
      <AbsoluteFill style={{ backgroundColor: baseColor ?? pal.bg[0], overflow: "hidden" }}>
        <TactileDefs shadowTint={pal.shadow} />
        {children}
        {vignette !== false ? <Vignette color={pal.shadow} strength={vignette} /> : null}
        {grain !== false ? <GrainOverlay opacity={grain} /> : null}
      </AbsoluteFill>
    </StageContext.Provider>
  );
};

/** Camera transform for a DOM layer at a given depth (parallax multiplier). */
export function layerTransform(cam: StageCamera, parallax: number, whip: { dx: number; dy: number }, whipFactor: number): string {
  const scale = Math.exp(cam.push * parallax * 0.9);
  const tx = -cam.x * parallax - cam.orbit * 14 * parallax + whip.dx * whipFactor;
  const ty = -cam.y * parallax + cam.tilt * 10 * parallax + whip.dy * whipFactor;
  return `translate(${tx}px, ${ty}px) rotate(${-cam.roll * Math.min(1, parallax)}deg) scale(${scale})`;
}

/**
 * A 2D (SVG / DOM) plane at a named depth. Pan, push, roll and whip transitions are applied
 * with that depth's parallax multiplier so the frame always separates into planes.
 */
export const DepthLayer: React.FC<{
  depth: DepthName;
  /** override parallax multiplier */
  parallax?: number;
  /** focal point (px) the push zooms around; defaults to frame centre */
  origin?: { x: number; y: number };
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({ depth, parallax, origin, style, children }) => {
  const { camera } = useStage();
  const whip = useContext(WhipContext);
  const { width, height } = useVideoConfig();
  const p = parallax ?? depthLayer(depth).parallax;
  const o = origin ?? { x: width / 2, y: height / 2 };
  return (
    <AbsoluteFill style={{ transform: layerTransform(camera, p, whip, WHIP_FACTOR[depth]), transformOrigin: `${o.x}px ${o.y}px`, ...style }}>
      {children}
    </AbsoluteFill>
  );
};

// ─── 3D layer ────────────────────────────────────────────────────────────────
export const CAMERA_Z = 10;
export const CAMERA_FOV = 35;
/** world units per 1080p pixel at z = 0 for the stage camera */
export const UNITS_PER_PX = (2 * CAMERA_Z * Math.tan(((CAMERA_FOV / 2) * Math.PI) / 180)) / 1080;
export const px = (v: number) => v * UNITS_PER_PX;

/**
 * Real 3D at the subject depth. The camera itself stays fixed; the world group gets the
 * inverse of the stage camera, so DOM layers and 3D stay locked together and the result is
 * fully declarative (seek-safe).
 */
export const Stage3D: React.FC<{
  depth?: DepthName;
  /** rim-light colour; defaults to the world's first accent */
  rim?: string;
  lights?: boolean;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ depth = "subject", rim, lights = true, children, style }) => {
  const { camera, palette } = useStage();
  const whip = useContext(WhipContext);
  const { width, height } = useVideoConfig();
  const p = depthLayer(depth).parallax;
  const scale1080 = height / 1080;
  const wx = (-camera.x * p + whip.dx * WHIP_FACTOR[depth]) / scale1080;
  const wy = (-camera.y * p + whip.dy * WHIP_FACTOR[depth]) / scale1080;
  // push → dolly: z offset that gives the same magnification as the DOM layers
  const mag = Math.exp(camera.push * p * 0.9);
  const dz = CAMERA_Z - CAMERA_Z / mag;
  const deg = Math.PI / 180;
  return (
    <AbsoluteFill style={style}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{ fov: CAMERA_FOV, position: [0, 0, CAMERA_Z], near: 0.1, far: 200 }}
        gl={{ antialias: true, alpha: true }}
        style={{ position: "absolute", inset: 0 }}
      >
        {lights ? <TactileLights palette={palette} rim={rim} /> : null}
        <group position={[px(wx), -px(wy), dz]} rotation={[camera.tilt * deg, camera.orbit * deg, camera.roll * deg]}>
          {children}
        </group>
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
