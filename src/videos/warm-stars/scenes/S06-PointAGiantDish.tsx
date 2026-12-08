/**
 * S06 · Point a Giant Dish (global 3872–5034, offset 3872)
 * dayBloom, golden-valley shift → night at the top · tracking side-scroll, then a rising pull-out.
 * "?" over an empty valley; on "radio" a giant dish slams up, swivels on "point", listens on "listen".
 * "Since 1960": the camera trucks along a row of dishes, one per decade, all hearing static.
 * "But there's a catch": stop, rise into the night to a far world whose ON AIR lamp is dark; the
 * path "to us" lights up empty; on "right now" the signal goes flat. Ends pushed in on the lamp.
 */
import React from "react";
import { interpolate, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, ImpactBurst, Glow, springAt, springTrack, breathe, mix } from "../../../components/hybrid-kit";
import { Starfield, Chip, FONT } from "../props/space";
import { Dish, MiniScope, Tree, HillBand, Cloud, AlienWorld, SignalReadout, lampPos, GROUND_Y } from "../props/radio";
import { W2, P2 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const DISH_X = Array.from({ length: 7 }, (_, k) => (k === 0 ? 1150 : 1590 + k * 560));
const DISH_S = [1, 0.82, 0.92, 1.02, 0.9, 1.1, 1.45];
const YEARS = ["1960", "1970", "1980", "1990", "2000", "2010", "Today"];
const TREES = [
  [520, 0.9], [760, 1.1], [1460, 0.95], [1640, 0.8], [1900, 1], [2480, 0.9], [3060, 0.85], [3450, 1.05], [4000, 0.9], [4500, 1], [5300, 1.1], [5600, 0.9],
] as const;
const ANCHOR = { x: 760, y: GROUND_Y };
const ANCHOR_TO = { x: 330, y: 1010 };
const WORLD = { x: 1300, y: 480, r: 120 };
const CAM_END = DISH_X[6] - 760;

export const S06PointAGiantDish: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P2.S06.offset;
  const L = (g: number) => g - o;
  const dur = P2.S06.duration;

  // ── truck along the decades, then a small stopping kick ─────────────────────
  const truckT = (f: number) => Easing.inOut(Easing.cubic)(interpolate(f, [L(W2.weve), L(W2.but2) - 4], [0, 1], clamp));
  const kickAt = L(W2.but2) - 4;
  const kick = frame >= kickAt ? 26 * Math.exp(-(frame - kickAt) / 9) * Math.sin((frame - kickAt) / 3) : 0;
  const camX = CAM_END * truckT(frame) + kick;
  const passFrame = (wx: number) => {
    for (let f = 0; f < dur; f++) if (CAM_END * truckT(f) >= wx - 1500) return f;
    return dur;
  };

  // ── rise into the night + zoom out (dish → bottom-left, far world → top-right) ──
  const r = Easing.inOut(Easing.cubic)(interpolate(frame, [L(W2.catch), L(W2.aMessage) + 50], [0, 1], clamp));
  const z = 1 - 0.6 * r;
  const worldT = `translate(${(ANCHOR_TO.x - ANCHOR.x) * r}px, ${(ANCHOR_TO.y - ANCHOR.y) * r}px) scale(${z})`;
  const lamp = lampPos(WORLD.x, WORLD.y, WORLD.r);
  const endPush = Easing.inOut(Easing.cubic)(interpolate(frame, [L(W2.now) - 10, dur], [0, 1], clamp));
  const push = `scale(${1 + 0.55 * endPush})`;
  const pushStyle: React.CSSProperties = { position: "absolute", inset: 0, transform: `translate(${(960 - lamp.x) * 0.5 * endPush}px, ${(470 - lamp.y) * 0.6 * endPush}px) ${push}`, transformOrigin: `${lamp.x}px ${lamp.y}px` };

  // ── the giant dish ─────────────────────────────────────────────────────────
  const rise0 = springAt(frame, fps, "HEAVY_SLAM", L(W2.radio) - 6);
  const land0 = L(W2.radio) + 6;
  const aim0 = springTrack(frame, fps, [
    { frame: 0, value: { a: -38 } },
    { frame: L(W2.point), value: { a: 26 }, preset: "TACTILE_WEIGHT" },
  ]).a;
  const shiverAt = (wx: number) => {
    const d = frame - land0 - Math.abs(wx - DISH_X[0]) / 300;
    return d >= 0 ? Math.exp(-d / 10) * Math.sin(d / 2) : 0;
  };

  // ── signal: static, frozen on the catch, flat on "right now" ────────────────
  const seedFrame = frame < L(W2.but2) ? frame : L(W2.but2);
  const amp = interpolate(frame, [L(W2.right), L(W2.now) + 6], [1, 0], clamp);
  const pathP = interpolate(frame, [L(W2.toUs) - 8, L(W2.toUs) + 26], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const lampTry = interpolate(frame, [L(W2.sending), L(W2.sending) + 5, L(W2.sending) + 16], [0, 0.35, 0], clamp);

  const sky = {
    top: mix("#3FF0D0", "#05040F", r),
    mid: mix("#8CF5DC", "#13105A", r),
    low: mix("#C8FAEA", "#2D6BD6", r),
    hor: mix("#DFFFE8", "#BDEFE6", r),
  };
  const cam = springTrack(frame, fps, [{ frame: 0, value: { roll: 0 } }, { frame: L(W2.radio), value: { roll: 0.5 } }, { frame: L(W2.catch), value: { roll: 0 } }]);
  const listening = frame >= L(W2.listen) - 6 && frame < L(W2.but2);
  const bowl = { x: DISH_X[0] + 40 - camX, y: 540 };

  const world = (p: number, children: React.ReactNode) => (
    <div style={pushStyle}>
      <div style={{ position: "absolute", inset: 0, transform: worldT, transformOrigin: `${ANCHOR.x}px ${ANCHOR.y}px` }}>
        <div style={{ position: "absolute", inset: 0, transform: `translateX(${-camX * p}px)` }}>{children}</div>
      </div>
    </div>
  );

  return (
    <TactileStage mode="dayBloom" camera={{ x: 0, y: 0, push: 0, roll: cam.roll + 0.25 * breathe(frame, fps, 9, "s06roll") }} baseColor="#05040F" palette={{ shadow: "#3A1E6E", accents: ["#FFC72C", "#2EEBE6", "#8A3BE8"] }} vignette={0.3 + 0.15 * r}>
      <DepthLayer depth="farSky" parallax={0.1}>
        <div style={{ position: "absolute", inset: -60, background: `linear-gradient(180deg, ${sky.top} 0%, ${sky.mid} 42%, ${sky.low} 76%, ${sky.hor} 100%)` }} />
        <Starfield count={180} seed="s06" opacity={r} colors={["#FFFDF6", "#E4DEFF", "#BDEFE6"]} />
        <div style={{ ...pushStyle, opacity: 1 - r }}>
          <div style={{ position: "absolute", inset: 0, transform: `translate(${-camX * 0.06}px, ${r * 500}px)` }}>
            <Glow x={330} y={210} radius={90} color="#FFC72C" core="#FFF5D6" intensity={0.8} halo={3} />
            <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              <circle cx={330} cy={210} r={70} fill="#FFE9A6" />
              {[[700, 170, 1], [1300, 120, 0.8], [1750, 250, 1.1], [2400, 160, 0.9], [3100, 220, 1], [3800, 140, 0.85], [4600, 200, 1]].map(([x, y, s], i) => (
                <Cloud key={i} x={x - camX * 0.18 + ((frame * 0.25) % 2000) * 0} y={y} s={s} o={0.9} />
              ))}
            </svg>
          </div>
        </div>
      </DepthLayer>

      <DepthLayer depth="background" parallax={0.4}>
        {world(0.3, (
          <svg width={14000} height={1400} style={{ position: "absolute", left: -400, top: 0, overflow: "visible" }}>
            <g transform="translate(400 0)">
              <HillBand y={780} amp={170} color="#9BE8B8" seed="h1" width={12000} />
            </g>
          </svg>
        ))}
        {world(0.55, (
          <svg width={14000} height={1400} style={{ position: "absolute", left: -400, top: 0, overflow: "visible" }}>
            <g transform="translate(400 0)">
              <HillBand y={840} amp={130} color="#7BE04A" seed="h2" width={12000} rim="#DFFFE8" />
            </g>
          </svg>
        ))}
      </DepthLayer>

      <DepthLayer depth="midground" parallax={0.8}>
        {world(1, (
          <svg width={14000} height={1400} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <rect x={-600} y={GROUND_Y - 40} width={14000} height={900} rx={40} fill="#4FB548" />
            <rect x={-600} y={GROUND_Y - 40} width={14000} height={14} rx={7} fill="#9BE87A" opacity={0.7} />
            {TREES.map(([x, s]) => (
              <Tree key={x} x={x} y={GROUND_Y - 26} s={s} shiver={shiverAt(x)} c={x % 3 ? "#2F9E44" : "#3FAF50"} />
            ))}
            {DISH_X.map((x, k) => {
              const sink = k === 0 ? (1 - rise0) * 560 : 0;
              const aim = k === 0 ? aim0 : 18 + ((k * 7) % 14) + 2 * Math.sin(frame / 70 + k);
              return (
                <Dish key={k} x={x} s={DISH_S[k]} aim={aim} sink={sink} variant={k} screen={<MiniScope seed={`d${k}-${Math.floor(seedFrame / 2)}`} amp={amp} />} />
              );
            })}
            {/* ground lip hides the giant dish before it rises */}
            <path d={`M -600 ${GROUND_Y + 6} L 13400 ${GROUND_Y + 6} L 13400 1500 L -600 1500 Z`} fill="#3FA548" />
            <rect x={-600} y={GROUND_Y + 2} width={14000} height={10} rx={5} fill="#6CD45A" />
            {/* year ribbon */}
            {DISH_X.map((x, k) => {
              const pop = springAt(frame, fps, "SNAPPY_POP", Math.max(L(W2.weve) - 6, passFrame(x)));
              if (pop <= 0.001) return null;
              return (
                <g key={`y${k}`} transform={`translate(${x} ${GROUND_Y + 78}) scale(${pop})`}>
                  <rect x={-86} y={-30} width={172} height={60} rx={30} fill={k === 6 ? "#FFC72C" : "#2D6BD6"} />
                  <text x={0} y={11} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill={k === 6 ? "#3A1E6E" : "#FFFDF6"} letterSpacing="0.04em">
                    {YEARS[k]}
                  </text>
                </g>
              );
            })}
            {(() => {
              const w = Math.max(0, Math.min(DISH_X[6] - DISH_X[0], camX + 900 - DISH_X[0]));
              return frame >= L(W2.weve) - 6 ? <rect x={DISH_X[0] + 86} y={GROUND_Y + 74} width={Math.max(0, w - 172)} height={8} rx={4} fill="#2D6BD6" opacity={0.5} /> : null;
            })()}
          </svg>
        ))}
        <ImpactBurst at={land0} x={DISH_X[0] - camX} y={GROUND_Y} color="#FFF5D6" dust="#9BE87A" radius={300} particles={16} flatten={0.35} seed="dishland" />
        {listening ? (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: interpolate(frame, [L(W2.listen) - 6, L(W2.listen) + 10, L(W2.but2) - 20, L(W2.but2)], [0, 1, 1, 0], clamp) }}>
            {[0, 1, 2, 3, 4].map((k) => {
              const t = (((frame - L(W2.listen)) / 70 + k / 5) % 1 + 1) % 1;
              const rad = lerp(520, 70, t);
              return <path key={k} d={`M ${bowl.x + Math.cos(-1.45) * rad} ${bowl.y + Math.sin(-1.45) * rad} A ${rad} ${rad} 0 0 1 ${bowl.x + Math.cos(-0.15) * rad} ${bowl.y + Math.sin(-0.15) * rad}`} fill="none" stroke="#FFFFFF" strokeWidth={8 * (0.4 + t)} strokeLinecap="round" opacity={Math.sin(t * Math.PI) * 0.7} />;
            })}
          </svg>
        ) : null}
      </DepthLayer>

      <DepthLayer depth="subject" parallax={0.5}>
        {r > 0.01 ? (
          <div style={pushStyle}>
            <div style={{ position: "absolute", inset: 0, transform: `translateY(${-(1 - r) * 900}px)` }}>
              {pathP > 0 ? (
                <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
                  {Array.from({ length: 40 }, (_, i) => {
                    const t = i / 39;
                    if (t > pathP) return null;
                    const a = { x: WORLD.x - 40, y: WORLD.y - WORLD.r + 30 };
                    const c = { x: 760, y: 360 };
                    const b = { x: 400, y: 760 + (1 - r) * 900 };
                    const x = (1 - t) * (1 - t) * a.x + 2 * (1 - t) * t * c.x + t * t * b.x;
                    const y = (1 - t) * (1 - t) * a.y + 2 * (1 - t) * t * c.y + t * t * b.y;
                    return <circle key={i} cx={x} cy={y} r={5} fill="#2EEBE6" opacity={0.85} />;
                  })}
                </svg>
              ) : null}
              <AlienWorld x={WORLD.x} y={WORLD.y} r={WORLD.r} frame={frame} lampTry={lampTry} />
            </div>
          </div>
        ) : null}
      </DepthLayer>

      <DepthLayer depth="overlayFx" parallax={0}>
        <KineticWrapper delay={L(W2.so) + 4} exitAt={L(W2.radio) - 4} preset="HEAVY_SLAM" emphasizeAt={[L(W2.how)]} style={{ left: 860, top: 200 }} origin="50% 50%">
          <div style={{ width: 200, height: 200, borderRadius: 100, background: "#FFFDF6", boxShadow: "0 16px 0 rgba(58,30,110,0.25), inset 0 -10px 0 #DFF5EC", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 900, fontSize: 130, color: "#8A3BE8" }}>?</div>
        </KineticWrapper>
        <KineticWrapper delay={L(W2.y1960) - 4} exitAt={L(W2.but2)} preset="HEAVY_SLAM" style={{ left: 760, top: 96 }} origin="50% 50%">
          <Chip text="Since 1960" color="#FFC72C" bg="rgba(58,30,110,0.9)" size={44} />
        </KineticWrapper>
        <KineticWrapper delay={L(W2.listen)} preset="SNAPPY_POP" style={{ left: 90, top: 84 }} origin="50% 50%" emphasizeAt={[L(W2.but2), L(W2.now)]}>
          <SignalReadout seedFrame={seedFrame} amp={amp} />
        </KineticWrapper>
        <KineticWrapper delay={L(W2.right) + 4} preset="HEAVY_SLAM" style={{ left: 1470, top: 220 }} origin="50% 50%">
          <Chip text="Now" color="#FFFDF6" bg="rgba(58,30,110,0.92)" size={46} />
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
