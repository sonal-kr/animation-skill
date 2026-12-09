/**
 * S19 tail + S20 · Raw Material (global 14431–15040)
 * S19 tail: Part 6's last shot keeps running for a beat, then zDive through her window into the red star.
 * S20 · voidNight (crimson) · emerge from the star → orbital survey wide → push onto the small rocky planet.
 * Her solar system in 3/4 perspective (the same red dwarf, her seven gold mirrors, home world, belt, ringed
 * gas giant). "Look around your solar system": her survey reticle hops — gas giant (just gas), home (no!) —
 * "for raw material" (header chip). "You spot a small rocky planet close to your star": the reticle locks
 * gold on the innermost planet, the camera pushes in until the star's limb fills the left third; small ✓
 * rocky ✓ close ✓ tick in. "You take it apart": her exploded-view plan lifts off the planet — cut lines draw,
 * six wedges spring apart round a gold iron core. Exit: whip(up) to the outside of her window.
 */
import React from "react";
import { interpolate, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, springAt, springTrack, breathe, rgba } from "../../../components/hybrid-kit";
import { Starfield, Chip, RedDwarf } from "../props/space";
import { GasGiant, Rocky, AsteroidBelt } from "../props/system";
import { Atmosphere } from "../props/homeworld";
import { ForgePlanet, ExplodedPlan, Reticle, MirrorOrbit } from "../props/forge";
import { S19MeAgain } from "./S19-MeAgain";
import { P6, P7, W7 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** S19 keeps running past its own end (same component, time continues) */
export const S19Tail: React.FC = () => (
  <Sequence from={-P6.S19.duration} name="S19-continued">
    <S19MeAgain />
  </Sequence>
);
/** the red star in her window at the end of S19 (screen) — the dive aims into it */
export const S19T_FOCUS = { x: 1130 / 1920, y: 431 / 1080 };

// ── world (stage coords at z = 1) ────────────────────────────────────────────
export const STAR7 = { x: 760, y: 560, r: 92 };
const FLAT = 0.3;
const orbit = (rx: number, a: number) => ({ x: STAR7.x + Math.cos(a) * rx, y: STAR7.y + Math.sin(a) * rx * FLAT });
export const ROCKY = { ...orbit(215, 0.5), r: 20 };
const HOME = { ...orbit(470, 3.5), r: 36 };
const GIANT = { ...orbit(930, -0.25), r: 70 };
const ORBITS = [215, 310, 470, 930];

const o = P7.S20.offset;
const L = (g: number) => g - o;
const K = (z: number, cx: number, cy: number) => ({ lz: Math.log(z), cx, cy });
const T_SPOT = L(W7.spot) - 4;
const CAM_KEYS = [
  { frame: 0, value: K(1.9, STAR7.x, STAR7.y) },
  { frame: 6, value: K(1, 980, 548), preset: "TACTILE_WEIGHT" as const },
  { frame: T_SPOT, value: K(5.5, 920, ROCKY.y - 4), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W7.take) - 10, value: K(4.6, 935, ROCKY.y - 6), preset: "TACTILE_WEIGHT" as const },
];
const camAt = (frame: number) => {
  const c = springTrack(frame, 60, CAM_KEYS);
  return { z: Math.exp(c.lz), cx: c.cx, cy: c.cy };
};

