/**
 * Warm Stars — bespoke space props (2D, 2.5D shaded). Deterministic: seeded random only.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { rand, breathe, rgba, mix, shade, light, Glow } from "../../../components/hybrid-kit";

export const FONT = "Nunito, ui-rounded, system-ui, sans-serif";

/** Rounded label chip — the only text style in this video. */
export const Chip: React.FC<{ text: string; color?: string; bg?: string; size?: number; style?: React.CSSProperties }> = ({
  text,
  color = "#FFF3E6",
  bg = "rgba(12,10,42,0.82)",
  size = 34,
  style,
}) => (
  <div
    style={{
      padding: `${size * 0.32}px ${size * 0.8}px`,
      borderRadius: 999,
      background: bg,
      color,
      fontFamily: FONT,
      fontWeight: 900,
      fontSize: size,
      letterSpacing: "0.06em",
      textTransform: "uppercase",
      whiteSpace: "nowrap",
      fontVariantNumeric: "tabular-nums",
      boxShadow: `0 0 0 3px ${rgba(color, 0.18)} inset`,
      ...style,
    }}
  >
    {text}
  </div>
);

/**
 * Star field. `warp` > 0 draws motion streaks: dir +1 = stars rush outward from (cx,cy)
 * (flying toward it), −1 = stars converge (flying backward).
 */
export const Starfield: React.FC<{
  count?: number;
  seed?: string;
  warp?: number;
  dir?: 1 | -1;
  cx?: number;
  cy?: number;
  opacity?: number;
  colors?: string[];
  w?: number;
  h?: number;
}> = ({ count = 170, seed = "sf", warp = 0, dir = 1, cx = 960, cy = 540, opacity = 1, colors = ["#FFF3E6", "#C9A8FF", "#A8FFE0"], w = 1920, h = 1080 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, opacity }}>
      {Array.from({ length: count }, (_, i) => {
        const x = rand(`${seed}-x-${i}`, -60, w + 60);
        const y = rand(`${seed}-y-${i}`, -60, h + 60);
        const r = rand(`${seed}-r-${i}`, 0.9, 2.6);
        const c = colors[i % colors.length];
        const tw = 0.6 + 0.4 * breathe(frame, fps, rand(`${seed}-p-${i}`, 1.8, 4.2), `${seed}${i}`);
        if (warp > 0.02) {
          const dx = x - cx;
          const dy = y - cy;
          const L = warp * 0.32 * (0.5 + rand(`${seed}-l-${i}`, 0, 0.8));
          const x2 = x - dir * dx * L;
          const y2 = y - dir * dy * L;
          return <line key={i} x1={x} y1={y} x2={x2} y2={y2} stroke={c} strokeWidth={r * 1.3} strokeLinecap="round" opacity={0.85 * tw} />;
        }
        return <circle key={i} cx={x} cy={y} r={r} fill={c} opacity={0.85 * tw} />;
      })}
    </svg>
  );
};

/** Earth as a tactile marble: rim glow, ocean body, continent blobs, cloud capsules. */
export const EarthMarble: React.FC<{ x: number; y: number; r: number; spin?: number }> = ({ x, y, r, spin = 0 }) => {
  if (r < 0.5) return null;
  const id = "earth";
  return (
    <>
      <Glow x={x} y={y} radius={r * 0.9} color="#34E8F5" core="#A8FFE0" intensity={0.55} halo={2.2} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <defs>
          <radialGradient id={`${id}-b`} cx="38%" cy="34%" r="75%">
            <stop offset="0" stopColor="#6FAEFF" />
            <stop offset="0.55" stopColor="#2F55FF" />
            <stop offset="1" stopColor="#13105A" />
          </radialGradient>
          <radialGradient id={`${id}-n`} cx="30%" cy="28%" r="85%">
            <stop offset="0.5" stopColor="#0A1260" stopOpacity={0} />
            <stop offset="1" stopColor="#0A1260" stopOpacity={0.75} />
          </radialGradient>
          <clipPath id={`${id}-c`}>
            <circle cx={x} cy={y} r={r} />
          </clipPath>
        </defs>
        <circle cx={x} cy={y} r={r} fill={`url(#${id}-b)`} />
        <g clipPath={`url(#${id}-c)`}>
          {[
            [-0.35, -0.2, 0.42, 0.3],
            [0.25, 0.15, 0.34, 0.42],
            [-0.1, 0.55, 0.3, 0.16],
            [0.5, -0.45, 0.22, 0.18],
          ].map(([u, v, a, b], i) => {
            const cx = x + (((u + spin + 1.5) % 2) - 1) * r * 1.2;
            return <ellipse key={i} cx={cx} cy={y + v * r} rx={a * r} ry={b * r} fill={i % 2 ? "#3FBF6A" : "#4FD34A"} />;
          })}
          {[
            [-0.5, -0.5, 0.5],
            [0.1, -0.05, 0.62],
            [-0.2, 0.38, 0.44],
          ].map(([u, v, l], i) => (
            <rect key={i} x={x + (((u + spin * 1.3 + 1.5) % 2) - 1) * r * 1.2} y={y + v * r} width={l * r} height={r * 0.1} rx={r * 0.05} fill="#E0EEFF" opacity={0.85} />
          ))}
          {/* night-side shade (light from top-left) */}
          <circle cx={x} cy={y} r={r} fill={`url(#${id}-n)`} />
        </g>
        <circle cx={x} cy={y} r={r - Math.max(1, r * 0.025)} fill="none" stroke="#A8FFE0" strokeWidth={Math.max(1, r * 0.05)} opacity={0.75} strokeDasharray={`${r * 2.2} ${r * 20}`} strokeDashoffset={r * 3.1} strokeLinecap="round" />
      </svg>
    </>
  );
};

