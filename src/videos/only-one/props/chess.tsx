/**
 * S51 set: a chessboard of world politics. A perspective camera (pitch / yaw / distance / target) projects the board
 * plane; pieces are billboards whose height is foreshortened by projecting their top point, so the board can crane
 * from straight top-down to a low dramatic angle. Pieces are generic chess silhouettes coloured like simple flags
 * (US, NL, CN, JP, DE, KR) with a small flag disc on the base. The CHAPTER FIVE plate is a brass plate inset in the
 * board's near border, its engraving mapped onto the plate by an affine fit.
 */
import React from "react";
import { rgba } from "../../../components/hybrid-kit";
import { FONT } from "./cine";

export type Cam = { phi: number; D: number; tx: number; tz: number; yaw: number };
export type V3 = { x: number; y: number; z: number };
export type S = { x: number; y: number; d: number };
export const F = 1221;

export function project(p: V3, c: Cam): S {
  const ya = (c.yaw * Math.PI) / 180;
  // yaw the world about the board centre
  const X = p.x * Math.cos(ya) - p.z * Math.sin(ya), Z = p.x * Math.sin(ya) + p.z * Math.cos(ya);
  const ph = (c.phi * Math.PI) / 180;
  const sp = Math.sin(ph), cp = Math.cos(ph);
  const C = { x: c.tx, y: c.D * sp, z: c.tz + c.D * cp };
  const d = { x: X - C.x, y: p.y - C.y, z: Z - C.z };
  const xc = d.x;
  const yc = d.y * cp - d.z * sp; // u = (0, cosφ, −sinφ)
  const zc = -(d.y * sp + d.z * cp); // f = −(0, sinφ, cosφ)
  return { x: 960 + (F * xc) / zc, y: 540 - (F * yc) / zc, d: zc };
}

