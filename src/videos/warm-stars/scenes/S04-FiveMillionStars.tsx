/**
 * S04 · Five Million Stars (global 2344–3004, offset 2344)
 * labViolet, night-dome shift · through-frame POV: looking up through an observatory dome slit.
 * Part 1's story orb sharpens into a real star; the pull-back reveals the dome; a cyan sweep scans
 * the sky while a counter rolls to 5,000,000; seven stars flare warm (the story star is one of them);
 * a lavender ghost of the Part 1 swarm settles round it and the camera pushes in (→ zDive).
 */
import React from "react";
import { interpolate, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, springAt, springTrack, breathe } from "../../../components/hybrid-kit";
import { Starfield, Chip } from "../props/space";
import { SurveySky, BandGlow, CandidateGlows, GhostSwarm, DomeInterior, Telescope, StoryOrbDot, SLIT, SEVEN } from "../props/observatory";
import { W2, P2 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const C = { x: 960, y: 540 };
const fmt = (n: number) => n.toLocaleString("en-US");

export const S04FiveMillionStars: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P2.S04.offset;
  const L = (g: number) => g - o;
  const dur = P2.S04.duration;

  // ── the orb → star (in-scene match-morph from Part 1) ──────────────────────
  const morph = interpolate(frame, [4, 40], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const density = interpolate(frame, [L(W2.y2024) - 10, L(W2.searched)], [0, 1], { ...clamp, easing: Easing.out(Easing.quad) });

  // ── pull-back reveals the dome; shutters rumble wider on "searched" ─────────
  const reveal = springAt(frame, fps, "TACTILE_WEIGHT", L(W2.aTeam) - 20);
  const open = springAt(frame, fps, "HEAVY_SLAM", L(W2.searched) - 4);
  // final push into the story star (log scale, eased)
  const pushT = Easing.in(Easing.cubic)(interpolate(frame, [L(W2.that), dur], [0, 1], clamp));
  const zSky = Math.exp(Math.log(3.6) * pushT);
  const domeS = (4.2 - 3.2 * reveal) * Math.exp(Math.log(3.6) * 1.7 * pushT);
  const skyS = (1.22 - 0.22 * reveal) * zSky;

  // ── scan sweep: three passes, each faster ──────────────────────────────────
  const s0 = L(W2.searched) + 6;
  const passes = [56, 46, 40];
  let sweepX: number | null = null;
  let acc = s0;
  for (const len of passes) {
    if (frame >= acc && frame < acc + len) {
      const t = Easing.inOut(Easing.sin)((frame - acc) / len);
      sweepX = SLIT.x0 - 60 + t * (SLIT.x1 - SLIT.x0 + 120);
    }
    acc += len;
  }
  const scanEnd = acc;
  const count = Math.round(5_000_000 * Math.pow(interpolate(frame, [s0, scanEnd - 6], [0, 1], clamp), 2.2));

  // ── seven flare, the rest dim (ripple 2–4 f after the first flare) ──────────
  const at = SEVEN.map((_, k) => L(W2.seven) - 8 + [0, 4, 8, 12, 16, 20, 24][k]);
  const lit = at.map((a) => springAt(frame, fps, "SNAPPY_POP", a));
  const dim = interpolate(frame, [at[0] + 3, at[0] + 22], [0, 1], clamp);

  // ── ghost swarm round the story star ───────────────────────────────────────
  const ghostIn = springAt(frame, fps, "TACTILE_WEIGHT", L(W2.theOne) - 14);
  const ghostOut = interpolate(frame, [L(W2.around), L(W2.aroundEnd)], [1, 0], clamp);
  const ghost = ghostIn * ghostOut;

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { x: 0, y: 0, roll: 0 } },
    { frame: L(W2.searched), value: { x: -14, y: 6, roll: -0.8 } },
    { frame: L(W2.seven), value: { x: 0, y: 0, roll: 0 } },
  ]);
  const roll = cam.roll + 0.4 * breathe(frame, fps, 7, "s04roll");
  const telAngle = -32 + 2 * Math.sin(frame / 90) + (1 - open) * 4;

  const skyT = (children: React.ReactNode) => (
    <div style={{ position: "absolute", inset: 0, transform: `scale(${skyS})`, transformOrigin: `${C.x}px ${C.y}px` }}>{children}</div>
  );

  return (
    <TactileStage mode="labViolet" camera={{ x: cam.x, y: cam.y, push: 0, roll }} baseColor="#05040F" palette={{ shadow: "#1E0C66", accents: ["#2FE8F5", "#FF8A3A", "#B3A4F5"] }} vignette={0.4}>
      <DepthLayer depth="farSky" parallax={0.2}>
        <div style={{ position: "absolute", inset: 0, background: "#05040F" }} />
        {skyT(
          <>
            <Starfield count={260} seed="s03real" colors={["#FFFDF6", "#E4DEFF", "#FFE9D6"]} />
            <BandGlow opacity={density} />
            <SurveySky frame={frame} fps={fps} sweepX={sweepX} dim={dim} density={density} lit={lit} />
            <CandidateGlows frame={frame} at={at} lit={lit} />
            <GhostSwarm x={C.x} y={C.y} frame={frame} o={ghost} />
            {sweepX !== null ? (
              <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
                <rect x={sweepX - 40} y={-200} width={40} height={1400} fill="url(#sweep-g)" />
                <defs>
                  <linearGradient id="sweep-g" x1="0" x2="1">
                    <stop offset="0" stopColor="#2FE8F5" stopOpacity={0} />
                    <stop offset="1" stopColor="#2FE8F5" stopOpacity={0.35} />
                  </linearGradient>
                </defs>
                <rect x={sweepX - 3} y={-200} width={6} height={1400} rx={3} fill="#A8FFF8" opacity={0.9} />
              </svg>
            ) : null}
            <StoryOrbDot x={C.x} y={C.y} t={morph} />
          </>,
        )}
      </DepthLayer>

      <DepthLayer depth="foreground" parallax={0.4}>
        <div style={{ position: "absolute", inset: 0, transform: `scale(${domeS})`, transformOrigin: `${C.x}px ${C.y}px` }}>
          <DomeInterior open={open} frame={frame} />
          <Telescope angle={telAngle} frame={frame} drop={(1 - reveal) * 700} />
        </div>
      </DepthLayer>

      <DepthLayer depth="overlayFx" parallax={0}>
        <KineticWrapper delay={L(W2.y2024)} exitAt={L(W2.that) + 20} preset="HEAVY_SLAM" style={{ left: 110, top: 92 }} origin="50% 50%">
          <Chip text="2024" color="#FFC93A" bg="rgba(30,12,102,0.88)" size={46} />
        </KineticWrapper>
        <KineticWrapper delay={L(W2.searched)} exitAt={L(W2.that) + 26} preset="SNAPPY_POP" emphasizeAt={[scanEnd - 6]} style={{ left: 1360, top: 92 }} origin="50% 50%">
          <Chip text={`${fmt(count)} stars`} color="#A8FFF8" bg="rgba(30,12,102,0.88)" size={40} style={{ minWidth: 470, textAlign: "center" }} />
        </KineticWrapper>
        <KineticWrapper delay={L(W2.seven) - 2} exitAt={L(W2.that) + 32} preset="HEAVY_SLAM" impacts={[L(W2.seven) + 14]} style={{ left: 1500, top: 196 }} origin="50% 50%">
          <Chip text="7 found" color="#FFB27A" bg="rgba(30,12,102,0.88)" size={40} />
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
