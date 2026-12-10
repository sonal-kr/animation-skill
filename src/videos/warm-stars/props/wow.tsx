/**
 * Warm Stars — Part 17 props: the 1977 flat-field radio telescope in Ohio (tilting flat reflector, ground plane,
 * curved paraboloid wall, feed horns), the line-printer printout with the circled 6EQUJ5 column, the astronomer's
 * hand + red pen, the macro eye of the teaser, and the end-card frame. Deterministic: seeded random only.
 */
import React from "react";
import { rand } from "../../../components/hybrid-kit";
import { FONT } from "./space";
import { WB, STARS, CIRCLED } from "./homelab";
import { BoardIdeas } from "./scifi";

export const MONO = "ui-monospace, 'Cascadia Mono', Consolas, 'Courier New', monospace";

// ─── S65 · the 1977 radio telescope ─────────────────────────────────────────
export const GY = 820; // ground line (world)
export const FLAT = { x: 300, top: GY - 430 }; // tilting flat reflector (left)
export const PARA = { x: 1580, top: GY - 330 }; // fixed paraboloid wall (right)
export const HORNS = { x: 560, y: GY - 58 }; // feed horns near the flat reflector
export const HUT = { x: 0, y: GY };
/** where the beam meets the flat reflector's face, and the sky point straight above it */
export const BEAM = { x: 330, y: GY - 260 };

