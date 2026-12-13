/**
 * S15 · A Hundred Layers (global 9490–10471)
 * A glass tower of 100 floors in a hand-projected 3D camera. Each floor is one round of attention.
 *  · "Then it happens again and again" → the sentence row stands on floor 1 under its web of attention arcs; on each
 *    "again" it lifts through the ceiling to the next floor and the web re-wires (new weights per floor).
 *  · "In the biggest models… around a hundred layers… one after another" → long pull-back to the whole tower; the row
 *    climbs faster and faster, each floor flashes as it passes; LAYER counter → ≈ 100 LAYERS; STEP 4 · STATION 4 OF 7.
 *  · "Early layers sort out grammar" → glide down to floor 3, where the row left its mark: PRON · VERB · PREP · ART ·
 *    NOUN · NOUN tags and a PHRASE bracket under "the river bank".
 *  · "Later layers hold bigger ideas" → glide up to the top floor: the row glows, a bulb lights above it;
 *    "Who did what to whom" → WHO dog · DID WHAT bit · TO WHOM man cards; "or whether something is a joke" → a JOKE? gauge
 *    swings and settles.
 * Part 5 continues from the last frame ("This design came from a 2017 paper…").
 */
import React from "react";
import { AbsoluteFill, interpolate, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, springAt, springTrack, threePhaseEntry, rand, rgba, mix, shade } from "../../../components/hybrid-kit";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs, WordBlock } from "../props/blocks";
import { PAL } from "../props/palette";
import { P4, W4 } from "../cues";

const N = 100;
const G = 100; // floor spacing (world units)
const PW = 700; // plate half width (x)
const PD = 300; // plate half depth (z)
const F = 1400;
const OX = 960;
const OY = 560;

type Cam = { tx: number; ty: number; tz: number; yaw: number; pitch: number; dist: number };
type P2 = { x: number; y: number; s: number; z: number };
const proj = (c: Cam, x: number, y: number, z: number): P2 => {
  const X0 = x - c.tx;
  const Y0 = y - c.ty;
  const Z0 = z - c.tz;
  const yw = (c.yaw * Math.PI) / 180;
  const xr = X0 * Math.cos(yw) - Z0 * Math.sin(yw);
  const zr = X0 * Math.sin(yw) + Z0 * Math.cos(yw);
  const pt = (c.pitch * Math.PI) / 180;
  const Yv = Y0 * Math.cos(pt) - zr * Math.sin(pt);
  const Zv = Y0 * Math.sin(pt) + zr * Math.cos(pt);
  const s = F / Math.max(60, c.dist - Zv);
  return { x: OX + xr * s, y: OY - Yv * s, s, z: Zv };
};
const pts = (c: Cam, ps: [number, number, number][]) => ps.map(([x, y, z]) => { const q = proj(c, x, y, z); return `${q.x.toFixed(1)},${q.y.toFixed(1)}`; }).join(" ");

const FLOOR_C = [PAL.blue, PAL.azure, PAL.cyan, PAL.lime, PAL.yellow, PAL.pink, PAL.purple];
const floorColor = (i: number) => {
  const k = (i / (N - 1)) * (FLOOR_C.length - 1);
  const a = Math.floor(k);
  return mix(FLOOR_C[a], FLOOR_C[Math.min(FLOOR_C.length - 1, a + 1)], k - a);
};

const WORDS = [
  { w: "She", c: PAL.lime, tag: "PRON" },
  { w: "sat", c: PAL.purple, tag: "VERB" },
  { w: "on", c: PAL.sky, tag: "PREP" },
  { w: "the", c: PAL.azure, tag: "ART" },
  { w: "river", c: PAL.cyan, tag: "NOUN" },
  { w: "bank", c: PAL.pink, tag: "NOUN" },
];
const TX = WORDS.map((_, i) => -560 + i * 224);
const TH = 150; // token height (world)
const PAIRS: [number, number][] = [];
for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) PAIRS.push([i, j]);

