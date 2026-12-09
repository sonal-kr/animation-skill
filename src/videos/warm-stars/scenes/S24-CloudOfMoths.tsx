/**
 * S24 · Cloud of Moths (global 17033–17925, offset 17033; continues S23's last frame)
 * magentaPlasma · slow pull-back round the star → descent to her horizon.
 * Opens on S23's shards still drifting out. "So you build a swarm": each shard pops into a gold two-wing
 * collector and swings onto an orbit of its own. "Countless separate collectors": many more pop in.
 * "Each in its own orbit": every orbit draws itself (a few highlighted). "Like a cloud of moths around a candle":
 * a wax candle rises under the star, the star stretches into its flame, the collectors flutter.
 * "A few thousand years later": the candle sinks, a year counter runs, the orbits spin faster and the swarm
 * thickens. "Your swarm covers a big piece of the sky around your sun": the camera drops to her horizon (domes,
 * windows lighting up), the swarm filling the sky above; her lab window glows — the next scene dives into it.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, Glow, springAt, springTrack, breathe, rand, rgba } from "../../../components/hybrid-kit";
import { Starfield, Chip, RedDwarf } from "../props/space";
import { STAR23, RS, shardAt, SHARD_N } from "../props/shell";
import { C24, makeOrb, orbThrough, onOrbit, OrbitLine, Collector, Candle, Horizon, herWindow, type Orb } from "../props/moths";
import { P8, W8 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const o = P8.S24.offset;
const L = (g: number) => g - o;
/** S23's frame count: S24 frame 0 = S23 frame 909 */
const S23_END = 909;
/** S23's shards broke at its frame 816, around the drifted shell centre */
const SHARD_T0 = S23_END - 816;
const SHELL_C = { x: STAR23.x - (RS - STAR23.r), y: STAR23.y };
const K = (z: number, cx: number, cy: number) => ({ lz: Math.log(z), cx, cy });
const CAM_KEYS = [
  { frame: 0, value: K(0.86, 980, 540) },
  { frame: L(W8.so) - 10, value: K(0.74, 960, 540), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W8.each) - 10, value: K(0.8, 960, 525), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W8.like) - 4, value: K(0.68, 960, 610), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W8.aFew) + 6, value: K(0.6, 960, 545), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W8.your) - 8, value: K(1.0, 960, 690), preset: "TACTILE_WEIGHT" as const },
];
/** her lab window on screen at the end (zDive focus) */
const WIN_END = herWindow(1);
export const S24_WIN_FOCUS = { x: WIN_END.x / 1920, y: WIN_END.y / 1080 };

// the 26 shards → collectors: landing frame + an orbit through where each shard is when it lands
const LAND = Array.from({ length: SHARD_N }, (_, i) => {
  const d = L(W8.so) - 8 + Math.round(rand(`s24d${i}`) * 72);
  const sh = shardAt(SHELL_C.x, SHELL_C.y, i, d + SHARD_T0);
  const mid = { x: sh.mx + sh.ox, y: sh.my + sh.oy };
  const orb = orbThrough(`s24o${i}`, Math.atan2(mid.y - C24.y, mid.x - C24.x), 250, 460);
  return { d, orb };
});
// "countless": more collectors, each its own orbit
const EXTRA: { orb: Orb; d: number }[] = Array.from({ length: 170 }, (_, k) => ({
  orb: makeOrb(`s24e${k}`, 230, 500),
  d: L(W8.countless) - 6 + Math.round(rand(`s24ed${k}`) * 120),
}));
// "a few thousand years later": the swarm thickens
const DENSE: { orb: Orb; d: number }[] = Array.from({ length: 720 }, (_, k) => ({
  orb: makeOrb(`s24n${k}`, 200, 540),
  d: L(W8.aFew) + Math.round(Math.pow(rand(`s24nd${k}`), 0.8) * (L(W8.piece) - L(W8.aFew))),
}));
const HILITE = [0, 5, 11, 17, 22];

const fmtYears = (n: number) => (n >= 1000 ? `${Math.floor(n / 1000)},${String(n % 1000).padStart(3, "0")}` : `${n}`);

