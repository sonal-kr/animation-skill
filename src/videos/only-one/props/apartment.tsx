/**
 * S04 set: her apartment at night. A tall window onto the rainy city from S01, a wooden desk under a warm lamp,
 * her phone lying face-up and glowing, a few books, a plant, and the desk globe on a brass stand.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { rand, rgba, shade, light } from "../../../components/hybrid-kit";
import { SVG } from "./cine";

export const DESK_Y = 820;

export const ApartmentWall: React.FC<{ t: number }> = ({ t }) => (
  <>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #120E3A 0%, #1A1450 60%, #120E3A 100%)" }} />
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <linearGradient id="ap-night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#060A2E" />
          <stop offset="0.55" stopColor="#1E2470" />
          <stop offset="0.8" stopColor="#4A2A8A" />
          <stop offset="1" stopColor="#1A1040" />
        </linearGradient>
        <clipPath id="ap-win"><rect x={180} y={70} width={1560} height={620} rx={10} /></clipPath>
      </defs>
      {/* the window: night city */}
      <rect x={180} y={70} width={1560} height={620} fill="url(#ap-night)" />
      <g clipPath="url(#ap-win)">
        {Array.from({ length: 30 }, (_, i) => {
          const w = rand(`aw${i}`, 40, 100), h = rand(`ah${i}`, 120, 380);
          const x = 160 + i * 56;
          return (
            <g key={i}>
              <rect x={x} y={700 - h} width={w} height={h} fill={i % 2 ? "#15124A" : "#100E3C"} />
              {Array.from({ length: Math.floor(h / 26) }, (_, r) =>
                Array.from({ length: Math.floor(w / 18) }, (_, c) =>
                  rand(`al${i}-${r}-${c}`) > 0.7 ? <rect key={`${r}-${c}`} x={x + 5 + c * 18} y={712 - h + r * 26} width={8} height={11} rx={2} fill={rand(`ak${i}-${r}`) > 0.5 ? "#FFD08A" : "#8AD8FF"} opacity={0.6} /> : null,
                ),
              )}
            </g>
          );
        })}
        {/* drops on the glass */}
        {Array.from({ length: 60 }, (_, i) => {
          const x = rand(`ad-x${i}`, 180, 1740);
          const y = (rand(`ad-y${i}`, 70, 690) + t * rand(`ad-v${i}`, 0, 0.5)) % 690;
          return <ellipse key={i} cx={x} cy={Math.max(70, y)} rx={2.6} ry={4} fill="#CFE0FF" opacity={0.35} />;
        })}
      </g>
      {/* frame + mullions */}
      <rect x={180} y={70} width={1560} height={620} rx={10} fill="none" stroke="#2A2460" strokeWidth={26} />
      {[700, 1220].map((x) => <rect key={x} x={x - 9} y={70} width={18} height={620} fill="#2A2460" />)}
      <rect x={180} y={380} width={1560} height={14} fill="#2A2460" />
      <rect x={150} y={690} width={1620} height={26} rx={6} fill="#2E2868" />
    </svg>
  </>
);

