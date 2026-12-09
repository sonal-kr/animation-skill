/**
 * Part 14 props: the probe (her 3D-printed toy AND the real spacecraft — one drawing, so the match-morph is exact),
 * her laptop with an open screen slot, the candidate-G card, the probe camera's round viewfinder, radio contours and a
 * radio galaxy with jets, and the 2025 / 2026 paper cards. Plain SVG, pure functions of frame.
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";
import { FONT } from "./space";
import { HotDogGalaxy } from "./hotdogs";

const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

// ─── the probe ────────────────────────────────────────────────────────────────
/** unit probe ≈ 260 × 150; `back` = seen from behind (thruster instead of the camera lens); `yaw` squashes the wings */
export const ProbeG: React.FC<{ x: number; y: number; s?: number; rot?: number; back?: boolean; thrust?: number; yaw?: number; frame: number; id: string; lens?: number }> = ({
  x,
  y,
  s = 1,
  rot = 0,
  back = false,
  thrust = 0,
  yaw = 1,
  frame,
  id,
  lens = 0,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <defs>
      <radialGradient id={`${id}-thr`}>
        <stop offset="0" stopColor="#FFFFFF" stopOpacity={1} />
        <stop offset="0.3" stopColor="#A8FFF8" stopOpacity={0.9} />
        <stop offset="1" stopColor="#2F7BFF" stopOpacity={0} />
      </radialGradient>
      <linearGradient id={`${id}-foil`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFE08A" />
        <stop offset="0.5" stopColor="#E9B23A" />
        <stop offset="1" stopColor="#B87A1E" />
      </linearGradient>
    </defs>
    {/* boom through the body to the wings */}
    <rect x={-70 * yaw} y={-5} width={140 * yaw} height={10} rx={5} fill="#8F86C2" />
    {[-1, 1].map((side) => (
      <g key={side} transform={`translate(${side * 92 * yaw} 0) scale(${yaw} 1)`}>
        <rect x={-46} y={-30} width={92} height={60} rx={7} fill="#2D4FC9" stroke="#E9C46A" strokeWidth={5} />
        {[-23, 0, 23].map((gx) => (
          <line key={gx} x1={gx} y1={-27} x2={gx} y2={27} stroke="#6A8BFF" strokeWidth={2.5} opacity={0.7} />
        ))}
        <line x1={-43} y1={0} x2={43} y2={0} stroke="#6A8BFF" strokeWidth={2.5} opacity={0.7} />
        <rect x={-43} y={-27} width={86} height={12} rx={4} fill="#FFFFFF" opacity={0.16} />
      </g>
    ))}
    {/* dish on top */}
    <line x1={0} y1={-36} x2={0} y2={-56} stroke="#8F86C2" strokeWidth={7} strokeLinecap="round" />
    <path d="M -42 -60 Q 0 -30 42 -60 Z" fill="#C9C2EA" />
    <ellipse cx={0} cy={-60} rx={42} ry={11} fill="#F2EEFF" />
    <ellipse cx={-8} cy={-62} rx={22} ry={5} fill="#FFFFFF" opacity={0.7} />
    <line x1={0} y1={-60} x2={0} y2={-80} stroke="#8F86C2" strokeWidth={4} strokeLinecap="round" />
    <circle cx={0} cy={-82} r={5} fill="#2FD5C8" />
    {/* gold-foil body */}
    <path d="M -26 -40 L 26 -40 L 42 -24 L 42 26 L 26 42 L -26 42 L -42 26 L -42 -24 Z" fill={`url(#${id}-foil)`} stroke="#8A5A14" strokeWidth={3} strokeLinejoin="round" />
    <path d="M -30 -20 L -12 -28 L 4 -16 L 22 -26 L 32 -8" stroke="#FFF1B8" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.75} />
    <path d="M -32 14 L -14 4 L 2 18 L 20 8 L 34 20" stroke="#9A6618" strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.6} />
    {back ? (
      <g>
        <circle cx={0} cy={6} r={18} fill="#3A2E80" stroke="#8F86C2" strokeWidth={4} />
        {thrust > 0.01 ? <circle cx={0} cy={6} r={22 + 46 * thrust + 5 * Math.sin(frame / 2.3)} fill={`url(#${id}-thr)`} opacity={Math.min(1, thrust * 1.3)} /> : null}
        {thrust > 0.01 ? <circle cx={0} cy={6} r={11} fill="#FFFFFF" opacity={Math.min(1, thrust * 1.5)} /> : null}
      </g>
    ) : (
      <g>
        <circle cx={0} cy={8} r={17} fill="#1E0C66" stroke="#8F86C2" strokeWidth={4} />
        <circle cx={0} cy={8} r={10} fill={lens > 0 ? rgba("#2FD5C8", 0.5 + 0.5 * lens) : "#2A3A9A"} />
        <circle cx={-4} cy={4} r={3.5} fill="#FFFFFF" opacity={0.8} />
      </g>
    )}
  </g>
);