export const S15Layers: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P4.S15.offset;
  const t = frame;

  // ── where the row is (floor index, fractional)
  const step = (at: number) => Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(at) - 8));
  const climb = interpolate(frame, [L(W4.your2) - 30, L(W4.anotherEnd) + 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
  const rowF = step(W4.then) + step(W4.again) + step(W4.again2) + (N - 1 - 3) * climb;
  const rowY = rowF * G;
  const floorNow = Math.round(rowF);

  // ── camera
  const ck = springTrack(frame, fps, [
    { frame: 0, value: { ty: 110, dist: 1850, pitch: 20, yaw: -16 } },
    { frame: L(W4.in) - 6, value: { ty: 4300, dist: 16500, pitch: 12, yaw: -30 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.early) - 10, value: { ty: 3 * G + 160, dist: 2050, pitch: 17, yaw: -12 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.later) - 8, value: { ty: (N - 1) * G + 200, dist: 2350, pitch: 26, yaw: 12 }, preset: "TACTILE_WEIGHT" },
  ]);
  // in the close opening shot the camera rides up with the row
  const ride = frame < L(W4.in) - 6 ? rowY : 0;
  const cam: Cam = { tx: 0, ty: ck.ty + ride, tz: 0, yaw: ck.yaw + Math.sin(t / 90) * 2 + Math.max(0, frame - L(W4.in)) * 0.012, pitch: ck.pitch, dist: ck.dist };
  const far = Math.min(1, Math.max(0, (cam.dist - 3000) / 9000));

  // which echo rows show (the marks the row left on floor 3 and on the top floor)
  const gram = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W4.early) - 4)) * (1 - Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W4.later) - 8)));
  const ideas = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W4.later) - 2));

  const floors = Array.from({ length: N }, (_, i) => i);
  const flashOf = (i: number) => {
    // floor flashes when the row passes it, then keeps a soft glow
    const d = rowF - i;
    if (d < -0.5) return 0;
    return 0.35 + 0.65 * Math.max(0, 1 - Math.abs(d) / 1.2);
  };

  const rowAt = (floor: number, yWorld: number, opacity: number, key: string, webK: number, glow: number) => {
    const out: React.ReactNode[] = [];
    // arcs (attention web of this floor)
    PAIRS.forEach(([i, j], n) => {
      const w = Math.pow(rand(`l${floor}-${n}`), 3);
      const hgt = 30 + 16 * (j - i);
      const samples: string[] = [];
      for (let k = 0; k <= 16; k++) {
        const u = k / 16;
        const x = TX[i] + (TX[j] - TX[i]) * u;
        const y = yWorld + TH + 8 + Math.sin(u * Math.PI) * hgt * 1.6;
        const q = proj(cam, x, y, 0);
        samples.push(`${q.x.toFixed(1)} ${q.y.toFixed(1)}`);
      }
      const s0 = proj(cam, 0, yWorld, 0).s;
      out.push(<path key={`${key}a${n}`} d={"M " + samples.join(" L ")} pathLength={1} strokeDasharray={`${Math.min(1, webK)} 1`} stroke={mix(WORDS[i].c, PAL.yellow, w)} strokeWidth={Math.max(1, (2 + 14 * w) * s0)} fill="none" strokeLinecap="round" opacity={(0.35 + 0.6 * w) * opacity} />);
    });
    WORDS.forEach((d, i) => {
      const q = proj(cam, TX[i], yWorld + TH / 2 + 4, 0);
      out.push(<WordBlock key={`${key}b${i}`} x={q.x} y={q.y} text={d.w} color={d.c} h={TH * 0.62 * q.s} opacity={opacity} glow={glow} />);
    });
    return out;
  };

  const plate = (i: number) => {
    const y = i * G;
    const c = floorColor(i);
    const fl = flashOf(i);
    const top = pts(cam, [[-PW, y, -PD], [PW, y, -PD], [PW, y, PD], [-PW, y, PD]]);
    const front = pts(cam, [[-PW, y, PD], [PW, y, PD], [PW, y - 14, PD], [-PW, y - 14, PD]]);
    const side = pts(cam, [[-PW, y, -PD], [-PW, y, PD], [-PW, y - 14, PD], [-PW, y - 14, -PD]]);
    const sw = Math.max(1, 3 * proj(cam, 0, y, 0).s);
    const passed = rowF - i > 0.6 && !(i === 3 && gram > 0.01);
    const ghost = passed
      ? PAIRS.map(([a, b], n) => {
          const w = Math.pow(rand(`l${i}-${n}`), 3);
          if (w < 0.08 && far > 0.3) return null;
          const p = proj(cam, TX[a], y + 14, 0);
          const q = proj(cam, TX[b], y + 14, 0);
          const c2 = proj(cam, (TX[a] + TX[b]) / 2, y + 14 + (30 + 16 * (b - a)) * 3.2, 0);
          return <path key={n} d={`M ${p.x} ${p.y} Q ${c2.x} ${c2.y} ${q.x} ${q.y}`} stroke={mix(c, PAL.yellow, w)} strokeWidth={Math.max(0.8, (1.5 + 8 * w) * p.s)} fill="none" opacity={0.18 + 0.4 * w} />;
        })
      : null;
    // floor grid lines (detail) on close floors
    const grid =
      far < 0.4
        ? [-0.5, 0, 0.5].map((k) => {
            const a = proj(cam, k * PW, y, -PD);
            const b = proj(cam, k * PW, y, PD);
            return <path key={`gx${k}`} d={`M ${a.x} ${a.y} L ${b.x} ${b.y}`} stroke={c} strokeWidth={1.5} opacity={0.35 * (1 - far * 2)} />;
          })
        : null;
    return (
      <g key={`f${i}`}>
        <polygon points={side} fill={shade(c, 0.45)} opacity={0.5 + 0.4 * fl} />
        <polygon points={front} fill={shade(c, 0.25)} opacity={0.55 + 0.45 * fl} />
        <polygon points={top} fill={rgba(c, 0.1 + 0.28 * fl)} stroke={mix(c, PAL.white, 0.25 * fl)} strokeWidth={sw * (1 + fl)} />
        {grid}
        {ghost}
      </g>
    );
  };

  // draw floors bottom → top; the travelling row (and the echo rows) slot in right above their floor
  const layers: React.ReactNode[] = [];
  floors.forEach((i) => {
    layers.push(plate(i));
    if (i === 3 && gram > 0.01) layers.push(<g key="echo3">{rowAt(3, 3 * G, gram, "e3", 1, 0.3)}</g>);
    if (i === Math.min(N - 1, Math.floor(rowF + 0.0001))) {
      // the web dissolves while the row lifts and re-draws (with this floor's weights) as it lands
      const webK = 1 - Math.min(1, Math.abs(rowF - Math.round(rowF)) * 3);
      layers.push(<g key="row">{rowAt(floorNow, rowY, 1, "r", webK * (1 - far * 0.6), 0.3 + 0.9 * ideas + 0.6 * far)}</g>);
    }
  });

  // corner pillars
  const top = (N - 1) * G + 40;
  const corners: [number, number][] = [[-PW, -PD], [PW, -PD], [PW, PD], [-PW, PD]];

  // screen anchors for overlays
  const rowQ = WORDS.map((_, i) => proj(cam, TX[i], 3 * G + TH + 20, 0));
  const topQ = proj(cam, 0, (N - 1) * G + TH + 40, 0);

  const counter = Math.max(1, Math.min(N, Math.round(rowF + 1)));
  const full = frame >= L(W4.layers) - 6;

  return (
    <TactileStage mode="voidNight" baseColor={PAL.ink} palette={{ shadow: PAL.ink, accents: [PAL.lime, PAL.cyan, PAL.pink] }} vignette={0.5} grain={0.05}>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${PAL.ink} 0%, ${PAL.night} 35%, ${PAL.plum} 75%, ${PAL.deep} 100%)` }} />
      <Bokeh seed="s15b" n={34} colors={[PAL.lime, PAL.cyan, PAL.purple, PAL.pink]} rMin={6} rMax={20} opacity={0.3} blur={4} />
      <svg width={1920} height={1080} style={SVG}>
        <AskDefs />
        {/* ground glow + base pad */}
        {(() => {
          const b = proj(cam, 0, -30, 0);
          return <ellipse cx={b.x} cy={b.y} rx={1200 * b.s + 200} ry={300 * b.s + 40} fill={rgba(PAL.azure, 0.35)} filter="url(#ab-blur30)" />;
        })()}
        <polygon points={pts(cam, [[-PW - 120, -40, -PD - 120], [PW + 120, -40, -PD - 120], [PW + 120, -40, PD + 120], [-PW - 120, -40, PD + 120]])} fill={rgba(PAL.deep, 0.9)} stroke={PAL.azure} strokeWidth={3} />
        {/* pillars */}
        {corners.map(([x, z], i) => {
          const a = proj(cam, x, -40, z);
          const b = proj(cam, x, top, z);
          return <path key={i} d={`M ${a.x} ${a.y} L ${b.x} ${b.y}`} stroke={rgba(PAL.cyan, 0.6)} strokeWidth={Math.max(2, 10 * a.s)} />;
        })}
        {layers}
        {/* floor numbers (far view) */}
        {far > 0.2
          ? [0, 24, 49, 74, 99].map((i) => {
              const q = proj(cam, PW + 60, i * G, PD);
              return (
                <g key={i} opacity={Math.min(1, (far - 0.2) * 2)}>
                  <path d={`M ${q.x - 14} ${q.y} L ${q.x + 4} ${q.y}`} stroke={floorColor(i)} strokeWidth={3} />
                  <text x={q.x + 12} y={q.y + 10} fontFamily={FONT} fontWeight={900} fontSize={30} fill={floorColor(i)}>{i + 1}</text>
                </g>
              );
            })
          : null}
        {/* climbing light (far view) */}
        {far > 0.05
          ? (() => {
              const q = proj(cam, 0, rowY + 60, 0);
              return <circle cx={q.x} cy={q.y} r={90} fill={rgba(PAL.yellow, 0.5 * far)} filter="url(#ab-blur30)" />;
            })()
          : null}
        {/* the bulb over the top floor */}
        {ideas > 0.01
          ? (() => {
              const on = Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W4.ideas) - 6));
              const s = Math.max(0.4, topQ.s) * 1.25;
              const cx = topQ.x;
              const cy = topQ.y - 170 * s;
              return (
                <g transform={`translate(${cx} ${cy}) scale(${s * Math.min(1.08, ideas)})`} opacity={Math.min(1, ideas)}>
                  <circle r={150} fill={rgba(PAL.yellow, 0.45 * on)} filter="url(#ab-blur30)" />
                  <path d="M -48 18 A 66 66 0 1 1 48 18 Q 34 40 32 62 L -32 62 Q -34 40 -48 18 Z" fill={mix(shade(PAL.yellow, 0.5), PAL.yellow, on)} stroke={mix(PAL.yellow, PAL.white, 0.4)} strokeWidth={6} />
                  <path d="M -16 58 L -12 18 L 0 32 L 12 18 L 16 58" fill="none" stroke={on > 0.5 ? PAL.white : shade(PAL.yellow, 0.3)} strokeWidth={5} strokeLinejoin="round" />
                  <rect x={-34} y={64} width={68} height={16} rx={6} fill={PAL.azure} />
                  <rect x={-30} y={84} width={60} height={14} rx={6} fill={PAL.sky} />
                  {on > 0.3 ? [0, 1, 2, 3, 4, 5, 6].map((k) => {
                    const a = (-170 + k * 26.6) * (Math.PI / 180);
                    return <path key={k} d={`M ${Math.cos(a) * 92} ${Math.sin(a) * 92 - 10} L ${Math.cos(a) * 122} ${Math.sin(a) * 122 - 10}`} stroke={PAL.yellow} strokeWidth={8} strokeLinecap="round" opacity={on} />;
                  }) : null}
                </g>
              );
            })()
          : null}
      </svg>

      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {/* HUD: step chip + layer counter */}
        {(() => {
          const e = threePhaseEntry({ frame, fps, delay: L(W4.then) - 8, preset: "SNAPPY_POP", from: { x: -40, y: 0 } });
          const x = threePhaseEntry({ frame, fps, delay: L(W4.early) - 12, preset: "SNAPPY_POP", mode: "exit", from: { x: -40, y: 0 } });
          const st = threePhaseEntry({ frame, fps, delay: L(W4.biggest) - 6, preset: "HEAVY_SLAM", from: { x: 0, y: -40 } });
          const o = e.opacity * x.opacity;
          if (o < 0.01) return null;
          const pop = full ? Math.min(1.12, springAt(frame, fps, "HEAVY_SLAM", L(W4.layers) - 6)) : 1;
          return (
            <div style={{ position: "absolute", left: 90, top: 80, transform: `translate(${e.x + x.x}px, 0) scale(${e.scale * x.scale})`, transformOrigin: "0 0", opacity: o, fontFamily: FONT, fontWeight: 900 }}>
              {st.opacity > 0.01 ? (
                <div style={{ display: "inline-block", marginBottom: 14, padding: "6px 24px", borderRadius: 999, background: PAL.lime, color: PAL.ink, fontSize: 28, letterSpacing: 4, opacity: st.opacity, transform: `translateY(${st.y}px) scale(${st.scale})`, transformOrigin: "0 50%" }}>STEP 4 · STATION 4 OF 7</div>
              ) : null}
              <div style={{ padding: "10px 32px 12px", borderRadius: 24, background: rgba(PAL.ink, 0.88), border: `4px solid ${full ? PAL.lime : PAL.cyan}`, boxShadow: `0 0 50px ${rgba(full ? PAL.lime : PAL.cyan, 0.4)}`, transform: `scale(${pop})`, transformOrigin: "0 50%", whiteSpace: "nowrap" }}>
                {full ? (
                  <span style={{ fontSize: 64, color: PAL.lime }}>≈ 100 <span style={{ fontSize: 40, letterSpacing: 5 }}>LAYERS</span></span>
                ) : (
                  <span style={{ fontSize: 56, color: PAL.white, fontVariantNumeric: "tabular-nums" }}>
                    <span style={{ fontSize: 34, color: PAL.cyan, letterSpacing: 5, marginRight: 16 }}>LAYER</span>
                    {counter}
                  </span>
                )}
              </div>
            </div>
          );
        })()}
        {/* section labels */}
        {(() => {
          const e = threePhaseEntry({ frame, fps, delay: L(W4.early) - 4, preset: "SNAPPY_POP", from: { x: 0, y: 30 } });
          const x = threePhaseEntry({ frame, fps, delay: L(W4.later) - 10, preset: "SNAPPY_POP", mode: "exit", from: { x: 0, y: -20 } });
          const o = e.opacity * x.opacity;
          if (o < 0.01) return null;
          return (
            <div style={{ position: "absolute", left: 960, top: 110, transform: `translate(-50%, -50%) translate(${e.x}px, ${e.y + x.y}px) scale(${e.scale * x.scale})`, opacity: o, padding: "10px 34px", borderRadius: 999, background: rgba(PAL.ink, 0.88), border: `4px solid ${PAL.cyan}`, color: PAL.cyan, fontFamily: FONT, fontWeight: 900, fontSize: 44, letterSpacing: 2, whiteSpace: "nowrap" }}>
              EARLY LAYERS · GRAMMAR
            </div>
          );
        })()}
        {(() => {
          const e = threePhaseEntry({ frame, fps, delay: L(W4.later) - 2, preset: "SNAPPY_POP", from: { x: 0, y: 30 } });
          if (e.opacity < 0.01) return null;
          return (
            <div style={{ position: "absolute", left: 960, top: 1010, transform: `translate(-50%, -50%) translate(${e.x}px, ${e.y}px) scale(${e.scale})`, opacity: e.opacity, padding: "10px 34px", borderRadius: 999, background: rgba(PAL.ink, 0.88), border: `4px solid ${PAL.yellow}`, color: PAL.yellow, fontFamily: FONT, fontWeight: 900, fontSize: 44, letterSpacing: 2, whiteSpace: "nowrap" }}>
              LATER LAYERS · BIG IDEAS
            </div>
          );
        })()}
        {/* grammar tags over the floor-3 row */}
        {gram > 0.01
          ? WORDS.map((d, i) => {
              const s = Math.min(1.08, springAt(frame, fps, "SNAPPY_POP", L(W4.sortOut) - 4 + i * 4));
              if (s < 0.01) return null;
              const q = rowQ[i];
              return (
                <div key={i} style={{ position: "absolute", left: q.x, top: q.y - 30, transform: `translate(-50%, -100%) scale(${s})`, opacity: gram, padding: "4px 14px", borderRadius: 12, background: d.c, color: d.c === PAL.purple || d.c === PAL.azure || d.c === PAL.pink ? PAL.white : PAL.ink, fontFamily: FONT, fontWeight: 900, fontSize: 26, letterSpacing: 2, boxShadow: `0 6px 0 ${shade(d.c, 0.45)}` }}>
                  {d.tag}
                </div>
              );
            })
          : null}
        {gram > 0.01
          ? (() => {
              const s = Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W4.grammar) - 2));
              if (s < 0.01) return null;
              const a = proj(cam, TX[3] - 90, 3 * G - 20, PD * 0.5);
              const b = proj(cam, TX[5] + 90, 3 * G - 20, PD * 0.5);
              return (
                <svg width={1920} height={1080} style={SVG}>
                  <path d={`M ${a.x} ${a.y} L ${a.x} ${a.y + 26} L ${b.x} ${b.y + 26} L ${b.x} ${b.y}`} stroke={PAL.lime} strokeWidth={6} fill="none" strokeLinejoin="round" opacity={gram * s} />
                  <g transform={`translate(${(a.x + b.x) / 2} ${(a.y + b.y) / 2 + 66}) scale(${Math.min(1.08, s)})`} opacity={gram}>
                    <rect x={-92} y={-26} width={184} height={52} rx={26} fill={PAL.lime} />
                    <text y={12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} letterSpacing={3} fill={PAL.ink}>PHRASE</text>
                  </g>
                </svg>
              );
            })()
          : null}
        {/* who did what to whom */}
        {[
          { role: "WHO", w: "dog", c: PAL.lime, at: W4.who, x: -360 },
          { role: "DID WHAT", w: "bit", c: PAL.purple, at: W4.did, x: 0 },
          { role: "TO WHOM", w: "man", c: PAL.pink, at: W4.to, x: 360 },
        ].map((r, i) => {
          const e = threePhaseEntry({ frame, fps, delay: L(r.at) - 4, preset: "HEAVY_SLAM", from: { x: 0, y: 50 } });
          if (e.opacity < 0.01) return null;
          return (
            <div key={i} style={{ position: "absolute", left: 960 + r.x, top: 250, transform: `translate(-50%, -50%) translate(${e.x}px, ${e.y}px) scale(${e.scale})`, opacity: e.opacity, textAlign: "center", fontFamily: FONT, fontWeight: 900 }}>
              <div style={{ fontSize: 26, letterSpacing: 4, color: r.c, marginBottom: 6 }}>{r.role}</div>
              <div style={{ padding: "6px 34px", borderRadius: 20, background: r.c, color: r.c === PAL.lime ? PAL.ink : PAL.white, fontSize: 52, boxShadow: `0 8px 0 ${shade(r.c, 0.45)}` }}>{r.w}</div>
            </div>
          );
        })}
        {[0, 1].map((k) => {
          const s = springAt(frame, fps, "SNAPPY_POP", L(k ? W4.to : W4.did) + 2);
          if (s < 0.01) return null;
          return <div key={k} style={{ position: "absolute", left: 960 + (k ? 180 : -180), top: 268, transform: `translate(-50%, -50%) scale(${Math.min(1.1, s)})`, fontFamily: FONT, fontWeight: 900, fontSize: 56, color: PAL.white }}>→</div>;
        })}
        {/* JOKE? gauge */}
        {(() => {
          const e = threePhaseEntry({ frame, fps, delay: L(W4.whether) - 6, preset: "HEAVY_SLAM", from: { x: 60, y: 0 } });
          if (e.opacity < 0.01) return null;
          const sw = springAt(frame, fps, "ELASTIC_SQUASH", L(W4.joke) - 6);
          const ang = -80 + 50 * Math.min(1.3, sw) + Math.sin((frame - L(W4.whether)) / 3) * 30 * Math.max(0, 1 - sw);
          const settled = frame > L(W4.joke) + 4;
          return (
            <div style={{ position: "absolute", left: 1640, top: 560, transform: `translate(-50%, -50%) translate(${e.x}px, ${e.y}px) scale(${e.scale})`, opacity: e.opacity }}>
              <svg width={300} height={300} viewBox="-150 -170 300 300" style={{ overflow: "visible" }}>
                <rect x={-145} y={-165} width={290} height={290} rx={34} fill={rgba(PAL.ink, 0.9)} stroke={PAL.purple} strokeWidth={5} />
                <path d="M -100 20 A 100 100 0 0 1 100 20" fill="none" stroke={rgba(PAL.white, 0.15)} strokeWidth={22} strokeLinecap="round" />
                <path d="M -100 20 A 100 100 0 0 1 0 -80" fill="none" stroke={PAL.sky} strokeWidth={22} strokeLinecap="round" />
                <path d="M 0 -80 A 100 100 0 0 1 100 20" fill="none" stroke={PAL.magenta} strokeWidth={22} strokeLinecap="round" />
                <text x={-104} y={62} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill={PAL.sky}>NO</text>
                <text x={104} y={62} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill={PAL.magenta}>YES</text>
                <g transform={`translate(0 20) rotate(${ang})`}>
                  <path d="M -6 0 L 0 -92 L 6 0 Z" fill={PAL.yellow} />
                  <circle r={14} fill={PAL.yellow} stroke={shade(PAL.yellow, 0.4)} strokeWidth={4} />
                </g>
                <text x={0} y={-122} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} letterSpacing={4} fill={PAL.white}>JOKE?</text>
                {settled ? <text x={0} y={106} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={28} letterSpacing={2} fill={PAL.sky}>NOT THIS TIME</text> : null}
              </svg>
            </div>
          );
        })()}
      </AbsoluteFill>
      <Motes seed="s15m" n={44} color={PAL.lime} t={t} size={2.4} opacity={0.3} />
      <Grade shadows={PAL.plum} highlights={PAL.cyan} strength={0.26} />
    </TactileStage>
  );
};
