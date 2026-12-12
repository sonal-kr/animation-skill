/**
 * S63 · Fewer Than One A Week (global 33730–34466, offset 33730) — the matchMorph turns the 2030s stamp into the 2025
 * header of a magnetic year planner in ASML's dispatch office at night. "In 2025": the digits slot in; the camera pulls
 * back: the board (4 quarters × 13 weeks), a window onto the loading dock, the desk globe in front. "ASML delivered
 * 48": 48 machine magnets click into week cells (3 frames apart) as the counter climbs to 48 on "48", and a crate rolls
 * into the trailer outside. "the entire planet's supply": the globe lights and a tag reads WHOLE PLANET'S SUPPLY · 48.
 * "fewer than one a week": the four empty weeks flash amber; 48 MACHINES < 52 WEEKS. Part 16 ("So think about it.")
 * opens on the last frame.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack, rgba } from "../../../components/hybrid-kit";
import { Grade, SVG, Motes, FONT } from "../props/cine";
import { WorldGlobe } from "../props/globe";
import { OfficeWall, DockWindow, Board, HeaderTile, CounterTile, MachineMagnet, EmptyWeek, FrontDesk, GlobeStand, GlobeArc, HEADER, GRID, EMPTY_WEEKS, cellXY } from "../props/planner";
import { P15, W15 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const sm = (k: number) => k * k * (3 - 2 * k);
const CAM0 = { z: 1.6, fx: HEADER.x + HEADER.w / 2, fy: HEADER.y + HEADER.h / 2 };
/** the header tile on screen at S63's first frame (for the matchMorph) */
const hx = (x: number) => 960 + (x - CAM0.fx) * CAM0.z;
const hy = (y: number) => 540 + (y - CAM0.fy) * CAM0.z;
export const S63_HEADER_PATH = `M ${hx(HEADER.x)} ${hy(HEADER.y)} L ${hx(HEADER.x + HEADER.w)} ${hy(HEADER.y)} L ${hx(HEADER.x + HEADER.w)} ${hy(HEADER.y + HEADER.h)} L ${hx(HEADER.x)} ${hy(HEADER.y + HEADER.h)} Z`;
/** the camera at the end of Part 15 (Part 16 continues from it) */
export const S63_CAM_END = { z: 1.1, fx: 1250, fy: 540 };

const GLOBE = { x: 420, y: 760, r: 108 };
const FILLED = Array.from({ length: 52 }, (_, i) => i).filter((i) => !EMPTY_WEEKS.includes(i));

