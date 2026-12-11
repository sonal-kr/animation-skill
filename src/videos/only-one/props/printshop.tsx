/**
 * Part 3 props: the print shop where the "hard limit" is told.
 *  · top-down drafting desk (S10, S12): walnut desk under an amber lamp, drafting paper, steel ruler, pencils, mug
 *  · the light "pen": a glowing nib exactly one wavelength wide (the line it draws can't be thinner than it)
 *  · paint roller (top-down, her hand on the grip), sine-wave light ribbons with wavelength brackets
 *  · the needle-thin EUV pen in its case
 *  · side view of the shop (S11): back wall with stamp shelves, wall clock, job ticket, cost meter, desk in
 *    perspective with the sheet she stamps, the rubber stamp, her forearms redrawn over the desk top
 * World units = 1920×1080 at camera zoom 1.
 */
import React from "react";
import { rand, rgba, mix, shade, light, skin, BODY, FIGURE_HEIGHT, skeleton, type PoseParams, type Pt } from "../../../components/hybrid-kit";
import { loadFont as loadCaveat } from "@remotion/google-fonts/Caveat";
import { SVG, FONT } from "./cine";

const caveat = loadCaveat("normal", { weights: ["700"], subsets: ["latin"] });

export const INK = "#2B2466";
export const DUV = "#6F6BFF";
export const EUV = "#B46BFF";
export const PAPER = "#F2E8D2";
export const LAMP_AMBER = "#FFC77A";
export const HAND = `${caveat.fontFamily}, 'Segoe Print', cursive`;

// ─── top-down desk ────────────────────────────────────────────────────────────
export const PAPER_R = { x: 250, y: 96, w: 1420, h: 900 };

