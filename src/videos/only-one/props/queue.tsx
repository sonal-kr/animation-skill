/**
 * S58 set: a long queue in front of a few factories in Europe, on a pale overcast morning. A paved plaza in real
 * ground perspective (eye height 1.6 m), belt stanchions forming switchback lanes, the queue = flag-coloured and plain
 * grey chess-piece figures at person size (the CHAPTER FIVE pieces, now waiting), single file to the horizon where three
 * plain-text factory tags stand (ASML, ZEISS, TRUMPF), and a deli-style NOW SERVING sign.
 */
import React from "react";
import { rand, rgba, shade } from "../../../components/hybrid-kit";
import { FONT } from "./cine";
import { SIL, BODY, FlagArt, type Flag, type Kind } from "./chess";

export const HORIZON = 470;
const FOC = 900, EYE = 1.6;
export type GP = { x: number; y: number; s: number };
/** ground point (X m right, Z m ahead) → screen px + px-per-metre */
export const gp = (X: number, Z: number, Y = 0): GP => ({ x: 960 + (X * FOC) / Z, y: HORIZON + ((EYE - Y) * FOC) / Z, s: FOC / Z });

const LANES = [4.5, 6.5, 9, 12.5, 17, 24, 34, 46];
const XR = 1, XL = -7.5;
/** the queue path in ground coords, from the tail (near her) to the factories */
const PATH: { X: number; Z: number }[] = (() => {
  const p: { X: number; Z: number }[] = [];
  LANES.forEach((Z, i) => {
    const a = i % 2 === 0 ? XR : XL, b = i % 2 === 0 ? XL : XR;
    p.push({ X: a, Z }, { X: b, Z });
  });
  p.push({ X: -0.29 * 130, Z: 130 });
  return p;
})();
const SEGLEN = PATH.slice(1).map((q, i) => Math.hypot(q.X - PATH[i].X, q.Z - PATH[i].Z));
const TOTAL = SEGLEN.reduce((a, b) => a + b, 0);
export function along(s: number): { X: number; Z: number } {
  let d = Math.max(0, Math.min(TOTAL, s));
  for (let i = 0; i < SEGLEN.length; i++) {
    if (d <= SEGLEN[i]) {
      const k = d / SEGLEN[i];
      return { X: PATH[i].X + (PATH[i + 1].X - PATH[i].X) * k, Z: PATH[i].Z + (PATH[i + 1].Z - PATH[i].Z) * k };
    }
    d -= SEGLEN[i];
  }
  return PATH[PATH.length - 1];
}

export const MorningSky: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs>
      <linearGradient id="qs-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8E9CB0" />
        <stop offset="0.7" stopColor="#D8D4D0" />
        <stop offset="1" stopColor="#EFE4D4" />
      </linearGradient>
    </defs>
    <rect x={-800} y={-600} width={3600} height={HORIZON + 600} fill="url(#qs-sky)" />
    <circle cx={420} cy={300} r={160} fill="#FFF2DA" opacity={0.45} style={{ filter: "blur(40px)" }} />
    {Array.from({ length: 9 }, (_, i) => (
      <ellipse key={i} cx={-400 + i * 330 + ((t * 0.15) % 330)} cy={120 + (i % 3) * 70} rx={260} ry={46} fill="#F2EEE8" opacity={0.35} style={{ filter: "blur(16px)" }} />
    ))}
    {/* low land + tree rows on the horizon */}
    <path d={`M -800 ${HORIZON} Q 200 ${HORIZON - 16} 960 ${HORIZON - 8} T 2800 ${HORIZON - 10} L 2800 ${HORIZON + 4} L -800 ${HORIZON + 4} Z`} fill="#7A8A78" />
    {Array.from({ length: 70 }, (_, i) => {
      const x = -700 + i * 50 + rand(`qt${i}`, -10, 10);
      return <ellipse key={i} cx={x} cy={HORIZON - 10} rx={rand(`qtr${i}`, 12, 24)} ry={rand(`qth${i}`, 8, 14)} fill="#5E6E5E" opacity={0.8} />;
    })}
  </g>
);

