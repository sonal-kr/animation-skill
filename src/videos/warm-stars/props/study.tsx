/**
 * Part 4 · S10 — a physicist's study, 1960, at night (front view across the desk).
 * Back wall (striped wallpaper, chalkboard, tear-off calendar, sash window), desk with a vintage
 * globe (same continents as Part 3's Earth, so the infrared Earth can morph into it), a portable
 * typewriter, banker's lamp, slide rule, tea cup; tweed-cuffed hands (no face: a real person).
 * Plus the PAGE: one typed sheet drawn in close-up coordinates (1920×1080 frame) that is shown
 * small inside the typewriter and later flies up to fill the frame, and its pencil sketch.
 */
import React from "react";
import { getLength, getPointAtLength } from "@remotion/paths";
import { loadFont } from "@remotion/google-fonts/CourierPrime";
import { rand } from "../../../components/hybrid-kit";
import { EARTH, LAND } from "./thermal";
import { FONT } from "./space";

const { fontFamily: TYPE } = loadFont("normal", { weights: ["400", "700"], subsets: ["latin"] });
export const TYPE_FONT = `${TYPE}, "Courier New", monospace`;

// ─── layout (subject-layer coords at push 0) ──────────────────────────────────
export const DESK4_Y = 790;
export const GLOBE = { x: 430, y: 600, r: 120 };
export const TW = { x: 1040, platenY: 612 }; // typewriter centre + platen line
/** the page inside the typewriter: page (close-up coords) → front view */
export const PAGE_IN_TW = { x: TW.x - 130, y: 318, k: 260 / 1720 };
const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

