/**
 * Part 11 · S38 — the Hephaistos filter as a forged three-tier sieve tower: brass dishes with perforated floors, each
 * with a reject chute off one side, brass pillars, a closed outlet funnel at the bottom (opened in Part 12), and the
 * star pellets in their flavours (clean, dust-wrapped young, blurry, blended, noisy, tagged "boring"). Plain SVG,
 * world space, pure functions of the frame.
 */
import React from "react";
import { rand } from "../../../components/hybrid-kit";
import { FONT } from "./space";
import { starPath } from "./hephaistos";

export const TRAY = { x: 960, rx: 470, ry: 92, ys: [420, 1080, 1740] as number[] };
/** -1 = chute on the left, +1 = on the right */
export const CHUTE_SIDE = [-1, 1, -1];
export const chuteEnd = (i: number) => ({ x: TRAY.x + CHUTE_SIDE[i] * (TRAY.rx + 400), y: TRAY.ys[i] + 330 });
export const chuteTop = (i: number) => ({ x: TRAY.x + CHUTE_SIDE[i] * (TRAY.rx + 16), y: TRAY.ys[i] + 18 });
export const OUTLET = { x: 960, y: 2100 };

const HOLES = (() => {
  const out: { x: number; y: number }[] = [];
  for (let r = -4; r <= 4; r++)
    for (let c = -13; c <= 13; c++) {
      const x = c * 34 + (r % 2 ? 17 : 0);
      const y = r * 17;
      if ((x / (TRAY.rx - 24)) ** 2 + (y / (TRAY.ry - 10)) ** 2 < 1) out.push({ x, y });
    }
  return out;
})();

/** the dish's underside (drawn first) and its perforated floor */
export const TrayBody: React.FC<{ i: number }> = ({ i }) => {
  const { x, rx, ry } = TRAY;
  const y = TRAY.ys[i];
  return (
    <g>
      <path d={`M ${x - rx - 30} ${y} A ${rx + 30} ${ry + 70} 0 0 0 ${x + rx + 30} ${y} Z`} fill="#6A3414" />
      <path d={`M ${x - rx - 30} ${y} A ${rx + 30} ${ry + 70} 0 0 0 ${x - rx * 0.4} ${y + ry + 62}`} stroke="#8A4A1E" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.8} />
      <ellipse cx={x} cy={y} rx={rx + 30} ry={ry + 22} fill="#9A5A22" />
      <ellipse cx={x} cy={y + 2} rx={rx} ry={ry} fill={`url(#sv-floor)`} />
      {HOLES.map((h, k) => (
        <ellipse key={k} cx={x + h.x} cy={y + h.y} rx={7} ry={3.6} fill="#3A1406" opacity={0.85} />
      ))}
    </g>
  );
};
/** the front lip band + number plate (drawn over the stars) */
export const TrayLip: React.FC<{ i: number }> = ({ i }) => {
  const { x, rx, ry } = TRAY;
  const y = TRAY.ys[i];
  return (
    <g>
      <path d={`M ${x - rx - 30} ${y} A ${rx + 30} ${ry + 22} 0 0 0 ${x + rx + 30} ${y} L ${x + rx} ${y + 2} A ${rx} ${ry} 0 0 1 ${x - rx} ${y + 2} Z`} fill="#C8803A" />
      <path d={`M ${x - rx - 20} ${y + 24} A ${rx + 26} ${ry + 16} 0 0 0 ${x - rx * 0.2} ${y + ry + 20}`} stroke="#FFD08A" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
      <circle cx={x} cy={y + ry + 14} r={26} fill="#6A3414" />
      <text x={x} y={y + ry + 25} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#FFE0A0">
        {i + 1}
      </text>
    </g>
  );
};

export const Chute: React.FC<{ i: number }> = ({ i }) => {
  const a = chuteTop(i);
  const b = chuteEnd(i);
  return (
    <g>
      <line x1={a.x} y1={a.y + 14} x2={b.x} y2={b.y + 14} stroke="#5A2A10" strokeWidth={96} strokeLinecap="round" />
      <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#B8702E" strokeWidth={84} strokeLinecap="round" />
      <line x1={a.x} y1={a.y - 30} x2={b.x} y2={b.y - 30} stroke="#FFD08A" strokeWidth={8} strokeLinecap="round" opacity={0.6} />
    </g>
  );
};

export const Pillars: React.FC = () => (
  <g>
    {[-1, 1].map((s) => {
      const px = TRAY.x + s * (TRAY.rx + 70);
      return (
        <g key={s}>
          <rect x={px - 22} y={-900} width={44} height={3200} rx={22} fill="#5A2A14" />
          <rect x={px - 22} y={-900} width={14} height={3200} rx={7} fill="#8A4A1E" />
          {TRAY.ys.map((y) => (
            <rect key={y} x={px - (s > 0 ? 78 : -34) - 0} y={y - 16} width={44} height={32} rx={10} fill="#8A4A1E" />
          ))}
        </g>
      );
    })}
  </g>
);

