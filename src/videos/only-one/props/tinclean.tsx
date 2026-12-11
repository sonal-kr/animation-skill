/**
 * Part 7 · S25–S26 props, in cutaway coordinates (props/cutaway.tsx, 1920×1080 world):
 *   TinSpray   — every burst of the star throws tin specks; they fly until they hit the collector or a wall and
 *                stick there (S25), or, once hydrogen flows (S26), get carried along to the pump inlet as gas.
 *   H2Flow     — hydrogen streams from inlets in the chamber roof and the collector's centre hole, sweeping past
 *                the collector face and the star, down to the pump.
 *   TinBubble  — magnifier: Sn on the mirror, four H dock on it, it lifts off as SnH₄ gas and drifts to the pumps.
 */
import React from "react";
import { mix, rgba, rand } from "../../../components/hybrid-kit";
import { FONT, SVG } from "./cine";
import { PLASMA } from "./cutaway";

export type Burst = { f: number; n: number };
type Pt = { x: number; y: number };
export const PUMP_IN: Pt = { x: 520, y: 1004 };

/** regular bursts: every `every` frames from f0 (incl.) to f1 (excl.), n specks each */
export const bursts = (f0: number, f1: number, every: number, n: number): Burst[] =>
  Array.from({ length: Math.max(0, Math.ceil((f1 - f0) / every)) }, (_, i) => ({ f: f0 + i * every, n }));

/** distance a speck flies from the star before it hits something (the collector ~ a circle r 250 on the left) */
function reach(a: number): { d: number; through: boolean } {
  const dx = Math.cos(a), dy = Math.sin(a);
  const c: number[] = [];
  const offLeft = Math.abs(Math.atan2(dy, -dx));
  if (dx < 0 && offLeft < 1.08) c.push(246);
  if (dx < 0) c.push((114 - PLASMA.x) / dx);
  if (dy < 0) c.push((150 - PLASMA.y) / dy);
  if (dy > 0) c.push((1000 - PLASMA.y) / dy);
  let through = false;
  if (dx > 0) {
    const tt = (584 - PLASMA.x) / dx;
    const y = PLASMA.y + dy * tt;
    if (y > 575 && y < 705) {
      c.push(tt + 90);
      through = true;
    } else c.push(tt);
  }
  const d = Math.min(...c.filter((v) => v > 0));
  return { d, through: through && d > (584 - PLASMA.x) / Math.max(0.01, dx) };
}

const bez = (p: Pt[], u: number): Pt => {
  const w = 1 - u;
  return {
    x: w * w * w * p[0].x + 3 * w * w * u * p[1].x + 3 * w * u * u * p[2].x + u * u * u * p[3].x,
    y: w * w * w * p[0].y + 3 * w * w * u * p[1].y + 3 * w * u * u * p[2].y + u * u * u * p[3].y,
  };
};

/**
 * `mode` "stick": specks stay where they land. "flush": a speck is caught `catchAt` of the way out and carried down
 * the nearest hydrogen stream into the pump (turning from silver to a pale gas puff).
 */
export const TinSpray: React.FC<{ frame: number; list: Burst[]; mode: "stick" | "flush"; seed: string; o?: number }> = ({ frame, list, mode, seed, o = 1 }) => {
  const els: React.ReactNode[] = [];
  list.forEach((b, j) => {
    if (b.f > frame) return;
    for (let i = 0; i < b.n; i++) {
      const k = `${seed}${j}_${i}`;
      const a = rand(`${k}a`, 0, Math.PI * 2);
      const v = rand(`${k}v`, 10, 19);
      const { d: D, through } = reach(a);
      const age = frame - b.f;
      const fly = mode === "flush" ? D * rand(`${k}c`, 0.45, 0.8) : D;
      const d = Math.min(fly, age * v);
      const p = { x: PLASMA.x + Math.cos(a) * d, y: PLASMA.y + Math.sin(a) * d };
      const r = rand(`${k}r`, 2.6, 4.6);
      if (d < fly) {
        // in flight
        const back = Math.min(d, v * 2.6);
        const q = { x: PLASMA.x + Math.cos(a) * (d - back), y: PLASMA.y + Math.sin(a) * (d - back) };
        els.push(
          <g key={k}>
            <line x1={q.x} y1={q.y} x2={p.x} y2={p.y} stroke="#D8DAE6" strokeWidth={r * 0.9} strokeOpacity={0.4} strokeLinecap="round" />
            <circle cx={p.x} cy={p.y} r={r} fill="#E8EAF2" />
          </g>
        );
        continue;
      }
      if (through) continue; // flew on down the beam path, out of the chamber
      const since = age - fly / v;
      if (mode === "stick") {
        els.push(
          <g key={k}>
            <circle cx={p.x} cy={p.y} r={r + 0.6} fill="#5E5C68" />
            <circle cx={p.x - r * 0.3} cy={p.y - r * 0.3} r={r * 0.35} fill="#B8B8C6" opacity={0.7} />
          </g>
        );
        continue;
      }
      // flush: carried to the pump along a smooth curve, turning into gas
      const T = 70;
      const u = Math.min(1, since / T);
      if (u >= 1) continue;
      const ctrl = [p, { x: p.x + 60, y: p.y + 40 }, { x: PUMP_IN.x - 40, y: PUMP_IN.y - 220 }, PUMP_IN];
      const q = bez(ctrl, u * u * (3 - 2 * u));
      const gas = Math.min(1, since / 14);
      els.push(
        <g key={k} opacity={1 - Math.max(0, u - 0.85) / 0.15}>
          <circle cx={q.x} cy={q.y} r={r + 7 * gas} fill={mix("#E8EAF2", "#9FE8FF", gas)} opacity={0.3 + 0.4 * (1 - gas)} style={gas > 0.3 ? { filter: "blur(2px)" } : undefined} />
          <circle cx={q.x} cy={q.y} r={r * (1 - 0.4 * gas)} fill={mix("#E8EAF2", "#CFF6FF", gas)} />
        </g>
      );
    }
  });
  return (
    <svg width={1920} height={1080} style={SVG} opacity={o}>
      {els}
    </svg>
  );
};

