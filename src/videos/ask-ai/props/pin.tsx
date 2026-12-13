/**
 * Map pins for the meaning map (video 4, Part 3): a chunky teardrop pin with 3 tonal steps + rim,
 * a pale face disc holding a small icon, a word chip above it and a tinted ground shadow at the tip.
 * Pins are billboards: always upright, sized by the ground point's perspective scale.
 */
import React from "react";
import { rgba, shade, mix } from "../../../components/hybrid-kit";
import { FONT } from "../../only-one/props/cine";
import { PAL, tones3 } from "./palette";

/** teardrop outline, tip at (x, tipY), head radius r (head centre at tipY − 2.3 r) */
export const pinPath = (x: number, tipY: number, r: number) => {
  const cy = tipY - r * 2.3;
  return `M ${x} ${tipY} C ${x - r * 0.5} ${tipY - r * 0.8} ${x - r} ${cy + r * 0.85} ${x - r} ${cy} A ${r} ${r} 0 1 1 ${x + r} ${cy} C ${x + r} ${cy + r * 0.85} ${x + r * 0.5} ${tipY - r * 0.8} ${x} ${tipY} Z`;
};

export type IconName = "sky" | "cloud" | "cat" | "dog" | "tower" | "clock" | "crown" | "tiara" | "man" | "woman" | "query" | "wave" | "coin" | "doc";

