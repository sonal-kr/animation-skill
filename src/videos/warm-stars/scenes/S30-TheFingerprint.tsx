/**
 * S30 · The Fingerprint (global 21478–22176, offset 21478; Part 10 continues from the infrared sky map)
 * voidNight · morph-landing insert → card flies to the corner → search hops + decades rail → IRAS slams, the
 * all-sky map paints behind it.
 * The fever halo lands as a fingerprint: its heat bands draw on as ridges round the little star at its core, on an
 * evidence card. "That's the fingerprint": a label + "too dim · too warm". "And we've been hunting for it": the
 * card flies to the top-left corner (it stays there — what everyone is looking for) and a search reticle hops
 * from star to star; "for decades": a rail of decades cascades in. "In the nineteen eighties": 1980s lights.
 * "A space telescope called IRAS": IRAS slams in over Earth's limb, "IRAS · 1983". "Mapped the infrared sky": it
 * swings to the corner and its scan paints the whole sky as an oval map — the Milky Way blazing, hundreds of
 * sources. Hold for Part 10 ("Years later, one researcher went through about a quarter of a million of its sources").
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, springAt, breathe, rgba } from "../../../components/hybrid-kit";
import { Starfield, Chip } from "../props/space";
import { Fingerprint, PRINT, DecadeRail, Iras, irasAperture, SkyMap, scanX, MAP, EarthLimb } from "../props/iras";
import { P9, W9 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const o = P9.S30.offset;
const L = (g: number) => g - o;

/** the fingerprint's outer oval on screen at S30's first frame (the morph lands here) */
export const S30_PRINT_PATH = (() => {
  const { x, y, rx, ry } = PRINT;
  return `M ${x - rx} ${y} A ${rx} ${ry} 0 1 0 ${x + rx} ${y} A ${rx} ${ry} 0 1 0 ${x - rx} ${y} Z`;
})();

const HOPS = [
  { x: 1380, y: 300 },
  { x: 720, y: 640 },
  { x: 1560, y: 610 },
  { x: 1080, y: 250 },
  { x: 470, y: 470 },
];

