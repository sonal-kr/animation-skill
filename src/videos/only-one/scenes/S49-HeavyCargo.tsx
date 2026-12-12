/**
 * S49 · Heavy Cargo (global 28189–28870, offset 28189) — the matchMorph lands on a weighbridge's LED display (the
 * blank sheet becomes its dark panel). "Even delivering it is an operation": the camera pulls back across an airport
 * cargo apron at blue hour; the machine stands strapped on the weighbridge under sodium floodlights. "The newest
 * version weighs about 150 tons": the display counts up to 150 t, the plate sinks, the puddles ripple. "It ships in
 * 250 crates": the machine sinks into a block of crates that pop up column by column (counter to 250). "on several
 * cargo jumbo jets": the camera pans right to a jumbo jet whose nose swings up; the crates ride a belt loader into the
 * lit hold, more jets taxi behind, one takes off. whip(up) into the sky.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, AbsoluteFill } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack, threePhaseEntry, ImpactBurst } from "../../../components/hybrid-kit";
import { Grade, SVG, Motes, Bokeh } from "../props/cine";
import { Pill } from "../props/camera";
import { EuvMachine } from "../props/machine";
import { ApronSky, Floodlight, Weighbridge, WeightDisplay, Crate, BeltLoader, CargoJet, PLATE, DISPLAY, CRATE, BLOCK, JET, SILL, BELT, HORIZON } from "../props/cargo";
import { P13, W13 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const CAM0 = { z: 2.25, fx: DISPLAY.x + DISPLAY.w / 2, fy: DISPLAY.y + DISPLAY.h / 2 + 10 };
const sx = (x: number) => (960 + (x - CAM0.fx) * CAM0.z).toFixed(1);
const sy = (y: number) => (540 + (y - CAM0.fy) * CAM0.z).toFixed(1);
/** the display panel on screen at frame 0 (matchMorph target) */
export const S49_DISPLAY_PATH = `M ${sx(DISPLAY.x)} ${sy(DISPLAY.y)} L ${sx(DISPLAY.x + DISPLAY.w)} ${sy(DISPLAY.y)} L ${sx(DISPLAY.x + DISPLAY.w)} ${sy(DISPLAY.y + DISPLAY.h)} L ${sx(DISPLAY.x)} ${sy(DISPLAY.y + DISPLAY.h)} Z`;

type Slot = { x: number; y: number; back: boolean; c: number; r: number };
const SLOTS: Slot[] = [];
for (const back of [true, false])
  for (let r = 0; r < BLOCK.rows; r++)
    for (let c = 0; c < BLOCK.cols; c++)
      SLOTS.push({ x: BLOCK.x0 + CRATE / 2 + c * CRATE + (back ? 12 : 0), y: BLOCK.y - r * CRATE - (back ? 9 : 0), back, c, r });
/** the order the crates leave for the jet: top row first, right to left, back before front */
const ORDER = SLOTS.map((s, i) => ({ s, i })).sort((a, b) => b.s.r - a.s.r || b.s.c - a.s.c || (a.s.back === b.s.back ? 0 : a.s.back ? -1 : 1)).map((o) => o.i);

const ease = (k: number) => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);

