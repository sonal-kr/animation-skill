/**
 * The private dining room for S44 ("the bill was so big… ASML's own customers chipped in"). A long walnut table seen
 * from the host's end, one-point perspective: P(X, Y, Z) maps table space (X across, Y up, Z away from the camera,
 * table top at Y = 0) to the 1920×1080 world. Place cards carry plain-text names.
 *
 *   DiningRoom      back wall (night window, panelling), side walls with sconces, floor, chandelier glow
 *   DiningTable     walnut top, linen runner, front apron
 *   Candle, Plate, PlaceCard, HighChair, Tray, BillFolder, Receipt, CoinStack
 */
import React from "react";
import { rgba, mix, shade, light } from "../../../components/hybrid-kit";
import { FONT } from "./cine";

export type Pt = { x: number; y: number };
const F = 900, HC = 700, HY = 120;
/** table space → world px; `s` = scale at that depth, `k` = foreshortening of a flat (horizontal) shape */
export function P(X: number, Y: number, Z: number) {
  return { x: 960 + (X * F) / Z, y: HY + ((HC - Y) * F) / Z, s: F / Z, k: HC / Z };
}
const pts = (a: { x: number; y: number }[]) => a.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
/** a flat quad on the table plane */
const flat = (x0: number, x1: number, z0: number, z1: number, y = 0) => pts([P(x0, y, z0), P(x1, y, z0), P(x1, y, z1), P(x0, y, z1)]);

export const TABLE = { x: 470, z0: 720, z1: 2200 };
export const SEATS = {
  intel: { X: -340, Z: 1380 },
  tsmc: { X: 340, Z: 1380 },
  samsung: { X: 0, Z: 2060 },
  asml: { X: 0, Z: 780 },
};
export const TRAY = { X: 0, Z: 1170, R: 170 };

const WALL = { z: 2900, x: 1150, top: 1100, floor: -300 };

