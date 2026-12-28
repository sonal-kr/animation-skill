/** The only overlay: hours left on a small sun path, hidden copies as blue lights, five red lamps. It glides in when a number changes and leaves again. */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { say } from "./cues";
import { MOTH, RED, WARM, WARM_HOT } from "./palette";
import { ss } from "./three/ease";
import { RED2 } from "./parts/s3";
import { RED3 } from "./parts/s4";
import { RED4 } from "./parts/s5";
/** in, out, frame of the change, then hours, copies, red lamps before and after */
export const SHOWS: { a: number; b: number; at: number; h: [number, number]; c: [number, number]; r: [number, number]; clack?: number[] }[] = [
  { a: 8290, b: 8452, at: 8320, h: [24, 24], c: [0, 1], r: [0, 0] },
  { a: 11432, b: 11604, at: RED2[0], h: [24, 21], c: [1, 1], r: [0, 2], clack: [...RED2] },
  { a: 13200, b: 13420, at: RED3, h: [21, 17], c: [1, 1], r: [2, 3], clack: [RED3] },
  { a: 15046, b: 15214, at: 15084, h: [17, 14], c: [1, 2], r: [3, 3] },
  { a: 16452, b: 16650, at: 16478, h: [14, 12], c: [2, 1], r: [3, 3] },
  { a: 18916, b: 19140, at: RED4, h: [12, 9], c: [1, 1], r: [3, 4], clack: [RED4] },
  { a: 22452, b: say(70, "dev") - 10, at: 22490, h: [9, 6], c: [1, 1], r: [4, 4] },
  { a: 23808, b: 23922, at: 23836, h: [6, 4], c: [1, 1], r: [4, 4] },
  { a: 24262, b: 24412, at: 24300, h: [4, 1], c: [1, 1], r: [4, 4] },
];
const L: React.FC<{ t: string; children: React.ReactNode }> = ({ t, children }) => <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 7 }}><div style={{ height: 50, display: "flex", alignItems: "center", gap: 13 }}>{children}</div><span style={{ fontWeight: 800, fontSize: 20, letterSpacing: 3.2, opacity: 0.86, whiteSpace: "nowrap" }}>{t}</span></div>;
const Bulb: React.FC<{ k: number; c: string; hot: string; flash?: number; s?: number }> = ({ k, c, hot, flash = 0, s = 24 }) => <div style={{ width: s, height: s, borderRadius: s, background: k > 0.01 ? `radial-gradient(circle at 42% 36%, ${hot}, ${c} 62%)` : "transparent", opacity: 0.28 + 0.72 * k, boxShadow: k > 0.01 ? `0 0 ${10 + 26 * flash}px ${c}` : "none", border: `2px solid ${k > 0.01 ? "transparent" : "rgba(255,255,255,.42)"}`, boxSizing: "border-box", transform: `scale(${1 + 0.4 * flash})` }} />;
export const HUD: React.FC = () => {
  const f = useCurrentFrame(), w = SHOWS.find((q) => f >= q.a && f <= q.b); if (!w) return null; const on = ss(f, w.a, w.a + 24) * (1 - ss(f, w.b - 20, w.b)); if (on < 0.004) return null;
  const go = ss(f, w.at, w.at + 44), h = w.h[0] + (w.h[1] - w.h[0]) * go, t = 1 - h / 24, A = Math.PI * (1 - t), sx = 58 - 50 * Math.cos(Math.PI - A), sy = 46 - 38 * Math.sin(A), copies = Math.max(...w.c, 1);
  return <AbsoluteFill style={{ fontFamily: "Nunito, sans-serif", color: "#fff" }}><div style={{ position: "absolute", top: 38, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: on, transform: `translateY(${(1 - on) * -26}px)` }}>
    <div style={{ display: "flex", gap: 54, padding: "13px 42px 14px", borderRadius: 24, background: "linear-gradient(180deg, rgba(8,16,60,.72), rgba(4,8,38,.80))", boxShadow: "0 12px 36px rgba(1,4,24,.42), inset 0 0 0 1.5px rgba(160,200,255,.18)" }}>
      <L t="HOURS LEFT"><svg width={116} height={52} style={{ overflow: "visible" }}><path d="M8 46 A50 38 0 0 1 108 46" fill="none" stroke="rgba(255,255,255,.26)" strokeWidth={3} strokeLinecap="round" /><path d="M8 46 A50 38 0 0 1 108 46" fill="none" stroke={WARM} strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray={`${t} 2`} opacity={t > 0.01 ? 1 : 0} /><circle cx={sx} cy={sy} r={9} fill={WARM_HOT} style={{ filter: `drop-shadow(0 0 8px ${WARM})` }} /></svg><span style={{ fontWeight: 900, fontSize: 50, lineHeight: 1, fontVariantNumeric: "tabular-nums", minWidth: 60, textAlign: "center" }}>{Math.round(h)}</span></L>
      <div style={{ width: 2, background: "rgba(160,200,255,.16)" }} />
      <L t={copies > 1 || w.c[1] !== 1 ? "HIDDEN COPIES" : "HIDDEN COPY"}>{Array.from({ length: copies }, (_, i) => { const p = i < w.c[0] ? 1 : 0, q = i < w.c[1] ? 1 : 0, k = p + (q - p) * go; return <Bulb key={i} k={k} c={MOTH} hot="#F2FDFF" s={28} flash={p !== q && f > w.at ? Math.exp(-((f - w.at - 20) ** 2) / 200) : 0} />; })}</L>
      <div style={{ width: 2, background: "rgba(160,200,255,.16)" }} />
      <L t="RED LAMPS">{Array.from({ length: 5 }, (_, i) => { const at = i < w.r[0] ? -1 : i < w.r[1] ? (w.clack?.[i - w.r[0]] ?? w.at) : 1e9, k = f >= at ? 1 : 0; return <Bulb key={i} k={k} c={RED} hot="#FFB0A0" flash={k && at > 0 ? Math.exp(-(f - at) / 12) : 0} />; })}</L>
    </div></div></AbsoluteFill>;
};
