/**
 * Part 15 props — "flip the telescope around": the alien engineer looks back at us.
 * · MapTelescope + SightCone on S40's map (S53 tail): our telescope at the Sun, then hers at her star.
 * · ObsDome: her best telescope, an observatory dome on the skyline in her lab window (S54).
 * · YellowStar / SunCard: the small yellow star (ours) as a dot, and as her catalogue card (S55–S58).
 * · TileEarth: the sunlight hitting Earth cut into 10,000 equal tiles, one of them = our waste heat (S57).
 * · LongNumber: a long digit string with one highlighted digit that can round away (S57).
 * Plain SVG, pure functions of frame.
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";
import { FONT } from "./space";
import { DWARFS, SUN_AT, RING_R } from "./dwarfs";
import { AWIN } from "./alienwindow";

const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

/** the three of the seven that still glow warm (S53 explained G = 3 and 1, 6, 0) */
export const TRIO = [2, 4, 5];
export const TRIO_C = (() => {
  const p = TRIO.map((i) => DWARFS[i]);
  return { x: p.reduce((a, q) => a + q.x, 0) / 3, y: p.reduce((a, q) => a + q.y, 0) / 3 };
})();
/** her star on the map: ~900 light years out (Part 1), straight "up" from the Sun, clear of the seven */
export const HER_STAR = { x: SUN_AT.x, y: SUN_AT.y - 0.9 * RING_R };

export const circlePath = (x: number, y: number, r: number) =>
  `M ${x - r} ${y} A ${r} ${r} 0 1 0 ${x + r} ${y} A ${r} ${r} 0 1 0 ${x - r} ${y} Z`;

// ─── the map telescope ────────────────────────────────────────────────────────
/** a little brass refractor seen from above, pointing along `ang` (deg, 0 = +x), centred on its middle */
export const MapTelescope: React.FC<{ x: number; y: number; ang: number; s: number; lift?: number; tint?: string }> = ({ x, y, ang, s, lift = 0, tint = "#E9B23A" }) => {
  if (s <= 0.01) return null;
  return (
    <svg width={1920} height={1080} style={SVG}>
      {/* drop shadow grows as it lifts off the map */}
      <g transform={`translate(${x + 10 + 26 * lift} ${y + 14 + 34 * lift}) rotate(${ang}) scale(${s})`} opacity={0.35 - 0.15 * lift}>
        <rect x={-62} y={-15} width={130} height={30} rx={12} fill="#05040F" />
      </g>
      <g transform={`translate(${x} ${y}) rotate(${ang}) scale(${s * (1 + 0.18 * lift)})`}>
        {/* eyepiece */}
        <rect x={-78} y={-8} width={22} height={16} rx={5} fill="#5A4BB0" />
        {/* tube, tapering toward the eyepiece */}
        <path d="M -60 -11 L 40 -16 L 40 16 L -60 11 Z" fill={tint} />
        <path d="M -60 -11 L 40 -16 L 40 -7 L -60 -4 Z" fill="#FFF3C8" opacity={0.55} />
        {/* dew shield + lens */}
        <rect x={38} y={-21} width={30} height={42} rx={8} fill="#B8862A" />
        <ellipse cx={68} cy={0} rx={6} ry={19} fill="#A8FFF8" />
        <ellipse cx={67} cy={-6} rx={3} ry={7} fill="#FFFFFF" opacity={0.8} />
        {/* finder scope */}
        <rect x={-22} y={-26} width={40} height={9} rx={4} fill="#C9902A" />
      </g>
    </svg>
  );
};

/** a soft sight cone from `a` (apex) toward `b`, half-width `w` at b; `draw` 0..1 grows it */
export const SightCone: React.FC<{ a: { x: number; y: number }; b: { x: number; y: number }; w: number; color: string; draw: number; frame: number; id: string }> = ({ a, b, w, color, draw, frame, id }) => {
  if (draw <= 0.01) return null;
  const dx = b.x - a.x, dy = b.y - a.y;
  const len = Math.hypot(dx, dy) * draw;
  const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
  const hw = w * draw;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={color} stopOpacity={0.5} />
          <stop offset="1" stopColor={color} stopOpacity={0.06} />
        </linearGradient>
      </defs>
      <g transform={`translate(${a.x} ${a.y}) rotate(${ang})`}>
        <path d={`M 0 0 L ${len} ${-hw} L ${len} ${hw} Z`} fill={`url(#${id}-g)`} />
        <line x1={0} y1={0} x2={len} y2={0} stroke={color} strokeWidth={4} strokeDasharray="14 12" strokeDashoffset={-frame * 1.2} opacity={0.85} strokeLinecap="round" />
      </g>
    </svg>
  );
};

