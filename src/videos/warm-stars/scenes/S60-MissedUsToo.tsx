/**
 * S60 · Missed Us Too (global 38635–39075, offset 38635)
 * lavaHeat · the brass sieve tower of S38, now standing for every search at once · locked wide of the whole tower →
 * drop to the pour → follow our own star down the tiers → land beside the reject heap.
 * "Every search we've ever run": three brass plaques slam onto the dishes — IRAS 1983, WISE 2010, HEPHAISTOS 2024.
 * "All those stars": a stream of star pellets pours in. "All those galaxies": little spirals tumble in with them.
 * "Would have missed us too": one small yellow star with a pale-blue dot (ours, tag "us") drops through dish 1 and
 * dish 2, lands on dish 3, a grey "normal · no glow" tag pops, the dish tips and we slide down the reject chute
 * onto the heap of ordinary stars. Red "✗ missed".
 * Exit: matchMorph(our star on the heap → our star in S61's sky).
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, ImpactBurst, Glow, springAt, springTrack, breathe, rand, type SpringKey } from "../../../components/hybrid-kit";
import { Chip, FONT } from "../props/space";
import { TRAY, chuteTop, chuteEnd, TrayBody, TrayLip, Chute, Pillars, Outlet, Pellet, SieveDefs, type Kind } from "../props/sieve";
import { Galaxy } from "../props/wise";
import { circlePath } from "../props/lookback";
import { P16, W16 } from "../cues";

const o = P16.S60.offset;
const L = (g: number) => g - o;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const C = (p: number, wx: number, wy: number) => {
  const s = Math.exp(0.9 * p);
  return { x: s * (wx - 960), y: s * (wy - 540), push: p };
};
const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

const SEARCHES = [
  { text: "IRAS · 1983", at: L(W16.search) - 6 },
  { text: "WISE · 2010", at: L(W16.search) + 18 },
  { text: "HEPHAISTOS · 2024", at: L(W16.run) - 4 },
];
/** plaque beside each dish, on the side away from its chute */
const PLAQUE = [
  { x: TRAY.x + TRAY.rx + 120, y: TRAY.ys[0] + 10, side: 1 },
  { x: TRAY.x - TRAY.rx - 120, y: TRAY.ys[1] + 10, side: -1 },
  { x: TRAY.x + TRAY.rx + 120, y: TRAY.ys[2] + 10, side: 1 },
];

// ─── our star's trip (local frames) ───────────────────────────────────────────
const T_IN = L(W16.galaxies) - 2; // enters the pour at the top
const T_D0 = T_IN + 26; // lands on dish 1
const T_F1 = L(W16.galaxiesEnd) - 6; // falls through to dish 2
const T_D1 = T_F1 + 16;
const T_F2 = T_D1 + 8; // falls through to dish 3
const T_D2 = L(W16.missed) + 2;
const T_TAG = L(W16.us2) - 4;
const T_TIP = L(W16.too) - 8; // dish 3 tips left
const T_SLIDE = T_TIP + 8;
const T_END = T_SLIDE + 22; // reaches the chute end
const T_HEAP = T_END + 12; // lands on the heap
const SPOT = [
  { x: TRAY.x + 40, y: TRAY.ys[0] - 4 },
  { x: TRAY.x - 30, y: TRAY.ys[1] - 6 },
  { x: TRAY.x - 120, y: TRAY.ys[2] - 4 },
];
const CT = chuteTop(2);
const CE = chuteEnd(2);
const HEAP = { x: CE.x - 120, y: CE.y + 190 };
const TIP_DEG = -14;
const rotAbout = (p: { x: number; y: number }, c: { x: number; y: number }, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return { x: c.x + (p.x - c.x) * Math.cos(a) - (p.y - c.y) * Math.sin(a), y: c.y + (p.x - c.x) * Math.sin(a) + (p.y - c.y) * Math.cos(a) };
};
const fall = (a: { x: number; y: number }, b: { x: number; y: number }, u: number) => ({ x: a.x + (b.x - a.x) * u, y: a.y + (b.y - a.y) * u * u });