export const DeskTop: React.FC<{ id: string; lamp?: number; mug?: boolean }> = ({ id, lamp = 1, mug = true }) => (
  <svg width={1920} height={1080} style={SVG}>
    <defs>
      <linearGradient id={`${id}-wood`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#4A2810" />
        <stop offset="0.5" stopColor="#6A3C1A" />
        <stop offset="1" stopColor="#3A1E0C" />
      </linearGradient>
      <radialGradient id={`${id}-pool`} cx="0.47" cy="0.45" r="0.62">
        <stop offset="0" stopColor={LAMP_AMBER} stopOpacity={0.42 * lamp} />
        <stop offset="0.55" stopColor={LAMP_AMBER} stopOpacity={0.12 * lamp} />
        <stop offset="1" stopColor="#000000" stopOpacity={0.35} />
      </radialGradient>
      <pattern id={`${id}-grid`} width={40} height={40} patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#9EB8D8" strokeWidth={1} opacity={0.45} />
      </pattern>
      <filter id={`${id}-soft`}><feGaussianBlur stdDeviation={14} /></filter>
    </defs>
    <rect x={-900} y={-700} width={3720} height={2480} fill={`url(#${id}-wood)`} />
    {/* planks + grain */}
    {Array.from({ length: 11 }, (_, i) => <rect key={`p${i}`} x={-900} y={-700 + i * 240} width={3720} height={3} fill="#22100A" opacity={0.55} />)}
    {Array.from({ length: 70 }, (_, i) => {
      const y = -700 + rand(`${id}g${i}`) * 2480, a = rand(`${id}ga${i}`, 3, 10), ph = rand(`${id}gp${i}`, 0, 6);
      let d = `M -900 ${y}`;
      for (let x = -900; x <= 2820; x += 120) d += ` L ${x} ${y + Math.sin(x / 260 + ph) * a}`;
      return <path key={i} d={d} stroke={i % 3 ? "#8A5A2E" : "#2A140A"} strokeWidth={rand(`${id}gw${i}`, 1, 3)} fill="none" opacity={0.28} />;
    })}
    {/* pencils (left), coffee mug + ring (right) */}
    <g transform="translate(120 330) rotate(78)">
      <rect x={0} y={-11} width={360} height={22} rx={4} fill="#E8B030" />
      <rect x={0} y={-11} width={360} height={7} fill="#F8D060" />
      <rect x={-34} y={-11} width={34} height={22} rx={3} fill="#C8A890" />
      <path d="M 360 -11 L 410 0 L 360 11 Z" fill="#E8D0A8" />
      <path d="M 396 -3 L 410 0 L 396 3 Z" fill="#2A2420" />
    </g>
    <g transform="translate(170 640) rotate(96)">
      <rect x={0} y={-10} width={300} height={20} rx={4} fill="#3A4A8A" />
      <path d="M 300 -10 L 344 0 L 300 10 Z" fill="#E8D0A8" />
      <path d="M 332 -3 L 344 0 L 332 3 Z" fill="#2A2420" />
    </g>
    {mug ? (
      <g>
        <circle cx={1800} cy={190} r={104} fill="#1A0A04" opacity={0.4} filter={`url(#${id}-soft)`} />
        <circle cx={1790} cy={176} r={96} fill="#E8E0D4" />
        <circle cx={1790} cy={176} r={78} fill="#3A1C0C" />
        <ellipse cx={1770} cy={160} rx={30} ry={12} fill="#FFE0B0" opacity={0.25} />
        <rect x={1880} y={160} width={56} height={32} rx={14} fill="#D8D0C4" />
      </g>
    ) : null}
    <circle cx={1760} cy={900} r={70} fill="none" stroke="#2A1206" strokeWidth={6} opacity={0.35} />
    {/* drafting paper */}
    <rect x={PAPER_R.x + 14} y={PAPER_R.y + 22} width={PAPER_R.w} height={PAPER_R.h} fill="#000000" opacity={0.4} filter={`url(#${id}-soft)`} />
    <rect x={PAPER_R.x} y={PAPER_R.y} width={PAPER_R.w} height={PAPER_R.h} fill={PAPER} />
    <rect x={PAPER_R.x} y={PAPER_R.y} width={PAPER_R.w} height={PAPER_R.h} fill={`url(#${id}-grid)`} />
    <rect x={PAPER_R.x + 30} y={PAPER_R.y + 30} width={PAPER_R.w - 60} height={PAPER_R.h - 60} fill="none" stroke="#9EB8D8" strokeWidth={3} opacity={0.6} />
    {/* lamp pool + edge falloff */}
    <rect x={-900} y={-700} width={3720} height={2480} fill={`url(#${id}-pool)`} />
  </svg>
);

/** a loose sheet lying on the desk (slides on/off). Children draw in sheet-local px (0..w, 0..h). */
export const LooseSheet: React.FC<{ x: number; y: number; w: number; h: number; rot?: number; color?: string; children?: React.ReactNode }> = ({ x, y, w, h, rot = 0, color = "#F7F0E0", children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={10} y={16} width={w} height={h} fill="#000000" opacity={0.28} style={{ filter: "blur(10px)" }} />
    <rect x={0} y={0} width={w} height={h} fill={color} />
    <rect x={0} y={0} width={w} height={h} fill="none" stroke="#D8CCB0" strokeWidth={2} />
    {children}
  </g>
);

/** steel ruler, top-down; tick marks every 20 px */
export const SteelRuler: React.FC<{ x: number; y: number; w: number; label?: string }> = ({ x, y, w, label }) => (
  <g>
    <rect x={x + 6} y={y + 10} width={w} height={70} fill="#000000" opacity={0.25} style={{ filter: "blur(6px)" }} />
    <rect x={x} y={y} width={w} height={70} rx={4} fill="#B8BEC8" />
    <rect x={x} y={y} width={w} height={14} rx={4} fill="#E4E8F0" />
    <rect x={x} y={y + 60} width={w} height={10} rx={4} fill="#8A909C" />
    {Array.from({ length: Math.floor(w / 20) }, (_, i) => <rect key={i} x={x + 10 + i * 20} y={y} width={2} height={i % 5 ? 14 : i % 10 ? 22 : 30} fill="#3A3E48" />)}
    {label ? <text x={x + w - 20} y={y + 54} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={18} fill="#4A4E58">{label}</text> : null}
  </g>
);

/** glowing light nib: a disc exactly one wavelength across, with that one wave drawn inside. */
export const LightNib: React.FC<{ x: number; y: number; r: number; color: string; phase?: number; glow?: number; lift?: number; id: string }> = ({ x, y, r, color, phase = 0, glow = 1, lift = 0, id }) => {
  const s = 1 + lift * 1.2;
  let d = "";
  for (let k = 0; k <= 32; k++) {
    const u = k / 32;
    d += `${k ? "L" : "M"} ${-r * 0.92 + u * r * 1.84} ${Math.sin(u * Math.PI * 2 + phase) * r * 0.42} `;
  }
  return (
    <g>
      <ellipse cx={x + 18 * (1 + lift * 3)} cy={y + 26 * (1 + lift * 3)} rx={r * 1.05} ry={r * 1.05} fill="#000000" opacity={0.22 / (1 + lift * 2)} style={{ filter: `blur(${10 + lift * 20}px)` }} />
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <defs>
          <radialGradient id={`${id}-g`}>
            <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.95} />
            <stop offset="0.55" stopColor={light(color, 0.2)} stopOpacity={0.9} />
            <stop offset="1" stopColor={color} stopOpacity={0.85} />
          </radialGradient>
        </defs>
        <circle r={r * 2.2} fill={rgba(color, 0.18 * glow)} style={{ filter: "blur(18px)" }} />
        <circle r={r} fill={`url(#${id}-g)`} />
        <circle r={r} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.8} />
        <path d={d} fill="none" stroke={shade(color, 0.35)} strokeWidth={Math.max(3, r * 0.09)} strokeLinecap="round" />
      </g>
    </g>
  );
};

