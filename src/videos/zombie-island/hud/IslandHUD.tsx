/**
 * The scoreboard. Same numbers and lane order as the planned locked HUD (JUNIPER, LEDGER, CINDER, HUMANS, never swapped),
 * but it is NOT on screen all the time: it glides in when numbers matter (SHOW windows), fills smoothly, and glides out.
 *   mode "alive" = name + ALIVE only (calm, used while the story is being set up)
 *   mode "full"  = ALIVE, LOST, WALL, FOOD, flags, and the red chunk that shows who was just lost
 * Every value is a pure function of the global frame.
 */
import React from "react";
import { useCurrentFrame } from "remotion";
import { clamp01, lerp, sp, ss } from "../../mars-air/three/anim";
import { AI, LANES, PAL, type LaneId } from "../palette";
import { PLACES, type PlaceId } from "./places";
import { HUD_KEYS, type HudKey, type LaneState } from "./timeline";

export interface HudWindow { from: number; to: number; mode: "alive" | "full"; /** count every bar up from zero as it arrives */ fill?: boolean }
/** while a row is being explained it is lit and the others step back */
export interface Mark { from: number; to: number; row: "alive" | "lost" | "wall" | "food"; text: string }
export interface PlaceWindow { from: number; to: number; place: PlaceId; island: LaneId | "all" }
const FONT = "Nunito, sans-serif", TWEEN = 40, GHOST_HOLD = 20, GHOST_DRAIN = 40, SCALE = 1100;
const glass: React.CSSProperties = { background: `linear-gradient(180deg, ${PAL.deep}D9, ${PAL.ink}E0)`, boxShadow: `inset 0 0 0 2px ${PAL.blue}40, inset 0 2px 0 ${PAL.cyan}30, 0 14px 34px ${PAL.ink}99`, color: PAL.white, fontFamily: FONT };
/** eased 0–1 with a soft landing */
const glide = (f: number, a: number, n: number) => { const x = clamp01((f - a) / n); return 1 - Math.pow(1 - x, 4); };
const num = (n: number) => Math.round(n).toLocaleString("en-US");

const Bar: React.FC<{ v: number; max: number; c: string; lite: string; ghost?: number; h: number; low?: boolean }> = ({ v, max, c, lite, ghost, h, low }) => (
  <div style={{ position: "relative", height: h, borderRadius: h, background: `${PAL.ink}CC`, overflow: "hidden", boxShadow: `inset 0 0 0 1.5px ${c}44` }}>
    {ghost !== undefined && <div style={{ position: "absolute", inset: 0, width: `${clamp01(ghost / max) * 100}%`, background: PAL.pink, borderRadius: h }} />}
    <div style={{ position: "absolute", inset: 0, width: `${clamp01(v / max) * 100}%`, background: low ? PAL.magenta : `linear-gradient(90deg, ${c}, ${lite})`, borderRadius: h, boxShadow: `0 0 18px ${low ? PAL.magenta : c}99` }} />
    <div style={{ position: "absolute", left: 4, right: 4, top: 2, height: h * 0.28, borderRadius: h, background: "#FFFFFF38" }} />
  </div>
);

