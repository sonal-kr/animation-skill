/**
 * S11 · Surround the Star (global 7716–8306, offset 7716)
 * voidNight, solar-gold shift · orbital wide (tilted rings, slow orbit drift, pull-out).
 * Opens inside the pencil star from S10: a real sun-like star with the paper's dashed ring as a ghost.
 * "surround that star with collectors": ring by ring, gold collectors fly in and lock into orbit.
 * "all that captured energy": light spokes, panels light up, the star dims. "come back out": warm wisps
 * leave every collector. "warm, infrared glow": the Part 3 heat code sweeps out from the star and the
 * whole swarm becomes one warm infrared ball → matchMorph into the star on a 1937 book cover (S12).
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, springAt, springTrack, breathe } from "../../../components/hybrid-kit";
import { Starfield, Chip } from "../props/space";
import { ThermalDefs } from "../props/thermal";
import { SUN, RINGS, collectors, Panel, SunStar, Spokes, SwarmHeat, Wisps } from "../props/swarm";
import { P4, W4 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const FILTER = "s11-heat";
const END_PUSH = -0.06;
const BALL_R = 430 * Math.exp(END_PUSH * 0.9);
const circle = (x: number, y: number, r: number) => `M ${x - r} ${y} A ${r} ${r} 0 1 0 ${x + r} ${y} A ${r} ${r} 0 1 0 ${x - r} ${y} Z`;
/** the infrared ball as the scene ends (morph source) */
export const S11_BALL_PATH = circle(SUN.x, SUN.y, BALL_R);

export const S11SurroundTheStar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P4.S11.offset;
  const L = (gf: number) => gf - o;
  const prog = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { push: 0.42, y: 0 } },
    { frame: L(W4.surround) - 14, value: { push: 0.16, y: 10 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.and), value: { push: 0.04, y: 0 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.warm) - 6, value: { push: END_PUSH, y: 0 }, preset: "TACTILE_WEIGHT" },
  ]);

  // ring by ring, each collector on its own spring (3–5 frame cascade between rings)
  const t0 = L(W4.surround) - 4;
  const arrive = (ri: number, k: number) => springAt(frame, fps, "SNAPPY_POP", t0 + ri * 4 + Math.floor((k / RINGS[ri].n) * 16));
  const cs = collectors(frame, arrive, frame / 140);
  const ringLit = RINGS.map((_, ri) => prog(L(W4.captured) - 12 + ri * 3, L(W4.captured) + 2 + ri * 3));
  const ghost = interpolate(frame, [0, 12, L(W4.surround) + 10, L(W4.collectors)], [0.4, 0.7, 0.7, 0], clamp);
  const vis = 1 - 0.62 * prog(L(W4.and), L(W4.energy2) + 30);
  const spokes = interpolate(frame, [L(W4.and), L(W4.and) + 16, L(W4.come), L(W4.come) + 20], [0, 1, 1, 0], clamp);
  const wisps = interpolate(frame, [L(W4.come) - 4, L(W4.come) + 16, L(W4.warm) + 30], [0, 1, 0.35], clamp);

  // infrared sweep
  const rev = springAt(frame, fps, "TACTILE_WEIGHT", L(W4.warm) - 6);
  const revR = Math.min(1.05, rev) * 1250;
  const glow = prog(L(W4.infrared), L(W4.glow) + 10);
  const pulse = interpolate(frame, [L(W4.glow), L(W4.glow) + 12, L(W4.glow) + 50], [0, 1, 0.3], clamp);
  const S = Math.exp(cam.push * 0.9);

  const back = cs.filter((c) => !c.front);
  const front = cs.filter((c) => c.front);
  const po = (c: (typeof cs)[number]) => Math.min(1, arrive(c.ring, c.k) * 3);

  return (
    <TactileStage mode="voidNight" camera={{ x: 0, y: cam.y, push: cam.push, roll: 0.3 * breathe(frame, fps, 9, "s11roll") }} baseColor="#07051A" palette={{ shadow: "#05030F", accents: ["#FFC75A", "#FF9A3A", "#8FD3FF"] }} vignette={0.5}>
      <ThermalDefs id={FILTER} />
      <DepthLayer depth="farSky" parallax={0.25}>
        <Starfield count={190} seed="s11" colors={["#FFF6E2", "#E4DEFF", "#FFE0B0"]} />
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <circle cx={SUN.x} cy={SUN.y} r={340} fill="none" stroke="#E9D8B0" strokeWidth={6} strokeDasharray="30 22" strokeLinecap="round" opacity={ghost} transform={`rotate(${frame * 0.1} ${SUN.x} ${SUN.y})`} />
        </svg>
        <Spokes frame={frame} o={spokes * 0.8} />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {back.map((c, i) => (
            <Panel key={i} c={c} lit={ringLit[c.ring]} o={po(c)} />
          ))}
        </svg>
        <SunStar frame={frame} vis={vis} />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {front.map((c, i) => (
            <Panel key={i} c={c} lit={ringLit[c.ring]} o={po(c)} />
          ))}
        </svg>
        <Wisps cs={cs} frame={frame} o={wisps} />
      </DepthLayer>
      {rev > 0.001 ? (
        <DepthLayer depth="subject" parallax={1} style={{ filter: `url(#${FILTER})`, clipPath: `circle(${revR}px at ${SUN.x}px ${SUN.y}px)` }}>
          <SwarmHeat cs={cs} glow={glow} pulse={pulse} />
        </DepthLayer>
      ) : null}
      <DepthLayer depth="overlayFx" parallax={0}>
        {rev > 0.001 && rev < 1.02 ? (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
            <circle cx={SUN.x} cy={SUN.y} r={revR * S} fill="none" stroke="#FFC75A" strokeWidth={8} opacity={0.8 * (1 - Math.min(1, rev))} />
          </svg>
        ) : null}
        <KineticWrapper delay={L(W4.collectors) - 2} exitAt={L(W4.come) - 6} preset="SNAPPY_POP" style={{ left: 0, width: 1920, top: 930, display: "flex", justifyContent: "center" }} origin="50% 100%">
          <Chip text="Collectors" color="#FFE27A" bg="rgba(7,5,26,0.86)" size={32} />
        </KineticWrapper>
        <KineticWrapper delay={L(W4.warm) + 4} preset="HEAVY_SLAM" emphasizeAt={[L(W4.glow)]} style={{ left: 0, width: 1920, top: 930, display: "flex", justifyContent: "center" }} origin="50% 100%">
          <Chip text="Warm infrared glow" color="#FFC75A" bg="rgba(8,3,28,0.9)" size={34} />
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