export const S30TheFingerprint: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

  // the fingerprint card
  const draw = prog(6, 80);
  const card = prog(26, 56);
  const fly = springAt(frame, fps, "TACTILE_WEIGHT", L(W9.and3) - 4);
  const pc = { x: lerp(PRINT.x, 178, fly), y: lerp(PRINT.y, 214, fly) };
  const ps = lerp(1, 0.3, fly) * (1 + 0.012 * breathe(frame, fps, 3, "s30p"));

  // hunting: a reticle hopping across stars
  const hop0 = L(W9.hunting) - 4;
  const hopLen = 22;
  const hi = Math.floor((frame - hop0) / hopLen);
  const huntO = prog(hop0 - 6, hop0 + 4) * (1 - prog(L(W9.in) - 10, L(W9.in) + 6));

  // decades
  const ins = [0, 1, 2, 3, 4].map((i) => springAt(frame, fps, "SNAPPY_POP", L(W9.decades) - 12 + i * 4));
  const dimOthers = springAt(frame, fps, "TACTILE_WEIGHT", L(W9.eighties) - 12);
  const railO = 1 - prog(L(W9.mapped) - 20, L(W9.mapped) + 8);
  const runner = prog(L(W9.decades) - 4, L(W9.decadesEnd) + 10);

  // IRAS
  const slam = springAt(frame, fps, "HEAVY_SLAM", L(W9.space) - 12);
  const move = springAt(frame, fps, "TACTILE_WEIGHT", L(W9.mapped) - 14);
  const bob = 6 * Math.sin(frame / 40);
  const ir = { x: lerp(960, 1585, move), y: lerp(500, 800, move) + bob, s: lerp(0.95, 0.5, move) * Math.max(0, slam), rot: lerp(-8, -24, move) + 1.5 * Math.sin(frame / 55) };
  const impact = frame - (L(W9.space) - 2);
  const ringR = impact > 0 ? 120 + impact * 14 : 0;
  const ringO = impact > 0 ? Math.max(0, 1 - impact / 28) : 0;
  const earthO = prog(L(W9.space) - 14, L(W9.space) + 16);
  const chipK = Math.min(1.08, springAt(frame, fps, "SNAPPY_POP", L(W9.iras) - 6));

  // the map
  const mapO = prog(L(W9.mapped) - 20, L(W9.mapped) - 4);
  const paint = interpolate(frame, [L(W9.mapped) - 4, L(W9.skyEnd) - 6], [0, 1], { ...clamp, easing: (t) => t * t * (3 - 2 * t) });
  const ap = irasAperture(ir.x, ir.y, ir.s, ir.rot);
  const sx = scanX(paint);
  const beamO = paint > 0.001 && paint < 0.999 ? 0.22 : 0;

  return (
    <TactileStage mode="voidNight" camera={{ x: 0, y: 0, push: 0.06 * (1 - prog(0, 690)), roll: 0.2 * breathe(frame, fps, 9, "s30roll") }} baseColor="#0A0820" palette={{ shadow: "#05040F", accents: ["#FFC56A", "#D8CCFF", "#2FD5C8"] }} vignette={0.5}>
      <DepthLayer depth="farSky" parallax={0.5}>
        <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 50% 45%, ${rgba("#3A1680", 0.45)} 0%, transparent 65%)` }} />
        <Starfield count={190} seed="s30" opacity={0.85} colors={["#FFF3E6", "#D8CCFF", "#FFC9A0"]} />
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <EarthLimb o={earthO} />
        <SkyMap frame={frame} paint={paint} o={mapO} />
        {beamO > 0 ? (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <polygon points={`${ap.x},${ap.y} ${sx},${MAP.y - MAP.ry * 0.9} ${sx},${MAP.y + MAP.ry * 0.9}`} fill="#FFC96A" opacity={beamO} />
          </svg>
        ) : null}
        {/* the search hops */}
        {huntO > 0.01 ? (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: huntO }}>
            {HOPS.map((h, i) => {
              const t = frame - (hop0 + i * hopLen);
              if (t < 0) return null;
              const done = i < hi;
              const land = Math.min(1.08, springAt(frame, fps, "SNAPPY_POP", hop0 + i * hopLen));
              return (
                <g key={i}>
                  <circle cx={h.x} cy={h.y} r={6} fill="#FFF3E6" />
                  {!done ? (
                    <g transform={`translate(${h.x} ${h.y}) scale(${2 - land})`} opacity={land}>
                      <circle cx={0} cy={0} r={44} fill="none" stroke="#FFC56A" strokeWidth={6} />
                      {[0, 90, 180, 270].map((a) => (
                        <line key={a} x1={0} y1={-56} x2={0} y2={-34} stroke="#FFC56A" strokeWidth={6} strokeLinecap="round" transform={`rotate(${a})`} />
                      ))}
                    </g>
                  ) : (
                    <path d={`M ${h.x - 16} ${h.y - 16} L ${h.x + 16} ${h.y + 16} M ${h.x - 16} ${h.y + 16} L ${h.x + 16} ${h.y - 16}`} stroke="#FF5A7A" strokeWidth={6} strokeLinecap="round" opacity={0.75} />
                  )}
                </g>
              );
            })}
          </svg>
        ) : null}
        {ringO > 0 ? (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <circle cx={960} cy={500} r={ringR} fill="none" stroke="#D8CCFF" strokeWidth={8} opacity={ringO * 0.7} />
          </svg>
        ) : null}
        <Iras x={ir.x} y={ir.y} s={ir.s} rot={ir.rot} frame={frame} />
        <DecadeRail o={railO} ins={ins} hi={dimOthers > 0.01 ? 0 : -1} dimOthers={dimOthers} runner={runner} />
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <Fingerprint cx={pc.x} cy={pc.y} s={ps} draw={draw} frame={frame} card={card} />
        <KineticWrapper delay={L(W9.fingerprint) - 10} exitAt={L(W9.and3) - 8} preset="HEAVY_SLAM" style={{ left: 960, top: 940 }} origin="50% 50%" from={{ x: 0, y: 30 }}>
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="the fingerprint" size={50} color="#2A0E44" bg="#FFC56A" />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W9.fingerprint) + 6} exitAt={L(W9.and3) - 8} preset="SNAPPY_POP" style={{ left: 960, top: 846 }} origin="50% 50%" from={{ x: 0, y: 16 }}>
          <div style={{ transform: "translate(-50%, -50%)", display: "flex", gap: 18 }}>
            <Chip text="▼ too dim" size={32} color="#1E0C66" bg="#D8CCFF" style={{ textTransform: "none" }} />
            <Chip text="▲ too warm" size={32} color="#2A0E44" bg="#FF9A3A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        {chipK > 0.01 ? (
          <div style={{ position: "absolute", left: ir.x, top: ir.y + 250 * (ir.s / 0.95) + 26, transform: `translate(-50%, 0) scale(${chipK * lerp(1, 0.78, move)})`, transformOrigin: "50% 0%" }}>
            <Chip text="IRAS · 1983" size={44} color="#F2EEFF" bg="rgba(12,10,42,0.88)" />
          </div>
        ) : null}
      </DepthLayer>
    </TactileStage>
  );
};