// ─── her best telescope: an observatory on the skyline in her window ──────────
/** in background-layer coords (same space as AlienWindow) */
export const DOME = { x: AWIN.x + AWIN.w - 96, y: AWIN.y + AWIN.h - 30, r: 54 };
/** where the tube's mouth ends up (for the camera / zDive), for a given aim 0..1 */
export const domeMouth = (aim: number) => {
  const a = ((-20 - 45 * aim) * Math.PI) / 180;
  const L = 34 + 70 * Math.min(1, aim * 1.3);
  return { x: DOME.x + Math.cos(a) * L - 6, y: DOME.y - DOME.r * 0.62 + Math.sin(a) * L };
};
/**
 * `open` 0..1 slides the shutters apart, `aim` 0..1 raises the tube out of the slit, `turn` rotates the dome a little
 * (the slit drifts sideways), `lit` glows the slit.
 */
export const ObsDome: React.FC<{ frame: number; open: number; aim: number; turn: number; lit: number }> = ({ frame, open, aim, turn, lit }) => {
  const { x, y, r } = DOME;
  const top = y - r * 0.62;
  const slitX = x - 6 + 10 * turn;
  const half = 4 + 15 * open;
  const a = -20 - 45 * aim;
  const len = 34 + 70 * Math.min(1, aim * 1.3);
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <clipPath id="od-win">
          <rect x={AWIN.x} y={AWIN.y} width={AWIN.w} height={AWIN.h} rx={AWIN.rx} />
        </clipPath>
        <clipPath id="od-dome">
          <path d={`M ${x - r} ${y} A ${r} ${r * 0.95} 0 0 1 ${x + r} ${y} Z`} />
        </clipPath>
      </defs>
      <g clipPath="url(#od-win)">
        {/* the tube (behind the dome shell, pokes out of the slit) */}
        {aim > 0.01 ? (
          <g transform={`translate(${slitX} ${top + 6}) rotate(${a})`}>
            <rect x={-10} y={-11} width={len + 10} height={22} rx={8} fill="#C9BFF5" />
            <rect x={len - 6} y={-14} width={16} height={28} rx={6} fill="#8A7BE0" />
            <ellipse cx={len + 10} cy={0} rx={4} ry={12} fill="#A8FFF8" opacity={0.9} />
          </g>
        ) : null}
        {/* base drum */}
        <rect x={x - r - 6} y={y - 2} width={2 * r + 12} height={60} rx={6} fill="#2A0E30" />
        {[0, 1, 2].map((k) => (
          <circle key={k} cx={x - r + 18 + k * 36} cy={y + 22} r={4} fill="#FFC56A" opacity={0.85} />
        ))}
        {/* dome shell */}
        <path d={`M ${x - r} ${y} A ${r} ${r * 0.95} 0 0 1 ${x + r} ${y} Z`} fill="#4A1E58" />
        <g clipPath="url(#od-dome)">
          {/* panel ribs drift as it turns */}
          {[-2, -1, 0, 1, 2, 3].map((k) => {
            const px = x + (k * 26 + ((turn * 40) % 26)) - 13;
            return <line key={k} x1={px} y1={y} x2={x + (px - x) * 0.35} y2={y - r} stroke="#5E2A6E" strokeWidth={3} />;
          })}
          {/* slit (dark, lit inside when open) */}
          <rect x={slitX - half} y={y - r} width={2 * half} height={r} fill={open > 0.05 ? rgba("#FFC56A", 0.25 + 0.55 * lit) : "#3A1446"} />
          {/* shutters */}
          <rect x={slitX - half - 9} y={y - r} width={9} height={r} fill="#6A2E78" />
          <rect x={slitX + half} y={y - r} width={9} height={r} fill="#6A2E78" />
        </g>
        <path d={`M ${x - r * 0.8} ${y - r * 0.5} A ${r} ${r * 0.95} 0 0 1 ${x - r * 0.1} ${y - r * 0.93}`} stroke="#FFF3E6" strokeWidth={4} fill="none" opacity={0.25} strokeLinecap="round" />
        {/* a blinking beacon on top */}
        <circle cx={x + r * 0.55} cy={y - r * 0.78} r={4} fill="#E0183C" opacity={frame % 50 < 25 ? 1 : 0.25} />
      </g>
    </svg>
  );
};