export const DiningRoom: React.FC<{ t: number; city: number }> = ({ t, city }) => {
  const bl = P(-WALL.x, WALL.floor, WALL.z), br = P(WALL.x, WALL.floor, WALL.z);
  const tl = P(-WALL.x, WALL.top, WALL.z), tr = P(WALL.x, WALL.top, WALL.z);
  // window on the back wall
  const w0 = P(-520, 120, WALL.z), w1 = P(520, 860, WALL.z);
  return (
    <g>
      <defs>
        <linearGradient id="dr-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2A1220" />
          <stop offset="1" stopColor="#4A2030" />
        </linearGradient>
        <linearGradient id="dr-side-l" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1A0A16" />
          <stop offset="1" stopColor="#3A1826" />
        </linearGradient>
        <linearGradient id="dr-side-r" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#1A0A16" />
          <stop offset="1" stopColor="#3A1826" />
        </linearGradient>
        <linearGradient id="dr-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2C1410" />
          <stop offset="1" stopColor="#120608" />
        </linearGradient>
        <linearGradient id="dr-night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0C0A30" />
          <stop offset="1" stopColor="#2A1850" />
        </linearGradient>
        <radialGradient id="dr-chand">
          <stop offset="0" stopColor="#FFE2A8" stopOpacity="0.55" />
          <stop offset="1" stopColor="#FFB060" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* side walls + ceiling + floor (trapezoids to the screen edges) */}
      <polygon points={`-400,-300 ${tl.x},${tl.y} ${bl.x},${bl.y} -400,1500`} fill="url(#dr-side-l)" />
      <polygon points={`2320,-300 ${tr.x},${tr.y} ${br.x},${br.y} 2320,1500`} fill="url(#dr-side-r)" />
      <polygon points={`-400,-300 2320,-300 ${tr.x},${tr.y} ${tl.x},${tl.y}`} fill="#160810" />
      <polygon points={`${bl.x},${bl.y} ${br.x},${br.y} 2320,1500 -400,1500`} fill="url(#dr-floor)" />
      {/* side panelling: vertical lines receding */}
      {[1050, 1300, 1600, 1950, 2400].map((z, i) => {
        const a = P(-WALL.x, WALL.floor, z), b = P(-WALL.x, 820, z);
        const c = P(WALL.x, WALL.floor, z), d = P(WALL.x, 820, z);
        return (
          <g key={i} opacity={0.5}>
            <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#5A2A36" strokeWidth={6 * a.s} strokeLinecap="round" />
            <line x1={c.x} y1={c.y} x2={d.x} y2={d.y} stroke="#5A2A36" strokeWidth={6 * c.s} strokeLinecap="round" />
          </g>
        );
      })}
      {/* dado rail */}
      {[-1, 1].map((sd) => {
        const a = P(sd * WALL.x, 240, 700), b = P(sd * WALL.x, 240, WALL.z);
        return <line key={sd} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#7A3A3A" strokeWidth={8} opacity={0.6} />;
      })}
      {/* back wall */}
      <polygon points={pts([tl, tr, br, bl])} fill="url(#dr-back)" />
      {/* night window with the city */}
      <rect x={w0.x - 10} y={w1.y - 10} width={w1.x - w0.x + 20} height={w0.y - w1.y + 20} rx={8} fill="#5E2A30" />
      <rect x={w0.x} y={w1.y} width={w1.x - w0.x} height={w0.y - w1.y} rx={4} fill="url(#dr-night)" />
      {Array.from({ length: 14 }, (_, i) => {
        const bw = (w1.x - w0.x) / 14, h = 30 + ((i * 37) % 70);
        return <rect key={i} x={w0.x + i * bw} y={w0.y - h} width={bw - 3} height={h} fill="#1A1440" />;
      })}
      {Array.from({ length: 40 }, (_, i) => {
        const x = w0.x + ((i * 53) % Math.max(1, Math.round(w1.x - w0.x)));
        const y = w0.y - 6 - ((i * 29) % 60);
        return <rect key={i} x={x} y={y} width={3} height={3} fill="#FFD890" opacity={(0.35 + 0.5 * ((i * 7) % 3 === 0 ? 1 : 0.4)) * city} />;
      })}
      <line x1={(w0.x + w1.x) / 2} y1={w1.y} x2={(w0.x + w1.x) / 2} y2={w0.y} stroke="#5E2A30" strokeWidth={6} />
      {/* sconces */}
      {[-1, 1].map((sd) =>
        [1250, 2000].map((z) => {
          const p = P(sd * WALL.x, 520, z);
          const fl = 0.85 + 0.15 * Math.sin(t * 0.3 + z);
          return (
            <g key={`${sd}${z}`}>
              <circle cx={p.x} cy={p.y} r={180 * p.s} fill={rgba("#FFB45A", 0.16 * fl)} style={{ filter: "blur(18px)" }} />
              <circle cx={p.x} cy={p.y} r={60 * p.s} fill={rgba("#FFD890", 0.35 * fl)} style={{ filter: "blur(6px)" }} />
              <rect x={p.x - 9 * p.s} y={p.y - 20 * p.s} width={18 * p.s} height={40 * p.s} rx={6 * p.s} fill="#FFE8B8" />
            </g>
          );
        }),
      )}
      {/* chandelier glow */}
      {(() => {
        const c = P(0, 700, 1550);
        return (
          <g>
            <line x1={c.x} y1={-200} x2={c.x} y2={c.y - 40 * c.s} stroke="#6A3A2A" strokeWidth={5} />
            <circle cx={c.x} cy={c.y} r={520 * c.s} fill="url(#dr-chand)" />
            <path d={`M ${c.x - 170 * c.s} ${c.y} Q ${c.x} ${c.y + 70 * c.s} ${c.x + 170 * c.s} ${c.y}`} stroke="#C99A50" strokeWidth={10 * c.s} fill="none" strokeLinecap="round" />
            {[-170, -85, 0, 85, 170].map((dx, i) => (
              <g key={i}>
                <circle cx={c.x + dx * c.s} cy={c.y - 14 * c.s + Math.abs(dx) * -0.12 * c.s} r={18 * c.s} fill={rgba("#FFE2A8", 0.6)} />
                <circle cx={c.x + dx * c.s} cy={c.y - 14 * c.s + Math.abs(dx) * -0.12 * c.s} r={7 * c.s} fill="#FFF6E0" />
              </g>
            ))}
          </g>
        );
      })()}
    </g>
  );
};