/** icons drawn in a unit box (≈ −1..1), stroke/fill in colour c */
export const PinIcon: React.FC<{ name: IconName; c: string }> = ({ name, c }) => {
  const sw = 0.16;
  switch (name) {
    case "query":
      return <text x={0} y={0.62} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={1.9} fill={c}>?</text>;
    case "wave":
      return (
        <g fill="none" stroke={PAL.azure} strokeWidth={sw} strokeLinecap="round">
          {[-0.45, 0.05, 0.55].map((y) => <path key={y} d={`M -0.85 ${y} Q -0.42 ${y - 0.28} 0 ${y} T 0.85 ${y}`} />)}
        </g>
      );
    case "coin":
      return (
        <g>
          <ellipse cx={0.08} cy={0.1} rx={0.72} ry={0.72} fill={shade(PAL.yellow, 0.35)} />
          <circle cx={0} cy={0} r={0.72} fill={PAL.yellow} />
          <circle cx={0} cy={0} r={0.52} fill="none" stroke={shade(PAL.yellow, 0.35)} strokeWidth={0.08} />
          <text x={0} y={0.3} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={0.85} fill={shade(PAL.yellow, 0.45)}>$</text>
        </g>
      );
    case "doc":
      return (
        <g>
          <path d="M -0.55 -0.85 L 0.3 -0.85 L 0.6 -0.55 L 0.6 0.85 L -0.55 0.85 Z" fill={PAL.white} stroke={c} strokeWidth={0.08} strokeLinejoin="round" />
          {[-0.45, -0.2, 0.05].map((y) => <path key={y} d={`M -0.35 ${y} L 0.38 ${y}`} stroke={c} strokeWidth={0.08} strokeLinecap="round" />)}
          <circle cx={0.28} cy={0.5} r={0.3} fill={PAL.yellow} stroke={shade(PAL.yellow, 0.4)} strokeWidth={0.06} />
        </g>
      );
    case "sky":
      return (
        <g>
          <circle cx={0.1} cy={-0.05} r={0.42} fill={PAL.yellow} />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((k) => {
            const a = (k / 8) * Math.PI * 2;
            return <path key={k} d={`M ${0.1 + Math.cos(a) * 0.58} ${-0.05 + Math.sin(a) * 0.58} L ${0.1 + Math.cos(a) * 0.78} ${-0.05 + Math.sin(a) * 0.78}`} stroke={PAL.yellow} strokeWidth={sw * 0.8} strokeLinecap="round" />;
          })}
          <path d="M -0.95 0.62 Q 0 0.38 0.95 0.62" stroke={c} strokeWidth={sw} fill="none" strokeLinecap="round" />
        </g>
      );
    case "cloud":
      return <path d="M -0.75 0.42 A 0.32 0.32 0 0 1 -0.55 -0.1 A 0.42 0.42 0 0 1 0.2 -0.32 A 0.36 0.36 0 0 1 0.78 0.05 A 0.2 0.2 0 0 1 0.72 0.42 Z" fill={c} />;
    case "cat":
      return (
        <g>
          <path d="M -0.7 -0.15 L -0.62 -0.85 L -0.2 -0.45 L 0.2 -0.45 L 0.62 -0.85 L 0.7 -0.15 A 0.72 0.62 0 0 1 -0.7 -0.15 Z" fill={c} />
          <circle cx={-0.27} cy={0.05} r={0.1} fill={PAL.ink} />
          <circle cx={0.27} cy={0.05} r={0.1} fill={PAL.ink} />
          <path d="M -0.08 0.25 L 0.08 0.25 L 0 0.34 Z" fill={PAL.pink} />
          {[-1, 1].map((s) => <path key={s} d={`M ${s * 0.2} 0.32 L ${s * 0.85} 0.22 M ${s * 0.2} 0.38 L ${s * 0.85} 0.44`} stroke={PAL.ink} strokeWidth={0.05} strokeLinecap="round" />)}
        </g>
      );
    case "dog":
      return (
        <g>
          <ellipse cx={0} cy={0.02} rx={0.55} ry={0.6} fill={c} />
          <ellipse cx={-0.62} cy={-0.05} rx={0.22} ry={0.48} fill={shade(c, 0.3)} transform="rotate(18 -0.62 -0.05)" />
          <ellipse cx={0.62} cy={-0.05} rx={0.22} ry={0.48} fill={shade(c, 0.3)} transform="rotate(-18 0.62 -0.05)" />
          <circle cx={-0.2} cy={-0.08} r={0.09} fill={PAL.ink} />
          <circle cx={0.2} cy={-0.08} r={0.09} fill={PAL.ink} />
          <ellipse cx={0} cy={0.28} rx={0.17} ry={0.12} fill={PAL.ink} />
        </g>
      );
    case "tower":
      return (
        <g fill="none" stroke={c} strokeWidth={sw * 0.9} strokeLinecap="round" strokeLinejoin="round">
          <path d="M -0.62 0.85 Q -0.2 0.1 -0.08 -0.85 M 0.62 0.85 Q 0.2 0.1 0.08 -0.85" />
          <path d="M -0.48 0.3 L 0.48 0.3 M -0.3 -0.15 L 0.3 -0.15" />
          <path d="M -0.35 0.85 Q 0 0.5 0.35 0.85" />
        </g>
      );
    case "clock":
      return (
        <g>
          <rect x={-0.34} y={-0.45} width={0.68} height={1.3} rx={0.06} fill={c} />
          <path d="M -0.42 -0.45 L 0 -0.95 L 0.42 -0.45 Z" fill={c} />
          <circle cx={0} cy={-0.12} r={0.22} fill={PAL.white} />
          <path d="M 0 -0.12 L 0 -0.26 M 0 -0.12 L 0.1 -0.08" stroke={PAL.ink} strokeWidth={0.06} strokeLinecap="round" />
        </g>
      );
    case "crown":
      return <path d="M -0.8 0.5 L -0.8 -0.4 L -0.4 0 L 0 -0.65 L 0.4 0 L 0.8 -0.4 L 0.8 0.5 Z" fill={PAL.yellow} stroke={shade(PAL.yellow, 0.4)} strokeWidth={0.08} strokeLinejoin="round" />;
    case "tiara":
      return (
        <g>
          <path d="M -0.85 0.45 Q 0 -0.15 0.85 0.45 L 0.7 0.6 Q 0 0.1 -0.7 0.6 Z" fill={PAL.yellow} />
          <path d="M -0.42 0.2 L -0.3 -0.3 L -0.12 0.08 L 0 -0.62 L 0.12 0.08 L 0.3 -0.3 L 0.42 0.2" fill={PAL.yellow} stroke={shade(PAL.yellow, 0.4)} strokeWidth={0.06} strokeLinejoin="round" />
          <circle cx={0} cy={-0.62} r={0.14} fill={PAL.pink} />
        </g>
      );
    case "man":
      return (
        <g fill={c}>
          <circle cx={0} cy={-0.38} r={0.34} />
          <path d="M -0.72 0.85 Q -0.7 0.08 0 0.08 Q 0.7 0.08 0.72 0.85 Z" />
        </g>
      );
    case "woman":
      return (
        <g fill={c}>
          <path d="M -0.42 0.05 Q -0.52 -0.78 0 -0.8 Q 0.52 -0.78 0.42 0.05 Z" fill={shade(c, 0.3)} />
          <circle cx={0} cy={-0.38} r={0.3} />
          <path d="M -0.72 0.85 Q -0.6 0.1 0 0.1 Q 0.6 0.1 0.72 0.85 Z" />
        </g>
      );
  }
};

