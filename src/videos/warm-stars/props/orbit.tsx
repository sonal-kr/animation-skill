/**
 * Warm Stars — orbit props shared by S04 and S05: Earth seen from low orbit (big limb with
 * drifting continents and clouds), a generic space telescope, and station trusses + solar wings.
 * All designs are generic and original. Deterministic: seeded random only.
 */
import React from "react";
import { rand, rgba, shade, light, Glow } from "../../../components/hybrid-kit";

/**
 * Earth as a huge disc whose limb crosses the frame. `drift` (px) scrolls the surface sideways,
 * which reads as orbiting across it. Light comes from the upper left.
 */
export const EarthLimb: React.FC<{ cx: number; cy: number; r: number; drift: number; id?: string; night?: number }> = ({ cx, cy, r, drift, id = "earthlimb", night = 0.35 }) => {
  const W = 4200; // surface pattern period (px)
  const land = Array.from({ length: 14 }, (_, i) => ({
    u: rand(`${id}-lu${i}`, 0, W),
    v: rand(`${id}-lv${i}`, 0.02, 0.4),
    a: rand(`${id}-la${i}`, 160, 420),
    b: rand(`${id}-lb${i}`, 50, 140),
    c: i % 3 === 0 ? "#7BE04A" : i % 3 === 1 ? "#4FB548" : "#C9B26A",
  }));
  const clouds = Array.from({ length: 26 }, (_, i) => ({
    u: rand(`${id}-cu${i}`, 0, W),
    v: rand(`${id}-cv${i}`, 0.0, 0.42),
    l: rand(`${id}-cl${i}`, 120, 420),
    h: rand(`${id}-ch${i}`, 14, 30),
  }));
  const top = cy - r;
  // map a surface (u along the limb, v = depth below the limb as a fraction of r) to the frame
  const px = (u: number, speed = 1) => ((((u - drift * speed) % W) + W) % W) - 600;
  return (
    <>
      <Glow x={cx} y={top + r * 0.06} radius={Math.min(520, r * 0.25)} color="#34E8F5" core="#A8FFE0" intensity={0.22} halo={1.6} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <defs>
          <radialGradient id={`${id}-ocean`} cx="40%" cy="0%" r="65%">
            <stop offset="0" stopColor="#3B8CE8" />
            <stop offset="0.45" stopColor="#2D6BD6" />
            <stop offset="1" stopColor="#13105A" />
          </radialGradient>
          <linearGradient id={`${id}-night`} x1="0" x2="1">
            <stop offset="0.45" stopColor="#0A0838" stopOpacity={0} />
            <stop offset="1" stopColor="#0A0838" stopOpacity={night * 1.6} />
          </linearGradient>
          <clipPath id={`${id}-clip`}>
            <circle cx={cx} cy={cy} r={r} />
          </clipPath>
        </defs>
        <circle cx={cx} cy={cy} r={r + 26} fill={rgba("#34E8F5", 0.18)} />
        <circle cx={cx} cy={cy} r={r + 10} fill={rgba("#A8FFE0", 0.25)} />
        <circle cx={cx} cy={cy} r={r} fill={`url(#${id}-ocean)`} />
        <g clipPath={`url(#${id}-clip)`}>
          {land.map((l, i) => {
            const x = px(l.u);
            if (x < -700 || x > 2600) return null;
            const y = top + l.v * r * 0.9 + 40;
            return (
              <g key={i}>
                <ellipse cx={x} cy={y} rx={l.a} ry={l.b} fill={l.c} />
                <ellipse cx={x - l.a * 0.25} cy={y - l.b * 0.3} rx={l.a * 0.5} ry={l.b * 0.4} fill={light(l.c, 0.06)} opacity={0.7} />
              </g>
            );
          })}
          {clouds.map((c, i) => {
            const x = px(c.u, 1.25);
            if (x < -700 || x > 2600) return null;
            const y = top + c.v * r * 0.9 + 30;
            return <rect key={`c${i}`} x={x} y={y} width={c.l} height={c.h} rx={c.h / 2} fill="#FFFFFF" opacity={0.75} />;
          })}
          <rect x={0} y={top - 20} width={1920} height={r * 2} fill={`url(#${id}-night)`} />
        </g>
        <circle cx={cx} cy={cy} r={r - 4} fill="none" stroke="#A8FFE0" strokeWidth={8} opacity={0.55} />
      </svg>
    </>
  );
};