export const DiningTable: React.FC = () => {
  const { x, z0, z1 } = TABLE;
  const nl = P(-x, 0, z0), nr = P(x, 0, z0);
  return (
    <g>
      <defs>
        <linearGradient id="dt-top" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#6A3418" />
          <stop offset="0.6" stopColor="#4A220E" />
          <stop offset="1" stopColor="#3A1A0C" />
        </linearGradient>
      </defs>
      {/* contact shadow on the floor */}
      <polygon points={flat(-x - 40, x + 40, z0 + 60, z1 + 80, -300)} fill="#0A0204" opacity={0.6} />
      <polygon points={flat(-x, x, z0, z1)} fill="url(#dt-top)" />
      {/* grain streaks */}
      {Array.from({ length: 9 }, (_, i) => {
        const X = -x + 60 + i * ((2 * x - 120) / 8);
        const a = P(X, 0, z0 + 10), b = P(X * 0.98, 0, z1 - 10);
        return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#7A4020" strokeWidth={3} opacity={0.25} />;
      })}
      {/* candle/chandelier sheen on the varnish */}
      <ellipse cx={960} cy={P(0, 0, 1500).y} rx={260} ry={60} fill="#FFC27A" opacity={0.12} />
      {/* linen runner */}
      <polygon points={flat(-110, 110, z0, z1)} fill="#E8DCC8" opacity={0.9} />
      <polygon points={flat(-110, -96, z0, z1)} fill="#C9A86A" opacity={0.7} />
      <polygon points={flat(96, 110, z0, z1)} fill="#C9A86A" opacity={0.7} />
      {/* front apron (the near edge faces the camera) */}
      <polygon points={`${nl.x},${nl.y} ${nr.x},${nr.y} ${nr.x},${nl.y + 60} ${nl.x},${nl.y + 60}`} fill="#2A1008" />
      <line x1={nl.x} y1={nl.y + 2} x2={nr.x} y2={nr.y + 2} stroke="#A0602A" strokeWidth={4} opacity={0.7} />
    </g>
  );
};

export const Candle: React.FC<{ X: number; Z: number; t: number; seed: number; gust?: number }> = ({ X, Z, t, seed, gust = 0 }) => {
  const b = P(X, 0, Z), top = P(X, 150, Z);
  const s = b.s;
  const fl = Math.sin(t * 0.9 + seed) * 0.5 + Math.sin(t * 2.3 + seed * 3) * 0.3;
  const lean = (fl * 3 + gust * 14) * s;
  return (
    <g>
      <ellipse cx={b.x} cy={b.y} rx={34 * s} ry={34 * s * b.k} fill="#B08A40" />
      <rect x={b.x - 8 * s} y={P(X, 60, Z).y} width={16 * s} height={b.y - P(X, 60, Z).y} fill="#C9A050" />
      <rect x={b.x - 11 * s} y={top.y} width={22 * s} height={P(X, 60, Z).y - top.y} rx={4 * s} fill="#F4EAD6" />
      <rect x={b.x - 11 * s} y={top.y} width={7 * s} height={P(X, 60, Z).y - top.y} rx={3 * s} fill="#FFFFFF" opacity={0.5} />
      <circle cx={top.x + lean} cy={top.y - 20 * s} r={90 * s * (1 + 0.06 * fl)} fill={rgba("#FFB050", 0.16)} />
      <ellipse cx={top.x + lean} cy={top.y - 16 * s} rx={8 * s} ry={(18 + 3 * fl) * s} fill="#FFCF6A" />
      <ellipse cx={top.x + lean * 0.7} cy={top.y - 12 * s} rx={4 * s} ry={9 * s} fill="#FFF6D8" />
    </g>
  );
};