/** Side view of the flat-field radio telescope. `u` = signal path progress 0..1 (sky → flat → paraboloid → horns → hut). */
export const FlatFieldScope: React.FC<{ frame: number; u: number; glow: number }> = ({ frame, u, glow }) => {
  // the flat reflector: a lattice wall leaning back
  const flat = [
    { x: FLAT.x - 20, y: GY },
    { x: FLAT.x + 40, y: GY },
    { x: FLAT.x - 70, y: FLAT.top },
    { x: FLAT.x - 130, y: FLAT.top + 10 },
  ];
  const paraPath = `M ${PARA.x - 30} ${GY} Q ${PARA.x - 10} ${GY - 180} ${PARA.x + 70} ${PARA.top} L ${PARA.x + 120} ${PARA.top + 6} Q ${PARA.x + 50} ${GY - 170} ${PARA.x + 30} ${GY} Z`;
  // signal path legs
  const legs = [
    { a: { x: BEAM.x - 40, y: -520 }, b: BEAM },
    { a: BEAM, b: { x: PARA.x + 10, y: GY - 150 } },
    { a: { x: PARA.x + 10, y: GY - 150 }, b: { x: HORNS.x + 40, y: HORNS.y - 6 } },
    { a: { x: HORNS.x + 40, y: HORNS.y - 6 }, b: { x: HUT.x + 70, y: HUT.y - 60 } },
  ];
  const lens = legs.map((l) => Math.hypot(l.b.x - l.a.x, l.b.y - l.a.y));
  const total = lens.reduce((a, b) => a + b, 0);
  let left = u * total;
  const drawn = legs.map((l, i) => {
    const k = Math.max(0, Math.min(1, left / lens[i]));
    left -= lens[i];
    return { ...l, k };
  });
  const head = (() => {
    const d = [...drawn].reverse().find((l) => l.k > 0);
    if (!d) return null;
    return { x: d.a.x + (d.b.x - d.a.x) * d.k, y: d.a.y + (d.b.y - d.a.y) * d.k };
  })();
  return (
    <g>
      {/* Ohio farmland: flat fields, a tree line, far farm lights */}
      <rect x={-1400} y={GY - 6} width={4800} height={900} fill="#0F1A2A" />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={`row${i}`} d={`M -1400 ${GY + 30 + i * 34 + i * i * 4} L 3400 ${GY + 30 + i * 34 + i * i * 4}`} stroke="#18283C" strokeWidth={4 + i} opacity={0.8} />
      ))}
      {Array.from({ length: 40 }, (_, i) => (
        <ellipse key={`tr${i}`} cx={-1300 + i * 120 + rand(`ff-tx${i}`, -30, 30)} cy={GY - 14} rx={rand(`ff-tr${i}`, 40, 80)} ry={rand(`ff-ty${i}`, 18, 40)} fill="#0B1422" />
      ))}
      {Array.from({ length: 10 }, (_, i) => (
        <circle key={`fl${i}`} cx={-1200 + i * 460 + rand(`ff-l${i}`, 0, 200)} cy={GY - 10} r={3} fill="#FFD27A" opacity={0.6 + 0.3 * Math.sin(frame / 25 + i)} />
      ))}
      {/* the ground plane: a huge flat metal field */}
      <path d={`M ${FLAT.x + 10} ${GY - 4} L ${PARA.x} ${GY - 4} L ${PARA.x + 160} ${GY + 56} L ${FLAT.x - 140} ${GY + 56} Z`} fill="#4A5A6E" />
      <path d={`M ${FLAT.x + 10} ${GY - 4} L ${PARA.x} ${GY - 4} L ${PARA.x + 14} ${GY + 2} L ${FLAT.x + 2} ${GY + 2} Z`} fill="#8EA2B8" opacity={0.8} />
      {Array.from({ length: 22 }, (_, i) => {
        const t = i / 21;
        const x0 = FLAT.x + 10 + t * (PARA.x - FLAT.x - 10);
        const x1 = FLAT.x - 140 + t * (PARA.x + 300 - FLAT.x);
        return <line key={`gp${i}`} x1={x0} y1={GY - 4} x2={x1} y2={GY + 56} stroke="#6E8198" strokeWidth={2} opacity={0.6} />;
      })}
      {[0.35, 0.7].map((t) => (
        <line key={`gh${t}`} x1={FLAT.x - 140 * t} y1={GY - 4 + 60 * t} x2={PARA.x + 160 * t} y2={GY - 4 + 60 * t} stroke="#6E8198" strokeWidth={2} opacity={0.6} />
      ))}
      {/* the observatory hut */}
      <g transform={`translate(${HUT.x} ${HUT.y})`}>
        <rect x={-90} y={-110} width={180} height={110} rx={8} fill="#2A3346" />
        <path d="M -104 -108 L 0 -150 L 104 -108 Z" fill="#3A4560" />
        <rect x={-60} y={-80} width={50} height={36} rx={4} fill="#FFC56A" opacity={0.85} />
        <rect x={16} y={-80} width={50} height={36} rx={4} fill="#FFC56A" opacity={0.7} />
        <rect x={-14} y={-52} width={28} height={52} rx={4} fill="#1A2030" />
      </g>
      {/* the flat reflector */}
      <path d={`M ${flat.map((p) => `${p.x} ${p.y}`).join(" L ")} Z`} fill="#5C6E86" />
      {Array.from({ length: 9 }, (_, i) => {
        const t = (i + 1) / 10;
        return <line key={`fl-h${i}`} x1={flat[0].x + (flat[3].x - flat[0].x) * t} y1={GY + (flat[3].y - GY) * t} x2={flat[1].x + (flat[2].x - flat[1].x) * t} y2={GY + (flat[2].y - GY) * t} stroke="#8EA2B8" strokeWidth={3} opacity={0.55} />;
      })}
      <path d={`M ${flat[1].x} ${flat[1].y} L ${flat[2].x} ${flat[2].y}`} stroke="#B8C8DA" strokeWidth={6} strokeLinecap="round" />
      {/* tilt struts */}
      <path d={`M ${FLAT.x - 100} ${GY} L ${FLAT.x - 160} ${GY - 220}`} stroke="#3A4560" strokeWidth={10} strokeLinecap="round" />
      <path d={`M ${FLAT.x - 160} ${GY} L ${FLAT.x - 110} ${GY - 300}`} stroke="#3A4560" strokeWidth={8} strokeLinecap="round" />
      {/* the paraboloid wall (concave toward the field) */}
      <path d={paraPath} fill="#5C6E86" />
      {Array.from({ length: 7 }, (_, i) => {
        const t = (i + 1) / 8;
        const y = GY - (GY - PARA.top) * t;
        const x = PARA.x - 30 + 100 * t * t;
        return <line key={`pa${i}`} x1={x} y1={y} x2={x + 50} y2={y + 2} stroke="#8EA2B8" strokeWidth={3} opacity={0.55} />;
      })}
      <path d={`M ${PARA.x - 30} ${GY} Q ${PARA.x - 10} ${GY - 180} ${PARA.x + 70} ${PARA.top}`} fill="none" stroke="#B8C8DA" strokeWidth={6} strokeLinecap="round" />
      {/* feed horns on their little cart */}
      <g transform={`translate(${HORNS.x} ${HORNS.y})`}>
        <rect x={-40} y={20} width={110} height={30} rx={8} fill="#2A3346" />
        <circle cx={-20} cy={52} r={9} fill="#1A2030" />
        <circle cx={50} cy={52} r={9} fill="#1A2030" />
        {[0, 1].map((k) => (
          <g key={k} transform={`translate(${-6 + k * 44} ${-8 - k * 4})`}>
            <path d="M -14 -6 L 26 -24 L 26 24 L -14 6 Z" fill="#C9D6E6" />
            <path d="M 26 -24 L 26 24" stroke="#FFFFFF" strokeWidth={4} />
            <rect x={-28} y={-8} width={16} height={16} rx={3} fill="#8EA2B8" />
          </g>
        ))}
        <circle cx={48} cy={-12} r={5 + 3 * glow} fill="#7FF5EA" opacity={0.4 + 0.6 * glow} />
      </g>
      {/* the cable run to the hut */}
      <path d={`M ${HORNS.x - 40} ${HORNS.y + 40} Q ${(HORNS.x + HUT.x) / 2} ${GY + 30} ${HUT.x + 90} ${HUT.y - 30}`} stroke="#1A2030" strokeWidth={6} fill="none" />
      {/* the signal travelling: sky → flat → paraboloid → horns → hut */}
      {drawn.map((l, i) =>
        l.k > 0 ? (
          <g key={`sg${i}`}>
            <line x1={l.a.x} y1={l.a.y} x2={l.a.x + (l.b.x - l.a.x) * l.k} y2={l.a.y + (l.b.y - l.a.y) * l.k} stroke="#7FF5EA" strokeWidth={14} opacity={0.18} strokeLinecap="round" />
            <line x1={l.a.x} y1={l.a.y} x2={l.a.x + (l.b.x - l.a.x) * l.k} y2={l.a.y + (l.b.y - l.a.y) * l.k} stroke="#B8FFF8" strokeWidth={4} strokeDasharray="14 10" strokeDashoffset={-frame * 3} strokeLinecap="round" />
          </g>
        ) : null,
      )}
      {head && u < 1 ? <circle cx={head.x} cy={head.y} r={12} fill="#E8FFFC" opacity={0.95} /> : null}
    </g>
  );
};

