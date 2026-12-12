/**
 * S62 · For The 2030s (global 33440–33760, offset 33440) — the whip lands top-down on a drafting table at night: a
 * blueprint under a warm lamp. "And an even bigger version…": the machine we know and the High-NA are already on the
 * sheet as dashed outlines from one corner; a pencil draws a third, much bigger outline around both on "bigger …
 * already being designed", then its window and porthole; a scale figure stands at the side. "for the 2030s": the
 * camera moves to the title block (NEXT GENERATION · IN DESIGN) and a red stamp slams 2030s into the FOR box.
 * matchMorph(the stamp → the planner's 2025 header) → S63.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack } from "../../../components/hybrid-kit";
import { Grade, SVG, Motes } from "../props/cine";
import { SteelRuler } from "../props/printshop";
import { DraftingDesk, BlueSheet, TitleBlock, Stamp, Pencil, Mug, Eraser, ScaleFigure, Label, outlinePts, windowPts, portPt, partial, polyD, LINE, STAMP, GROUND, ORIGIN_X } from "../props/blueprint";
import { P15, W15 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const sm = (k: number) => k * k * (3 - 2 * k);
const K = { euv: 0.36, hna: 0.464, next: 0.63 };
const CAM_END = { z: 1.4, fx: STAMP.x, fy: STAMP.y - 40 };

/** the stamp on screen at the end of S62 (for the matchMorph) */
const sx = (x: number) => 960 + (x - CAM_END.fx) * CAM_END.z;
const sy = (y: number) => 540 + (y - CAM_END.fy) * CAM_END.z;
const SW = (STAMP.w / 2) * CAM_END.z, SH = (STAMP.h / 2) * CAM_END.z;
export const S62_STAMP_PATH = `M ${sx(STAMP.x) - SW} ${sy(STAMP.y) - SH} L ${sx(STAMP.x) + SW} ${sy(STAMP.y) - SH} L ${sx(STAMP.x) + SW} ${sy(STAMP.y) + SH} L ${sx(STAMP.x) - SW} ${sy(STAMP.y) + SH} Z`;