// ─── back wall ────────────────────────────────────────────────────────────────
export const StudyWall: React.FC<{ frame: number; calFlip: number }> = ({ frame, calFlip }) => {
  const win = { x: 1290, y: 96, w: 400, h: 420 };
  return (
    <svg width={2400} height={1400} style={{ ...SVG, left: -240, top: -160 }}>
      <defs>
        <linearGradient id="st-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#24101F" />
          <stop offset="0.6" stopColor="#3C1A2C" />
          <stop offset="1" stopColor="#4E2236" />
        </linearGradient>
        <radialGradient id="st-lampwash" cx="0.68" cy="0.66" r="0.45">
          <stop offset="0" stopColor="#FFB04A" stopOpacity="0.3" />
          <stop offset="1" stopColor="#FFB04A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="st-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0B0826" />
          <stop offset="1" stopColor="#2B1C5C" />
        </linearGradient>
        <clipPath id="st-win">
          <rect x={win.x + 240} y={win.y + 160} width={win.w} height={win.h} rx={10} />
        </clipPath>
      </defs>
      <rect width={2400} height={1400} fill="url(#st-wall)" />
      <g transform="translate(240 160)">
        {/* wallpaper stripes */}
        {Array.from({ length: 44 }, (_, i) => (
          <rect key={i} x={-240 + i * 56} y={-160} width={14} height={720} fill="#FFE3C4" opacity={0.035} />
        ))}
        {/* picture rail + wainscot */}
        <rect x={-240} y={40} width={2400} height={12} rx={6} fill="#6A3446" opacity={0.7} />
        <rect x={-240} y={560} width={2400} height={700} fill="#3A1626" />
        <rect x={-240} y={560} width={2400} height={14} rx={7} fill="#7A3E50" />
        {Array.from({ length: 14 }, (_, i) => (
          <rect key={i} x={-200 + i * 180} y={600} width={150} height={160} rx={14} fill="#43192C" stroke="#552238" strokeWidth={6} />
        ))}
      </g>
      <rect width={2400} height={1400} fill="url(#st-lampwash)" />
      <g transform="translate(240 160)">
        {/* chalkboard with a physicist's scribbles */}
        <rect x={76} y={106} width={498} height={338} rx={18} fill="#7A4A2E" />
        <rect x={76} y={106} width={498} height={12} rx={6} fill="#A8704A" />
        <rect x={92} y={122} width={466} height={306} rx={10} fill="#1E3A34" />
        <rect x={92} y={122} width={466} height={40} rx={10} fill="#2A4A42" opacity={0.6} />
        <g stroke="#E8EFE6" strokeWidth={5} strokeLinecap="round" fill="none" opacity={0.55}>
          <path d="M 130 190 q 30 -26 60 0 t 60 0" />
          <path d="M 270 190 h 36 M 288 172 v 36" />
          <path d="M 330 196 q 16 -30 32 0 q 16 30 32 0" />
          <path d="M 130 262 h 150" />
          <path d="M 150 300 q 40 -40 80 0 M 250 300 l 30 -40 l 30 40" />
          <path d="M 360 270 c 30 -10 70 -10 100 10 c 20 16 0 40 -40 40" />
          <path d="M 140 372 h 60 M 220 372 q 20 -20 40 0 t 40 0 M 330 372 h 120" />
          <circle cx={480} cy={200} r={30} />
          <circle cx={480} cy={200} r={6} fill="#E8EFE6" />
        </g>
        <rect x={110} y={430} width={120} height={10} rx={5} fill="#F2E4C4" opacity={0.8} />
        <rect x={300} y={434} width={50} height={12} rx={6} fill="#F2E4C4" />
        {/* tear-off calendar */}
        <g transform="translate(700 136)">
          <rect x={4} y={10} width={176} height={226} rx={14} fill="#1A0812" opacity={0.35} />
          <rect x={0} y={0} width={176} height={226} rx={14} fill="#F2E4C4" />
          <rect x={0} y={0} width={176} height={58} rx={14} fill="#D9443A" />
          <rect x={0} y={44} width={176} height={14} fill="#D9443A" />
          <rect x={0} y={0} width={176} height={14} rx={7} fill="#FF7A5A" opacity={0.6} />
          {[40, 88, 136].map((cx) => (
            <circle key={cx} cx={cx} cy={14} r={7} fill="#5A1A22" />
          ))}
          <text x={88} y={46} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} letterSpacing="0.14em" fill="#FFE9D6">
            YEAR
          </text>
          <text x={88} y={156} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={58} fill="#3A1626">
            1960
          </text>
          {[176, 194, 212].map((y) => (
            <rect key={y} x={30} y={y} width={116} height={7} rx={3.5} fill="#C9B48E" />
          ))}
          {/* the 1959 page tearing off and flying away */}
          {calFlip < 1 ? (
            <g transform={`translate(${calFlip * 260} ${58 - calFlip * 120}) rotate(${calFlip * 70} 0 0)`} opacity={1 - Math.max(0, calFlip - 0.6) / 0.4}>
              <rect x={0} y={0} width={176} height={168} rx={10} fill="#FFF6E2" />
              <rect x={0} y={0} width={176} height={10} fill="#E9D8B0" />
              <text x={88} y={98} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={58} fill="#8A6A5A">
                1959
              </text>
            </g>
          ) : null}
        </g>
        {/* sash window, night sky 1960 */}
        <rect x={win.x - 20} y={win.y - 20} width={win.w + 40} height={win.h + 40} rx={16} fill="#C9AE84" />
        <rect x={win.x - 20} y={win.y - 20} width={win.w + 40} height={10} rx={5} fill="#F2DDB4" />
      </g>
      <g clipPath="url(#st-win)">
        <g transform="translate(240 160)">
          <rect x={win.x} y={win.y} width={win.w} height={win.h} fill="url(#st-sky)" />
          {Array.from({ length: 30 }, (_, i) => (
            <circle key={i} cx={win.x + rand(`sw-x${i}`, 8, win.w - 8)} cy={win.y + rand(`sw-y${i}`, 8, win.h * 0.7)} r={rand(`sw-r${i}`, 1, 2.8)} fill="#FFF6E2" opacity={0.35 + 0.5 * Math.abs(Math.sin(frame / 37 + i * 1.3))} />
          ))}
          <path d={`M ${win.x} ${win.y + win.h} L ${win.x} ${win.y + 340} Q ${win.x + 120} ${win.y + 300} ${win.x + 220} ${win.y + 336} Q ${win.x + 320} ${win.y + 370} ${win.x + win.w} ${win.y + 320} L ${win.x + win.w} ${win.y + win.h} Z`} fill="#140C2E" />
          {[0, 1, 2, 3, 4].map((k) => (
            <path key={k} d={`M ${win.x + 40 + k * 80} ${win.y + 352 + (k % 2) * 12} l -16 46 h 32 Z`} fill="#0E0822" />
          ))}
        </g>
      </g>
      <g transform="translate(240 160)">
        <rect x={win.x + win.w / 2 - 8} y={win.y} width={16} height={win.h} rx={6} fill="#C9AE84" />
        <rect x={win.x} y={win.y + win.h * 0.5 - 10} width={win.w} height={20} rx={6} fill="#C9AE84" />
        <rect x={win.x - 40} y={win.y + win.h + 16} width={win.w + 80} height={22} rx={10} fill="#A8885E" />
        {/* framed diploma-ish print on the far right */}
        <rect x={1790} y={150} width={150} height={190} rx={10} fill="#7A4A2E" />
        <rect x={1804} y={164} width={122} height={162} rx={6} fill="#E9D8B0" />
        <circle cx={1865} cy={230} r={34} fill="none" stroke="#B07A4A" strokeWidth={5} />
        <ellipse cx={1865} cy={230} rx={52} ry={16} fill="none" stroke="#B07A4A" strokeWidth={4} transform="rotate(-20 1865 230)" />
      </g>
    </svg>
  );
};