/** the strip-chart readout: a bump that rises and falls as the source drifts through the beam (t = 0..1 of 72 s) */
export const bumpAt = (t: number) => Math.exp(-((t - 0.5) ** 2) / (2 * 0.16 ** 2));

// ─── S66 · the printout ─────────────────────────────────────────────────────
export const ROW_H = 48;
export const COLS = 10;
export const COL_W = 52;
export const SIG_COL = 2;
/** x of the first character column on the paper (the left margin holds the word) */
export const PO_X0 = 200;
export const SIGNAL = ["6", "E", "Q", "U", "J", "5"];
/** strength of a printed character: 0–9 then A=10 … Z=35 */
export const strength = (c: string) => (c >= "0" && c <= "9" ? Number(c) : c >= "A" && c <= "Z" ? c.charCodeAt(0) - 55 : 0);
/** character in a printout cell: row index r (signal rows = SIG0 … SIG0+5 in SIG_COL) */
export const SIG0 = 9;
export function cell(r: number, c: number): string {
  if (c === SIG_COL && r >= SIG0 && r < SIG0 + SIGNAL.length) return SIGNAL[r - SIG0];
  const v = rand(`po-${r}-${c}`);
  return v < 0.42 ? " " : v < 0.86 ? "1" : v < 0.97 ? "2" : "3";
}

