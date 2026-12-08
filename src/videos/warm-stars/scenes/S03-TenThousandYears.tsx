/**
 * S03 · Ten Thousand Years (global 1767–2344, offset 1767)
 * voidNight, cool shift · top-down map → long pull-out.
 * One mirror a day becomes a swarm while the star dims and warms; on "made up" the map drains to a
 * lavender sketch and turns out to live inside a small story orb, which shrinks into one star.
 * Ends on that star (Part 2 match-morphs out of it).
 */
import React from "react";
import { interpolate, Easing, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, Glow, springAt, springTrack, rand, mix, rgba, breathe } from "../../../components/hybrid-kit";
import { Starfield, RedDwarf, Chip } from "../props/space";
import { GasGiant, Rocky, AsteroidBelt, TrafficLane, Beacon } from "../props/system";
import { W, P1 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const R = 1300; // orb radius in system units (covers the frame at scale 1)
const RINGS = [150, 190, 230, 270, 310, 350, 390];
const PLANET_ORBIT = 520;
const SWARM = 360;
const SKETCH = "#B3A4F5";

/** "Sim time" for orbits: normal, a fast time-lapse, then frozen on "Now". */
function simTime(frame: number, lapseFrom: number, lapseTo: number, freezeAt: number) {
  let t = 0;
  for (let f = 0; f < frame; f++) {
    const s = f >= freezeAt ? 0 : interpolate(f, [lapseFrom, lapseFrom + 40, lapseTo, lapseTo + 40], [1, 14, 14, 1], clamp);
    t += s;
  }
  return t;
}

export const S03TenThousandYears: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P1.S03.offset;
  const L = (g: number) => g - o;

  const lapseFrom = L(W.ten);
  const lapseTo = L(W.yearsEnd);
  const now = L(W.now);
  const tau = simTime(frame, lapseFrom, lapseTo, now);

  // mirror appearance frames
  const appearAt = (k: number) =>
    k === 0 ? -100 : k === 1 ? L(W.another1) + 8 : k === 2 ? L(W.another2) + 8 : L(W.forThe) + 40 + Math.floor(((k - 3) / (SWARM - 3)) * (lapseTo - L(W.forThe) - 30));
  const visible = Array.from({ length: SWARM }, (_, k) => (frame >= appearAt(k) ? 1 : 0)).reduce((a: number, b) => a + b, 0);
  const cover = visible / SWARM;

  // counter text
  let label = "Day 1";
  if (frame >= L(W.tomorrow) + 4) label = "Day 2";
  if (frame >= L(W.andAnother)) label = "Day 3";
  if (frame >= lapseFrom) {
    const p = interpolate(frame, [lapseFrom, lapseTo], [0, 1], clamp);
    const yr = Math.max(1, Math.round(Math.pow(10000, p)));
    label = `Year ${yr.toLocaleString("en-US")}`;
  }

  // sketch + pull-out
  const sketch = springAt(frame, fps, "TACTILE_WEIGHT", now);
  // one long pull-out on a log scale (no overshoot can flip the zoom), eased in and out
  const out1 = Easing.inOut(Easing.cubic)(interpolate(frame, [L(W.thatStory), P1.S03.duration - 4], [0, 1], clamp));
  const pushIn = springTrack(frame, fps, [
    { frame: 0, value: { v: 0 } },
    { frame: L(W.forThe), value: { v: 0.18 } },
  ]).v;
  const s = Math.exp(pushIn * 0.9) * Math.exp(Math.log(0.0135) * out1);
  const C = { x: lerp(760, 960, out1), y: 540 };
  const orbRim = interpolate(frame, [L(W.thatStory) + 10, L(W.thatStory) + 45], [0, 1], clamp);

  const starGlow = (1 - 0.5 * cover) * (1 - 0.3 * sketch);
  const haze = cover * (1 - sketch);
  const ringColor = mix("#34E8F5", SKETCH, sketch);
  const gold = mix("#FFE36A", SKETCH, sketch);

  const sys = (x: number, y: number) => ({ x: R + x, y: R + y });
  const planetAng = -0.6 + tau * 0.0035;
  const pl = sys(Math.cos(planetAng) * PLANET_ORBIT, Math.sin(planetAng) * PLANET_ORBIT);
  // the rest of the advanced system
  const ink = (c: string) => mix(c, SKETCH, sketch);
  const at = (r: number, a: number) => sys(Math.cos(a) * r, Math.sin(a) * r);
  const innerP = at(108, 1.1 + tau * 0.03);
  const giant = at(800, -0.34 + tau * 0.0006);
  const iceP = at(990, 0.3 + tau * 0.0004);
  const ringPt = at(RINGS[3], planetAng - 0.5);
  const C0 = { x: R, y: R };

  return (
    <TactileStage mode="voidNight" camera={{ x: 0, y: 0, push: 0, roll: 0 }} palette={{ accents: ["#34E8F5", "#FFE36A", "#FF5A1A"] }} vignette={0.4}>
      <DepthLayer depth="farSky">
        <div style={{ position: "absolute", inset: 0, background: "#05040F" }} />
        <Starfield count={260} seed="s03real" opacity={out1} colors={["#FFFDF6", "#E4DEFF", "#FFE9D6"]} />
      </DepthLayer>

      <DepthLayer depth="subject" parallax={0}>
        {/* the story orb: the whole map lives inside it */}
        <div
          style={{
            position: "absolute",
            left: C.x - R,
            top: C.y - R,
            width: R * 2,
            height: R * 2,
            borderRadius: R,
            overflow: "hidden",
            transform: `scale(${s})`,
            transformOrigin: "50% 50%",
            background: mix("#0C0A2A", "#151040", sketch),
          }}
        >
          <svg width={R * 2} height={R * 2} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            {/* plan grid */}
            {Array.from({ length: 27 }, (_, i) => (
              <React.Fragment key={i}>
                <line x1={i * 100} y1={0} x2={i * 100} y2={R * 2} stroke={rgba("#6E5BD0", 0.12)} strokeWidth={2} />
                <line x1={0} y1={i * 100} x2={R * 2} y2={i * 100} stroke={rgba("#6E5BD0", 0.12)} strokeWidth={2} />
              </React.Fragment>
            ))}
            {/* orbits */}
            {RINGS.map((r, i) => (
              <circle key={r} cx={R} cy={R} r={r} fill="none" stroke={ringColor} strokeWidth={3} strokeDasharray="2 16" strokeLinecap="round" opacity={0.25 + 0.04 * i} />
            ))}
            <circle cx={R} cy={R} r={PLANET_ORBIT} fill="none" stroke={ringColor} strokeWidth={4} strokeDasharray="3 22" strokeLinecap="round" opacity={0.5} />
          </svg>

          {/* outer system: belt, giant, ice world, inner rock, traffic */}
          <AsteroidBelt c={C0} rx={650} flatten={1} frame={tau} ink={ink} count={260} width={30} scale={1.4} />
          {[650, 800, 990].map((r) => (
            <svg key={r} width={1} height={1} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              <circle cx={R} cy={R} r={r} fill="none" stroke={ink("#C9A8FF")} strokeWidth={3} strokeDasharray="2 20" strokeLinecap="round" opacity={0.35} />
            </svg>
          ))}
          <Rocky x={innerP.x} y={innerP.y} r={16} base="#A0563E" lightFrom={C0} ink={ink} craters={3} id="s03inner" />
          <GasGiant x={giant.x} y={giant.y} r={58} frame={tau} lightFrom={C0} ink={ink} id="s03gg" ringTilt={0.8} />
          <Rocky x={iceP.x} y={iceP.y} r={24} base="#7FA8E8" lightFrom={C0} ink={ink} craters={2} cap id="s03ice" />
          <TrafficLane a={pl} b={ringPt} bend={0.18} frame={tau} ink={ink} color="#FFE36A" seed="s3a" ships={4} speed={0.01} width={4} />
          <TrafficLane a={pl} b={giant} bend={-0.22} frame={tau} ink={ink} seed="s3b" width={4} />
          <TrafficLane a={pl} b={iceP} bend={0.2} frame={tau} ink={ink} color="#C9A8FF" seed="s3c" ships={2} width={4} />
          <Beacon x={at(650, 2.2).x} y={at(650, 2.2).y} s={14} frame={frame} ink={ink} seed="s3b1" />
          <Beacon x={at(650, 4.4).x} y={at(650, 4.4).y} s={14} frame={frame} ink={ink} seed="s3b2" />
          {/* the star (dims and warms as the swarm grows) */}
          <Glow x={R} y={R} radius={110 + 60 * haze} color="#FF8A1A" core="#FFB27A" intensity={0.5 * haze} halo={2.8} />
          {sketch < 0.98 ? (
            <div style={{ position: "absolute", inset: 0, opacity: 1 - sketch }}>
              <RedDwarf x={R} y={R} r={78} glow={starGlow} heat={0.4 + 0.4 * cover} id="s03star" />
            </div>
          ) : null}

          <svg width={R * 2} height={R * 2} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            {sketch > 0.02 ? <circle cx={R} cy={R} r={78} fill="none" stroke={SKETCH} strokeWidth={6} strokeDasharray="10 12" strokeLinecap="round" opacity={sketch} /> : null}
            {/* home world */}
            <circle cx={pl.x} cy={pl.y} r={26} fill={mix("#2A8A9A", "#151040", sketch)} stroke={sketch > 0.02 ? SKETCH : "none"} strokeWidth={5} strokeDasharray="8 8" />
            <circle cx={pl.x - 8} cy={pl.y - 8} r={8} fill="#A8FFE0" opacity={0.6 * (1 - sketch)} />
            <circle cx={pl.x} cy={pl.y} r={42} fill="none" stroke={ink("#C9A8FF")} strokeWidth={4} opacity={0.8} />
            {[0, 1, 2, 3].map((i) => {
              const a = i * 1.57 + tau * 0.01;
              return <rect key={i} x={pl.x + Math.cos(a) * 42 - 5} y={pl.y + Math.sin(a) * 42 - 5} width={10} height={10} rx={3} fill={ink("#F2EAD3")} />;
            })}
            {Array.from({ length: 7 }, (_, i) => {
              const a = i * 0.9;
              return <circle key={`c${i}`} cx={pl.x + Math.cos(a) * 14} cy={pl.y + Math.sin(a) * 14} r={2.5} fill={ink("#FFE36A")} opacity={1 - sketch} />;
            })}
            {/* the swarm */}
            {Array.from({ length: SWARM }, (_, k) => {
              const at = appearAt(k);
              if (frame < at - 10) return null;
              const ri = k < 3 ? 0 : k % RINGS.length;
              const r = RINGS[ri] + (k < 3 ? 0 : rand(`sw-r${k}`, -14, 14));
              const w0 = 0.022 * Math.pow(150 / r, 1.5);
              const a = (k < 3 ? k * 2.1 : rand(`sw-a${k}`, 0, Math.PI * 2)) + tau * w0;
              const mx = R + Math.cos(a) * r;
              const my = R + Math.sin(a) * r;
              // launch streak for the first few, from the home world
              if (k > 0 && k < 3 && frame < at) {
                const t = (frame - (at - 10)) / 10;
                return <line key={k} x1={pl.x} y1={pl.y} x2={lerp(pl.x, mx, t)} y2={lerp(pl.y, my, t)} stroke={gold} strokeWidth={6} strokeLinecap="round" opacity={0.9} />;
              }
              const pop = springAt(frame, fps, "SNAPPY_POP", at);
              const big = k < 3 ? 1.7 : 1;
              const deg = (a * 180) / Math.PI + 90;
              const glint = 0.5 + 0.5 * breathe(frame, fps, 1.6, `g${k}`);
              return (
                <g key={k} transform={`translate(${mx} ${my}) rotate(${deg}) scale(${pop * big})`}>
                  <rect x={-11} y={-4} width={22} height={8} rx={4} fill={sketch > 0.5 ? "none" : gold} stroke={sketch > 0.02 ? SKETCH : "none"} strokeWidth={2.5} opacity={1} />
                  {sketch < 0.5 ? <rect x={-7} y={-3} width={7} height={3} rx={1.5} fill="#FFFDF6" opacity={0.4 + 0.5 * glint} /> : null}
                </g>
              );
            })}
          </svg>
        </div>

        {/* the orb rim, visible once we pull back */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: orbRim }}>
          <circle cx={C.x} cy={C.y} r={R * s + 10} fill="none" stroke={rgba(SKETCH, 0.35)} strokeWidth={22} />
          <circle cx={C.x} cy={C.y} r={R * s} fill="none" stroke="#E4DEFF" strokeWidth={5} />
        </svg>
        {orbRim > 0 ? <Glow x={C.x} y={C.y} radius={Math.max(12, R * s * 0.9)} color={SKETCH} core="#FFFDF6" intensity={0.28 * orbRim} halo={2.4} /> : null}
      </DepthLayer>

      <DepthLayer depth="overlayFx" parallax={0}>
        <KineticWrapper delay={L(W.tomorrow)} exitAt={L(W.now) + 6} preset="SNAPPY_POP" emphasizeAt={[L(W.andAnother), lapseTo]} style={{ left: 1460, top: 96 }} origin="50% 50%">
          <Chip text={label} color="#FFE36A" size={42} />
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
