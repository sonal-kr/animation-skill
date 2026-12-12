/**
 * S54 set: a port's container X-ray hall at night. A tall steel shed (corrugated teal walls, roof trusses, sodium
 * lamps), open doors at both ends onto the rain, a rail conveyor carrying shipping containers through a hazard-striped
 * X-ray gantry. Inside the gantry window the steel skin turns transparent and shows what each container carries, in
 * X-ray tones; every chip inside glows EUV violet.
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";
import { FONT } from "./cine";

/* Contents are generic (server racks, boxed phones, an unmarked missile); container codes are made-up numbers. */

export const FLOOR_Y = 830;
export const CONT = { w: 700, h: 300, pitch: 740 };
/** the gantry's inner window */
export const WIN = { x0: 610, x1: 1310, y0: 470, y1: 840 };
export const XRAY = { line: "#BFF4FF", fill: "#5FA8D8", deep: "#0A1A34", chip: "#B46BFF" };

export const ScanHall: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs>
      <linearGradient id="sh-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0A1C22" />
        <stop offset="0.75" stopColor="#163038" />
        <stop offset="1" stopColor="#1C3A40" />
      </linearGradient>
      <linearGradient id="sh-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2A2E30" />
        <stop offset="1" stopColor="#0C0E10" />
      </linearGradient>
      <linearGradient id="sh-door" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#061016" />
        <stop offset="1" stopColor="#14303A" />
      </linearGradient>
    </defs>
    <rect x={-700} y={-500} width={3400} height={FLOOR_Y + 500} fill="url(#sh-wall)" />
    {/* corrugated wall ribs */}
    {Array.from({ length: 120 }, (_, i) => <rect key={i} x={-700 + i * 28} y={-500} width={9} height={FLOOR_Y + 500} fill="#081418" opacity={0.35} />)}
    {/* open doors at both ends, rain beyond */}
    {[-560, 2080].map((x, i) => (
      <g key={i}>
        <rect x={x} y={250} width={400} height={FLOOR_Y - 250} fill="url(#sh-door)" />
        {Array.from({ length: 34 }, (_, k) => {
          const rx = x + rand(`shd${i}${k}`) * 400;
          const ry = 250 + ((rand(`shdy${i}${k}`) * 600 + t * 26) % 600);
          return <line key={k} x1={rx} y1={ry} x2={rx - 6} y2={ry + 30} stroke="#9FD8E8" strokeWidth={2} opacity={0.3} />;
        })}
        <rect x={x - 20} y={236} width={440} height={18} fill="#2A3A40" />
        <rect x={x - 20} y={236} width={18} height={FLOOR_Y - 236} fill="#2A3A40" />
        <rect x={x + 402} y={236} width={18} height={FLOOR_Y - 236} fill="#2A3A40" />
      </g>
    ))}
    {/* roof trusses */}
    {[-400, 200, 800, 1400, 2000].map((x) => (
      <g key={x} opacity={0.9}>
        <path d={`M ${x - 300} 40 L ${x} -60 L ${x + 300} 40`} fill="none" stroke="#0C1A1E" strokeWidth={16} />
        <line x1={x - 300} y1={40} x2={x + 300} y2={40} stroke="#0C1A1E" strokeWidth={14} />
        {[-200, -100, 0, 100, 200].map((d) => <line key={d} x1={x + d} y1={40} x2={x + d * 0.5} y2={-60 + Math.abs(d) * 0.33} stroke="#0C1A1E" strokeWidth={6} />)}
      </g>
    ))}
    {/* sodium lamps + cones */}
    {[-100, 500, 1420, 2020].map((x, i) => (
      <g key={x}>
        <line x1={x} y1={40} x2={x} y2={110} stroke="#0C1A1E" strokeWidth={5} />
        <path d={`M ${x - 40} 128 L ${x + 40} 128 L ${x + 24} 106 L ${x - 24} 106 Z`} fill="#1E2A2E" />
        <ellipse cx={x} cy={130} rx={30} ry={7} fill="#FFD08A" />
        <path d={`M ${x - 30} 130 L ${x - 330} ${FLOOR_Y} L ${x + 330} ${FLOOR_Y} L ${x + 30} 130 Z`} fill="#FFB860" opacity={0.06 + 0.01 * Math.sin(t * 0.07 + i)} style={{ filter: "blur(10px)" }} />
        <ellipse cx={x} cy={FLOOR_Y + 40} rx={300} ry={40} fill="#FFB860" opacity={0.08} style={{ filter: "blur(14px)" }} />
      </g>
    ))}
    {/* floor + yellow safety lines */}
    <rect x={-700} y={FLOOR_Y} width={3400} height={600} fill="url(#sh-floor)" />
    <rect x={-700} y={FLOOR_Y + 96} width={3400} height={8} fill="#E8B830" opacity={0.55} />
    <rect x={-700} y={FLOOR_Y + 210} width={3400} height={10} fill="#E8B830" opacity={0.35} />
  </g>
);