/**
 * A strip of fan-fold "greenbar" printout. Origin = the top-left of row `r0`; rows r0 … r1-1 are drawn downward.
 * `circle` 0..1 draws the red ring round the signal column; `word` 0..1 writes the red word in the left margin.
 */
export const Printout: React.FC<{ r0: number; r1: number; id: string; width?: number; circle?: number; word?: number; fresh?: number }> = ({ r0, r1, id, width = printoutWidth, circle = 0, word = 0, fresh = -1 }) => {
  const rows = Array.from({ length: r1 - r0 }, (_, i) => r0 + i);
  const h = rows.length * ROW_H;
  const X0 = PO_X0; // first column x
  const cx = X0 + SIG_COL * COL_W + 14;
  const cy0 = (SIG0 - r0) * ROW_H;
  const ringRx = 40, ringRy = (SIGNAL.length * ROW_H) / 2 + 22;
  const ringCy = cy0 + (SIGNAL.length * ROW_H) / 2;
  const ringLen = Math.PI * (3 * (ringRx + ringRy) - Math.sqrt((3 * ringRx + ringRy) * (ringRx + 3 * ringRy)));
  return (
    <g>
      <rect x={0} y={0} width={width} height={h} fill="#F6F4E8" />
      {rows.map((r, i) => (Math.floor(r / 2) % 2 === 0 ? <rect key={`gb${r}`} x={34} y={i * ROW_H} width={width - 68} height={ROW_H} fill="#CFE8C8" opacity={0.75} /> : null))}
      {/* tractor-feed holes */}
      {rows.map((r, i) => (
        <g key={`th${r}`}>
          <circle cx={16} cy={i * ROW_H + ROW_H / 2} r={6} fill="#C9C2A8" />
          <circle cx={width - 16} cy={i * ROW_H + ROW_H / 2} r={6} fill="#C9C2A8" />
        </g>
      ))}
      <line x1={32} y1={0} x2={32} y2={h} stroke="#D8D2B8" strokeWidth={2} strokeDasharray="4 6" />
      <line x1={width - 32} y1={0} x2={width - 32} y2={h} stroke="#D8D2B8" strokeWidth={2} strokeDasharray="4 6" />
      {rows.map((r, i) =>
        Array.from({ length: COLS }, (_, c) => {
          const ch = cell(r, c);
          if (ch === " ") return null;
          const sig = c === SIG_COL && r >= SIG0 && r < SIG0 + SIGNAL.length;
          const hot = sig && r === fresh;
          return (
            <g key={`${r}-${c}`}>
              {/* the newest signal character flashes as it prints */}
              {hot ? <rect x={X0 + c * COL_W - 10} y={i * ROW_H + 4} width={42} height={ROW_H - 8} rx={8} fill="#FFD23A" opacity={0.85} /> : null}
              <text x={X0 + c * COL_W} y={i * ROW_H + 35} fontFamily={MONO} fontWeight={hot ? 900 : 700} fontSize={34} fill={sig ? "#1A1A2A" : "#3A3A48"} opacity={0.88}>
                {ch}
              </text>
            </g>
          );
        }),
      )}
      {/* the red ring */}
      {circle > 0 ? (
        <ellipse cx={cx} cy={ringCy} rx={ringRy} ry={ringRx} fill="none" stroke="#D8202A" strokeWidth={6} strokeLinecap="round" strokeDasharray={`${ringLen * Math.min(1, circle) * 1.04} ${ringLen * 2}`} transform={`rotate(-4 ${cx} ${ringCy}) rotate(-90 ${cx} ${ringCy})`} opacity={0.92} />
      ) : null}
      {/* the word in the margin, written left to right */}
      {word > 0 ? (
        <g>
          <defs>
            <clipPath id={`${id}-word`}>
              <rect x={0} y={ringCy - 90} width={40 + 190 * Math.min(1, word)} height={180} />
            </clipPath>
          </defs>
          <g clipPath={`url(#${id}-word)`}>
            <text x={40} y={ringCy + 16} fontFamily={FONT} fontStyle="italic" fontWeight={900} fontSize={56} fill="#D8202A" transform={`rotate(-8 100 ${ringCy})`}>
              Wow!
            </text>
          </g>
        </g>
      ) : null}
    </g>
  );
};

