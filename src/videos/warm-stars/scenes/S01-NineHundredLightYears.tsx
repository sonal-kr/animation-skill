/**
 * S01 · Nine Hundred Light-Years (global 0–1005, offset 0)
 * voidNight, ember shift · dolly-through · exits by Z-dive into the launch-site beacon.
 * Earth pulls away → camera swings onto a light road → red dwarf slams in → push onto the
 * home world's night side → the energy gauge's "need" fill bursts its cap.
 */
import React from "react";
import { interpolate, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, ImpactBurst, Glow, springAt, springTrack, impactReaction, breathe, rand } from "../../../components/hybrid-kit";
import { Starfield, EarthMarble, RedDwarf, LightRoad, Chip } from "../props/space";
import { EnergyGauge } from "../props/planet";
import { HomeWorld3D, Atmosphere } from "../props/homeworld";
import { SystemExtras } from "../props/systemS01";
import { W, P1 } from "../cues";

const VP = { x: 1240, y: 470 }; // where the red star appears
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const S01NineHundredLightYears: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P1.S01.offset;
  const L = (g: number) => g - o;

  // ── camera: gentle drift, then the long push into the beacon ─────────────────
  const BEACON = { x: 575, y: 622 };
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { x: 0, y: 0, push: 0.06, roll: 0 } },
    { frame: L(W.notOnEarth), value: { x: 0, y: 0, push: -0.04, roll: -1.5 } },
    { frame: L(W.onAWorld), value: { x: 40, y: -10, push: 0.02, roll: 0 } },
    { frame: L(W.yourPeople), value: { x: 0, y: 0, push: 0.04, roll: 0.6 } },
    { frame: 900, value: { x: BEACON.x - 960, y: BEACON.y - 540, push: 0.62, roll: 0 } },
  ]);

  // ── phase A: Earth pulls away ────────────────────────────────────────────────
  const pull = springAt(frame, fps, "TACTILE_WEIGHT", L(W.notOnEarth));
  const earthR = lerp(interpolate(frame, [0, L(W.notOnEarth)], [285, 250], clamp), 7, pull);
  const swing = springAt(frame, fps, "TACTILE_WEIGHT", 196);
  const warpIn = interpolate(frame, [L(W.notOnEarth), 150, 196, 214], [0, 1, 0.7, 0], clamp);
  const warpOut = interpolate(frame, [200, 232, 360, 405], [0, 1, 1, 0], clamp);

  // ── phase B: light road + counter ────────────────────────────────────────────
  const roadOpacity = swing * interpolate(frame, [380, 432], [1, 0], clamp);
  const travel = Math.max(0, frame - 196) * 0.014 * interpolate(frame, [330, 420], [1, 0.25], clamp);
  const count = Math.round(900 * Easing.out(Easing.cubic)(interpolate(frame, [L(W.nine), L(W.nine) + 84], [0, 1], clamp)));

  // ── phase C: the red dwarf, then the orbit ───────────────────────────────────
  const arrive = springAt(frame, fps, "HEAVY_SLAM", L(W.onAWorld));
  const smallK = springAt(frame, fps, "SNAPPY_POP", L(W.small));
  const dimK = springAt(frame, fps, "TACTILE_WEIGHT", L(W.dim));
  const redK = springAt(frame, fps, "TACTILE_WEIGHT", L(W.red));
  const push = springAt(frame, fps, "TACTILE_WEIGHT", L(W.yourPeople));
  const starR = 150 * (0.1 + 0.9 * arrive) * (1 - 0.14 * smallK) * lerp(1, 1.45, push);
  const star = { x: lerp(VP.x, 1830, push), y: lerp(VP.y, 300, push) };
  const theta = 2.1 + Math.min(frame, L(W.yourPeople)) * 0.0065 - 390 * 0.0065;
  const orbitPos = { x: VP.x + Math.cos(theta) * 440, y: VP.y + Math.sin(theta) * 125 };
  const planetIn = springAt(frame, fps, "SNAPPY_POP", 392);
  const P = { x: lerp(orbitPos.x, 720, push), y: lerp(orbitPos.y, 590, push) };
  const pR = lerp(46, 300, push) * planetIn;
  const gaugePop = L(W.wayMore) + 26;
  const jolt = impactReaction(frame, gaugePop, 700, 0.8);
  // city lights: brighten as we arrive, brown out when the need fill bursts the gauge
  const fk = Math.floor((frame - gaugePop - 4) / 3);
  const brown = frame >= gaugePop + 4 && frame < 935 && rand(`bo-${fk}`) < 0.5;
  const cityLights = interpolate(frame, [600, 690], [1.1, 1.8], clamp) * (brown ? 0.25 : 1);

  return (
    <TactileStage mode="voidNight" camera={cam} palette={{ accents: ["#FF5A1A", "#34E8F5", "#FF2BD6", "#8CFF2A", "#FFB27A"] }}>
      <DepthLayer depth="farSky">
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(90% 80% at 62% 42%, #1A1250 0%, #0C0A2A 55%, #05040F 100%)" }} />
        <Starfield warp={warpIn} dir={-1} opacity={1 - swing * 0.6} seed="s01a" />
        <Starfield warp={warpOut} dir={1} cx={VP.x} cy={VP.y} opacity={swing} seed="s01b" />
      </DepthLayer>

      <DepthLayer depth="background">
        {/* soft nebula clouds */}
        <div style={{ position: "absolute", left: -300, top: 520, width: 1400, height: 700, borderRadius: 700, background: "radial-gradient(closest-side, rgba(91,31,214,0.22), rgba(91,31,214,0))" }} />
        <div style={{ position: "absolute", left: 1000, top: -200, width: 1200, height: 800, borderRadius: 600, background: "radial-gradient(closest-side, rgba(227,22,78,0.12), rgba(227,22,78,0))" }} />
      </DepthLayer>

      <DepthLayer depth="midground">
        {/* phase A group slides away as the camera swings */}
        <div style={{ position: "absolute", inset: 0, transform: `translateX(${-swing * 1300}px)`, opacity: 1 - swing }}>
          <EarthMarble x={960} y={540} r={earthR} spin={frame * 0.0015} />
        </div>
        <div style={{ position: "absolute", inset: 0, transform: `translateX(${(1 - swing) * 1300}px)` }}>
          <LightRoad vx={VP.x} vy={VP.y} travel={travel} opacity={roadOpacity} />
        </div>
        <SystemExtras frame={frame} star={VP} home={P} homeAng={theta} push={push} appear={L(W.onAWorld) + 14} />
      </DepthLayer>

      <DepthLayer depth="subject">
        {frame >= L(W.onAWorld) - 2 ? <RedDwarf x={star.x} y={star.y} r={starR} glow={lerp(1, 0.5, dimK) * (0.4 + 0.6 * arrive)} heat={redK} id="s01star" /> : null}
        <ImpactBurst at={L(W.onAWorld) + 10} x={VP.x} y={VP.y} color="#FF8A3A" dust="#FFB27A" radius={300} flatten={1} particles={18} seed="arrive" />
      </DepthLayer>

      {pR > 1 ? <HomeWorld3D x={P.x} y={P.y + jolt.lift} r={pR} lightFrom={star} spin={frame * 0.0025} kick={jolt.scale} lights={cityLights} /> : null}

      <DepthLayer depth="subject">
        {pR > 1 ? <Atmosphere x={P.x} y={P.y + jolt.lift} r={pR} /> : null}
        <KineticWrapper delay={400} exitAt={L(W.yourPeople) - 4} preset="SNAPPY_POP" style={{ left: P.x - 110, top: P.y + pR + 40 }} origin="50% 0%">
          <Chip text="Your world" color="#A8FFE0" size={28} />
        </KineticWrapper>
        {frame > 860 ? (
          <>
            <Glow x={BEACON.x} y={BEACON.y + jolt.lift} radius={14 + 10 * interpolate(frame, [870, 960], [0, 1], clamp)} color="#FFB21E" core="#FFF3B0" intensity={0.9 + 0.1 * breathe(frame, fps, 0.9, "bc")} />
          </>
        ) : null}
        <EnergyGauge x={1450} top={300} height={460} dockAt={L(W.theyNeed)} burstAt={L(W.wayMore)} dim={interpolate(frame, [900, 950], [1, 0.3], clamp)} />
        <KineticWrapper delay={L(W.nine)} exitAt={392} preset="HEAVY_SLAM" style={{ left: 0, top: 120, width: 1920, display: "flex", justifyContent: "center" }} origin="50% 50%">
          <Chip text={`${count} light-years`} color="#A8FFE0" size={46} />
        </KineticWrapper>
      </DepthLayer>

      <DepthLayer depth="foreground">
        {/* rock framing mass once we are at the planet */}
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${(1 - push) * 420}px)`, opacity: push }}>
          {[
            [-120, 930, 300],
            [140, 1010, 210],
            [-60, 760, 140],
          ].map(([x, y, r], i) => (
            <div key={i} style={{ position: "absolute", left: x - r, top: y - r * 0.8, width: r * 2, height: r * 1.6, borderRadius: r, background: i === 2 ? "radial-gradient(circle at 70% 25%, #2A1F6E 0%, #110C36 40%)" : "radial-gradient(circle at 72% 22%, #1E1660 0%, #07052A 38%)" }} />
          ))}
        </div>
      </DepthLayer>
    </TactileStage>
  );
};
