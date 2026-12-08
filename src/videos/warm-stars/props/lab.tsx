/**
 * Warm Stars — S04 lab props: a big astronomy lab (labViolet) with a curved wall screen that shows
 * the orbiting telescope's live sky, side screens (infrared bars + a spectrum with a warm bump),
 * server racks, and foreground consoles. Deterministic: seeded random only.
 */
import React from "react";
import { rand, rgba, shade, light, breathe } from "../../../components/hybrid-kit";
import { FONT } from "./space";

/** The big wall screen (frame px). The sky (1920×1080 design) is mapped in at SKY_SCALE. */
export const WALL = { x0: 380, y0: 70, x1: 1540, y1: 590 };
export const SKY_SCALE = (WALL.x1 - WALL.x0) / 1920;
export const skyOffset = { x: WALL.x0, y: (WALL.y0 + WALL.y1) / 2 - 540 * ((WALL.x1 - WALL.x0) / 1920) };
export const WALL_CENTRE = { x: (WALL.x0 + WALL.x1) / 2, y: (WALL.y0 + WALL.y1) / 2 };

/** Back wall, ceiling light strips, racks, floor. Drawn behind the wall screen content. */
export const LabBack: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <defs>
      <linearGradient id="lab-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2A1280" />
        <stop offset="0.7" stopColor="#4A23B8" />
        <stop offset="1" stopColor="#3A1E9E" />
      </linearGradient>
      <linearGradient id="lab-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2A1280" />
        <stop offset="1" stopColor="#1E0C66" />
      </linearGradient>
    </defs>
    <rect x={-200} y={-200} width={2320} height={1060} fill="url(#lab-wall)" />
    {/* wall panel seams */}
    {Array.from({ length: 12 }, (_, i) => (
      <rect key={i} x={-40 + i * 180} y={-200} width={6} height={1060} rx={3} fill="#1E0C66" opacity={0.5} />
    ))}
    {/* ceiling light strips */}
    {[-0.6, -0.2, 0.2, 0.6].map((k, i) => (
      <rect key={k} x={960 + k * 1400 - 150} y={14} width={300} height={16} rx={8} fill="#E4DEFF" opacity={0.55 + 0.05 * breathe(frame, fps, 5, `ls${i}`)} />
    ))}
    {/* server racks left + right of the screen */}
    {[60, 200, 1620, 1760].map((x, i) => (
      <g key={x}>
        <rect x={x} y={250} width={110} height={560} rx={18} fill="#1E0C66" />
        <rect x={x + 8} y={258} width={20} height={544} rx={10} fill="#3A1E9E" />
        {Array.from({ length: 14 }, (_, j) => (
          <circle key={j} cx={x + 50 + (j % 3) * 18} cy={290 + j * 36} r={5} fill={j % 4 === 0 ? "#FFC93A" : j % 3 === 0 ? "#5CFF4A" : "#2FE8F5"} opacity={0.35 + 0.65 * (rand(`rk${i}-${j}-${Math.floor(frame / 9 + j)}`) > 0.45 ? 1 : 0.2)} />
        ))}
      </g>
    ))}
    {/* floor */}
    <rect x={-200} y={820} width={2320} height={460} fill="url(#lab-floor)" />
    <rect x={-200} y={816} width={2320} height={10} rx={5} fill="#8A5BF0" opacity={0.4} />
    <ellipse cx={960} cy={900} rx={700} ry={70} fill={rgba("#6A3BE0", 0.35)} />
    {/* wall screen bezel */}
    <rect x={WALL.x0 - 26} y={WALL.y0 - 26} width={WALL.x1 - WALL.x0 + 52} height={WALL.y1 - WALL.y0 + 52} rx={42} fill="#1E0C66" />
    <rect x={WALL.x0 - 26} y={WALL.y0 - 26} width={WALL.x1 - WALL.x0 + 52} height={16} rx={8} fill="#8A5BF0" opacity={0.5} />
    <rect x={WALL.x0} y={WALL.y0} width={WALL.x1 - WALL.x0} height={WALL.y1 - WALL.y0} rx={22} fill="#05040F" />
    {/* screen stand */}
    <rect x={900} y={WALL.y1 + 26} width={120} height={230} rx={20} fill="#1E0C66" />
  </svg>
);

