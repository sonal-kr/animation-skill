/**
 * S53 · Several More (global 34806–35694, offset 34806; Part 14 ends here)
 * voidNight · one continuous zoom: locked close on candidate G (×8) with a small parallax truck → a long pull back to
 * the whole neighbourhood map of the seven (S40's map, same pattern as her whiteboard).
 * "Candidate G had a radio source": radio contours bloom round the star in false colour. "Right behind it": a short
 * truck — the star slides against the contours (it is near, they are far). "A distant galaxy with an active black
 * hole": the contours dim and resolve into an edge-on galaxy whose core fires two jets out to glowing lobes. "And papers
 * in 2025 and 2026": the camera pulls all the way back to the map (G's galaxy shrinks into a little marker behind it)
 * while two paper cards slap down on the right. "Found likely background galaxies behind several more": red marker
 * arrows from the papers to three more stars, each gets a galaxy popping in behind it and its warm halo cools.
 * Three stars keep their warm glow, unexplained — Part 15 opens on "But not all of them."
 */
import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, springAt } from "../../../components/hybrid-kit";
import { Chip, RedDwarf } from "../props/space";
import { DWARFS, HERO, SUN_AT, MapBackdrop, RangeRing, SunMark, IrHalo } from "../props/dwarfs";
import { LetterTag, MarkerArrow, HotDogGalaxy } from "../props/hotdogs";
import { RadioContours, RadioGalaxy, PaperCard } from "../props/probe";
import { P14, W14 } from "../cues";

const o = P14.S53.offset;
const L = (g: number) => g - o;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const G = (HERO + 3) % DWARFS.length;
/** the three more stars the 2025 / 2026 papers explain (right-hand side, near the papers) */
const MORE = [1, 6, 0];
const ZMAX = 8;
const SRC = { dx: 5, dy: -3 }; // radio source centre, map units from G

