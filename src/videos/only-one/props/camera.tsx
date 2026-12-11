/**
 * Focus camera for video 3: push into a world point and carry it toward a screen point, with depth parallax.
 * Each plane gets zoom^p and shift·p, so far planes barely move and near planes rush past.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { threePhaseEntry, rgba } from "../../../components/hybrid-kit";
import { FONT } from "./cine";

export type Pt = { x: number; y: number };

export const FocusLayer: React.FC<{
  zoom: number;
  focus: Pt;
  /** 0..1: how far the focus point has travelled toward `to` */
  carry?: number;
  to?: Pt;
  p?: number;
  rot?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ zoom, focus, carry = 0, to = { x: 960, y: 540 }, p = 1, rot = 0, children, style }) => {
  const s = Math.pow(Math.max(0.01, zoom), p);
  const dx = (to.x - focus.x) * carry * p;
  const dy = (to.y - focus.y) * carry * p;
  return (
    <AbsoluteFill style={{ transform: `translate(${dx}px, ${dy}px) rotate(${rot * Math.min(1, p)}deg) scale(${s})`, transformOrigin: `${focus.x}px ${focus.y}px`, ...style }}>
      {children}
    </AbsoluteFill>
  );
};

/** where a world point lands on screen under the same camera (p = 1 plane) */
export function camPoint(pt: Pt, zoom: number, focus: Pt, carry = 0, to: Pt = { x: 960, y: 540 }): Pt {
  return { x: focus.x + (pt.x - focus.x) * zoom + (to.x - focus.x) * carry, y: focus.y + (pt.y - focus.y) * zoom + (to.y - focus.y) * carry };
}

/** HUD pill label that slams in with anticipation → overshoot → settle. */
export const Pill: React.FC<{
  frame: number;
  fps: number;
  at: number;
  x: number;
  y: number;
  children: React.ReactNode;
  color?: string;
  bg?: string;
  size?: number;
  from?: Pt;
  out?: number;
  anchor?: "center" | "left";
  mono?: boolean;
}> = ({ frame, fps, at, x, y, children, color = "#FFFFFF", bg = "rgba(14,8,40,0.78)", size = 44, from = { x: 0, y: 40 }, out, anchor = "center", mono = false }) => {
  const e = threePhaseEntry({ frame, fps, delay: at, preset: "SNAPPY_POP", from });
  const x2 = out !== undefined ? threePhaseEntry({ frame, fps, delay: out, preset: "SNAPPY_POP", mode: "exit", from: { x: 0, y: -30 } }) : null;
  const o = e.opacity * (x2 ? x2.opacity : 1);
  if (o <= 0.001) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(${anchor === "center" ? "-50%" : "0"}, -50%) translate(${e.x + (x2?.x ?? 0)}px, ${e.y + (x2?.y ?? 0)}px) scale(${e.scale * (x2?.scale ?? 1)})`,
        opacity: o,
        padding: `${size * 0.22}px ${size * 0.55}px`,
        borderRadius: 999,
        background: bg,
        border: `3px solid ${rgba(color, 0.5)}`,
        boxShadow: `0 0 ${size * 0.8}px ${rgba(color, 0.35)}`,
        color,
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: size,
        letterSpacing: 1,
        whiteSpace: "nowrap",
        fontVariantNumeric: mono ? "tabular-nums" : undefined,
      }}
    >
      {children}
    </div>
  );
};

/** 1234567 → "1,234,567" */
export const commas = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
