/**
 * Part 10 · S31 — one researcher goes through a quarter of a million IRAS sources: an endless wooden card-catalogue
 * drawer seen from just above its front (one-point perspective, cards receding to a vanishing point), each card one
 * infrared source (a dot, a catalogue code, four little band bars for IRAS's 12 · 25 · 60 · 100 µm). A chrome hand
 * tally counter clicks up the count. Behind: a wall of catalogue drawers in lamp light. Plain SVG, screen space.
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";
import { FONT } from "./space";

const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

// ─── perspective ──────────────────────────────────────────────────────────────
export const VP = { x: 1180, y: 150 };
export const NEAR = { x: 760, y: 1030, w: 760, h: 470 };
const K = 0.075;
export const sOf = (z: number) => 1 / (1 + K * z);
/** a card standing at depth z: bottom-centre, width, height on screen */
export const cardAt = (z: number) => {
  const s = sOf(z);
  return { x: VP.x + (NEAR.x - VP.x) * s, y: VP.y + (NEAR.y - VP.y) * s, w: NEAR.w * s, h: NEAR.h * s, s };
};

const code = (k: number) => {
  const ra = Math.floor(rand(`cc-ra${k}`, 0, 2400));
  const dec = Math.floor(rand(`cc-de${k}`, -8900, 8900));
  const hh = String(Math.floor(ra / 100)).padStart(2, "0");
  const mm = String(ra % 60).padStart(2, "0");
  const sign = dec < 0 ? "−" : "+";
  const d = String(Math.floor(Math.abs(dec) / 100)).padStart(2, "0");
  const dm = String(Math.abs(dec) % 60).padStart(2, "0");
  return `${hh}${mm}${sign}${d}${dm}`;
};

/** one catalogue card's face, in card-local units (0..NEAR.w × 0..NEAR.h) */
const CardFace: React.FC<{ k: number; odd: number; flag: number; dead: number; detail: boolean; frame: number }> = ({ k, odd, flag, dead, detail, frame }) => {
  const W = NEAR.w;
  const H = NEAR.h;
  const tabX = 40 + (k % 4) * 170;
  const bands = [0, 1, 2, 3].map((b) => rand(`cb-${k}-${b}`, 0.2, 1));
  const warm = odd * (1 - dead);
  const dotC = warm > 0.01 ? (warm > 0.5 ? "#FF9A3A" : "#FFC56A") : "#D8CCFF";
  return (
    <g>
      {/* tab */}
      <rect x={tabX} y={-46} width={150} height={62} rx={16} fill={k % 5 === 0 ? "#FFD98A" : "#F5E6CC"} />
      <rect x={0} y={0} width={W} height={H} rx={22} fill="#FFF3DE" />
      <rect x={0} y={0} width={W} height={12} rx={6} fill="#FFFFFF" opacity={0.7} />
      <rect x={0} y={H - 60} width={W} height={60} rx={22} fill="#E8D2B0" opacity={0.6} />
      <line x1={30} y1={84} x2={W - 30} y2={84} stroke="#F04E5A" strokeWidth={5} opacity={0.55} />
      {[140, 190, 240].map((y) => (
        <line key={y} x1={30} y1={y} x2={W - 30} y2={y} stroke="#9ABCE8" strokeWidth={3} opacity={0.4} />
      ))}
      {detail ? (
        <text x={44} y={66} fontFamily={FONT} fontWeight={900} fontSize={44} fill="#5A2A1A" letterSpacing="0.04em">
          IRAS {code(k)}
        </text>
      ) : (
        <rect x={44} y={34} width={360} height={30} rx={15} fill="#C9A27A" opacity={0.6} />
      )}
      {/* the source dot */}
      <circle cx={W - 110} cy={50} r={26 + 10 * warm} fill={rgba(dotC, 0.35)} />
      <circle cx={W - 110} cy={50} r={13 + 4 * warm * (0.8 + 0.2 * Math.sin(frame / 6))} fill={dotC} />
      {/* four infrared band bars */}
      {bands.map((v, b) => (
        <g key={b}>
          <rect x={60 + b * 120} y={330 - 130 * v} width={70} height={130 * v} rx={12} fill={warm > 0.01 && b >= 2 ? "#FF9A3A" : "#B3A4F5"} opacity={0.85} />
          {detail ? (
            <text x={95 + b * 120} y={372} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill="#8A5A3A">
              {["12", "25", "60", "100"][b]}
            </text>
          ) : null}
        </g>
      ))}
      {/* the odd flag */}
      {flag > 0.01 ? (
        <g transform={`translate(${W - 40} -30) scale(${flag})`}>
          <path d="M 0 0 L 0 -130" stroke="#5A2A1A" strokeWidth={10} strokeLinecap="round" />
          <path d="M 0 -130 L 120 -104 L 0 -74 Z" fill={dead > 0.5 ? "#8A7A8A" : "#FF9A3A"} />
          <text x={42} y={-92} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={42} fill="#2A0E1E">
            ?
          </text>
        </g>
      ) : null}
      {/* the ✗ stamp */}
      {dead > 0.01 ? (
        <g transform={`translate(${W * 0.62} ${H * 0.42}) rotate(-12) scale(${1.6 - 0.6 * Math.min(1, dead)})`} opacity={Math.min(1, dead * 1.5)}>
          <rect x={-150} y={-70} width={300} height={140} rx={24} fill="none" stroke="#E0303A" strokeWidth={12} />
          <path d="M -50 -40 L 50 40 M -50 40 L 50 -40" stroke="#E0303A" strokeWidth={16} strokeLinecap="round" />
        </g>
      ) : null}
    </g>
  );
};

