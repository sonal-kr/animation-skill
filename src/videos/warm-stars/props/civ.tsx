/**
 * S02 world-building: the home world reads as highly civilized.
 *  Ground: lit city skyline on the far ridge, a space elevator climbing out of frame, air traffic,
 *          and the planet's orbital ring arching across the dusk sky.
 *  Orbit:  the planet's limb with continents, city-light networks on the night side, clouds,
 *          atmosphere, and the orbital ring with stations.
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";

/** Far-ridge city: towers, domes, spires with blinking lights, lit windows. */
export const CitySkyline: React.FC<{ frame: number; ridgeY?: number }> = ({ frame, ridgeY = 830 }) => {
  const towers = Array.from({ length: 40 }, (_, i) => {
    const left = i < 24;
    const x = left ? 10 + i * 38 + rand(`tw-x${i}`, -6, 6) : 1470 + (i - 24) * 30 + rand(`tw-x${i}`, -5, 5);
    return { x, w: rand(`tw-w${i}`, 16, 34), h: rand(`tw-h${i}`, 34, 170) * (left && i > 18 ? 0.6 : 1), spire: rand(`tw-s${i}`) > 0.72 };
  });
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {/* domes */}
      {[140, 520, 1600].map((x, i) => (
        <g key={i}>
          <path d={`M ${x - 60} ${ridgeY} A 60 52 0 0 1 ${x + 60} ${ridgeY} Z`} fill="#4A0A2E" />
          <path d={`M ${x - 40} ${ridgeY - 26} A 44 36 0 0 1 ${x + 10} ${ridgeY - 48}`} stroke={rgba("#FFC872", 0.5)} strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      ))}
      {towers.map((t, i) => (
        <g key={i}>
          <rect x={t.x} y={ridgeY - t.h} width={t.w} height={t.h + 30} rx={Math.min(8, t.w / 3)} fill={i % 3 ? "#3A0A24" : "#4A0A2E"} />
          {t.spire ? (
            <>
              <line x1={t.x + t.w / 2} y1={ridgeY - t.h} x2={t.x + t.w / 2} y2={ridgeY - t.h - 40} stroke="#3A0A24" strokeWidth={5} strokeLinecap="round" />
              <circle cx={t.x + t.w / 2} cy={ridgeY - t.h - 42} r={4} fill="#FF3D2A" opacity={Math.sin(frame / 10 + i) > 0 ? 1 : 0.2} />
            </>
          ) : null}
          {Array.from({ length: Math.floor(t.h / 16) }, (_, r) =>
            Array.from({ length: Math.max(1, Math.floor(t.w / 9)) }, (_, c) =>
              rand(`win-${i}-${r}-${c}`) > 0.45 ? (
                <rect key={`${r}-${c}`} x={t.x + 4 + c * 9} y={ridgeY - t.h + 8 + r * 16} width={4} height={6} rx={2} fill={rand(`wc-${i}-${r}-${c}`) > 0.8 ? "#A8FFE0" : "#FFC872"} opacity={0.85} />
              ) : null,
            ),
          )}
        </g>
      ))}
    </svg>
  );
};

/** Space elevator tether rising out of the city, a climber riding it; air traffic in two lanes. */
export const ElevatorAndTraffic: React.FC<{ frame: number; x?: number; baseY?: number }> = ({ frame, x = 330, baseY = 800 }) => {
  const climbY = baseY - ((frame * 4) % 1000);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <line x1={x} y1={baseY} x2={x + 60} y2={-300} stroke={rgba("#FFC872", 0.35)} strokeWidth={10} strokeLinecap="round" />
      <line x1={x} y1={baseY} x2={x + 60} y2={-300} stroke="#FFE9D6" strokeWidth={3} strokeLinecap="round" opacity={0.8} />
      <rect x={x + ((baseY - climbY) / (baseY + 300)) * 60 - 9} y={climbY - 14} width={18} height={28} rx={8} fill="#F2EAD3" />
      <circle cx={x + ((baseY - climbY) / (baseY + 300)) * 60} cy={climbY} r={16} fill={rgba("#FFE36A", 0.3)} />
      {Array.from({ length: 7 }, (_, i) => {
        const lane = i % 2;
        const dir = lane ? -1 : 1;
        const sp = rand(`tr-s${i}`, 2.2, 3.6);
        const x0 = ((rand(`tr-x${i}`, 0, 2200) + dir * frame * sp) % 2300 + 2300) % 2300 - 200;
        const y = lane ? 470 : 560;
        return (
          <g key={i}>
            <rect x={dir > 0 ? x0 - 50 : x0} y={y - 1.5} width={50} height={3} rx={1.5} fill={rgba(lane ? "#A8FFE0" : "#FFC872", 0.4)} />
            <circle cx={x0} cy={y} r={3.5} fill={lane ? "#A8FFE0" : "#FFE36A"} />
          </g>
        );
      })}
    </svg>
  );
};

/** The planet's orbital ring seen from the ground: a faint arc across the dusk sky with station glints. */
export const SkyRing: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <path d="M -200 520 Q 960 40 2120 380" fill="none" stroke={rgba("#C9A8FF", 0.35)} strokeWidth={14} strokeLinecap="round" />
    <path d="M -200 520 Q 960 40 2120 380" fill="none" stroke={rgba("#E4DEFF", 0.55)} strokeWidth={3} strokeLinecap="round" strokeDasharray="60 40" strokeDashoffset={-frame * 0.8} />
    {[0.2, 0.45, 0.7, 0.88].map((t, i) => {
      const x = (1 - t) ** 2 * -200 + 2 * (1 - t) * t * 960 + t * t * 2120;
      const y = (1 - t) ** 2 * 520 + 2 * (1 - t) * t * 40 + t * t * 380;
      return <circle key={i} cx={x} cy={y} r={5} fill="#FFE9D6" opacity={0.6 + 0.4 * Math.sin(frame / 12 + i)} />;
    })}
  </svg>
);

