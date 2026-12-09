/**
 * Part 13 · S45 — inside a hot-dog galaxy: the giant black hole (black disc, photon ring, swirling accretion disc),
 * the dust cocoon that buries it (puffs roll in from every side), and the telescope's filter wheel: a housing plate
 * with one round aperture, behind which a wheel turns its VISIBLE window out and its INFRARED window in.
 * Heat views are drawn in GREY = temperature and passed through the one heat filter (props/thermal.tsx).
 */
import React from "react";
import { rand } from "../../../components/hybrid-kit";
import { FONT } from "./space";
import { g as grey } from "./thermal";

const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };
export const CORE = { x: 960, y: 540 };
export const COCOON_R = 270;

// ─── the black hole ───────────────────────────────────────────────────────────
export const BlackHole: React.FC<{ frame: number; r?: number; heat?: boolean }> = ({ frame, r = 34, heat = false }) => {
  const { x, y } = CORE;
  const rx = r * 3.6, ry = r * 0.9;
  const hot = heat ? grey(1) : "#FFF1C8";
  const warm = heat ? grey(0.85) : "#FF9A3A";
  const deep = heat ? grey(0.6) : "#E2462A";
  const seg = (k: number, front: boolean) => {
    const a0 = ((frame * 2.2 + k * 40) % 360) * (Math.PI / 180);
    const pts = Array.from({ length: 7 }, (_, j) => {
      const a = a0 + j * 0.09;
      return `${x + Math.cos(a) * rx * 0.86} ${y + Math.sin(a) * ry * 0.86}`;
    });
    const inFront = Math.sin(a0 + 0.27) > 0;
    return inFront === front ? <path key={k} d={`M ${pts.join(" L ")}`} stroke={hot} strokeWidth={r * 0.12} fill="none" strokeLinecap="round" opacity={0.75} /> : null;
  };
  const halfDisc = (front: boolean) => (
    <path
      d={`M ${x - rx} ${y} A ${rx} ${ry} 0 0 ${front ? 0 : 1} ${x + rx} ${y} L ${x + r * 1.25} ${y} A ${r * 1.25} ${ry * 0.38} 0 0 ${front ? 1 : 0} ${x - r * 1.25} ${y} Z`}
      fill={`url(#bh-disc${heat ? "h" : ""})`}
    />
  );
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <radialGradient id={`bh-disc${heat ? "h" : ""}`} cx="50%" cy="50%" r="50%">
          <stop offset="0.3" stopColor={hot} />
          <stop offset="0.6" stopColor={warm} />
          <stop offset="1" stopColor={deep} stopOpacity={0.2} />
        </radialGradient>
        <radialGradient id={`bh-glow${heat ? "h" : ""}`}>
          <stop offset="0" stopColor={warm} stopOpacity={0.8} />
          <stop offset="1" stopColor={warm} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r * 4.2} fill={`url(#bh-glow${heat ? "h" : ""})`} opacity={0.55} />
      {halfDisc(false)}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => seg(k, false))}
      {/* the lensed far side of the disc, bent over the top of the hole */}
      <path d={`M ${x - r * 1.5} ${y} A ${r * 1.5} ${r * 1.45} 0 0 1 ${x + r * 1.5} ${y}`} stroke={warm} strokeWidth={r * 0.26} fill="none" opacity={0.85} />
      <circle cx={x} cy={y} r={r * 1.08} fill="none" stroke={hot} strokeWidth={r * 0.09} />
      <circle cx={x} cy={y} r={r} fill={heat ? grey(0) : "#05020A"} />
      {halfDisc(true)}
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => seg(k, true))}
    </svg>
  );
};

// ─── the dust cocoon ──────────────────────────────────────────────────────────
const PUFFS = Array.from({ length: 44 }, (_, i) => {
  const a = rand(`bp-a${i}`, 0, Math.PI * 2);
  const d = Math.pow(rand(`bp-d${i}`), 0.6) * 0.78;
  return { a, d, r: rand(`bp-r${i}`, 0.26, 0.42), tone: rand(`bp-t${i}`), swirl: rand(`bp-s${i}`, -0.9, 0.9), from: rand(`bp-f${i}`, 2.2, 3.2) };
}).sort((p, q) => q.d - p.d);
const BROWNS = ["#4A1E18", "#5E2A1E", "#6E3424", "#3A1614"];

/**
 * `arrive(i)` 0..1 per puff (springs, scene-driven); mode "color" | "vis" (almost invisible) | "heat" (grey temperature).
 * Puffs nearer the centre are drawn last (on top) so the core disappears under them.
 */
