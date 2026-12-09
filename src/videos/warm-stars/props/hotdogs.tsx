/**
 * Part 13 · S42 tail / S43 / S44 — "a sneaky problem": the team's wall props (a tear-off week calendar, a reply paper
 * with a red marker arrow, the faint smudge behind candidate G), the hot-dog galaxy (an edge-on dusty galaxy whose dark
 * dust lane sits in its glowing disc like a sausage in a bun) and the real snack in her hand.
 */
import React from "react";
import { rand, rgba, mix } from "../../../components/hybrid-kit";
import { FONT } from "./space";
import { HEAT_STOPS } from "./thermal";

const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

// ─── S42 tail · the tear-off week calendar on the lab wall ────────────────────
/** pages tear off at `flips` (local frames); page k shows labels[k] */
export const TearCalendar: React.FC<{ x: number; y: number; frame: number; flips: number[]; labels: string[]; s?: number }> = ({ x, y, frame, flips, labels, s = 1 }) => {
  const shown = flips.filter((f) => frame >= f + 14).length; // pages fully gone
  return (
    <svg width={1920} height={1080} style={SVG}>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <rect x={-78} y={-70} width={156} height={170} rx={18} fill="#1E0C66" />
        {/* the page underneath (next label) */}
        {labels.slice(shown, shown + 2).reverse().map((lab, j, arr) => {
          const k = shown + (arr.length - 1 - j);
          const t = k < flips.length ? clamp01((frame - flips[k]) / 14) : 0;
          const tf = t * t;
          return (
            <g key={k} transform={`translate(${-60 * tf} ${-150 * tf}) rotate(${-38 * tf}) scale(1 ${1 - 0.45 * tf})`} opacity={1 - tf}>
              <rect x={-66} y={-52} width={132} height={142} rx={10} fill="#FFFDF6" />
              <rect x={-66} y={-52} width={132} height={34} rx={10} fill="#E0303A" />
              <rect x={-66} y={-30} width={132} height={12} fill="#E0303A" />
              <text x={0} y={-28} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill="#FFF3DE" letterSpacing="0.08em">
                WEEK
              </text>
              <text x={0} y={60} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={78} fill="#1E0C66">
                {lab}
              </text>
            </g>
          );
        })}
        {[-34, 34].map((rx) => (
          <rect key={rx} x={rx - 7} y={-82} width={14} height={30} rx={7} fill="#B3A4F5" />
        ))}
      </g>
    </svg>
  );
};

// ─── S42 tail · the reply paper (sky coordinates of the wall feed) ────────────
export const PAPER = { x: 1440, y: 500, w: 520, h: 640 };