// ─── the small yellow star (ours) ─────────────────────────────────────────────
export const YellowStar: React.FC<{ x: number; y: number; r: number; id: string; glow?: number; frame: number }> = ({ x, y, r, id, glow = 1, frame }) => (
  <svg width={1920} height={1080} style={SVG}>
    <defs>
      <radialGradient id={`${id}-h`}>
        <stop offset="0" stopColor="#FFF3B0" stopOpacity={0.7 * glow} />
        <stop offset="0.4" stopColor="#FFD24A" stopOpacity={0.25 * glow} />
        <stop offset="1" stopColor="#FFB23A" stopOpacity={0} />
      </radialGradient>
      <radialGradient id={`${id}-d`} cx="40%" cy="38%" r="65%">
        <stop offset="0" stopColor="#FFFBEA" />
        <stop offset="0.55" stopColor="#FFE36A" />
        <stop offset="1" stopColor="#F2A93A" />
      </radialGradient>
    </defs>
    <circle cx={x} cy={y} r={r * (3.2 + 0.15 * Math.sin(frame / 11))} fill={`url(#${id}-h)`} />
    {[0, 45, 90, 135].map((a) => (
      <line key={a} x1={x - Math.cos((a * Math.PI) / 180) * r * (a % 90 ? 1.8 : 2.8)} y1={y - Math.sin((a * Math.PI) / 180) * r * (a % 90 ? 1.8 : 2.8)} x2={x + Math.cos((a * Math.PI) / 180) * r * (a % 90 ? 1.8 : 2.8)} y2={y + Math.sin((a * Math.PI) / 180) * r * (a % 90 ? 1.8 : 2.8)} stroke="#FFF6C8" strokeWidth={Math.max(1.2, r * 0.12)} strokeLinecap="round" opacity={0.55 * glow} />
    ))}
    <circle cx={x} cy={y} r={r} fill={`url(#${id}-d)`} />
  </svg>
);

/**
 * Her catalogue card for the small yellow star, in card coords (origin = card centre, 400 × 280 like CandidateCard).
 * `ring` draws S40's dashed "expected" ring; `scan` sweeps a scan line; the star never grows a halo.
 */
export const SunCard: React.FC<{ frame: number; ring?: number; scan?: number; id: string; title?: boolean }> = ({ frame, ring = 1, scan = 0, id, title = true }) => (
  <g>
    <defs>
      <radialGradient id={`${id}-d`} cx="40%" cy="38%" r="65%">
        <stop offset="0" stopColor="#FFFBEA" />
        <stop offset="0.55" stopColor="#FFE36A" />
        <stop offset="1" stopColor="#F2A93A" />
      </radialGradient>
      <radialGradient id={`${id}-h`}>
        <stop offset="0" stopColor="#FFF3B0" stopOpacity={0.55} />
        <stop offset="1" stopColor="#FFD24A" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect x={-200} y={-140} width={400} height={280} fill="#160A30" />
    {Array.from({ length: 26 }, (_, i) => (
      <circle key={i} cx={rand(`sc-x${i}`, -150, 150)} cy={rand(`sc-y${i}`, -100, 100)} r={rand(`sc-r${i}`, 0.6, 1.6)} fill={i % 4 ? "#FF9A7A" : "#C9C2FF"} opacity={0.5} />
    ))}
    <circle cx={0} cy={8} r={44} fill={`url(#${id}-h)`} />
    <circle cx={0} cy={8} r={18} fill={`url(#${id}-d)`} />
    {ring > 0.01 ? (
      <circle cx={0} cy={8} r={42} fill="none" stroke="#F2EEFF" strokeWidth={2.5} strokeDasharray="6 6" opacity={0.85 * ring} transform={`rotate(${frame * 0.6} 0 8)`} />
    ) : null}
    {scan > 0.01 && scan < 0.99 ? <line x1={-200} y1={-140 + 280 * scan} x2={200} y2={-140 + 280 * scan} stroke="#A8FFF8" strokeWidth={3} opacity={0.8} /> : null}
    {title ? (
      <>
        <circle cx={-170} cy={-112} r={5} fill="#E0183C" opacity={frame % 40 < 22 ? 1 : 0.3} />
        <text x={-160} y={-106} fontFamily={FONT} fontWeight={900} fontSize={15} fill="#F2EEFF" letterSpacing="0.08em">
          SMALL YELLOW STAR
        </text>
      </>
    ) : null}
  </g>
);

