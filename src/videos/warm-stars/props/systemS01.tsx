/**
 * S01: the advanced alien star system around the red dwarf, in perspective (flatten 0.28).
 * Orbits, a rocky inner planet, an asteroid belt with relay beacons, a ringed gas giant with a
 * refinery, an ice world, and glowing ship traffic lanes out of the home world.
 * Elements cascade in after the star lands; the camera push into the home world blows them past the lens.
 */
import React from "react";
import { useVideoConfig } from "remotion";
import { springAt } from "../../../components/hybrid-kit";
import { GasGiant, Rocky, AsteroidBelt, TrafficLane, Beacon, orbitPos } from "./system";

type P = { x: number; y: number };
const F = 0.28;

export const SystemExtras: React.FC<{ frame: number; star: P; home: P; homeAng: number; push: number; appear: number }> = ({ frame, star, home, push, appear }) => {
  const { fps } = useVideoConfig();
  const pop = (i: number) => springAt(frame, fps, "SNAPPY_POP", appear + i * 4);
  const inner = orbitPos(star, 250, F, 0.6 + frame * 0.012);
  const giant = orbitPos(star, 820, F, 3.62 + frame * 0.0008);
  const ice = orbitPos(star, 1050, F, 4.15 + frame * 0.0005);
  const moon = { x: giant.x + 150, y: giant.y + 10 };
  const scaled = (p: P, s: number, children: React.ReactNode, key: string) => (
    <div key={key} style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: `${p.x}px ${p.y}px`, transform: `scale(${Math.max(0.001, s)})`, opacity: Math.min(1, Math.max(0, s)) }}>
      {children}
    </div>
  );
  if (frame < appear - 2) return null;
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        transformOrigin: `${home.x}px ${home.y}px`,
        transform: `scale(${1 + push * 1.8})`,
        opacity: Math.max(0, 1 - push * 1.5),
      }}
    >
      {/* orbits */}
      <svg width={1920} height={1080} style={{ position: "absolute", opacity: pop(0) }}>
        {[
          [250, "#C9A8FF"],
          [440, "#34E8F5"],
          [820, "#FFB27A"],
          [1050, "#A8CCFF"],
        ].map(([rx, c]) => (
          <ellipse key={rx} cx={star.x} cy={star.y} rx={rx as number} ry={(rx as number) * F} fill="none" stroke={c as string} strokeWidth={3} strokeDasharray="3 18" strokeLinecap="round" opacity={rx === 440 ? 0.6 : 0.3} />
        ))}
      </svg>
      {scaled(star, pop(1), <AsteroidBelt c={star} rx={600} flatten={F} frame={frame} count={170} width={24} />, "belt")}
      {scaled(inner, pop(2), <Rocky x={inner.x} y={inner.y} r={18} base="#A0563E" lightFrom={star} craters={3} id="inner" />, "inner")}
      {scaled(giant, pop(3), <GasGiant x={giant.x} y={giant.y} r={64} frame={frame} lightFrom={star} id="s01gg" />, "giant")}
      {scaled(ice, pop(4), <Rocky x={ice.x} y={ice.y} r={24} base="#7FA8E8" lightFrom={star} craters={2} cap id="ice" />, "ice")}
      {scaled(home, pop(6), (
        <>
          <TrafficLane a={home} b={giant} bend={-0.2} frame={frame} seed="l1" />
          <TrafficLane a={home} b={inner} bend={0.3} frame={frame} color="#FFC72C" seed="l2" speed={0.009} />
          <TrafficLane a={home} b={ice} bend={0.25} frame={frame} color="#C9A8FF" seed="l3" ships={2} />
          <TrafficLane a={moon} b={orbitPos(star, 600, F, 2.9)} bend={0.2} frame={frame} color="#FFC72C" seed="l4" ships={2} speed={0.007} />
        </>
      ), "lanes")}
      {scaled(star, pop(8), (
        <>
          <Beacon x={orbitPos(star, 600, F, 1.2).x} y={orbitPos(star, 600, F, 1.2).y} frame={frame} seed="b1" />
          <Beacon x={orbitPos(star, 600, F, 5.3).x} y={orbitPos(star, 600, F, 5.3).y} frame={frame} seed="b2" />
          <Beacon x={orbitPos(star, 1050, F, 2.2).x} y={orbitPos(star, 1050, F, 2.2).y} s={12} frame={frame} seed="b3" />
        </>
      ), "beacons")}
    </div>
  );
};