const TagPill: React.FC<{ x: number; y: number; p: number; text: string; color?: string; bg?: string; size?: number }> = ({ x, y, p, text, color = "#FFFFFF", bg = "rgba(16,10,40,0.9)", size = 34 }) => {
  if (p <= 0.01) return null;
  const w = text.length * size * 0.62 + 56;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p)})`} opacity={Math.min(1, p * 1.5)}>
      <rect x={-w / 2 + 4} y={-size + 8} width={w} height={size * 2} rx={size} fill="#0A0408" opacity={0.3} />
      <rect x={-w / 2} y={-size} width={w} height={size * 2} rx={size} fill={bg} stroke={color} strokeWidth={3} />
      <text x={0} y={size * 0.36} fontFamily={FONT} fontWeight={900} fontSize={size} letterSpacing={1.5} fill={color} textAnchor="middle">{text}</text>
    </g>
  );
};

export const S63FewerThanOneAWeek: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P15.S63.offset;
  const L = (g: number) => g - o;
  const t = frame + 6000;

  const cam = springTrack(frame, fps, [
    { frame: 0, value: CAM0 },
    { frame: L(W15.y2025) + 18, value: { z: 1.0, fx: 1000, fy: 540 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W15.entire) - 12, value: { z: 0.98, fx: 930, fy: 560 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W15.fewer) - 14, value: S63_CAM_END, preset: "TACTILE_WEIGHT" },
  ]);
  const z = cam.z * (1 + 0.002 * Math.sin(frame / 43));
  const world: React.CSSProperties = { transform: `translate(${960 - cam.fx * z}px, ${540 - cam.fy * z}px) scale(${z})`, transformOrigin: "0 0" };

  // ── 2025 ──
  const digits = [0, 1, 2, 3].map((i) => springAt(frame, fps, "SNAPPY_POP", L(W15.y2025) - 6 + i * 4));
  // ── 48 magnets, 3 frames apart, the last on "48" ──
  const M0 = L(W15.n48End) - 3 * (FILLED.length - 1);
  const mags = FILLED.map((i, j) => ({ i, p: springAt(frame, fps, "SNAPPY_POP", M0 + j * 3) }));
  const landed = FILLED.filter((_, j) => frame >= M0 + j * 3 + 4).length;
  const lastLand = M0 + 3 * (FILLED.length - 1) + 4;
  const bump = frame >= lastLand ? Math.exp(-(frame - lastLand) / 8) * Math.max(0, Math.cos((frame - lastLand) / 3)) : 0;
  const crate = sm(interpolate(frame, [L(W15.delivered) - 4, L(W15.delivered) + 64], [0, 1], clamp));
  // a sheen sweeps across the magnets on "most advanced"
  const sweepX = interpolate(frame, [L(W15.most) - 6, L(W15.printersEnd)], [GRID.x - 200, GRID.x + GRID.cols * GRID.cw + 200], clamp);

  // ── the whole planet ──
  const planet = springAt(frame, fps, "SNAPPY_POP", L(W15.entire) - 4);
  const planetOut = 1 - springAt(frame, fps, "SNAPPY_POP", L(W15.fewer) - 16);
  const lon0 = 10 + frame * 0.25 + 40 * sm(interpolate(frame, [L(W15.entire) - 4, L(W15.supply) + 20], [0, 1], clamp));
  const globeGlow = Math.min(1, planet);

  // ── fewer than one a week ──
  const empties = EMPTY_WEEKS.map((_, k) => springAt(frame, fps, "SNAPPY_POP", L(W15.fewer) - 4 + k * 5));
  const pulse = 0.5 + 0.5 * Math.sin(frame / 5);
  const hl = interpolate(frame, [L(W15.fewer) - 4, L(W15.fewer) + 10], [0, 1], clamp);
  const r1 = springAt(frame, fps, "SNAPPY_POP", L(W15.one) - 10);
  const r2 = springAt(frame, fps, "HEAVY_SLAM", L(W15.one) - 4);
  const r3 = springAt(frame, fps, "SNAPPY_POP", L(W15.week) - 6);
  const dimBoard = interpolate(frame, [L(W15.fewer) - 4, L(W15.fewer) + 14], [0, 0.18], clamp);

  return (
    <TactileStage mode="voidNight" baseColor="#2E2432" palette={{ shadow: "#120810", accents: ["#B46BFF", "#F0961A", "#FFE2B0"] }} vignette={0.42} grain={0.05}>
      <DepthLayer depth="subject">
        <AbsoluteFill style={world}>
          <svg width={1920} height={1080} style={SVG}>
            <OfficeWall />
            <DockWindow t={t} crate={crate} />
            <Board hl={hl} />
            <HeaderTile d={digits} />
            <CounterTile n={landed} bump={bump} />
            {mags.map((m, j) => {
              const c = cellXY(m.i);
              const cx = c.x + GRID.cw / 2;
              const sheen = Math.max(0, 1 - Math.abs(cx - sweepX) / 120);
              return <MachineMagnet key={j} x={cx} y={c.y + GRID.rh / 2 + 6} p={m.p} sheen={sheen} />;
            })}
            {/* everything but the empty weeks steps back a little on "fewer than one a week" */}
            {dimBoard > 0 ? <rect x={GRID.x} y={GRID.y} width={GRID.cols * GRID.cw} height={GRID.rows * GRID.rh} fill="#2E2432" opacity={dimBoard} /> : null}
            {EMPTY_WEEKS.map((i, k) => <EmptyWeek key={i} i={i} p={empties[k]} pulse={pulse} />)}
            {/* readout under the board */}
            <TagPill x={1010} y={884} p={r1} text="48 MACHINES" size={30} color="#E2B4FF" />
            <TagPill x={1225} y={884} p={r2} text="<" size={34} color="#F0961A" />
            <TagPill x={1420} y={884} p={r3} text="52 WEEKS" size={30} color="#FFD49A" />
            <FrontDesk />
            {/* the desk globe */}
            <GlobeStand x={GLOBE.x} y={928} r={GLOBE.r} />
            {globeGlow > 0.01 ? <circle cx={GLOBE.x} cy={GLOBE.y} r={GLOBE.r * (1.25 + 0.05 * pulse)} fill="#B46BFF" opacity={0.22 * globeGlow} style={{ filter: "blur(18px)" }} /> : null}
            <WorldGlobe id="s63g" cx={GLOBE.x} cy={GLOBE.y} r={GLOBE.r} lon0={lon0} lat0={22} ocean="#1E4A7A" land="#E9D6A6" lightDir={{ x: 0.6, y: -0.5 }} rim={globeGlow > 0.5 ? "#E2B4FF" : "#B46BFF"} />
            <GlobeArc x={GLOBE.x} y={GLOBE.y} r={GLOBE.r} />
            <TagPill x={GLOBE.x + 30} y={GLOBE.y - GLOBE.r - 66} p={planet * Math.max(0, planetOut)} text="WHOLE PLANET'S SUPPLY · 48" size={28} color="#E2B4FF" />
          </svg>
        </AbsoluteFill>
      </DepthLayer>
      <DepthLayer depth="foreground">
        {/* desk lamp: warm pool from the right */}
        <AbsoluteFill style={{ background: `radial-gradient(ellipse at 88% 92%, ${rgba("#FFD49A", 0.28)} 0%, ${rgba("#FFB070", 0.1)} 35%, rgba(0,0,0,0) 60%)`, mixBlendMode: "screen" }} />
        <Motes seed="s63m" n={24} color="#FFE2B0" t={t} size={2.2} opacity={0.3} />
        <Grade shadows="#120810" highlights="#FFE2B0" strength={0.2} />
      </DepthLayer>
    </TactileStage>
  );
};