export type OddCard = { k: number; rise: number; flag: number; dead: number };

/**
 * The endless drawer. `n` = cards flicked so far (fractional: the front card is mid-fall), `odd` = raised cards.
 * Cards k ≥ ceil(n) stand at z = k − n; card floor(n) falls toward us.
 */
export const CardDrawer: React.FC<{ n: number; frame: number; odd: OddCard[]; count?: number }> = ({ n, frame, odd, count = 42 }) => {
  const k0 = Math.floor(n);
  const p = n - k0;
  const cards: React.ReactNode[] = [];
  for (let k = k0 + count; k >= k0 + 1; k--) {
    const z = k - n;
    const c = cardAt(z);
    const o = odd.find((d) => d.k === k);
    const lift = o ? o.rise * 0.62 * c.h : 0;
    const fog = Math.min(1, Math.max(0, (z - 8) / 30));
    cards.push(
      <g key={k} transform={`translate(${c.x - c.w / 2} ${c.y - c.h - lift}) scale(${c.s})`} opacity={1 - 0.85 * fog}>
        <CardFace k={k} odd={o ? Math.min(1, o.rise) : 0} flag={o ? o.flag : 0} dead={o ? o.dead : 0} detail={c.s > 0.6} frame={frame} />
        {fog > 0.01 ? <rect x={-4} y={-50} width={NEAR.w + 8} height={NEAR.h + 54} rx={22} fill="#2A0E1E" opacity={0.7 * fog} /> : null}
      </g>,
    );
  }
  // the falling front card: pivots on its bottom edge toward us
  const c0 = cardAt(0);
  const th = (p * Math.PI) / 2;
  const topY = c0.y - c0.h * Math.cos(th) + c0.h * 0.75 * Math.sin(th);
  const topW = c0.w * (1 + 0.45 * Math.sin(th));
  const fall = (
    <g opacity={Math.max(0, 1 - Math.max(0, p - 0.75) * 4)}>
      <path d={`M ${c0.x - c0.w / 2} ${c0.y} L ${c0.x + c0.w / 2} ${c0.y} L ${c0.x + topW / 2} ${topY} L ${c0.x - topW / 2} ${topY} Z`} fill={p > 0.5 ? "#F0DCC0" : "#FFF3DE"} />
      <line x1={c0.x - topW / 2 + 30} y1={topY + (c0.y - topY) * 0.18} x2={c0.x + topW / 2 - 30} y2={topY + (c0.y - topY) * 0.18} stroke="#F04E5A" strokeWidth={5} opacity={0.5} />
    </g>
  );
  // drawer walls + floor
  const near = cardAt(-0.6);
  const far = cardAt(count);
  const half = (c: ReturnType<typeof cardAt>) => (c.w / 2) * 1.06;
  const wallH = (c: ReturnType<typeof cardAt>) => c.h * 0.42;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <linearGradient id="cd-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B8683A" />
          <stop offset="1" stopColor="#7A3A22" />
        </linearGradient>
        <linearGradient id="cd-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C97A42" />
          <stop offset="0.5" stopColor="#A85A30" />
          <stop offset="1" stopColor="#7A3A22" />
        </linearGradient>
      </defs>
      {/* floor */}
      <path d={`M ${near.x - half(near)} ${near.y} L ${far.x - half(far)} ${far.y} L ${far.x + half(far)} ${far.y} L ${near.x + half(near)} ${near.y} Z`} fill="#4A1E14" />
      {/* far (right) wall: behind the cards */}
      <path d={`M ${near.x + half(near)} ${near.y} L ${far.x + half(far)} ${far.y} L ${far.x + half(far)} ${far.y - wallH(far)} L ${near.x + half(near)} ${near.y - wallH(near)} Z`} fill="#6A3020" />
      {cards}
      {/* left wall: in front of the cards' left edges */}
      <path d={`M ${near.x - half(near)} ${near.y} L ${far.x - half(far)} ${far.y} L ${far.x - half(far)} ${far.y - wallH(far)} L ${near.x - half(near)} ${near.y - wallH(near)} Z`} fill="url(#cd-wall)" />
      <path d={`M ${near.x - half(near)} ${near.y - wallH(near)} L ${far.x - half(far)} ${far.y - wallH(far)}`} stroke="#E8A066" strokeWidth={8} strokeLinecap="round" />
      <path d={`M ${near.x + half(near)} ${near.y - wallH(near)} L ${far.x + half(far)} ${far.y - wallH(far)}`} stroke="#C97A42" strokeWidth={6} strokeLinecap="round" />
      {fall}
      {/* drawer front panel with brass label holder + handle */}
      <g>
        <rect x={near.x - half(near) - 30} y={near.y - wallH(near) * 0.98} width={2 * half(near) + 60} height={wallH(near) + 120} rx={30} fill="url(#cd-front)" />
        <rect x={near.x - half(near) - 30} y={near.y - wallH(near) * 0.98} width={2 * half(near) + 60} height={16} rx={8} fill="#E8A066" />
        <rect x={near.x - 150} y={near.y - wallH(near) * 0.98 + 38} width={300} height={74} rx={12} fill="#FFC56A" />
        <rect x={near.x - 136} y={near.y - wallH(near) * 0.98 + 50} width={272} height={50} rx={8} fill="#FFF3DE" />
        <text x={near.x} y={near.y - wallH(near) * 0.98 + 87} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#5A2A1A" letterSpacing="0.06em">
          IRAS · SOURCES
        </text>
        <rect x={near.x - 90} y={near.y - wallH(near) * 0.98 + 138} width={180} height={34} rx={17} fill="#FFC56A" />
        <rect x={near.x - 90} y={near.y - wallH(near) * 0.98 + 138} width={180} height={10} rx={5} fill="#FFE9A6" />
      </g>
    </svg>
  );
};