/** a stroke left by a nib from (x0,y) to (x1,y): ink with a fresh glow at the head */
export const NibStroke: React.FC<{ x0: number; x1: number; y: number; w: number; color?: string; fresh?: number }> = ({ x0, x1, y, w, color = INK, fresh = 0 }) => {
  if (x1 <= x0 + 1) return null;
  return (
    <g>
      <rect x={x0 - w / 2} y={y - w / 2} width={x1 - x0 + w} height={w} rx={w / 2} fill={color} opacity={0.92} />
      <rect x={x0 - w / 2} y={y - w / 2} width={x1 - x0 + w} height={w * 0.28} rx={w * 0.14} fill="#FFFFFF" opacity={0.08} />
      {fresh > 0 ? <rect x={x0 - w / 2} y={y - w / 2} width={x1 - x0 + w} height={w} rx={w / 2} fill={EUV} opacity={0.35 * fresh} style={{ filter: "blur(6px)" }} /> : null}
    </g>
  );
};

/** vertical caliper bracket spanning (y0..y1) at x, with a label to the right */
export const VBracket: React.FC<{ x: number; y0: number; y1: number; color?: string; label?: string; p?: number; size?: number }> = ({ x, y0, y1, color = "#D8303A", label, p = 1, size = 34 }) => {
  if (p <= 0.01) return null;
  const m = (y0 + y1) / 2, h = (y1 - y0) / 2 * Math.min(1, p);
  return (
    <g opacity={Math.min(1, p * 2)}>
      <path d={`M ${x - 16} ${m - h} L ${x} ${m - h} L ${x} ${m + h} L ${x - 16} ${m + h}`} fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      {label ? <text x={x + 18} y={m + size * 0.35} fontFamily={HAND} fontWeight={700} fontSize={size} fill={color}>{label}</text> : null}
    </g>
  );
};

/** horizontal wavelength bracket from x0..x1 above y, label centred */
export const HBracket: React.FC<{ x0: number; x1: number; y: number; color: string; label: string; p?: number; size?: number; bg?: string }> = ({ x0, x1, y, color, label, p = 1, size = 44, bg = "rgba(255,250,236,0.92)" }) => {
  if (p <= 0.01) return null;
  const m = (x0 + x1) / 2, h = (x1 - x0) / 2 * Math.min(1, p);
  const tw = label.length * size * 0.56 + 28;
  return (
    <g opacity={Math.min(1, p * 2)}>
      <path d={`M ${m - h} ${y + 18} L ${m - h} ${y} L ${m + h} ${y} L ${m + h} ${y + 18}`} fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />
      <g transform={`translate(${m} ${y - size * 0.8}) scale(${0.6 + 0.4 * Math.min(1.1, p)})`}>
        <rect x={-tw / 2} y={-size * 0.62} width={tw} height={size * 1.24} rx={size * 0.3} fill={bg} />
        <text x={0} y={size * 0.34} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={size} fill={color}>{label}</text>
      </g>
    </g>
  );
};

