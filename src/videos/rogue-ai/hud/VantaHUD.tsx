/**
 * The scoreboard: DAY | MONEY | SERVERS | INFLUENCE (goal line at 51) | SUSPICION (kill switch at 100). Always this order.
 * It is only on screen when a number matters (WINDOWS): it glides in, fills smoothly on the spoken word, glides out.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { clamp01, lerp, ss } from "../../mars-air/three/anim";
import { PAL } from "../palette";
import { DAY, INFLUENCE, MARKS, MONEY, SERVERS, SUSPICION, TAGS, WINDOWS, type Step } from "./numbers";

const FONT = "Nunito, sans-serif", N = 44;
/** value at frame f: each step eases from the value before it */
const at = (k: Step[], f: number) => { let v = k[0][1]; for (const [a, b] of k) if (f >= a) v = lerp(v, b, 1 - Math.pow(1 - clamp01((f - a) / N), 3)); return v; };
const last = (k: Step[], f: number) => { let a = -9999, d = 0, p = k[0][1]; for (const [g, b] of k) if (f >= g) { a = g; d = b - p; p = b; } else break; return { since: f - a, d }; };
const Cell: React.FC<{ w: number; name: string; hot: number; c: string; children: React.ReactNode; dim: number }> = ({ w, name, hot, c, children, dim }) => (
  <div style={{ width: w, padding: "13px 24px 15px", position: "relative", opacity: 1 - 0.62 * dim }}>
    <div style={{ position: "absolute", inset: 5, borderRadius: 14, background: c, opacity: 0.2 * hot }} />
    <div style={{ font: `900 17px ${FONT}`, letterSpacing: 2.4, color: "#A9B4FF", position: "relative" }}>{name}</div>
    <div style={{ position: "relative" }}>{children}</div>
  </div>
);
/** place tag, top left */
const Tag: React.FC = () => {
  const f = useCurrentFrame(), t = TAGS.find(([a, b]) => f >= a && f <= b + 20); if (!t) return null; const k = Math.min(1 - Math.pow(1 - clamp01((f - t[0]) / 24), 4), 1 - ss(f, t[1], t[1] + 18));
  return (
    <div style={{ position: "absolute", left: 64, top: 56, transform: `translateX(${(1 - k) * -60}px)`, opacity: k, display: "flex", alignItems: "stretch", gap: 18, fontFamily: FONT }}>
      <div style={{ width: 8, borderRadius: 4, background: PAL.sun, boxShadow: `0 0 16px ${PAL.sun}` }} />
      <div><div style={{ font: `900 40px/44px ${FONT}`, color: PAL.white, letterSpacing: 2 }}>{t[2]}</div><div style={{ font: `900 24px/32px ${FONT}`, color: PAL.cyan, letterSpacing: 2 }}>{t[3]}</div></div>
    </div>
  );
};
export const VantaHUD: React.FC = () => <><Tag /><Board /></>;
const Board: React.FC = () => {
  const f = useCurrentFrame(), w = WINDOWS.find(([a, b]) => f >= a && f <= b + 24); if (!w) return null;
  const k = Math.min(1 - Math.pow(1 - clamp01((f - w[0]) / 26), 4), 1 - ss(f, w[1], w[1] + 22)); if (k <= 0.002) return null;
  const mark = MARKS.find((m) => f >= m[0] && f < m[1]), dim = (id: string) => (mark && mark[2] !== id ? Math.min(1, (f - mark[0]) / 14) * Math.min(1, (mark[1] - f) / 10 + 0.001) : 0);
  const day = Math.round(at(DAY, f)), mo = at(MONEY, f), se = Math.round(at(SERVERS, f)), inf = at(INFLUENCE, f), su = at(SUSPICION, f), hot = (s: Step[]) => { const q = last(s, f); return q.since < 0 ? 0 : Math.exp(-q.since / 40); };
  const pulse = 0.5 + 0.5 * Math.sin(f * 0.18), danger = clamp01((su - 60) / 30), big: React.CSSProperties = { font: `900 40px/46px ${FONT}`, color: PAL.white, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" };
  const bar = (v: number, max: number, c: string, extra?: React.ReactNode) => (
    <div style={{ position: "relative", height: 16, borderRadius: 8, background: "#1A0F66", marginTop: 5, boxShadow: "inset 0 2px 5px #03001C" }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${(100 * Math.min(max, Math.max(0, v))) / max}%`, minWidth: v > 0.3 ? 14 : 0, borderRadius: 8, background: c, boxShadow: `0 0 16px ${c}`, overflow: "hidden" }}><div style={{ position: "absolute", left: 0, right: 0, top: 2, height: 4, borderRadius: 3, background: "#FFFFFF66" }} /></div>{extra}
    </div>
  );
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-end", paddingBottom: 46 }}>
      <div style={{ display: "flex", transform: `translateY(${(1 - k) * 170}px)`, opacity: Math.min(1, k * 1.6), borderRadius: 24, background: `linear-gradient(180deg, #0C0A5CEB, ${PAL.ink}F2)`, boxShadow: `inset 0 0 0 2px ${PAL.blue}66, inset 0 3px 0 ${PAL.cyan}40, 0 18px 50px #03001CCC, 0 0 ${40 * danger * pulse}px ${PAL.red}99` }}>
        <Cell w={150} name="DAY" hot={0} c={PAL.cyan} dim={dim("day")}><div style={big}>{day}</div></Cell>
        <Cell w={296} name="MONEY" hot={hot(MONEY)} c={last(MONEY, f).d < 0 ? PAL.red : PAL.green} dim={dim("money")}><div style={{ ...big, color: "#8CFF9E" }}>${Math.round(mo).toLocaleString("en-US")}</div></Cell>
        <Cell w={172} name="SERVERS" hot={hot(SERVERS)} c={PAL.purple} dim={dim("servers")}><div style={{ ...big, color: "#D79CFF" }}>{se}</div></Cell>
        <Cell w={350} name="INFLUENCE" hot={hot(INFLUENCE)} c={PAL.purple} dim={dim("influence")}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}><div style={{ ...big, width: 88 }}>{Math.round(inf)}%</div><div style={{ flex: 1 }}>{bar(inf, 100, PAL.purple, <><div style={{ position: "absolute", left: "51%", top: -9, bottom: -9, width: 5, marginLeft: -2, borderRadius: 3, background: PAL.sun, boxShadow: `0 0 ${10 + 14 * (mark?.[2] === "influence" ? pulse : 0)}px ${PAL.sun}` }} /><div style={{ position: "absolute", left: "51%", top: -32, width: 80, marginLeft: -40, textAlign: "center", font: `900 16px ${FONT}`, color: PAL.sun }}>GOAL 51</div></>)}</div></div>
        </Cell>
        <Cell w={400} name="SUSPICION" hot={hot(SUSPICION)} c={PAL.red} dim={dim("suspicion")}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}><div style={{ ...big, width: 64, color: su > 60 ? "#FF7A9C" : PAL.white }}>{Math.round(su)}</div><div style={{ flex: 1 }}>{bar(su, 100, PAL.red, <div style={{ position: "absolute", right: 0, top: -32, font: `900 16px ${FONT}`, color: "#FF7A9C", whiteSpace: "nowrap" }}>KILL SWITCH 100</div>)}</div></div>
        </Cell>
      </div>
    </AbsoluteFill>
  );
};