// ─── the hand tally counter ───────────────────────────────────────────────────
/** chrome tally counter, ~300 px wide at s = 1; `value` shown on six rolling digits; `press` 0..1 plunger */
export const TallyCounter: React.FC<{ x: number; y: number; s: number; value: number; press: number }> = ({ x, y, s, value, press }) => {
  if (s <= 0.01) return null;
  const digits = 6;
  const cw = 40;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <radialGradient id="tc-body" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.45" stopColor="#D8D2EE" />
          <stop offset="1" stopColor="#8A80B8" />
        </radialGradient>
        <clipPath id="tc-win">
          <rect x={-(digits * cw) / 2} y={-34} width={digits * cw} height={68} rx={10} />
        </clipPath>
      </defs>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        {/* finger ring */}
        <ellipse cx={0} cy={180} rx={66} ry={40} fill="none" stroke="#B9B2E6" strokeWidth={18} />
        {/* plunger */}
        <rect x={-22} y={-200 + 26 * press} width={44} height={60} rx={10} fill="#C9C2EA" />
        <ellipse cx={0} cy={-202 + 26 * press} rx={46} ry={16} fill="#F2EEFF" />
        <circle cx={0} cy={0} r={160} fill="url(#tc-body)" />
        <circle cx={0} cy={0} r={160} fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.4} />
        <circle cx={0} cy={0} r={136} fill="none" stroke="#8A80B8" strokeWidth={4} opacity={0.4} />
        {/* digit window */}
        <rect x={-(digits * cw) / 2 - 12} y={-46} width={digits * cw + 24} height={92} rx={18} fill="#5A4BB0" />
        <g clipPath="url(#tc-win)">
          <rect x={-(digits * cw) / 2} y={-34} width={digits * cw} height={68} fill="#14103A" />
          {Array.from({ length: digits }, (_, i) => {
            const place = Math.pow(10, digits - 1 - i);
            const v = value / place;
            const d = Math.floor(v) % 10;
            const fr = place === 1 ? 0 : Math.max(0, (v % 1) * 10 - 9); // roll only in the last tenth
            const cx = -(digits * cw) / 2 + cw * (i + 0.5);
            return (
              <g key={i}>
                {[0, 1].map((j) => (
                  <text key={j} x={cx} y={20 - fr * 64 + j * 64} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={52} fill="#FFF3DE">
                    {(d + j) % 10}
                  </text>
                ))}
                {i > 0 ? <line x1={cx - cw / 2} y1={-34} x2={cx - cw / 2} y2={34} stroke="#2A2160" strokeWidth={3} /> : null}
              </g>
            );
          })}
          <rect x={-(digits * cw) / 2} y={-34} width={digits * cw} height={18} fill="#000" opacity={0.25} />
        </g>
        {/* reset knob */}
        <circle cx={92} cy={86} r={20} fill="#B9B2E6" />
        <circle cx={92} cy={86} r={10} fill="#8A80B8" />
      </g>
    </svg>
  );
};