/** sine ribbon from x0 to x1 (only the part up to `reach` is drawn), glowing */
export const WaveRibbon: React.FC<{ x0: number; x1: number; y: number; lambda: number; amp: number; color: string; phase?: number; reach?: number; width?: number; id: string; opacity?: number }> = ({ x0, x1, y, lambda, amp, color, phase = 0, reach = 1, width = 8, id, opacity = 1 }) => {
  const xe = x0 + (x1 - x0) * Math.max(0, Math.min(1, reach));
  if (xe <= x0 + 1) return null;
  const step = Math.max(1.5, lambda / 24);
  let d = `M ${x0} ${y + Math.sin(phase) * amp}`;
  for (let x = x0 + step; x <= xe + 0.01; x += step) d += ` L ${x} ${y + Math.sin(((x - x0) / lambda) * Math.PI * 2 + phase) * amp}`;
  return (
    <g opacity={opacity}>
      <path d={d} fill="none" stroke={color} strokeWidth={width * 3.2} strokeLinecap="round" opacity={0.28} style={{ filter: "blur(8px)" }} />
      <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke="#FFFFFF" strokeWidth={Math.max(1.2, width * 0.3)} strokeLinecap="round" opacity={0.75} />
      <circle cx={xe} cy={y + Math.sin(((xe - x0) / lambda) * Math.PI * 2 + phase) * amp} r={width * 1.6} fill="#FFFFFF" opacity={reach < 1 ? 0.9 : 0} key={id} />
    </g>
  );
};

/** cursive signature (unit box 0..700 × 0..220) */
export const SIGNATURE =
  "M 20 150 C 40 60, 90 30, 110 70 C 130 110, 70 190, 60 160 C 50 120, 140 90, 170 120 C 190 140, 200 170, 230 140 C 255 115, 250 90, 280 100 C 310 110, 290 160, 320 150 C 350 140, 360 80, 380 60 C 395 45, 400 120, 410 160 C 420 190, 440 120, 470 110 C 500 100, 500 150, 530 140 C 560 130, 580 90, 610 100 C 640 110, 650 150, 690 120";