export const Probe: React.FC<React.ComponentProps<typeof ProbeG>> = (p) => (
  <svg width={1920} height={1080} style={SVG}>
    <ProbeG {...p} />
  </svg>
);

/** outline of the probe (wings + body + dish) for match-morphs */
export const probePath = (x: number, y: number, s = 1, rot = 0) => {
  const P = [
    [-140, -32], [-44, -32], [-42, -40], [-42, -60], [-30, -68], [0, -72], [30, -68], [42, -60], [42, -40], [44, -32], [140, -32],
    [140, 32], [44, 32], [26, 44], [-26, 44], [-44, 32], [-140, 32],
  ];
  const a = (rot * Math.PI) / 180;
  return `M ${P.map(([px, py]) => `${(x + s * (px * Math.cos(a) - py * Math.sin(a))).toFixed(1)} ${(y + s * (px * Math.sin(a) + py * Math.cos(a))).toFixed(1)}`).join(" L ")} Z`;
};

// ─── her laptop, open and facing us, with a screen slot ───────────────────────
export const LAPTOP = { W: 290, H: 200 };
/** lid centred at (x, y); children are drawn in lid coordinates (origin = screen centre), clipped to the screen */
export const OpenLaptop: React.FC<{ x: number; y: number; id: string; children?: React.ReactNode }> = ({ x, y, id, children }) => {
  const { W, H } = LAPTOP;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <clipPath id={`${id}-scr`}>
          <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={12} />
        </clipPath>
      </defs>
      <g transform={`translate(${x} ${y})`}>
        <rect x={-W / 2 - 14} y={-H / 2 - 14} width={W + 28} height={H + 28} rx={22} fill="#C9BFF5" />
        <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={12} fill="#0E0A2E" />
        <g clipPath={`url(#${id}-scr)`}>{children}</g>
        <rect x={-W / 2} y={-H / 2} width={W} height={18} rx={9} fill="#FFFFFF" opacity={0.07} />
        <path d={`M ${-W / 2 - 24} ${H / 2 + 14} L ${W / 2 + 24} ${H / 2 + 14} L ${W / 2 + 34} ${H / 2 + 34} L ${-W / 2 - 34} ${H / 2 + 34} Z`} fill="#A896F0" />
      </g>
    </svg>
  );
};
/** the laptop screen rect on screen (for match-morphs), given the lid centre and a uniform screen-space scale */
export const laptopScreenPath = (x: number, y: number, s = 1) => {
  const w = LAPTOP.W * s, h = LAPTOP.H * s, r = 12 * s;
  const x0 = x - w / 2, y0 = y - h / 2;
  return `M ${x0 + r} ${y0} L ${x0 + w - r} ${y0} Q ${x0 + w} ${y0} ${x0 + w} ${y0 + r} L ${x0 + w} ${y0 + h - r} Q ${x0 + w} ${y0 + h} ${x0 + w - r} ${y0 + h} L ${x0 + r} ${y0 + h} Q ${x0} ${y0 + h} ${x0} ${y0 + h - r} L ${x0} ${y0 + r} Q ${x0} ${y0} ${x0 + r} ${y0} Z`;
};