/** Generic space telescope (side view). (x, y) = tube centre, angle in deg (0 = aperture pointing left). */
export const SpaceTelescope: React.FC<{ x: number; y: number; s?: number; angle: number; frame: number }> = ({ x, y, s = 1, angle, frame }) => {
  const tube = "#E8E2F0";
  const panel = "#3A1E9E";
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${s})`}>
        {/* solar wing behind */}
        <rect x={-20} y={-250} width={110} height={170} rx={14} fill={shade(panel, 0.06)} />
        {/* boom + high-gain antenna */}
        <line x1={120} y1={40} x2={150} y2={130} stroke="#B9AFC9" strokeWidth={8} strokeLinecap="round" />
        <ellipse cx={156} cy={142} rx={34} ry={12} fill="#F2EAD3" transform="rotate(-20 156 142)" />
        <circle cx={150} cy={130} r={7} fill="#2FE8F5" opacity={0.6 + 0.4 * Math.sin(frame / 8)} />
        {/* tube: aperture section (left), instrument section (right) */}
        <rect x={-220} y={-62} width={300} height={124} rx={40} fill={tube} />
        <rect x={-220} y={-62} width={300} height={34} rx={17} fill={light(tube, 0.05)} />
        <rect x={-220} y={30} width={300} height={32} rx={16} fill={shade(tube, 0.1)} />
        {[-150, -70, 10].map((bx) => (
          <rect key={bx} x={bx} y={-62} width={10} height={124} rx={5} fill={shade(tube, 0.14)} />
        ))}
        <rect x={60} y={-74} width={150} height={148} rx={34} fill="#9A90B4" />
        <rect x={60} y={-74} width={150} height={36} rx={18} fill={light("#9A90B4", 0.06)} />
        <rect x={60} y={40} width={150} height={34} rx={17} fill={shade("#9A90B4", 0.1)} />
        {/* aperture + open door */}
        <ellipse cx={-222} cy={0} rx={18} ry={60} fill="#12054A" />
        <path d="M -226 -60 L -300 -140 Q -312 -150 -300 -158 L -290 -162 Q -278 -166 -270 -154 L -210 -62 Z" fill={tube} />
        <path d="M -226 -60 L -300 -140" stroke={shade(tube, 0.16)} strokeWidth={6} strokeLinecap="round" />
        {/* solar wing in front */}
        <rect x={-20} y={80} width={110} height={170} rx={14} fill={panel} />
        {[0, 1, 2, 3].map((i) => (
          <line key={`h${i}`} x1={-14} y1={112 + i * 36} x2={84} y2={112 + i * 36} stroke={light(panel, 0.1)} strokeWidth={4} />
        ))}
        <line x1={35} y1={86} x2={35} y2={244} stroke={light(panel, 0.1)} strokeWidth={4} />
        <rect x={-14} y={86} width={40} height={14} rx={7} fill="#6A3BE0" opacity={0.7} />
        <rect x={25} y={62} width={20} height={24} rx={6} fill="#B9AFC9" />
      </g>
    </svg>
  );
};

/** Iso-ish truss + solar wing for the station (drawn in frame px from a start to an end point). */
export const TrussWing: React.FC<{ a: { x: number; y: number }; b: { x: number; y: number }; wing: number; frame: number; flip?: boolean }> = ({ a, b, wing, frame, flip }) => {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy);
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  const panel = "#2F4FC8";
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <g transform={`translate(${a.x} ${a.y}) rotate(${ang})`}>
        <rect x={0} y={-16} width={len} height={32} rx={16} fill="#B9AFC9" />
        <rect x={0} y={-16} width={len} height={10} rx={5} fill="#E8E2F0" opacity={0.7} />
        {Array.from({ length: Math.floor(len / 46) }, (_, i) => (
          <path key={i} d={`M ${i * 46} -14 L ${i * 46 + 23} 14 L ${i * 46 + 46} -14`} fill="none" stroke="#7A6E96" strokeWidth={4} strokeLinejoin="round" />
        ))}
        {/* two solar wings at the far end, perpendicular to the truss */}
        {[-1, 1].map((sd) => (
          <g key={sd} transform={`translate(${len - 140} ${sd * 30})`}>
            <rect x={0} y={sd > 0 ? 0 : -wing} width={120} height={wing} rx={12} fill={panel} />
            {Array.from({ length: Math.floor(wing / 34) }, (_, i) => (
              <line key={i} x1={6} x2={114} y1={(sd > 0 ? 0 : -wing) + 17 + i * 34} y2={(sd > 0 ? 0 : -wing) + 17 + i * 34} stroke="#8FB4FF" strokeWidth={4} opacity={0.75} />
            ))}
            <line x1={60} x2={60} y1={sd > 0 ? 4 : -wing + 4} y2={sd > 0 ? wing - 4 : -4} stroke="#8FB4FF" strokeWidth={4} opacity={0.75} />
            <rect x={8} y={(sd > 0 ? 0 : -wing) + 8} width={40} height={wing - 16} rx={10} fill="#BFD4FF" opacity={0.16 + 0.08 * Math.sin(frame / 40 + sd + (flip ? 2 : 0))} />
          </g>
        ))}
      </g>
    </svg>
  );
};