export const printoutWidth = COLS * COL_W + 250;
export const sigColX = PO_X0 + SIG_COL * COL_W + 14;

/** a 1970s line printer cabinet; the paper comes out of the slot at (0, 0) (origin = slot centre) */
export const LinePrinter: React.FC<{ frame: number; chatter: number }> = ({ frame, chatter }) => {
  const j = chatter > 0 ? Math.sin(frame * 2.7) * 1.6 * chatter : 0;
  return (
    <g transform={`translate(0 ${j})`}>
      <rect x={-470} y={-30} width={940} height={420} rx={26} fill="#E2CDA8" />
      <rect x={-470} y={-30} width={940} height={26} rx={13} fill="#F2E2C2" />
      <rect x={-430} y={-14} width={860} height={36} rx={12} fill="#3A2A20" />
      <rect x={-400} y={-6} width={800} height={14} rx={6} fill="#1A120C" />
      {/* control panel */}
      <rect x={-430} y={50} width={300} height={90} rx={14} fill="#C9B48E" />
      {[0, 1, 2, 3].map((k) => (
        <circle key={k} cx={-390 + k * 60} cy={95} r={14} fill={k === 1 ? (chatter > 0.2 ? "#FFB43A" : "#7A5A2A") : k === 0 ? "#5ACB6A" : "#8A7A5A"} opacity={k === 1 ? 0.6 + 0.4 * Math.sin(frame / 3) : 1} />
      ))}
      <rect x={120} y={60} width={300} height={22} rx={8} fill="#C9B48E" />
      <rect x={120} y={96} width={300} height={22} rx={8} fill="#C9B48E" />
      <rect x={-470} y={360} width={940} height={30} rx={10} fill="#C9B48E" />
    </g>
  );
};

/** the astronomer's hand with a red felt pen (nib at the origin) */
export const PenHand: React.FC<{ x: number; y: number; rot?: number; s?: number; flip?: boolean }> = ({ x, y, rot: r = 0, s = 1, flip = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>
    {/* pen */}
    <path d="M 0 0 L 16 -14 L 120 -150 L 104 -164 L 6 -28 Z" fill="#D8202A" />
    <path d="M 0 0 L 9 -6 L 6 -14 Z" fill="#8A1018" />
    <path d="M 104 -164 L 120 -150 L 138 -172 L 122 -186 Z" fill="#F2EEFF" />
    {/* fingers + hand */}
    <ellipse cx={50} cy={-62} rx={22} ry={14} fill="#C98A5E" transform="rotate(-50 50 -62)" />
    <ellipse cx={74} cy={-48} rx={26} ry={15} fill="#B87A50" transform="rotate(-30 74 -48)" />
    <path d="M 60 -90 Q 130 -140 190 -90 Q 220 -40 170 0 Q 120 30 80 -10 Q 50 -50 60 -90 Z" fill="#C98A5E" />
    <path d="M 64 -86 Q 120 -126 170 -96" stroke="#E2A882" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} />
    {/* shirt cuff */}
    <path d="M 160 -100 L 260 -150 L 300 -40 L 196 10 Z" fill="#7A9AC8" />
    <path d="M 160 -100 L 196 10" stroke="#5A7AA8" strokeWidth={8} />
  </g>
);