function ourAt(f: number, tip: number): { x: number; y: number; sq: number } | null {
  if (f < T_IN) return null;
  const bounce = (t0: number) => (f >= t0 ? 1 + 0.3 * Math.exp(-(f - t0) / 4) * Math.cos((f - t0) / 1.4) : 1);
  if (f < T_D0) return { ...fall({ x: SPOT[0].x - 30, y: -620 }, SPOT[0], (f - T_IN) / (T_D0 - T_IN)), sq: 1 };
  if (f < T_F1) return { ...SPOT[0], sq: bounce(T_D0) };
  if (f < T_D1) return { ...fall(SPOT[0], SPOT[1], (f - T_F1) / (T_D1 - T_F1)), sq: 1 };
  if (f < T_F2) return { ...SPOT[1], sq: bounce(T_D1) };
  if (f < T_D2) return { ...fall(SPOT[1], SPOT[2], (f - T_F2) / (T_D2 - T_F2)), sq: 1 };
  if (f < T_SLIDE) {
    const p = rotAbout(SPOT[2], { x: TRAY.x, y: TRAY.ys[2] }, TIP_DEG * tip);
    return { ...p, sq: bounce(T_D2) };
  }
  if (f < T_END) {
    const a = rotAbout(SPOT[2], { x: TRAY.x, y: TRAY.ys[2] }, TIP_DEG);
    const u = Easing.in(Easing.quad)((f - T_SLIDE) / (T_END - T_SLIDE));
    const mid = { x: CT.x, y: CT.y - 26 };
    const end = { x: CE.x, y: CE.y - 40 };
    return u < 0.15 ? { x: a.x + (mid.x - a.x) * (u / 0.15), y: a.y + (mid.y - a.y) * (u / 0.15), sq: 1 } : { x: mid.x + (end.x - mid.x) * ((u - 0.15) / 0.85), y: mid.y + (end.y - mid.y) * ((u - 0.15) / 0.85), sq: 1 };
  }
  if (f < T_HEAP) return { ...fall({ x: CE.x, y: CE.y - 40 }, HEAP, (f - T_END) / (T_HEAP - T_END)), sq: 1 };
  return { ...HEAP, sq: bounce(T_HEAP) };
}

const CAM_KEYS: SpringKey<{ x: number; y: number; push: number }>[] = [
  { frame: 0, value: C(-0.78, 960, 860) },
  { frame: L(W16.all) - 14, value: C(-0.3, 980, 240), preset: "TACTILE_WEIGHT" },
  { frame: T_F1 - 4, value: C(-0.32, 900, 1060), preset: "TACTILE_WEIGHT" },
  { frame: T_D2 - 10, value: C(-0.22, 700, 1720), preset: "TACTILE_WEIGHT" },
  { frame: T_SLIDE, value: C(0.02, 240, 2040), preset: "TACTILE_WEIGHT" },
];
const OUR_R = 22;
/** our star on the heap at the morph's first frame, on screen */
export const S60_STAR_PATH = (() => {
  const f = P16.S60.duration - P16.S60.out;
  const cam = springTrack(f, 60, CAM_KEYS);
  const s = Math.exp(0.9 * cam.push);
  return circlePath(960 + s * (HEAP.x - 960) - cam.x, 540 + s * (HEAP.y - 540) - cam.y, OUR_R * s);
})();

/** the stars that sit on each dish, and the heap of rejects at each chute end */
const SITTERS = [0, 1, 2].flatMap((i) =>
  Array.from({ length: [22, 15, 10][i] }, (_, k) => {
    const a = rand(`s60a${i}-${k}`, 0, Math.PI * 2);
    const d = Math.sqrt(rand(`s60d${i}-${k}`, 0.08, 1));
    return { i, k, x: Math.cos(a) * d * TRAY.rx * 0.8, y: Math.sin(a) * d * TRAY.ry * 0.6, gal: rand(`s60g${i}-${k}`) > 0.75 };
  }),
);
const HEAPED = Array.from({ length: 34 }, (_, k) => {
  const a = rand(`s60ha${k}`, Math.PI * 1.05, Math.PI * 1.95);
  const d = rand(`s60hd${k}`, 0, 1);
  return { x: HEAP.x + Math.cos(a) * d * 200 + 10, y: HEAP.y + 30 + Math.sin(a) * d * 90, gal: k % 5 === 2, kind: (k % 7 === 3 ? "boring" : "clean") as Kind };
});
/** the pour: falling star + galaxy streams */
const POUR = Array.from({ length: 46 }, (_, k) => ({ x: rand(`s60px${k}`, -0.55, 0.55), v: rand(`s60pv${k}`, 0.7, 1.3), ph: rand(`s60pp${k}`), gal: k % 3 === 1 }));