/** the conveyor rails + rollers under the containers */
export const Conveyor: React.FC<{ roll: number }> = ({ roll }) => (
  <g>
    <rect x={-700} y={FLOOR_Y - 10} width={3400} height={40} fill="#20262A" />
    <rect x={-700} y={FLOOR_Y - 10} width={3400} height={6} fill="#5A666C" />
    {Array.from({ length: 70 }, (_, i) => {
      const x = -700 + i * 50;
      return (
        <g key={i}>
          <circle cx={x} cy={FLOOR_Y + 10} r={12} fill="#30383C" />
          <line x1={x + Math.cos(roll + i) * 10} y1={FLOOR_Y + 10 + Math.sin(roll + i) * 10} x2={x - Math.cos(roll + i) * 10} y2={FLOOR_Y + 10 - Math.sin(roll + i) * 10} stroke="#7A868C" strokeWidth={3} />
        </g>
      );
    })}
  </g>
);

/** a shipping container seen side-on; (x, y) = centre of its bottom edge */
export const Container: React.FC<{ x: number; y: number; color: string; code: string }> = ({ x, y, color, code }) => {
  const { w, h } = CONT;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={4} rx={w * 0.52} ry={12} fill="#000" opacity={0.4} style={{ filter: "blur(5px)" }} />
      <rect x={-w / 2} y={-h} width={w} height={h} rx={6} fill={color} />
      {Array.from({ length: 23 }, (_, i) => (
        <rect key={i} x={-w / 2 + 22 + i * 29} y={-h + 18} width={13} height={h - 36} fill="#000" opacity={0.16} />
      ))}
      {Array.from({ length: 23 }, (_, i) => (
        <rect key={i} x={-w / 2 + 22 + i * 29} y={-h + 18} width={4} height={h - 36} fill="#FFF" opacity={0.1} />
      ))}
      <rect x={-w / 2} y={-h} width={w} height={18} fill="#000" opacity={0.25} />
      <rect x={-w / 2} y={-18} width={w} height={18} fill="#000" opacity={0.3} />
      {[-w / 2, w / 2 - 26].map((cx, i) => (
        <g key={i}>
          <rect x={cx} y={-h} width={26} height={26} fill="#1A1A1A" opacity={0.7} />
          <rect x={cx} y={-26} width={26} height={26} fill="#1A1A1A" opacity={0.7} />
        </g>
      ))}
      <text x={-w / 2 + 44} y={-h + 58} fontFamily={FONT} fontWeight={900} fontSize={30} letterSpacing={3} fill="#F2F2EA" opacity={0.8}>{code}</text>
      <rect x={-w / 2} y={-h} width={w} height={4} fill="#FFFFFF" opacity={0.25} />
    </g>
  );
};

const Chip: React.FC<{ x: number; y: number; w: number; h: number; on: number; t: number; seed: number }> = ({ x, y, w, h, on, t, seed }) => {
  if (on <= 0.01) return <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={2} fill="none" stroke={XRAY.line} strokeWidth={1.5} opacity={0.5} />;
  const pulse = 0.75 + 0.25 * Math.sin(t * 0.2 + seed);
  return (
    <g>
      <rect x={x - w * 1.6} y={y - h * 1.6} width={w * 3.2} height={h * 3.2} rx={w} fill={XRAY.chip} opacity={0.35 * on * pulse} style={{ filter: "blur(6px)" }} />
      <rect x={x - (w / 2) * on} y={y - (h / 2) * on} width={w * on} height={h * on} rx={2} fill="#E9D6FF" />
      <rect x={x - (w / 2) * on} y={y - (h / 2) * on} width={w * on} height={h * on} rx={2} fill="none" stroke={XRAY.chip} strokeWidth={2} />
    </g>
  );
};

