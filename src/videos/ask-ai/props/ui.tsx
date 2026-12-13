/**
 * Shared overlay pieces for video 4's later parts: pill captions, stamps and chapter cards, all with the
 * three-phase spring entry used across the video.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { threePhaseEntry, rgba, shade } from "../../../components/hybrid-kit";
import { FONT } from "../../only-one/props/cine";
import { PAL } from "./palette";

/** a pill caption at (x, y) in screen px, in at `inAt`, out at `outAt` (local frames) */
export const Pill: React.FC<{ inAt: number; outAt?: number; x?: number; y?: number; c: string; size?: number; solid?: boolean; children: React.ReactNode }> = ({ inAt, outAt = 1e9, x = 960, y = 1000, c, size = 42, solid = false, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = threePhaseEntry({ frame, fps, delay: inAt, preset: "SNAPPY_POP", from: { x: 0, y: 30 } });
  const x2 = threePhaseEntry({ frame, fps, delay: outAt, preset: "SNAPPY_POP", mode: "exit", from: { x: 0, y: -20 } });
  const o = e.opacity * x2.opacity;
  if (o < 0.01) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) translate(${e.x}px, ${e.y + x2.y}px) scale(${e.scale * x2.scale})`, opacity: o, padding: "10px 34px", borderRadius: 999, background: solid ? c : rgba(PAL.ink, 0.9), border: `4px solid ${c}`, color: solid ? ([PAL.yellow, PAL.lime, PAL.cyan, PAL.sky, PAL.green] as string[]).includes(c) ? PAL.ink : PAL.white : c, fontFamily: FONT, fontWeight: 900, fontSize: size, letterSpacing: 2, whiteSpace: "nowrap", boxShadow: `0 0 40px ${rgba(c, 0.3)}` }}>
      {children}
    </div>
  );
};

/** a tilted rubber stamp */
export const Stamp: React.FC<{ inAt: number; outAt?: number; x?: number; y?: number; c?: string; size?: number; rot?: number; children: React.ReactNode }> = ({ inAt, outAt = 1e9, x = 960, y = 540, c = PAL.magenta, size = 56, rot = -6, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e = threePhaseEntry({ frame, fps, delay: inAt, preset: "HEAVY_SLAM", from: { x: 0, y: -60 } });
  const x2 = threePhaseEntry({ frame, fps, delay: outAt, preset: "SNAPPY_POP", mode: "exit", from: { x: 0, y: -30 } });
  const o = e.opacity * x2.opacity;
  if (o < 0.01) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) translate(${e.x}px, ${e.y + x2.y}px) rotate(${rot}deg) scale(${e.scale * x2.scale})`, opacity: o, padding: "10px 36px", borderRadius: 18, background: rgba(PAL.ink, 0.88), border: `7px solid ${c}`, color: c, fontFamily: FONT, fontWeight: 900, fontSize: size, letterSpacing: 5, whiteSpace: "nowrap" }}>
      {children}
    </div>
  );
};

/** STEP n · STATION n OF 7 + big title, slammed in, optional lift to the top */
export const ChapterCard: React.FC<{ stepAt: number; titleAt: number; outAt?: number; step: string; title: string; c: string; y?: number; lift?: number }> = ({ stepAt, titleAt, outAt = 1e9, step, title, c, y = 380, lift = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const e1 = threePhaseEntry({ frame, fps, delay: stepAt, preset: "HEAVY_SLAM", from: { x: 0, y: -50 } });
  const e2 = threePhaseEntry({ frame, fps, delay: titleAt, preset: "HEAVY_SLAM", from: { x: 0, y: 80 } });
  const x2 = threePhaseEntry({ frame, fps, delay: outAt, preset: "SNAPPY_POP", mode: "exit", from: { x: 0, y: -60 } });
  if (e1.opacity * x2.opacity < 0.01) return null;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: x2.opacity, transform: `translateY(${x2.y - lift}px)`, pointerEvents: "none" }}>
      <div style={{ position: "absolute", left: 960, top: y - 70, transform: `translate(-50%, 0) translate(${e1.x}px, ${e1.y}px) scale(${e1.scale})`, opacity: e1.opacity, padding: "8px 30px", borderRadius: 999, background: c, color: ([PAL.yellow, PAL.lime, PAL.cyan, PAL.sky] as string[]).includes(c) ? PAL.ink : PAL.white, fontFamily: FONT, fontWeight: 900, fontSize: 34, letterSpacing: 5, whiteSpace: "nowrap" }}>{step}</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: y, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 150, letterSpacing: 8, color: PAL.white, opacity: e2.opacity, transform: `translate(${e2.x}px, ${e2.y}px) scale(${e2.scale})`, textShadow: `0 7px 0 ${shade(c, 0.4)}, 0 14px 0 ${shade(PAL.violet, 0.5)}, 0 0 70px ${rgba(c, 0.6)}` }}>{title}</div>
    </div>
  );
};

/** a check mark / cross drawn as strokes (Nunito lacks ✓ ✕ glyph weights we want) */
export const Tick: React.FC<{ x: number; y: number; s: number; c: string }> = ({ x, y, s, c }) => (
  <path d={`M ${x - 20 * s} ${y} L ${x - 6 * s} ${y + 14 * s} L ${x + 22 * s} ${y - 16 * s}`} stroke={c} strokeWidth={8 * s} fill="none" strokeLinecap="round" strokeLinejoin="round" />
);
export const Cross: React.FC<{ x: number; y: number; s: number; c: string }> = ({ x, y, s, c }) => (
  <path d={`M ${x - 18 * s} ${y - 18 * s} L ${x + 18 * s} ${y + 18 * s} M ${x + 18 * s} ${y - 18 * s} L ${x - 18 * s} ${y + 18 * s}`} stroke={c} strokeWidth={8 * s} fill="none" strokeLinecap="round" />
);
