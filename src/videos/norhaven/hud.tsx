/** The only overlay: DAY and three lanes with the number of lit blocks. It glides in when a number matters and leaves again. Numbers come straight from the map, so they can never disagree. */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { counts } from "./blocks";
import { SHOT } from "./cues";
import { LANE } from "./palette";
import { ss } from "./three/ease";
const a = (n: number, w = 0) => SHOT[n].a + w, b = (n: number, w = 0) => SHOT[n].b + w;
/** day and lanes together */
export const FULL: [number, number][] = [[a(10, 236), b(11, -30)], [a(23, 40), b(23)], [a(28, 300), b(28)], [a(33), b(34, -30)], [a(40, 60), b(40)], [a(45, 70), a(45, 330)], [a(49, 140), b(49)], [a(55), b(56)], [a(60, 100), b(60)], [a(62, 380), b(62)], [a(70, 70), b(70)], [a(80, 20), b(80, -20)], [a(100, 230), a(102, 150)]];
/** only the day: at the start of a new time */
export const STAMP: [number, number][] = [[a(18, 6), b(18, -20)], [a(21, 10), a(21, 170)], [a(24, 8), a(24, 170)], [a(26, 8), a(26, 170)], [a(29, 8), a(29, 170)], [a(35, 8), a(35, 190)], [a(43, 8), a(43, 170)], [a(47, 8), a(47, 190)], [a(53, 8), a(53, 190)], [a(58, 8), a(58, 170)], [a(61, 8), a(61, 170)], [a(66, 8), a(66, 160)], [a(71, 8), a(71, 190)], [a(76, 8), a(76, 190)], [a(77, 30), a(77, 190)], [a(81, 80), a(81, 240)], [a(85, 8), a(85, 170)], [a(89, 6), b(89, -16)], [a(90, 8), a(90, 170)], [a(91, 8), a(91, 170)], [a(92, 8), a(92, 170)], [a(94, 8), a(94, 190)]];
const k = (f: number, w: [number, number][]) => Math.max(0, ...w.map(([p, q]) => (f < p || f > q ? 0 : ss(f, p, p + 24) * (1 - ss(f, q - 20, q)))));
const dayAt = (f: number) => { let d = 1; for (const s of Object.values(SHOT)) if (f >= s.a) d = s.day; const n = SHOT[89]; if (f >= n.a && f < n.b) d = f < n.a + 140 ? 94 : 95; return d; };
export const HUD: React.FC = () => {
  const f = useCurrentFrame(), full = k(f, FULL), only = Math.max(full, k(f, STAMP)); if (only < 0.004) return null; const c = counts(f).slice(1), before = counts(f - 34).slice(1), sh = "0 2px 12px rgba(2,8,40,.85), 0 0 3px rgba(2,8,40,.9)";
  return <AbsoluteFill style={{ fontFamily: "Nunito, sans-serif", color: "#fff" }}>
    <div style={{ position: "absolute", top: 36, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: only, transform: `translateY(${(1 - only) * -20}px)` }}><div style={{ display: "flex", alignItems: "center", gap: 38 * full, padding: "12px 34px 14px", borderRadius: 22, background: "linear-gradient(180deg, rgba(6,16,62,.80), rgba(4,10,42,.86))", boxShadow: "0 10px 34px rgba(1,4,24,.45), inset 0 0 0 1.5px rgba(150,190,255,.20)" }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 12, textShadow: sh }}><span style={{ fontWeight: 800, fontSize: 26, letterSpacing: 5, opacity: 0.92 }}>DAY</span><span style={{ fontWeight: 900, fontSize: 56, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{dayAt(f)}</span></div>
      {full > 0.004 ? ["JUNIPER", "LEDGER", "CINDER"].map((n, i) => { const down = c[i] < before[i], red = down ? Math.max(0, Math.sin(((f % 34) / 34) * Math.PI)) : 0, w = Math.max(0, c[i] / 40);
        return <div key={n} style={{ width: 236 * full, overflow: "hidden", opacity: full, display: "flex", flexDirection: "column", gap: 7 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", textShadow: sh, whiteSpace: "nowrap" }}><span style={{ fontWeight: 800, fontSize: 25, letterSpacing: 2.2, color: LANE[i] }}>{n}</span><span style={{ fontWeight: 900, fontSize: 42, lineHeight: 1, fontVariantNumeric: "tabular-nums", color: red > 0.05 ? `rgb(255,${Math.round(255 - 200 * red)},${Math.round(255 - 180 * red)})` : "#fff" }}>{c[i]}</span></div>
          <div style={{ height: 9, borderRadius: 5, background: "rgba(8,20,70,.62)", boxShadow: "0 0 0 1px rgba(255,255,255,.14)" }}><div style={{ height: 9, borderRadius: 5, width: `${Math.min(100, w * 100)}%`, background: red > 0.05 ? "#FF3B4E" : LANE[i], boxShadow: `0 0 12px ${LANE[i]}` }} /></div>
        </div>; }) : null}
    </div></div></AbsoluteFill>;
};