const Lane: React.FC<{ id: LaneId; now: LaneState; was: LaneState; at: number; f: number; arrive: number; mode: "alive" | "full"; fill: number; focus: boolean; lit: (row: Mark["row"]) => number }> = ({ id, now, was, at, f, arrive, mode, fill, focus, lit }) => {
  const c = AI[id], k = glide(f, at, TWEEN), t = f - at, v = (a: number, b: number) => lerp(a, b, k), lostWas = was.lost, lostNow = now.lost;
  const hit = now.alive < was.alive, flash = hit ? Math.max(0, 1 - Math.max(0, t) / 34) * (t >= 0 ? 1 : 0) : 0, ghost = hit && t >= 0 ? lerp(was.alive, now.alive, glide(f, at + GHOST_HOLD, GHOST_DRAIN)) : undefined, alive = v(was.alive, now.alive) * fill, food = v(was.food ?? now.food ?? 0, now.food ?? 0) * fill, wall = v(was.wall ?? now.wall ?? 0, now.wall ?? 0) * fill;
  const on = (r: Mark["row"]): React.CSSProperties => ({ opacity: 0.34 + 0.66 * lit(r), transform: `scale(${0.985 + 0.015 * lit(r)})`, transformOrigin: "left center" });
  const row: React.CSSProperties = { display: "grid", gridTemplateColumns: "58px 1fr 46px", alignItems: "center", gap: 10, marginTop: 8, fontSize: 16, fontWeight: 900, letterSpacing: 1 };
  return (
    <div style={{ ...glass, position: "relative", width: 340, padding: "14px 20px 16px 26px", marginBottom: 14, borderRadius: 22, boxSizing: "border-box", overflow: "hidden", opacity: clamp01(arrive * 1.6), transform: `translateX(${(1 - arrive) * 420}px) scale(${focus ? 1.03 : 1})`, outline: flash > 0.02 ? `${3 + flash * 4}px solid ${PAL.pink}` : "none" }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 8, background: c.main, boxShadow: `0 0 22px ${c.main}` }} />
      <div style={{ display: "flex", alignItems: "baseline", gap: 8, ...(mode === "full" ? { opacity: 0.45 + 0.55 * lit("alive") } : {}) }}>
        <span style={{ fontSize: 21, fontWeight: 900, letterSpacing: 3, color: c.main }}>{c.name}</span><span style={{ flex: 1 }} />
        <span style={{ fontSize: 34, lineHeight: 1, fontWeight: 900, fontVariantNumeric: "tabular-nums" }}>{num(alive)}</span><span style={{ fontSize: 14, fontWeight: 900, opacity: 0.75, letterSpacing: 1.5 }}>ALIVE</span>
      </div>
      <div style={{ marginTop: 9, ...(mode === "full" ? on("alive") : {}) }}><Bar v={alive} max={SCALE} c={c.main} lite={c.lite} ghost={ghost} h={14} /></div>
      {mode === "full" && <>
        <div style={{ ...row, ...on("lost") }}><span>LOST</span><Bar v={v(lostWas, lostNow)} max={SCALE} c={PAL.pink} lite={PAL.magenta} h={9} /><span style={{ textAlign: "right", color: PAL.pink }}>{num(v(lostWas, lostNow))}</span></div>
        <div style={{ ...row, ...on("wall") }}><span>WALL</span>{now.wall === null ? <span style={{ color: c.lite, letterSpacing: 2 }}>STANDING</span> : <Bar v={wall} max={100} c={PAL.white} lite={PAL.white} h={9} />}<span style={{ textAlign: "right" }}>{now.wall === null ? "" : num(wall)}</span></div>
        {now.food !== null && <div style={{ ...row, ...on("food") }}><span>FOOD</span><Bar v={food} max={120} c={PAL.sun} lite={PAL.sun} h={9} low={now.food < 14} /><span style={{ textAlign: "right" }}>{num(food)}d</span></div>}
        {(now.frozen > 0 || now.flags.length > 0) && <div style={{ display: "flex", gap: 12, marginTop: 8, fontSize: 16, fontWeight: 900 }}>{now.frozen > 0 && <span style={{ color: PAL.aqua }}>{num(v(was.frozen, now.frozen))} FROZEN</span>}<span style={{ flex: 1 }} />{now.flags.map((g) => <span key={g} style={{ fontSize: 12, padding: "2px 8px", borderRadius: 8, background: `${PAL.pink}AA` }}>{g}</span>)}</div>}
      </>}
    </div>
  );
};