export const DustCocoon: React.FC<{ arrive: (i: number) => number; frame: number; mode: "color" | "vis" | "heat"; glow?: number }> = ({ arrive, frame, mode, glow = 0 }) => {
  const R = COCOON_R;
  return (
    <svg width={1920} height={1080} style={{ ...SVG, filter: mode === "heat" ? "blur(3px)" : "blur(1.6px)" }}>
      {mode !== "heat" ? (
        <defs>
          <radialGradient id={`bc-haze-${mode}`}>
            <stop offset="0" stopColor={mode === "vis" ? "#170C10" : "#5E2A1E"} stopOpacity={0.9} />
            <stop offset="1" stopColor={mode === "vis" ? "#170C10" : "#5E2A1E"} stopOpacity={0} />
          </radialGradient>
        </defs>
      ) : null}
      {mode !== "heat" ? <ellipse cx={CORE.x} cy={CORE.y} rx={R * 1.5 * Math.min(1, arrive(10))} ry={R * 1.3 * Math.min(1, arrive(10))} fill={`url(#bc-haze-${mode})`} /> : null}
      {mode === "heat" ? (
        <defs>
          <radialGradient id="bc-heat">
            <stop offset="0" stopColor={grey(1)} />
            <stop offset="0.45" stopColor={grey(0.86)} />
            <stop offset="1" stopColor={grey(0.5)} stopOpacity={0} />
          </radialGradient>
        </defs>
      ) : null}
      {mode === "heat" ? <circle cx={CORE.x} cy={CORE.y} r={R * (1.6 + 0.12 * glow)} fill="url(#bc-heat)" opacity={0.75 + 0.25 * glow} /> : null}
      {PUFFS.map((p, i) => {
        const t = Math.max(0, arrive(i));
        if (t <= 0.01) return null;
        const dd = p.d + (1 - Math.min(1, t)) * p.from;
        const a = p.a + (1 - Math.min(1, t)) * p.swirl + Math.sin(frame / 90 + i) * 0.02;
        const cx = CORE.x + Math.cos(a) * dd * R, cy = CORE.y + Math.sin(a) * dd * R * 0.9;
        const pr = p.r * R * Math.min(1, 0.5 + 0.5 * t);
        if (mode === "heat") {
          const v = 0.62 + 0.36 * (1 - p.d / 0.8) + 0.04 * Math.sin(frame / 7 + i);
          return <circle key={i} cx={cx} cy={cy} r={pr} fill={grey(v)} opacity={0.9} />;
        }
        const base = mode === "vis" ? "#140A0C" : BROWNS[Math.floor(p.tone * BROWNS.length)];
        const top = mode === "vis" ? "#21121A" : "#8A4A30";
        return (
          <g key={i} opacity={Math.min(1, t * 1.6)}>
            <circle cx={cx} cy={cy} r={pr} fill={base} />
            <circle cx={cx - pr * 0.22} cy={cy - pr * 0.26} r={pr * 0.62} fill={top} opacity={0.55} />
          </g>
        );
      })}
    </svg>
  );
};

// ─── the filter wheel + housing ───────────────────────────────────────────────
export const AP = { x: 960, y: 540 };
export const WIN_R = 430;
export const WHEEL = { hubX: AP.x - 1040, hubY: AP.y, R: 1040, step: 52 };
/** window k (0 = VISIBLE, 1 = INFRARED) centre for wheel rotation `rot` (deg) */
export const windowAt = (k: number, rot: number) => {
  const a = ((rot + k * WHEEL.step) * Math.PI) / 180;
  return { x: WHEEL.hubX + Math.cos(a) * WHEEL.R, y: WHEEL.hubY + Math.sin(a) * WHEEL.R };
};

/** the wheel's metal between its windows, seen only through the aperture (screen space) */
export const WheelMetal: React.FC<{ rot: number; ap: number }> = ({ rot, ap }) => {
  const w0 = windowAt(0, rot), w1 = windowAt(1, rot);
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <clipPath id="fw-ap">
          <circle cx={AP.x} cy={AP.y} r={ap} />
        </clipPath>
        <mask id="fw-holes">
          <rect x={-2000} y={-2000} width={6000} height={6000} fill="#FFFFFF" />
          <circle cx={w0.x} cy={w0.y} r={WIN_R} fill="#000000" />
          <circle cx={w1.x} cy={w1.y} r={WIN_R} fill="#000000" />
        </mask>
      </defs>
      <g clipPath="url(#fw-ap)">
        <circle cx={WHEEL.hubX} cy={WHEEL.hubY} r={WHEEL.R + 600} fill="#3A2A30" mask="url(#fw-holes)" />
        {[w0, w1].map((w, k) => (
          <circle key={k} cx={w.x} cy={w.y} r={WIN_R + 6} fill="none" stroke="#8A6A70" strokeWidth={14} />
        ))}
      </g>
    </svg>
  );
};

/** the housing plate over everything except the aperture (`ap` = aperture radius) */
export const Housing: React.FC<{ ap: number; frame: number; o: number }> = ({ ap, frame, o }) => {
  if (o <= 0.01) return null;
  const bolts = Array.from({ length: 16 }, (_, i) => (i / 16) * Math.PI * 2);
  return (
    <svg width={1920} height={1080} style={{ ...SVG, opacity: Math.min(1, o) }}>
      <defs>
        <radialGradient id="fw-plate" cx="50%" cy="48%" r="75%">
          <stop offset="0" stopColor="#4A2228" />
          <stop offset="1" stopColor="#1E0A0E" />
        </radialGradient>
      </defs>
      <path d={`M -100 -100 H 2020 V 1180 H -100 Z M ${AP.x - ap} ${AP.y} A ${ap} ${ap} 0 1 0 ${AP.x + ap} ${AP.y} A ${ap} ${ap} 0 1 0 ${AP.x - ap} ${AP.y} Z`} fill="url(#fw-plate)" fillRule="evenodd" />
      <circle cx={AP.x} cy={AP.y} r={ap + 18} fill="none" stroke="#7A4A50" strokeWidth={30} />
      <circle cx={AP.x} cy={AP.y} r={ap + 4} fill="none" stroke="#FFB27A" strokeWidth={4} opacity={0.5} />
      {ap < 700
        ? bolts.map((a, i) => <circle key={i} cx={AP.x + Math.cos(a + frame * 0) * (ap + 62)} cy={AP.y + Math.sin(a) * (ap + 62)} r={9} fill="#8A5A60" />)
        : null}
      <text x={160} y={110} fontFamily={FONT} fontWeight={900} fontSize={30} fill="#B07A70" letterSpacing="0.18em" opacity={ap < 700 ? 0.8 : 0}>
        FILTER WHEEL
      </text>
    </svg>
  );
};