/** Clip container for the live sky on the wall screen; children are in 1920×1080 sky coordinates. */
export const WallFeed: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ position: "absolute", left: WALL.x0, top: WALL.y0, width: WALL.x1 - WALL.x0, height: WALL.y1 - WALL.y0, borderRadius: 22, overflow: "hidden" }}>
    <div style={{ position: "absolute", left: 0, top: skyOffset.y - WALL.y0, width: 1920, height: 1080, transform: `scale(${SKY_SCALE})`, transformOrigin: "0 0" }}>{children}</div>
  </div>
);

/** Small "live from orbit" tag with a tiny telescope glyph, pinned to the wall screen. */
export const LiveTag: React.FC<{ frame: number }> = ({ frame }) => (
  <div style={{ position: "absolute", left: WALL.x0 + 22, top: WALL.y0 + 18, display: "flex", alignItems: "center", gap: 10, padding: "8px 18px", borderRadius: 999, background: rgba("#1E0C66", 0.85), fontFamily: FONT, fontWeight: 900, fontSize: 22, color: "#A8FFF8", letterSpacing: "0.06em", textTransform: "uppercase" }}>
    <span style={{ width: 12, height: 12, borderRadius: 6, background: "#E0183C", opacity: 0.5 + 0.5 * Math.round((Math.sin(frame / 10) + 1) / 2) }} />
    Live from orbit
  </div>
);

/** Foreground console desk with two small monitors (bars / spectrum). side: −1 left, +1 right. */
export const Console: React.FC<{ side: -1 | 1; frame: number; bump: number }> = ({ side, frame, bump }) => {
  const x0 = side < 0 ? -120 : 1300;
  const w = 740;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {/* monitors */}
      {[0, 1].map((m) => {
        const mx = x0 + (side < 0 ? 300 + m * 230 : 40 + m * 230);
        const my = 800;
        return (
          <g key={m}>
            <rect x={mx + 80} y={my + 110} width={40} height={60} rx={10} fill="#1E0C66" />
            <rect x={mx} y={my} width={200} height={128} rx={20} fill="#1E0C66" />
            <rect x={mx + 10} y={my + 10} width={180} height={108} rx={14} fill="#0C0A2A" />
            {m === 0 ? (
              Array.from({ length: 9 }, (_, i) => {
                const h = 16 + 60 * rand(`bar${side}${i}`) * (0.7 + 0.3 * Math.sin(frame / 12 + i));
                return <rect key={i} x={mx + 22 + i * 18} y={my + 104 - h} width={11} height={h} rx={5} fill={i === 6 ? "#FF8A3A" : "#2FE8F5"} opacity={0.85} />;
              })
            ) : (
              <path
                d={`M ${mx + 18} ${my + 96} ${Array.from({ length: 16 }, (_, i) => {
                  const t = i / 15;
                  const y = my + 96 - 50 * Math.exp(-((t - 0.3) ** 2) / 0.02) - bump * 38 * Math.exp(-((t - 0.78) ** 2) / 0.008);
                  return `L ${mx + 18 + t * 164} ${y}`;
                }).join(" ")}`}
                fill="none"
                stroke="#FFC93A"
                strokeWidth={5}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            )}
          </g>
        );
      })}
      {/* desk slab */}
      <rect x={x0} y={950} width={w} height={200} rx={40} fill="#2A1280" />
      <rect x={x0} y={950} width={w} height={26} rx={13} fill={light("#4A23B8", 0.04)} />
      <rect x={x0 + 20} y={990} width={w - 40} height={14} rx={7} fill={shade("#2A1280", 0.06)} />
      {/* keyboard + mug */}
      <rect x={x0 + (side < 0 ? 380 : 120)} y={958} width={180} height={18} rx={9} fill="#6A3BE0" />
      <rect x={x0 + (side < 0 ? 620 : 40)} y={922} width={36} height={40} rx={10} fill={side < 0 ? "#FFC93A" : "#E0183C"} />
    </svg>
  );
};