/** the candidate-G catalogue card in lid coordinates (S47's look, small): star, dashed ring, warm halo; `gal` shows the galaxy behind */
export const CandidateCard: React.FC<{ frame: number; halo?: number; gal?: number; id: string }> = ({ frame, halo = 1, gal = 0, id }) => {
  const pulse = 1 + 0.06 * Math.sin(frame / 7);
  return (
    <g>
      <defs>
        <radialGradient id={`${id}-halo`}>
          <stop offset="0" stopColor="#FFC56A" stopOpacity={0.85} />
          <stop offset="0.45" stopColor="#FF6A3A" stopOpacity={0.5} />
          <stop offset="1" stopColor="#E2368F" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${id}-star`} cx="42%" cy="40%" r="62%">
          <stop offset="0" stopColor="#FFC08A" />
          <stop offset="0.55" stopColor="#FF7A3A" />
          <stop offset="1" stopColor="#C8402A" />
        </radialGradient>
      </defs>
      <rect x={-200} y={-140} width={400} height={280} fill="#12062A" />
      {Array.from({ length: 26 }, (_, i) => (
        <circle key={i} cx={rand(`cc-x${i}`, -140, 140)} cy={rand(`cc-y${i}`, -95, 95)} r={rand(`cc-r${i}`, 0.6, 1.6)} fill="#C9C2FF" opacity={0.5} />
      ))}
      {gal > 0.01 ? <HotDogGalaxy id={`${id}-gal`} x={12} y={-4} r={74} rot={-8} heat={1} o={gal} frame={frame} /> : null}
      {halo > 0.01 ? <circle cx={0} cy={4} r={58 * pulse} fill={`url(#${id}-halo)`} opacity={halo * (1 - 0.6 * gal)} /> : null}
      <circle cx={0} cy={4} r={20} fill={`url(#${id}-star)`} />
      <circle cx={0} cy={4} r={40} fill="none" stroke="#F2EEFF" strokeWidth={2.5} strokeDasharray="6 6" opacity={0.85} transform={`rotate(${frame * 0.6} 0 4)`} />
      <circle cx={-128} cy={-80} r={5} fill="#E0183C" opacity={frame % 40 < 22 ? 1 : 0.3} />
      <text x={-118} y={-74} fontFamily={FONT} fontWeight={900} fontSize={15} fill="#F2EEFF" letterSpacing="0.08em">
        CANDIDATE G
      </text>
      <rect x={104} y={-92} width={30} height={30} rx={8} fill="#FFE9A6" />
      <text x={119} y={-70} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={21} fill="#1E0C66">
        G
      </text>
    </g>
  );
};

// ─── the probe camera's round viewfinder (S50) ───────────────────────────────
export const VIEW = { x: 960, y: 520, r: 440 };
export const Viewfinder: React.FC<{ frame: number; zoomText: string; mode: string; hot: number; lock: number; lockAt: { x: number; y: number } }> = ({ frame, zoomText, mode, hot, lock, lockAt }) => {
  const { x, y, r } = VIEW;
  const ticks = Array.from({ length: 72 }, (_, i) => i * 5);
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <mask id="vf-mask">
          <rect x={-200} y={-200} width={2320} height={1480} fill="#FFFFFF" />
          <circle cx={x} cy={y} r={r} fill="#000000" />
        </mask>
      </defs>
      <rect x={-200} y={-200} width={2320} height={1480} fill="#0A0418" opacity={0.92} mask="url(#vf-mask)" />
      <circle cx={x} cy={y} r={r} fill="none" stroke={hot > 0.5 ? "#FFC56A" : "#A8FFF8"} strokeWidth={8} opacity={0.9} />
      {ticks.map((a) => {
        const rad = ((a + frame * 0.05) * Math.PI) / 180;
        const long = a % 30 === 0;
        return <line key={a} x1={x + Math.cos(rad) * (r + 12)} y1={y + Math.sin(rad) * (r + 12)} x2={x + Math.cos(rad) * (r + (long ? 34 : 22))} y2={y + Math.sin(rad) * (r + (long ? 34 : 22))} stroke="#F2EEFF" strokeWidth={long ? 5 : 3} opacity={0.5} strokeLinecap="round" />;
      })}
      {/* crosshair ticks */}
      {[0, 90, 180, 270].map((a) => {
        const rad = (a * Math.PI) / 180;
        return <line key={a} x1={x + Math.cos(rad) * (r - 70)} y1={y + Math.sin(rad) * (r - 70)} x2={x + Math.cos(rad) * (r - 18)} y2={y + Math.sin(rad) * (r - 18)} stroke="#F2EEFF" strokeWidth={5} opacity={0.55} strokeLinecap="round" />;
      })}
      {/* lock brackets on the target */}
      {lock > 0.01
        ? [0, 90, 180, 270].map((a) => {
            const d = 70 + 120 * (1 - Math.min(1, lock));
            return (
              <path key={a} d={`M ${-d} ${-d + 26} L ${-d} ${-d} L ${-d + 26} ${-d}`} transform={`translate(${lockAt.x} ${lockAt.y}) rotate(${a})`} stroke="#A8FFF8" strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.min(1, lock)} />
            );
          })
        : null}
      {/* readouts */}
      <g transform={`translate(${x - r + 10} ${y + r + 58})`}>
        <circle cx={10} cy={-8} r={9} fill="#E0183C" opacity={frame % 40 < 22 ? 1 : 0.3} />
        <text x={30} y={2} fontFamily={FONT} fontWeight={900} fontSize={28} fill="#F2EEFF" letterSpacing="0.1em">
          PROBE CAM · {mode}
        </text>
      </g>
      <g transform={`translate(${x + r - 10} ${y + r + 58})`}>
        <text x={0} y={2} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={34} fill={hot > 0.5 ? "#FFC56A" : "#A8FFF8"} letterSpacing="0.04em">
          {zoomText}
        </text>
      </g>
    </svg>
  );
};

