/**
 * S65 · Seventy-Two Seconds (global 41411–41971, offset 41411)
 * magentaPlasma (re-hued to a cold 1977 Ohio night) · a flat-field radio telescope over flat farmland: a tilting flat
 * reflector, a huge metal ground plane, a curved paraboloid wall, feed horns on a cart, a little observatory hut.
 * Opens out of S64's dish (zDive) tight on the feed horns → "1977" slams → pull back wide → "Ohio" →
 * "picked up a signal from space": the signal draws its path sky → flat → paraboloid → horns → hut →
 * "It lasted seventy-two seconds": tilt up to the beam; the sky drifts (Earth turns) and one point crosses the beam
 * while a strip-chart readout draws the rise and fall and its clock runs 0 → 72 s.
 * Exit: matchMorph(readout panel → the printout paper) → S66.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, Glow, springTrack, springAt, breathe, rand } from "../../../components/hybrid-kit";
import { FONT } from "../props/space";
import { FlatFieldScope, BEAM, HORNS, GY, bumpAt, rectPath } from "../props/wow";
import { P17, W17 } from "../cues";

const o = P17.S65.offset;
const L = (g: number) => g - o;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const C = (p: number, wx: number, wy: number) => {
  const s = Math.exp(0.9 * p);
  return { x: s * (wx - 960), y: s * (wy - 540), push: p };
};
const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

/** the readout panel (screen coords, overlay) — the match-morph to S66 starts from it */
export const S65_PANEL = { x0: 1150, y0: 130, x1: 1810, y1: 520 };
export const S65_PANEL_PATH = rectPath(S65_PANEL.x0, S65_PANEL.y0, S65_PANEL.x1, S65_PANEL.y1, 22);

const SKY_Y = -60; // height (world) the source drifts across

