/**
 * Part 7 · S23 — the "giant solid ball" round the star: two hemispheres that clamp shut, the cutaway ring
 * (the shell sliced through its middle), centre markers, the gap meter, cracks and the shards it breaks
 * into. Plain SVG in stage coordinates (the caller applies the camera).
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";

export const STAR23 = { x: 960, y: 540, r: 120 };
export const RS = 250; // shell inner radius
export const TH = 22; // shell thickness

/** one hemisphere (side −1 = left, +1 = right) with metallic shading and a lat/long grid */
export const Hemisphere: React.FC<{ cx: number; cy: number; side: -1 | 1; flash?: number; id: string }> = ({ cx, cy, side, flash = 0, id }) => {
  const R = RS + TH;
  const d = `M ${cx} ${cy - R} A ${R} ${R} 0 0 ${side > 0 ? 1 : 0} ${cx} ${cy + R} Z`;
  return (
    <g>
      <defs>
        <radialGradient id={`${id}-g`} cx="0.36" cy="0.32" r="0.8" gradientUnits="objectBoundingBox">
          <stop offset="0" stopColor="#D8CCFF" />
          <stop offset="0.45" stopColor="#8A6BD0" />
          <stop offset="1" stopColor="#2E1A5A" />
        </radialGradient>
        <clipPath id={`${id}-c`}>
          <path d={d} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-c)`}>
        <circle cx={cx} cy={cy} r={R} fill={`url(#${id}-g)`} />
        {[0.25, 0.55, 0.82].map((k, i) => (
          <ellipse key={`lo${i}`} cx={cx} cy={cy} rx={R * k} ry={R} fill="none" stroke="#2A1260" strokeWidth={3} opacity={0.45} />
        ))}
        {[-0.7, -0.38, 0, 0.38, 0.7].map((k, i) => (
          <ellipse key={`la${i}`} cx={cx} cy={cy + k * R} rx={R * Math.sqrt(1 - k * k)} ry={R * 0.1 * Math.sqrt(1 - k * k)} fill="none" stroke="#2A1260" strokeWidth={3} opacity={0.4} />
        ))}
        {/* collector panel sheen */}
        <ellipse cx={cx - R * 0.32} cy={cy - R * 0.38} rx={R * 0.3} ry={R * 0.16} fill="#FFFFFF" opacity={0.18} transform={`rotate(-30 ${cx - R * 0.32} ${cy - R * 0.38})`} />
        {flash > 0.01 ? <circle cx={cx} cy={cy} r={R} fill="#FF2A5A" opacity={0.45 * flash} /> : null}
      </g>
      <path d={d} fill="none" stroke="#2A1260" strokeWidth={4} opacity={0.7} />
    </g>
  );
};

/** the shell's cross-section: an annulus with hatching; `crack` 0..1 grows cracks from angle `crackAt` */
export const ShellRing: React.FC<{ cx: number; cy: number; o: number; crack: number; crackAt: number; glow: number }> = ({ cx, cy, o, crack, crackAt, glow }) => {
  if (o <= 0.01) return null;
  const R0 = RS;
  const R1 = RS + TH;
  const ann = `M ${cx - R1} ${cy} A ${R1} ${R1} 0 1 0 ${cx + R1} ${cy} A ${R1} ${R1} 0 1 0 ${cx - R1} ${cy} Z M ${cx - R0} ${cy} A ${R0} ${R0} 0 1 1 ${cx + R0} ${cy} A ${R0} ${R0} 0 1 1 ${cx - R0} ${cy} Z`;
  return (
    <g opacity={o}>
      <defs>
        <pattern id="sh-hatch" width={12} height={12} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width={12} height={12} fill="#7A63C0" />
          <line x1={0} y1={0} x2={0} y2={12} stroke="#4A2E90" strokeWidth={5} />
        </pattern>
      </defs>
      <circle cx={cx} cy={cy} r={R0 - 2} fill={rgba("#FF6A3A", 0.05 + 0.08 * glow)} />
      <path d={ann} fill="url(#sh-hatch)" fillRule="evenodd" />
      <circle cx={cx} cy={cy} r={R1} fill="none" stroke="#D8CCFF" strokeWidth={4} />
      <circle cx={cx} cy={cy} r={R0} fill="none" stroke="#FFB27A" strokeWidth={3} opacity={0.5 + 0.5 * glow} />
      {crack > 0.01
        ? Array.from({ length: 9 }, (_, i) => {
            const a = crackAt + (i - 4) * 0.36 * crack * (1 + rand(`ck${i}`) * 0.5);
            const reach = crack * (1 - Math.abs(i - 4) / 6);
            if (reach <= 0.02) return null;
            const pts = Array.from({ length: 4 }, (_, k) => {
              const rr = R0 + (TH * (k % 2 ? 0.2 : 0.8));
              const aa = a + (k * 0.04 + rand(`ckj${i}${k}`, -0.03, 0.03)) * Math.sign(i - 4 || 1);
              return `${cx + Math.cos(aa) * rr},${cy + Math.sin(aa) * rr}`;
            });
            return <polyline key={i} points={pts.join(" ")} fill="none" stroke="#FFF3B0" strokeWidth={3} opacity={reach} strokeLinejoin="round" />;
          })
        : null}
    </g>
  );
};