// ─── desk + props ─────────────────────────────────────────────────────────────
export const StudyDesk: React.FC = () => (
  <svg width={1920} height={1080} style={SVG}>
    <rect x={-120} y={DESK4_Y} width={2160} height={34} rx={10} fill="#A8603A" />
    <rect x={-120} y={DESK4_Y} width={2160} height={8} rx={4} fill="#D08A5A" />
    <rect x={-120} y={DESK4_Y + 30} width={2160} height={320} fill="#5A2A1C" />
    <rect x={-120} y={DESK4_Y + 30} width={2160} height={22} fill="#3A160E" opacity={0.6} />
    {[0, 1, 2].map((k) => (
      <g key={k}>
        <rect x={140 + k * 600} y={DESK4_Y + 90} width={480} height={150} rx={16} fill="#6A3422" />
        <rect x={140 + k * 600} y={DESK4_Y + 90} width={480} height={10} rx={5} fill="#8A4A30" />
        <rect x={330 + k * 600} y={DESK4_Y + 150} width={100} height={16} rx={8} fill="#D9A441" />
      </g>
    ))}
  </svg>
);

/** Vintage globe on a brass stand. Its continents are Part 3's Earth, so the IR Earth can become it. */
export const Globe: React.FC<{ spin: number; x?: number; y?: number; r?: number }> = ({ spin, x = GLOBE.x, y = GLOBE.y, r = GLOBE.r }) => {
  const k = r / EARTH.r;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <radialGradient id="gl-sea" cx="0.32" cy="0.3" r="0.85">
          <stop offset="0" stopColor="#8CC4C8" />
          <stop offset="0.45" stopColor="#3F7FA0" />
          <stop offset="1" stopColor="#1E4466" />
        </radialGradient>
        <clipPath id="gl-clip">
          <circle cx={x} cy={y} r={r} />
        </clipPath>
      </defs>
      {/* stand */}
      <ellipse cx={x} cy={DESK4_Y + 2} rx={r * 0.62} ry={r * 0.12} fill="#2A1008" opacity={0.45} />
      <path d={`M ${x - r * 0.5} ${DESK4_Y} Q ${x} ${DESK4_Y - r * 0.2} ${x + r * 0.5} ${DESK4_Y} Z`} fill="#7A3F24" />
      <rect x={x - r * 0.06} y={y + r * 0.9} width={r * 0.12} height={DESK4_Y - y - r * 0.9} rx={r * 0.05} fill="#B8862E" />
      <circle cx={x} cy={y} r={r} fill="url(#gl-sea)" />
      <g clipPath="url(#gl-clip)">
        <g transform={`translate(${x + spin * r * 0.4} ${y}) scale(${k}) translate(${-EARTH.x} ${-EARTH.y})`}>
          {LAND.map((d, i) => (
            <path key={i} d={d} fill="#EAD9A4" />
          ))}
          {LAND.map((d, i) => (
            <path key={`s${i}`} d={d} fill="none" stroke="#C9A86A" strokeWidth={10} opacity={0.7} />
          ))}
        </g>
        {/* graticule */}
        {[-0.5, 0, 0.5].map((t) => (
          <ellipse key={t} cx={x} cy={y + t * r} rx={r * Math.sqrt(1 - t * t)} ry={r * 0.12} fill="none" stroke="#FFFFFF" strokeWidth={2} opacity={0.15} />
        ))}
        <circle cx={x + r * 0.55} cy={y + r * 0.5} r={r * 0.9} fill="#0E2238" opacity={0.28} />
      </g>
      <path d={`M ${x - r * 0.62} ${y - r * 0.58} A ${r} ${r} 0 0 1 ${x + r * 0.1} ${y - r * 0.96}`} stroke="#FFFFFF" strokeWidth={r * 0.06} strokeLinecap="round" fill="none" opacity={0.45} />
      {/* brass meridian */}
      <path d={`M ${x - r * 0.2} ${y + r * 1.1} A ${r * 1.12} ${r * 1.12} 0 1 1 ${x + r * 0.6} ${y + r * 0.95}`} stroke="#D9A441" strokeWidth={r * 0.07} fill="none" strokeLinecap="round" transform={`rotate(-18 ${x} ${y})`} />
      <circle cx={x} cy={y - r * 1.1} r={r * 0.05} fill="#F2CC6A" transform={`rotate(-18 ${x} ${y})`} />
    </svg>
  );
};