export const S62ForThe2030s: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P15.S62.offset;
  const L = (g: number) => g - o;
  const t = frame + 2000;

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.0, fx: 960, fy: 548 } },
    { frame: L(W15.bigger) - 10, value: { z: 1.08, fx: 860, fy: 600 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W15.y2030s) - 18, value: CAM_END, preset: "TACTILE_WEIGHT" },
  ]);
  const STAMP_AT = L(W15.y2030s) - 2;
  const thump = frame >= STAMP_AT ? 5 * Math.exp(-(frame - STAMP_AT) / 5) * Math.sin((frame - STAMP_AT) * 2.1) : 0;
  const z = cam.z * (1 + 0.002 * Math.sin(frame / 37));
  const world: React.CSSProperties = { transform: `translate(${960 - cam.fx * z}px, ${540 - cam.fy * z + thump}px) scale(${z})`, transformOrigin: "0 0" };

  // ── the two known outlines, then the big one drawn by the pencil ──
  const old1 = springAt(frame, fps, "SNAPPY_POP", 6);
  const old2 = springAt(frame, fps, "SNAPPY_POP", 11);
  const D0 = L(W15.bigger) - 4, D1 = L(W15.designedEnd);
  const draw = sm(interpolate(frame, [D0, D1], [0, 1], clamp));
  const det = sm(interpolate(frame, [D1, D1 + 22], [0, 1], clamp));
  const big = partial(outlinePts(K.next), draw);
  const win = partial(windowPts(K.next), det);
  const port = portPt(K.next);
  const penTip = draw < 1 ? big.tip : det < 1 ? win.tip : win.tip;
  const lift = sm(interpolate(frame, [D1 + 24, D1 + 50], [0, 1], clamp));
  const penIn = sm(interpolate(frame, [D0 - 20, D0], [0, 1], clamp));
  const penX = penTip.x + 300 * (1 - penIn) + 520 * lift;
  const penY = penTip.y - 240 * (1 - penIn) - 160 * lift;

  const stampP = springAt(frame, fps, "HEAVY_SLAM", STAMP_AT - 8);
  const titleP = interpolate(frame, [4, 24], [0, 1], clamp);

  return (
    <TactileStage mode="voidNight" baseColor="#2A160C" palette={{ shadow: "#120804", accents: ["#FF4A5A", "#EAF4FF", "#FFC77A"] }} vignette={0.5} grain={0.05}>
      <DepthLayer depth="subject">
        <AbsoluteFill style={world}>
          <svg width={1920} height={1080} style={SVG}>
            <DraftingDesk />
            <BlueSheet />
            {/* known machines: dashed */}
            <path d={polyD(outlinePts(K.euv))} stroke={LINE} strokeWidth={3} strokeDasharray="12 9" fill="none" opacity={0.75 * Math.min(1, old1)} />
            <path d={polyD(outlinePts(K.hna))} stroke={LINE} strokeWidth={3} strokeDasharray="12 9" fill="none" opacity={0.75 * Math.min(1, old2)} />
            <Label x={ORIGIN_X + 380 * K.euv} y={GROUND - 650 * K.euv - 14} text="EUV" p={old1} size={34} />
            <Label x={ORIGIN_X + 380 * K.hna} y={GROUND - 650 * K.hna - 14} text="HIGH-NA" p={old2} size={34} />
            {/* the next one */}
            <path d={big.d} stroke={LINE} strokeWidth={6} fill="none" strokeLinejoin="round" strokeLinecap="round" />
            {det > 0 ? <path d={win.d} stroke={LINE} strokeWidth={4} fill="none" strokeLinejoin="round" /> : null}
            {det > 0 ? <circle cx={port.x} cy={port.y} r={port.r} stroke={LINE} strokeWidth={4} fill="none" strokeDasharray={`${2 * Math.PI * port.r * det} 2000`} /> : null}
            <Label x={ORIGIN_X + 380 * K.next} y={GROUND - 650 * K.next - 18} text="NEXT" p={springAt(frame, fps, "SNAPPY_POP", D1 - 10)} size={50} />
            {/* height arrows: each one taller */}
            {[K.euv, K.hna, K.next].map((k, i) => {
              const p = i < 2 ? Math.min(1, [old1, old2][i]) : det;
              const x = ORIGIN_X + 1490 * K.next + 28 + i * 0;
              return p > 0.01 ? <line key={i} x1={x - 12} x2={x + 12} y1={GROUND - 650 * k} y2={GROUND - 650 * k} stroke={LINE} strokeWidth={3} opacity={0.8 * p} /> : null;
            })}
            <line x1={ORIGIN_X + 1490 * K.next + 28} y1={GROUND} x2={ORIGIN_X + 1490 * K.next + 28} y2={GROUND - 650 * K.next * det} stroke={LINE} strokeWidth={2.5} opacity={0.7} />
            <ScaleFigure x={238} y={GROUND} h={105} p={Math.min(1, old1)} />
            <TitleBlock p={titleP} />
            <Stamp p={stampP} text="2030s" />
            {/* desk props */}
            <SteelRuler x={260} y={1010} w={900} label="1 : 50" />
            <Eraser x={1600} y={140} />
            <Mug x={1840} y={420} t={t} />
            <Pencil x={penX} y={penY} lift={lift} glow={draw > 0 && draw < 1 ? 1 : 0} />
          </svg>
        </AbsoluteFill>
      </DepthLayer>
      <DepthLayer depth="foreground">
        {/* the lamp's warm pool from the upper left */}
        <AbsoluteFill style={{ background: "radial-gradient(ellipse at 22% 18%, rgba(255,214,150,0.35) 0%, rgba(255,190,120,0.12) 38%, rgba(0,0,0,0) 62%)", mixBlendMode: "screen" }} />
        <Motes seed="s62m" n={26} color="#FFE2B0" t={t} size={2.4} opacity={0.35} />
        <Grade shadows="#120804" highlights="#FFE2B0" strength={0.22} />
      </DepthLayer>
    </TactileStage>
  );
};