/** The red dwarf: concentric layers, soft and a little dim. `heat` 0..1 shifts it redder. */
/** `loops` 0..1 scales the prominence loops (1 = default; lower = a calmer star) */
export const RedDwarf: React.FC<{ x: number; y: number; r: number; glow?: number; heat?: number; id?: string; loops?: number }> = ({ x, y, r, glow = 1, heat = 0, id = "rd", loops = 1 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const body = mix("#FF8A3A", "#E8402A", heat);
  const rim = mix("#FFB27A", "#FF6A4A", heat);
  const pulse = 1 + 0.025 * breathe(frame, fps, 3.4, id);
  return (
    <>
      <Glow x={x} y={y} radius={r * 1.05} color={mix("#FF5A1A", "#E3164E", heat)} core={rim} intensity={0.6 * glow} halo={3.4} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <defs>
          <radialGradient id={`${id}-g`} cx="42%" cy="40%" r="62%">
            <stop offset="0" stopColor={light(rim, 0.06)} />
            <stop offset="0.5" stopColor={body} />
            <stop offset="1" stopColor={shade(body, 0.16)} />
          </radialGradient>
        </defs>
        <circle cx={x} cy={y} r={r * 1.1 * pulse} fill={rgba(rim, 0.22 * glow)} />
        <circle cx={x} cy={y} r={r} fill={`url(#${id}-g)`} />
        {/* slow granulation cells */}
        {Array.from({ length: 7 }, (_, i) => {
          const a = rand(`${id}-a${i}`, 0, Math.PI * 2) + frame * 0.002;
          const d = rand(`${id}-d${i}`, 0.15, 0.7) * r;
          return <circle key={i} cx={x + Math.cos(a) * d} cy={y + Math.sin(a) * d} r={r * rand(`${id}-s${i}`, 0.08, 0.16)} fill={light(body, 0.05)} opacity={0.35} />;
        })}
        {/* prominence loops arcing off the limb */}
        {r > 40 && loops > 0.01
          ? [0.4, 1.9, 3.3, 4.9].map((a0, i) => {
              const a = a0 + Math.sin(frame * 0.01 + i) * 0.08;
              const span = 0.28 + 0.06 * Math.sin(frame * 0.02 + i * 2);
              const h = r * (0.32 + 0.1 * Math.sin(frame * 0.03 + i * 1.7)) * (0.35 + 0.65 * loops);
              const p1 = { x: x + Math.cos(a - span) * r, y: y + Math.sin(a - span) * r };
              const p2 = { x: x + Math.cos(a + span) * r, y: y + Math.sin(a + span) * r };
              const cpt = { x: x + Math.cos(a) * (r + h * 2), y: y + Math.sin(a) * (r + h * 2) };
              return (
                <g key={i}>
                  <path d={`M ${p1.x} ${p1.y} Q ${cpt.x} ${cpt.y} ${p2.x} ${p2.y}`} fill="none" stroke={rgba(rim, 0.35)} strokeWidth={r * 0.11} strokeLinecap="round" />
                  <path d={`M ${p1.x} ${p1.y} Q ${cpt.x} ${cpt.y} ${p2.x} ${p2.y}`} fill="none" stroke={light(rim, 0.05)} strokeWidth={r * 0.035} strokeLinecap="round" />
                </g>
              );
            })
          : null}
        <circle cx={x} cy={y} r={r * 0.96} fill="none" stroke={rim} strokeWidth={r * 0.06} opacity={0.6} strokeDasharray={`${r * 1.6} ${r * 9}`} strokeDashoffset={r * 2.4} strokeLinecap="round" />
      </svg>
    </>
  );
};

/** Dashed "light road" in perspective toward a vanishing point, with capsule mile-markers streaming past. */
export const LightRoad: React.FC<{ vx: number; vy: number; travel: number; opacity: number }> = ({ vx, vy, travel, opacity }) => {
  if (opacity <= 0.01) return null;
  const nearL = { x: -200, y: 1260 };
  const nearR = { x: 1700, y: 1260 };
  const nearC = { x: 760, y: 1260 };
  const M = 14;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, opacity }}>
      <defs>
        <linearGradient id="road-g" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#5B1FD6" stopOpacity={0.55} />
          <stop offset="1" stopColor="#5B1FD6" stopOpacity={0} />
        </linearGradient>
      </defs>
      <path d={`M ${vx} ${vy} L ${nearL.x} ${nearL.y} L ${nearR.x} ${nearR.y} Z`} fill="url(#road-g)" />
      {[nearL, nearR].map((n, i) => (
        <line key={i} x1={vx} y1={vy} x2={n.x} y2={n.y} stroke="#34E8F5" strokeWidth={6} strokeLinecap="round" strokeDasharray="2 26" opacity={0.6} />
      ))}
      {Array.from({ length: M }, (_, i) => {
        const k = (((i / M + travel) % 1) + 1) % 1;
        const p = Math.pow(k, 2.4);
        const x = vx + (nearC.x - vx) * p;
        const y = vy + (nearC.y - vy) * p;
        const s = 3 + 70 * p;
        const o = Math.min(1, k * 6) * Math.min(1, (1 - k) * 5);
        const ang = (Math.atan2(nearC.y - vy, nearC.x - vx) * 180) / Math.PI;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${ang})`} opacity={o}>
            <rect x={-s} y={-s * 0.22} width={s * 2} height={s * 0.44} rx={s * 0.22} fill={i % 4 === 0 ? "#FFE36A" : "#A8FFE0"} />
          </g>
        );
      })}
    </svg>
  );
};