const OurStar: React.FC<{ x: number; y: number; s: number; frame: number; tag: number }> = ({ x, y, s, frame, tag }) => {
  const a = frame / 9;
  return (
    <g>
      <circle cx={x} cy={y} r={OUR_R * 2.6 * s} fill="#FFE36A" opacity={0.25} />
      <circle cx={x} cy={y} r={OUR_R * 1.9} fill="none" stroke="#7FB8FF" strokeWidth={4} opacity={0.6 + 0.3 * Math.sin(frame / 5)} />
      <circle cx={x} cy={y} r={OUR_R * s} fill="#FFE36A" />
      <circle cx={x - 6 * s} cy={y - 7 * s} r={OUR_R * 0.45 * s} fill="#FFFBEA" opacity={0.8} />
      <circle cx={x + Math.cos(a) * 40 * s} cy={y + Math.sin(a) * 16 * s} r={6 * s} fill="#7FB8FF" />
      <g transform={`translate(${x + 22} ${y - 46})`}>
        <rect x={0} y={-46} width={96} height={60} rx={18} fill="#7FB8FF" />
        <text x={48} y={-4} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#0E1A3A">us</text>
      </g>
      {tag > 0.01 ? (
        <g transform={`translate(${x - 30} ${y - 44}) scale(${tag})`}>
          <line x1={0} y1={30} x2={-40} y2={-38} stroke="#C8B8A8" strokeWidth={3} />
          <rect x={-290} y={-80} width={270} height={44} rx={12} fill="#C8C0D0" />
          <text x={-155} y={-49} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill="#5A5068">normal · no glow</text>
        </g>
      ) : null}
    </g>
  );
};