const Day: React.FC<{ day: number; was: number; at: number; f: number; arrive: number; lowTide: boolean; right: number }> = ({ day, was, at, f, arrive, lowTide, right }) => {
  const d = lerp(was, day, glide(f, at, TWEEN));
  return (
    <div style={{ position: "absolute", top: 34, left: 0, right, display: "flex", justifyContent: "center" }}>
      <div style={{ ...glass, width: 560, padding: "12px 28px 18px", borderRadius: 24, opacity: clamp01(arrive * 1.6), transform: `translateY(${(1 - arrive) * -170}px)` }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12, fontWeight: 900 }}>
          <span style={{ fontSize: 22, letterSpacing: 4, color: PAL.cyan }}>DAY</span><span style={{ fontSize: 48, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{Math.round(d)}</span><span style={{ fontSize: 22, opacity: 0.65 }}>/ 120</span><span style={{ flex: 1 }} />
          {lowTide && <span style={{ fontSize: 16, letterSpacing: 2, padding: "4px 12px", borderRadius: 10, color: PAL.ink, background: PAL.cyan, opacity: 0.8 + 0.2 * Math.sin(f / 9) }}>LOW TIDE</span>}
        </div>
        <div style={{ position: "relative", marginTop: 10 }}>
          <Bar v={Math.max(1.6, d) * arrive} max={120} c={PAL.blue} lite={PAL.cyan} h={12} />
          {Array.from({ length: 7 }, (_, i) => <div key={i} style={{ position: "absolute", left: `${((i + 1) / 8) * 100}%`, top: 0, width: 2, height: 12, background: `${PAL.white}55`, opacity: arrive }} />)}
        </div>
      </div>
    </div>
  );
};

/** where we are: slides up on arrival, stays long enough to read, leaves */
const PlaceTag: React.FC<{ w: PlaceWindow; f: number }> = ({ w, f }) => {
  const k = glide(f, w.from, 34) * (1 - ss(f, w.to - 26, w.to)), p = PLACES[w.place], c = w.island === "all" ? PAL.white : AI[w.island].main, zone = p.zone === "INSIDE TOWN" || p.zone.startsWith("A REAL") ? PAL.sun : p.zone === "AT SEA" ? PAL.cyan : PAL.pink;
  if (k < 0.004) return null;
  return (
    <div style={{ position: "absolute", left: 56, bottom: 54, display: "flex", alignItems: "stretch", gap: 16, fontFamily: FONT, color: PAL.white, opacity: k, transform: `translateX(${(1 - k) * -60}px)` }}>
      <div style={{ width: 7, borderRadius: 7, background: c, boxShadow: `0 0 20px ${c}`, transform: `scaleY(${k})` }} />
      <div style={{ textShadow: `0 3px 16px ${PAL.ink}, 0 0 4px ${PAL.ink}` }}>
        <div style={{ fontSize: 22, fontWeight: 900, letterSpacing: 4, color: zone }}>{p.zone}</div>
        <div style={{ fontSize: 44, lineHeight: 1.12, fontWeight: 900, letterSpacing: 1 }}>{p.label}</div>
      </div>
    </div>
  );
};

export const IslandHUD: React.FC<{ show: HudWindow[]; places: PlaceWindow[]; lowTide?: [number, number][]; marks?: Mark[] }> = ({ show, places, lowTide = [], marks = [] }) => {
  const f = useCurrentFrame();
  let i = 0; while (i + 1 < HUD_KEYS.length && HUD_KEYS[i + 1].frame <= f) i++;
  const key: HudKey = HUD_KEYS[i], lastOf = (same: (a: HudKey, b: HudKey) => boolean) => { let n = i; while (n > 0 && same(HUD_KEYS[n], HUD_KEYS[n - 1])) n--; return n; }, dayI = lastOf((a, b) => a.day === b.day),
    laneI = (id: LaneId) => lastOf((a, b) => JSON.stringify(a.lanes[id]) === JSON.stringify(b.lanes[id])), w = show.find((s) => f >= s.from && f <= s.to);
  const arrive = (n: number) => (w ? clamp01(sp(f, w.from + n * 5, "TACTILE_WEIGHT")) * (1 - ss(f, w.to - 34 + n * 3, w.to - 8 + n * 2)) : 0);
  // how strongly a row is lit: 1 for all until the first explanation, then only the row being named
  const env = (m: Mark) => ss(f, m.from, m.from + 12) * (1 - ss(f, m.to - 4, m.to + 10)), any = Math.max(0, ...marks.map(env)), lit = (r: Mark["row"]) => Math.max(1 - any, ...marks.filter((m) => m.row === r).map(env)), mark = marks.find((m) => f >= m.from && f <= m.to + 8);
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      {w && mark && <div style={{ position: "absolute", right: 446, top: 46 + { alive: 34, lost: 74, wall: 106, food: 138 }[mark.row], display: "flex", alignItems: "center", gap: 14, fontFamily: FONT, opacity: env(mark), transform: `translateX(${(1 - glide(f, mark.from, 26)) * -50}px)` }}>
        <div style={{ ...glass, padding: "10px 22px", borderRadius: 16, fontSize: 32, fontWeight: 900, letterSpacing: 1 }}>{mark.text}</div>
        <div style={{ width: 0, height: 0, borderTop: "15px solid transparent", borderBottom: "15px solid transparent", borderLeft: `24px solid ${PAL.sun}`, filter: `drop-shadow(0 0 10px ${PAL.sun})`, transform: `translateX(${4 * Math.sin(f / 6)}px)` }} />
      </div>}
      {w && <>
        <Day day={key.day} was={HUD_KEYS[Math.max(0, dayI - 1)].day} at={HUD_KEYS[dayI].frame} f={f} arrive={arrive(0)} right={w.mode === "full" ? 520 : 0} lowTide={lowTide.some(([a, b]) => f >= a && f < b)} />
        <div style={{ position: "absolute", top: 34, right: 40, transform: "scale(1.14)", transformOrigin: "top right" }}>
          {LANES.map((id, n) => { const q = laneI(id); return <Lane key={id} id={id} now={key.lanes[id]} was={HUD_KEYS[Math.max(0, q - 1)].lanes[id]} at={HUD_KEYS[q].frame} f={f} arrive={arrive(n + 1)} mode={w.mode} focus={key.focus === id} lit={lit} fill={w.fill ? glide(f, w.from + 12 + n * 7, 78) : 1} />; })}
        </div>
      </>}
      {places.map((p, n) => (f >= p.from && f <= p.to ? <PlaceTag key={n} w={p} f={f} /> : null))}
    </div>
  );
};
