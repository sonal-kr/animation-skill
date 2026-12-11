/**
 * S15 · Only Mirrors (global 9384–10283, offset 9384) — Part 4's last scene.
 * The EUV machine stands in the amber bay. "So the whole light path": an x-ray scan sweeps across it and the
 * shell turns into the cutaway (look-sheet frame 3): white cut walls, and inside… air, drifting molecules and haze.
 * "lives in a vacuum": a turbo pump in the floor sucks every molecule out; the gauge swings AIR → VACUUM and the
 * inside goes black. "No lenses because glass would absorb": a glass lens drops into the beam; the beam dies inside
 * it, the glass glows hot, ✕, it falls away. "only mirrors": the collector and the mirror chain snap in one by one
 * and the beam bounces all the way to the wafer. "And first, you have to make the light itself": the beam fades;
 * push into the source chamber: empty, a dashed socket and a glowing "?". "almost nothing on Earth does naturally":
 * a flame, a firefly and a lightning bolt drift up to the socket, and one by one go grey. The "?" pulses; Part 5
 * ("So, let's go inside.") continues from here.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack, breathe, rgba } from "../../../components/hybrid-kit";
import { FocusLayer, Pill } from "../props/camera";
import { Bokeh, Grade, Motes, SVG, Flare } from "../props/cine";
import { EuvMachine, FloorReflection } from "../props/machine";
import { BayRoom, BAY_AMBER, BAY_KEY } from "../props/bay";
import { LightPath, CutShell, PLASMA, IF, BOUNCES } from "../props/cutaway";
import { AirMolecules, PumpPort, PressureGauge, GlassLens, NatureOrb, EmptySocket, SHELL_IN, Nope } from "../props/absorb";
import { P4, W4 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const FLOOR = 1010;
const VP = { x: 960, y: 470 };
const MACH = { x: 85, s: 1.17 };
const LENS_AT = { x: IF.x + (BOUNCES[0].x - IF.x) * 0.5, y: IF.y + (BOUNCES[0].y - IF.y) * 0.5 };
const LENS_ANG = (Math.atan2(BOUNCES[0].y - IF.y, BOUNCES[0].x - IF.x) * 180) / Math.PI;

export const S15OnlyMirrors: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P4.S15.offset;
  const L = (g: number) => g - o;
  const t = frame;

  // ── x-ray scan, air, pump ──
  const scanX = interpolate(frame, [L(W4.so) - 8, L(W4.path) + 4], [-80, 2000], { ...clamp, easing: ease });
  const scanning = frame > L(W4.so) - 8 && frame < L(W4.path) + 8;
  const PUMP_AT = L(W4.lives) - 6;
  const pumpGlow = interpolate(frame, [PUMP_AT - 6, PUMP_AT + 4, L(W4.vacuumEnd) + 10, L(W4.vacuumEnd) + 40], [0, 1, 1, 0.2], clamp);
  const spin = (frame * (0.02 + 0.2 * pumpGlow)) % 1;
  const haze = interpolate(frame, [PUMP_AT, L(W4.vacuum) + 6], [1, 0], clamp);
  const gauge = springAt(frame, fps, "SNAPPY_POP", PUMP_AT - 10) * interpolate(frame, [L(W4.no) - 6, L(W4.no) + 10], [1, 0], clamp);
  const needle = springAt(frame, fps, "TACTILE_WEIGHT", PUMP_AT + 6);
  const dimBay = interpolate(frame, [L(W4.path), L(W4.vacuum) + 10, L(W4.and), L(W4.lightItself)], [0, 0.82, 0.82, 0.96], clamp);

  // ── the lens ──
  const lensIn = springAt(frame, fps, "HEAVY_SLAM", L(W4.lenses) - 6);
  const lensFall = springAt(frame, fps, "TACTILE_WEIGHT", L(W4.only) - 6);
  const lensY = LENS_AT.y - (1 - Math.min(1, lensIn)) * 700 + lensFall * 600;
  const testBeam = interpolate(frame, [L(W4.lenses) + 6, L(W4.lenses) + 20], [0, 1], clamp) * interpolate(frame, [L(W4.only) - 8, L(W4.only) + 4], [1, 0], clamp);
  const heat = interpolate(frame, [L(W4.lenses) + 16, L(W4.absorb) + 10], [0.2, 1.1], clamp) * testBeam;
  const xLens = springAt(frame, fps, "SNAPPY_POP", L(W4.absorb) - 2) * interpolate(frame, [L(W4.only) - 8, L(W4.only) + 4], [1, 0], clamp);
  const inlet = interpolate(frame, [L(W4.lenses) - 4, L(W4.lenses) + 10], [0, 1], clamp) * interpolate(frame, [L(W4.and) - 6, L(W4.first) + 30], [1, 0], clamp);

  // ── mirrors pop, beam runs ──
  const POP0 = L(W4.only) + 2;
  const collector = Math.min(1, springAt(frame, fps, "SNAPPY_POP", POP0 - 6));
  const pop = (k: number) => Math.min(1.12, springAt(frame, fps, "SNAPPY_POP", POP0 + 4 + k * 7));
  const reveal = interpolate(frame, [POP0 + 6, POP0 + 6 + 11 * 7 + 4], [0, 1], clamp);
  const beam = interpolate(frame, [L(W4.and) - 6, L(W4.first) + 30], [1, 0.12], clamp);

  // ── the empty source ──
  const socket = springAt(frame, fps, "SNAPPY_POP", L(W4.lightItself) - 6);
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.12) + 0.8 * Math.max(0, 1 - Math.abs(frame - L(W4.naturally) - 8) / 20);
  const ORBS: { kind: 0 | 1 | 2; at: number; dieAt: number; dx: number; dy: number }[] = [
    { kind: 0, at: L(W4.which) - 6, dieAt: L(W4.almost2) - 2, dx: -260, dy: -190 },
    { kind: 1, at: L(W4.turns) - 4, dieAt: L(W4.nothing) + 6, dx: 260, dy: -200 },
    { kind: 2, at: L(W4.turns) + 16, dieAt: L(W4.earth) - 2, dx: 30, dy: 250 },
  ];

  // ── camera ──
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 0.94, fx: 960, fy: 580 } },
    { frame: L(W4.so) - 12, value: { z: 1.0, fx: 960, fy: 575 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.lenses) - 10, value: { z: 1.75, fx: 740, fy: 720 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.only) - 4, value: { z: 1.02, fx: 960, fy: 575 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.first) + 10, value: { z: 1.85, fx: 470, fy: 640 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.which) - 10, value: { z: 1.7, fx: 450, fy: 650 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.naturally) - 20, value: { z: 2.35, fx: PLASMA.x, fy: PLASMA.y }, preset: "TACTILE_WEIGHT" },
  ]);
  const zoom = cam.z * (1 + 0.003 * breathe(frame, fps, 5, "s15"));
  const focus = { x: cam.fx, y: cam.fy };

  return (
    <TactileStage mode="labViolet" baseColor="#0A0818" palette={{ shadow: "#05040E", accents: [BAY_AMBER, "#B46BFF", "#5BE0FF"] }} vignette={0.6} grain={0.05}>
      <DepthLayer depth="background">
        <FocusLayer zoom={Math.pow(zoom, 0.9)} focus={focus} carry={1} p={1}>
          <BayRoom vp={VP} floorY={FLOOR} id="s15bay" />
          <AbsoluteFill style={{ background: rgba("#07050F", dimBay) }} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="subject">
        <FocusLayer zoom={zoom} focus={focus} carry={1} p={1}>
          {/* the exterior, right of the scan line */}
          {scanX < 1990 ? (
            <AbsoluteFill style={{ clipPath: `inset(0 0 0 ${Math.max(0, scanX)}px)` }}>
              <svg width={1920} height={1080} style={SVG}>
                <FloorReflection y={FLOOR} id="s15m" opacity={0.26} fade={200}>
                  <EuvMachine x={MACH.x} y={FLOOR} s={MACH.s} t={t} keyLight={BAY_KEY} ambient={BAY_AMBER} vpScreen={VP} id="s15m-r" />
                </FloorReflection>
                <EuvMachine x={MACH.x} y={FLOOR} s={MACH.s} t={t} keyLight={BAY_KEY} ambient={BAY_AMBER} vpScreen={VP} id="s15m" />
              </svg>
            </AbsoluteFill>
          ) : null}
          {/* the cutaway, left of the scan line */}
          {scanX > -60 ? (
            <AbsoluteFill style={{ clipPath: `inset(0 ${Math.max(0, 1920 - scanX)}px 0 0)` }}>
              <CutShell />
              <svg width={1920} height={1080} style={SVG}>
                <rect x={SHELL_IN.x0 - 16} y={SHELL_IN.y0 - 20} width={SHELL_IN.x1 - SHELL_IN.x0 + 32} height={SHELL_IN.y1 - SHELL_IN.y0 + 34} rx={30} fill="#8A90B8" opacity={0.16 * haze} />
              </svg>
              <PumpPort spin={spin} glow={pumpGlow} />
              <AirMolecules id="s15air" n={150} t={t} pumpAt={PUMP_AT} frame={frame} />
              <LightPath reveal={reveal} t={t} source={0} collector={collector} pop={pop} beam={beam} />
              <svg width={1920} height={1080} style={SVG}>
                {/* light inlet at the intermediate focus + the test beam into the lens */}
                {inlet > 0.01 ? (
                  <g style={{ mixBlendMode: "screen" }} opacity={inlet}>
                    <circle cx={IF.x} cy={IF.y} r={34} fill="#B46BFF" opacity={0.35} style={{ filter: "blur(10px)" }} />
                    <circle cx={IF.x} cy={IF.y} r={10} fill="#FFFFFF" />
                  </g>
                ) : null}
                {testBeam > 0.01 ? (
                  <g style={{ mixBlendMode: "screen" }}>
                    <line x1={IF.x} y1={IF.y} x2={IF.x + (LENS_AT.x - IF.x) * Math.min(1, testBeam * 1.2) * 0.86} y2={IF.y + (LENS_AT.y - IF.y) * Math.min(1, testBeam * 1.2) * 0.86} stroke="#B46BFF" strokeWidth={34} strokeOpacity={0.3} strokeLinecap="round" style={{ filter: "blur(8px)" }} />
                    <line x1={IF.x} y1={IF.y} x2={IF.x + (LENS_AT.x - IF.x) * Math.min(1, testBeam * 1.2) * 0.86} y2={IF.y + (LENS_AT.y - IF.y) * Math.min(1, testBeam * 1.2) * 0.86} stroke="#F2DCFF" strokeWidth={9} strokeLinecap="round" />
                  </g>
                ) : null}
                {lensIn > 0.01 && lensFall < 1.1 ? <GlassLens x={LENS_AT.x} y={lensY} angle={LENS_ANG} heat={heat} o={1 - Math.min(1, lensFall)} /> : null}
                <Nope x={LENS_AT.x + 40} y={LENS_AT.y - 170} p={xLens} text="glass" size={50} />
                {ORBS.map((ob, i) => {
                  const p = springAt(frame, fps, "TACTILE_WEIGHT", ob.at);
                  const dead = interpolate(frame, [ob.dieAt, ob.dieAt + 22], [0, 1], clamp);
                  const drift = 1 - Math.min(1, p);
                  return <NatureOrb key={i} kind={ob.kind} x={PLASMA.x + ob.dx * (1 + drift * 1.4)} y={PLASMA.y + ob.dy * (1 + drift * 1.4)} p={p} dead={dead} t={t} />;
                })}
                <EmptySocket x={PLASMA.x} y={PLASMA.y} p={socket} pulse={pulse} t={t} />
              </svg>
            </AbsoluteFill>
          ) : null}
          {/* scan bar */}
          {scanning ? (
            <AbsoluteFill style={{ pointerEvents: "none" }}>
              <div style={{ position: "absolute", left: scanX - 60, top: -200, width: 120, height: 1480, background: "linear-gradient(90deg, rgba(91,224,255,0), rgba(91,224,255,0.35), rgba(255,255,255,0.9), rgba(91,224,255,0.35), rgba(91,224,255,0))", mixBlendMode: "screen" }} />
            </AbsoluteFill>
          ) : null}
          {socket > 0.05 ? <Flare x={PLASMA.x} y={PLASMA.y} color="#B46BFF" size={0.7 + 0.3 * pulse} streak={700} opacity={0.35 * Math.min(1, socket)} ghosts={false} /> : null}
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <FocusLayer zoom={Math.pow(zoom, 1.15)} focus={focus} carry={1} p={1}>
          <Bokeh seed="s15fg" n={10} colors={["#B46BFF", "#5BE0FF"]} rMin={20} rMax={60} opacity={0.18} blur={8} />
          <Motes seed="s15m" n={30} color="#E9C4FF" t={t} size={2} opacity={0.3 * (1 - haze * 0.5)} />
        </FocusLayer>
        <PressureGauge x={1730} y={190} r={92} v={needle} p={gauge} />
        <Pill frame={frame} fps={fps} at={L(W4.vacuum) - 2} out={L(W4.no) - 8} x={960} y={90} size={56} color="#BFE4FF" bg="rgba(8,12,36,0.88)">
          vacuum
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W4.mirrors) - 4} out={L(W4.and) - 4} x={560} y={1000} size={56} color="#E9C4FF" bg="rgba(26,10,46,0.88)">
          only mirrors
        </Pill>
        <Grade shadows="#06040F" highlights="#E9D4FF" strength={0.3} />
      </DepthLayer>
    </TactileStage>
  );
};
