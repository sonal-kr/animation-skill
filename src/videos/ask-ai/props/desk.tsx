/**
 * S01 set: a backlit mechanical keyboard in perspective on a night desk, and the chat monitor above it.
 * Keys are laid out on a keyboard plane (columns in key units, rows back → front) and projected with a
 * simple row perspective, so the same key can be found again for presses (`keyAt`).
 */
import React from "react";
import { springAt, rgba, mix, shade, light } from "../../../components/hybrid-kit";
import { FONT } from "../../only-one/props/cine";
import { PAL } from "./palette";

export const KB = { cx: 960, y0: 760, unit: 112 };
const ROWS: { keys: string[]; off: number }[] = [
  { keys: "1234567890".split(""), off: 0.2 },
  { keys: "QWERTYUIOP".split(""), off: 0.7 },
  { keys: "ASDFGHJKL".split(""), off: 0.95 },
  { keys: "ZXCVBNM,.?".split(""), off: 1.45 },
  { keys: [" "], off: 2.9 },
];
const ROW_S = [0.74, 0.8, 0.87, 0.94, 1.02];
const ROW_Y = [0, 74, 154, 240, 332];
const ROW_W = 11.4; // key units across

export type KeyGeom = { id: string; x: number; y: number; w: number; h: number; s: number; color: string; row: number };

/** keycap colour: palette gradient across the board (cyan → azure → violet → pink → yellow) */
const GRAD = [PAL.cyan, PAL.sky, PAL.azure, PAL.purple, PAL.violet, PAL.pink, PAL.magenta, PAL.yellow];
export const kbColor = (u: number) => {
  const t = Math.max(0, Math.min(0.999, u / ROW_W)) * (GRAD.length - 1);
  const i = Math.floor(t);
  return mix(GRAD[i], GRAD[i + 1], t - i);
};

export const KEYS: KeyGeom[] = (() => {
  const out: KeyGeom[] = [];
  ROWS.forEach((r, ri) => {
    const s = ROW_S[ri];
    const u = KB.unit * s;
    r.keys.forEach((k, ki) => {
      const wU = k === " " ? 5.6 : 0.92;
      const uc = r.off + ki + wU / 2;
      out.push({ id: k, x: KB.cx + (uc - ROW_W / 2) * u, y: KB.y0 + ROW_Y[ri], w: wU * u, h: u * 0.72, s, color: kbColor(uc), row: ri });
    });
    if (ri === 2) {
      const uc = r.off + r.keys.length + 0.1 + 1.0;
      out.push({ id: "ENTER", x: KB.cx + (uc - ROW_W / 2) * u, y: KB.y0 + ROW_Y[ri], w: 2.0 * u, h: u * 0.72, s, color: PAL.yellow, row: ri });
    }
    if (ri === 3) {
      out.push({ id: "SHIFT", x: KB.cx + (0.55 - ROW_W / 2) * u, y: KB.y0 + ROW_Y[ri], w: 1.2 * u, h: u * 0.72, s, color: kbColor(0.5), row: ri });
    }
  });
  return out;
})();

export const keyAt = (ch: string) => KEYS.find((k) => k.id === ch.toUpperCase()) ?? KEYS.find((k) => k.id === " ")!;

