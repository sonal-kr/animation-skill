/**
 * S02 set: the chip's surface as a night city of switches (copper streets, blocks of transistor "buildings"),
 * drawn flat and tilted in CSS 3D by the scene. Blocks power on in a radial wave, a violet print-light curtain
 * sweeps across, and the row under the blood cell can be lit gold.
 */
import React from "react";
import { rand, mix } from "../../../components/hybrid-kit";

export const CITY = { cols: 26, rowsFrom: -7, rowsTo: 17, pitchX: 100, pitchY: 106, w: 2600 };
const HUES = ["#1FC8F0", "#2F7BFF", "#7FF5EA", "#B46BFF"];

export const ChipCity: React.FC<{
  /** frames since the power-on wave started (−∞ = dark) */
  powerT: number;
  /** content y of the print curtain (null = none); everything with y > curtain has been printed */
  curtain: number | null;
  /** frames since the curtain passed, per block, are derived from its speed */
  curtainSpeed: number;
  glide: number;
}> = ({ powerT, curtain, curtainSpeed, glide }) => {
  const { cols, rowsFrom, rowsTo, pitchX, pitchY, w } = CITY;
  const rows = Array.from({ length: rowsTo - rowsFrom }, (_, i) => rowsFrom + i);
  const yTop = rowsFrom * pitchY;
  const hgt = (rowsTo - rowsFrom) * pitchY;
  return (
    <svg width={w} height={hgt} style={{ position: "absolute", left: 0, top: yTop + glide, overflow: "visible" }} viewBox={`0 ${yTop} ${w} ${hgt}`}>
      <rect x={0} y={yTop} width={w} height={hgt} fill="#070B26" />
      {/* copper streets */}
      {Array.from({ length: cols + 1 }, (_, i) => <rect key={`v${i}`} x={i * pitchX - 6} y={yTop} width={12} height={hgt} fill="#C98A3A" opacity={0.5} />)}
      {rows.map((r) => <rect key={`h${r}`} x={0} y={r * pitchY - 6} width={w} height={12} fill="#E0A048" opacity={0.55} />)}
      {rows.map((r) =>
        Array.from({ length: cols }, (_, c) => {
          const x = c * pitchX + 12, y = r * pitchY + 12;
          const d = Math.hypot(c - 12.5, (r - 9) * 1.2);
          const on = Math.max(0, Math.min(1, (powerT - d * 3.2) / 9));
          const kind = Math.floor(rand(`cb${c}-${r}`) * 4);
          const hue = HUES[kind];
          const n = 3 + Math.floor(rand(`cn${c}-${r}`) * 4);
          // print flash: strongest right after the curtain passes this block
          let flash = 0;
          if (curtain !== null && y + glide > curtain) {
            const since = (y + glide - curtain) / Math.max(1, curtainSpeed);
            flash = Math.max(0, 1 - since / 26);
          }
          return (
            <g key={`${c}-${r}`}>
              <rect x={x} y={y} width={76} height={82} rx={6} fill={mix("#0B1236", "#3A1478", flash * 0.8)} />
              {Array.from({ length: n }, (_, k) => (
                <rect key={k} x={x + 6 + k * (64 / n)} y={y + 8} width={(64 / n) * 0.55} height={66} rx={3} fill={mix(hue, "#F0DCFF", flash)} opacity={(0.1 + on * (0.25 + 0.6 * rand(`co${c}-${r}-${k}`))) * (1 - flash) + flash} />
              ))}
              {on > 0.5 && rand(`cg${c}-${r}`) > 0.82 ? <rect x={x + 4} y={y + 36} width={68} height={10} rx={5} fill="#FFD36A" opacity={0.85 * on} /> : null}
            </g>
          );
        }),
      )}
      {/* the print curtain itself: a violet-white line with a soft band */}
      {curtain !== null ? (
        <g style={{ mixBlendMode: "screen" }}>
          <rect x={0} y={curtain - glide - 90} width={w} height={180} fill="#9B4DFF" opacity={0.22} />
          <rect x={0} y={curtain - glide - 26} width={w} height={52} fill="#C77BFF" opacity={0.45} />
          <rect x={0} y={curtain - glide - 7} width={w} height={14} fill="#F6ECFF" />
        </g>
      ) : null}
    </svg>
  );
};

/** red blood cell: a biconcave disc at a 3/4 tilt (same drawing as the look sheet) */
export const BloodCell: React.FC<{ x: number; y: number; s?: number; rot?: number; glow?: number }> = ({ x, y, s = 1, rot = -10, glow = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <defs>
      <radialGradient id="rbc2" cx="0.45" cy="0.4" r="0.6">
        <stop offset="0" stopColor="#8A0A22" />
        <stop offset="0.45" stopColor="#B8122E" />
        <stop offset="0.72" stopColor="#F0303E" />
        <stop offset="0.9" stopColor="#FF6A5A" />
        <stop offset="1" stopColor="#C8182E" />
      </radialGradient>
    </defs>
    {glow > 0 ? <ellipse rx={330 * (1.15 + 0.15 * glow)} ry={190 * (1.2 + 0.15 * glow)} fill="#FF3A4A" opacity={0.18 * glow} /> : null}
    <ellipse rx={330} ry={190} fill="#7A0618" />
    <ellipse cy={-10} rx={330} ry={186} fill="url(#rbc2)" />
    <ellipse cy={-6} rx={170} ry={88} fill="#7A0618" opacity={0.55} />
    <ellipse cx={-30} cy={-24} rx={150} ry={70} fill="#9A0A24" opacity={0.6} />
    <path d="M -280 -90 C -200 -170, 60 -200, 200 -150" stroke="#FFB0A8" strokeWidth={14} strokeLinecap="round" fill="none" opacity={0.55} />
    <ellipse cy={-10} rx={330} ry={186} fill="none" stroke="#FF8A7A" strokeWidth={6} opacity={0.6} />
  </g>
);

/** closed polygon of the blood cell's outline in frame coordinates (for the match-morph) */
export function bloodCellPath(x: number, y: number, s = 1, rot = -10, n = 64): string {
  const a = (rot * Math.PI) / 180;
  const pts = Array.from({ length: n }, (_, i) => {
    const t = (i / n) * Math.PI * 2;
    const px = Math.cos(t) * 330 * s, py = Math.sin(t) * 190 * s;
    return [x + px * Math.cos(a) - py * Math.sin(a), y + px * Math.sin(a) + py * Math.cos(a)];
  });
  return `M ${pts.map(([u, v]) => `${u.toFixed(1)} ${v.toFixed(1)}`).join(" L ")} Z`;
}