// ─── the archive wall: catalogue drawers in lamp light ────────────────────────
export const ArchiveWall: React.FC<{ frame: number }> = ({ frame }) => {
  const cols = 9;
  const rows = 6;
  return (
    <svg width={2400} height={1300} style={{ ...SVG, left: -240, top: -110 }}>
      <defs>
        <radialGradient id="aw-lamp" cx="0.42" cy="0.35" r="0.6">
          <stop offset="0" stopColor="#FFB45A" stopOpacity={0.42 + 0.02 * Math.sin(frame / 40)} />
          <stop offset="0.6" stopColor="#F04E5A" stopOpacity="0.1" />
          <stop offset="1" stopColor="#2A0E1E" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x={0} y={0} width={2400} height={1300} fill="#2A0E1E" />
      {Array.from({ length: rows * cols }, (_, i) => {
        const c = i % cols;
        const r = Math.floor(i / cols);
        const x = 60 + c * 262;
        const y = 40 + r * 196;
        return (
          <g key={i}>
            <rect x={x} y={y} width={240} height={176} rx={18} fill="#5A2418" />
            <rect x={x} y={y} width={240} height={12} rx={6} fill="#7A3A22" />
            <rect x={x + 70} y={y + 40} width={100} height={42} rx={8} fill="#B88A3A" opacity={0.7} />
            <rect x={x + 78} y={y + 48} width={84} height={26} rx={5} fill="#E8D2B0" opacity={0.55} />
            <rect x={x + 85} y={y + 112} width={70} height={20} rx={10} fill="#B88A3A" opacity={0.7} />
          </g>
        );
      })}
      <rect x={0} y={0} width={2400} height={1300} fill="url(#aw-lamp)" />
      <rect x={0} y={0} width={2400} height={1300} fill="#2A0E1E" opacity={0.35} />
    </svg>
  );
};