/** X-ray view of a container's contents; kind 0 = AI servers, 1 = smartphones, 2 = a missile. `chips` 0..1 pops the
 *  chips in, staggered. Local coords: (x, y) = container bottom centre. */
export const XrayContents: React.FC<{ x: number; y: number; kind: 0 | 1 | 2; chips: number; t: number }> = ({ x, y, kind, chips, t }) => {
  const { w, h } = CONT;
  const st = { fill: rgba(XRAY.fill, 0.22), stroke: XRAY.line, strokeWidth: 2.5, strokeOpacity: 0.85 } as const;
  const pop = (i: number, n: number) => Math.max(0, Math.min(1, chips * (n + 3) - i));
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-h} width={w} height={h} fill={XRAY.deep} opacity={0.92} />
      {/* container frame in x-ray */}
      <rect x={-w / 2 + 4} y={-h + 4} width={w - 8} height={h - 8} fill="none" stroke={XRAY.line} strokeWidth={3} opacity={0.5} />
      {kind === 0 ? (
        <g>
          {[-255, -85, 85, 255].map((cx, r) => (
            <g key={r}>
              <rect x={cx - 70} y={-h + 34} width={140} height={h - 50} rx={6} {...st} />
              {Array.from({ length: 9 }, (_, b) => (
                <g key={b}>
                  <rect x={cx - 60} y={-h + 46 + b * 26} width={120} height={20} rx={3} fill={rgba(XRAY.line, 0.12)} stroke={XRAY.line} strokeWidth={1.2} strokeOpacity={0.6} />
                  <Chip x={cx - 18} y={-h + 56 + b * 26} w={18} h={12} on={pop(r * 9 + b, 36)} t={t} seed={r * 9 + b} />
                  <Chip x={cx + 18} y={-h + 56 + b * 26} w={18} h={12} on={pop(r * 9 + b + 1, 36)} t={t} seed={r * 9 + b + 3} />
                </g>
              ))}
            </g>
          ))}
        </g>
      ) : kind === 1 ? (
        <g>
          {Array.from({ length: 24 }, (_, i) => {
            const c = i % 8, r = Math.floor(i / 8);
            const bx = -w / 2 + 34 + c * 80, by = -h + 30 + r * 86;
            return (
              <g key={i}>
                <rect x={bx} y={by} width={72} height={78} rx={4} fill={rgba(XRAY.line, 0.08)} stroke={XRAY.line} strokeWidth={1.4} strokeOpacity={0.5} />
                <rect x={bx + 20} y={by + 8} width={32} height={62} rx={7} {...st} strokeWidth={2} />
                <Chip x={bx + 36} y={by + 30} w={12} h={10} on={pop(i, 24)} t={t} seed={i} />
              </g>
            );
          })}
        </g>
      ) : (
        <g>
          {/* cradle */}
          {[-200, 120].map((cx) => <path key={cx} d={`M ${cx - 50} -16 L ${cx - 30} -96 L ${cx + 30} -96 L ${cx + 50} -16 Z`} {...st} />)}
          {/* missile body, nose, fins */}
          <rect x={-300} y={-196} width={520} height={92} rx={14} {...st} />
          <path d="M 220 -196 C 290 -190 330 -165 338 -150 C 330 -135 290 -110 220 -104 Z" {...st} />
          <path d="M -300 -196 L -340 -236 L -260 -196 Z M -300 -104 L -340 -64 L -260 -104 Z" {...st} />
          <path d="M -40 -196 L -10 -224 L 30 -196 Z M -40 -104 L -10 -76 L 30 -104 Z" {...st} />
          {/* sections */}
          {[-180, 40, 150].map((sx) => <line key={sx} x1={sx} y1={-196} x2={sx} y2={-104} stroke={XRAY.line} strokeWidth={2} opacity={0.6} />)}
          {/* guidance electronics */}
          <rect x={156} y={-184} width={56} height={68} rx={4} fill={rgba(XRAY.line, 0.12)} stroke={XRAY.line} strokeWidth={1.5} />
          <Chip x={184} y={-166} w={24} h={18} on={pop(0, 3)} t={t} seed={1} />
          <Chip x={184} y={-134} w={16} h={12} on={pop(1, 3)} t={t} seed={2} />
          {/* fuel / warhead hatching */}
          {Array.from({ length: 8 }, (_, i) => <line key={i} x1={-170 + i * 26} y1={-190} x2={-150 + i * 26} y2={-110} stroke={XRAY.line} strokeWidth={1} opacity={0.3} />)}
        </g>
      )}
    </g>
  );
};
/** the missile container's main guidance chip, container-local */
export const MISSILE_CHIP = { x: 184, y: -166, w: 24, h: 18 };