/** One keycap. press 0..1 pushes it down and lights it. */
const Keycap: React.FC<{ k: KeyGeom; press: number; bump: number; glow: number }> = ({ k, press, bump, glow }) => {
  const depth = 18 * k.s;
  const down = press * depth * 0.7 - bump;
  const lit = Math.min(1, press * 1.3);
  const capTop = mix(mix(k.color, PAL.night, 0.48), k.color, lit * 0.85);
  const side = shade(mix(k.color, PAL.night, 0.5), 0.35);
  const label = k.id === " " || k.id === "SHIFT" ? "" : k.id === "ENTER" ? "enter ⏎" : k.id;
  const r = k.h * 0.2;
  return (
    <g transform={`translate(${k.x} ${k.y + down})`}>
      {/* underglow leaking from the switch */}
      <ellipse cx={0} cy={depth - down + 6} rx={k.w * 0.62} ry={k.h * 0.32} fill={rgba(k.color, 0.18 + 0.5 * lit + 0.1 * glow)} filter="url(#ab-blur12)" />
      <rect x={-k.w / 2} y={-k.h / 2 + 4} width={k.w} height={k.h + depth - down * 0.4} rx={r} fill={side} />
      <rect x={-k.w / 2} y={-k.h / 2} width={k.w} height={k.h} rx={r} fill={capTop} />
      <rect x={-k.w / 2 + r * 0.5} y={-k.h / 2 + 3} width={k.w - r} height={k.h * 0.22} rx={k.h * 0.1} fill={light(capTop, 0.2)} opacity={0.5} />
      <path d={`M ${-k.w / 2 + r} ${-k.h / 2 + 1.5} L ${k.w / 2 - r} ${-k.h / 2 + 1.5}`} stroke={mix(k.color, "#FFFFFF", 0.5)} strokeWidth={2.5} strokeLinecap="round" opacity={0.5 + 0.5 * lit} />
      {label ? (
        <text x={0} y={k.h * 0.16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={k.id === "ENTER" ? k.h * 0.36 : k.h * 0.42} fill={lit > 0.4 ? "#FFFFFF" : mix(k.color, "#FFFFFF", 0.25)} opacity={0.75 + 0.25 * lit}>
          {label}
        </text>
      ) : null}
    </g>
  );
};

/** The whole board: deck, keys, per-key press + ripple from an impact. */
export const Keyboard: React.FC<{
  frame: number;
  fps: number;
  presses: { id: string; at: number }[];
  enterAt: number;
  enterHold?: number;
}> = ({ frame, fps, presses, enterAt, enterHold = 22 }) => {
  const deckTop = KB.y0 - 70, deckBot = KB.y0 + ROW_Y[4] + 90;
  const wT = ROW_W * KB.unit * ROW_S[0] + 90, wB = ROW_W * KB.unit * ROW_S[4] + 120;
  const enterK = KEYS.find((k) => k.id === "ENTER")!;
  return (
    <g>
      {/* deck */}
      <path d={`M ${KB.cx - wT / 2} ${deckTop} L ${KB.cx + wT / 2} ${deckTop} L ${KB.cx + wB / 2} ${deckBot} L ${KB.cx - wB / 2} ${deckBot} Z`} fill={PAL.ink} stroke={rgba(PAL.azure, 0.5)} strokeWidth={3} strokeLinejoin="round" />
      <path d={`M ${KB.cx - wB / 2} ${deckBot} L ${KB.cx + wB / 2} ${deckBot} L ${KB.cx + wB / 2 - 6} ${deckBot + 34} L ${KB.cx - wB / 2 + 6} ${deckBot + 34} Z`} fill={shade(PAL.deep, 0.55)} />
      <path d={`M ${KB.cx - wB / 2 + 10} ${deckBot + 30} L ${KB.cx + wB / 2 - 10} ${deckBot + 30}`} stroke={PAL.pink} strokeWidth={4} opacity={0.6} filter="url(#ab-blur6)" />
      {KEYS.map((k) => {
        let press = 0;
        for (const p of presses) if (p.id === k.id) press = Math.max(press, springAt(frame, fps, "SNAPPY_POP", p.at) - springAt(frame, fps, "SNAPPY_POP", p.at + 6));
        if (k.id === "ENTER") {
          // anticipation lift, then the heavy slam, held, released
          const lift = frame >= enterAt - 5 && frame < enterAt ? -(frame - (enterAt - 5)) / 5 * 0.25 : 0;
          press = Math.max(press, lift, springAt(frame, fps, "HEAVY_SLAM", enterAt) - springAt(frame, fps, "TACTILE_WEIGHT", enterAt + enterHold));
        }
        // ripple from the Enter slam: neighbours hop in distance order
        const dist = Math.hypot(k.x - enterK.x, (k.y - enterK.y) * 1.6);
        const t = frame - enterAt - 2 - dist / 260;
        const bump = k.id !== "ENTER" && t > 0 ? 9 * Math.exp(-t / 6) * Math.max(0, Math.sin((t / 14) * Math.PI * 2 + 0.2)) * Math.max(0.25, 1 - dist / 1400) : 0;
        const glow = k.id !== "ENTER" && t > 0 ? Math.exp(-t / 10) * Math.max(0, 1 - dist / 1600) : 0;
        return <Keycap key={k.id + k.x} k={k} press={press} bump={bump} glow={glow} />;
      })}
    </g>
  );
};

export const MON = { x: 430, y: 40, w: 1060, h: 600 };
export const SCREEN = { x: MON.x + 26, y: MON.y + 26, w: MON.w - 52, h: MON.h - 70 };

/** Monitor body (bezel, stand) with the screen left open for the chat UI. */
export const Monitor: React.FC<{ glow: number }> = ({ glow }) => (
  <g>
    <rect x={MON.x - 40} y={MON.y - 40} width={MON.w + 80} height={MON.h + 80} rx={60} fill={rgba(PAL.azure, 0.22 * glow)} filter="url(#ab-blur30)" />
    {/* stand */}
    <path d={`M ${960 - 60} ${MON.y + MON.h - 10} L ${960 + 60} ${MON.y + MON.h - 10} L ${960 + 90} ${MON.y + MON.h + 70} L ${960 - 90} ${MON.y + MON.h + 70} Z`} fill={shade(PAL.deep, 0.5)} />
    <rect x={960 - 200} y={MON.y + MON.h + 62} width={400} height={22} rx={11} fill={shade(PAL.deep, 0.35)} />
    <rect x={MON.x} y={MON.y} width={MON.w} height={MON.h} rx={34} fill={shade(PAL.violet, 0.55)} />
    <rect x={MON.x + 3} y={MON.y + 3} width={MON.w - 6} height={MON.h - 6} rx={32} fill="none" stroke={rgba(PAL.sky, 0.55)} strokeWidth={3} />
    <circle cx={960} cy={MON.y + MON.h - 22} r={5} fill={PAL.lime} opacity={0.9} />
  </g>
);
