/**
 * S11 · The Meaning Map (global 6236–7806)
 * One world: a vast night map plate (grid, contour rings, glowing neighbourhoods, ~1,000 word dots), seen through a
 * perspective camera that changes grammar three times without a cut:
 *  · oblique low fly-over: "Picture a map" pulls back from the "sky" pin while the grid lights outward; a compass:
 *    "two directions like north and east" (N, E light on their words); "with thousands of them" → a burst of arrows
 *    in every direction, out of the plate too. "Cat near Dog, Paris near London, Sky near Cloud" → the camera glides
 *    to each neighbourhood and the pins slam down next to each other; CLOSE ON THE MAP = CLOSE IN MEANING.
 *  · near top-down: "Even the directions mean something" → tilt up over the whole map, glide to the people corner.
 *    King lands; man → woman draws an arrow; the arrow is copied onto King and lands on Queen; KING − MAN + WOMAN ≈ QUEEN.
 *  · orbital far pull-back: "Nobody drew this map" → the plate floats in the void, NOBODY DREW THIS MAP stamp;
 *    "The AI built it by itself" → every dot scatters and sorts itself back into its neighbourhood;
 *    "We'll see how in a moment" → a big "?" over the map, HOW? → STATION 5 · TRAINING.
 * Part 4 continues from the last frame.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, ImpactBurst, springAt, springTrack, threePhaseEntry, elasticSquash, rgba, mix, shade } from "../../../components/hybrid-kit";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs } from "../props/blocks";
import { MapPin, pinPath } from "../props/pin";
import { DOTS, HALF, KING, MAN, PER, PINS, REGIONS, SMALL, STEP, project, type MapCam } from "../props/meaningMap";
import { PAL, cyc } from "../props/palette";
import { P3, W3 } from "../cues";

const PIN_R = 42;
export const S11_PIN_PATH = pinPath(960, 600, (PIN_R * PER) / (PER - 300));

type UV = { u: number; v: number };
const NEAR = PER - 160;
const zOf = (cam: MapCam, u: number, v: number) => {
  const sp = (cam.spin * Math.PI) / 180;
  const y1 = (u - cam.cu) * Math.sin(sp) + (v - cam.cv) * Math.cos(sp);
  return y1 * Math.sin((cam.tilt * Math.PI) / 180) + cam.dz;
};
/** clip a ground polygon to the camera's near plane, then project it */
const groundPoly = (cam: MapCam, pts: UV[]) => {
  const out: UV[] = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    const za = zOf(cam, a.u, a.v);
    const zb = zOf(cam, b.u, b.v);
    if (za <= NEAR) out.push(a);
    if ((za <= NEAR) !== (zb <= NEAR)) {
      const k = (NEAR - za) / (zb - za);
      out.push({ u: a.u + (b.u - a.u) * k, v: a.v + (b.v - a.v) * k });
    }
  }
  return out.map((p) => { const q = project(cam, p.u, p.v); return `${q.x.toFixed(1)},${q.y.toFixed(1)}`; }).join(" ");
};
const groundSeg = (cam: MapCam, a: UV, b: UV): string | null => {
  const za = zOf(cam, a.u, a.v);
  const zb = zOf(cam, b.u, b.v);
  if (za > NEAR && zb > NEAR) return null;
  let A = a;
  let B = b;
  if (za > NEAR) { const k = (NEAR - za) / (zb - za); A = { u: a.u + (b.u - a.u) * k, v: a.v + (b.v - a.v) * k }; }
  if (zb > NEAR) { const k = (NEAR - za) / (zb - za); B = { u: a.u + (b.u - a.u) * k, v: a.v + (b.v - a.v) * k }; }
  const p = project(cam, A.u, A.v);
  const q = project(cam, B.u, B.v);
  return `M ${p.x.toFixed(1)} ${p.y.toFixed(1)} L ${q.x.toFixed(1)} ${q.y.toFixed(1)}`;
};
const circ = (u: number, v: number, r: number, n = 36): UV[] => Array.from({ length: n }, (_, i) => ({ u: u + Math.cos((i / n) * Math.PI * 2) * r, v: v + Math.sin((i / n) * Math.PI * 2) * r }));
/** flat arrow on the ground from a to b (width w), drawn to progress p */
const arrowPts = (a: UV, b: UV, w: number, p: number): UV[] => {
  const dx = b.u - a.u;
  const dy = b.v - a.v;
  const len = Math.hypot(dx, dy) * Math.max(0.001, p);
  const ux = dx / Math.hypot(dx, dy);
  const uy = dy / Math.hypot(dx, dy);
  const nx = -uy;
  const ny = ux;
  const head = Math.min(len, w * 2.2);
  const sh = len - head;
  const P = (s: number, o: number): UV => ({ u: a.u + ux * s + nx * o, v: a.v + uy * s + ny * o });
  return [P(0, -w / 2), P(sh, -w / 2), P(sh, -w * 1.25), P(len, 0), P(sh, w * 1.25), P(sh, w / 2), P(0, w / 2)];
};