export const Plate: React.FC<{ X: number; Z: number; jig?: number }> = ({ X, Z, jig = 0 }) => {
  const p = P(X, 0, Z);
  const rx = 78 * p.s, ry = rx * p.k;
  return (
    <g transform={`translate(0 ${-jig * 6 * p.s})`}>
      <ellipse cx={p.x + 4 * p.s} cy={p.y + 4 * p.s} rx={rx} ry={ry} fill="#1A0806" opacity={0.4} />
      <ellipse cx={p.x} cy={p.y} rx={rx} ry={ry} fill="#E6E2EE" />
      <ellipse cx={p.x} cy={p.y} rx={rx * 0.68} ry={ry * 0.68} fill="#F6F4FA" />
      <ellipse cx={p.x} cy={p.y} rx={rx * 0.86} ry={ry * 0.86} fill="none" stroke="#C9A050" strokeWidth={2.5 * p.s} />
      {/* cutlery */}
      <rect x={p.x - rx - 22 * p.s} y={p.y - ry * 0.8} width={7 * p.s} height={ry * 1.6} rx={3} fill="#C8CCD8" />
      <rect x={p.x + rx + 14 * p.s} y={p.y - ry * 0.8} width={7 * p.s} height={ry * 1.6} rx={3} fill="#C8CCD8" />
    </g>
  );
};

/** a tent card standing at a seat, turned to face the camera; `hi` lights it, `p` pops it */
export const PlaceCard: React.FC<{ X: number; Z: number; name: string; hi: number; color: string; p?: number }> = ({ X, Z, name, hi, color, p = 1 }) => {
  const b = P(X, 0, Z);
  const s = b.s * (0.9 + 0.1 * Math.min(1.08, p));
  const W = 30 + name.length * 34, H = 86;
  return (
    <g transform={`translate(${b.x} ${b.y}) scale(${s}) translate(${-W / 2} ${-H})`}>
      <rect x={6} y={H - 4} width={W} height={10} rx={5} fill="#1A0806" opacity={0.45} />
      {hi > 0.01 ? <rect x={-14} y={-14} width={W + 28} height={H + 28} rx={20} fill={rgba(color, 0.35 * hi)} style={{ filter: "blur(8px)" }} /> : null}
      <rect x={0} y={0} width={W} height={H} rx={10} fill={mix("#F8F2E4", color, 0.12 * hi)} />
      <rect x={0} y={0} width={W} height={12} rx={6} fill={mix("#D9C9A6", color, 0.6 * hi)} />
      <text x={W / 2} y={64} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={44} letterSpacing={3} fill={mix("#3A2418", color, 0.5 * hi)}>{name}</text>
    </g>
  );
};

/** a high-backed chair: side-on at a long side (`side` ±1) or face-on at the far end (`side` 0) */
export const HighChair: React.FC<{ X: number; Z: number; side: -1 | 0 | 1 }> = ({ X, Z, side }) => {
  const C = "#3A1420", HI = "#6A2A3A";
  if (side === 0) {
    const a = P(X - 120, 560, Z), b = P(X + 120, 0, Z);
    const w = b.x - a.x, h = b.y - a.y;
    return (
      <g>
        <rect x={a.x} y={a.y} width={w} height={h} rx={w * 0.3} fill={C} />
        <rect x={a.x + w * 0.14} y={a.y + h * 0.1} width={w * 0.72} height={h * 0.7} rx={w * 0.22} fill="#5A1E2C" />
        <path d={`M ${a.x + w * 0.2} ${a.y + 6} H ${a.x + w * 0.8}`} stroke={HI} strokeWidth={5} strokeLinecap="round" />
      </g>
    );
  }
  const near = P(X, 0, Z - 70), far = P(X, 0, Z + 70);
  const nt = P(X, 520, Z - 70), ft = P(X, 520, Z + 70);
  const r = 26 * near.s;
  return (
    <g>
      <path d={`M ${near.x} ${near.y} L ${nt.x} ${nt.y + r} Q ${nt.x} ${nt.y} ${nt.x + side * -r * 0.2} ${nt.y} L ${ft.x} ${ft.y} L ${far.x} ${far.y} Z`} fill={C} />
      <path d={`M ${nt.x} ${nt.y + r} L ${ft.x} ${ft.y + 4}`} stroke={HI} strokeWidth={6 * near.s} strokeLinecap="round" />
    </g>
  );
};