export const S24CloudOfMoths: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);

  const c = springTrack(frame, fps, CAM_KEYS);
  const z = Math.exp(c.lz);
  const S = (p: { x: number; y: number }) => ({ x: 960 + z * (p.x - c.cx), y: 540 + z * (p.y - c.cy) });

  // time-lapse: the orbits race ahead during "a few thousand years later"
  const lapse = springAt(frame, fps, "TACTILE_WEIGHT", L(W8.aFew) - 4) - springAt(frame, fps, "TACTILE_WEIGHT", L(W8.laterEnd));
  const lapseRaw = Math.max(0, Math.min(1, lapse));
  const phase = (f: number) => f + 260 * prog(L(W8.aFew) - 4, L(W8.laterEnd) + 20);
  const years = Math.round((Math.pow(prog(L(W8.aFew), L(W8.laterEnd)), 0.7) * 3000) / 100) * 100;

  // the moth beat + the candle
  const flapAmt = prog(L(W8.like) - 6, L(W8.moths)) * (1 - prog(L(W8.aFew), L(W8.aFew) + 30));
  const candleUp = Math.min(1.04, springAt(frame, fps, "HEAVY_SLAM", L(W8.like) - 2)) - Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W8.aFew)));
  const flame = Math.max(0, Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W8.cloud)) - springAt(frame, fps, "SNAPPY_POP", L(W8.aFew) + 6)));

  // "each in its own orbit"
  const orbitsOn = (j: number) => prog(L(W8.each) - 8 + j * 2, L(W8.each) + 26 + j * 2);
  const orbitsOff = 1 - prog(L(W8.like) + 6, L(W8.like) + 40);

  // the horizon
  const hz = springAt(frame, fps, "TACTILE_WEIGHT", L(W8.your) - 8);
  const lit = prog(L(W8.covers), L(W8.sky) + 20);
  const her = prog(L(W8.sun) - 20, L(W8.sun) + 4);

  type Item = { key: string; x: number; y: number; rot: number; s: number; front: boolean; flap: number; o: number; hi?: boolean };
  const items: Item[] = [];
  const shards: React.ReactNode[] = [];
  LAND.forEach(({ d, orb }, i) => {
    const sh = shardAt(SHELL_C.x, SHELL_C.y, i, frame + SHARD_T0);
    const pop = springAt(frame, fps, "SNAPPY_POP", d);
    const glide = springAt(frame, fps, "TACTILE_WEIGHT", d);
    const shardO = Math.max(0, 1 - pop * 1.6);
    if (shardO > 0.01)
      shards.push(
        <g key={`sh${i}`} opacity={shardO} transform={`translate(${sh.ox} ${sh.oy}) rotate(${sh.rot} ${sh.mx} ${sh.my})`}>
          <path d={sh.path} fill="#7A63C0" />
          <path d={sh.path} fill="none" stroke="#D8CCFF" strokeWidth={2.5} strokeLinejoin="round" />
        </g>,
      );
    if (pop <= 0.01) return;
    const pt = onOrbit(orb, orb.th0 + orb.w * (phase(frame) - d));
    const mid = { x: sh.mx + sh.ox, y: sh.my + sh.oy };
    const g = Math.min(1.05, glide);
    items.push({
      key: `c${i}`,
      x: mid.x + (pt.x - mid.x) * g,
      y: mid.y + (pt.y - mid.y) * g,
      rot: pt.rot + (1 - Math.min(1, g)) * sh.rot,
      s: 1.7 * Math.min(1.08, pop) * (1 + 0.18 * pt.depth),
      front: g > 0.6 ? pt.front : true,
      flap: flapAmt * (0.5 + 0.5 * Math.sin(frame * 0.85 + i * 1.7)),
      o: 1,
      hi: HILITE.includes(i) && orbitsOn(0) * orbitsOff > 0.3,
    });
  });
  EXTRA.forEach(({ orb, d }, k) => {
    const pop = springAt(frame, fps, "SNAPPY_POP", d);
    if (pop <= 0.01) return;
    const pt = onOrbit(orb, orb.th0 + orb.w * phase(frame));
    items.push({ key: `e${k}`, x: pt.x, y: pt.y, rot: pt.rot, s: 1.25 * Math.min(1.08, pop) * (1 + 0.18 * pt.depth), front: pt.front, flap: flapAmt * (0.5 + 0.5 * Math.sin(frame * 0.9 + k * 2.3)), o: 1 });
  });
  DENSE.forEach(({ orb, d }, k) => {
    const pop = springAt(frame, fps, "SNAPPY_POP", d);
    if (pop <= 0.01) return;
    const pt = onOrbit(orb, orb.th0 + orb.w * phase(frame));
    items.push({ key: `n${k}`, x: pt.x, y: pt.y, rot: pt.rot, s: 0.8 * Math.min(1.08, pop) * (1 + 0.18 * pt.depth), front: pt.front, flap: 0, o: 1 });
  });
  const draw = (it: Item) => <Collector key={it.key} x={it.x} y={it.y} rot={it.rot} s={it.s} front={it.front} flap={it.flap} o={it.o} />;

  const ss = S(C24);
  const shake = lapseRaw * 1.5;

  return (
    <TactileStage mode="magentaPlasma" camera={{ x: Math.sin(frame * 2.1) * shake, y: 0, push: 0, roll: 0.2 * breathe(frame + S23_END, fps, 9, "s23roll") }} baseColor="#12041E" palette={{ shadow: "#0A0212", accents: ["#FF2A5A", "#7FF5EA", "#FFE36A"] }} vignette={0.55}>
      <DepthLayer depth="farSky" parallax={0}>
        <Starfield count={180} seed="s23" opacity={0.8} colors={["#FFE9F2", "#F5B3E8", "#C9A8FF"]} />
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(circle at ${(ss.x / 1920) * 100}% ${(ss.y / 1080) * 100}%, ${rgba("#6A1E9E", 0.5)} 0%, ${rgba("#3A0A3E", 0.3)} 30%, transparent 65%)` }} />
        {lit > 0.01 ? <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 100%, ${rgba("#FF8A5A", 0.22 * hz)} 0%, transparent 60%)` }} /> : null}
      </DepthLayer>
      <DepthLayer depth="subject" parallax={0}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: `translate(${960 - z * c.cx}px, ${540 - z * c.cy}px) scale(${z})` }}>
          <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            {[...LAND.map((l) => l.orb), ...EXTRA.slice(0, 14).map((e) => e.orb)].map((orb, j) => (
              <OrbitLine key={`o${j}`} o={orb} draw={orbitsOn(j)} opacity={(HILITE.includes(j) ? 0.85 : 0.28) * orbitsOff} color={HILITE.includes(j) ? "#7FF5EA" : "#C9A8FF"} width={HILITE.includes(j) ? 3.5 : 2} />
            ))}
            {items.filter((it) => !it.front).map(draw)}
            {shards}
            <Candle rise={Math.max(0, candleUp)} flame={0} frame={frame} />
          </svg>
          <RedDwarf x={C24.x} y={C24.y} r={C24.r} id="s24rd" heat={0.2 + 0.25 * flame} />
          <svg width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <Candle rise={0} flame={flame} frame={frame} />
            {items.filter((it) => it.front).map(draw)}
            {items
              .filter((it) => it.hi)
              .map((it) => (
                <circle key={`h${it.key}`} cx={it.x} cy={it.y} r={22} fill="none" stroke="#7FF5EA" strokeWidth={3} opacity={0.8 * orbitsOff} />
              ))}
          </svg>
        </div>
      </DepthLayer>
      <DepthLayer depth="foreground" parallax={0}>
        <Horizon h={hz} her={her} lit={lit} frame={frame} />
        {her > 0.01 ? <Glow x={WIN_END.x} y={herWindow(hz).y} radius={60} color="#FFC56A" core="#FFF6E0" intensity={her} halo={2.6} /> : null}
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <KineticWrapper delay={L(W8.countless) - 2} exitAt={L(W8.each) - 4} preset="SNAPPY_POP" style={{ left: 0, width: 1920, top: 900, display: "flex", justifyContent: "center" }} origin="50% 50%" from={{ x: 0, y: 30 }}>
          <Chip text="separate collectors" size={42} color="#2A0E44" bg="#FFE36A" />
        </KineticWrapper>
        <KineticWrapper delay={L(W8.own) - 4} exitAt={L(W8.like) + 4} preset="SNAPPY_POP" style={{ left: 0, width: 1920, top: 900, display: "flex", justifyContent: "center" }} origin="50% 50%" from={{ x: 0, y: 30 }}>
          <Chip text="each: its own orbit" size={42} color="#2A0E44" bg="#7FF5EA" />
        </KineticWrapper>
        <KineticWrapper delay={L(W8.aFew) - 2} exitAt={L(W8.sky)} preset="HEAVY_SLAM" style={{ left: 0, width: 1920, top: 70, display: "flex", justifyContent: "center" }} origin="50% 50%" from={{ x: 0, y: -30 }}>
          <Chip text={`+ ${fmtYears(years)} years`} size={50} color="#2A0E44" bg="#D8CCFF" />
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