export const S53SeveralMore: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sp = (at: number, preset: "SNAPPY_POP" | "HEAVY_SLAM" | "TACTILE_WEIGHT" | "ELASTIC_SQUASH" = "TACTILE_WEIGHT") => springAt(frame, fps, preset, at);

  // the zoom: ×8 on G → ×1 on the whole map
  const zo = interpolate(frame, [L(W14.papers) - 14, L(W14.y2025) + 50], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const Z = Math.exp(Math.log(ZMAX) * (1 - zo));
  const g = DWARFS[G];
  const focus = { x: g.x + (SUN_AT.x - g.x) * zo, y: g.y + (SUN_AT.y - g.y) * zo };
  // "right behind it": a small truck, only on the near layer (the star), the far source stays put
  const truck = interpolate(frame, [L(W14.right) - 6, L(W14.behind) + 10, L(W14.behindEnd) + 10, L(W14.distant) + 16], [0, 1, 1, 0], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const P = (x: number, y: number, near = false) => ({ x: 960 + (x - focus.x) * Z + (near ? -150 * truck : 0), y: 540 + (y - focus.y) * Z });

  const contour = interpolate(frame, [L(W14.radio2) - 6, L(W14.source) + 30], [0, 1], clamp);
  const host = interpolate(frame, [L(W14.distant) - 4, L(W14.galaxy3) + 16], [0, 1], clamp);
  const jets = interpolate(frame, [L(W14.active) - 4, L(W14.hole) + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const contourO = 1 - 0.65 * host;
  const mapO = interpolate(zo, [0.35, 0.9], [0, 1], clamp);
  const gTag = Math.min(1.08, sp(L(W14.candidate2) - 6, "HEAVY_SLAM"));
  const papers = [Math.min(1.06, sp(L(W14.y2025) - 6, "HEAVY_SLAM")), Math.min(1.06, sp(L(W14.y2026) - 6, "HEAVY_SLAM"))];
  const more = MORE.map((_, k) => interpolate(frame, [L(W14.found) + 4 + k * 46, L(W14.found) + 30 + k * 46], [0, 1], clamp));
  const morePop = MORE.map((_, k) => Math.min(1.1, sp(L(W14.found) + 26 + k * 46, "ELASTIC_SQUASH")));

  const src = P(g.x + SRC.dx, g.y + SRC.dy);
  const star = P(g.x, g.y, true);

  return (
    <TactileStage mode="voidNight" camera={{ x: 0, y: 0, push: 0, roll: 0 }} baseColor="#07051A" palette={{ shadow: "#05040F", accents: ["#2FD5C8", "#FF6A3A", "#E2368F"] }} vignette={0.5}>
      <DepthLayer depth="background" parallax={0}>
        <MapBackdrop frame={frame} o={0.35 + 0.65 * mapO} />
      </DepthLayer>
      <DepthLayer depth="subject" parallax={0}>
        <div style={{ position: "absolute", inset: 0, opacity: mapO }}>
          <RangeRing draw={mapO} radius={0} ang={0} />
          <SunMark s={mapO} frame={frame} />
        </div>
        {/* the radio picture behind G: contours, then the galaxy with jets */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <g opacity={contourO}>
            <RadioContours cx={src.x} cy={src.y} s={34 * Z} draw={contour} frame={frame} />
          </g>
          <RadioGalaxy cx={src.x} cy={src.y} s={0.28 * Z} jets={jets} host={host} frame={frame} id="s53rg" />
        </svg>
        {/* warm halos (cool off for the explained ones; G's is gone) */}
        {DWARFS.map((d, i) => {
          if (i === G) return null;
          const p = P(d.x, d.y);
          const k = MORE.indexOf(i);
          const cool = k >= 0 ? more[k] : 0;
          return <IrHalo key={`h${i}`} x={p.x} y={p.y} expect={mapO} ir={mapO * (1.6 - 1.3 * cool)} frame={frame} k={i} />;
        })}
        {/* the galaxies found behind several more */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {MORE.map((i, k) => {
            const p = P(DWARFS[i].x + SRC.dx, DWARFS[i].y + SRC.dy);
            return morePop[k] > 0.01 ? <HotDogGalaxy key={i} id={`s53m${i}`} x={p.x} y={p.y} r={34 * Math.min(1.1, morePop[k])} rot={-18 + k * 20} heat={0.7} frame={frame} /> : null;
          })}
        </svg>
        {/* the seven red dwarfs (G stays drawn; the others come into frame as we pull back) */}
        {DWARFS.map((d, i) => {
          const p = i === G ? star : P(d.x, d.y);
          if (p.x < -200 || p.x > 2120 || p.y < -200 || p.y > 1280) return null;
          return <RedDwarf key={i} x={p.x} y={p.y} r={15 * Z} glow={0.85} id={`s53d${i}`} />;
        })}
        <LetterTag x={star.x - 15 * Z - 44} y={star.y + 15 * Z + 34} s={gTag * interpolate(Z, [1, ZMAX], [0.7, 1.4], clamp)} text="G" />
        {/* papers + arrows */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <PaperCard x={1640} y={330} s={0.72 * papers[0]} rot={-6} year="2025" frame={frame} id="s53p1" />
          <PaperCard x={1700} y={720} s={0.72 * papers[1]} rot={5} year="2026" frame={frame} id="s53p2" />
        </svg>
        {MORE.map((i, k) => {
          const d = P(DWARFS[i].x, DWARFS[i].y);
          const from = k === 0 ? { x: 1540, y: 330 } : { x: 1600, y: 700 };
          return <MarkerArrow key={i} a={from} b={{ x: d.x + 46, y: d.y + (k === 0 ? -8 : 8) }} bend={k === 1 ? 60 : -40} draw={more[k]} />;
        })}
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <KineticWrapper delay={L(W14.source) - 6} exitAt={L(W14.distant) - 10} preset="HEAVY_SLAM" style={{ left: 960, top: 960 }} origin="50% 50%">
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="radio source · right behind G" size={44} color="#05040F" bg="#7FF5EA" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W14.distant) - 4} exitAt={L(W14.papers) - 16} preset="HEAVY_SLAM" style={{ left: 960, top: 960 }} origin="50% 50%" impacts={[L(W14.active) - 2]}>
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="distant galaxy · active black hole" size={44} color="#FFF3DE" bg="#1E0C66" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W14.likely) - 4} preset="HEAVY_SLAM" style={{ left: 960, top: 1010 }} origin="50% 50%">
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="likely background galaxies" size={40} color="#1E0A0E" bg="#FFC56A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