export const S20RawMaterial: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);

  const c = camAt(frame);
  const z = c.z;
  const cx = c.cx + (6 / z) * breathe(frame, fps, 6, "s20x");
  const cy = c.cy + (4 / z) * breathe(frame, fps, 7, "s20y");
  const S = (p: { x: number; y: number }) => ({ x: 960 + z * (p.x - cx), y: 540 + z * (p.y - cy) });

  // ── survey reticle: hop gas giant → home → rocky (lock) ──────────────────
  const T_GIANT = L(W7.solar) + 4;
  const T_HOME = L(W7.raw) + 10;
  const target = (p: { x: number; y: number; r: number }) => ({ ...S(p), size: p.r * z + 26 });
  const tg = target(GIANT);
  const th = target(HOME);
  const tr = target(ROCKY);
  const hop = springTrack(frame, fps, [
    { frame: 0, value: { x: tg.x, y: tg.y, size: tg.size } },
    { frame: T_HOME, value: { x: th.x, y: th.y, size: th.size }, preset: "SNAPPY_POP" },
    { frame: T_SPOT - 10, value: { x: tr.x, y: tr.y, size: tr.size }, preset: "SNAPPY_POP" },
  ]);
  // once locked, follow the planet exactly
  const follow = prog(T_SPOT + 4, T_SPOT + 20);
  const ret = { x: hop.x + (tr.x - hop.x) * follow, y: hop.y + (tr.y - hop.y) * follow, size: hop.size + (tr.size - hop.size) * follow };
  const retO = prog(T_GIANT - 6, T_GIANT + 4) * (1 - prog(L(W7.take) - 14, L(W7.take)));
  const lock = prog(L(W7.spot), L(W7.spot) + 18);

  // ── the plan ──────────────────────────────────────────────────────────────
  const planO = prog(L(W7.take) - 8, L(W7.take) + 8);
  const cut = prog(L(W7.take), L(W7.apart) - 2);
  const apart = Math.max(0, springAt(frame, fps, "HEAVY_SLAM", L(W7.apart) - 4));
  const realDim = 1 - 0.6 * planO;

  const rs = S(ROCKY);
  const rR = ROCKY.r * z;

  return (
    <TactileStage mode="voidNight" camera={{ x: 0, y: 0, push: 0, roll: 0.25 * breathe(frame, fps, 9, "s20roll") }} baseColor="#0B0418" palette={{ shadow: "#05020C", accents: ["#FF6A3A", "#2FD5C8", "#FFE36A"] }} vignette={0.5}>
      <DepthLayer depth="farSky" parallax={0}>
        <Starfield count={200} seed="s20" opacity={0.85} colors={["#FFE9F2", "#FFC9B0", "#C9A8FF"]} />
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at ${(S(STAR7).x / 1920) * 100}% ${(S(STAR7).y / 1080) * 100}%, ${rgba("#8A1A3A", 0.45)} 0%, ${rgba("#3A0A30", 0.25)} 35%, transparent 70%)` }} />
      </DepthLayer>
      <DepthLayer depth="subject" parallax={0}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: `translate(${960 - z * cx}px, ${540 - z * cy}px) scale(${z})` }}>
          {/* orbit lines */}
          <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            {ORBITS.map((rx, i) => (
              <ellipse key={i} cx={STAR7.x} cy={STAR7.y} rx={rx} ry={rx * FLAT} fill="none" stroke={rgba(i === 0 ? "#FFB27A" : "#C9A8FF", i === 0 ? 0.35 + 0.35 * lock : 0.22)} strokeWidth={1.6 / Math.sqrt(z)} strokeDasharray={i === 1 ? `${6 / z} ${5 / z}` : undefined} />
            ))}
          </svg>
          <AsteroidBelt c={STAR7} rx={640} flatten={FLAT} frame={frame} count={130} width={18} scale={0.8} />
          <MirrorOrbit c={STAR7} rx={310} flatten={FLAT} frame={frame} front={false} />
          {/* home world: teal oceans, violet land, city lights on its night side */}
          <Rocky x={HOME.x} y={HOME.y} r={HOME.r} base="#2F8FB0" lightFrom={STAR7} craters={0} id="s20home" />
          <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <ellipse cx={HOME.x - 8} cy={HOME.y - 6} rx={14} ry={9} fill="#6A3BA8" opacity={0.75} />
            <ellipse cx={HOME.x + 10} cy={HOME.y + 12} rx={11} ry={6} fill="#6A3BA8" opacity={0.7} />
            {Array.from({ length: 9 }, (_, i) => (
              <circle key={i} cx={HOME.x - 22 + rand9(i, 0) * 18} cy={HOME.y - 14 + rand9(i, 1) * 28} r={1.4} fill="#7FF5EA" opacity={0.8} />
            ))}
          </svg>
          <Atmosphere x={HOME.x} y={HOME.y} r={HOME.r} opacity={0.6} />
          <GasGiant x={GIANT.x} y={GIANT.y} r={GIANT.r} frame={frame} lightFrom={STAR7} id="s20gg" />
          <RedDwarf x={STAR7.x} y={STAR7.y} r={STAR7.r} id="s20rd" />
          <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <ForgePlanet x={ROCKY.x} y={ROCKY.y} r={ROCKY.r} lightFrom={STAR7} frame={frame} id="s20fp" dim={realDim} />
            <ExplodedPlan x={ROCKY.x} y={ROCKY.y} r={ROCKY.r} o={planO} cut={cut} apart={apart} frame={frame} />
          </svg>
          <MirrorOrbit c={STAR7} rx={310} flatten={FLAT} frame={frame} front />
        </div>
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <Reticle x={ret.x} y={ret.y} size={ret.size} o={retO} lock={lock} frame={frame} />
        {/* gas giant: no */}
        <KineticWrapper delay={T_GIANT + 10} exitAt={T_HOME - 4} preset="SNAPPY_POP" style={{ left: tg.x - 120, top: tg.y + tg.size + 18 }} origin="50% 0%" from={{ x: 0, y: -20 }}>
          <Chip text="✗ just gas" size={30} color="#FFF3F8" bg="#E2368F" />
        </KineticWrapper>
        <KineticWrapper delay={L(W7.raw) - 4} exitAt={T_SPOT + 30} preset="HEAVY_SLAM" style={{ left: 90, top: 84 }} origin="0% 50%" from={{ x: -40, y: 0 }}>
          <Chip text="need: raw material" size={40} color="#2A0E44" bg="#FFB45A" />
        </KineticWrapper>
        <KineticWrapper delay={T_HOME + 12} exitAt={T_SPOT - 12} preset="SNAPPY_POP" style={{ left: th.x - 104, top: th.y + th.size + 18 }} origin="50% 0%" from={{ x: 0, y: -20 }}>
          <Chip text="✗ that's home" size={30} color="#FFF3F8" bg="#E2368F" />
        </KineticWrapper>
        {/* the rocky planet: small ✓ rocky ✓ close ✓ */}
        {[
          { at: L(W7.small) - 2, text: "small ✓" },
          { at: L(W7.rocky) - 2, text: "rocky ✓" },
          { at: L(W7.close) - 2, text: "close to the star ✓" },
        ].map((t, i) => (
          <KineticWrapper key={i} delay={t.at} exitAt={L(W7.take) - 6} preset="SNAPPY_POP" style={{ left: 1390, top: 380 + i * 82 }} origin="0% 50%" from={{ x: -30, y: 0 }}>
            <Chip text={t.text} size={36} color="#2A0E44" bg={i === 2 ? "#FFE36A" : "#7FF5EA"} />
          </KineticWrapper>
        ))}
        <KineticWrapper delay={L(W7.apart) + 8} preset="HEAVY_SLAM" style={{ left: rs.x - 170, top: Math.min(930, rs.y + rR * 2.35 + 10) }} origin="50% 0%" from={{ x: 0, y: 30 }}>
          <Chip text="the plan: take it apart" size={38} color="#2A0E44" bg="#7FF5EA" />
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};

const rand9 = (i: number, k: number) => {
  const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return s - Math.floor(s);
};