export const S60MissedUsToo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cam = springTrack(frame, fps, CAM_KEYS);
  const pourStars = interpolate(frame, [L(W16.all) - 10, L(W16.stars), L(W16.tooEnd) - 30, L(W16.tooEnd)], [0, 1, 1, 0.4], clamp);
  const pourGal = interpolate(frame, [L(W16.all2) - 6, L(W16.galaxies)], [0, 1], clamp);
  const tip = interpolate(frame, [T_TIP, T_TIP + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.back(1.6)) });
  const tag = Math.min(1.08, springAt(frame, fps, "SNAPPY_POP", T_TAG));
  const us = ourAt(frame, tip);

  return (
    <TactileStage mode="lavaHeat" camera={{ ...cam, roll: 0.25 * breathe(frame, fps, 8, "s60roll") }} baseColor="#1A0810" palette={{ shadow: "#12040A", accents: ["#FFE9A6", "#FF6A2A", "#7FB8FF"] }} vignette={0.55}>
      <DepthLayer depth="background" parallax={0.55}>
        <svg width={1920} height={1080} style={SVG}>
          <defs>
            <linearGradient id="s60-shaft" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5A2014" />
              <stop offset="0.35" stopColor="#2E0E14" />
              <stop offset="1" stopColor="#14060C" />
            </linearGradient>
          </defs>
          <rect x={-2400} y={-2000} width={6800} height={5600} fill="url(#s60-shaft)" />
          {Array.from({ length: 20 }, (_, i) => (
            <rect key={i} x={-2200 + i * 330} y={-2000} width={22} height={5600} rx={11} fill="#3A1418" opacity={0.7} />
          ))}
          <ellipse cx={960} cy={-500} rx={1600} ry={700} fill="#FF8A3A" opacity={0.18 + 0.04 * Math.sin(frame / 10)} />
        </svg>
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <svg width={1920} height={1080} style={SVG}>
          <SieveDefs />
          <Pillars />
          <Outlet frame={frame} />
          {/* the pour onto dish 1, and the trickle between the dishes */}
          {POUR.map((q, k) => {
            const on = q.gal ? pourGal : pourStars;
            if (on <= 0.01) return null;
            const t = ((frame * 0.03 * q.v + q.ph) % 1 + 1) % 1;
            const y = -700 + (TRAY.ys[0] + 700) * t * t;
            const x = TRAY.x + q.x * TRAY.rx;
            return q.gal ? (
              <g key={k} opacity={on}>
                <Galaxy x={x} y={y} r={22} rot={frame * 3 + k * 40} tilt={0.6} kind={k % 2} />
              </g>
            ) : (
              <g key={k} opacity={on}>
                <line x1={x} y1={y - 50} x2={x} y2={y} stroke="#FFF3C8" strokeWidth={8} strokeLinecap="round" opacity={0.5} />
                <Pellet x={x} y={y} kind="clean" hi={0} tag={0} frame={frame} k={k} s={0.8} />
              </g>
            );
          })}
          {[1, 2].map((tier) =>
            Array.from({ length: 10 }, (_, j) => {
              if (pourStars <= 0.01) return null;
              const t = ((frame * 0.05 + j / 10 + tier * 0.37) % 1 + 1) % 1;
              const y0 = TRAY.ys[tier - 1] + 40, y1 = TRAY.ys[tier];
              const x = TRAY.x + rand(`s60tx${tier}-${j}`, -0.7, 0.7) * TRAY.rx;
              return <line key={`t${tier}-${j}`} x1={x} y1={y0 + (y1 - y0) * t * t - 40} x2={x} y2={y0 + (y1 - y0) * t * t} stroke="#FFF3C8" strokeWidth={7} strokeLinecap="round" opacity={0.6 * pourStars} />;
            }),
          )}
          {[0, 1, 2].map((i) => {
            const rot = `rotate(${i === 2 ? TIP_DEG * tip : 0} ${TRAY.x} ${TRAY.ys[i]})`;
            return (
              <g key={i}>
                <Chute i={i} />
                <g transform={rot}>
                  <TrayBody i={i} />
                  {SITTERS.filter((q) => q.i === i).map((q) =>
                    q.gal ? (
                      <Galaxy key={q.k} x={TRAY.x + q.x} y={TRAY.ys[i] + q.y} r={20} rot={q.k * 47} tilt={0.55} kind={q.k % 2} o={Math.min(1, pourGal * 1.5)} />
                    ) : (
                      <Pellet key={q.k} x={TRAY.x + q.x} y={TRAY.ys[i] + q.y} kind="clean" hi={0} tag={0} frame={frame} k={q.k + i * 50} s={0.85} />
                    ),
                  )}
                  <TrayLip i={i} />
                </g>
              </g>
            );
          })}
          {/* the reject heap at the foot of chute 3 */}
          <ellipse cx={HEAP.x + 10} cy={HEAP.y + 70} rx={260} ry={46} fill="#0A0306" opacity={0.6} />
          {HEAPED.map((q, k) =>
            q.gal ? (
              <Galaxy key={k} x={q.x} y={q.y} r={20} rot={k * 31} tilt={0.55} kind={k % 2} o={0.75} />
            ) : (
              <g key={k} opacity={0.8}>
                <Pellet x={q.x} y={q.y} kind={q.kind} hi={0} tag={0} frame={frame} k={200 + k} s={0.85} />
              </g>
            ),
          )}
          {us ? <OurStar x={us.x} y={us.y} s={us.sq} frame={frame} tag={tag} /> : null}
        </svg>
        <ImpactBurst at={T_HEAP} x={HEAP.x} y={HEAP.y + 10} color="#FFE36A" dust="#FF8A3A" radius={160} particles={8} flatten={0.35} seed="s60heap" />
        <Glow x={TRAY.x} y={TRAY.ys[0] - 260} radius={520} color="#FFE9A6" core="#FFFFFF" intensity={0.1} halo={1.4} />
        {/* the searches, as brass plaques on the dishes */}
        {SEARCHES.map((s, i) => (
          <KineticWrapper key={i} delay={s.at} preset="HEAVY_SLAM" style={{ left: PLAQUE[i].x, top: PLAQUE[i].y }} origin={PLAQUE[i].side > 0 ? "0% 50%" : "100% 50%"} from={{ x: 0, y: -50 }}>
            <div style={{ transform: PLAQUE[i].side > 0 ? "translate(0, -50%)" : "translate(-100%, -50%)" }}>
              <Chip text={s.text} size={64} color="#2A0E1E" bg="#E8B84A" style={{ textTransform: "none" }} />
            </div>
          </KineticWrapper>
        ))}
        <KineticWrapper delay={L(W16.stars) - 6} exitAt={L(W16.missed) - 20} preset="SNAPPY_POP" style={{ left: TRAY.x - TRAY.rx - 120, top: -150 }} origin="100% 50%" from={{ x: 30, y: 0 }}>
          <div style={{ transform: "translate(-100%, -50%)" }}>
            <Chip text="all those stars" size={60} color="#2A0E1E" bg="#FFE9A6" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W16.galaxies) - 6} exitAt={L(W16.missed) - 20} preset="SNAPPY_POP" style={{ left: TRAY.x + TRAY.rx + 120, top: -40 }} origin="0% 50%" from={{ x: -30, y: 0 }}>
          <div style={{ transform: "translate(0, -50%)" }}>
            <Chip text="all those galaxies" size={60} color="#0E1A3A" bg="#9FD8FF" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={T_END - 6} preset="HEAVY_SLAM" style={{ left: HEAP.x + 260, top: HEAP.y - 40 }} origin="0% 50%" from={{ x: -30, y: 0 }}>
          <div style={{ transform: "translate(0, -50%)" }}>
            <Chip text="✗ missed" size={72} color="#FFF3DE" bg="#E0303A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