/** ring shards after the crash: `t` frames since the break */
export const Shards: React.FC<{ cx: number; cy: number; t: number }> = ({ cx, cy, t }) => {
  if (t < 0) return null;
  const N = 26;
  const R0 = RS;
  const R1 = RS + TH;
  return (
    <g>
      {Array.from({ length: N }, (_, i) => {
        const a0 = (i / N) * Math.PI * 2 + rand(`sd-a${i}`, -0.04, 0.04);
        const a1 = ((i + 1) / N) * Math.PI * 2 + rand(`sd-b${i}`, -0.04, 0.04);
        const am = (a0 + a1) / 2;
        const speed = rand(`sd-s${i}`, 0.6, 1.3) * (1 + 0.8 * Math.max(0, Math.cos(am))); // the crash side (right) flies hardest
        const d = speed * (220 * (1 - Math.exp(-t / 26)) + t * 0.35);
        const rot = rand(`sd-r${i}`, -1, 1) * (40 * (1 - Math.exp(-t / 30)) + t * 0.12);
        const ox = Math.cos(am) * d;
        const oy = Math.sin(am) * d;
        const p = (a: number, r: number) => `${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r}`;
        const path = `M ${p(a0, R0)} L ${p(a0, R1)} A ${R1} ${R1} 0 0 1 ${p(a1, R1)} L ${p(a1, R0)} A ${R0} ${R0} 0 0 0 ${p(a0, R0)} Z`;
        const mx = cx + Math.cos(am) * (R0 + TH / 2);
        const my = cy + Math.sin(am) * (R0 + TH / 2);
        return (
          <g key={i} transform={`translate(${ox} ${oy}) rotate(${rot} ${mx} ${my})`}>
            <path d={path} fill="#7A63C0" />
            <path d={path} fill="none" stroke="#D8CCFF" strokeWidth={2.5} strokeLinejoin="round" />
            <circle cx={mx} cy={my} r={2.5} fill="#FFB27A" opacity={Math.max(0, 1 - t / 40)} />
          </g>
        );
      })}
    </g>
  );
};

/** One shard's pose `t` frames after the break: the same maths as `Shards`, so Part 8 can pick them up
 *  exactly where Part 7 leaves them. Returns its path (unmoved), offset, spin and mid point. */
export const SHARD_N = 26;
export function shardAt(cx: number, cy: number, i: number, t: number) {
  const N = SHARD_N;
  const R0 = RS;
  const R1 = RS + TH;
  const a0 = (i / N) * Math.PI * 2 + rand(`sd-a${i}`, -0.04, 0.04);
  const a1 = ((i + 1) / N) * Math.PI * 2 + rand(`sd-b${i}`, -0.04, 0.04);
  const am = (a0 + a1) / 2;
  const speed = rand(`sd-s${i}`, 0.6, 1.3) * (1 + 0.8 * Math.max(0, Math.cos(am)));
  const d = speed * (220 * (1 - Math.exp(-t / 26)) + t * 0.35);
  const rot = rand(`sd-r${i}`, -1, 1) * (40 * (1 - Math.exp(-t / 30)) + t * 0.12);
  const p = (a: number, r: number) => `${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r}`;
  const path = `M ${p(a0, R0)} L ${p(a0, R1)} A ${R1} ${R1} 0 0 1 ${p(a1, R1)} L ${p(a1, R0)} A ${R0} ${R0} 0 0 0 ${p(a0, R0)} Z`;
  const mx = cx + Math.cos(am) * (R0 + TH / 2);
  const my = cy + Math.sin(am) * (R0 + TH / 2);
  return { path, ox: Math.cos(am) * d, oy: Math.sin(am) * d, rot, mx, my, am };
}

/** centre markers: the star's (gold +) and the shell's (teal ○) */
export const Markers: React.FC<{ star: { x: number; y: number }; shell: { x: number; y: number }; o: number }> = ({ star, shell, o }) =>
  o <= 0.01 ? null : (
    <g opacity={o}>
      <circle cx={shell.x} cy={shell.y} r={16} fill="none" stroke="#7FF5EA" strokeWidth={5} />
      <line x1={star.x - 14} y1={star.y} x2={star.x + 14} y2={star.y} stroke="#FFE36A" strokeWidth={5} strokeLinecap="round" />
      <line x1={star.x} y1={star.y - 14} x2={star.x} y2={star.y + 14} stroke="#FFE36A" strokeWidth={5} strokeLinecap="round" />
    </g>
  );

/** dashed double-arrow gap meter between two x positions at height y */
export const GapMeter: React.FC<{ x0: number; x1: number; y: number; o: number }> = ({ x0, x1, y, o }) => {
  if (o <= 0.01 || x1 - x0 < 4) return null;
  return (
    <g opacity={o}>
      <line x1={x0 + 6} y1={y} x2={x1 - 6} y2={y} stroke="#7FF5EA" strokeWidth={4} strokeDasharray="10 7" />
      <path d={`M ${x0} ${y} l 14 -9 l 0 18 Z`} fill="#7FF5EA" />
      <path d={`M ${x1} ${y} l -14 -9 l 0 18 Z`} fill="#7FF5EA" />
    </g>
  );
};