/** three factories on the horizon, each with a plain-text tag */
export const FACTORIES = [
  { name: "TRUMPF", country: "Germany", flag: "DE" as Flag, x: 470, w: 120, h: 34, tag: { x: 400, y: 330 } },
  { name: "ASML", country: "Netherlands", flag: "NL" as Flag, x: 700, w: 190, h: 46, tag: { x: 700, y: 290 } },
  { name: "ZEISS", country: "Germany", flag: "DE" as Flag, x: 930, w: 130, h: 36, tag: { x: 1000, y: 330 } },
];
export const Factories: React.FC<{ t: number; lit: number }> = ({ t, lit }) => (
  <g>
    {FACTORIES.map((f, i) => (
      <g key={i}>
        <rect x={f.x - f.w / 2} y={HORIZON - f.h} width={f.w} height={f.h} fill="#D8DCE4" />
        <rect x={f.x - f.w / 2} y={HORIZON - f.h} width={f.w} height={4} fill="#FFFFFF" />
        <rect x={f.x + f.w / 2} y={HORIZON - f.h + 3} width={f.w * 0.12} height={f.h - 3} fill="#9AA0AC" />
        {Array.from({ length: Math.floor(f.w / 14) }, (_, k) => (
          <rect key={k} x={f.x - f.w / 2 + 6 + k * 14} y={HORIZON - f.h * 0.6} width={8} height={f.h * 0.25} fill="#FFD49A" opacity={0.5 + 0.5 * lit * (0.8 + 0.2 * Math.sin(t * 0.05 + k))} />
        ))}
        <rect x={f.x - f.w * 0.3} y={HORIZON - f.h - 12} width={8} height={12} fill="#9AA0AC" />
      </g>
    ))}
  </g>
);
export const FactoryTag: React.FC<{ f: (typeof FACTORIES)[number]; p: number }> = ({ f, p }) => {
  if (p <= 0.01) return null;
  const W = 230, H = 70, s = Math.min(1.06, p);
  return (
    <g opacity={Math.min(1, p * 1.5)}>
      <line x1={f.tag.x} y1={f.tag.y + H / 2} x2={f.x} y2={HORIZON - f.h - 4} stroke="#2A2440" strokeWidth={2.5} strokeDasharray="6 5" opacity={0.7} />
      <g transform={`translate(${f.tag.x} ${f.tag.y}) scale(${s}) translate(${-W / 2} ${-H / 2})`}>
        <rect x={4} y={6} width={W} height={H} rx={16} fill="#1A1430" opacity={0.25} />
        <rect x={0} y={0} width={W} height={H} rx={16} fill="rgba(16,12,34,0.9)" stroke="#C99BFF" strokeWidth={2.5} />
        <text x={18} y={34} fontFamily={FONT} fontWeight={900} fontSize={30} letterSpacing={2} fill="#FFFFFF">{f.name}</text>
        <text x={18} y={58} fontFamily={FONT} fontWeight={800} fontSize={17} fill="#D9DCF2">{f.country}</text>
        <g transform={`translate(${W - 66} 18)`}>
          <FlagArt f={f.flag} w={48} h={32} />
        </g>
      </g>
    </g>
  );
};