const poly = (pts: S[]) => pts.map((p, i) => `${i ? "L" : "M"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ") + " Z";

export const BOARD_HALF = 4;
export const FRAME_HALF = 4.75;
export const NEAR = 5.4; // the near border is wider: it carries the plate
export const PLATE = { x0: -3.6, x1: 3.6, z0: 4.24, z1: 5.24 };
const PH = 139; // plate local height (1000 wide), keeps the engraving undistorted

/** the board, its frame and the brass plate */
export const Board: React.FC<{ cam: Cam; light: number; red: number; plate: number[]; sheen: number }> = ({ cam, light, red, plate, sheen }) => {
  const P = (x: number, z: number, y = 0) => project({ x, y, z }, cam);
  const fh = FRAME_HALF;
  const squares: React.ReactNode[] = [];
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 8; c++) {
      const x0 = c - 4, z0 = r - 4;
      const dark = (r + c) % 2 === 1;
      // spotlight falloff from the centre
      const dist = Math.hypot(x0 + 0.5, z0 + 0.5) / 5.7;
      const lit = Math.max(0, 1 - dist * dist) * light;
      const base = dark ? [26, 22, 26] : [176, 150, 112];
      const col = `rgb(${Math.round(base[0] * (0.35 + 0.65 * lit) + 10 * red)}, ${Math.round(base[1] * (0.35 + 0.65 * lit))}, ${Math.round(base[2] * (0.35 + 0.65 * lit) + (dark ? 6 : 0))})`;
      squares.push(<path key={`${r}-${c}`} d={poly([P(x0, z0), P(x0 + 1, z0), P(x0 + 1, z0 + 1), P(x0, z0 + 1)])} fill={col} />);
    }
  // the plate's affine frame: local (0..1000, 0..100) → screen
  const A = P(PLATE.x0, PLATE.z0), B = P(PLATE.x1, PLATE.z0), Cc = P(PLATE.x0, PLATE.z1);
  const m = `matrix(${(B.x - A.x) / 1000} ${(B.y - A.y) / 1000} ${(Cc.x - A.x) / PH} ${(Cc.y - A.y) / PH} ${A.x} ${A.y})`;
  const words = ["CHAPTER FIVE", "THE MOST", "FOUGHT-OVER", "MACHINE"];
  return (
    <g>
      {/* the board's side (thickness) toward us */}
      <path d={poly([P(-fh, NEAR), P(fh, NEAR), P(fh, NEAR, -0.35), P(-fh, NEAR, -0.35)])} fill="#140C08" />
      <path d={poly([P(fh, -fh), P(fh, NEAR), P(fh, NEAR, -0.35), P(fh, -fh, -0.35)])} fill="#0E0806" />
      <path d={poly([P(-fh, -fh), P(fh, -fh), P(fh, NEAR), P(-fh, NEAR)])} fill={`rgb(${Math.round(58 * (0.4 + 0.6 * light))}, ${Math.round(32 * (0.4 + 0.6 * light))}, ${Math.round(18 * (0.4 + 0.6 * light))})`} />
      <path d={poly([P(-4.12, -4.12), P(4.12, -4.12), P(4.12, 4.12), P(-4.12, 4.12)])} fill="#C8A060" opacity={0.55} />
      {squares}
      {/* the brass plate */}
      <path d={poly([A, B, P(PLATE.x1, PLATE.z1), Cc])} fill="#B8863A" />
      <g transform={m}>
        <defs>
          <linearGradient id="ch-brass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#FFE6A0" />
            <stop offset="0.5" stopColor="#D8A44A" />
            <stop offset="1" stopColor="#8A5E22" />
          </linearGradient>
          <linearGradient id="ch-sheen" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity={0} />
            <stop offset="0.5" stopColor="#FFFFFF" stopOpacity={0.55} />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity={0} />
          </linearGradient>
          <clipPath id="ch-plate"><rect x={0} y={0} width={1000} height={PH} rx={10} /></clipPath>
        </defs>
        <rect x={0} y={0} width={1000} height={PH} rx={10} fill="url(#ch-brass)" />
        <rect x={10} y={10} width={980} height={PH - 20} rx={6} fill="none" stroke="#6A4416" strokeWidth={3} opacity={0.6} />
        {[22, 978].map((x) => <circle key={x} cx={x} cy={PH / 2} r={6} fill="#6A4416" />)}
        <text x={150} y={62} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} letterSpacing={4} fill="#4A2E0E" opacity={plate[0]}>CHAPTER</text>
        <text x={150} y={100} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} letterSpacing={4} fill="#4A2E0E" opacity={plate[0]}>FIVE</text>
        <text x={290} y={88} fontFamily={FONT} fontWeight={900} fontSize={54} textLength={670} lengthAdjust="spacingAndGlyphs" fill="#3A2208">
          <tspan fillOpacity={plate[1]}>{words[1]} </tspan>
          <tspan fillOpacity={plate[2]}>{words[2]} </tspan>
          <tspan fillOpacity={plate[3]}>{words[3]}</tspan>
        </text>
        <rect x={262} y={24} width={4} height={PH - 48} fill="#6A4416" opacity={0.5} />
        <g clipPath="url(#ch-plate)">
          <rect x={-300 + 1600 * sheen} y={-20} width={220} height={PH + 40} fill="url(#ch-sheen)" transform="skewX(-20)" />
        </g>
      </g>
    </g>
  );
};

export type Flag = "US" | "NL" | "CN" | "JP" | "DE" | "KR";
export type Kind = "pawn" | "rook" | "bishop" | "queen" | "king";

/** silhouettes, local units: base centre at (0, 0), up = −y, ~60 wide */
export const SIL: Record<Kind, { d: string; h: number; band: number }> = {
  pawn: { h: 96, band: 52, d: "M -30 0 L 30 0 C 30 -10 22 -14 16 -18 C 12 -34 12 -46 14 -54 L 18 -56 C 20 -62 14 -64 10 -64 C 18 -70 20 -78 20 -82 C 20 -92 10 -96 0 -96 C -10 -96 -20 -92 -20 -82 C -20 -78 -18 -70 -10 -64 C -14 -64 -20 -62 -18 -56 L -14 -54 C -12 -46 -12 -34 -16 -18 C -22 -14 -30 -10 -30 0 Z" },
  rook: { h: 118, band: 62, d: "M -34 0 L 34 0 C 34 -12 26 -16 22 -20 L 20 -82 L 26 -88 L 26 -118 L 14 -118 L 14 -106 L 5 -106 L 5 -118 L -5 -118 L -5 -106 L -14 -106 L -14 -118 L -26 -118 L -26 -88 L -20 -82 L -22 -20 C -26 -16 -34 -12 -34 0 Z" },
  bishop: { h: 132, band: 64, d: "M -32 0 L 32 0 C 32 -12 24 -16 18 -20 C 14 -40 12 -60 14 -76 L 20 -80 C 22 -86 16 -88 12 -88 C 22 -98 24 -108 18 -118 C 14 -124 6 -128 4 -130 C 6 -134 4 -138 0 -138 C -4 -138 -6 -134 -4 -130 C -14 -124 -24 -112 -20 -100 C -18 -94 -14 -90 -12 -88 C -16 -88 -22 -86 -20 -80 L -14 -76 C -12 -60 -14 -40 -18 -20 C -24 -16 -32 -12 -32 0 Z" },
  queen: { h: 160, band: 74, d: "M -36 0 L 36 0 C 36 -14 26 -18 20 -22 C 14 -50 12 -80 16 -100 L 22 -104 C 24 -110 18 -112 14 -112 L 26 -144 L 14 -132 L 8 -152 L 0 -134 L -8 -152 L -14 -132 L -26 -144 L -14 -112 C -18 -112 -24 -110 -22 -104 L -16 -100 C -12 -80 -14 -50 -20 -22 C -26 -18 -36 -14 -36 0 Z" },
  king: { h: 170, band: 78, d: "M -36 0 L 36 0 C 36 -14 26 -18 20 -22 C 14 -50 12 -84 16 -104 L 22 -108 C 24 -114 18 -116 14 -116 C 22 -126 24 -136 16 -142 L 6 -146 L 6 -154 L 14 -154 L 14 -162 L 6 -162 L 6 -170 L -6 -170 L -6 -162 L -14 -162 L -14 -154 L -6 -154 L -6 -146 L -16 -142 C -24 -136 -22 -126 -14 -116 C -18 -116 -24 -114 -22 -108 L -16 -104 C -12 -84 -14 -50 -20 -22 C -26 -18 -36 -14 -36 0 Z" },
};

export const BODY: Record<Flag, { hi: string; mid: string; lo: string }> = {
  US: { hi: "#5A6CC0", mid: "#2E3C86", lo: "#141C48" },
  NL: { hi: "#FFB060", mid: "#FF7A1A", lo: "#A8460A" },
  CN: { hi: "#FF6A5A", mid: "#D8261E", lo: "#7A0E0A" },
  JP: { hi: "#FFFFFF", mid: "#E4E6EE", lo: "#9A9EB0" },
  DE: { hi: "#5A5A60", mid: "#2A2A2E", lo: "#0E0E10" },
  KR: { hi: "#FFFFFF", mid: "#E0E4EE", lo: "#9AA0B4" },
};

/** a flag band / disc in a w×h box at (0,0) */
export const FlagArt: React.FC<{ f: Flag; w: number; h: number }> = ({ f, w, h }) => {
  if (f === "US")
    return (
      <g>
        <rect width={w} height={h} fill="#FFFFFF" />
        {[0, 2, 4, 6].map((i) => <rect key={i} y={(i * h) / 7} width={w} height={h / 7} fill="#B22234" />)}
        <rect width={w * 0.42} height={h * 0.57} fill="#3C3B6E" />
      </g>
    );
  if (f === "NL") return <g><rect width={w} height={h / 3} fill="#AE1C28" /><rect y={h / 3} width={w} height={h / 3} fill="#FFFFFF" /><rect y={(2 * h) / 3} width={w} height={h / 3} fill="#21468B" /></g>;
  if (f === "DE") return <g><rect width={w} height={h / 3} fill="#1A1A1A" /><rect y={h / 3} width={w} height={h / 3} fill="#DD0000" /><rect y={(2 * h) / 3} width={w} height={h / 3} fill="#FFCE00" /></g>;
  if (f === "CN")
    return (
      <g>
        <rect width={w} height={h} fill="#DE2910" />
        <path d={star(w * 0.2, h * 0.32, h * 0.2)} fill="#FFDE00" />
        {[0, 1, 2, 3].map((i) => <path key={i} d={star(w * 0.36 + (i % 2) * w * 0.05, h * (0.12 + i * 0.13), h * 0.06)} fill="#FFDE00" />)}
      </g>
    );
  if (f === "JP") return <g><rect width={w} height={h} fill="#FFFFFF" /><circle cx={w / 2} cy={h / 2} r={h * 0.3} fill="#BC002D" /></g>;
  return (
    <g>
      <rect width={w} height={h} fill="#FFFFFF" />
      <path d={`M ${w / 2 - h * 0.28} ${h / 2} A ${h * 0.28} ${h * 0.28} 0 0 1 ${w / 2 + h * 0.28} ${h / 2} Z`} fill="#CD2E3A" />
      <path d={`M ${w / 2 - h * 0.28} ${h / 2} A ${h * 0.28} ${h * 0.28} 0 0 0 ${w / 2 + h * 0.28} ${h / 2} Z`} fill="#0047A0" />
    </g>
  );
};
function star(cx: number, cy: number, r: number) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.4 : r;
    return `${(cx + Math.cos(a) * rr).toFixed(2)} ${(cy + Math.sin(a) * rr).toFixed(2)}`;
  });
  return `M ${pts.join(" L ")} Z`;
}

/** a flag-coloured piece standing at board point (X, Z), `H` world units tall, dropped from `lift` units above,
 *  tilted `lean` degrees about its base; rim colours for the cold key and the red rim */
export const Piece: React.FC<{ cam: Cam; X: number; Z: number; H: number; kind: Kind; flag: Flag; lift?: number; lean?: number; o?: number; red: number; id: string }> = ({ cam, X, Z, H, kind, flag, lift = 0, lean = 0, o = 1, red, id }) => {
  if (o <= 0.01) return null;
  const sil = SIL[kind];
  const base = project({ x: X, y: lift, z: Z }, cam);
  const top = project({ x: X, y: lift + H, z: Z }, cam);
  const ground = project({ x: X, y: 0, z: Z }, cam);
  const sx = ((F / base.d) * H) / sil.h;
  const syRaw = (base.y - top.y) / sil.h;
  const sy = Math.max(0.02, syRaw);
  const body = BODY[flag];
  const shR = (F / ground.d) * 0.46;
  const sinp = Math.max(0.15, Math.sin((cam.phi * Math.PI) / 180));
  return (
    <g opacity={o}>
      {/* contact shadow on the board, tighter as it lands */}
      <ellipse cx={ground.x + shR * 0.5} cy={ground.y + 4} rx={shR * (1 + lift * 0.3)} ry={shR * sinp * (1 + lift * 0.3)} fill="#05030A" opacity={0.55 / (1 + lift)} style={{ filter: "blur(4px)" }} />
      <g transform={`translate(${base.x} ${base.y}) rotate(${lean}) scale(${sx} ${sy})`}>
        <defs>
          <linearGradient id={`pc-${id}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={body.hi} />
            <stop offset="0.45" stopColor={body.mid} />
            <stop offset="1" stopColor={body.lo} />
          </linearGradient>
          <clipPath id={`pcc-${id}`}><path d={sil.d} /></clipPath>
        </defs>
        <path d={sil.d} fill={`url(#pc-${id})`} />
        <g clipPath={`url(#pcc-${id})`}>
          <g transform={`translate(-40 ${-sil.band - 8})`}>
            <FlagArt f={flag} w={80} h={16} />
          </g>
          {/* rim: cold key from the upper left, warning red from the right */}
          <path d={sil.d} fill="none" stroke={rgba("#BFF6FF", 0.75)} strokeWidth={5} transform="translate(-3 -2)" />
          <path d={sil.d} fill="none" stroke={rgba("#FF4A5A", 0.85 * red)} strokeWidth={6} transform="translate(4 0)" />
        </g>
        {/* the flag disc on the base front */}
        <g transform="translate(-13 -15)">
          <rect x={-2} y={-2} width={30} height={20} rx={4} fill="#0A0A10" opacity={0.6} />
          <g clipPath={`url(#pcf-${id})`}>
            <FlagArt f={flag} w={26} h={16} />
          </g>
          <defs><clipPath id={`pcf-${id}`}><rect width={26} height={16} rx={3} /></clipPath></defs>
        </g>
      </g>
    </g>
  );
};