// ─── S68 · the eye ──────────────────────────────────────────────────────────
/** A big stylised eye. (x, y) = eye centre; gaze = iris offset in px; open 0..1 (lids); s = scale. */
export const BigEye: React.FC<{ x: number; y: number; s?: number; gaze: { x: number; y: number }; open: number; frame: number; id: string; reflect?: React.ReactNode }> = ({ x, y, s = 1, gaze, open, frame, id, reflect }) => {
  const W = 470, H = 230;
  const top = -H * open, bot = H * 0.78 * open;
  const almond = `M ${-W} 0 Q ${-W * 0.35} ${top * 1.25} 0 ${top} Q ${W * 0.45} ${top * 0.98} ${W} 0 Q ${W * 0.4} ${bot * 1.1} 0 ${bot} Q ${-W * 0.45} ${bot * 1.05} ${-W} 0 Z`;
  const ir = 150;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <clipPath id={`${id}-clip`}>
          <path d={almond} />
        </clipPath>
        <radialGradient id={`${id}-iris`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#3A2010" />
          <stop offset="0.45" stopColor="#7A4A24" />
          <stop offset="0.8" stopColor="#B07A3A" />
          <stop offset="1" stopColor="#4A2A14" />
        </radialGradient>
        <radialGradient id={`${id}-skin`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#F7C9A8" />
          <stop offset="0.62" stopColor="#F7C9A8" />
          <stop offset="0.82" stopColor="#F2BE9C" stopOpacity={0.7} />
          <stop offset="1" stopColor="#F2BE9C" stopOpacity={0} />
        </radialGradient>
        <radialGradient id={`${id}-white`} cx="0.5" cy="0.45" r="0.6">
          <stop offset="0.6" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#F2D8D8" />
        </radialGradient>
      </defs>
      {/* skin around the eye */}
      <ellipse cx={0} cy={-20} rx={W * 1.7} ry={H * 2.6} fill={`url(#${id}-skin)`} />
      {/* an arched, tapered auburn brow */}
      <path d={`M ${-W * 0.92} ${-H * 1.12} Q ${-W * 0.2} ${-H * 2.02} ${W * 0.86} ${-H * 1.42} Q ${W * 0.1} ${-H * 1.7} ${-W * 0.92} ${-H * 1.12} Z`} fill="#A8502E" />
      <path d={`M ${-W * 0.7} ${-H * 1.38} Q ${-W * 0.15} ${-H * 1.86} ${W * 0.5} ${-H * 1.58}`} stroke="#C8683E" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} />
      <path d={`M ${-W * 1.05} ${-10} Q 0 ${-H * 1.55} ${W * 1.05} ${-10}`} fill="none" stroke="#E8B090" strokeWidth={16} opacity={0.6} />
      {/* eyeball */}
      <path d={almond} fill={`url(#${id}-white)`} />
      <g clipPath={`url(#${id}-clip)`}>
        <g transform={`translate(${gaze.x} ${gaze.y})`}>
          <circle r={ir} fill={`url(#${id}-iris)`} />
          {Array.from({ length: 28 }, (_, i) => {
            const a = (i / 28) * Math.PI * 2;
            return <line key={i} x1={Math.cos(a) * 62} y1={Math.sin(a) * 62} x2={Math.cos(a) * (ir - 8)} y2={Math.sin(a) * (ir - 8)} stroke="#C8904A" strokeWidth={3} opacity={0.35} />;
          })}
          <circle r={58} fill="#0E0806" />
          {reflect}
          <ellipse cx={-52} cy={-56} rx={30} ry={22} fill="#FFFFFF" opacity={0.85} />
          <circle cx={46} cy={40} r={10} fill="#FFFFFF" opacity={0.5} />
        </g>
        {/* upper-lid shadow */}
        <path d={`M ${-W} 0 Q ${-W * 0.35} ${top * 1.25} 0 ${top} Q ${W * 0.45} ${top * 0.98} ${W} 0 L ${W} ${top * 0.5} Q 0 ${top * 0.55} ${-W} ${top * 0.5} Z`} fill="#C08070" opacity={0.25} />
      </g>
      {/* lid lines + lashes */}
      <path d={`M ${-W} 0 Q ${-W * 0.35} ${top * 1.25} 0 ${top} Q ${W * 0.45} ${top * 0.98} ${W} 0`} fill="none" stroke="#3A1A10" strokeWidth={14} strokeLinecap="round" />
      {Array.from({ length: 9 }, (_, i) => {
        const t = (i + 1) / 10;
        const px = -W + 2 * W * t;
        const py = top * (1 - (2 * t - 1) ** 2) * 1.05;
        const ang = -90 + (t - 0.5) * 70;
        const a = (ang * Math.PI) / 180;
        return <path key={i} d={`M ${px} ${py} q ${Math.cos(a) * 20} ${Math.sin(a) * 26} ${Math.cos(a) * 46 + 14} ${Math.sin(a) * 40}`} fill="none" stroke="#3A1A10" strokeWidth={8} strokeLinecap="round" opacity={open > 0.15 ? 1 : 0.6} />;
      })}
      <path d={`M ${-W * 0.95} 6 Q ${-W * 0.4} ${bot * 1.1} 0 ${bot} Q ${W * 0.45} ${bot * 1.05} ${W * 0.95} 6`} fill="none" stroke="#D89A80" strokeWidth={7} strokeLinecap="round" opacity={0.8} />
      <circle cx={-W + 36} cy={4} r={14} fill="#E89A9A" opacity={0.7 * open} />
      {frame < 0 ? null : null}
    </g>
  );
};