export const Tray: React.FC<{ jig?: number }> = ({ jig = 0 }) => {
  const p = P(TRAY.X, 0, TRAY.Z);
  const rx = TRAY.R * p.s, ry = rx * p.k;
  return (
    <g transform={`translate(0 ${-jig * 5})`}>
      <ellipse cx={p.x + 6} cy={p.y + 8} rx={rx * 1.02} ry={ry * 1.02} fill="#1A0806" opacity={0.5} />
      <ellipse cx={p.x} cy={p.y + 6} rx={rx} ry={ry} fill="#8A8EA0" />
      <ellipse cx={p.x} cy={p.y} rx={rx} ry={ry} fill="#D8DCE8" />
      <ellipse cx={p.x} cy={p.y} rx={rx * 0.86} ry={ry * 0.86} fill="#B8BCCC" />
      <ellipse cx={p.x - rx * 0.3} cy={p.y - ry * 0.3} rx={rx * 0.35} ry={ry * 0.18} fill="#FFFFFF" opacity={0.35} />
    </g>
  );
};

/** the leather bill folder lying on the tray; `open` 0..1 flips its cover toward the camera */
export const FOLDER = { x0: -78, x1: 78, z0: 1035, z1: 1165 };
export function folderOutline(): Pt[] {
  const { x0, x1, z0, z1 } = FOLDER;
  return [P(x0, 4, z1), P(x1, 4, z1), P(x1, 4, z0), P(x0, 4, z0)];
}
export const BillFolder: React.FC<{ open: number; glow: number }> = ({ open, glow }) => {
  const { x0, x1, z0, z1 } = FOLDER;
  // the cover hinges on the near edge (z0) and swings up and over toward the camera
  const a = open * Math.PI;
  const D = z1 - z0;
  const coverFar = (X: number) => P(X, 4 + Math.sin(a) * D, z0 + Math.cos(a) * D);
  const cf0 = coverFar(x0), cf1 = coverFar(x1);
  const n0 = P(x0, 4, z0), n1 = P(x1, 4, z0);
  return (
    <g>
      <polygon points={flat(x0, x1, z0, z1, 4)} fill="#3A1A10" />
      <polygon points={flat(x0 + 10, x1 - 10, z0 + 8, z1 - 8, 5)} fill="#F6F0E2" />
      {glow > 0.01 ? <polygon points={flat(x0 - 10, x1 + 10, z0 - 10, z1 + 10, 5)} fill={rgba("#FFD27A", 0.4 * glow)} style={{ filter: "blur(6px)" }} /> : null}
      {/* the cover */}
      {open < 0.5 ? (
        <polygon points={pts([n0, n1, cf1, cf0])} fill="#5A2A18" />
      ) : (
        <polygon points={pts([n0, n1, cf1, cf0])} fill="#2A1008" />
      )}
      {open < 0.5 ? (
        <text x={(n0.x + n1.x + cf0.x + cf1.x) / 4} y={(n0.y + cf0.y) / 2 + 6} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={18} letterSpacing={4} fill="#C99A50" opacity={1 - open * 2}>THE BILL</text>
      ) : null}
    </g>
  );
};