/** a sober reply paper; `stamp` 0..1 slams the red "sneaky problem" stamp; `fig` 0..1 the little diagram */
export const ReplyPaper: React.FC<{ s: number; fig: number; stamp: number; frame: number }> = ({ s, fig, stamp, frame }) => {
  if (s <= 0.01) return null;
  const { x, y, w, h } = PAPER;
  const st = Math.min(1.1, stamp);
  return (
    <svg width={1920} height={1080} style={SVG}>
      <g transform={`translate(${x} ${y}) rotate(-3) scale(${s})`}>
        <rect x={-w / 2 + 14} y={-h / 2 + 18} width={w} height={h} rx={18} fill="#120830" opacity={0.5} />
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="#FFFDF6" />
        <rect x={-w / 2} y={-h / 2} width={w} height={86} rx={18} fill="#2A1280" />
        <rect x={-w / 2} y={-h / 2 + 60} width={w} height={26} fill="#2A1280" />
        <text x={-w / 2 + 36} y={-h / 2 + 58} fontFamily={FONT} fontWeight={900} fontSize={40} fill="#A8FFF8" letterSpacing="0.08em">
          REPLY
        </text>
        <text x={w / 2 - 36} y={-h / 2 + 56} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={26} fill="#D8CCFF">
          re: 7 warm stars
        </text>
        {/* text lines */}
        {Array.from({ length: 5 }, (_, i) => (
          <rect key={i} x={-w / 2 + 36} y={-h / 2 + 118 + i * 30} width={(w - 72) * (i === 4 ? 0.55 : rand(`rp${i}`, 0.78, 1))} height={12} rx={6} fill="#C9BFF5" />
        ))}
        {/* figure: a star with a faint smudge behind it */}
        <g transform="translate(0 110)" opacity={clamp01(fig * 1.4)}>
          <rect x={-180} y={-90} width={360} height={180} rx={16} fill="#0A0626" />
          <ellipse cx={22} cy={-8} rx={78 * fig} ry={26 * fig} fill="#FF6A3A" opacity={0.35 + 0.1 * Math.sin(frame / 9)} transform="rotate(-12 22 -8)" />
          <circle cx={0} cy={0} r={22} fill="#E8402A" />
          <circle cx={-6} cy={-6} r={9} fill="#FF8A5A" />
          <path d="M -170 70 L 160 -60" stroke="#FFE9A6" strokeWidth={3} strokeDasharray="8 9" opacity={0.7} />
        </g>
        {Array.from({ length: 2 }, (_, i) => (
          <rect key={i} x={-w / 2 + 36} y={h / 2 - 76 + i * 30} width={(w - 72) * (i ? 0.4 : 0.9)} height={12} rx={6} fill="#C9BFF5" />
        ))}
        {/* the stamp */}
        {st > 0.01 ? (
          <g transform={`translate(10 -30) rotate(-9) scale(${2.2 - 1.2 * st})`} opacity={clamp01(st * 2)}>
            <rect x={-250} y={-52} width={500} height={104} rx={20} fill="none" stroke="#E0303A" strokeWidth={10} />
            <text x={0} y={17} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={43} fill="#E0303A" letterSpacing="0.04em">
              SNEAKY PROBLEM
            </text>
          </g>
        ) : null}
      </g>
    </svg>
  );
};

/** a hand-drawn red marker arrow from a → b (sky coords), drawn on by `draw` 0..1 */
export const MarkerArrow: React.FC<{ a: { x: number; y: number }; b: { x: number; y: number }; bend: number; draw: number }> = ({ a, b, bend, draw }) => {
  if (draw <= 0.01) return null;
  const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 - bend;
  const d = `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`;
  const len = Math.hypot(b.x - a.x, b.y - a.y) * 1.25;
  // arrowhead direction = curve tangent at b
  const ang = Math.atan2(b.y - my, b.x - mx);
  const head = (k: number) => `${b.x - 46 * Math.cos(ang + k)} ${b.y - 46 * Math.sin(ang + k)}`;
  const hd = clamp01((draw - 0.85) / 0.15);
  return (
    <svg width={1920} height={1080} style={SVG}>
      <path d={d} stroke="#E0303A" strokeWidth={16} fill="none" strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - clamp01(draw))} />
      {hd > 0 ? <path d={`M ${head(0.5)} L ${b.x} ${b.y} L ${head(-0.5)}`} stroke="#E0303A" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={hd} /> : null}
    </svg>
  );
};

/** a round letter tag (e.g. the candidate's name "G") */
export const LetterTag: React.FC<{ x: number; y: number; s: number; text: string; bg?: string; color?: string }> = ({ x, y, s, text, bg = "#FFE9A6", color = "#1E0C66" }) => {
  if (s <= 0.01) return null;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        <circle r={34} fill={bg} />
        <circle r={34} fill="none" stroke={color} strokeWidth={4} opacity={0.25} />
        <text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill={color}>
          {text}
        </text>
      </g>
    </svg>
  );
};

// ─── the hot-dog galaxy ───────────────────────────────────────────────────────
/**
 * An edge-on dusty galaxy: glowing amber disc ("bun") with a dark reddish dust lane through it ("sausage") and a
 * blazing core. `heat` 0..1 shifts it to the heat colour code (blazing in infrared); `r` = half length.
 * Drawn inside an <svg>; use <HotDogGalaxySvg> for a standalone layer.
 */