/** 64 burst directions on the upper hemisphere (Fibonacci spiral) */
const BURST = Array.from({ length: 64 }, (_, i) => {
  const hz = 0.08 + 0.9 * (i / 63);
  const r = Math.sqrt(1 - hz * hz);
  const a = i * 2.39996;
  return { du: Math.cos(a) * r, dv: Math.sin(a) * r, dh: hz, len: 420 + 260 * ((i * 37) % 11) / 10, g: Math.floor((i * 5) % 8) };
});

export const S11MeaningMap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P3.S11.offset;
  const t = frame;
  const W = W3 as Record<string, number>;

  const ck = springTrack(frame, fps, [
    { frame: 0, value: { cu: 0, cv: 0, tilt: 58, dz: 300, spin: 0 } },
    { frame: L(W3.map) - 2, value: { cu: 0, cv: 60, tilt: 54, dz: -1000, spin: 0 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.onThisMap) - 8, value: { cu: -1070, cv: -600, tilt: 50, dz: -180, spin: 4 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.paris) - 32, value: { cu: 1060, cv: -700, tilt: 50, dz: -180, spin: -3 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.sky) - 34, value: { cu: 80, cv: -50, tilt: 50, dz: -160, spin: 0 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.even) - 4, value: { cu: 0, cv: 100, tilt: 16, dz: -2350, spin: 0 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.start) - 24, value: { cu: -60, cv: 650, tilt: 12, dz: -480, spin: 0 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.nobody) - 8, value: { cu: 0, cv: 250, tilt: 46, dz: -6200, spin: -16 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.wellSee) - 6, value: { cu: 0, cv: 150, tilt: 50, dz: -5600, spin: -22 }, preset: "TACTILE_WEIGHT" },
  ]);
  const drift = Math.max(0, frame - 40);
  const cam: MapCam = { ...ck, spin: ck.spin + Math.max(0, frame - L(W3.nobody)) * 0.025, dz: ck.dz + Math.sin(drift / 70) * 18 * Math.min(1, drift / 60) };
  const far = Math.min(1, Math.max(0, (-cam.dz - 2600) / 2600));

  // ── reveal front (grid lights outward from the sky pin)
  const rev = springAt(frame, fps, "TACTILE_WEIGHT", L(W3.map) - 6);
  const R = 650 + 4200 * Math.min(1, rev);
  const lit = (u: number, v: number) => Math.max(0, Math.min(1, (R - Math.hypot(u, v)) / 400));

  // ── scatter → self-sort ("built it by itself")
  const sc1 = springAt(frame, fps, "TACTILE_WEIGHT", L(W3.theAi) - 6);
  const scatterOf = (i: number) => Math.max(0, Math.min(1, sc1) - Math.min(1, springAt(frame, fps, "HEAVY_SLAM", L(W3.built) + 2 + (i % 24))));
  const mess = Math.max(0, Math.min(1, sc1) - Math.min(1, springAt(frame, fps, "HEAVY_SLAM", L(W3.built) + 14)));

  // ── compass + burst
  const compE = springAt(frame, fps, "HEAVY_SLAM", L(W3.two) - 6);
  const compOut = springAt(frame, fps, "TACTILE_WEIGHT", L(W3.onThisMap) - 14);
  const comp = Math.min(1, compE) * (1 - Math.min(1, compOut));
  const nOn = springAt(frame, fps, "SNAPPY_POP", L(W3.north) - 4);
  const eOn = springAt(frame, fps, "SNAPPY_POP", L(W3.east) - 4);
  const burstIn = (g: number) => springAt(frame, fps, "SNAPPY_POP", L(W3.thousands2) - 8 + g * 3);
  const burstOut = springAt(frame, fps, "TACTILE_WEIGHT", L(W3.onThisMap) - 12);

  // ── analogy arrows
  const WOMAN = { u: MAN.u + STEP.du, v: MAN.v + STEP.dv };
  const QUEEN = { u: KING.u + STEP.du, v: KING.v + STEP.dv };
  const arr1 = springAt(frame, fps, "SNAPPY_POP", L(W3.to) - 4);
  const copyLift = springAt(frame, fps, "SNAPPY_POP", L(W3.and) - 6);
  const copySlide = springAt(frame, fps, "TACTILE_WEIGHT", L(W3.and) - 2);
  const landPulse = Math.max(0, 1 - Math.abs(frame - (L(W3.land) + 4)) / 14);
  const para = springAt(frame, fps, "SNAPPY_POP", L(W3.queen) + 6);
  const analogyFade = 1 - Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W3.nobody) - 10));

  const dropAt = (w: { at?: string }) => (w.at ? L(W[w.at]) - 6 : -999);

  // ── region + map opacity while scattered
  const settled = 1 - mess;

  const plate = [{ u: -HALF, v: -HALF }, { u: HALF, v: -HALF }, { u: HALF, v: HALF }, { u: -HALF, v: HALF }];
  const plateBelow = plate.map((p) => {
    const q = project(cam, p.u, p.v, -90);
    return `${q.x.toFixed(1)},${q.y.toFixed(1)}`;
  }).join(" ");
  const horizon = project(cam, cam.cu, -HALF);

  // depth-sorted pins
  const pins = PINS.map((p) => ({ p, q: project(cam, p.u, p.v) })).sort((a, b) => a.q.z - b.q.z);

  const caption = (inAt: number, outAt: number, text: string, c: string, y = 990, size = 40) => {
    const e = threePhaseEntry({ frame, fps, delay: inAt, preset: "SNAPPY_POP", from: { x: 0, y: 30 } });
    const x = threePhaseEntry({ frame, fps, delay: outAt, preset: "SNAPPY_POP", mode: "exit", from: { x: 0, y: -20 } });
    const o = e.opacity * x.opacity;
    if (o < 0.01) return null;
    return (
      <div style={{ position: "absolute", left: 960, top: y, transform: `translate(-50%, -50%) translate(${e.x}px, ${e.y + x.y}px) scale(${e.scale * x.scale})`, opacity: o, padding: "10px 34px", borderRadius: 999, background: rgba(PAL.ink, 0.85), border: `4px solid ${c}`, color: c, fontFamily: FONT, fontWeight: 900, fontSize: size, letterSpacing: 2, whiteSpace: "nowrap" }}>
        {text}
      </div>
    );
  };

  return (
    <TactileStage mode="voidNight" baseColor={PAL.ink} palette={{ shadow: PAL.ink, accents: [PAL.cyan, PAL.pink, PAL.yellow] }} vignette={0.5} grain={0.05}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${PAL.ink} 0%, ${PAL.night} 30%, ${PAL.plum} 70%, ${PAL.deep} 100%)` }} />
      <Bokeh seed="s11b" n={30} colors={[PAL.cyan, PAL.pink, PAL.purple, PAL.yellow]} rMin={6} rMax={18} opacity={0.3} blur={4} />
      <svg width={1920} height={1080} style={SVG}>
        <AskDefs />
        <defs>
          <linearGradient id="s11plate" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor={PAL.deep} />
            <stop offset="1" stopColor={PAL.plum} />
          </linearGradient>
        </defs>
        {/* horizon glow behind the plate's far edge */}
        <ellipse cx={horizon.x} cy={horizon.y} rx={1300} ry={170} fill={rgba(PAL.pink, 0.3)} filter="url(#ab-blur30)" />
        <ellipse cx={horizon.x} cy={horizon.y} rx={800} ry={70} fill={rgba(PAL.purple, 0.45)} filter="url(#ab-blur30)" />

        {/* the plate: thickness, top, border */}
        {far > 0.05 ? <polygon points={plateBelow} fill={shade(PAL.violet, 0.45)} stroke={rgba(PAL.purple, 0.6)} strokeWidth={3} /> : null}
        <polygon points={groundPoly(cam, plate)} fill="url(#s11plate)" stroke={PAL.azure} strokeWidth={4} />
        <polygon points={groundPoly(cam, plate)} fill={rgba(PAL.night, 0.45)} />

        {/* grid */}
        {Array.from({ length: 27 }, (_, i) => {
          const k = -HALF + i * 200;
          const major = i % 5 === 0;
          const out: React.ReactNode[] = [];
          for (let s = 0; s < 13; s++) {
            const a0 = -HALF + s * 400;
            const segs = [groundSeg(cam, { u: k, v: a0 }, { u: k, v: a0 + 400 }), groundSeg(cam, { u: a0, v: k }, { u: a0 + 400, v: k })];
            const o1 = lit(k, a0 + 200);
            const o2 = lit(a0 + 200, k);
            segs.forEach((d, j) => {
              const o = j ? o2 : o1;
              if (d && o > 0.01) out.push(<path key={`${s}-${j}`} d={d} stroke={major ? PAL.azure : PAL.sky} strokeWidth={major ? 3 : 1.6} opacity={(major ? 0.55 : 0.22) * o} />);
            });
          }
          return <g key={i}>{out}</g>;
        })}
        {/* border ticks */}
        {Array.from({ length: 26 }, (_, i) => {
          const k = -HALF + 100 + i * 200;
          return [
            groundSeg(cam, { u: k, v: -HALF }, { u: k, v: -HALF + 60 }),
            groundSeg(cam, { u: k, v: HALF }, { u: k, v: HALF - 60 }),
            groundSeg(cam, { u: -HALF, v: k }, { u: -HALF + 60, v: k }),
            groundSeg(cam, { u: HALF, v: k }, { u: HALF - 60, v: k }),
          ].map((d, j) => (d ? <path key={`${i}-${j}`} d={d} stroke={PAL.cyan} strokeWidth={2.5} opacity={0.5 * lit(0, 0) * Math.min(1, rev * 1.4)} /> : null));
        })}

        {/* neighbourhood glows + contour rings */}
        {REGIONS.map((g, i) => {
          const o = lit(g.u, g.v) * settled;
          if (o < 0.01) return null;
          return (
            <g key={g.id} opacity={o}>
              <polygon points={groundPoly(cam, circ(g.u, g.v, g.r * 1.1))} fill={rgba(g.c, 0.1)} />
              <polygon points={groundPoly(cam, circ(g.u, g.v, g.r * 0.62))} fill={rgba(g.c, 0.12)} />
              {[0.42, 0.72, 1.0].map((k) => (
                <polygon key={k} points={groundPoly(cam, circ(g.u + k * 14, g.v - k * 10, g.r * k))} fill="none" stroke={g.c} strokeWidth={2} opacity={0.4 + 0.2 * Math.sin(t / 30 + i + k * 3)} />
              ))}
            </g>
          );
        })}

        {/* compass: N and E on the ground */}
        {comp > 0.01 ? (
          <g opacity={comp}>
            <polygon points={groundPoly(cam, circ(0, 0, 560 * comp, 64))} fill="none" stroke={PAL.white} strokeWidth={3} opacity={0.5} />
            <polygon points={groundPoly(cam, circ(0, 0, 520 * comp, 64))} fill="none" stroke={PAL.azure} strokeWidth={2} strokeDasharray="10 12" opacity={0.6} />
            {Array.from({ length: 32 }, (_, i) => {
              const a = (i / 32) * Math.PI * 2;
              const d = groundSeg(cam, { u: Math.cos(a) * 520 * comp, v: Math.sin(a) * 520 * comp }, { u: Math.cos(a) * (i % 8 ? 545 : 580) * comp, v: Math.sin(a) * (i % 8 ? 545 : 580) * comp });
              return d ? <path key={i} d={d} stroke={PAL.white} strokeWidth={3} opacity={0.6} /> : null;
            })}
            <polygon points={groundPoly(cam, arrowPts({ u: 0, v: 60 }, { u: 0, v: -640 }, 60, Math.min(1, comp)))} fill={mix(shade(PAL.pink, 0.55), PAL.pink, Math.min(1, nOn))} stroke={PAL.pink} strokeWidth={3} />
            <polygon points={groundPoly(cam, arrowPts({ u: -60, v: 0 }, { u: 640, v: 0 }, 60, Math.min(1, comp)))} fill={mix(shade(PAL.yellow, 0.55), PAL.yellow, Math.min(1, eOn))} stroke={PAL.yellow} strokeWidth={3} />
          </g>
        ) : null}

        {/* word dots (scatter → self-sort) */}
        {DOTS.map((d, i) => {
          const m = scatterOf(i);
          const u = d.u + (d.ru - d.u) * m;
          const v = d.v + (d.rv - d.v) * m;
          const o = lit(d.u, d.v);
          if (o < 0.01) return null;
          const q = project(cam, u, v);
          if (!q.ok) return null;
          const r = Math.max(3.4, d.r * q.s * (1 + 0.8 * far));
          return <circle key={i} cx={q.x} cy={q.y} r={r} fill={mix(d.c, PAL.white, 0.15 * m)} opacity={(0.55 + 0.35 * Math.sin(t / 20 + i)) * o} />;
        })}
        {/* small neighbour words */}
        {SMALL.map((w, i) => {
          const o = lit(w.u, w.v) * settled * (1 - far * 0.85);
          if (o < 0.01) return null;
          const q = project(cam, w.u, w.v);
          if (!q.ok) return null;
          return (
            <g key={i} opacity={o}>
              <circle cx={q.x} cy={q.y} r={Math.max(3, 11 * q.s)} fill={w.c} />
              <circle cx={q.x} cy={q.y} r={Math.max(5, 20 * q.s)} fill="none" stroke={w.c} strokeWidth={2} opacity={0.6} />
              <text x={q.x} y={q.y - 26 * q.s} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={Math.max(10, 30 * q.s)} fill={mix(w.c, PAL.white, 0.5)}>{w.w}</text>
            </g>
          );
        })}
        {/* region names (standing) */}
        {REGIONS.filter((g) => g.name).map((g) => {
          const o = lit(g.u, g.v) * settled;
          if (o < 0.01) return null;
          const q = project(cam, g.u, g.v - g.r * 1.08);
          if (!q.ok) return null;
          return <text key={g.id} x={q.x} y={q.y} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={Math.max(14, 46 * q.s)} letterSpacing={Math.max(2, 8 * q.s)} fill={g.c} opacity={0.8 * o}>{g.name}</text>;
        })}

        {/* "near" rings around each pair */}
        {[
          { a: PINS[2], b: PINS[3], at: L(W3.dogEnd) - 4 },
          { a: PINS[4], b: PINS[5], at: L(W3.londonEnd) - 4 },
          { a: PINS[0], b: PINS[1], at: L(W3.cloudEnd) - 4 },
        ].map(({ a, b, at }, i) => {
          const s = springAt(frame, fps, "SNAPPY_POP", at);
          if (s < 0.01 || far > 0.5) return null;
          const cu = (a.u + b.u) / 2;
          const cv = (a.v + b.v) / 2;
          const rr = Math.hypot(a.u - b.u, a.v - b.v) / 2 + 120;
          return <polygon key={i} points={groundPoly(cam, circ(cu, cv, rr * Math.min(1.06, s), 48))} fill={rgba(a.c, 0.12)} stroke={a.c} strokeWidth={5} strokeDasharray="14 12" opacity={settled * (1 - far * 2)} />;
        })}

        {/* analogy: man → woman, copied onto king → queen */}
        {arr1 > 0.01 && analogyFade > 0.01 ? (
          <g opacity={analogyFade}>
            {para > 0.01 ? (
              <g opacity={0.6 * Math.min(1, para)}>
                {[groundSeg(cam, MAN, KING), groundSeg(cam, WOMAN, QUEEN)].map((d, i) => (d ? <path key={i} d={d} stroke={PAL.white} strokeWidth={4} strokeDasharray="10 12" /> : null))}
              </g>
            ) : null}
            <polygon points={groundPoly(cam, arrowPts(MAN, WOMAN, 34, Math.min(1, arr1)))} fill={PAL.pink} stroke={mix(PAL.pink, PAL.white, 0.5)} strokeWidth={3} />
            {copyLift > 0.01 ? (
              (() => {
                const k = Math.min(1.02, copySlide);
                const off = { u: (KING.u - MAN.u) * k, v: (KING.v - MAN.v) * k };
                const a = { u: MAN.u + off.u, v: MAN.v + off.v };
                const b = { u: WOMAN.u + off.u, v: WOMAN.v + off.v };
                return (
                  <g>
                    <polygon points={groundPoly(cam, arrowPts(a, b, 34, 1))} fill={rgba(PAL.pink, 0.25 + 0.5 * landPulse)} stroke={PAL.pink} strokeWidth={4} strokeDasharray="12 8" />
                    {landPulse > 0.01 ? <polygon points={groundPoly(cam, circ(b.u, b.v, 60 + 120 * (1 - landPulse)))} fill="none" stroke={PAL.pink} strokeWidth={6} opacity={landPulse} /> : null}
                  </g>
                );
              })()
            ) : null}
          </g>
        ) : null}

        {/* burst: thousands of directions, out of the plate too */}
        {frame > L(W3.thousands2) - 8 && burstOut < 0.999
          ? BURST.map((b, i) => {
              const s = Math.min(1.06, burstIn(b.g)) * (1 - Math.min(1, burstOut));
              if (s < 0.01) return null;
              const o = project(cam, 0, 0, 0);
              const tip = project(cam, b.du * b.len * s, b.dv * b.len * s, b.dh * b.len * s);
              const ang = (Math.atan2(tip.y - o.y, tip.x - o.x) * 180) / Math.PI;
              const c = cyc(i);
              return (
                <g key={i} opacity={Math.min(1, s * 1.5)}>
                  <path d={`M ${o.x} ${o.y} L ${tip.x} ${tip.y}`} stroke={c} strokeWidth={Math.max(2, 7 * tip.s)} strokeLinecap="round" />
                  <polygon points="0,-9 18,0 0,9" fill={c} transform={`translate(${tip.x} ${tip.y}) rotate(${ang}) scale(${Math.max(0.6, tip.s * 1.4)})`} />
                </g>
              );
            })
          : null}

        {/* N / E chips */}
        {comp > 0.01
          ? [
              { u: 0, v: -700, l: "N", c: PAL.pink, on: nOn },
              { u: 700, v: 0, l: "E", c: PAL.yellow, on: eOn },
            ].map((k) => {
              const q = project(cam, k.u, k.v, 0);
              const sc = Math.max(0.5, q.s) * (0.8 + 0.25 * Math.min(1.08, k.on));
              return (
                <g key={k.l} transform={`translate(${q.x} ${q.y - 40 * q.s}) scale(${sc})`} opacity={comp}>
                  <circle r={40} fill={PAL.ink} stroke={k.c} strokeWidth={6} />
                  <text y={17} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={48} fill={k.c}>{k.l}</text>
                </g>
              );
            })
          : null}

        {/* pins (depth sorted) */}
        {pins.map(({ p, q }) => {
          if (!q.ok) return null;
          const d = dropAt(p);
          const e = threePhaseEntry({ frame, fps, delay: d, preset: "HEAVY_SLAM", from: { x: 0, y: -160 } });
          if (p.at && frame < d) return null;
          const land = d + 9;
          const sq = elasticSquash(frame, fps, land, 0.14);
          const r = Math.max(14, PIN_R * q.s) * (p.at ? e.scale : 1);
          const pulse = p.w === "sky" ? Math.max(0, 1 - Math.abs(frame - L(W3.sky)) / 16) : p.w === "king" ? Math.max(0, 1 - Math.abs(frame - (L(W3.king) + 6)) / 16) : 0;
          const o = (p.at ? e.opacity : 1) * (1 - mess) * (p.w === "sky" ? (frame >= 34 ? 1 : 0) : lit(p.u, p.v) > 0 ? 1 : 0);
          return (
            <MapPin key={p.w} x={q.x} tipY={q.y} r={r * (1 + 0.15 * pulse)} color={p.c} icon={p.icon ?? "sky"} word={p.w} chip={(1 - far) * (p.at ? Math.min(1, e.opacity) : 1)} glow={0.3 + pulse} lift={p.at ? -e.y * Math.max(0.4, q.s) : 0} opacity={o} scaleX={frame >= land ? sq.scaleX : 1} scaleY={frame >= land ? sq.scaleY : 1} />
          );
        })}
        {/* landing rings on the ground */}
        {PINS.filter((p) => p.at).map((p) => {
          const f0 = dropAt(p) + 9;
          const k = (frame - f0) / 32;
          if (k < 0 || k > 1) return null;
          const rr = 50 + 240 * (1 - Math.pow(1 - k, 3));
          return <polygon key={p.w} points={groundPoly(cam, circ(p.u, p.v, rr))} fill="none" stroke={p.c} strokeWidth={8 * (1 - k) + 1} opacity={1 - k} />;
        })}
      </svg>
      {PINS.filter((p) => p.at).map((p) => {
        const q = project(cam, p.u, p.v);
        return <ImpactBurst key={p.w} at={dropAt(p) + 9} x={q.x} y={q.y} color={p.c} radius={10} flatten={0.4} particles={9} seed={`s11${p.w}`} />;
      })}

      {/* screen-locked overlays */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {caption(L(W3.thousands2) - 4, L(W3.onThisMap) - 6, "THOUSANDS OF DIRECTIONS", PAL.cyan)}
        {caption(L(W3.dogEnd) + 6, L(W3.even) - 8, "CLOSE ON THE MAP = CLOSE IN MEANING", PAL.lime)}
        {(() => {
          const e = threePhaseEntry({ frame, fps, delay: L(W3.queen) + 8, preset: "HEAVY_SLAM", from: { x: 0, y: 50 } });
          const x = threePhaseEntry({ frame, fps, delay: L(W3.nobody) - 10, preset: "SNAPPY_POP", mode: "exit", from: { x: 0, y: 30 } });
          const o = e.opacity * x.opacity;
          if (o < 0.01) return null;
          const chip = (w: string, c: string) => <span style={{ padding: "4px 22px", borderRadius: 999, background: c, color: c === PAL.purple ? PAL.white : PAL.ink }}>{w}</span>;
          const op = (s: string) => <span style={{ color: PAL.white, margin: "0 16px" }}>{s}</span>;
          return (
            <div style={{ position: "absolute", left: 960, top: 985, transform: `translate(-50%, -50%) translate(${e.x}px, ${e.y + x.y}px) scale(${e.scale * x.scale})`, opacity: o, padding: "12px 30px", borderRadius: 999, background: rgba(PAL.ink, 0.88), border: `4px solid ${PAL.purple}`, fontFamily: FONT, fontWeight: 900, fontSize: 40, letterSpacing: 2, whiteSpace: "nowrap", display: "flex", alignItems: "center" }}>
              {chip("king", PAL.purple)}{op("−")}{chip("man", PAL.pink)}{op("+")}{chip("woman", PAL.pink)}{op("≈")}{chip("queen", PAL.purple)}
            </div>
          );
        })()}
        {/* NOBODY DREW THIS MAP stamp (crossed pencil) */}
        {(() => {
          const e = threePhaseEntry({ frame, fps, delay: L(W3.drew) - 6, preset: "HEAVY_SLAM", from: { x: 0, y: -60 } });
          const x = threePhaseEntry({ frame, fps, delay: L(W3.theAi) - 8, preset: "SNAPPY_POP", mode: "exit", from: { x: 0, y: -30 } });
          const o = e.opacity * x.opacity;
          if (o < 0.01) return null;
          return (
            <div style={{ position: "absolute", left: 960, top: 150, transform: `translate(-50%, -50%) translate(${e.x}px, ${e.y + x.y}px) rotate(-3deg) scale(${e.scale * x.scale})`, opacity: o, padding: "12px 40px 12px 24px", borderRadius: 24, background: rgba(PAL.ink, 0.9), border: `6px solid ${PAL.magenta}`, color: PAL.magenta, fontFamily: FONT, fontWeight: 900, fontSize: 52, letterSpacing: 4, whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 20 }}>
              <svg width={70} height={70} viewBox="-35 -35 70 70">
                <g transform="rotate(-45)">
                  <rect x={-8} y={-30} width={16} height={44} rx={3} fill={PAL.yellow} />
                  <rect x={-8} y={-30} width={16} height={8} rx={3} fill={PAL.pink} />
                  <polygon points="-8,14 8,14 0,28" fill={mix(PAL.yellow, PAL.white, 0.5)} />
                </g>
                <path d="M -26 -26 L 26 26 M 26 -26 L -26 26" stroke={PAL.magenta} strokeWidth={8} strokeLinecap="round" />
              </svg>
              NOBODY DREW THIS MAP
            </div>
          );
        })()}
        {caption(L(W3.built) - 4, L(W3.wellSee) - 10, "THE AI BUILT IT · BY ITSELF", PAL.lime, 150, 48)}
        {/* the open question */}
        {(() => {
          const e = threePhaseEntry({ frame, fps, delay: L(W3.wellSee) - 4, preset: "HEAVY_SLAM", from: { x: 0, y: -80 } });
          if (e.opacity < 0.01) return null;
          const bob = Math.sin((frame - L(W3.wellSee)) / 16) * 8;
          return (
            <div style={{ position: "absolute", left: 960, top: 165 + bob, transform: `translate(-50%, -50%) translate(${e.x}px, ${e.y}px) scale(${e.scale})`, opacity: e.opacity, fontFamily: FONT, fontWeight: 900, fontSize: 230, lineHeight: 1, color: PAL.yellow, textShadow: `0 8px 0 ${shade(PAL.yellow, 0.45)}, 0 16px 0 ${shade(PAL.violet, 0.5)}, 0 0 80px ${rgba(PAL.yellow, 0.6)}` }}>?</div>
          );
        })()}
        {caption(L(W3.how) - 4, P3.S11.duration + 10, "HOW?  →  STATION 5 · TRAINING", PAL.sky, 990, 44)}
      </AbsoluteFill>
      <Motes seed="s11m" n={44} color={PAL.sky} t={t} size={2.4} opacity={0.35} />
      <Grade shadows={PAL.plum} highlights={PAL.cyan} strength={0.26} />
    </TactileStage>
  );
};
