/**
 * S29 · A Star With a Fever (global 20628–21510, offset 20628)
 * magentaPlasma · the frame becomes the camera (HUD clamps on) → infrared wipe → pull-back to a lone feverish star.
 * Arrives out of S28's whip on the swarm as people picture it: a glittering machine (gold rings, glints, beacons).
 * "Through an infrared camera": the four HUD brackets slam onto the frame, IR badge, a warm-up bar. "A Dyson swarm":
 * a glint sweeps the rings. "Wouldn't look like a glittering machine": the infrared image wipes down the frame — the
 * glitter is simply not there, just bands of heat — and the camera pulls back until it is one star. "It would look
 * like a star with a fever": the halo throbs, a fever thermometer pops and shoots up, the HUD flashes FEVER.
 * "A star that's a little too dim": its core shrinks inside a dashed "normal" ring, the VISIBLE bar drops below
 * its mark. "With a warm glow it shouldn't have": the halo swells, the INFRARED bar shoots past its mark.
 * Exit: matchMorph(the fever halo → a fingerprint).
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack, breathe, rgba } from "../../../components/hybrid-kit";
import { Starfield } from "../props/space";
import { GlitterSwarm, ThermalStar, ColdSky, IrHud, FeverThermo, Vitals, FSTAR } from "../props/fever";
import { P9, W9 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const o = P9.S29.offset;
const L = (g: number) => g - o;
const K = (z: number, cx: number, cy: number) => ({ lz: Math.log(z), cx, cy });
const CAM_KEYS = [
  { frame: 0, value: K(1.1, 960, 505) },
  { frame: L(W9.dyson) - 30, value: K(1.2, 975, 500), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W9.machine) - 14, value: K(0.52, 960, 560), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W9.aStar) - 10, value: K(0.58, 960, 560), preset: "TACTILE_WEIGHT" as const },
];
const camAt = (frame: number) => {
  const c = springTrack(frame, 60, CAM_KEYS);
  return { z: Math.exp(c.lz), cx: c.cx, cy: c.cy };
};
const haloAt = (frame: number) => {
  const shrink = springAt(frame, 60, "TACTILE_WEIGHT", L(W9.star) - 14);
  const swell = springAt(frame, 60, "HEAVY_SLAM", L(W9.warm2) - 8);
  return 430 - 110 * shrink + 120 * swell;
};

/** the fever halo on screen when the morph starts */
export const S29_HALO_PATH = (() => {
  const f = P9.S29.duration - P9.S29.out;
  const { z, cx, cy } = camAt(f);
  const r = haloAt(f) * z;
  const x = 960 + z * (FSTAR.x - cx);
  const y = 540 + z * (FSTAR.y - cy);
  const ry = r * 1.06;
  return `M ${x - r} ${y} A ${r} ${ry} 0 1 0 ${x + r} ${y} A ${r} ${ry} 0 1 0 ${x - r} ${y} Z`;
})();

export const S29StarWithAFever: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);
  const { z, cx, cy } = camAt(frame);
  const stageT = `translate(${960 - z * cx}px, ${540 - z * cy}px) scale(${z})`;
  const scr = (p: { x: number; y: number }) => ({ x: 960 + z * (p.x - cx), y: 540 + z * (p.y - cy) });

  // the HUD and the infrared wipe
  const slam = springAt(frame, fps, "HEAVY_SLAM", L(W9.through) - 8);
  const warmup = prog(L(W9.through) + 4, L(W9.wouldnt));
  const wipe = interpolate(frame, [L(W9.wouldnt) - 2, L(W9.machine) + 6], [0, 1], { ...clamp, easing: (t) => t * t * (3 - 2 * t) });
  const lineY = -20 + wipe * 1120;
  const sweep = prog(L(W9.dyson) - 6, L(W9.swarm) + 30);
  const glitter = 1 - 0.3 * prog(L(W9.wouldnt), L(W9.machine));

  // the feverish star
  const fever = Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W9.fever) - 10));
  const thermoS = Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W9.fever) - 14)) * (1 - prog(L(W9.aStar) + 10, L(W9.aStar) + 30));
  const thermoLvl = 0.25 + 0.72 * springAt(frame, fps, "TACTILE_WEIGHT", L(W9.fever) - 4);
  const core = 1 - 0.62 * springAt(frame, fps, "TACTILE_WEIGHT", L(W9.too2) - 6);
  const dimRing = prog(L(W9.little) - 6, L(W9.little) + 12);
  const vitalsO = Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W9.aStar) - 6));
  const vis = 0.78 - 0.3 * springAt(frame, fps, "TACTILE_WEIGHT", L(W9.too2) - 4);
  const ir = 0.22 + 0.7 * springAt(frame, fps, "HEAVY_SLAM", L(W9.warm2) - 6);
  const halo = haloAt(frame);

  const star = scr(FSTAR);
  const thermoAt = { x: star.x - 330, y: star.y - 120 };
  const nebula = `radial-gradient(ellipse at 60% 40%, ${rgba("#C21E8E", 0.5)} 0%, ${rgba("#5A1090", 0.3)} 35%, transparent 70%), radial-gradient(ellipse at 20% 80%, ${rgba("#3A1690", 0.5)} 0%, transparent 60%)`;

  return (
    <TactileStage mode="magentaPlasma" camera={{ x: 0, y: 0, push: 0, roll: 0.2 * breathe(frame, fps, 8, "s29roll") }} baseColor="#160628" palette={{ shadow: "#0C0318", accents: ["#F2C24A", "#FF3D6A", "#D8CCFF"] }} vignette={0.45}>
      <DepthLayer depth="farSky" parallax={0}>
        {/* the visible view: the glittering machine */}
        <div style={{ position: "absolute", inset: 0 }}>
          <div style={{ position: "absolute", inset: 0, background: nebula }} />
          <Starfield count={150} seed="s29" opacity={0.75} colors={["#FFF3E6", "#F5B3E8", "#C9A8FF"]} />
          <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: stageT }}>
            <GlitterSwarm frame={frame} glitter={glitter} sweep={sweep} />
          </div>
        </div>
        {/* the infrared view wipes down over it */}
        {wipe > 0.001 ? (
          <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 0 ${(100 * (1 - wipe)).toFixed(2)}% 0)` }}>
            <div style={{ position: "absolute", inset: 0, background: "#0C0524" }} />
            <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: stageT }}>
              <ColdSky frame={frame} />
              <ThermalStar frame={frame} halo={halo} core={core} fever={fever} dimRing={dimRing} />
            </div>
          </div>
        ) : null}
        {wipe > 0.001 && wipe < 0.999 ? (
          <div style={{ position: "absolute", left: 0, top: lineY - 3, width: 1920, height: 6, background: "#FFF3B0", boxShadow: "0 0 30px 10px rgba(255,154,58,0.55)" }} />
        ) : null}
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <FeverThermo x={thermoAt.x} y={thermoAt.y} s={thermoS} level={thermoLvl} frame={frame} />
        <Vitals o={vitalsO} vis={vis} ir={ir} visHi={prog(L(W9.too2) - 6, L(W9.too2) + 10)} irHi={prog(L(W9.warm2) - 6, L(W9.warm2) + 10)} />
        <IrHud frame={frame} slam={slam} warmup={warmup} fever={fever} />
      </DepthLayer>
    </TactileStage>
  );
};