export const HotDogGalaxy: React.FC<{ x: number; y: number; r: number; rot?: number; heat?: number; o?: number; id: string; frame?: number; coreO?: number }> = ({ x, y, r, rot = 0, heat = 0, o = 1, id, frame = 0, coreO = 1 }) => {
  if (r < 0.5 || o <= 0.01) return null;
  const disc = mix("#F2A65A", HEAT_STOPS[5], heat);
  const discEdge = mix("#C9683A", HEAT_STOPS[4], heat);
  const halo = mix("#FF8A4A", HEAT_STOPS[3], heat);
  const lane = mix("#5A1E1A", HEAT_STOPS[4], heat * 0.8);
  const laneHi = mix("#8A3A2A", HEAT_STOPS[5], heat * 0.8);
  const core = mix("#FFF1C8", HEAT_STOPS[6], heat);
  const ry = r * 0.34;
  const wob = (k: number) => Math.sin(frame / 40 + k) * 0.02;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o}>
      <defs>
        <radialGradient id={`${id}-halo`}>
          <stop offset="0" stopColor={halo} stopOpacity={0.55 + 0.3 * heat} />
          <stop offset="0.55" stopColor={halo} stopOpacity={0.18 + 0.15 * heat} />
          <stop offset="1" stopColor={halo} stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${id}-core`}>
          <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.9} />
          <stop offset="0.35" stopColor={core} stopOpacity={0.75} />
          <stop offset="1" stopColor={core} stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${id}-disc`} cx="50%" cy="45%" r="55%">
          <stop offset="0" stopColor={core} />
          <stop offset="0.35" stopColor={disc} />
          <stop offset="1" stopColor={discEdge} />
        </radialGradient>
      </defs>
      <ellipse rx={r * 1.55} ry={ry * 2.6} fill={`url(#${id}-halo)`} />
      <ellipse rx={r} ry={ry} fill={`url(#${id}-disc)`} />
      {/* the dust lane: a long dark capsule through the middle, slightly bent */}
      <path
        d={`M ${-r * 0.92} ${ry * 0.08} Q ${-r * 0.5} ${-ry * (0.2 + wob(1))} 0 ${-ry * 0.04} Q ${r * 0.5} ${ry * (0.14 + wob(2))} ${r * 0.92} ${-ry * 0.06}`}
        stroke={lane}
        strokeWidth={ry * 0.62}
        fill="none"
        strokeLinecap="round"
        opacity={0.92}
      />
      <path
        d={`M ${-r * 0.8} ${-ry * 0.1} Q ${-r * 0.45} ${-ry * 0.34} 0 ${-ry * 0.2} Q ${r * 0.45} ${-ry * 0.06} ${r * 0.8} ${-ry * 0.24}`}
        stroke={laneHi}
        strokeWidth={ry * 0.12}
        fill="none"
        strokeLinecap="round"
        opacity={0.6}
      />
      {/* the buried core peeks through */}
      <ellipse rx={r * 0.2} ry={ry * 0.62} fill={`url(#${id}-core)`} opacity={(0.55 + 0.45 * heat) * coreO} />
    </g>
  );
};

/** outline of the hot-dog galaxy body (for match-morphs) */
export const galaxyPath = (x: number, y: number, r: number, rot = 0) => {
  const ry = r * 0.34 * 1.15;
  const rx = r * 1.04;
  const a = (rot * Math.PI) / 180;
  const pts = Array.from({ length: 48 }, (_, i) => {
    const t = (i / 48) * Math.PI * 2;
    const px = Math.cos(t) * rx, py = Math.sin(t) * ry;
    return `${(x + px * Math.cos(a) - py * Math.sin(a)).toFixed(1)} ${(y + px * Math.sin(a) + py * Math.cos(a)).toFixed(1)}`;
  });
  return `M ${pts.join(" L ")} Z`;
};

// ─── the snack ────────────────────────────────────────────────────────────────
export const HOTDOG = { len: 210, h: 70 };

