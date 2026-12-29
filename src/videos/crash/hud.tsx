/** The only overlay: day, the market with its red mark at 800, three lanes of money. It glides in when a number matters and leaves again. */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { from as F, say } from "./cues";
import { day, market, MONEY, MOVES } from "./market";
import { CIN, JUN, LED, RED } from "./palette";
import { clamp01, ss } from "./three/kit";
export const SHOWS: [number, number][] = [[F(11) + 40, F(13) - 30], [say(26, "40") - 60, F(27) + 70], [say(29, "jumps") - 66, F(30) + 40], [F(38) + 2, F(39) + 40], [say(39, "half") - 40, say(39, "980") + 60], [say(46, "40") - 50, F(47) + 60], [say(51, "40") - 64, F(52) + 50], [say(53, "high") - 50, say(54, "985") + 74], [F(60) + 2, F(61) - 40], [F(65) + 2, F(66) + 10], [F(69) + 8, F(69) + 226], [F(77) + 2, say(77, "over") + 150], [say(80, "climbed") - 50, say(80, "nobody's") + 10], [F(90) + 2, say(94, "crash") + 64], [say(103, "850") - 56, F(104) + 60], [say(111, "stopped") - 60, F(112) + 40]];
const JMP = say(80, "climbed"), JMP2 = say(80, "910") + 6;
const points = (f: number) => (f > F(80) - 41 && f < JMP2 ? 820 + 90 * ss(f, JMP, JMP2) : market(f));
const money = (f: number, w: 0 | 1 | 2) => { let i = 0; while (i < MONEY.length - 1 && f >= MONEY[i + 1][0]) i++; const b = MONEY[i][w + 1], a = i ? MONEY[i - 1][w + 1] : b, at = MONEY[i][0]; return { v: a + (b - a) * ss(f, at, at + 40), red: b < a ? pulse(f - at) : 0, up: b > a ? pulse(f - at) : 0 }; };
const pulse = (t: number) => (t < 0 ? 0 : ss(t, 0, 7) * (1 - ss(t, 34, 74)));
const drop = (f: number) => { let k = 0; MOVES.forEach((m, i) => { if (i && !m.jump && m.to < MOVES[i - 1].to) k = Math.max(k, pulse(f - m.at)); }); return k; };
const usd = (v: number) => (v >= 999.5 ? "$" + (Math.round(v / 10) / 100).toFixed(2).replace(/0$/, "").replace(/\.0$/, "") + "B" : "$" + Math.round(v / 10) * 10 + "M");
const mix = (a: string, b: string, k: number) => { const h = (s: string, i: number) => parseInt(s.slice(1 + i * 2, 3 + i * 2), 16); return `rgb(${[0, 1, 2].map((i) => Math.round(h(a, i) + (h(b, i) - h(a, i)) * k)).join(",")})`; };
const LO = 700, W = 330, X = (v: number) => clamp01((v - LO) / (1000 - LO)) * W;
const Cap: React.FC<{ t: string }> = ({ t }) => <span style={{ fontWeight: 800, fontSize: 19, letterSpacing: 2.6, opacity: 0.82, whiteSpace: "nowrap" }}>{t}</span>;
const Bar = () => <div style={{ width: 2, background: "rgba(190,225,255,.18)" }} />;
export const HUD: React.FC = () => {
  const f = useCurrentFrame(), w = SHOWS.find((q) => f >= q[0] && f <= q[1]); if (!w) return null; const on = ss(f, w[0], w[0] + 26) * (1 - ss(f, w[1] - 22, w[1])); if (on < 0.004) return null;
  const v = points(f), d = drop(f), low = v <= 800.5 ? 1 : 0;
  return <AbsoluteFill style={{ fontFamily: "Nunito, sans-serif", color: "#fff" }}><div style={{ position: "absolute", top: 34, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: on, transform: `translateY(${(1 - on) * -30}px)` }}>
    <div style={{ display: "flex", gap: 34, padding: "14px 36px 14px", borderRadius: 24, background: "linear-gradient(180deg, rgba(6,26,48,.80), rgba(3,14,32,.88))", boxShadow: `0 12px 36px rgba(1,8,24,.40), inset 0 0 0 1.5px ${mix("#4C7A9C", RED, Math.max(d, low * 0.8))}` }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", minWidth: 62 }}><span style={{ fontWeight: 900, fontSize: 50, lineHeight: "50px", fontVariantNumeric: "tabular-nums" }}>{day(f)}</span><Cap t="DAY" /></div>
      <Bar />
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24, height: 50 }}><span style={{ fontWeight: 900, fontSize: 54, lineHeight: "50px", fontVariantNumeric: "tabular-nums", minWidth: 128, textAlign: "right", color: mix("#FFFFFF", "#FF5A6E", Math.max(d, low)) }}>{Math.round(v)}</span>
          <svg width={W} height={42} style={{ overflow: "visible" }}><rect x={0} y={13} width={W} height={16} rx={8} fill="rgba(190,225,255,.18)" /><rect x={0} y={13} width={Math.max(16, X(v))} height={16} rx={8} fill={mix("#8FE9FF", RED, Math.max(d, low))} /><rect x={X(800) - 2.5} y={2} width={5} height={38} rx={2.5} fill={RED} stroke="rgba(3,14,32,.9)" strokeWidth={2} /></svg></div>
        <div style={{ display: "flex" }}><div style={{ width: 128, textAlign: "right" }}><Cap t="MARKET" /></div><div style={{ position: "relative", marginLeft: 24, width: W }}><span style={{ position: "absolute", left: X(800) - 30, width: 60, textAlign: "center", top: 0, fontWeight: 900, fontSize: 19, color: "#FF6A7C" }}>800</span></div></div>
      </div>
      <Bar />
      {([["JUNIPER", JUN], ["LEDGER", LED], ["CINDER", CIN]] as const).map(([n, c], i) => { const m = money(f, i as 0 | 1 | 2); return <div key={n} style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "space-between", minWidth: 132 }}><span style={{ fontWeight: 900, fontSize: 40, lineHeight: "50px", fontVariantNumeric: "tabular-nums", color: m.red > 0 ? mix("#FFFFFF", "#FF4A60", m.red) : mix("#FFFFFF", c, m.up), transform: `scale(${1 + 0.10 * Math.max(m.red, m.up)})` }}>{usd(m.v)}</span><div style={{ display: "flex", alignItems: "center", gap: 9 }}><div style={{ width: 15, height: 15, borderRadius: 5, background: c, boxShadow: `0 0 10px ${c}` }} /><Cap t={n} /></div></div>; })}
    </div></div></AbsoluteFill>;
};