/** Portable typewriter (front). `shift` = carriage travel (px, left), `strike` 0..1 typebar flick. */
export const Typewriter: React.FC<{ shift: number; strike: number; bell: number }> = ({ shift, strike, bell }) => {
  const x = TW.x;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <ellipse cx={x} cy={DESK4_Y + 4} rx={270} ry={20} fill="#2A1008" opacity={0.5} />
      {/* carriage + platen */}
      <g transform={`translate(${-shift} 0)`}>
        <rect x={x - 250} y={TW.platenY - 22} width={500} height={44} rx={22} fill="#2E3A36" />
        <rect x={x - 250} y={TW.platenY - 22} width={500} height={12} rx={6} fill="#56665F" />
        <circle cx={x - 262} cy={TW.platenY} r={24} fill="#D9D2C0" />
        <circle cx={x + 262} cy={TW.platenY} r={24} fill="#D9D2C0" />
        <rect x={x - 300} y={TW.platenY - 8} width={46} height={14} rx={7} fill="#C9C0AA" transform={`rotate(${-12 - bell * 20} ${x - 262} ${TW.platenY})`} />
        <rect x={x - 150} y={TW.platenY + 8} width={300} height={10} rx={5} fill="#BFB6A0" />
      </g>
      {/* body */}
      <path d={`M ${x - 240} ${DESK4_Y} L ${x - 214} ${TW.platenY + 26} Q ${x - 210} ${TW.platenY + 18} ${x - 196} ${TW.platenY + 18} L ${x + 196} ${TW.platenY + 18} Q ${x + 210} ${TW.platenY + 18} ${x + 214} ${TW.platenY + 26} L ${x + 240} ${DESK4_Y} Z`} fill="#5FA08C" />
      <path d={`M ${x - 214} ${TW.platenY + 26} Q ${x - 210} ${TW.platenY + 18} ${x - 196} ${TW.platenY + 18} L ${x + 196} ${TW.platenY + 18} Q ${x + 210} ${TW.platenY + 18} ${x + 214} ${TW.platenY + 26} L ${x + 216} ${TW.platenY + 36} L ${x - 216} ${TW.platenY + 36} Z`} fill="#9AD6C0" />
      <path d={`M ${x + 200} ${TW.platenY + 40} L ${x + 240} ${DESK4_Y} L ${x + 180} ${DESK4_Y} Z`} fill="#3E7464" opacity={0.7} />
      {/* typebar basket + the flicking bar */}
      <path d={`M ${x - 70} ${TW.platenY + 34} Q ${x} ${TW.platenY + 70} ${x + 70} ${TW.platenY + 34} Z`} fill="#2E4A42" />
      <rect x={x - 3} y={TW.platenY + 6 + 40 * (1 - strike)} width={6} height={30 * strike + 8} rx={3} fill="#C9C0AA" opacity={strike > 0.05 ? 1 : 0} />
      {/* brand-free badge */}
      <rect x={x - 46} y={TW.platenY + 74} width={92} height={18} rx={9} fill="#3E7464" />
      {/* keys: three rows */}
      {[0, 1, 2].map((row) =>
        Array.from({ length: 11 - row }, (_, i) => {
          const kx = x - 180 + row * 16 + i * 36;
          const ky = TW.platenY + 110 + row * 34;
          return (
            <g key={`${row}-${i}`}>
              <circle cx={kx} cy={ky + 4} r={13} fill="#2A403A" />
              <circle cx={kx} cy={ky} r={13} fill="#F2E8D2" />
              <circle cx={kx - 3} cy={ky - 4} r={5} fill="#FFFFFF" opacity={0.6} />
            </g>
          );
        }),
      )}
      <rect x={x - 110} y={TW.platenY + 214} width={220} height={16} rx={8} fill="#F2E8D2" />
    </svg>
  );
};

