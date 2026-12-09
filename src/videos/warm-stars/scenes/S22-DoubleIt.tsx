/**
 * S22 · Double It (global 15250–16156, offset 15250)
 * lavaHeat (dark forge) · surface side-view, tracking right along a production line → stepped log
 * pull-back to orbit (planet → planet + star + band).
 * Out of the planet in her glass: its surface, under a huge red sun. "Robots mine it": little robots haul
 * glowing ore from a drill pit to a factory dome; "build mirrors": a folded gold mirror rides a launch rail
 * and is flung to orbit; "then build more robots": the hatch pops out a new robot, which rolls off and pops
 * up a second factory, "that build more mirrors". "Every few years the fleet doubles": pull back, 2 → 4 → 8
 * domes along the curve. "Start with one factory": the planet whole, every light dims but the first.
 * "Double it 40 times": a 40-tick bar races, the lights multiply over the face, the planet is eaten away
 * while a stream of mirrors spirals into a gold band round the star. "Over a trillion": 1,099,511,627,776.
 * Exit: matchMorph(the star → the same star, centred, in S23).
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, Glow, springAt, springTrack, breathe, rgba } from "../../../components/hybrid-kit";
import { Starfield, Chip, RedDwarf, FONT } from "../props/space";
import { ForgePlanet } from "../props/forge";
import { PLANET, STAR22, LIGHT_SLOTS, onSurface, Robot, Factory, LaunchRail, MirrorShot, MinePit, Regolith, FactoryLights, MirrorBand, MirrorStream } from "../props/factory";
import { P7, W7 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const o = P7.S22.offset;
const L = (g: number) => g - o;
const K = (z: number, cx: number, cy: number) => ({ lz: Math.log(z), cx, cy });
const CAM_KEYS = [
  { frame: 0, value: K(9, 1098, -197) },
  { frame: L(W7.then), value: K(8, 1116, -196), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W7.every) - 6, value: K(3.1, 1104, -128), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W7.start) - 12, value: K(1.45, 1090, -10), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W7.double) - 6, value: K(0.45, 560, 30), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W7.over), value: K(0.52, 430, 20), preset: "TACTILE_WEIGHT" as const },
];
const camAt = (frame: number) => {
  const c = springTrack(frame, 60, CAM_KEYS);
  return { z: Math.exp(c.lz), cx: c.cx, cy: c.cy };
};
/** the star on screen when the morph starts */
export const S22_STAR_PATH = (() => {
  const c = camAt(P7.S22.duration - P7.S22.out);
  const x = 960 + c.z * (STAR22.x - c.cx);
  const y = 540 + c.z * (STAR22.y - c.cy);
  const r = STAR22.r * c.z;
  return `M ${x - r} ${y} A ${r} ${r} 0 1 0 ${x + r} ${y} A ${r} ${r} 0 1 0 ${x - r} ${y} Z`;
})();

/** factory sites (dx along the surface from the top) in the order they appear */
const SITES = [0, 46, -72, 104, -150, 168, -118, 136];
const T_K0 = L(W7.double) + 4;
const T_K1 = L(W7.timesEnd) + 22;
const fmt = (n: number) => n.toLocaleString("en-US");