/** hydrogen streams (cubic paths) from the roof inlets and the collector's centre hole down to the pump */
export const H2_STREAMS: Pt[][] = [
  [{ x: 250, y: 158 }, { x: 330, y: 430 }, { x: 300, y: 860 }, { x: 508, y: 998 }],
  [{ x: 330, y: 158 }, { x: 250, y: 420 }, { x: 260, y: 880 }, { x: 500, y: 1000 }],
  [{ x: 430, y: 158 }, { x: 460, y: 420 }, { x: 480, y: 760 }, { x: 532, y: 998 }],
  [{ x: 176, y: 640 }, { x: 330, y: 640 }, { x: 400, y: 900 }, { x: 516, y: 998 }],
];

export const H2Flow: React.FC<{ t: number; on: number }> = ({ t, on }) => {
  if (on <= 0.01) return null;
  return (
    <svg width={1920} height={1080} style={SVG} opacity={on}>
      {/* inlets in the chamber roof + the collector's centre hole glowing cyan */}
      {[250, 330, 430].map((x, i) => (
        <g key={i}>
          <rect x={x - 16} y={138} width={32} height={22} rx={6} fill="#6A7090" />
          <ellipse cx={x} cy={162} rx={22} ry={10} fill="#5BE0FF" opacity={0.45} style={{ filter: "blur(4px)" }} />
        </g>
      ))}
      <ellipse cx={176} cy={640} rx={20} ry={30} fill="#5BE0FF" opacity={0.35} style={{ filter: "blur(6px)" }} />
      {H2_STREAMS.map((s, k) => (
        <path key={k} d={`M ${s[0].x} ${s[0].y} C ${s[1].x} ${s[1].y}, ${s[2].x} ${s[2].y}, ${s[3].x} ${s[3].y}`} fill="none" stroke="#7FE6FF" strokeWidth={22} strokeOpacity={0.07} />
      ))}
      {H2_STREAMS.map((s, k) =>
        Array.from({ length: 10 }, (_, i) => {
          const u = (((i / 10 + t / 110 + k * 0.13) % 1) + 1) % 1;
          const p = bez(s, u);
          const p2 = bez(s, Math.min(1, u + 0.01));
          const ang = (Math.atan2(p2.y - p.y, p2.x - p.x) * 180) / Math.PI + 70 + i * 30;
          const fade = Math.min(1, u * 8) * Math.min(1, (1 - u) * 6);
          return (
            <g key={`${k}-${i}`} transform={`translate(${p.x} ${p.y}) rotate(${ang})`} opacity={fade}>
              <circle cx={-5} cy={0} r={6} fill="#9FE8FF" />
              <circle cx={5} cy={0} r={6} fill="#7FD8F2" />
              <circle cx={-7} cy={-2} r={2} fill="#FFFFFF" opacity={0.7} />
            </g>
          );
        })
      )}
    </svg>
  );
};

/**
 * Magnifier: `dock` 0..4 H atoms attached, `lift` 0..1 the molecule leaving the tin film as a gas,
 * `carry` 0..1 drifting out to the pumps. Screen coordinates; `anchor` = the spot it magnifies.
 */
