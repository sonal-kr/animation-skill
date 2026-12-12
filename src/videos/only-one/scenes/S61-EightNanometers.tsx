/**
 * S61 · Eight Nanometers (global 33232–33470, offset 33232) — the zDive through the High-NA's window lands in macro
 * cross-section on a wafer. Left: the lines today's EUV prints (13 nm, Part 4's number), under its last mirror and a
 * narrow cone. Right: the High-NA's bigger mirror, flat resist. "print lines": a wide cone ignites and scans across,
 * finer lines grow up behind it, hot then settling. "as fine as 8 nanometers": the 8 nm bracket slams; the 13 nm side
 * dims. Whip(right) → S62.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack } from "../../../components/hybrid-kit";
import { Grade, SVG, Motes } from "../props/cine";
import { SiliconSlab, Dish, Cone, Ridge, WidthBracket, MachineLabel, WAFER_Y } from "../props/finer";
import { P15, W15 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** 13 nm = 46 px, so 8 nm = 28 px */
const OLD = { cx: 500, w: 46, n: 7, dish: { cy: 96, w: 190 } };
const NEW = { cx: 1400, w: 28, n: 13, dish: { cy: 92, w: 340 } };
const H = 96;
const lineX = (g: typeof OLD, i: number) => g.cx - (g.n * 2 * g.w - g.w) / 2 + i * 2 * g.w;

export const S61EightNanometers: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P15.S61.offset;
  const L = (g: number) => g - o;
  const t = frame + 4000;

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.0, fx: 960, fy: 560 } },
    { frame: L(W15.print) - 6, value: { z: 1.06, fx: 1120, fy: 560 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W15.n8) - 12, value: { z: 1.24, fx: 1320, fy: 620 }, preset: "TACTILE_WEIGHT" },
  ]);
  const z = cam.z * (1 + 0.002 * Math.sin(frame / 31));
  const world: React.CSSProperties = { transform: `translate(${960 - cam.fx * z}px, ${540 - cam.fy * z}px) scale(${z})`, transformOrigin: "0 0" };

  // ── printing: the wide cone ignites, its apex scans the lines, each grows as it passes ──
  const P0 = L(W15.print) - 2;
  const STEP = 4;
  const ign = springAt(frame, fps, "SNAPPY_POP", P0 - 6);
  const scanI = interpolate(frame, [P0, P0 + STEP * (NEW.n - 1)], [0, NEW.n - 1], clamp);
  const settleApex = springAt(frame, fps, "TACTILE_WEIGHT", P0 + STEP * NEW.n + 4);
  const apexScan = lineX(NEW, 0) + NEW.w / 2 + scanI * 2 * NEW.w;
  const apexX = apexScan + (NEW.cx - apexScan) * settleApex;
  const newLines = Array.from({ length: NEW.n }, (_, i) => {
    const at = P0 + i * STEP;
    return { grow: springAt(frame, fps, "SNAPPY_POP", at), fresh: frame < at ? 0 : Math.exp(-(frame - at) / 22) };
  });

  const dimOld = interpolate(frame, [L(W15.n8) - 4, L(W15.n8) + 12], [1, 0.5], clamp);
  const b8 = springAt(frame, fps, "HEAVY_SLAM", L(W15.n8) - 4);
  const b13 = springAt(frame, fps, "SNAPPY_POP", 12);
  const lab = (i: number) => springAt(frame, fps, "SNAPPY_POP", 6 + i * 5);
  const mid = Math.floor(NEW.n / 2), midOld = Math.floor(OLD.n / 2);

  return (
    <TactileStage mode="labViolet" baseColor="#0E0830" palette={{ shadow: "#06031A", accents: ["#B46BFF", "#E2B4FF", "#5BE0FF"] }} vignette={0.45} grain={0.05}>
      <DepthLayer depth="subject">
        <AbsoluteFill style={world}>
          <svg width={1920} height={1080} style={SVG}>
            <defs>
              <linearGradient id="s61-bg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#0A0624" />
                <stop offset="1" stopColor="#22124E" />
              </linearGradient>
            </defs>
            <rect x={-400} y={-300} width={2700} height={1700} fill="url(#s61-bg)" />
            {/* the divider between the two machines */}
            <line x1={950} y1={40} x2={950} y2={WAFER_Y - 10} stroke="#6A5AA8" strokeWidth={3} strokeDasharray="10 12" opacity={0.6} />
            <Dish cx={OLD.cx} cy={OLD.dish.cy} w={OLD.dish.w} id="old" glow={0.6 * dimOld} />
            <Dish cx={NEW.cx} cy={NEW.dish.cy} w={NEW.dish.w} id="new" glow={ign} />
            <Cone x0={OLD.cx - OLD.dish.w + 20} x1={OLD.cx + OLD.dish.w - 20} y0={OLD.dish.cy + 18} ax={OLD.cx} ay={WAFER_Y - H - 8} on={0.55 * dimOld} t={t} id="old" />
            <Cone x0={NEW.cx - NEW.dish.w + 24} x1={NEW.cx + NEW.dish.w - 24} y0={NEW.dish.cy + 30} ax={apexX} ay={WAFER_Y - H - 8} on={Math.min(1, ign)} t={t} id="new" />
            <SiliconSlab t={t} />
            {Array.from({ length: OLD.n }, (_, i) => <Ridge key={`o${i}`} x={lineX(OLD, i)} w={OLD.w} h={H} grow={1} fresh={0} />)}
            {newLines.map((l, i) => <Ridge key={`n${i}`} x={lineX(NEW, i)} w={NEW.w} h={H} grow={l.grow} fresh={l.fresh} />)}
            <WidthBracket x0={lineX(OLD, midOld)} x1={lineX(OLD, midOld) + OLD.w} y={WAFER_Y - H - 22} label="13 nm" p={b13} dim={dimOld} />
            <WidthBracket x0={lineX(NEW, mid)} x1={lineX(NEW, mid) + NEW.w} y={WAFER_Y - H - 22} label="8 nm" p={b8} color="#F2E2FF" />
            <MachineLabel x={OLD.cx} y={OLD.dish.cy + 90} text="EUV" p={lab(0)} dim={dimOld} />
            <MachineLabel x={NEW.cx} y={NEW.dish.cy + 104} text="HIGH-NA" p={lab(1)} />
          </svg>
        </AbsoluteFill>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Motes seed="s61m" n={46} color="#E2B4FF" t={t} size={3} opacity={0.45} />
        <Grade shadows="#06031A" highlights="#F2E2FF" strength={0.22} />
      </DepthLayer>
    </TactileStage>
  );
};
