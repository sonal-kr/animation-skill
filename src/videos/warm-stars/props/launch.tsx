/**
 * S02 props: launch rail + canister, console with the big button, and the unfolding mirror.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { springAt, elasticSquash, rand, rgba, mix, shade, light } from "../../../components/hybrid-kit";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const RAIL = { x0: 1060, y0: 860, x1: 1760, y1: 170 };
export const railPoint = (u: number) => ({ x: RAIL.x0 + (RAIL.x1 - RAIL.x0) * u, y: RAIL.y0 + (RAIL.y1 - RAIL.y0) * u });
const RAIL_ANG = (Math.atan2(RAIL.y1 - RAIL.y0, RAIL.x1 - RAIL.x0) * 180) / Math.PI;

/** Launch rail with struts and lights that cascade on at `lightsAt`; canister fires at `fireAt`. */
export const LaunchRail: React.FC<{ lightsAt: number; fireAt: number; shake: number }> = ({ lightsAt, fireAt, shake }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = Math.max(0, frame - fireAt);
  const u = frame < fireAt ? 0.07 : 0.07 + Easing.in(Easing.quad)(Math.min(1, t / 40)) * 1.25;
  const c = railPoint(u);
  const flame = frame >= fireAt ? Math.min(1, t / 4) : 0;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <g transform={`translate(0 ${shake})`}>
        {[0.25, 0.5, 0.74].map((s, i) => {
          const p = railPoint(s);
          return <line key={i} x1={p.x} y1={p.y} x2={p.x + 30} y2={900} stroke="#2A0616" strokeWidth={22} strokeLinecap="round" />;
        })}
        <line x1={RAIL.x0} y1={RAIL.y0} x2={RAIL.x1} y2={RAIL.y1} stroke="#3A0A2E" strokeWidth={52} strokeLinecap="round" />
        <line x1={RAIL.x0 - 6} y1={RAIL.y0 - 14} x2={RAIL.x1 - 6} y2={RAIL.y1 - 14} stroke="#6A1A3E" strokeWidth={12} strokeLinecap="round" />
        {Array.from({ length: 11 }, (_, i) => {
          const p = railPoint(0.12 + i * 0.08);
          const on = springAt(frame, fps, "SNAPPY_POP", lightsAt + i * 4);
          return (
            <g key={i} opacity={on}>
              <circle cx={p.x + 18} cy={p.y + 14} r={16} fill={rgba("#FFB21E", 0.25)} />
              <circle cx={p.x + 18} cy={p.y + 14} r={7} fill="#FFE36A" />
            </g>
          );
        })}
        {/* canister + flame */}
        <g transform={`translate(${c.x} ${c.y}) rotate(${RAIL_ANG})`}>
          {flame > 0 ? (
            <>
              <rect x={-230} y={-30} width={190 * flame} height={60} rx={30} fill={rgba("#FF8A1A", 0.55)} transform={`scale(${1 + 0.08 * Math.sin(frame * 1.7)} 1)`} />
              <rect x={-150} y={-17} width={110 * flame} height={34} rx={17} fill="#FFF3B0" />
            </>
          ) : null}
          <rect x={-40} y={-36} width={190} height={72} rx={36} fill="#F2EAD3" />
          <rect x={-40} y={6} width={190} height={30} rx={15} fill="#D9CBA8" />
          <rect x={40} y={-36} width={26} height={72} fill="#FFC72C" />
          <rect x={-24} y={-26} width={140} height={10} rx={5} fill="#FFFDF6" opacity={0.8} />
        </g>
      </g>
    </svg>
  );
};

/** Small console desk with a cyan screen and a big amber launch button. */
export const LaunchConsole: React.FC<{ x: number; y: number; pressAt: number; shake: number }> = ({ x, y, pressAt, shake }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sq = elasticSquash(frame, fps, pressAt, 0.28);
  const pressed = frame >= pressAt ? interpolate(frame, [pressAt, pressAt + 3, pressAt + 14], [0, 1, 0.3], clamp) : 0;
  const glow = frame >= pressAt ? 1 : 0.55 + 0.1 * Math.sin(frame / 6);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <g transform={`translate(${x} ${y + shake})`}>
        <rect x={-20} y={0} width={240} height={150} rx={26} fill="#2A0616" />
        <rect x={-30} y={-26} width={260} height={52} rx={26} fill="#4A0A2E" />
        <rect x={-18} y={-22} width={200} height={12} rx={6} fill="#7A1E4A" />
        {/* screen */}
        <g transform="translate(20 -96) rotate(-14)">
          <rect x={0} y={0} width={110} height={70} rx={16} fill="#0E6E78" />
          <rect x={8} y={8} width={94} height={54} rx={11} fill={rgba("#34E8F5", glow)} />
          <rect x={18} y={20} width={50} height={8} rx={4} fill="#E0FFF6" />
          <rect x={18} y={36} width={70} height={8} rx={4} fill="#A8FFE0" opacity={0.7} />
        </g>
        {/* button */}
        <g transform={`translate(176 -28) scale(${sq.scaleX} ${sq.scaleY})`}>
          <ellipse cx={0} cy={6} rx={46} ry={14} fill="#6A0E2E" />
          <path d={`M -38 4 C -38 ${-30 + pressed * 18}, 38 ${-30 + pressed * 18}, 38 4 Z`} fill="#FFC72C" />
          <path d={`M -24 -6 C -20 ${-20 + pressed * 12}, 4 ${-24 + pressed * 12}, 12 ${-18 + pressed * 10}`} stroke="#FFF3B0" strokeWidth={6} strokeLinecap="round" fill="none" />
        </g>
      </g>
    </svg>
  );
};