export const S49HeavyCargo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P13.S49.offset;
  const L = (g: number) => g - o;
  const t = frame + 300;

  const cam = springTrack(frame, fps, [
    { frame: 0, value: CAM0 },
    { frame: L(W13.operation) - 22, value: { z: 1.0, fx: 960, fy: 560 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W13.n150) - 24, value: { z: 1.14, fx: 900, fy: 590 } },
    { frame: L(W13.ships) - 10, value: { z: 1.0, fx: 1010, fy: 580 } },
    { frame: L(W13.several) - 16, value: { z: 0.8, fx: 2030, fy: 560 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W13.jets), value: { z: 0.85, fx: 2080, fy: 540 } },
  ]);
  const z = cam.z * (1 + 0.003 * Math.sin(frame / 37));
  const world: React.CSSProperties = { transform: `translate(${960 - cam.fx * z}px, ${540 - cam.fy * z}px) scale(${z})`, transformOrigin: "0 0" };
  const toScreen = (p: { x: number; y: number }) => ({ x: 960 + (p.x - cam.fx) * z, y: 540 + (p.y - cam.fy) * z });

  // ── the weight ──
  const W0 = L(W13.n150) - 4, W1 = L(W13.tons) + 2;
  const value = interpolate(frame, [W0, W1], [0, 150], { ...clamp, easing: (k) => 1 - Math.pow(1 - k, 2.4) });
  const sinkK = springAt(frame, fps, "HEAVY_SLAM", W0);
  const sink = 7 * Math.min(1.08, sinkK);
  const hot = interpolate(frame, [W1 - 2, W1 + 6, W1 + 60], [0, 1, 0.55], clamp);

  // ── the machine sinks into its crates ──
  const SHIP = L(W13.ships) - 8;
  const into = springAt(frame, fps, "TACTILE_WEIGHT", SHIP);
  const machineO = interpolate(into, [0, 0.8], [1, 0], clamp);
  const POP0 = SHIP + 10;
  const popAt = (s: Slot) => POP0 + s.c * 3 + s.r + (s.back ? 2 : 0);
  const popped = SLOTS.filter((s) => frame >= popAt(s) + 4).length;

  // ── loading ──
  const NOSE = L(W13.crates) + 10;
  const nose = springAt(frame, fps, "TACTILE_WEIGHT", NOSE);
  const LOAD0 = L(W13.several) + 6;
  const leaveAt = (rank: number) => LOAD0 + rank * 0.9;
  const TRAVEL = 46;
  const flying: React.ReactNode[] = [];
  const gone = new Set<number>();
  ORDER.forEach((idx, rank) => {
    const t0 = leaveAt(rank);
    if (frame < t0) return;
    gone.add(idx);
    const k = (frame - t0) / TRAVEL;
    if (k >= 1) return;
    const s = SLOTS[idx];
    let p: { x: number; y: number };
    let sc = 1;
    if (k < 0.3) {
      const u = ease(k / 0.3);
      p = { x: s.x + (BELT.a.x - s.x) * u, y: s.y + (BELT.a.y - s.y) * u - Math.sin(u * Math.PI) * 60 };
    } else if (k < 0.88) {
      const u = ease((k - 0.3) / 0.58);
      p = { x: BELT.a.x + (BELT.b.x - BELT.a.x) * u, y: BELT.a.y + (BELT.b.y - BELT.a.y) * u };
    } else {
      const u = (k - 0.88) / 0.12;
      p = { x: BELT.b.x + (SILL.x + 40 - BELT.b.x) * u, y: BELT.b.y + (SILL.y - BELT.b.y) * u };
      sc = 1 - 0.5 * u;
    }
    flying.push(<Crate key={idx} x={p.x} y={p.y} s={sc} label={idx % 3 === 0} />);
  });

  // ── jets behind ──
  const taxiX = 3700 - 2.2 * frame;
  const TO = L(W13.several) + 10;
  const toK = Math.max(0, frame - TO);
  const takeoff = { x: 3900 - 7 * toK, y: HORIZON + 34 - Math.max(0, toK - 40) ** 1.35 * 0.9, rot: -Math.min(11, Math.max(0, toK - 30) * 0.4) };

  return (
    <TactileStage mode="voidNight" baseColor="#0A1030" palette={{ shadow: "#05081A", accents: ["#FFC27A", "#6AB8FF", "#B46BFF"] }} vignette={0.45} grain={0.05}>
      <DepthLayer depth="subject">
        <AbsoluteFill style={world}>
          <svg width={1920} height={1080} style={SVG}>
            <ApronSky t={t} />
            <g transform={`translate(${takeoff.x} ${takeoff.y}) rotate(${takeoff.rot})`}>
              <CargoJet x={0} y={0} s={0.17} t={t} id="s49c" />
            </g>
            <CargoJet x={taxiX} y={HORIZON + 92} s={0.3} t={t + 40} id="s49b" />
            <CargoJet x={taxiX + 640} y={HORIZON + 70} s={0.24} t={t + 80} id="s49d" />
            <Floodlight x={120} top={150} ground={PLATE.y + 40} t={t} id="a" />
            <Floodlight x={2760} top={120} ground={PLATE.y + 60} t={t + 30} id="b" />
            {/* the hero jet */}
            <CargoJet x={JET.x} y={JET.y} s={JET.s} nose={nose} inside={Math.min(1, nose * 1.4)} t={t} id="s49a" />
            <BeltLoader run={frame >= LOAD0 - 10 ? 1 : 0} t={frame} />
            {/* the weighbridge, display, machine */}
            <Weighbridge sink={sink} />
            <WeightDisplay value={value} hot={hot} t={t} />
            <g opacity={machineO} transform={`translate(${830} ${PLATE.y + sink}) scale(${1 - 0.35 * into} ${1 - 0.55 * into}) translate(${-830} ${-PLATE.y - sink})`}>
              <EuvMachine x={380} y={PLATE.y - 6 + sink} s={0.6} t={t} pipes={false} id="s49m" keyLight="#FFD9A0" ambient="#5A7AC8" />
              {[530, 830, 1130].map((x) => <rect key={x} x={x - 9} y={PLATE.y - 404 + sink} width={18} height={400} rx={4} fill="#E8B830" opacity={0.9} />)}
            </g>
            {/* the crate block (crates that left are gone) */}
            {SLOTS.map((s, i) => {
              if (gone.has(i)) return null;
              const e = threePhaseEntry({ frame, fps, delay: popAt(s), preset: "SNAPPY_POP", from: { x: 0, y: 20 } });
              if (e.opacity <= 0.01) return null;
              return (
                <g key={i} opacity={e.opacity} transform={`translate(${s.x} ${s.y + sink}) scale(${e.scale}) translate(${-s.x} ${-s.y - sink})`}>
                  <Crate x={s.x} y={s.y + sink + e.y} shade={s.back ? 1 : 0} label={!s.back && (s.c + s.r) % 4 === 0} />
                </g>
              );
            })}
            {flying}
            <Motes seed="s49m" n={26} color="#FFE6C0" t={t} area={{ x: -200, y: 120, w: 3600, h: 700 }} size={2} opacity={0.25} />
          </svg>
          <ImpactBurst at={W0 + 6} x={830} y={PLATE.y + 20} color="#FFC27A" radius={520} flatten={0.18} particles={8} seed="s49w" />
          <ImpactBurst at={W1} x={DISPLAY.x + DISPLAY.w / 2} y={DISPLAY.y + DISPLAY.h / 2} color="#FF9A5A" radius={260} flatten={0.7} particles={0} seed="s49d" />
        </AbsoluteFill>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <svg width={1920} height={1080} style={SVG}>
          <Bokeh seed="s49b" n={10} colors={["#FFC27A", "#6AB8FF"]} rMin={30} rMax={70} area={{ x: 0, y: 820, w: 1920, h: 260 }} opacity={0.18} blur={18} />
        </svg>
        <Pill frame={frame} fps={fps} at={L(W13.n250) - 4} out={L(W13.several) - 6} x={toScreen({ x: 830, y: 540 }).x} y={toScreen({ x: 830, y: 540 }).y} color="#FFE2B0" bg="rgba(20,16,30,0.88)" size={46} mono>
          {Math.min(250, popped)} crates
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W13.jumbo) - 6} out={P13.S49.duration - 34} x={toScreen({ x: 2300, y: 250 }).x} y={toScreen({ x: 2300, y: 250 }).y} color="#FFE2B0" bg="rgba(20,16,30,0.88)" size={42}>
          150 t · 250 crates · several jumbo jets
        </Pill>
        <Grade shadows="#0A1238" highlights="#FFD9A0" strength={0.22} />
      </DepthLayer>
    </TactileStage>
  );
};