// ─── radio: contours and a radio galaxy (S53) ────────────────────────────────
/** nested wobbly contour rings (radio false colour), centred (cx, cy), size s, `draw` 0..1 reveals inner → outer */
export const RadioContours: React.FC<{ cx: number; cy: number; s: number; draw: number; frame: number; stretch?: number; ang?: number }> = ({ cx, cy, s, draw, frame, stretch = 1.5, ang = -28 }) => {
  const N = 7;
  const cols = ["#2E2A8A", "#2A4FC0", "#2A86E0", "#2FC8D8", "#7FF5C8", "#E8FFA0", "#FFFFFF"];
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${ang})`}>
      {Array.from({ length: N }, (_, k) => {
        const lvl = N - 1 - k; // draw outer first in the DOM, inner on top
        const v = Math.min(1, Math.max(0, draw * (N + 2) - (N - 1 - lvl)));
        if (v <= 0.01) return null;
        const R = s * (1 - lvl / (N + 0.6));
        const pts = Array.from({ length: 64 }, (_, i) => {
          const t = (i / 64) * Math.PI * 2;
          const wob = 1 + 0.07 * Math.sin(3 * t + lvl + frame / 50) + 0.05 * Math.sin(5 * t - lvl * 2) + 0.12 * Math.cos(2 * t) * (lvl < 3 ? 1 : 0.3);
          return `${(Math.cos(t) * R * stretch * wob * v).toFixed(1)} ${(Math.sin(t) * R * wob * v).toFixed(1)}`;
        });
        return <path key={lvl} d={`M ${pts.join(" L ")} Z`} fill={rgba(cols[lvl], 0.22 + 0.05 * lvl)} stroke={cols[lvl]} strokeWidth={Math.max(1.5, s * 0.018)} opacity={v} />;
      })}
    </g>
  );
};

/** an active galaxy seen in radio + light: an edge-on host, a blazing core, two jets out to radio lobes */
export const RadioGalaxy: React.FC<{ cx: number; cy: number; s: number; jets: number; host: number; frame: number; id: string; ang?: number }> = ({ cx, cy, s, jets, host, frame, id, ang = -28 }) => {
  const J = 150 * Math.min(1, jets);
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <defs>
        <radialGradient id={`${id}-lobe`}>
          <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.9} />
          <stop offset="0.35" stopColor="#7FF5EA" stopOpacity={0.75} />
          <stop offset="0.75" stopColor="#E2368F" stopOpacity={0.35} />
          <stop offset="1" stopColor="#E2368F" stopOpacity={0} />
        </radialGradient>
        <linearGradient id={`${id}-jet`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#7FF5EA" stopOpacity={0.5} />
        </linearGradient>
      </defs>
      {host > 0.01 ? <HotDogGalaxy id={`${id}-host`} x={0} y={0} r={70} rot={ang + 90} heat={0.5} o={host} frame={frame} /> : null}
      <g transform={`rotate(${ang})`}>
        {jets > 0.01
          ? [-1, 1].map((d) => (
              <g key={d} transform={`scale(${d} 1)`}>
                <path d={`M 6 -5 Q ${J * 0.5} -2 ${J} -${3 + 4 * Math.sin(frame / 9)} L ${J} ${3 + 4 * Math.sin(frame / 9)} Q ${J * 0.5} 2 6 5 Z`} fill={`url(#${id}-jet)`} opacity={0.95} />
                {jets > 0.7 ? <ellipse cx={J + 22} cy={0} rx={44 * Math.min(1, (jets - 0.7) / 0.3)} ry={32 * Math.min(1, (jets - 0.7) / 0.3)} fill={`url(#${id}-lobe)`} transform={`rotate(${8 * Math.sin(frame / 60 + d)} ${J + 22} 0)`} /> : null}
              </g>
            ))
          : null}
      </g>
      <circle r={16 + 2 * Math.sin(frame / 5)} fill="#FFFFFF" opacity={0.9} />
      <circle r={30} fill="#A8FFF8" opacity={0.25 + 0.1 * Math.sin(frame / 5)} />
    </g>
  );
};