/** the X-ray gantry. `scan` = x of the sweep line (or null), `beacon` running phase, `lit` 0..1 power */
export const Gantry: React.FC<{ scan: number | null; beacon: number; lit: number }> = ({ scan, beacon, lit }) => {
  const legW = 74;
  const stripes = (x: number, y: number, w: number, hh: number, id: string) => (
    <g>
      <defs>
        <pattern id={`gs-${id}`} width={56} height={56} patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
          <rect width={56} height={56} fill="#E8B830" />
          <rect width={26} height={56} fill="#16181C" />
        </pattern>
      </defs>
      <rect x={x} y={y} width={w} height={hh} rx={8} fill={`url(#gs-${id})`} />
      <rect x={x} y={y} width={6} height={hh} fill="#FFFFFF" opacity={0.22} />
      <rect x={x + w - 10} y={y} width={10} height={hh} fill="#000" opacity={0.25} />
    </g>
  );
  const bOn = 0.5 + 0.5 * Math.sin(beacon);
  return (
    <g>
      {/* window glow (lit by the scanner) */}
      <rect x={WIN.x0} y={WIN.y0} width={WIN.x1 - WIN.x0} height={WIN.y1 - WIN.y0} fill="#5BE0FF" opacity={0.05 * lit} />
      {stripes(WIN.x0 - legW, WIN.y0 - 110, legW, WIN.y1 - WIN.y0 + 110, "l")}
      {stripes(WIN.x1, WIN.y0 - 110, legW, WIN.y1 - WIN.y0 + 110, "r")}
      <rect x={WIN.x0 - legW - 20} y={WIN.y0 - 150} width={WIN.x1 - WIN.x0 + legW * 2 + 40} height={96} rx={14} fill="#2A3036" />
      <rect x={WIN.x0 - legW - 20} y={WIN.y0 - 150} width={WIN.x1 - WIN.x0 + legW * 2 + 40} height={8} rx={4} fill="#6A767C" />
      {/* lit sign */}
      <rect x={810} y={WIN.y0 - 132} width={300} height={60} rx={10} fill="#0A1A22" />
      <rect x={810} y={WIN.y0 - 132} width={300} height={60} rx={10} fill="none" stroke="#5BE0FF" strokeWidth={3} opacity={0.4 + 0.6 * lit} />
      <text x={960} y={WIN.y0 - 89} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} letterSpacing={6} fill="#BFF4FF" opacity={0.3 + 0.7 * lit}>X-RAY SCAN</text>
      {/* beacon */}
      <rect x={WIN.x1 + 10} y={WIN.y0 - 188} width={40} height={38} rx={10} fill="#5A1010" />
      <circle cx={WIN.x1 + 30} cy={WIN.y0 - 172} r={14} fill="#FF3A2A" opacity={lit * (0.4 + 0.6 * bOn)} />
      <circle cx={WIN.x1 + 30} cy={WIN.y0 - 172} r={60} fill="#FF3A2A" opacity={lit * 0.18 * bOn} style={{ filter: "blur(10px)" }} />
      {/* sweep line */}
      {scan !== null ? (
        <g>
          <rect x={scan - 30} y={WIN.y0} width={60} height={WIN.y1 - WIN.y0} fill="#5BE0FF" opacity={0.18} style={{ filter: "blur(10px)" }} />
          <rect x={scan - 2} y={WIN.y0} width={4} height={WIN.y1 - WIN.y0} fill="#E6FDFF" />
        </g>
      ) : null}
    </g>
  );
};