/** the funnel under the last dish; `open` 0..1 swings its hatch down (Part 12) and lights the mouth */
export const Outlet: React.FC<{ frame: number; open?: number }> = ({ frame, open = 0 }) => {
  const { x, y } = OUTLET;
  const top = TRAY.ys[2] + 70;
  return (
    <g>
      <path d={`M ${x - 360} ${top} L ${x + 360} ${top} L ${x + 70} ${y - 30} L ${x - 70} ${y - 30} Z`} fill="#7A4018" />
      <path d={`M ${x - 360} ${top} L ${x - 300} ${top} L ${x - 50} ${y - 30} L ${x - 70} ${y - 30} Z`} fill="#A8642A" />
      <rect x={x - 90} y={y - 40} width={180} height={60} rx={20} fill="#5A2A10" />
      <ellipse cx={x} cy={y + 18} rx={80} ry={18} fill="#2A0E06" />
      <ellipse cx={x} cy={y + 18} rx={80} ry={18} fill="none" stroke="#FFB04A" strokeWidth={4} opacity={0.35 + 0.25 * Math.sin(frame / 12)} />
      {open > 0.001 ? (
        <g>
          <ellipse cx={x} cy={y + 18} rx={74} ry={15} fill="#FFE9A6" opacity={Math.min(1, open) * (0.75 + 0.2 * Math.sin(frame / 5))} />
          <ellipse cx={x} cy={y + 30} rx={130 * Math.min(1, open)} ry={60 * Math.min(1, open)} fill="#FFC56A" opacity={0.22 * Math.min(1, open)} />
          {/* the hatch lid, hinged at its left edge, swinging down */}
          <g transform={`rotate(${78 * open} ${x - 80} ${y + 18})`}>
            <rect x={x - 82} y={y + 10} width={164} height={18} rx={9} fill="#A8642A" />
            <rect x={x - 82} y={y + 10} width={164} height={6} rx={3} fill="#FFD08A" opacity={0.6} />
          </g>
        </g>
      ) : null}
    </g>
  );
};

export type Kind = "clean" | "young" | "blurry" | "blended" | "noisy" | "boring";

/** one star pellet; `hi` 0..1 highlight (it is being picked out); `tag` 0..1 the "boring" tag */
export const Pellet: React.FC<{ x: number; y: number; kind: Kind; hi: number; tag: number; tagText?: string; tagSide?: number; tagLift?: number; frame: number; k: number; s?: number }> = ({ x, y, kind, hi, tag, tagText = "", tagSide = 1, tagLift = 0, frame, k, s = 1 }) => {
  const R = 19 * s * (1 + 0.5 * Math.min(1, hi));
  const tw = 0.8 + 0.2 * Math.sin(frame / 8 + k * 1.9);
  const jx = kind === "noisy" ? 6 * Math.sin(frame * 2.7 + k) : 0;
  const jy = kind === "noisy" ? 6 * Math.cos(frame * 3.1 + k * 2) : 0;
  const cx = x + jx, cy = y + jy;
  return (
    <g>
      {hi > 0.01 ? (
        <g opacity={Math.min(1, hi)}>
          <circle cx={cx} cy={cy} r={R * 2.4} fill="#FF6A2A" opacity={0.35} />
          <circle cx={cx} cy={cy} r={R * 2.4} fill="none" stroke="#FF8A3A" strokeWidth={6} opacity={0.7 + 0.3 * Math.sin(frame / 4)} />
        </g>
      ) : null}
      {kind === "young" ? (
        <g>
          <circle cx={cx} cy={cy} r={R * (1.9 + 0.4 * hi)} fill="#B88A6A" opacity={0.55} />
          {Array.from({ length: 9 }, (_, j) => {
            const a = j * 0.7 + frame / 40;
            const d = R * (1.3 + 0.5 * rand(`pc${k}-${j}`));
            return <circle key={j} cx={cx + Math.cos(a) * d} cy={cy + Math.sin(a) * d} r={4} fill="#E8CFA8" opacity={0.8} />;
          })}
        </g>
      ) : null}
      <circle cx={cx} cy={cy} r={R * 1.5} fill="#FFE9A6" opacity={0.22 * tw} />
      {kind === "blended" ? (
        <g>
          <path d={starPath(cx - 12 * s, cy + 3, R)} fill="#FFF3C8" opacity={0.8} />
          <path d={starPath(cx + 12 * s, cy - 3, R * 0.9)} fill="#FFD0A0" opacity={0.8} />
        </g>
      ) : (
        <path d={starPath(cx, cy, R)} fill={kind === "young" ? "#FFE0B0" : "#FFF3C8"} opacity={tw} filter={kind === "blurry" ? "url(#sv-blur)" : undefined} />
      )}
      {kind === "noisy" ? <circle cx={cx} cy={cy} r={R * 1.7} fill="none" stroke="#FFF3C8" strokeWidth={3} strokeDasharray="3 7" strokeDashoffset={frame * 3} opacity={0.7} /> : null}
      {tag > 0.01 ? (
        <g transform={`translate(${cx + 10 * tagSide} ${cy - 14 - tagLift}) scale(${tag})`}>
          <line x1={0} y1={tagLift} x2={30 * tagSide} y2={-44} stroke="#C8B8A8" strokeWidth={3} />
          <rect x={tagSide > 0 ? 0 : -(tagText.length * 17 + 30)} y={-82} width={tagText.length * 17 + 30} height={40} rx={12} fill="#C8C0D0" />
          <text x={tagSide > 0 ? 15 : -(tagText.length * 17 + 15)} y={-53} fontFamily={FONT} fontWeight={900} fontSize={24} fill="#5A5068">
            {tagText}
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** svg defs the tower needs (floor gradient, blur filter) */
export const SieveDefs: React.FC = () => (
  <defs>
    <radialGradient id="sv-floor" cx="0.45" cy="0.35" r="0.8">
      <stop offset="0" stopColor="#B8702E" />
      <stop offset="1" stopColor="#6A3414" />
    </radialGradient>
    <filter id="sv-blur" x="-1" y="-1" width="3" height="3">
      <feGaussianBlur stdDeviation="6" />
    </filter>
  </defs>
);

