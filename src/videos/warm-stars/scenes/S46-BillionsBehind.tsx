/**
 * S46 · Billions Behind (global 31892–32355, offset 31892)
 * voidNight · a perspective camera on a line of sight (Earth → candidate G → a hot-dog galaxy, along world Z):
 * side-on close on the galaxy → fast truck LEFT along the dotted sight line to the red dwarf → pull back to the whole
 * line → a swooping 90° swing round to Earth's own point of view, looking down the line.
 * "Now picture one sitting billions of light years behind": the blazing galaxy from S45, side-on; the camera races left
 * along the dotted line (dots smear with speed) — "billions of light years" — and brakes on "one of our seven stars"
 * (tagged G). Pull back: Earth · G · galaxy in one picture, brackets "≤ 1,000 light years" and (with a ≈ break, not
 * to scale) "billions of light years". "From Earth, they line up": the camera swings round behind the star to Earth's
 * view — the galaxy slides in right behind the star, the sight line collapses to a point, a reticle clicks on.
 * Exit: zDive(the lined-up pair) → S47.
 */
import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, Glow, springAt, rand } from "../../../components/hybrid-kit";
import { Chip, RedDwarf, EarthMarble, FONT } from "../props/space";
import { HotDogGalaxy, HotDogTag, LetterTag, galaxyPath } from "../props/hotdogs";
import { P13, W13 } from "../cues";

const o = P13.S46.offset;
const L = (g: number) => g - o;
const F = 1400;
const EARTH = { z: 0, r: 50 };
const STAR = { z: 1000, r: 60 };
const GAL = { z: 5200, r: 560 };
const START = { zp: 5200, dist: 1550, phi: -90 };
const WIDE = { zp: 2700, dist: 4600, phi: -90 };
const END = { zp: STAR.z, dist: STAR.z - 60, phi: 0 };

/** the galaxy on screen at S46's first frame — the match-morph lands here */
export const S46_GALAXY_PATH = galaxyPath(960, 540, (GAL.r * F) / START.dist);

type V3 = { x: number; y: number; z: number };
type Cam = { zp: number; dist: number; phi: number };
const project = (q: V3, c: Cam) => {
  const a = (c.phi * Math.PI) / 180;
  const f = { x: Math.sin(a), z: Math.cos(a) };
  const r = { x: Math.cos(a), z: -Math.sin(a) };
  const C = { x: -f.x * c.dist, y: 0, z: c.zp - f.z * c.dist };
  const d = { x: q.x - C.x, y: q.y - C.y, z: q.z - C.z };
  const zc = d.x * f.x + d.z * f.z;
  if (zc < 30) return null;
  const xc = d.x * r.x + d.z * r.z;
  return { x: 960 + (F * xc) / zc, y: 540 + (F * d.y) / zc, k: F / zc, zc };
};

const SKY = Array.from({ length: 320 }, (_, i) => {
  const u = rand(`s46u${i}`, -1, 1), th = rand(`s46t${i}`, 0, Math.PI * 2);
  const R = 40000, w = Math.sqrt(1 - u * u);
  return { q: { x: Math.cos(th) * w * R, y: u * R * 0.7, z: 2600 + Math.sin(th) * w * R }, r: rand(`s46r${i}`, 0.8, 2.4) };
});
const LINE = Array.from({ length: 110 }, (_, i) => -400 + i * 60);
/** near-field dust along the way (parallax while trucking) */
const NEAR = Array.from({ length: 170 }, (_, i) => ({ q: { x: rand(`s46nx${i}`, -700, 900), y: rand(`s46ny${i}`, -760, 760), z: rand(`s46nz${i}`, 900, 5800) }, r: rand(`s46nr${i}`, 1, 2.6) }));