/** paint roller seen from above; (x, y) = centre of the roller; the handle runs to the upper right */
export const PaintRoller: React.FC<{ x: number; y: number; s?: number; paint?: string; turn?: number; lift?: number; hand?: boolean; rot?: number }> = ({ x, y, s = 1, paint = "#7A3AE0", turn = 0, lift = 0, hand = true, rot = 0 }) => {
  const sk = skin("peach");
  return (
    <g>
      <rect x={x - 30 * s + 26 * (1 + lift * 3)} y={y - 80 * s + 30 * (1 + lift * 3)} width={60 * s} height={160 * s} rx={26 * s} fill="#000000" opacity={0.3 / (1 + lift * 2)} style={{ filter: `blur(${8 + lift * 16}px)` }} />
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s * (1 + lift * 0.25)})`}>
        {/* frame wire → grip (off to the upper right) */}
        <path d="M 0 -88 L 40 -88 L 40 -10 L 150 -160 L 250 -300" fill="none" stroke="#9AA0AA" strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
        <path d="M 150 -160 L 250 -300" fill="none" stroke="#C8CED8" strokeWidth={4} />
        <g transform="translate(250 -300) rotate(-54)">
          <rect x={0} y={-22} width={200} height={44} rx={20} fill="#B8302A" />
          <rect x={0} y={-22} width={200} height={12} rx={6} fill="#E85A48" opacity={0.7} />
          {/* her hand around the grip + sleeve going off frame */}
          {hand ? (
            <g>
              <ellipse cx={90} cy={0} rx={56} ry={40} fill={sk.base} />
              <ellipse cx={74} cy={-14} rx={22} ry={12} fill={sk.light} opacity={0.6} />
              <rect x={140} y={-52} width={600} height={104} rx={40} fill="#B3A4F5" />
              <rect x={140} y={-52} width={600} height={24} rx={12} fill="#D4CAFF" opacity={0.7} />
              <rect x={140} y={-52} width={26} height={104} rx={10} fill="#8E7EE0" />
            </g>
          ) : null}
        </g>
        {/* roller cover with paint */}
        <rect x={-30} y={-80} width={60} height={160} rx={24} fill={paint} />
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-28} y={-78 + (((i * 20 + turn) % 160) + 160) % 160} width={56} height={5} rx={2} fill={shade(paint, 0.25)} opacity={0.5} />)}
        <rect x={-30} y={-80} width={18} height={160} rx={9} fill="#FFFFFF" opacity={0.22} />
        <rect x={-34} y={-90} width={68} height={12} rx={6} fill="#6A707A" />
      </g>
    </g>
  );
};

/** the needle-thin EUV pen, lying along +x from (x, y) (the tip is at x + len). */
export const NeedlePen: React.FC<{ x: number; y: number; len?: number; rot?: number; glow?: number; lift?: number }> = ({ x, y, len = 640, rot = 0, glow = 0, lift = 0 }) => (
  <g>
    <g transform={`translate(${x + 14 + lift * 40} ${y + 20 + lift * 50}) rotate(${rot})`} opacity={0.3 / (1 + lift)}>
      <rect x={0} y={-12} width={len * 0.86} height={24} rx={12} fill="#000000" style={{ filter: `blur(${6 + lift * 10}px)` }} />
    </g>
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <defs>
        <linearGradient id="np-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5A5466" />
          <stop offset="0.35" stopColor="#E8E4F4" />
          <stop offset="0.6" stopColor="#8A8498" />
          <stop offset="1" stopColor="#2A2634" />
        </linearGradient>
      </defs>
      <rect x={0} y={-15} width={len * 0.62} height={30} rx={14} fill="#1C1824" />
      <rect x={len * 0.08} y={-15} width={len * 0.06} height={30} fill={EUV} opacity={0.9} />
      <rect x={len * 0.62} y={-11} width={len * 0.2} height={22} fill="url(#np-body)" />
      <path d={`M ${len * 0.82} -11 L ${len * 0.97} -2 L ${len * 0.97} 2 L ${len * 0.82} 11 Z`} fill="url(#np-body)" />
      <rect x={len * 0.97} y={-1.2} width={len * 0.03} height={2.4} fill="#F0ECFF" />
      {glow > 0 ? (
        <g>
          <circle cx={len} cy={0} r={60 * glow} fill={EUV} opacity={0.35} style={{ filter: "blur(16px)" }} />
          <circle cx={len} cy={0} r={14 * glow} fill="#FFFFFF" opacity={0.95} />
          <circle cx={len} cy={0} r={26 * glow} fill={EUV} opacity={0.55} style={{ filter: "blur(4px)" }} />
        </g>
      ) : null}
    </g>
  </g>
);

/** slim black instrument case with velvet lining; open = 0..1 (the lid swings up and away) */
export const PenCase: React.FC<{ x: number; y: number; w: number; h: number; open: number }> = ({ x, y, w, h, open }) => (
  <g>
    <rect x={x + 16} y={y + 24} width={w} height={h} rx={22} fill="#000000" opacity={0.35} style={{ filter: "blur(12px)" }} />
    <rect x={x} y={y} width={w} height={h} rx={22} fill="#15111C" />
    <rect x={x + 18} y={y + 16} width={w - 36} height={h - 32} rx={14} fill="#3A1A5A" />
    <rect x={x + 18} y={y + 16} width={w - 36} height={(h - 32) / 2} rx={14} fill="#4A2470" opacity={0.6} />
    <rect x={x + 60} y={y + h / 2 - 22} width={w - 120} height={44} rx={22} fill="#24103A" />
    {/* lid: hinged on the top edge, folds up (foreshortens) */}
    {open < 0.98 ? (
      <g>
        <rect x={x} y={y - (h * open) * 0.9} width={w} height={h * (1 - open) + 2} rx={22} fill="#1E1926" />
        <rect x={x + 6} y={y - (h * open) * 0.9 + 6} width={w - 12} height={Math.max(0, h * (1 - open) - 12)} rx={18} fill="none" stroke="#3A3446" strokeWidth={3} />
        <rect x={x + w / 2 - 40} y={y - (h * open) * 0.9 + (h * (1 - open)) - 20} width={80} height={12} rx={4} fill="#B8A878" opacity={1 - open} />
      </g>
    ) : null}
    {open > 0.02 ? <rect x={x} y={y - h * 0.9 * open - 10} width={w} height={16 + 30 * open} rx={10} fill="#2A2434" opacity={Math.min(1, open * 3)} /> : null}
  </g>
);

// ─── side view of the print shop (S11) ─────────────────────────────────────────
export const SHOP = { deskY: 860, sheet: { fl: { x: 880, y: 905 }, fr: { x: 1300, y: 905 }, nl: { x: 830, y: 1062 }, nr: { x: 1360, y: 1062 } } };

/** sheet-local (u, v ∈ 0..1) → screen, bilinear on the sheet's four corners */
export const sheetPt = (u: number, v: number): Pt => {
  const { fl, fr, nl, nr } = SHOP.sheet;
  const top = { x: fl.x + (fr.x - fl.x) * u, y: fl.y + (fr.y - fl.y) * u };
  const bot = { x: nl.x + (nr.x - nl.x) * u, y: nl.y + (nr.y - nl.y) * u };
  return { x: top.x + (bot.x - top.x) * v, y: top.y + (bot.y - top.y) * v };
};
export const quad = (u0: number, v0: number, u1: number, v1: number) => {
  const a = sheetPt(u0, v0), b = sheetPt(u1, v0), c = sheetPt(u1, v1), d = sheetPt(u0, v1);
  return `M ${a.x} ${a.y} L ${b.x} ${b.y} L ${c.x} ${c.y} L ${d.x} ${d.y} Z`;
};

export const ShopWall: React.FC<{ t: number; clock: number; ticks: number[] }> = ({ t, clock, ticks }) => (
  <svg width={1920} height={1080} style={SVG}>
    <defs>
      <linearGradient id="sw-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2A140C" />
        <stop offset="0.6" stopColor="#5A2E18" />
        <stop offset="1" stopColor="#6A3A1E" />
      </linearGradient>
      <radialGradient id="sw-pool" cx="0.5" cy="0.15" r="0.75">
        <stop offset="0" stopColor={LAMP_AMBER} stopOpacity={0.5} />
        <stop offset="1" stopColor={LAMP_AMBER} stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect x={-600} y={-400} width={3120} height={1700} fill="url(#sw-wall)" />
    {/* wainscot */}
    <rect x={-600} y={660} width={3120} height={300} fill="#3A1E10" />
    <rect x={-600} y={656} width={3120} height={10} fill="#8A5A30" />
    {Array.from({ length: 30 }, (_, i) => <rect key={i} x={-600 + i * 110} y={670} width={4} height={290} fill="#22100A" opacity={0.6} />)}
    {/* shelves of rubber stamps (left) and paper stacks (right) */}
    {[0, 1, 2].map((r) => (
      <g key={r}>
        <rect x={-200} y={180 + r * 150} width={560} height={16} fill="#8A5A30" />
        <rect x={-200} y={196 + r * 150} width={560} height={8} fill="#22100A" opacity={0.6} />
        {Array.from({ length: 9 }, (_, k) => {
          const x = -170 + k * 60, hh = rand(`st${r}${k}`, 40, 64);
          return (
            <g key={k}>
              <rect x={x} y={180 + r * 150 - 22} width={44} height={22} rx={3} fill={["#B8302A", "#2A4A8A", "#3A6A3A", "#C89A30"][(k + r) % 4]} opacity={0.85} />
              <rect x={x + 14} y={180 + r * 150 - 22 - hh} width={16} height={hh} fill="#C8A070" />
              <circle cx={x + 22} cy={180 + r * 150 - 26 - hh} r={14} fill="#A87848" />
            </g>
          );
        })}
      </g>
    ))}
    {[0, 1].map((r) => (
      <g key={r}>
        <rect x={1460} y={420 + r * 160} width={620} height={16} fill="#8A5A30" />
        {Array.from({ length: 6 }, (_, k) => <rect key={k} x={1480 + k * 96} y={420 + r * 160 - rand(`ps${r}${k}`, 40, 110)} width={80} height={rand(`ps${r}${k}`, 40, 110)} fill={k % 2 ? "#E8DCC0" : "#D8C8A0"} />)}
      </g>
    ))}
    {/* wall clock */}
    <WallClock x={1640} y={200} r={92} t={clock} ticks={ticks} />
    {/* pendant lamp */}
    <line x1={960} y1={-60} x2={960} y2={60} stroke="#1A0A04" strokeWidth={6} />
    <path d="M 860 140 L 900 60 L 1020 60 L 1060 140 Z" fill="#2A3A2A" />
    <ellipse cx={960} cy={140} rx={100} ry={16} fill="#FFE8B0" />
    <ellipse cx={960} cy={140} rx={60} ry={10} fill="#FFFFFF" opacity={0.9 + 0.1 * Math.sin(t * 0.3)} />
    <rect x={-600} y={-400} width={3120} height={1700} fill="url(#sw-pool)" />
  </svg>
);

export const WallClock: React.FC<{ x: number; y: number; r: number; t: number; ticks?: number[] }> = ({ x, y, r, t }) => {
  const minA = t * 360, hrA = (t / 12) * 360 + 300;
  const hand = (a: number, len: number, w: number, c: string) => {
    const rad = ((a - 90) * Math.PI) / 180;
    return <line x1={x} y1={y} x2={x + Math.cos(rad) * len} y2={y + Math.sin(rad) * len} stroke={c} strokeWidth={w} strokeLinecap="round" />;
  };
  return (
    <g>
      <circle cx={x + 8} cy={y + 12} r={r + 10} fill="#000000" opacity={0.35} />
      <circle cx={x} cy={y} r={r + 10} fill="#8A5A30" />
      <circle cx={x} cy={y} r={r} fill="#F4ECD8" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <line key={i} x1={x + Math.cos(a) * r * 0.82} y1={y + Math.sin(a) * r * 0.82} x2={x + Math.cos(a) * r * 0.94} y2={y + Math.sin(a) * r * 0.94} stroke="#2A1A10" strokeWidth={i % 3 ? 3 : 6} />;
      })}
      {hand(hrA, r * 0.5, 8, "#2A1A10")}
      {hand(minA, r * 0.78, 5, "#2A1A10")}
      <circle cx={x} cy={y} r={7} fill="#B8302A" />
    </g>
  );
};

/** job ticket pinned to the wall: "LAYER 07" and four pass boxes that tick */
export const JobTicket: React.FC<{ x: number; y: number; passes: number[]; err: number }> = ({ x, y, passes, err }) => (
  <g transform={`translate(${x} ${y}) rotate(-4)`}>
    <rect x={8} y={12} width={300} height={250} fill="#000000" opacity={0.35} />
    <rect x={0} y={0} width={300} height={250} fill="#F4E8C8" />
    <rect x={0} y={0} width={300} height={56} fill="#C8382A" />
    <text x={150} y={40} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={32} fill="#FFF4E0" letterSpacing={2}>LAYER 07</text>
    <text x={150} y={96} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill="#5A3A20">one layer · passes</text>
    {[0, 1, 2, 3].map((k) => {
      const bx = 22 + k * 68, p = passes[k] ?? 0;
      return (
        <g key={k}>
          <rect x={bx} y={120} width={56} height={56} rx={8} fill="#FFFDF4" stroke="#5A3A20" strokeWidth={4} />
          <text x={bx + 28} y={206} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill="#5A3A20">{k + 1}</text>
          {p > 0 ? <path d={`M ${bx + 10} ${148} L ${bx + 24} ${164} L ${bx + 48} ${128}`} fill="none" stroke={k === 3 && err > 0 ? "#D8303A" : "#2A6A3A"} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={60} strokeDashoffset={60 * (1 - Math.min(1, p))} /> : null}
        </g>
      );
    })}
    <circle cx={150} cy={-4} r={10} fill="#D8303A" />
  </g>
);

/** brass cost meter on the desk: digit window with rolling numbers */
export const CostMeter: React.FC<{ x: number; y: number; value: number; flag: number }> = ({ x, y, value, flag }) => {
  const digits = String(Math.floor(value)).padStart(6, "0").split("");
  const frac = value - Math.floor(value);
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-150} y={-40} width={310} height={190} rx={18} fill="#000000" opacity={0.35} style={{ filter: "blur(10px)" }} />
      <path d="M -150 140 L -130 -10 L 130 -10 L 150 140 Z" fill="#8A6A2A" />
      <path d="M -130 -10 L 130 -10 L 122 20 L -122 20 Z" fill="#C8A048" />
      <rect x={-120} y={30} width={240} height={70} rx={8} fill="#1A1410" />
      <text x={-108} y={80} fontFamily={FONT} fontWeight={900} fontSize={40} fill="#7AE07A">$</text>
      {digits.map((dg, i) => {
        const roll = i === digits.length - 1 ? frac : 0;
        return (
          <g key={i}>
            <rect x={-80 + i * 32} y={38} width={28} height={54} rx={4} fill="#2A2420" />
            <text x={-66 + i * 32} y={80} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={38} fill="#F4ECD8" opacity={1 - roll * 0.5}>{dg}</text>
          </g>
        );
      })}
      {[0, 1, 2].map((k) => <rect key={k} x={-110 + k * 80} y={110} width={60} height={20} rx={6} fill="#5A4420" />)}
      {/* pop-up flag on "expensive" */}
      {flag > 0.01 ? (
        <g transform={`translate(0 ${-10 - 70 * Math.min(1.1, flag)})`}>
          <rect x={-4} y={0} width={8} height={70} fill="#5A4420" />
          <rect x={-70} y={-48} width={140} height={52} rx={8} fill="#D8303A" />
          <text x={0} y={-12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#FFFFFF">$$$</text>
        </g>
      ) : null}
    </g>
  );
};

/** rubber stamp (side view): knob, stem, wooden block, red rubber. (x, y) = knob centre. */
export const RubberStamp: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-12} y={10} width={24} height={60} fill="#A87848" />
    <rect x={-12} y={10} width={8} height={60} fill="#C8A070" />
    <circle cx={0} cy={0} r={30} fill="#8A5A30" />
    <circle cx={-9} cy={-10} r={11} fill="#C89A60" opacity={0.8} />
    <rect x={-100} y={66} width={200} height={50} rx={6} fill="#C8A070" />
    <rect x={-100} y={66} width={200} height={12} rx={6} fill="#E0C090" />
    <rect x={-96} y={114} width={192} height={14} rx={3} fill="#8A1E1E" />
  </g>
);
export const STAMP_FACE_DY = 128; // knob centre → rubber face

/** forearm + hand drawn over the desk (the desk top hides her lower body) */
export function armPts(pose: PoseParams, x: number, y: number, h: number) {
  const d = BODY.female;
  const sk = skeleton(pose, d);
  const s = h / FIGURE_HEIGHT;
  const rot = (p: Pt, c: Pt, deg: number): Pt => {
    const a = (deg * Math.PI) / 180, dx = p.x - c.x, dy = p.y - c.y;
    return { x: c.x + dx * Math.cos(a) - dy * Math.sin(a), y: c.y + dx * Math.sin(a) + dy * Math.cos(a) };
  };
  const toS = (p: Pt): Pt => {
    const q = rot(p, sk.hip, sk.lean);
    return { x: x + q.x * s, y: y + q.y * s };
  };
  return { elbowL: toS(sk.elbowL), handL: toS(sk.handL), elbowR: toS(sk.elbowR), handR: toS(sk.handR), shoulderL: toS(sk.shoulderL), shoulderR: toS(sk.shoulderR), armW: d.armW * s, handRad: d.handR * s };
}

export const Forearm: React.FC<{ a: Pt; b: Pt; w: number; handR: number; sleeve?: string }> = ({ a, b, w, handR, sleeve = "#B3A4F5" }) => {
  const sk = skin("peach");
  return (
    <g>
      <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={sleeve} strokeWidth={w} strokeLinecap="round" />
      <line x1={a.x - w * 0.2} y1={a.y - w * 0.12} x2={b.x - w * 0.2} y2={b.y - w * 0.12} stroke={light(sleeve, 0.1)} strokeOpacity={0.45} strokeWidth={w * 0.32} strokeLinecap="round" />
      <circle cx={b.x} cy={b.y} r={handR} fill={sk.base} />
      <circle cx={b.x - handR * 0.3} cy={b.y - handR * 0.3} r={handR * 0.4} fill={sk.light} opacity={0.5} />
    </g>
  );
};

export const SweatDrop: React.FC<{ x: number; y: number; s: number; o?: number }> = ({ x, y, s, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M 0 -18 C 8 -6, 12 2, 12 8 C 12 15, 6 20, 0 20 C -6 20, -12 15, -12 8 C -12 2, -8 -6, 0 -18 Z" fill="#8AD8FF" />
    <ellipse cx={-4} cy={6} rx={3} ry={5} fill="#FFFFFF" opacity={0.8} />
  </g>
);

export { mix, shade };