/** desk top + front, lamp, phone, books, plant (the globe is drawn by the scene between layers) */
export const Desk: React.FC<{ t: number; lamp?: number; phone?: boolean; books?: boolean }> = ({ t, lamp = 1, phone = true, books = true }) => {
  const wood = "#7A4A2E";
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <linearGradient id="dk-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={light(wood, 0.25)} />
          <stop offset="1" stopColor={wood} />
        </linearGradient>
        <radialGradient id="dk-pool" cx="0.25" cy="0.2" r="0.6">
          <stop offset="0" stopColor="#FFD08A" stopOpacity={0.55 * lamp} />
          <stop offset="1" stopColor="#FFD08A" stopOpacity={0} />
        </radialGradient>
      </defs>
      {/* desk top (seen slightly from above) + front */}
      <path d={`M -40 ${DESK_Y} L 1960 ${DESK_Y} L 1960 ${DESK_Y + 120} L -40 ${DESK_Y + 120} Z`} fill="url(#dk-top)" />
      <rect x={-40} y={DESK_Y} width={2000} height={120} fill="url(#dk-pool)" />
      <rect x={-40} y={DESK_Y} width={2000} height={5} fill={light(wood, 0.45)} />
      <rect x={-40} y={DESK_Y + 120} width={2000} height={200} fill={shade(wood, 0.45)} />
      <rect x={-40} y={DESK_Y + 120} width={2000} height={8} fill={shade(wood, 0.2)} />
      {/* books */}
      {books && [["#5BE0FF", 34], ["#FF6A8A", 28], ["#FFD36A", 30]].map(([c, h], i) => (
        <g key={i}>
          <rect x={1560 + i * 6} y={DESK_Y + 30 - 34 * (i + 1) + 34} width={250 - i * 14} height={h as number} rx={5} fill={shade(c as string, 0.35)} />
          <rect x={1560 + i * 6} y={DESK_Y + 30 - 34 * (i + 1) + 34} width={250 - i * 14} height={6} rx={3} fill={c as string} opacity={0.8} />
        </g>
      ))}
      {/* plant */}
      <rect x={1760} y={DESK_Y - 80} width={90} height={110} rx={16} fill="#C86A4A" />
      {Array.from({ length: 7 }, (_, i) => {
        const a = -150 + i * 20 + 3 * Math.sin(t / 50 + i);
        const len = 120 + (i % 3) * 30;
        const ex = 1805 + Math.cos((a * Math.PI) / 180) * len, ey = DESK_Y - 80 + Math.sin((a * Math.PI) / 180) * len;
        return <path key={i} d={`M 1805 ${DESK_Y - 80} Q ${(1805 + ex) / 2} ${ey + 20} ${ex} ${ey}`} stroke="#3AA86A" strokeWidth={22} strokeLinecap="round" fill="none" />;
      })}
      {/* lamp */}
      <ellipse cx={230} cy={DESK_Y + 30} rx={90} ry={18} fill="#2A2050" />
      <path d={`M 230 ${DESK_Y + 24} L 300 ${DESK_Y - 220} L 200 ${DESK_Y - 400}`} stroke="#3A3070" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <g transform={`translate(200 ${DESK_Y - 400}) rotate(28)`}>
        <path d="M -70 0 L 70 0 L 40 -90 L -40 -90 Z" fill="#E86A4A" />
        <ellipse cx={0} cy={0} rx={70} ry={16} fill="#FFE6B0" opacity={lamp} />
      </g>
{phone ? (
        <g>
      {/* her phone lying face-up, screen glowing */}
      <g transform={`translate(800 ${DESK_Y + 58}) skewX(-30)`}>
        <rect x={-90} y={-26} width={180} height={52} rx={12} fill="#2C2A4A" />
        <rect x={-82} y={-20} width={164} height={40} rx={9} fill="#4A3AA8" />
        <rect x={-82} y={-20} width={164} height={40} rx={9} fill="#B46BFF" opacity={0.3 + 0.1 * Math.sin(t / 20)} />
      </g>
      <ellipse cx={800} cy={DESK_Y + 30} rx={200} ry={40} fill={rgba("#B46BFF", 0.12)} />
        </g>
      ) : null}
    </svg>
  );
};

/** brass meridian ring + stand for a globe at (cx, cy) radius r, standing on the desk */
export const GlobeStand: React.FC<{ cx: number; cy: number; r: number; front: boolean }> = ({ cx, cy, r, front }) => {
  const brass = "#D8A44A";
  return (
    <g>
      {front ? (
        // front half of the meridian ring (tilted axis)
        <g transform={`translate(${cx} ${cy}) rotate(-18)`}>
          <path d={`M 0 ${-r - 18} A ${r + 18} ${r + 18} 0 0 1 0 ${r + 18}`} stroke={brass} strokeWidth={14} fill="none" />
          <path d={`M 0 ${-r - 18} A ${r + 18} ${r + 18} 0 0 1 0 ${r + 18}`} stroke="#FFE6A8" strokeWidth={3} fill="none" opacity={0.7} transform="translate(-3 0)" />
          <circle cx={0} cy={-r - 18} r={10} fill={brass} />
          <circle cx={0} cy={r + 18} r={10} fill={brass} />
        </g>
      ) : (
        <g>
          <rect x={cx - 14} y={cy + r + 10} width={28} height={DESK_Y - (cy + r + 10) + 12} rx={10} fill={shade(brass, 0.15)} />
          <rect x={cx - 8} y={cy + r + 10} width={8} height={DESK_Y - (cy + r + 10) + 12} rx={4} fill="#FFE6A8" opacity={0.6} />
          <ellipse cx={cx} cy={DESK_Y + 26} rx={150} ry={26} fill={shade(brass, 0.3)} />
          <ellipse cx={cx} cy={DESK_Y + 20} rx={150} ry={24} fill={brass} />
          <ellipse cx={cx - 40} cy={DESK_Y + 14} rx={60} ry={8} fill="#FFE6A8" opacity={0.6} />
          <g transform={`translate(${cx} ${cy}) rotate(-18)`}>
            <path d={`M 0 ${-r - 18} A ${r + 18} ${r + 18} 0 0 0 0 ${r + 18}`} stroke={shade(brass, 0.35)} strokeWidth={10} fill="none" />
          </g>
        </g>
      )}
    </g>
  );
};