// ─── the 2025 / 2026 paper cards (S53) ───────────────────────────────────────
export const PaperCard: React.FC<{ x: number; y: number; s: number; rot: number; year: string; frame: number; id: string }> = ({ x, y, s, rot, year, frame, id }) => {
  if (s <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <rect x={-150} y={-190} width={300} height={380} rx={14} fill="#120830" opacity={0.45} transform="translate(8 12)" />
      <rect x={-150} y={-190} width={300} height={380} rx={14} fill="#FFFDF6" />
      <rect x={-150} y={-190} width={300} height={74} rx={14} fill="#E9E4FF" />
      <text x={0} y={-136} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={48} fill="#1E0C66">
        {year}
      </text>
      {[0, 1, 2].map((k) => (
        <rect key={k} x={-120} y={-96 + k * 22} width={k === 2 ? 150 : 240} height={10} rx={5} fill="#B9B2E6" />
      ))}
      {/* the figure: a red dwarf with a galaxy behind it, circled */}
      <rect x={-120} y={-20} width={240} height={150} rx={10} fill="#12062A" />
      <HotDogGalaxy id={`${id}-fig`} x={14} y={52} r={62} rot={-10} heat={0.6} frame={frame} />
      <circle cx={0} cy={55} r={14} fill="#FF7A3A" />
      <circle cx={6} cy={54} r={58} fill="none" stroke="#E0303A" strokeWidth={5} strokeDasharray="250 60" transform={`rotate(-30 6 54)`} />
      {[0, 1].map((k) => (
        <rect key={k} x={-120} y={146 + k * 20} width={k ? 120 : 220} height={10} rx={5} fill="#B9B2E6" />
      ))}
    </g>
  );
};