// ─── S69 · the end card ─────────────────────────────────────────────────────
/** the next-video frame (16:9, screen coords) — kept clear for end-screen elements */
export const END_FRAME = { x: 1040, y: 250, w: 780, h: 439 };
export const endFramePath = (k = 1) => {
  const { x, y, w, h } = END_FRAME;
  const cx = x + w / 2, cy = y + h / 2;
  const hw = (w / 2) * k, hh = (h / 2) * k, r = 30 * k;
  const x0 = cx - hw, x1 = cx + hw, y0 = cy - hh, y1 = cy + hh;
  return `M ${x0 + r} ${y0} L ${x1 - r} ${y0} Q ${x1} ${y0} ${x1} ${y0 + r} L ${x1} ${y1 - r} Q ${x1} ${y1} ${x1 - r} ${y1} L ${x0 + r} ${y1} Q ${x0} ${y1} ${x0} ${y1 - r} L ${x0} ${y0 + r} Q ${x0} ${y0} ${x0 + r} ${y0} Z`;
};
/** a circle path (for match-morphs) */
export const circlePath = (cx: number, cy: number, r: number) => `M ${cx - r} ${cy} A ${r} ${r} 0 1 0 ${cx + r} ${cy} A ${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
/** an axis-aligned rect path (for match-morphs) */
export const rectPath = (x0: number, y0: number, x1: number, y1: number, r = 12) =>
  `M ${x0 + r} ${y0} L ${x1 - r} ${y0} Q ${x1} ${y0} ${x1} ${y0 + r} L ${x1} ${y1 - r} Q ${x1} ${y1} ${x1 - r} ${y1} L ${x0 + r} ${y1} Q ${x0} ${y1} ${x0} ${y1 - r} L ${x0} ${y0 + r} Q ${x0} ${y0} ${x0 + r} ${y0} Z`;

// ─── her whiteboard as Part 16 left it (S63): four crossed off, three still warm, three lessons ─────────────
const CROSSED_AFTER = [3, 1, 6, 0];
const WARM_AFTER = [2, 4, 5];
const NOTES_AFTER = [
  { text: ["dust can", "fake a glow"], x: 700, y: 196, rot: -4, c: "#FFE36A" },
  { text: ["galaxies hide", "behind stars"], x: 860, y: 236, rot: 3, c: "#7FF5EA" },
  { text: ["our heat", "is tiny"], x: 726, y: 360, rot: 2, c: "#FFB0D0" },
];
/** background-layer coords (same as LabWall) */
export const BoardAfterHunt: React.FC<{ frame: number }> = ({ frame }) => {
  const star = (i: number) => ({ x: WB.x + STARS[CIRCLED[i]].x * WB.w, y: WB.y + STARS[CIRCLED[i]].y * WB.h });
  return (
    <>
      <BoardIdeas rings={CIRCLED.map((_, i) => (CROSSED_AFTER.includes(i) ? 0.4 : 1))} bolt={1} q={1} frame={frame} />
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        {WARM_AFTER.map((i) => {
          const p = star(i);
          return <circle key={i} cx={p.x} cy={p.y} r={30 + 4 * Math.sin(frame / 9 + i)} fill="#FF9A3A" opacity={0.14} />;
        })}
        {CROSSED_AFTER.map((i) => {
          const p = star(i);
          const R = 20;
          return (
            <g key={i} stroke="#E0303A" strokeWidth={6} strokeLinecap="round">
              <line x1={p.x - R} y1={p.y - R} x2={p.x + R} y2={p.y + R} />
              <line x1={p.x + R} y1={p.y - R} x2={p.x - R} y2={p.y + R} />
            </g>
          );
        })}
        {NOTES_AFTER.map((n, i) => (
          <g key={i} transform={`translate(${n.x + 80} ${n.y + 60}) rotate(${n.rot})`}>
            <rect x={-84} y={-60} width={168} height={120} rx={6} fill="#120C34" opacity={0.35} transform="translate(5 7)" />
            <rect x={-84} y={-60} width={168} height={120} rx={6} fill={n.c} />
            <rect x={-84} y={-60} width={168} height={22} rx={6} fill="#FFFFFF" opacity={0.3} />
            <circle cx={0} cy={-50} r={7} fill="#E0303A" />
            {n.text.map((t, k) => (
              <text key={k} x={0} y={-4 + k * 34} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={25} fill="#2A0E44">{t}</text>
            ))}
          </g>
        ))}
      </svg>
    </>
  );
};

/** fold line of the copy: the left margin (with the word) is folded back behind the paper until it unfolds */
export const COPY_HINGE = 236;
/**
 * A fan-fold printout copy as she holds it. (x, y) = the top of the fold line, i.e. the left edge of the visible paper
 * while folded; `unfold` 0 = margin folded away behind (word hidden) → 1 = margin swung out to the left (word shown).
 */
export const PrintoutCopy: React.FC<{ x: number; y: number; s: number; unfold: number; id: string; rot?: number }> = ({ x, y, s, unfold, id, rot: r = 0 }) => {
  const r0 = SIG0 - 1, r1 = SIG0 + SIGNAL.length;
  const h = (r1 - r0) * ROW_H;
  const k = Math.max(0, Math.min(1, unfold));
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s}) translate(${-COPY_HINGE} 0)`}>
      <defs>
        <clipPath id={`${id}-main`}>
          <rect x={COPY_HINGE} y={-10} width={printoutWidth} height={h + 20} />
        </clipPath>
        <clipPath id={`${id}-margin`}>
          <rect x={-10} y={-10} width={COPY_HINGE + 10} height={h + 20} />
        </clipPath>
      </defs>
      <rect x={COPY_HINGE + 6} y={10} width={printoutWidth - COPY_HINGE} height={h} fill="#120C34" opacity={0.3} />
      <g clipPath={`url(#${id}-main)`}>
        <Printout r0={r0} r1={r1} id={`${id}-a`} circle={1} word={0} />
      </g>
      {k > 0.01 ? (
        <g transform={`translate(${COPY_HINGE} 0) scale(${k} 1) translate(${-COPY_HINGE} 0)`}>
          <g clipPath={`url(#${id}-margin)`}>
            <Printout r0={r0} r1={r1} id={`${id}-b`} circle={1} word={1} />
          </g>
          <rect x={0} y={0} width={COPY_HINGE} height={h} fill="#3A2E60" opacity={0.35 * (1 - k)} />
          <rect x={COPY_HINGE - 8} y={0} width={8} height={h} fill="#C9C2A8" opacity={0.7} />
        </g>
      ) : (
        <rect x={COPY_HINGE - 4} y={0} width={6} height={h} fill="#C9C2A8" opacity={0.8} />
      )}
    </g>
  );
};
export const copyHeight = (SIGNAL.length + 1) * ROW_H;
export const copyFoldedWidth = printoutWidth - COPY_HINGE;