/** Banker's lamp + tea cup + slide rule. */
export const StudyProps: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width={1920} height={1080} style={SVG}>
    {/* slide rule */}
    <g transform={`rotate(-4 700 ${DESK4_Y + 8})`}>
      <rect x={560} y={DESK4_Y - 14} width={300} height={22} rx={6} fill="#F2E4C4" />
      <rect x={600} y={DESK4_Y - 8} width={200} height={10} rx={3} fill="#E0CCA0" />
      {Array.from({ length: 22 }, (_, i) => (
        <rect key={i} x={566 + i * 13} y={DESK4_Y - 14} width={2} height={i % 5 === 0 ? 10 : 6} fill="#7A5A3A" />
      ))}
      <rect x={690} y={DESK4_Y - 18} width={26} height={30} rx={4} fill="#FFFFFF" opacity={0.45} />
    </g>
    {/* tea cup + saucer + steam */}
    <ellipse cx={1350} cy={DESK4_Y - 2} rx={66} ry={12} fill="#E9D8B0" />
    <path d={`M 1304 ${DESK4_Y - 70} L 1396 ${DESK4_Y - 70} Q 1392 ${DESK4_Y - 8} 1350 ${DESK4_Y - 8} Q 1308 ${DESK4_Y - 8} 1304 ${DESK4_Y - 70} Z`} fill="#F2E4C4" />
    <path d={`M 1304 ${DESK4_Y - 70} L 1396 ${DESK4_Y - 70} L 1394 ${DESK4_Y - 58} L 1306 ${DESK4_Y - 58} Z`} fill="#C9603A" />
    <path d={`M 1394 ${DESK4_Y - 56} q 30 6 22 30 q -6 14 -26 10`} stroke="#F2E4C4" strokeWidth={9} fill="none" strokeLinecap="round" />
    {[0, 1].map((k) => {
      const t = (frame / 100 + k * 0.5) % 1;
      return <path key={k} d={`M ${1334 + k * 26} ${DESK4_Y - 80 - t * 60} q 10 -14 0 -28 q -10 -14 0 -28`} stroke="#FFF6E2" strokeWidth={5} fill="none" strokeLinecap="round" opacity={Math.sin(t * Math.PI) * 0.35} />;
    })}
    {/* banker's lamp */}
    <ellipse cx={1640} cy={DESK4_Y - 2} rx={84} ry={16} fill="#B8862E" />
    <rect x={1632} y={DESK4_Y - 170} width={16} height={170} rx={8} fill="#D9A441" />
    <path d={`M 1500 ${DESK4_Y - 200} Q 1640 ${DESK4_Y - 270} 1780 ${DESK4_Y - 200} L 1770 ${DESK4_Y - 170} L 1510 ${DESK4_Y - 170} Z`} fill="#2F8A5A" />
    <path d={`M 1500 ${DESK4_Y - 200} Q 1640 ${DESK4_Y - 270} 1780 ${DESK4_Y - 200} L 1776 ${DESK4_Y - 192} Q 1640 ${DESK4_Y - 256} 1504 ${DESK4_Y - 192} Z`} fill="#6ACB8E" />
    <rect x={1512} y={DESK4_Y - 174} width={256} height={10} rx={5} fill="#FFE9A6" />
    {/* stack of journals */}
    {[0, 1, 2].map((k) => (
      <rect key={k} x={1790 + k * 4} y={DESK4_Y - 26 - k * 24} width={150 - k * 8} height={22} rx={5} fill={["#7A3E50", "#C9A86A", "#3E7464"][k]} />
    ))}
  </svg>
);