export const S22DoubleIt: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = (at: number, p: "HEAVY_SLAM" | "SNAPPY_POP" | "TACTILE_WEIGHT" = "HEAVY_SLAM") => (frame < at ? 0 : springAt(frame, fps, p, at));
  const prog = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);

  const c = camAt(frame);
  const z = c.z;
  const cx = c.cx + (5 / z) * breathe(frame, fps, 6, "s22x");
  const cy = c.cy + (3 / z) * breathe(frame, fps, 7, "s22y");
  const S = (p: { x: number; y: number }) => ({ x: 960 + z * (p.x - cx), y: 540 + z * (p.y - cy) });

  // ── the line ─────────────────────────────────────────────────────────────
  const T_R2 = L(W7.build2) + 2; // new robot out of the hatch
  const hatch1 = prog(T_R2 - 12, T_R2) * (1 - prog(T_R2 + 26, T_R2 + 40));
  const r2x = interpolate(frame, [T_R2 + 4, L(W7.build3) - 12], [6, 38], { ...clamp, easing: (t) => t * t * (3 - 2 * t) });
  const r2o = prog(T_R2 - 2, T_R2 + 6);
  const T_F2 = L(W7.build3) - 10;
  const sitePop = [1, pop(T_F2), pop(L(W7.fleet) + 8), pop(L(W7.fleet) + 16), pop(L(W7.doubles) + 14), pop(L(W7.doubles) + 20), pop(L(W7.doubles) + 26), pop(L(W7.doubles) + 32)];
  const railPop = [1, pop(T_F2 + 12, "SNAPPY_POP"), ...sitePop.slice(2)];
  const shots = [
    { site: 0, at: L(W7.mirrors) - 6 },
    { site: 0, at: L(W7.then) + 4 },
    { site: 1, at: L(W7.moreMirrors) - 4 },
    { site: 0, at: L(W7.moreMirrors) + 18 },
    { site: 1, at: L(W7.every) + 4 },
    { site: 0, at: L(W7.every) + 20 },
  ];
  const diorama = 1 - prog(L(W7.start) - 40, L(W7.start) - 4);

  // ── the 40 doublings ─────────────────────────────────────────────────────
  const kf = 40 * Math.pow(interpolate(frame, [T_K0, T_K1], [0, 1], clamp), 1.7);
  const k = Math.floor(kf);
  const counting = frame >= T_K0;
  const eaten = interpolate(kf, [22, 40], [0, 1], clamp);
  const rr = PLANET.r * Math.pow(1 - eaten, 0.6);
  const lightsN = counting ? Math.pow(2, Math.min(k, 12)) : frame > L(W7.start) - 30 ? 8 : 0;
  const firstOnly = prog(L(W7.one) - 10, L(W7.one) + 6) * (1 - prog(T_K0, T_K0 + 6));
  const band = interpolate(kf, [16, 40], [0, 1], clamp);
  const stream = prog(T_K0 + 30, T_K0 + 60) * (1 - prog(L(W7.trillion), L(W7.trillionEnd) + 20));
  const skyO = interpolate(z, [2.2, 4.5], [0, 1], clamp);
  const ps = S(PLANET);

  return (
    <TactileStage mode="lavaHeat" camera={{ x: 0, y: 0, push: 0, roll: 0.25 * breathe(frame, fps, 9, "s22roll") }} baseColor="#14040E" palette={{ shadow: "#0A0208", accents: ["#FFE36A", "#2FD5C8", "#FF8A2A"] }} vignette={0.5}>
      <DepthLayer depth="farSky" parallax={0}>
        <Starfield count={170} seed="s22" opacity={0.8 * (1 - skyO * 0.7)} colors={["#FFE9F2", "#FFC9B0", "#C9A8FF"]} />
        {/* the huge red sun in this planet's sky (close-up only) */}
        <div style={{ position: "absolute", inset: 0, opacity: skyO, background: "linear-gradient(180deg, #3A0A22 0%, #6A1830 55%, #A8303A 100%)" }} />
        {skyO > 0.01 ? (
          <div style={{ position: "absolute", inset: 0, opacity: skyO }}>
            <Glow x={330} y={250} radius={300} color="#E3164E" core="#FFB27A" intensity={0.7} halo={2.2} />
            <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
              <circle cx={330} cy={250} r={290} fill="#FF6A3A" />
              <circle cx={300} cy={220} r={210} fill="#FF8A4A" opacity={0.6} />
              <circle cx={330} cy={250} r={286} fill="none" stroke="#FFB27A" strokeWidth={10} opacity={0.5} />
            </svg>
          </div>
        ) : null}
      </DepthLayer>
      <DepthLayer depth="subject" parallax={0}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: `translate(${960 - z * cx}px, ${540 - z * cy}px) scale(${z})` }}>
          <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <MirrorBand fill={band} frame={frame} front={false} />
          </svg>
          <RedDwarf x={STAR22.x} y={STAR22.y} r={STAR22.r} id="s22rd" />
          <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <MirrorStream o={stream} frame={frame} rr={rr} />
            {rr > 1 ? <ForgePlanet x={PLANET.x} y={PLANET.y} r={rr} lightFrom={STAR22} frame={frame} id="s22fp" /> : null}
            {rr > 1 && lightsN > 0 ? (
              <g opacity={prog(L(W7.start) - 40, L(W7.start) - 10)}>
                <g opacity={1 - firstOnly * 0.85}>
                  <FactoryLights n={lightsN} rr={rr} frame={frame} />
                </g>
                {firstOnly > 0.02 ? (
                  <g opacity={firstOnly}>
                    <circle cx={PLANET.x + LIGHT_SLOTS[0].x * rr} cy={PLANET.y + LIGHT_SLOTS[0].y * rr} r={4} fill="#FFE36A" />
                    <circle cx={PLANET.x + LIGHT_SLOTS[0].x * rr} cy={PLANET.y + LIGHT_SLOTS[0].y * rr} r={16 + 4 * Math.sin(frame / 6)} fill="none" stroke="#FFE36A" strokeWidth={3} />
                  </g>
                ) : null}
              </g>
            ) : null}
            {diorama > 0.01 ? (
              <g opacity={diorama}>
                <Regolith dx0={-230} dx1={230} />
                <MinePit dx={-36} frame={frame} drill={prog(L(W7.mine) - 20, L(W7.mine))} />
                {SITES.map((dx, i) => (
                  <React.Fragment key={i}>
                    <LaunchRail dx={dx + 13} pop={Math.min(1.1, railPop[i])} />
                    <Factory dx={dx} pop={Math.min(1.1, sitePop[i])} hatch={i === 0 ? hatch1 : 0} frame={frame} seed={i} />
                  </React.Fragment>
                ))}
                {shots.map((s, i) => (
                  <MirrorShot key={i} dx={SITES[s.site] + 13} t={(frame - s.at) / 22} />
                ))}
                {/* three haulers shuttle between the pit and the factory */}
                {[0, 1, 2].map((i) => {
                  const T = 120;
                  const ph = ((frame + i * 40) % T) / T;
                  const goingRight = ph < 0.5;
                  const u = goingRight ? ph * 2 : 2 - ph * 2;
                  const dx = -28 + u * 18;
                  const p = onSurface(dx);
                  const enter = pop(L(W7.robots) - 16 + i * 8, "SNAPPY_POP");
                  return <Robot key={i} x={p.x} y={p.y} rot={p.rot} s={Math.min(1.1, enter)} ore={goingRight ? 1 : 0} dir={goingRight ? 1 : -1} frame={frame} seed={i} />;
                })}
                {/* the new robot: out of the hatch, rolls right, builds factory 2 */}
                {r2o > 0.01 ? (() => {
                  const p = onSurface(r2x);
                  const s = Math.min(1.15, frame < T_R2 ? 0 : springAt(frame, fps, "ELASTIC_SQUASH", T_R2));
                  return <Robot x={p.x} y={p.y} rot={p.rot} s={s} dir={1} frame={frame} seed={7} />;
                })() : null}
              </g>
            ) : null}
          </svg>
          <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <MirrorBand fill={band} frame={frame} front />
          </svg>
        </div>
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <KineticWrapper delay={L(W7.robots) + 8} exitAt={L(W7.then) - 10} preset="SNAPPY_POP" style={{ left: 1290, top: 170 }} origin="0% 50%" from={{ x: -30, y: 0 }}>
          <Chip text="robots mine it" size={34} color="#2A0E44" bg="#B3A4F5" />
        </KineticWrapper>
        <KineticWrapper delay={L(W7.mirrors) - 2} exitAt={L(W7.then) - 10} preset="SNAPPY_POP" style={{ left: 1290, top: 246 }} origin="0% 50%" from={{ x: -30, y: 0 }}>
          <Chip text="→ mirrors" size={34} color="#2A0E44" bg="#FFE36A" />
        </KineticWrapper>
        <KineticWrapper delay={L(W7.moreRobots) - 2} exitAt={L(W7.every) - 10} preset="SNAPPY_POP" style={{ left: 1290, top: 170 }} origin="0% 50%" from={{ x: -30, y: 0 }}>
          <Chip text="→ more robots" size={34} color="#2A0E44" bg="#B3A4F5" />
        </KineticWrapper>
        <KineticWrapper delay={L(W7.moreMirrors) - 2} exitAt={L(W7.every) - 10} preset="SNAPPY_POP" style={{ left: 1290, top: 246 }} origin="0% 50%" from={{ x: -30, y: 0 }}>
          <Chip text="→ more mirrors" size={34} color="#2A0E44" bg="#FFE36A" />
        </KineticWrapper>
        <KineticWrapper delay={L(W7.every) + 2} exitAt={L(W7.start) - 8} preset="HEAVY_SLAM" style={{ left: 720, top: 96 }} origin="50% 50%" from={{ x: 0, y: -30 }}>
          <Chip text="every few years: fleet × 2" size={40} color="#2A0E44" bg="#FFB45A" />
        </KineticWrapper>
        {frame > L(W7.one) - 12 && frame < T_K0 + 4 ? (
          <KineticWrapper delay={L(W7.one) - 6} exitAt={T_K0} preset="SNAPPY_POP" style={{ left: ps.x - 120, top: ps.y - rr * z - 96 }} origin="50% 100%" from={{ x: 0, y: -20 }}>
            <Chip text="1 factory" size={34} color="#2A0E44" bg="#FFE36A" />
          </KineticWrapper>
        ) : null}
        {counting ? (
          <div style={{ position: "absolute", left: 0, top: 0, width: 1920, opacity: prog(T_K0 - 4, T_K0 + 8) }}>
            <div style={{ position: "absolute", left: 470, top: 96, fontFamily: FONT, fontWeight: 900, fontSize: 30, color: "#FFE9D6", letterSpacing: "0.08em" }}>× 2</div>
            {Array.from({ length: 40 }, (_, i) => {
              const on = kf >= i + 1 ? 1 : Math.max(0, kf - i);
              return <div key={i} style={{ position: "absolute", left: 540 + i * 22, top: 100, width: 16, height: 30, borderRadius: 8, background: on > 0.5 ? "#FFE36A" : rgba("#FFE9D6", 0.18), transform: `scaleY(${0.7 + 0.3 * on})` }} />;
            })}
            <div style={{ position: "absolute", left: 1430, top: 96, fontFamily: FONT, fontWeight: 900, fontSize: 30, color: "#FFE36A" }}>{Math.min(40, k)}</div>
            <div style={{ position: "absolute", left: 0, width: 1920, top: 150, display: "flex", justifyContent: "center" }}>
              <Chip text={fmt(Math.pow(2, Math.min(40, k)))} size={58} color="#2A0E44" bg="#FFE36A" />
            </div>
          </div>
        ) : null}
        <KineticWrapper delay={L(W7.trillion) - 4} exitAt={P7.S22.duration - P7.S22.out + 6} preset="HEAVY_SLAM" style={{ left: 0, width: 1920, top: 900, display: "flex", justifyContent: "center" }} origin="50% 50%" from={{ x: 0, y: 40 }}>
          <Chip text="over a trillion" size={56} color="#FFF3F8" bg="#E2368F" />
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