export const S46BillionsBehind: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // side-on: drift, then a long eased truck along the line (the whole of "billions of light years behind"), then pull back
  const sideAt = (fr: number): Cam => {
    const drift = Math.min(1, springAt(fr, fps, "TACTILE_WEIGHT", L(W13.picture)));
    const t = interpolate(fr, [L(W13.billions) - 8, L(W13.seven) - 2], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) });
    const pb = Math.min(1, springAt(fr, fps, "TACTILE_WEIGHT", L(W13.starsEnd) - 14));
    const zp = START.zp + (STAR.z - START.zp) * t;
    const dist = START.dist + 150 * drift + (1250 - START.dist - 150 * drift) * t;
    return { zp: zp + (WIDE.zp - zp) * pb, dist: dist + (WIDE.dist - dist) * pb, phi: -90 };
  };
  const side = sideAt(frame);
  const side1 = sideAt(Math.max(0, frame - 1));
  const u = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W13.earth) - 4));
  const lerp = (a: number, b: number) => a + (b - a) * u;
  const cam: Cam = { zp: lerp(side.zp, END.zp), dist: lerp(side.dist, END.dist), phi: lerp(side.phi, END.phi) };
  const speed = Math.abs(side.zp - side1.zp) * (F / side.dist) * (1 - u);

  const earth = project({ x: 0, y: 0, z: EARTH.z }, cam);
  const star = project({ x: 0, y: 0, z: STAR.z }, cam);
  const gal = project({ x: 0, y: 0, z: GAL.z }, cam);
  const wide = Math.min(1, Math.max(0, springAt(frame, fps, "TACTILE_WEIGHT", L(W13.starsEnd) - 14)));
  const brackets = wide * (1 - Math.min(1, u * 3));
  const lined = Math.min(1.08, springAt(frame, fps, "HEAVY_SLAM", L(W13.up) - 6));

  const bodies = [
    { z: GAL.z, node: gal ? (
      <React.Fragment key="g">
        <Glow x={gal.x} y={gal.y} radius={GAL.r * gal.k * 0.7} color="#FF6A3A" core="#FFE9A6" intensity={0.5} halo={2} />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <HotDogGalaxy id="s46gal" x={gal.x} y={gal.y} r={GAL.r * gal.k} heat={0.65} frame={frame} />
        </svg>
      </React.Fragment>
    ) : null },
    { z: STAR.z, node: star ? <RedDwarf key="s" x={star.x} y={star.y} r={STAR.r * star.k} glow={0.9} id="s46star" /> : null },
    { z: EARTH.z, node: earth && earth.k * EARTH.r < 900 ? <EarthMarble key="e" x={earth.x} y={earth.y} r={EARTH.r * earth.k} spin={frame * 0.3} /> : null },
  ];
  const camZ = cam.zp - Math.cos((cam.phi * Math.PI) / 180) * cam.dist;
  bodies.sort((a, b) => Math.abs(b.z - camZ) - Math.abs(a.z - camZ));

  const tagAt = (p: ReturnType<typeof project>, dy: number) => (p ? { left: p.x, top: p.y + dy } : { left: -999, top: -999 });

  return (
    <TactileStage mode="voidNight" camera={{ x: 0, y: 0, push: 0, roll: 0 }} baseColor="#05040F" palette={{ shadow: "#0A0626", accents: ["#FF9A3A", "#2FE8F5", "#FFE9A6"] }} vignette={0.45}>
      <DepthLayer depth="subject" parallax={0}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {SKY.map((s, i) => {
            const p = project(s.q, cam);
            if (!p || p.x < -20 || p.x > 1940 || p.y < -20 || p.y > 1100) return null;
            return <circle key={i} cx={p.x} cy={p.y} r={s.r} fill="#E4DEFF" opacity={0.45 + 0.3 * Math.sin(frame / 22 + i)} />;
          })}
          {u < 0.98
            ? NEAR.map((n, i) => {
                const p = project(n.q, cam);
                if (!p || p.x < -80 || p.x > 2000 || p.y < -40 || p.y > 1120) return null;
                const len = Math.min(120, speed * 1.6 * p.k * (cam.dist / F));
                const w = Math.max(1.2, n.r * p.k * 1.4);
                return len > 3 ? <line key={"n" + i} x1={p.x - len / 2} y1={p.y} x2={p.x + len / 2} y2={p.y} stroke="#D8CCFF" strokeWidth={w} strokeLinecap="round" opacity={0.35 * (1 - u)} /> : <circle key={"n" + i} cx={p.x} cy={p.y} r={w} fill="#D8CCFF" opacity={0.35 * (1 - u)} />;
              })
            : null}
          {/* the dotted sight line (dots smear into dashes at speed) */}
          {LINE.map((z, i) => {
            const p = project({ x: 0, y: 0, z }, cam);
            if (!p || p.x < -100 || p.x > 2020) return null;
            const len = Math.min(70, speed * 1.4);
            const w = Math.max(2, Math.min(7, 5 * p.k * 1.1));
            const near = z > STAR.z ? 1 : 0.85;
            return len > 4 && u < 0.2 ? (
              <line key={i} x1={p.x - len / 2} y1={p.y} x2={p.x + len / 2} y2={p.y} stroke="#FFE9A6" strokeWidth={w} strokeLinecap="round" opacity={0.6 * near} />
            ) : (
              <circle key={i} cx={p.x} cy={p.y} r={w * 0.7} fill="#FFE9A6" opacity={0.55 * near} />
            );
          })}
        </svg>
        {bodies.map((b) => b.node)}
        {/* brackets (side view, pulled back) */}
        {brackets > 0.01 && earth && star && gal ? (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: brackets }}>
            {[
              { a: earth.x + 30, b: star.x - 34, c: "#2FE8F5" },
              { a: star.x + 34, b: gal.x - 150, c: "#FF9A3A" },
            ].map((br, i) => (
              <g key={i}>
                <path d={`M ${br.a} 640 L ${br.a} 662 L ${br.b} 662 L ${br.b} 640`} stroke={br.c} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
                {i === 1 ? (
                  <g transform={`translate(${(br.a + br.b) / 2} 662)`}>
                    <rect x={-26} y={-16} width={52} height={32} fill="#05040F" />
                    <path d="M -18 -14 L -6 14 M 6 -14 L 18 14" stroke={br.c} strokeWidth={6} strokeLinecap="round" />
                  </g>
                ) : null}
              </g>
            ))}
            <text x={(earth.x + star.x) / 2} y={712} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#A8FFF8">
              ≤ 1,000 light years
            </text>
            <text x={(star.x + gal.x - 120) / 2} y={712} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#FFC56A">
              billions of light years
            </text>
            <text x={1880} y={1040} textAnchor="end" fontFamily={FONT} fontWeight={800} fontSize={22} fill="#B3A4F5" opacity={0.8}>
              not to scale
            </text>
          </svg>
        ) : null}
        {/* the reticle that clicks on when they line up */}
        {lined > 0.01 ? (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: Math.min(1, lined) }}>
            <g transform={`translate(960 540) scale(${1.6 - 0.6 * lined})`}>
              <circle r={190} fill="none" stroke="#A8FFF8" strokeWidth={4} strokeDasharray="14 12" />
              {[0, 90, 180, 270].map((a) => (
                <line key={a} x1={0} y1={-215} x2={0} y2={-160} stroke="#A8FFF8" strokeWidth={6} strokeLinecap="round" transform={`rotate(${a})`} />
              ))}
            </g>
          </svg>
        ) : null}
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <KineticWrapper delay={L(W13.billions) - 4} exitAt={L(W13.starsEnd) - 16} preset="HEAVY_SLAM" style={{ left: 960, top: 150 }} origin="50% 50%">
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="← billions of light years" size={50} color="#1E0C66" bg="#FFC56A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        {frame < L(W13.earth) + 20 ? (
          <>
            <KineticWrapper delay={L(W13.seven) - 6} exitAt={L(W13.earth) + 6} preset="HEAVY_SLAM" style={tagAt(star, -(star ? STAR.r * star.k : 0) - 58)} origin="50% 100%">
              <svg width={68} height={68} style={{ position: "relative", transform: "translate(-50%, -50%)" }}>
                <LetterTag x={34} y={34} s={1} text="G" />
              </svg>
            </KineticWrapper>
            <KineticWrapper delay={L(W13.seven) - 2} exitAt={L(W13.from) - 6} preset="HEAVY_SLAM" style={tagAt(star, -(star ? STAR.r * star.k : 0) - 58)} origin="0% 100%">
              <div style={{ transform: "translate(50px, -50%)" }}>
                <Chip text="one of our seven" size={34} color="#1E0C66" bg="#FFE9A6" style={{ textTransform: "none" }} />
              </div>
            </KineticWrapper>
            <KineticWrapper delay={L(W13.from) - 4} exitAt={L(W13.earth) + 10} preset="HEAVY_SLAM" style={tagAt(earth, -78)} origin="50% 100%">
              <div style={{ transform: "translate(-50%, -50%)" }}>
                <Chip text="Earth" size={34} color="#05040F" bg="#A8FFF8" style={{ textTransform: "none" }} />
              </div>
            </KineticWrapper>
            <KineticWrapper delay={L(W13.from) + 2} exitAt={L(W13.earth) + 12} preset="HEAVY_SLAM" style={tagAt(gal, -110)} origin="50% 100%">
              <div style={{ transform: "translate(-50%, -50%)" }}>
                <HotDogTag size={28} />
              </div>
            </KineticWrapper>
          </>
        ) : null}
        <KineticWrapper delay={L(W13.line) - 4} preset="HEAVY_SLAM" style={{ left: 960, top: 880 }} origin="50% 50%">
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="from Earth: lined up" size={44} color="#05040F" bg="#A8FFF8" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
