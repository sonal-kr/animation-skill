/**
 * S47 · A Single Dot (global 32331–32937, offset 32331; Part 13 ends here)
 * magentaPlasma · locked-off square telescope-sensor HUD with a slow push-in; the image itself changes resolution.
 * The zDive out of S46's lined-up pair lands in the telescope's infrared camera: the red dwarf in front, the galaxy
 * peeking out behind it ("the star and the galaxy" — a tag each). "Blur into a single dot": the picture softens, then
 * snaps into coarser and coarser pixels in the heat colour code until star and galaxy are ONE glowing blob — a ring
 * and "1 dot". "And suddenly, a perfectly ordinary red dwarf": the HUD flips to the catalogue card for candidate G — a
 * crisp, ordinary red dwarf ("✓ ordinary red dwarf") inside the dashed "expected" ring from S40. "Has a mysterious
 * warm glow": a warm halo swells past the dashed ring and pulses — and only we can make out the faint ghost of the
 * galaxy inside it. Part 14 continues from here ("Imagine you could fly out there and check").
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, Glow, springAt, springTrack, breathe, mix } from "../../../components/hybrid-kit";
import { Chip, RedDwarf, FONT } from "../props/space";
import { HEAT_STOPS } from "../props/thermal";
import { HotDogGalaxy, HotDogTag, LetterTag } from "../props/hotdogs";
import { P13, W13 } from "../cues";

const o = P13.S47.offset;
const L = (g: number) => g - o;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const SENSOR = { x: 960, y: 520, h: 380 }; // centre + half-size
const STAR_R = 100;
const GAL_R = 330;

const heatColor = (v: number) => {
  const t = Math.max(0, Math.min(1, v)) * (HEAT_STOPS.length - 1);
  const i = Math.min(HEAT_STOPS.length - 2, Math.floor(t));
  return mix(HEAT_STOPS[i], HEAT_STOPS[i + 1], t - i);
};

/** pixel mosaic of the merged star + galaxy (analytic, in the heat colour code) */
const Mosaic: React.FC<{ cell: number; merge: number; o: number }> = ({ cell, merge, o: op }) => {
  if (op <= 0.01) return null;
  const n = Math.round((2 * SENSOR.h) / cell);
  const sS = 70 + 70 * merge, gX = 230 - 60 * merge, gY = 70 + 70 * merge;
  const cells: React.ReactNode[] = [];
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      const x = -SENSOR.h + (i + 0.5) * cell, y = -SENSOR.h + (j + 0.5) * cell;
      const v = 0.95 * Math.exp(-(x * x + y * y) / (2 * sS * sS)) + 0.7 * Math.exp(-((x * x) / (2 * gX * gX) + (y * y) / (2 * gY * gY)));
      if (v < 0.04) continue;
      cells.push(<rect key={`${i}-${j}`} x={SENSOR.x + x - cell / 2} y={SENSOR.y + y - cell / 2} width={cell + 0.5} height={cell + 0.5} fill={heatColor(Math.min(1, v * 0.95 + 0.05))} />);
    }
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: Math.min(1, op) }}>
      <rect x={SENSOR.x - SENSOR.h} y={SENSOR.y - SENSOR.h} width={2 * SENSOR.h} height={2 * SENSOR.h} fill={HEAT_STOPS[0]} />
      {cells}
      {/* pixel grid */}
      {Array.from({ length: n + 1 }, (_, k) => (
        <React.Fragment key={k}>
          <line x1={SENSOR.x - SENSOR.h + k * cell} y1={SENSOR.y - SENSOR.h} x2={SENSOR.x - SENSOR.h + k * cell} y2={SENSOR.y + SENSOR.h} stroke="#05040F" strokeWidth={1.5} opacity={0.35} />
          <line x1={SENSOR.x - SENSOR.h} y1={SENSOR.y - SENSOR.h + k * cell} x2={SENSOR.x + SENSOR.h} y2={SENSOR.y - SENSOR.h + k * cell} stroke="#05040F" strokeWidth={1.5} opacity={0.35} />
        </React.Fragment>
      ))}
    </svg>
  );
};