/**
 * Orbit view of the home world below: limb disc (centre cx, cy, radius r) with continents, night-side
 * city networks, clouds, atmosphere, plus the orbital ring arching above the horizon.
 * Light comes from the upper-left (the red star), so the right side is in night.
 */
export const PlanetLimb: React.FC<{ frame: number; cx?: number; cy?: number; r?: number }> = ({ frame, cx = 960, cy = 2430, r = 1500 }) => {
  const top = cy - r;
  const cities = Array.from({ length: 70 }, (_, i) => {
    const x = rand(`lc-x${i}`, 700, 1950);
    const dy = rand(`lc-y${i}`, 20, 150);
    const yy = cy - Math.sqrt(Math.max(0, r * r - (x - cx) ** 2)) + dy;
    return { x, y: yy, big: rand(`lc-b${i}`) > 0.85 };
  });
  return (
    <svg width={1920} height={1800} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs>
        <clipPath id="limb-clip">
          <circle cx={cx} cy={cy} r={r} />
        </clipPath>
        <linearGradient id="limb-ocean" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1A8AA0" />
          <stop offset="0.12" stopColor="#0B3A5A" />
        </linearGradient>
        <linearGradient id="limb-night" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0.32" stopColor="#05040F" stopOpacity={0} />
          <stop offset="0.62" stopColor="#05040F" stopOpacity={0.78} />
        </linearGradient>
      </defs>
      {/* the orbital ring, back arc above the horizon */}
      <path d={`M -200 ${top + 140} Q 960 ${top - 170} 2120 ${top + 140}`} fill="none" stroke={rgba("#C9A8FF", 0.5)} strokeWidth={16} strokeLinecap="round" />
      <path d={`M -200 ${top + 140} Q 960 ${top - 170} 2120 ${top + 140}`} fill="none" stroke="#34E8F5" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
      {[0.15, 0.36, 0.62, 0.84].map((t, i) => {
        const x = (1 - t) ** 2 * -200 + 2 * (1 - t) * t * 960 + t * t * 2120;
        const y = (1 - t) ** 2 * (top + 140) + 2 * (1 - t) * t * (top - 170) + t * t * (top + 140);
        return (
          <g key={i}>
            <rect x={x - 16} y={y - 8} width={32} height={16} rx={6} fill="#F2EAD3" />
            <circle cx={x} cy={y} r={4} fill="#FFC872" opacity={0.6 + 0.4 * Math.sin(frame / 9 + i)} />
          </g>
        );
      })}
      {/* atmosphere */}
      <circle cx={cx} cy={cy} r={r + 26} fill={rgba("#34E8F5", 0.12)} />
      <circle cx={cx} cy={cy} r={r + 10} fill={rgba("#FF8A5A", 0.22)} />
      <circle cx={cx} cy={cy} r={r} fill="url(#limb-ocean)" />
      <g clipPath="url(#limb-clip)">
        {Array.from({ length: 9 }, (_, i) => (
          <ellipse key={i} cx={rand(`lk-x${i}`, -100, 2000) + frame * 0.15} cy={top + rand(`lk-y${i}`, 40, 220)} rx={rand(`lk-r${i}`, 120, 300)} ry={rand(`lk-q${i}`, 30, 70)} fill={i % 3 ? "#5B3FA0" : "#7A5BC8"} />
        ))}
        {Array.from({ length: 5 }, (_, i) => (
          <ellipse key={`g${i}`} cx={rand(`lg-x${i}`, 0, 1900) + frame * 0.15} cy={top + rand(`lg-y${i}`, 60, 200)} rx={rand(`lg-r${i}`, 50, 120)} ry={rand(`lg-q${i}`, 14, 30)} fill="#3F9F6A" opacity={0.8} />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={`c${i}`} x={rand(`lw-x${i}`, -200, 1900) + frame * 0.3} y={top + rand(`lw-y${i}`, 20, 230)} width={rand(`lw-w${i}`, 120, 360)} height={rand(`lw-h${i}`, 8, 18)} rx={9} fill="#F2EAFF" opacity={0.45} />
        ))}
        <circle cx={cx} cy={cy} r={r} fill="url(#limb-night)" />
        {/* night-side city networks */}
        {cities.map((c, i) => {
          const n = cities[(i + 1) % cities.length];
          return Math.abs(n.x - c.x) < 160 ? <line key={`r${i}`} x1={c.x} y1={c.y} x2={n.x} y2={n.y} stroke={rgba("#FFC872", 0.45)} strokeWidth={2} /> : null;
        })}
        {cities.map((c, i) => (
          <g key={i}>
            <circle cx={c.x} cy={c.y} r={c.big ? 14 : 7} fill={rgba("#FFB21E", 0.3)} />
            <circle cx={c.x} cy={c.y} r={c.big ? 5 : 2.6} fill="#FFE9B0" />
          </g>
        ))}
      </g>
      <circle cx={cx} cy={cy} r={r - 4} fill="none" stroke="#FF8A5A" strokeWidth={8} strokeDasharray="900 3000" strokeDashoffset={-1900} strokeLinecap="round" opacity={0.6} />
    </svg>
  );
};