/** Two tweed-cuffed hands at the keys (screen coords given by the scene). `tap` per hand 0..1. */
export const TypingHands: React.FC<{ y: number; tapL: number; tapR: number; out: number }> = ({ y, tapL, tapR, out }) => {
  const hand = (cx: number, tap: number, flip: 1 | -1) => {
    const hy = y + tap * 10 + out * 420;
    return (
      <g>
        <path d={`M ${cx + flip * 60} 1120 L ${cx + flip * 10} ${hy + 30}`} stroke="#6B4A3A" strokeWidth={96} strokeLinecap="round" />
        <path d={`M ${cx + flip * 60} 1120 L ${cx + flip * 10} ${hy + 30}`} stroke="#8A6650" strokeWidth={30} strokeLinecap="round" opacity={0.6} transform={`translate(${-flip * 24} 0)`} />
        <ellipse cx={cx + flip * 4} cy={hy + 34} rx={52} ry={22} fill="#F2E8D2" />
        <ellipse cx={cx} cy={hy} rx={46} ry={36} fill="#E4A98A" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={cx - 40 + i * 21} y={hy - 18 + (i === (flip > 0 ? 1 : 2) ? tap * 8 : 0)} width={17} height={44} rx={8.5} fill="#E4A98A" />
        ))}
        <ellipse cx={cx - 10} cy={hy - 12} rx={24} ry={10} fill="#F6C8AE" opacity={0.7} />
      </g>
    );
  };
  return (
    <svg width={1920} height={1080} style={SVG}>
      {hand(TW.x - 110, tapL, -1)}
      {hand(TW.x + 110, tapR, 1)}
    </svg>
  );
};

// ─── THE PAGE (close-up coordinates: the frame itself) ────────────────────────
export const PAGE = { x: 110, y: 50, w: 1720, h: 2240 };
export const SK = { star: { x: 1200, y: 560, r: 48 }, planet: { x: 1580, y: 800, r: 40 }, ring: 162 };
const PENCIL = "#4A4458";
const BYLINE = "Freeman J. Dyson";

const ray = (i: number) => {
  const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
  const r0 = SK.star.r + 16;
  const r1 = SK.star.r + 58 + (i % 2) * 18;
  return { d: `M ${SK.star.x + Math.cos(a) * r0} ${SK.star.y + Math.sin(a) * r0} L ${SK.star.x + Math.cos(a) * r1} ${SK.star.y + Math.sin(a) * r1}`, a };
};
const circlePath = (x: number, y: number, r: number, start = -Math.PI / 2, wobble = 0) => {
  const n = 40;
  return Array.from({ length: n + 1 }, (_, i) => {
    const a = start + (i / n) * Math.PI * 2 * 1.04;
    const rr = r * (1 + wobble * Math.sin(i * 1.7));
    return `${i === 0 ? "M" : "L"} ${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)}`;
  }).join(" ");
};
export const STROKES = {
  star: circlePath(SK.star.x, SK.star.y, SK.star.r, -2.2, 0.02),
  hatch: `M ${SK.star.x - 26} ${SK.star.y + 18} L ${SK.star.x - 6} ${SK.star.y - 26} M ${SK.star.x - 10} ${SK.star.y + 30} L ${SK.star.x + 16} ${SK.star.y - 24} M ${SK.star.x + 8} ${SK.star.y + 32} L ${SK.star.x + 30} ${SK.star.y - 10}`,
  planet: circlePath(SK.planet.x, SK.planet.y, SK.planet.r, -1.2, 0.025),
  rays: Array.from({ length: 12 }, (_, i) => ray(i).d),
  ring: circlePath(SK.star.x, SK.star.y, SK.ring, -1.6, 0.012),
};
export const strokeLen = (d: string) => getLength(d);
export const strokePoint = (d: string, t: number): { x: number; y: number } => getPointAtLength(d, Math.max(0, Math.min(1, t)) * getLength(d)) ?? { x: 0, y: 0 };
const CITY_DOTS = Array.from({ length: 16 }, (_, i) => {
  const a = rand(`cd-a${i}`, 0, Math.PI * 2);
  const d = Math.sqrt(rand(`cd-d${i}`, 0.05, 0.7)) * SK.planet.r;
  return { x: SK.planet.x + Math.cos(a) * d, y: SK.planet.y + Math.sin(a) * d };
});
const TEXT_BARS = Array.from({ length: 13 }, (_, i) => ({ w: i % 6 === 5 ? rand(`tb${i}`, 180, 380) : rand(`tb${i}`, 560, 680) }));

