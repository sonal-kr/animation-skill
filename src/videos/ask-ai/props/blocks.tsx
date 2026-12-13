/**
 * Word blocks: the recurring "token" object of video 4. A chunky rounded slab with a lit top face,
 * a darker extruded side (2.5D), a rim highlight and the word printed on its face.
 * Also: a soft chat bubble and a blinking caret.
 */
import React from "react";
import { rgba } from "../../../components/hybrid-kit";
import { FONT } from "../../only-one/props/cine";
import { tones3, inkOn } from "./palette";

/** width of a block for a word at height h */
export const blockW = (text: string, h: number) => Math.max(h * 1.1, text.length * h * 0.36 + h * 0.62);

export const WordBlock: React.FC<{
  x: number;
  y: number;
  text: string;
  color: string;
  h?: number;
  /** extrusion depth (px, toward the viewer's lower right) */
  depth?: number;
  glow?: number;
  scaleX?: number;
  scaleY?: number;
  rot?: number;
  opacity?: number;
  /** ghosted candidate look (outline + translucent) */
  ghost?: number;
}> = ({ x, y, text, color, h = 80, depth, glow = 0, scaleX = 1, scaleY = 1, rot = 0, opacity = 1, ghost = 0 }) => {
  const w = blockW(text, h);
  const d = depth ?? h * 0.16;
  const t = tones3(color);
  const r = h * 0.24;
  const fs = h * 0.5;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${scaleX} ${scaleY})`} opacity={opacity}>
      {glow > 0.01 ? <rect x={-w / 2 - h * 0.3} y={-h / 2 - h * 0.3} width={w + h * 0.6} height={h * 1.6} rx={h * 0.6} fill={rgba(color, 0.35 * glow)} filter="url(#ab-blur12)" /> : null}
      {/* tinted contact shadow */}
      <rect x={-w / 2 + d * 0.6} y={-h / 2 + d * 1.6} width={w} height={h} rx={r} fill={rgba(t.deep, 0.45 * (1 - ghost))} />
      {/* extruded side */}
      <rect x={-w / 2 + d * 0.35} y={-h / 2 + d} width={w} height={h} rx={r} fill={t.side} opacity={1 - ghost * 0.8} />
      {/* face */}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill={ghost > 0.5 ? rgba(color, 0.16) : t.base} stroke={ghost > 0.01 ? color : "none"} strokeWidth={ghost > 0.01 ? 3 : 0} strokeDasharray={ghost > 0.5 ? "8 6" : undefined} />
      {/* top light band + rim */}
      {ghost < 0.5 ? <rect x={-w / 2 + r * 0.6} y={-h / 2 + h * 0.08} width={w - r * 1.2} height={h * 0.2} rx={h * 0.1} fill={t.top} opacity={0.55} /> : null}
      {ghost < 0.5 ? <path d={`M ${-w / 2 + r} ${-h / 2 + 2} L ${w / 2 - r} ${-h / 2 + 2}`} stroke={t.rim} strokeWidth={3} strokeLinecap="round" opacity={0.9} /> : null}
      <text x={0} y={fs * 0.36} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={fs} fill={ghost > 0.5 ? color : inkOn(color)} letterSpacing={0.5}>
        {text}
      </text>
    </g>
  );
};

/** shared SVG filters for video 4 (put once inside any <svg>) */
export const AskDefs: React.FC = () => (
  <defs>
    <filter id="ab-blur12" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={12} /></filter>
    <filter id="ab-blur30" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={30} /></filter>
    <filter id="ab-blur6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={6} /></filter>
  </defs>
);

/** blinking text caret */
export const Caret: React.FC<{ x: number; y: number; h: number; frame: number; color: string; on?: boolean }> = ({ x, y, h, frame, color, on }) => {
  const vis = on ?? Math.floor(frame / 18) % 2 === 0;
  return vis ? <rect x={x} y={y - h / 2} width={h * 0.09} height={h} rx={h * 0.04} fill={color} /> : null;
};