export const TinBubble: React.FC<{ x: number; y: number; r: number; p: number; dock: number; lift: number; carry: number; t: number; anchor: Pt; label: string }> = ({ x, y, r, p, dock, lift, carry, t, anchor, label }) => {
  if (p <= 0.01) return null;
  const s = Math.min(1.05, p);
  const SN = 44, H = 19;
  const mol = { x: carry * r * 1.5, y: 50 - lift * 120 + Math.sin(t * 0.09) * 6 * lift };
  const SLOTS = [
    { x: -1, y: -1 }, { x: 1, y: -1 }, { x: -1.15, y: 0.55 }, { x: 1.15, y: 0.55 },
  ];
  const wob = lift > 0.05 ? 1 + 0.06 * Math.sin(t * 0.3) * lift : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={Math.min(1, p * 1.5)}>
      <defs>
        <clipPath id="tb-c"><circle r={r} /></clipPath>
        <linearGradient id="tb-mir" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5BE0FF" />
          <stop offset="0.35" stopColor="#B98CFF" />
          <stop offset="0.7" stopColor="#FF9AD8" />
          <stop offset="1" stopColor="#7FF5C8" />
        </linearGradient>
        <radialGradient id="tb-sn" cx="0.35" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#F4F5FA" />
          <stop offset="0.5" stopColor="#A6A8BA" />
          <stop offset="1" stopColor="#5E6074" />
        </radialGradient>
      </defs>
      <line x1={0} y1={0} x2={(anchor.x - x) / s} y2={(anchor.y - y) / s} stroke="#FFFFFF" strokeWidth={3} strokeDasharray="8 8" opacity={0.6} />
      <circle r={r + 8} fill="#FFFFFF" opacity={0.9} />
      <circle r={r} fill="#0E1228" />
      <g clipPath="url(#tb-c)">
        {/* the mirror surface + a film of tin atoms on it */}
        <rect x={-r} y={128} width={2 * r} height={r} fill="url(#tb-mir)" opacity={0.85} />
        <rect x={-r} y={128} width={2 * r} height={5} fill="#FFFFFF" opacity={0.6} />
        {Array.from({ length: 9 }, (_, i) => {
          const cx = -r + 24 + i * 50;
          if (Math.abs(cx) < 20) return null;
          return <circle key={i} cx={cx} cy={98} r={SN * 0.86} fill="url(#tb-sn)" stroke="#3E4052" strokeWidth={2} />;
        })}
        {/* hydrogen drifting in the background */}
        {Array.from({ length: 6 }, (_, i) => {
          const px = ((rand(`tbh${i}`, 0, 1) * 2 * r + t * 1.6) % (2 * r)) - r;
          const py = rand(`tbhy${i}`, -r * 0.8, 20);
          return (
            <g key={i} transform={`translate(${px} ${py}) rotate(${t * 2 + i * 40})`} opacity={0.5}>
              <circle cx={-8} r={9} fill="#9FE8FF" />
              <circle cx={8} r={9} fill="#7FD8F2" />
            </g>
          );
        })}
        {/* the molecule */}
        <g transform={`translate(${mol.x} ${mol.y}) scale(${wob})`}>
          {lift > 0.05 ? <circle r={SN + 40} fill="#9FE8FF" opacity={0.12 * lift} style={{ filter: "blur(8px)" }} /> : null}
          {SLOTS.map((sl, i) => {
            const k = Math.max(0, Math.min(1, dock - i));
            if (k <= 0) return null;
            const home = { x: sl.x * (SN + 6), y: sl.y * (SN + 6) };
            const from = { x: -r * 1.2 + i * 40, y: -r * 1.1 };
            const e = 1 - Math.pow(1 - k, 3);
            const hx = from.x + (home.x - from.x) * e, hy = from.y + (home.y - from.y) * e;
            return (
              <g key={i}>
                {k >= 1 ? <line x1={0} y1={0} x2={home.x} y2={home.y} stroke="#DDF8FF" strokeWidth={6} strokeOpacity={0.8} /> : null}
                <circle cx={hx} cy={hy} r={H} fill="#9FE8FF" stroke="#E8FBFF" strokeWidth={2} />
                <text x={hx} y={hy + 6} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={19} fill="#0E3A4A">H</text>
              </g>
            );
          })}
          <circle r={SN} fill="url(#tb-sn)" stroke={lift > 0.3 ? "#CFF6FF" : "#3E4052"} strokeWidth={3} />
          <text x={0} y={12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#1A1C2E">Sn</text>
        </g>
        {carry > 0.02 ? (
          <path d={`M ${r * 0.1} ${-40} L ${r * 0.8} ${-40}`} stroke="#9FE8FF" strokeWidth={6} strokeLinecap="round" strokeDasharray="4 14" strokeDashoffset={-t * 3} opacity={Math.min(1, carry * 3)} />
        ) : null}
      </g>
      <circle r={r} fill="none" stroke="#7FE6FF" strokeWidth={4} opacity={0.85} />
      <g transform={`translate(0 ${r + 50})`}>
        <rect x={-(label.length * 9.5 + 30)} y={-32} width={label.length * 19 + 60} height={50} rx={25} fill="rgba(10,16,34,0.88)" stroke={rgba("#7FE6FF", 0.5)} strokeWidth={2} />
        <text x={0} y={2} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={32} fill="#CFF6FF">{label}</text>
      </g>
    </g>
  );
};