/** the sensor frame: corner brackets + labels */
const SensorHud: React.FC<{ frame: number; label: string; flip: number }> = ({ frame, label, flip }) => {
  const { x, y, h } = SENSOR;
  const c = 70;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {[
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ].map(([sx, sy], k) => (
        <path key={k} d={`M ${x + sx * (h + 18)} ${y + sy * (h + 18 - c)} L ${x + sx * (h + 18)} ${y + sy * (h + 18)} L ${x + sx * (h + 18 - c)} ${y + sy * (h + 18)}`} stroke="#F2EEFF" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
      ))}
      <g transform={`translate(${x - h} ${y - h - 46}) scale(1 ${Math.abs(1 - 2 * flip)})`}>
        <circle cx={10} cy={-8} r={9} fill="#E0183C" opacity={frame % 40 < 22 ? 1 : 0.3} />
        <text x={30} y={2} fontFamily={FONT} fontWeight={900} fontSize={28} fill="#F2EEFF" letterSpacing="0.1em">
          {label}
        </text>
      </g>
    </svg>
  );
};

export const S47ASingleDot: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sp = (at: number, preset: "SNAPPY_POP" | "HEAVY_SLAM" | "TACTILE_WEIGHT" | "ELASTIC_SQUASH" = "TACTILE_WEIGHT") => springAt(frame, fps, preset, at);

  // resolution: sharp → blurred → coarse pixels → one dot
  const blur = interpolate(frame, [L(W13.blur) - 8, L(W13.blur) + 34], [0, 30], clamp);
  const mosaicO = interpolate(frame, [L(W13.blur) + 18, L(W13.blur) + 34], [0, 1], clamp);
  const cell = frame < L(W13.single) - 6 ? 19 : frame < L(W13.dot) - 4 ? 38 : 76;
  const merge = interpolate(frame, [L(W13.blur), L(W13.dot)], [0, 1], clamp);
  // the catalogue card
  const cat = sp(L(W13.suddenly) - 6, "HEAVY_SLAM");
  const flip = interpolate(frame, [L(W13.suddenly) - 6, L(W13.suddenly) + 6], [0, 1], clamp);
  const ring = Math.min(1.06, sp(L(W13.ordinary) - 4, "HEAVY_SLAM"));
  const halo = interpolate(frame, [L(W13.mysterious) - 6, L(W13.warm) + 16], [0, 1], clamp);
  const pulse = 1 + 0.06 * Math.sin(frame / 7) * halo;
  const ghost = interpolate(frame, [L(W13.warm), L(W13.glow) + 20], [0, 1], clamp);
  const dotRing = Math.min(1.08, sp(L(W13.dot) - 4, "HEAVY_SLAM")) * (1 - Math.min(1, cat * 1.5));

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { x: 0, y: 0, push: 0.05 } },
    { frame: L(W13.suddenly), value: { x: 0, y: -10, push: 0.12 }, preset: "TACTILE_WEIGHT" as const },
    { frame: L(W13.mysterious) - 10, value: { x: 0, y: -10, push: 0.26 }, preset: "TACTILE_WEIGHT" as const },
  ]);
  const sharpO = 1 - Math.min(1, cat * 1.2);
  const { x: cx, y: cy, h } = SENSOR;
  const haloR = 120 + 190 * halo;

  return (
    <TactileStage mode="magentaPlasma" camera={{ ...cam, roll: 0.2 * breathe(frame, fps, 8, "s47roll") }} baseColor="#12062A" palette={{ shadow: "#12062A", accents: ["#FF9A3A", "#E2368F", "#A8FFF8"] }} vignette={0.5}>
      <DepthLayer depth="subject" parallax={1}>
        {/* the sensor window */}
        <div style={{ position: "absolute", left: cx - h, top: cy - h, width: 2 * h, height: 2 * h, overflow: "hidden", background: "#0A0420", borderRadius: 6 }}>
          {/* sharp view: the star in front of the galaxy, then softening */}
          <div style={{ position: "absolute", left: h - 960, top: h - 540, width: 1920, height: 1080, filter: `blur(${blur}px)`, opacity: sharpO }}>
            <Glow x={960} y={540} radius={GAL_R * 0.7} color="#FF6A3A" core="#FFE9A6" intensity={0.45} halo={1.8} />
            <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              <HotDogGalaxy id="s47gal" x={960} y={540} r={GAL_R} heat={0.65} frame={frame} />
            </svg>
            <RedDwarf x={960} y={540} r={STAR_R} glow={0.9} id="s47star" />
          </div>
          {/* the catalogue card: an ordinary red dwarf, expected ring, the warm halo */}
          {cat > 0.01 ? (
            <div style={{ position: "absolute", left: h - 960, top: h - 540, width: 1920, height: 1080, opacity: Math.min(1, cat) }}>
              <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
                <defs>
                  <radialGradient id="s47-halo">
                    <stop offset="0" stopColor="#FFC56A" stopOpacity={0.85} />
                    <stop offset="0.45" stopColor="#FF6A3A" stopOpacity={0.5} />
                    <stop offset="1" stopColor="#E2368F" stopOpacity={0} />
                  </radialGradient>
                </defs>
                {halo > 0.01 ? <circle cx={960} cy={540} r={haloR * pulse} fill="url(#s47-halo)" opacity={Math.min(1, halo * 1.4)} /> : null}
                {ghost > 0.01 ? <HotDogGalaxy id="s47ghost" x={968} y={534} r={250} rot={-6} heat={0.3} o={0.16 * ghost} frame={frame} /> : null}
              </svg>
              <RedDwarf x={960} y={540} r={70} glow={0.7} id="s47cat" />
              {ring > 0.01 ? (
                <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
                  <circle cx={960} cy={540} r={150 * ring} fill="none" stroke="#F2EEFF" strokeWidth={5} strokeDasharray="12 12" opacity={0.9} transform={`rotate(${frame * 0.6} 960 540)`} />
                  <text x={960} y={540 - 150 * ring - 18} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={26} fill="#F2EEFF" opacity={0.85 * Math.min(1, ring)}>
                    expected
                  </text>
                </svg>
              ) : null}
            </div>
          ) : null}
        </div>
        {/* the pixel mosaic (on top of the sharp view, under the card) */}
        <div style={{ position: "absolute", inset: 0, opacity: 1 - Math.min(1, cat * 1.4) }}>
          <Mosaic cell={cell} merge={merge} o={mosaicO} />
          {dotRing > 0.01 ? (
            <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              <circle cx={cx} cy={cy} r={230 * Math.min(1.08, dotRing)} fill="none" stroke="#A8FFF8" strokeWidth={8} opacity={Math.min(1, dotRing)} />
            </svg>
          ) : null}
        </div>
        <SensorHud frame={frame} label={flip < 0.5 ? "INFRARED · FROM EARTH" : "CATALOGUE · CANDIDATE G"} flip={flip} />
        {flip > 0.5 ? (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <LetterTag x={cx + h - 40} y={cy - h + 40} s={Math.min(1.1, cat)} text="G" />
          </svg>
        ) : null}
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <KineticWrapper delay={L(W13.star) - 6} exitAt={L(W13.blur) + 10} preset="HEAVY_SLAM" style={{ left: 640, top: 380 }} origin="100% 50%">
          <div style={{ transform: "translate(-100%, -50%)" }}>
            <Chip text="star · ≤ 1,000 ly" size={36} color="#1E0C66" bg="#FFC56A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W13.galaxy) - 6} exitAt={L(W13.blur) + 14} preset="HEAVY_SLAM" style={{ left: 1300, top: 720 }} origin="0% 50%">
          <div style={{ transform: "translate(0, -50%)", display: "flex", alignItems: "center", gap: 12 }}>
            <HotDogTag size={30} />
            <Chip text="billions of ly" size={32} color="#FFE9A6" bg="rgba(30,12,102,0.9)" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W13.dot) - 2} exitAt={L(W13.suddenly) - 8} preset="HEAVY_SLAM" style={{ left: 960, top: 975 }} origin="50% 50%">
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="1 dot" size={50} color="#05040F" bg="#A8FFF8" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W13.ordinary) - 6} exitAt={L(W13.mysterious) - 8} preset="HEAVY_SLAM" style={{ left: 960, top: 975 }} origin="50% 50%">
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="✓ ordinary red dwarf" size={46} color="#1E0C66" bg="#F2EEFF" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W13.warm) - 6} preset="HEAVY_SLAM" style={{ left: 960, top: 975 }} origin="50% 50%" impacts={[L(W13.glow) + 2]}>
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="? mysterious warm glow" size={46} color="#1E0A0E" bg="#FFC56A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