export const MapPin: React.FC<{
  x: number;
  tipY: number;
  r: number;
  color: string;
  icon: IconName;
  word?: string;
  /** 0..1 word chip visibility */
  chip?: number;
  glow?: number;
  opacity?: number;
  scaleX?: number;
  scaleY?: number;
  /** extra lift of the pin above its ground point (drop-in), px */
  lift?: number;
}> = ({ x, tipY, r, color, icon, word, chip = 1, glow = 0, opacity = 1, scaleX = 1, scaleY = 1, lift = 0 }) => {
  const t = tones3(color);
  const cy = tipY - r * 2.3;
  const shadowK = Math.max(0.25, 1 - lift / (r * 8));
  return (
    <g opacity={opacity}>
      {/* tinted ground shadow at the tip (shrinks while the pin is lifted) */}
      <ellipse cx={x} cy={tipY} rx={r * 0.9 * shadowK} ry={r * 0.3 * shadowK} fill={rgba(shade(color, 0.6), 0.55)} />
      <g transform={`translate(${x} ${tipY - lift}) scale(${scaleX} ${scaleY}) translate(${-x} ${-tipY})`}>
        {glow > 0.01 ? <circle cx={x} cy={cy} r={r * 2.2} fill={rgba(color, 0.35 * glow)} filter="url(#ab-blur12)" /> : null}
        {/* side tone (offset copy) + body */}
        <path d={pinPath(x + r * 0.14, tipY + r * 0.06, r)} fill={t.side} />
        <path d={pinPath(x, tipY, r)} fill={t.base} />
        {/* lit left band + rim */}
        <path d={`M ${x - r * 0.72} ${cy + r * 0.1} A ${r * 0.78} ${r * 0.78} 0 0 1 ${x + r * 0.3} ${cy - r * 0.72}`} stroke={t.top} strokeWidth={r * 0.18} fill="none" strokeLinecap="round" opacity={0.8} />
        <path d={`M ${x - r * 0.55} ${cy - r * 0.62} A ${r * 0.85} ${r * 0.85} 0 0 1 ${x + r * 0.2} ${cy - r * 0.84}`} stroke={t.rim} strokeWidth={r * 0.07} fill="none" strokeLinecap="round" />
        {/* face disc + icon */}
        <circle cx={x} cy={cy} r={r * 0.68} fill={mix(PAL.white, color, 0.12)} />
        <circle cx={x} cy={cy} r={r * 0.68} fill="none" stroke={t.side} strokeWidth={r * 0.06} />
        <g transform={`translate(${x} ${cy}) scale(${r * 0.5})`}>
          <PinIcon name={icon} c={shade(color, 0.35)} />
        </g>
      </g>
      {word && chip > 0.01 ? (
        <g transform={`translate(${x} ${cy - lift - r * 1.55}) scale(${chip})`} opacity={Math.min(1, chip)}>
          <rect x={-(word.length * r * 0.36 + r * 0.6) / 2} y={-r * 0.5} width={word.length * r * 0.36 + r * 0.6} height={r} rx={r * 0.5} fill={PAL.ink} stroke={color} strokeWidth={Math.max(1.5, r * 0.08)} />
          <text x={0} y={r * 0.2} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={r * 0.58} fill={PAL.white}>{word}</text>
        </g>
      ) : null}
    </g>
  );
};
