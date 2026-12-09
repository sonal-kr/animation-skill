/**
 * S14 · Three Types (global 10168–11023, offset 10168)
 * magentaPlasma stage · worm's-eye, tilting up a podium whose steps grow absurdly → huge pull-back.
 * Out of the ⚡ tile: a dark glossy stage. "Type One": step I slams up; a planet drops onto it and its
 * day side fills with collectors as beams from its little sun arrive ("all the energy that reaches its
 * planet"). "Type Two": step II erupts, the camera tilts up after it; a star lands and collectors wrap it.
 * "Type Three": step III shoots up out of frame, the camera races up past the curtains into starry
 * space; a galaxy lands on top and warms. "The jumps are enormous": pull way back — tiny I, big II,
 * colossal III — and the jump arrows draw: × 2 billion, × 100 billion → whip into S15.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, ImpactBurst, Glow, springAt, springTrack, breathe } from "../../../components/hybrid-kit";
import { StageSky, Spots, StageFloor, Step, TypePlanet, TypeStar, TypeGalaxy, JumpArrow, STEPS, FLOOR_Y, topOf } from "../props/podium";
import { Chip } from "../props/space";
import { P5, W5 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const centre = (wx: number, wy: number, push: number) => {
  const S = Math.exp(push * 0.9);
  return { x: (wx - 960) * S, y: (wy - 540) * S, push };
};

const PLANET = { x: STEPS[0].cx, y: topOf(0) - 70, r: 60 };
const STAR = { x: STEPS[1].cx, y: topOf(1) - 150, r: 72 };
const GAL = { x: STEPS[2].cx, y: topOf(2) - 260, r: 240 };
const WIDE = { x: 1500, y: -1455, push: -1.71 };

export const S14ThreeTypes: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P5.S14.offset;
  const L = (g: number) => g - o;
  const prog = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);

  const t1 = L(W5.type1);
  const t2 = L(W5.type2);
  const t3 = L(W5.type3);
  const keys = [
    { frame: 0, value: centre(660, 700, 0.25) },
    { frame: t1, value: centre(620, 690, 0.34), preset: "TACTILE_WEIGHT" as const },
    { frame: t2 - 4, value: centre(900, 330, -0.08), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W5.uses2), value: centre(960, 250, 0.02), preset: "TACTILE_WEIGHT" as const },
    { frame: t3 + 4, value: centre(1400, GAL.y + 90, 0.06), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W5.galaxy), value: centre(1420, GAL.y + 70, 0.12), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W5.jumps) - 6, value: centre(WIDE.x, WIDE.y, WIDE.push), preset: "TACTILE_WEIGHT" as const },
  ];
  const cam = springTrack(frame, fps, keys);
  const camPrev = springTrack(Math.max(0, frame - 1), fps, keys);
  const vy = cam.y - camPrev.y;
  const S = Math.exp(cam.push * 0.9);
  const toScreen = (wx: number, wy: number) => ({ x: 960 + (wx - 960) * S - cam.x, y: 540 + (wy - 540) * S - cam.y });

  // ── steps + props ────────────────────────────────────────────────────────────
  const rise = [springAt(frame, fps, "HEAVY_SLAM", t1 - 4), springAt(frame, fps, "HEAVY_SLAM", t2 - 2), springAt(frame, fps, "TACTILE_WEIGHT", t3 - 2)];
  const on = rise.map((r) => Math.min(1, r * 1.5));
  const planetLand = springAt(frame, fps, "HEAVY_SLAM", L(W5.uses1) - 12);
  const beams = prog(L(W5.uses1) + 20, L(W5.uses1) + 40);
  const lit = prog(L(W5.uses1) + 40, L(W5.planet) + 10);
  const starLand = springAt(frame, fps, "HEAVY_SLAM", L(W5.uses2) - 14);
  const wrap = prog(L(W5.uses2) + 16, L(W5.star) + 12);
  const galLand = springAt(frame, fps, "HEAVY_SLAM", L(W5.uses3) - 14);
  const warm = prog(L(W5.galaxy) - 6, L(W5.galaxy) + 50);
  const glowBreath = 0.9 + 0.1 * breathe(frame, fps, 3, "s14g");

  // ── the jump arrows (screen space, tracking the live camera) ─────────────────
  const tops = [0, 1, 2].map((i) => toScreen(STEPS[i].cx + STEPS[i].w / 2 + 10, topOf(i) + 10));
  const draw1 = prog(L(W5.enormous) - 6, L(W5.enormous) + 14);
  const draw2 = prog(L(W5.enormous) + 4, L(W5.enormous) + 26);
  const streak = Math.min(1, Math.abs(vy) / 50);

  return (
    <TactileStage mode="magentaPlasma" camera={{ ...cam, roll: 0.3 * breathe(frame, fps, 8, "s14roll") }} baseColor="#14083A" palette={{ shadow: "#0C0322", accents: ["#FFC2EC", "#FFB45A", "#B08CFF"] }} vignette={0.5}>
      <DepthLayer depth="farSky" parallax={0.3}>
        <StageSky frame={frame} />
      </DepthLayer>
      <DepthLayer depth="subject">
        <Spots on={on} frame={frame} />
        <StageFloor rise={rise} on={on} />
        {[0, 1, 2].map((i) => (
          <Step key={i} i={i} rise={rise[i]} frame={frame} />
        ))}
        {[t1 + 6, t2 + 10].map((t, i) => (
          <ImpactBurst key={i} at={t} x={STEPS[i].cx} y={FLOOR_Y} color="#FFC2EC" radius={i ? 300 : 220} particles={14} flatten={0.32} seed={`s14-step${i}`} />
        ))}
        <TypePlanet x={PLANET.x} y={PLANET.y} r={PLANET.r} land={planetLand} beams={beams} lit={lit} frame={frame} />
        <ImpactBurst at={L(W5.uses1) - 2} x={PLANET.x} y={topOf(0) - 8} color="#9AF0D0" radius={150} particles={10} flatten={0.35} seed="s14-planet" />
        {starLand > 0.01 ? <Glow x={STAR.x} y={STAR.y} radius={STAR.r * 1.3} color="#FFB45A" core="#FFF1C8" intensity={0.55 * Math.min(1, starLand) * (1 - 0.4 * wrap) * glowBreath} halo={2.6} /> : null}
        <TypeStar x={STAR.x} y={STAR.y} r={STAR.r} land={starLand} wrap={wrap} frame={frame} />
        <ImpactBurst at={L(W5.uses2) - 4} x={STAR.x} y={topOf(1) - 8} color="#FFC94A" radius={200} particles={12} flatten={0.35} seed="s14-star" />
        {galLand > 0.01 ? <Glow x={GAL.x} y={GAL.y} radius={GAL.r * 0.7} color={warm > 0.3 ? "#FF9A3A" : "#B08CFF"} core="#FFF3E6" intensity={(0.35 + 0.35 * warm) * Math.min(1, galLand) * glowBreath} halo={2.4} /> : null}
        <TypeGalaxy x={GAL.x} y={GAL.y} r={GAL.r} land={galLand} warm={warm} frame={frame} />
        <ImpactBurst at={L(W5.uses3) - 4} x={GAL.x} y={topOf(2) - 8} color="#D9C8FF" radius={320} particles={14} flatten={0.35} seed="s14-gal" />
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        {streak > 0.02 ? (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            {Array.from({ length: 26 }, (_, i) => {
              const x = (i * 211 + 37) % 1920;
              const y = ((i * 397 + frame * 60) % 1400) - 200;
              return <rect key={i} x={x} y={y} width={5} height={120 + (i % 4) * 60} rx={2.5} fill="#FFE9F6" opacity={0.3 * streak} />;
            })}
          </svg>
        ) : null}
        <JumpArrow a={tops[0]} b={tops[1]} draw={draw1} color="#FFE36A" />
        <JumpArrow a={tops[1]} b={tops[2]} draw={draw2} color="#FFB45A" />
        <KineticWrapper delay={L(W5.enormous) + 6} preset="HEAVY_SLAM" style={{ left: 1210, top: 760 }} origin="0% 50%" from={{ x: -40, y: 0 }}>
          <Chip text="× 2 billion" color="#2A0E44" bg="#FFE36A" size={46} />
        </KineticWrapper>
        <KineticWrapper delay={L(W5.enormous) + 18} preset="HEAVY_SLAM" style={{ left: 1260, top: 380 }} origin="0% 50%" from={{ x: -40, y: 0 }}>
          <Chip text="× 100 billion" color="#2A0E44" bg="#FFB45A" size={52} />
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