/** Gold folded packet (the mirror before it unfolds). */
export const MirrorPacket: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-60} y={-46} width={120} height={92} rx={14} fill="#D9A85E" />
      <rect x={-60} y={-46} width={120} height={80} rx={14} fill="#F5C9A0" />
      {[-30, 0, 30].map((dx) => (
        <line key={dx} x1={dx} y1={-38} x2={dx} y2={26} stroke="#E0A070" strokeWidth={4} strokeLinecap="round" />
      ))}
      <rect x={-48} y={-36} width={60} height={8} rx={4} fill="#FFF5E0" opacity={0.8} />
    </g>
  </svg>
);

export const MIRROR = { cx: 1000, cy: 500, cols: 5, rows: 3, tw: 196, th: 140, gap: 10 };

/**
 * The mirror: a grid of tiles that flip open from edge-on, radially from the centre tile, at `unfoldAt`.
 * `sweep` 0..1 moves a band of starlight from top-left to bottom-right.
 */
export const UnfoldingMirror: React.FC<{ unfoldAt: number; sweep: number; lit: number }> = ({ unfoldAt, sweep, lit }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { cx, cy, cols, rows, tw, th, gap } = MIRROR;
  const W = cols * tw + (cols - 1) * gap;
  const H = rows * th + (rows - 1) * gap;
  const c0 = (cols - 1) / 2;
  const r0 = (rows - 1) / 2;
  const tiles = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const dc = c - c0;
      const dr = r - r0;
      const dist = Math.abs(dc) + Math.abs(dr);
      const delay = unfoldAt + (dist === 0 ? 0 : 4 + dist * 6 + Math.round(rand(`mt-${r}-${c}`) * 2));
      const s = springAt(frame, fps, "HEAVY_SLAM", delay);
      const horizontal = Math.abs(dc) >= Math.abs(dr);
      const ang = (1 - s) * 90 * (horizontal ? Math.sign(dc) || 1 : Math.sign(dr));
      const origin = dist === 0 ? "50% 50%" : horizontal ? (dc > 0 ? "0% 50%" : "100% 50%") : dr > 0 ? "50% 0%" : "50% 100%";
      const x = cx - W / 2 + c * (tw + gap);
      const y = cy - H / 2 + r * (th + gap);
      // starlight band position across the diagonal
      const diag = (c / (cols - 1) + r / (rows - 1)) / 2;
      const band = Math.max(0, 1 - Math.abs(sweep * 1.4 - 0.2 - diag) * 3.2);
      const base = mix("#F5C9A0", "#FFE36A", lit * 0.55);
      const face = mix(base, "#FFF5E0", band * 0.8);
      tiles.push(
        <div
          key={`${r}-${c}`}
          style={{
            position: "absolute",
            left: x,
            top: y,
            width: tw,
            height: th,
            borderRadius: 16,
            transformOrigin: origin,
            transform: `perspective(1400px) ${horizontal ? "rotateY" : "rotateX"}(${ang}deg)`,
            background: `linear-gradient(135deg, ${light(face, 0.06)} 0%, ${face} 45%, ${shade(face, 0.1)} 100%)`,
            boxShadow: `inset 0 -8px 0 ${rgba(shade(face, 0.18), 0.9)}, inset 6px 6px 0 ${rgba("#FFFDF6", 0.35)}`,
            opacity: frame < delay ? 0 : 1,
          }}
        >
          <div style={{ position: "absolute", left: 14, top: 14, width: tw * 0.36, height: 10, borderRadius: 5, background: "#FFFDF6", opacity: 0.45 + band * 0.5 }} />
          {band > 0.6 ? <div style={{ position: "absolute", right: 18, top: 16, width: 18, height: 18, borderRadius: 9, background: "#FFFDF6", boxShadow: "0 0 24px 10px rgba(255,227,106,0.55)" }} /> : null}
        </div>,
      );
    }
  }
  return <div style={{ position: "absolute", inset: 0 }}>{tiles}</div>;
};