export const S65SeventyTwoSeconds: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = (a: number, b: number, ease = Easing.inOut(Easing.quad)) => interpolate(frame, [a, b], [0, 1], { ...clamp, easing: ease });

  const cam = springTrack(frame, fps, [
    { frame: 0, value: C(1.15, HORNS.x + 30, HORNS.y - 10) },
    { frame: L(W17.radio) - 30, value: C(-0.08, 880, 520), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W17.it) - 18, value: C(0.08, 700, 300), preset: "TACTILE_WEIGHT" as const },
  ]);

  const sig = prog(L(W17.picked) - 4, L(W17.spaceEnd) + 20, Easing.inOut(Easing.cubic));
  const glow = prog(L(W17.space) - 10, L(W17.space) + 10) * (1 - 0.6 * prog(L(W17.secondsEnd), L(W17.secondsEnd) + 20));
  // the crossing: 0..1 of the 72 s, compressed into "It lasted seventy-two seconds"
  const cross = prog(L(W17.it) - 2, L(W17.secondsEnd) - 6, Easing.linear);
  const panel = Math.min(1.04, springAt(frame, fps, "SNAPPY_POP", L(W17.it) - 16));
  const beam = prog(L(W17.it) - 24, L(W17.it) + 4);
  // the sky turns: stars and the source drift left → right through the beam
  const skyShift = interpolate(frame, [0, 560], [-120, 120], clamp) + 520 * cross;
  const srcX = BEAM.x - 60 - 520 + 520 * 2 * cross; // crosses the beam centre at cross = 0.5
  const hit = bumpAt(cross);
  const secs = Math.round(72 * cross);
  const big72 = Math.min(1.06, springAt(frame, fps, "HEAVY_SLAM", L(W17.seconds) - 6)) * (1 - prog(522, 534));

  // trace polyline in the panel
  const TW = 560, TH = 190;
  const n = Math.max(2, Math.round(80 * cross));
  const trace = Array.from({ length: n }, (_, i) => {
    const t = (i / 79);
    const noise = rand(`s65n${i}`, -0.05, 0.05);
    return `${(t * TW).toFixed(1)},${(TH - (0.06 + 0.86 * bumpAt(t) + noise) * TH).toFixed(1)}`;
  }).join(" ");

  return (
    <TactileStage mode="magentaPlasma" camera={{ ...cam, roll: 0.25 * breathe(frame, fps, 9, "s65roll") }} baseColor="#050A18" palette={{ shadow: "#02050E", accents: ["#7FF5EA", "#FFC56A", "#B3A4F5"] }} vignette={0.55}>
      <DepthLayer depth="background" parallax={0.35}>
        <svg width={1920} height={1080} style={SVG}>
          <defs>
            <linearGradient id="s65-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#040814" />
              <stop offset="0.7" stopColor="#0C1A34" />
              <stop offset="1" stopColor="#1A2A4A" />
            </linearGradient>
          </defs>
          <rect x={-1200} y={-1200} width={4320} height={3000} fill="url(#s65-sky)" />
          {/* the Milky Way band, drifting with the sky */}
          <g transform={`translate(${skyShift * 0.35} 0)`}>
            <ellipse cx={900} cy={200} rx={1700} ry={170} fill="#22305A" opacity={0.22} transform="rotate(-24 900 200)" />
            {Array.from({ length: 260 }, (_, i) => (
              <circle key={i} cx={rand(`s65x${i}`, -1200, 3000)} cy={rand(`s65y${i}`, -700, 900)} r={rand(`s65r${i}`, 0.8, 2.4)} fill={i % 7 ? "#DCE8FF" : "#FFE9C8"} opacity={0.25 + 0.4 * Math.abs(Math.sin(frame / 50 + i))} />
            ))}
          </g>
        </svg>
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <svg width={1920} height={1080} style={SVG}>
          {/* the beam: the narrow strip of sky the telescope hears */}
          {beam > 0.01 ? (
            <g opacity={beam}>
              <path d={`M ${BEAM.x - 30} ${BEAM.y} L ${BEAM.x - 160} ${-900} L ${BEAM.x + 80} ${-900} L ${BEAM.x + 10} ${BEAM.y} Z`} fill="#7FF5EA" opacity={0.1 + 0.12 * hit} />
              <path d={`M ${BEAM.x - 30} ${BEAM.y} L ${BEAM.x - 160} ${-900}`} stroke="#7FF5EA" strokeWidth={2} strokeDasharray="8 10" opacity={0.45} />
              <path d={`M ${BEAM.x + 10} ${BEAM.y} L ${BEAM.x + 80} ${-900}`} stroke="#7FF5EA" strokeWidth={2} strokeDasharray="8 10" opacity={0.45} />
            </g>
          ) : null}
          {/* the source: one faint point crossing the beam as the Earth turns */}
          {beam > 0.01 ? (
            <g>
              <circle cx={srcX} cy={SKY_Y} r={10 + 30 * hit} fill="#7FF5EA" opacity={0.15 * beam + 0.25 * hit} />
              <circle cx={srcX} cy={SKY_Y} r={6} fill="#E8FFFC" opacity={beam} />
              <path d={`M ${srcX - 60} ${SKY_Y + 34} L ${srcX + 40} ${SKY_Y + 34}`} stroke="#B8FFF8" strokeWidth={3} strokeLinecap="round" opacity={0.5 * beam * (cross > 0 && cross < 1 ? 1 : 0)} markerEnd="" />
              <path d={`M ${srcX + 26} ${SKY_Y + 26} L ${srcX + 40} ${SKY_Y + 34} L ${srcX + 26} ${SKY_Y + 42}`} stroke="#B8FFF8" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.5 * beam * (cross > 0 && cross < 1 ? 1 : 0)} />
            </g>
          ) : null}
          <FlatFieldScope frame={frame} u={sig} glow={Math.max(glow, hit * (cross > 0 ? 1 : 0))} />
        </svg>
        <Glow x={HORNS.x + 48} y={HORNS.y - 12} radius={60} color="#7FF5EA" core="#E8FFFC" intensity={0.5 * glow} halo={2} />
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        {/* 1977 · OHIO */}
        <KineticWrapper delay={L(W17.y1977) - 6} exitAt={L(W17.it) - 20} preset="HEAVY_SLAM" style={{ left: 150, top: 120 }} origin="0% 50%" from={{ x: 0, y: -30 }}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 120, color: "#F2EEFF", letterSpacing: "0.04em", textShadow: "0 6px 0 rgba(0,0,0,0.35)" }}>1977</div>
        </KineticWrapper>
        <KineticWrapper delay={L(W17.ohio) - 6} exitAt={L(W17.it) - 20} preset="SNAPPY_POP" style={{ left: 158, top: 258 }} origin="0% 50%" from={{ x: -20, y: 0 }}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 40, color: "#7FF5EA", letterSpacing: "0.18em", padding: "6px 18px", borderRadius: 14, background: "rgba(4,10,24,0.75)", border: "3px solid #7FF5EA" }}>OHIO · USA</div>
        </KineticWrapper>
        {/* the readout: the bump as the source crosses, and its clock */}
        {panel > 0.01 ? (
          <div style={{ position: "absolute", left: S65_PANEL.x0, top: S65_PANEL.y0, width: S65_PANEL.x1 - S65_PANEL.x0, height: S65_PANEL.y1 - S65_PANEL.y0, transform: `scale(${panel})`, transformOrigin: "50% 0%", opacity: Math.min(1, panel * 1.5), borderRadius: 22, background: "rgba(6,14,30,0.92)", border: "4px solid #7FF5EA", boxShadow: "0 18px 40px rgba(0,0,0,0.4)" }}>
            <div style={{ position: "absolute", left: 28, top: 18, fontFamily: FONT, fontWeight: 900, fontSize: 24, letterSpacing: "0.14em", color: "#7FF5EA" }}>SIGNAL STRENGTH</div>
            <div style={{ position: "absolute", right: 28, top: 12, fontFamily: FONT, fontWeight: 900, fontSize: 40, color: "#F2EEFF", fontVariantNumeric: "tabular-nums" }}>{secs} s</div>
            <svg width={TW} height={TH} style={{ position: "absolute", left: 50, top: 90, overflow: "visible" }}>
              <line x1={0} y1={TH} x2={TW} y2={TH} stroke="#3A5A7A" strokeWidth={3} />
              {[0, 0.25, 0.5, 0.75, 1].map((t) => (
                <line key={t} x1={t * TW} y1={TH} x2={t * TW} y2={TH + 10} stroke="#3A5A7A" strokeWidth={3} />
              ))}
              <polyline points={trace} fill="none" stroke="#B8FFF8" strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />
              {cross > 0 && cross < 1 ? <circle cx={(n - 1) / 79 * TW} cy={TH - (0.06 + 0.86 * bumpAt((n - 1) / 79)) * TH} r={9} fill="#E8FFFC" /> : null}
            </svg>
            <div style={{ position: "absolute", left: 50, top: 300, fontFamily: FONT, fontWeight: 800, fontSize: 22, color: "#8AA8C8" }}>0 s</div>
            <div style={{ position: "absolute", right: 46, top: 300, fontFamily: FONT, fontWeight: 800, fontSize: 22, color: "#8AA8C8" }}>72 s</div>
          </div>
        ) : null}
        {big72 > 0.01 ? (
          <div style={{ position: "absolute", left: S65_PANEL.x0 + 60, top: S65_PANEL.y1 + 26, transform: `scale(${big72})`, transformOrigin: "0% 0%", fontFamily: FONT, fontWeight: 900, fontSize: 64, color: "#F2EEFF", padding: "4px 26px", borderRadius: 18, background: "#0E7C86", boxShadow: "0 10px 0 rgba(0,0,0,0.3)" }}>
            72 seconds
          </div>
        ) : null}
      </DepthLayer>
    </TactileStage>
  );
};

/** S65's ground line, exported for the blueprint check */
export const S65_GY = GY;