/** the receipt: unrolls from the folder toward the camera (`len` in table units) and drops over the front edge */
export const RECEIPT_LINES: { a: string; b: string }[] = [
  { a: "LIGHT SOURCE", b: "€ ···" },
  { a: "MIRRORS", b: "€ ···" },
  { a: "VACUUM", b: "€ ···" },
  { a: "STAGES", b: "€ ···" },
  { a: "R&D · 15 YEARS", b: "€ ···" },
  { a: "TOTAL", b: "€ BILLIONS" },
];
export const Receipt: React.FC<{ len: number; total: number; paid: number }> = ({ len, total, paid }) => {
  const zTop = FOLDER.z0 + 30, W = 70;
  const zEnd = Math.max(TABLE.z0, zTop - len);
  const drop = Math.max(0, len - (zTop - TABLE.z0)); // hangs over the front edge
  const a = P(-W, 6, zTop), b = P(W, 6, zTop), c = P(W, 6, zEnd), d = P(-W, 6, zEnd);
  const lines = RECEIPT_LINES.map((l, i) => ({ ...l, z: zTop - 50 - i * 44 - (i === RECEIPT_LINES.length - 1 ? 14 : 0) }));
  return (
    <g>
      <polygon points={pts([a, b, c, d])} fill="#FBF8EE" />
      <polygon points={pts([P(W - 8, 6, zTop), b, c, P(W - 8, 6, zEnd)])} fill="#E2DCCB" />
      {drop > 0 ? <polygon points={`${d.x},${d.y} ${c.x},${c.y} ${c.x},${c.y + drop * 1.3} ${d.x},${d.y + drop * 1.3}`} fill="#EEE8D8" /> : null}
      {lines.map((l, i) => {
        if (l.z < zEnd + 10) return null;
        const p = P(0, 6, l.z);
        const isTotal = i === lines.length - 1;
        return (
          <g key={i} transform={`translate(${p.x} ${p.y}) scale(${p.s} ${p.s * p.k * 1.25})`}>
            {isTotal ? <line x1={-W + 6} y1={-30} x2={W - 6} y2={-30} stroke="#8A7A60" strokeWidth={2} strokeDasharray="4 4" /> : null}
            {isTotal ? (
              <>
                <text x={0} y={-10} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={11} letterSpacing={3} fill="#3A2E24">{l.a}</text>
                <text x={0} y={10} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={17} fill={mix("#3A2E24", "#C0302A", total)}>{l.b}</text>
              </>
            ) : (
              <>
                <text x={-W + 6} y={0} fontFamily={FONT} fontWeight={700} fontSize={11} fill="#3A2E24">{l.a}</text>
                <text x={W - 6} y={0} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={11} fill="#3A2E24">{l.b}</text>
              </>
            )}
          </g>
        );
      })}
      {paid > 0.01
        ? (() => {
            const p = P(28, 6, zTop - 330);
            const s = p.s * (1 + 0.6 * Math.max(0, 1 - paid)) ;
            return (
              <g transform={`translate(${p.x} ${p.y}) rotate(-14) scale(${s * 1.15} ${s * p.k * 1.4})`} opacity={Math.min(1, paid * 1.5)}>
                <rect x={-50} y={-22} width={100} height={40} rx={8} fill="rgba(255,240,236,0.7)" stroke="#C0302A" strokeWidth={5} />
                <text x={0} y={10} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={28} letterSpacing={3} fill="#C0302A">PAID</text>
              </g>
            );
          })()
        : null}
    </g>
  );
};

/** a stack of gold euro coins standing on the table at (X, Z); `n` coins, `lift` raises it (table units) */
export const CoinStack: React.FC<{ X: number; Z: number; n: number; lift?: number; squash?: number; o?: number }> = ({ X, Z, n, lift = 0, squash = 0, o = 1 }) => {
  const p = P(X, lift, Z);
  const rx = 30 * p.s * (1 + squash * 0.15), ry = rx * p.k;
  const th = 9 * p.s * (1 - squash * 0.3);
  const coins = Math.max(0, Math.round(n));
  if (coins === 0) return null;
  return (
    <g opacity={o}>
      <ellipse cx={p.x + 5 * p.s} cy={P(X, 0, Z).y + 3 * p.s} rx={rx * 1.1} ry={ry * 1.1} fill="#1A0806" opacity={0.4 * Math.max(0, 1 - lift / 300)} />
      {Array.from({ length: coins }, (_, i) => {
        const y = p.y - i * th;
        return (
          <g key={i}>
            <ellipse cx={p.x} cy={y} rx={rx} ry={ry} fill={i % 2 ? "#B07A18" : "#A06A10"} />
            <rect x={p.x - rx} y={y - th} width={rx * 2} height={th} fill={i % 2 ? "#D49A2A" : "#C88E22"} />
            <ellipse cx={p.x} cy={y - th} rx={rx} ry={ry} fill="#F2C24A" />
          </g>
        );
      })}
      {(() => {
        const y = p.y - coins * th;
        return (
          <g>
            <ellipse cx={p.x} cy={y} rx={rx * 0.72} ry={ry * 0.72} fill="none" stroke="#C8901A" strokeWidth={2 * p.s} />
            <text x={p.x} y={y + 6 * p.s * p.k} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22 * p.s} fill="#B07810" transform={`translate(${p.x} ${y}) scale(1 ${p.k * 1.3}) translate(${-p.x} ${-y})`}>€</text>
            <ellipse cx={p.x - rx * 0.35} cy={y - ry * 0.3} rx={rx * 0.3} ry={ry * 0.2} fill="#FFF0B0" opacity={0.6} />
          </g>
        );
      })()}
    </g>
  );
};

export { rgba, shade, light };