/** a hot dog in a bun (horizontal), centred on (x, y); `bite` 0..1 takes a bite out of the right end */
export const HotDog: React.FC<{ x: number; y: number; s?: number; rot?: number; bite?: number; flip?: boolean }> = ({ x, y, s = 1, rot = 0, bite = 0, flip = false }) => {
  const L = HOTDOG.len / 2;
  const cut = bite * 26;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
        {/* back of the bun */}
        <path d={`M ${-L + 14} -2 Q ${-L} -34 ${-L + 40} -36 L ${L - 40 - cut} -36 Q ${L - cut} -34 ${L - 14 - cut} -2 Z`} fill="#D98A44" />
        {/* sausage */}
        <rect x={-L - 10} y={-24} width={2 * L + 20 - cut} height={30} rx={15} fill="#C8402E" />
        <rect x={-L - 2} y={-20} width={2 * L + 4 - cut} height={8} rx={4} fill="#F07A5A" opacity={0.7} />
        {/* mustard zigzag */}
        <path d={Array.from({ length: 9 }, (_, i) => `${i ? "L" : "M"} ${-L + 22 + i * ((2 * L - 44 - cut) / 8)} ${i % 2 ? -4 : -18}`).join(" ")} stroke="#FFD23A" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {/* front of the bun */}
        <path d={`M ${-L} -4 Q ${-L + 4} 34 ${-L + 44} 34 L ${L - 44 - cut} 34 Q ${L - 4 - cut} 34 ${L - cut} -4 Z`} fill="#E9A55A" />
        <path d={`M ${-L + 16} 8 Q ${-L + 26} 24 ${-L + 54} 24 L ${L - 60 - cut} 24`} stroke="#F6C98A" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.8} />
        {/* bite marks */}
        {bite > 0.01
          ? [-18, 0, 18].map((dy) => <circle key={dy} cx={L - cut + 4} cy={dy} r={12} fill="#1E1650" opacity={0} />)
          : null}
      </g>
    </svg>
  );
};

/** outline of the hot dog (for the match-morph target) */
export const hotDogPath = (x: number, y: number, s = 1, rot = 0) => {
  const L = (HOTDOG.len / 2 + 10) * s, H = 36 * s, a = (rot * Math.PI) / 180;
  const pts = Array.from({ length: 48 }, (_, i) => {
    const t = (i / 48) * Math.PI * 2;
    // a capsule-ish superellipse
    const c = Math.cos(t), sn = Math.sin(t);
    const px = Math.sign(c) * Math.pow(Math.abs(c), 0.45) * L, py = Math.sign(sn) * Math.pow(Math.abs(sn), 0.8) * H;
    return `${(x + px * Math.cos(a) - py * Math.sin(a)).toFixed(1)} ${(y + px * Math.sin(a) + py * Math.cos(a)).toFixed(1)}`;
  });
  return `M ${pts.join(" L ")} Z`;
};

/** a "HOT DOG" catalogue tag with a tiny snack icon */
export const HotDogTag: React.FC<{ size?: number; bg?: string; color?: string }> = ({ size = 30, bg = "#FFE9A6", color = "#3E1418" }) => (
  <div style={{ display: "flex", alignItems: "center", gap: size * 0.3, padding: `${size * 0.22}px ${size * 0.55}px`, borderRadius: 999, background: bg, boxShadow: `0 ${size * 0.15}px 0 ${rgba("#120830", 0.45)}`, fontFamily: FONT, fontWeight: 900, fontSize: size, color, letterSpacing: "0.06em", whiteSpace: "nowrap" }}>
    <svg width={size * 1.5} height={size * 0.7} viewBox="-60 -26 120 52">
      <path d="M -46 -2 Q -54 -22 -30 -22 L 30 -22 Q 54 -22 46 -2 Z" fill="#D98A44" />
      <rect x={-58} y={-16} width={116} height={20} rx={10} fill="#C8402E" />
      <path d="M -44 -6 L -30 -12 L -16 -6 L -2 -12 L 12 -6 L 26 -12 L 40 -6" stroke="#FFD23A" strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M -54 -2 Q -52 22 -30 22 L 30 22 Q 52 22 54 -2 Z" fill="#E9A55A" />
    </svg>
    HOT DOG
  </div>
);
