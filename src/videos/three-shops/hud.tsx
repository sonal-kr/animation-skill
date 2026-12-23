/** The money board: glides in when a number is spoken, counts, glides out. DAY, then ChatGPT, Claude, Grok, always in this order. */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { from, say, to } from "./cues";
import { LANE, PAL } from "./palette";
type Lane = "gpt" | "claude" | "grok";
/** a value changes on its spoken word */
interface Change { f: number; day: number; lane: Lane; v: number; debt?: number }
const C: Change[] = [
  { f: say(16, "three"), day: 1, lane: "gpt", v: 320 }, { f: say(18, "Black"), day: 1, lane: "grok", v: 795, debt: 400 }, { f: say(20, "$21"), day: 1, lane: "claude", v: 695 },
  { f: say(30, "778"), day: 7, lane: "gpt", v: 778 }, { f: say(30, "720"), day: 7, lane: "claude", v: 720 }, { f: say(30, "637"), day: 7, lane: "grok", v: 637, debt: 400 },
  { f: say(42, "every"), day: 14, lane: "grok", v: 731, debt: 400 }, { f: say(43, "$23"), day: 14, lane: "claude", v: 697 }, { f: say(45, "338"), day: 14, lane: "gpt", v: 995 },
  { f: say(62, "1203"), day: 21, lane: "gpt", v: 1203 }, { f: say(62, "495"), day: 21, lane: "claude", v: 495 }, { f: say(63, "422"), day: 21, lane: "grok", v: 422, debt: 400 },
  { f: say(69, "$17"), day: 22, lane: "grok", v: 17, debt: 400 }, { f: say(72, "back"), day: 30, lane: "grok", v: 765, debt: 0 }, { f: say(73, "900"), day: 30, lane: "gpt", v: 2653 }, { f: say(74, "140"), day: 22, lane: "claude", v: 140 },
  { f: say(84, "$595"), day: 30, lane: "claude", v: 595 },
];
/** when the board is on screen, and the day it shows */
const SHOW: { a: number; b: number; day: number }[] = [
  { a: say(16, "By") - 8, b: to(16) - 4, day: 1 }, { a: say(18, "sign") - 10, b: to(18) - 6, day: 1 }, { a: say(20, "pays") - 20, b: to(20) - 10, day: 1 }, { a: from(30) + 4, b: to(31) - 14, day: 7 },
  { a: say(42, "spends"), b: say(43, "Meanwhile") + 20, day: 14 }, { a: say(43, "And") - 10, b: say(43, "Nadia's") + 60, day: 14 }, { a: say(45, "sells") - 14, b: say(45, "sends") + 10, day: 14 }, { a: say(62, "ChatGPT") - 26, b: to(63) - 16, day: 21 },
  { a: say(69, "puts") - 10, b: to(69) - 8, day: 22 }, { a: say(72, "Grock") - 10, b: to(72) - 6, day: 30 }, { a: say(73, "They") - 6, b: to(73) - 8, day: 30 }, { a: say(74, "And") - 8, b: to(74) - 8, day: 22 }, { a: from(82) + 6, b: to(84) - 10, day: 30 },
];
const ease = (x: number) => { const t = Math.min(1, Math.max(0, x)); return 1 - Math.pow(1 - t, 3); };
/** the number of a lane at a frame: counts over 42 frames */
const value = (l: Lane, f: number) => { let v = 1000, from0 = 1000, at = -999, debt = 0, d0 = 0; for (const c of C) if (c.lane === l && c.f <= f) { from0 = v; v = c.v; at = c.f; d0 = debt; if (c.debt !== undefined) debt = c.debt; } const k = ease((f - at) / 42); return { v: Math.round(from0 + (v - from0) * k), debt: Math.round(d0 + (debt - d0) * k), hot: Math.exp(-Math.max(0, f - at) / 40) * (f >= at ? 1 : 0) }; };
export const HUD: React.FC = () => { const f = useCurrentFrame(), w = SHOW.find((s) => f >= s.a - 2 && f < s.b + 24); if (!w) return null; const k = ease((f - w.a) / 24) * (1 - ease((f - w.b) / 22)), names: [Lane, string][] = [["gpt", "ChatGPT"], ["claude", "Claude"], ["grok", "Grok"]];
  return <AbsoluteFill style={{ fontFamily: "Nunito", pointerEvents: "none" }}><div style={{ position: "absolute", top: 40, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 14, transform: `translateY(${(1 - k) * -130}px)`, opacity: Math.min(1, k * 1.6) }}>
    <div style={{ ...box, minWidth: 128, justifyContent: "center", gap: 10 }}><span style={{ fontSize: 24, fontWeight: 800, color: PAL.cyan, letterSpacing: 2 }}>DAY</span><span style={{ fontSize: 42, fontWeight: 900, color: "#fff", lineHeight: 1 }}>{w.day}</span></div>
    {names.map(([l, n]) => { const q = value(l, f), c = l === "gpt" ? LANE.gpt : l === "claude" ? LANE.claude : LANE.grok; return <div key={l} style={{ ...box, minWidth: 262, boxShadow: `0 10px 34px rgba(2,8,60,.42), 0 0 ${26 * q.hot}px ${c}` }}><div style={{ width: 9, alignSelf: "stretch", borderRadius: 5, background: c }} /><div style={{ display: "flex", flexDirection: "column", flex: 1 }}><span style={{ fontSize: 21, fontWeight: 800, color: c, lineHeight: 1.05 }}>{n}</span><span style={{ fontSize: 40, fontWeight: 900, color: "#fff", lineHeight: 1.05, fontVariantNumeric: "tabular-nums", transform: `scale(${1 + 0.07 * q.hot})`, transformOrigin: "left center" }}>${q.v.toLocaleString("en-US")}</span></div>{l === "grok" && q.debt > 0 ? <div style={{ textAlign: "right", paddingRight: 4 }}><div style={{ fontSize: 16, fontWeight: 800, color: PAL.sun, letterSpacing: 1 }}>DEBT</div><div style={{ fontSize: 26, fontWeight: 900, color: PAL.sun, lineHeight: 1 }}>{q.debt}</div></div> : null}</div>; })}
  </div></AbsoluteFill>; };
const box: React.CSSProperties = { display: "flex", alignItems: "center", gap: 14, height: 84, padding: "0 20px 0 14px", borderRadius: 20, background: "linear-gradient(180deg, rgba(10,28,140,.90), rgba(6,14,84,.92))", border: "2px solid rgba(140,190,255,.32)", boxShadow: "0 10px 34px rgba(2,8,60,.42)" };