/**
 * The typed page + pencil sketch. All progress values 0..1:
 * typed = byline characters typed (0..16), star/hatch/planet/ring = stroke draw-on, rays[i] per ray,
 * dots = how many city dots, warm = rays turning warm (0..1 cascade), spark = idea spark pop.
 */
export const Page: React.FC<{
  typed: number;
  star: number;
  hatch: number;
  planet: number;
  rays: number[];
  dots: number;
  warm: number[];
  ring: number;
  spark: number;
  frame: number;
}> = ({ typed, star, hatch, planet, rays, dots, warm, ring, spark, frame }) => {
  const dash = (d: string, t: number) => {
    const L = strokeLen(d);
    return { strokeDasharray: `${L} ${L}`, strokeDashoffset: L * (1 - Math.max(0, Math.min(1, t))), opacity: t <= 0.001 ? 0 : undefined };
  };
  return (
    <svg width={1920} height={2400} style={SVG}>
      <defs>
        <linearGradient id="pg-paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FBF3DF" />
          <stop offset="1" stopColor="#EFE2C2" />
        </linearGradient>
        <radialGradient id="pg-warm">
          <stop offset="0" stopColor="#FFB23A" stopOpacity={0.55} />
          <stop offset="1" stopColor="#FFB23A" stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={PAGE.x + 10} y={PAGE.y + 16} width={PAGE.w} height={PAGE.h} rx={8} fill="#2A1008" opacity={0.35} />
      <rect x={PAGE.x} y={PAGE.y} width={PAGE.w} height={PAGE.h} rx={8} fill="url(#pg-paper)" />
      {Array.from({ length: 16 }, (_, i) => (
        <rect key={i} x={PAGE.x + rand(`pf-x${i}`, 40, PAGE.w - 300)} y={PAGE.y + rand(`pf-y${i}`, 40, 1100)} width={rand(`pf-w${i}`, 80, 260)} height={2} rx={1} fill="#C9B48E" opacity={0.25} />
      ))}
      {/* typed header */}
      <g fontFamily={TYPE_FONT} fill="#2A2230">
        <text x={1700} y={150} textAnchor="end" fontSize={34}>
          1960
        </text>
        <text x={190} y={230} fontSize={46} fontWeight={700} letterSpacing="0.02em">
          SEARCH FOR ARTIFICIAL STELLAR
        </text>
        <text x={190} y={290} fontSize={46} fontWeight={700} letterSpacing="0.02em">
          SOURCES OF INFRARED RADIATION
        </text>
        <text x={190} y={366} fontSize={38}>
          {BYLINE.slice(0, Math.floor(typed))}
          <tspan fill="#2A2230" opacity={typed > 0 && typed < BYLINE.length && Math.floor(frame / 8) % 2 === 0 ? 0.8 : 0}>
            _
          </tspan>
        </text>
      </g>
      {TEXT_BARS.map((b, i) => (
        <rect key={i} x={190} y={440 + i * 46} width={b.w} height={16} rx={8} fill="#6A6070" opacity={0.42} />
      ))}
      {/* pencil sketch */}
      <g fill="none" stroke={PENCIL} strokeLinecap="round" strokeLinejoin="round">
        {STROKES.rays.map((d, i) => (
          <g key={i}>
            {warm[i] > 0 ? <path d={d} stroke="#FFB23A" strokeWidth={22} opacity={0.55 * warm[i]} /> : null}
            <path d={d} strokeWidth={7} style={dash(d, rays[i])} stroke={warm[i] > 0.5 ? "#C9601A" : PENCIL} />
          </g>
        ))}
        {warm.some((w) => w > 0) ? <circle cx={SK.star.x} cy={SK.star.y} r={SK.star.r * 2.4} fill="url(#pg-warm)" stroke="none" opacity={Math.max(...warm)} /> : null}
        <path d={STROKES.star} strokeWidth={8} style={dash(STROKES.star, star)} />
        <path d={STROKES.hatch} strokeWidth={5} opacity={0.75} style={dash(STROKES.hatch, hatch)} />
        <path d={STROKES.planet} strokeWidth={7} style={dash(STROKES.planet, planet)} />
        {ring > 0 ? <path d={STROKES.ring} strokeWidth={7} strokeDasharray="26 20" mask="url(#pg-ringmask)" /> : null}
      </g>
      <mask id="pg-ringmask" maskUnits="userSpaceOnUse" x={0} y={0} width={1920} height={2400}>
        <path d={STROKES.ring} fill="none" stroke="#FFFFFF" strokeWidth={24} strokeLinecap="round" style={dash(STROKES.ring, ring)} />
      </mask>
      {/* city dots (pencil taps) */}
      {CITY_DOTS.slice(0, Math.floor(dots)).map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={6} fill={PENCIL} />
      ))}
      {/* idea spark */}
      {spark > 0.01
        ? Array.from({ length: 6 }, (_, i) => {
            const a = (i / 6) * Math.PI * 2 - 0.4;
            const r0 = SK.star.r + 24 + 40 * Math.min(1, spark);
            return (
              <path key={i} d={`M ${SK.star.x + Math.cos(a) * r0} ${SK.star.y + Math.sin(a) * r0} l ${Math.cos(a) * 26} ${Math.sin(a) * 26}`} stroke="#C9601A" strokeWidth={7} strokeLinecap="round" opacity={Math.max(0, 1 - Math.max(0, spark - 1) * 2)} />
            );
          })
        : null}
    </svg>
  );
};