// ─── the sunlight hitting Earth, in 10,000 equal tiles ────────────────────────
/** Earth's disc in stage coords; tiles are sized so the disc holds exactly 10,000 of them */
export const TEARTH = { x: 960, y: 560, r: 380 };
export const TILE = TEARTH.r * Math.sqrt(Math.PI / 10000);
/** the one tile that stands for humanity's waste heat (dayside, near the lit limb) */
export const HOT_TILE = { col: -9, row: -6 };
export const hotTileCentre = () => ({ x: TEARTH.x + (HOT_TILE.col + 0.5) * TILE, y: TEARTH.y + (HOT_TILE.row + 0.5) * TILE });

/** `gold` 0..1 fills the grid with sunlight, `grid` 0..1 shows the tile lines, `hot` 0..1 lights the red tile */
export const TileGrid: React.FC<{ frame: number; gold: number; grid: number; hot: number; stroke: number }> = ({ frame, gold, grid, hot, stroke }) => {
  const { x, y, r } = TEARTH;
  const c = hotTileCentre();
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <clipPath id="te-disc">
          <circle cx={x} cy={y} r={r} />
        </clipPath>
        <pattern id="te-grid" x={x} y={y} width={TILE} height={TILE} patternUnits="userSpaceOnUse">
          <rect x={0} y={0} width={TILE} height={TILE} fill="none" stroke="#3A1A08" strokeWidth={stroke} opacity={0.65} />
        </pattern>
        <radialGradient id="te-gold" cx="30%" cy="35%" r="80%">
          <stop offset="0" stopColor="#FFF3B0" />
          <stop offset="0.6" stopColor="#FFD24A" />
          <stop offset="1" stopColor="#F29A2A" />
        </radialGradient>
      </defs>
      <g clipPath="url(#te-disc)">
        <circle cx={x} cy={y} r={r} fill="url(#te-gold)" opacity={0.62 * gold} />
        {grid > 0.01 ? <rect x={x - r} y={y - r} width={2 * r} height={2 * r} fill="url(#te-grid)" opacity={grid} /> : null}
      </g>
      {hot > 0.01 ? (
        <g>
          <rect x={c.x - TILE / 2} y={c.y - TILE / 2} width={TILE} height={TILE} fill="#E0303A" opacity={hot} />
          <rect x={c.x - TILE / 2} y={c.y - TILE / 2} width={TILE} height={TILE} fill="#FF8A5A" opacity={hot * (0.35 + 0.25 * Math.sin(frame / 6))} />
          <rect x={c.x - TILE / 2} y={c.y - TILE / 2} width={TILE} height={TILE} fill="none" stroke="#FFF3DE" strokeWidth={stroke * 1.6} opacity={hot} />
        </g>
      ) : null}
    </svg>
  );
};

// ─── a long number with one digit that can round away ─────────────────────────
/**
 * Renders `digits` (string with commas) in a mono font. The character at index `hiAt` sits on a rolling strip
 * "0 → ch → 0": `add` 0..1 rolls ch in, `round` 0..1 rolls it back out to 0; `hi` 0..1 rings it in red.
 */
export const LongNumber: React.FC<{ digits: string; hiAt: number; hi: number; add: number; round: number; size: number; color: string }> = ({ digits, hiAt, hi, add, round, size, color }) => {
  const h = size * 1.2;
  const pos = Math.max(0, Math.min(1, add)) + Math.max(0, Math.min(1, round));
  const ring = hi * Math.max(0, Math.min(1, add)) * (1 - Math.max(0, Math.min(1, round)));
  return (
    <div style={{ display: "flex", fontFamily: "'JetBrains Mono', ui-monospace, Consolas, monospace", fontWeight: 800, fontSize: size, lineHeight: `${h}px`, color, letterSpacing: "-0.02em", whiteSpace: "nowrap" }}>
      {digits.split("").map((ch, i) => {
        if (i !== hiAt) return <span key={i}>{ch}</span>;
        return (
          <span key={i} style={{ position: "relative", display: "inline-block", overflow: "hidden", height: h }}>
            <span style={{ visibility: "hidden" }}>0</span>
            {["0", ch, "0"].map((c, k) => (
              <span key={k} style={{ position: "absolute", left: 0, top: (k - pos) * h, color: k === 1 ? "#FF5A4A" : color, textShadow: k === 1 ? "0 0 16px rgba(255,90,74,0.9)" : "none" }}>{c}</span>
            ))}
            {ring > 0.01 ? <span style={{ position: "absolute", left: 0, right: 0, top: 2, bottom: 2, border: `4px solid rgba(255,90,74,${ring})`, borderRadius: 8 }} /> : null}
          </span>
        );
      })}
    </div>
  );
};