export const Plaza: React.FC = () => {
  const lines: React.ReactNode[] = [];
  for (const Z of [2, 2.6, 3.3, 4.2, 5.4, 7, 9, 12, 16, 22, 32, 48, 80]) {
    const y = gp(0, Z).y;
    lines.push(<line key={`z${Z}`} x1={-800} y1={y} x2={2800} y2={y} stroke="#A49C90" strokeWidth={Math.max(1, 6 / Z * 2)} opacity={0.5} />);
  }
  for (let X = -40; X <= 40; X += 2.4) {
    const a = gp(X, 1.5), b = gp(X, 400);
    lines.push(<line key={`x${X}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#A49C90" strokeWidth={2} opacity={0.4} />);
  }
  return (
    <g>
      <defs>
        <linearGradient id="qs-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C8C0B4" />
          <stop offset="1" stopColor="#9A9286" />
        </linearGradient>
      </defs>
      <rect x={-800} y={HORIZON} width={3600} height={1200} fill="url(#qs-ground)" />
      {lines}
    </g>
  );
};

/** belt stanchions along each lane (drawn per lane so depth order can interleave with the queue) */
export const LaneBelts: React.FC<{ lane: number }> = ({ lane }) => {
  const Z = LANES[lane] + 0.7;
  const posts: number[] = [];
  for (let X = XL - 0.5; X <= XR + 0.6; X += 2.2) posts.push(X);
  const top = (X: number) => gp(X, Z, 1.0);
  const base = (X: number) => gp(X, Z, 0);
  return (
    <g>
      {posts.slice(1).map((X, i) => {
        const a = gp(posts[i], Z, 0.92), b = gp(X, Z, 0.92);
        return <path key={i} d={`M ${a.x} ${a.y} Q ${(a.x + b.x) / 2} ${(a.y + b.y) / 2 + a.s * 0.06} ${b.x} ${b.y}`} fill="none" stroke="#7A2A3A" strokeWidth={Math.max(1.5, a.s * 0.05)} />;
      })}
      {posts.map((X, i) => {
        const tp = top(X), bs = base(X);
        return (
          <g key={i}>
            <ellipse cx={bs.x} cy={bs.y} rx={bs.s * 0.17} ry={bs.s * 0.05} fill="#3A3A44" />
            <rect x={tp.x - tp.s * 0.025} y={tp.y} width={tp.s * 0.05} height={bs.y - tp.y} fill="#B8BCC8" />
            <circle cx={tp.x} cy={tp.y} r={tp.s * 0.045} fill="#E0E4EC" />
          </g>
        );
      })}
    </g>
  );
};

type Who = { kind: Kind; flag: Flag | null; H: number; tint: string };
const TINTS = ["#8A8E9A", "#9A948A", "#7A8A90", "#A08A7A", "#8A9A88"];
export const whoAt = (i: number): Who => {
  const kinds: Kind[] = ["pawn", "pawn", "bishop", "pawn", "rook", "pawn", "queen", "pawn", "bishop", "pawn", "king"];
  const kind = kinds[i % kinds.length];
  const flags: (Flag | null)[] = [null, "US", null, null, "JP", null, null, "KR", null, null, "US", null, null, "JP", null, "KR"];
  const H = { pawn: 1.45, rook: 1.6, bishop: 1.72, queen: 1.9, king: 1.98 }[kind] * rand(`qh${i}`, 0.95, 1.05);
  return { kind, flag: flags[i % flags.length], H, tint: TINTS[i % TINTS.length] };
};

/** one waiting figure at ground (X, Z) */
export const QueuePiece: React.FC<{ X: number; Z: number; who: Who; sway: number; id: string }> = ({ X, Z, who, sway, id }) => {
  const base = gp(X, Z), sil = SIL[who.kind];
  const pxH = who.H * base.s, sc = pxH / sil.h;
  const body = who.flag ? BODY[who.flag] : { hi: who.tint, mid: shade(who.tint, 0.18), lo: shade(who.tint, 0.45) };
  const detail = base.s > 18;
  return (
    <g>
      <ellipse cx={base.x + base.s * 0.08} cy={base.y} rx={base.s * 0.32} ry={base.s * 0.07} fill="#4A4038" opacity={0.35} />
      <g transform={`translate(${base.x} ${base.y}) rotate(${sway}) scale(${sc})`}>
        {detail ? (
          <defs>
            <linearGradient id={`qp-${id}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor={body.hi} />
              <stop offset="0.5" stopColor={body.mid} />
              <stop offset="1" stopColor={body.lo} />
            </linearGradient>
            <clipPath id={`qpc-${id}`}><path d={sil.d} /></clipPath>
          </defs>
        ) : null}
        <path d={sil.d} fill={detail ? `url(#qp-${id})` : body.mid} />
        {detail && who.flag ? (
          <g clipPath={`url(#qpc-${id})`}>
            <g transform={`translate(-40 ${-sil.band - 8})`}><FlagArt f={who.flag} w={80} h={16} /></g>
          </g>
        ) : null}
        {detail ? <path d={sil.d} fill="none" stroke={rgba("#FFF6E8", 0.6)} strokeWidth={4 / Math.max(0.2, sc) * 0.3} transform="translate(-2 -1)" /> : null}
      </g>
    </g>
  );
};

/** the deli-style NOW SERVING sign on a pole */
export const ServingSign: React.FC<{ X: number; Z: number; value: string; blink: number }> = ({ X, Z, value, blink }) => {
  const b = gp(X, Z), top = gp(X, Z, 3.4), s = top.s;
  const w = 2.6 * s, h = 1.3 * s;
  return (
    <g>
      <rect x={b.x - s * 0.05} y={top.y} width={s * 0.1} height={b.y - top.y} fill="#5A5E6A" />
      <ellipse cx={b.x} cy={b.y} rx={s * 0.3} ry={s * 0.07} fill="#3A3A44" />
      <g transform={`translate(${b.x - w / 2} ${top.y - h})`}>
        <rect x={0} y={0} width={w} height={h} rx={s * 0.12} fill="#C8303A" />
        <rect x={s * 0.08} y={s * 0.08} width={w - s * 0.16} height={h - s * 0.16} rx={s * 0.08} fill="#1A0A0E" />
        <text x={w / 2} y={h * 0.34} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={s * 0.26} letterSpacing={s * 0.03} fill="#FFD8D8">NOW SERVING</text>
        <text x={w / 2} y={h * 0.86} textAnchor="middle" fontFamily="'Courier New', monospace" fontWeight={900} fontSize={s * 0.6} fill="#FF4A3A" opacity={0.7 + 0.3 * blink}>{value}</text>
      </g>
    </g>
  );
};

/** her paper ticket */
export const Ticket: React.FC<{ x: number; y: number; rot: number; s?: number; num: string }> = ({ x, y, rot, s = 1, num }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -34 -22 L 34 -22 L 34 22 L -34 22 Z" fill="#F8F2E4" />
    {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-34} cy={-18 + i * 7.2} r={2.4} fill="#C8C0B0" />)}
    <text x={4} y={-6} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={10} fill="#8A3A3A">TICKET</text>
    <text x={4} y={16} textAnchor="middle" fontFamily="'Courier New', monospace" fontWeight={900} fontSize={22} fill="#1A1A1A">{num}</text>
  </g>
);

export { LANES, TOTAL };