/** The pencil + hand that draws the sketch: tip at (x, y), `lift` 0 (on paper) .. 1 (raised). */
export const Pencil: React.FC<{ x: number; y: number; lift: number }> = ({ x, y, lift }) => (
  <svg width={1920} height={1080} style={SVG}>
    <ellipse cx={x + 40 + lift * 40} cy={y + 10 + lift * 30} rx={70} ry={26} fill="#2A1008" opacity={0.12 * (1 - lift * 0.5)} />
    <g transform={`translate(${x + lift * 10} ${y - lift * 16}) rotate(32)`}>
      {/* sleeve + cuff, coming in from the upper right, behind the pencil */}
      <path d="M 70 -150 L 210 -560 L 330 -520 L 150 -110 Z" fill="#6B4A3A" />
      <path d="M 96 -150 L 236 -556 L 262 -546 L 120 -140 Z" fill="#8A6650" opacity={0.6} />
      <rect x={58} y={-172} width={112} height={44} rx={18} fill="#F2E8D2" transform="rotate(20 114 -150)" />
      {/* pencil */}
      <path d="M 0 0 L 11 -26 L -11 -26 Z" fill="#F2D2A6" />
      <path d="M 0 0 L 4 -9 L -4 -9 Z" fill="#3A3444" />
      <rect x={-11} y={-250} width={22} height={224} fill="#FFC72C" />
      <rect x={-11} y={-250} width={7} height={224} fill="#FFE07A" />
      <rect x={4} y={-250} width={7} height={224} fill="#E0A410" />
      <rect x={-12} y={-282} width={24} height={34} rx={3} fill="#C9C0AA" />
      <rect x={-12} y={-304} width={24} height={24} rx={8} fill="#E9839A" />
      {/* hand: palm to the right of the pencil, two fingers + thumb gripping near the tip */}
      <ellipse cx={58} cy={-104} rx={56} ry={46} fill="#E4A98A" />
      <ellipse cx={44} cy={-122} rx={26} ry={13} fill="#F6C8AE" opacity={0.7} />
      <rect x={-2} y={-96} width={52} height={20} rx={10} fill="#E4A98A" transform="rotate(-18 24 -86)" />
      <rect x={2} y={-70} width={50} height={19} rx={9.5} fill="#D9937A" transform="rotate(-28 26 -60)" />
      <ellipse cx={-14} cy={-78} rx={12} ry={22} fill="#E4A98A" transform="rotate(24 -14 -78)" />
    </g>
  </svg>
);
