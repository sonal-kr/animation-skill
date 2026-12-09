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
 *
 * Part 15 tail (global 35694–36590; every key sits after the Part 14 end, so Part 14 renders unchanged):
 * "But not all of them": the papers slide off, the explained four dim, the camera drifts onto the three still-warm
 * stars, whose halos swell and pulse; "?" tags pop on each. "Probably something natural we haven't spotted yet": a
 * magnifier sweeps the three and finds nothing. "Probably.": the word wobbles like a shrug. "So let's flip the
 * telescope around": a little brass telescope pops on the Sun, aimed at the three (cyan sight cone); it lifts, tumbles
 * round and flies ~900 light years to HER star, landing aimed back at the Sun (coral cone). "Back to our alien
 * engineer": push into her star → zDive → S54.
 */
import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, springAt } from "../../../components/hybrid-kit";
import { Chip, RedDwarf, FONT } from "../props/space";
import { DWARFS, HERO, SUN_AT, MapBackdrop, RangeRing, SunMark, IrHalo } from "../props/dwarfs";
import { LetterTag, MarkerArrow, HotDogGalaxy } from "../props/hotdogs";
import { RadioContours, RadioGalaxy, PaperCard } from "../props/probe";
import { TRIO, TRIO_C, HER_STAR, MapTelescope, SightCone } from "../props/lookback";
import { P14, W14, W15 } from "../cues";

const o = P14.S53.offset;
const L = (g: number) => g - o;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const G = (HERO + 3) % DWARFS.length;
/** the three more stars the 2025 / 2026 papers explain (right-hand side, near the papers) */
const MORE = [1, 6, 0];
const ZMAX = 8;
const SRC = { dx: 5, dy: -3 }; // radio source centre, map units from G
/** the explained four (G + the three the papers handled) */
const EXPLAINED = [G, ...MORE];
/** the magnifier's path over the three still-warm stars: top one, bottom-left, bottom-right */
const LENS_ORDER = [5, 2, 4];
/** S53 tail exit: dive into her star (held at screen centre) */
export const S53T_FOCUS = { x: 0.5, y: 0.5 };

export const S53SeveralMore: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sp = (at: number, preset: "SNAPPY_POP" | "HEAVY_SLAM" | "TACTILE_WEIGHT" | "ELASTIC_SQUASH" = "TACTILE_WEIGHT") => springAt(frame, fps, preset, at);
  const p15 = frame >= P14.S53.duration;

  // the zoom: ×8 on G → ×1 on the whole map
  const zo = interpolate(frame, [L(W14.papers) - 14, L(W14.y2025) + 50], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const g = DWARFS[G];
  // ── Part 15: drift onto the three still-warm stars, back out for the flip, then push into her star ──
  const ease = { ...clamp, easing: Easing.inOut(Easing.cubic) };
  const z2 = interpolate(frame, [L(W15.but) - 10, L(W15.few) + 30, L(W15.so) - 10, L(W15.flip) + 16], [0, 1, 1, 0], ease);
  const fz = interpolate(frame, [L(W15.so) - 10, L(W15.flip) + 24], [0, 1], ease);
  const dz = interpolate(frame, [L(W15.back) - 4, L(W15.engineer) + 4], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const Z = Math.exp(Math.log(ZMAX) * (1 - zo)) * Math.exp(Math.log(1.6) * z2) * Math.exp(Math.log(2.6) * dz);
  const MID = { x: (SUN_AT.x + HER_STAR.x) / 2, y: (SUN_AT.y + HER_STAR.y) / 2 + 30 };
  let focus = { x: g.x + (SUN_AT.x - g.x) * zo, y: g.y + (SUN_AT.y - g.y) * zo };
  focus = { x: focus.x + (TRIO_C.x - focus.x) * z2, y: focus.y + (TRIO_C.y - focus.y) * z2 };
  focus = { x: focus.x + (MID.x - focus.x) * fz, y: focus.y + (MID.y - focus.y) * fz };
  focus = { x: focus.x + (HER_STAR.x - focus.x) * dz, y: focus.y + (HER_STAR.y + 20 / Z - focus.y) * dz };
  // "right behind it": a small truck, only on the near layer (the star), the far source stays put
  const truck = interpolate(frame, [L(W14.right) - 6, L(W14.behind) + 10, L(W14.papers) - 20, L(W14.papers) + 20], [0, 1, 1, 0], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const P = (x: number, y: number, near = false) => ({ x: 960 + (x - focus.x) * Z + (near ? -150 * truck : 0), y: 540 + (y - focus.y) * Z });
  /** map-fixed marks (Sun mark, ring, telescope, her star) sit in the ring's frame, 20 px below the dwarfs' frame */
  const PM = (x: number, y: number) => ({ x: 960 + (x - focus.x) * Z, y: 560 + (y - focus.y) * Z });
  const mapT: React.CSSProperties = p15 ? { transform: `translate(${960 - focus.x * Z}px, ${560 - focus.y * Z}px) scale(${Z})`, transformOrigin: "0 0" } : {};
  const bgZ = Math.pow(Z, 0.35);
  const bgT: React.CSSProperties = p15 ? { transform: `translate(${960 - SUN_AT.x * bgZ - (focus.x - SUN_AT.x) * 0.3}px, ${560 - SUN_AT.y * bgZ - (focus.y - SUN_AT.y) * 0.3}px) scale(${bgZ})`, transformOrigin: "0 0" } : {};

  const contour = interpolate(frame, [L(W14.radio2) - 6, L(W14.source) + 30], [0, 1], clamp);
  const host = interpolate(frame, [L(W14.distant) - 4, L(W14.galaxy3) + 16], [0, 1], clamp);
  const jets = interpolate(frame, [L(W14.active) - 4, L(W14.hole) + 10], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const contourO = 1 - 0.65 * host;
  const mapO = interpolate(zo, [0.35, 0.9], [0, 1], clamp);
  const gTag = Math.min(1.08, sp(L(W14.candidate2) - 6, "HEAVY_SLAM"));
  const papers = [Math.min(1.06, sp(L(W14.y2025) - 6, "HEAVY_SLAM")), Math.min(1.06, sp(L(W14.y2026) - 6, "HEAVY_SLAM"))];
  const more = MORE.map((_, k) => interpolate(frame, [L(W14.found) + 4 + k * 46, L(W14.found) + 30 + k * 46], [0, 1], clamp));
  const morePop = MORE.map((_, k) => Math.min(1.1, sp(L(W14.found) + 26 + k * 46, "ELASTIC_SQUASH")));

  // ── Part 15 beats ──
  const off = interpolate(frame, [L(W15.but) - 8, L(W15.but) + 22], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const dim = interpolate(frame, [L(W15.but) - 4, L(W15.them) + 10], [0, 1], clamp);
  const warmUp = interpolate(frame, [L(W15.notAll) - 4, L(W15.them) + 20], [0, 1], clamp);
  const qAt = [L(W15.few) - 4, L(W15.still) - 4, L(W15.clear) - 4];
  const qOut = interpolate(frame, [L(W15.so) - 12, L(W15.so) + 4], [1, 0], clamp);
  const lensT = interpolate(frame, [L(W15.probably) + 10, L(W15.yetEnd) + 6], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
  const lensO = interpolate(frame, [L(W15.probably), L(W15.probably) + 14, L(W15.yetEnd) + 6, L(W15.probably2) + 6], [0, 1, 1, 0], clamp);
  const lensPts = LENS_ORDER.map((i) => P(DWARFS[i].x, DWARFS[i].y));
  const seg = Math.min(1.999, lensT * 2);
  const la = lensPts[Math.floor(seg)], lb = lensPts[Math.floor(seg) + 1];
  const u = seg - Math.floor(seg);
  const lens = { x: la.x + (lb.x - la.x) * u, y: la.y + (lb.y - la.y) * u - 40 * Math.sin(u * Math.PI) };
  // the telescope: pops on the Sun aimed at the three, then tumbles over to her star and aims back
  const scopeIn = Math.min(1.08, sp(L(W15.so) - 6, "SNAPPY_POP"));
  const fp = interpolate(frame, [L(W15.flip) - 4, L(W15.aroundEnd) + 4], [0, 1], ease);
  const sunS = PM(SUN_AT.x, SUN_AT.y), herS = PM(HER_STAR.x, HER_STAR.y), trioS = P(TRIO_C.x, TRIO_C.y);
  const ang0 = (Math.atan2(trioS.y - sunS.y, trioS.x - sunS.x) * 180) / Math.PI;
  const scopeAng = ang0 + (450 - ang0) * fp;
  const lift = Math.sin(fp * Math.PI);
  const rad = (scopeAng * Math.PI) / 180;
  const sit = 44 * (1 - lift);
  const scope = { x: sunS.x + (herS.x - sunS.x) * fp + 170 * lift + Math.cos(rad) * sit, y: sunS.y + (herS.y - sunS.y) * fp + Math.sin(rad) * sit };
  const coneOut = interpolate(frame, [L(W15.so), L(W15.so) + 24, L(W15.flip) - 6, L(W15.flip) + 8], [0, 1, 1, 0], clamp);
  const coneBack = interpolate(frame, [L(W15.aroundEnd) - 4, L(W15.back) + 14], [0, 1], clamp);
  const herIn = Math.min(1.1, sp(L(W15.flip) + 6, "ELASTIC_SQUASH"));
  const herLine = interpolate(frame, [L(W15.telescope), L(W15.aroundEnd) + 6], [0, 1], clamp);
  const lineOut = interpolate(frame, [L(W15.back) - 4, L(W15.alien)], [1, 0], clamp);

  const src = P(g.x + SRC.dx, g.y + SRC.dy);
  const star = P(g.x, g.y, true);

  return (
    <TactileStage mode="voidNight" camera={{ x: 0, y: 0, push: 0, roll: 0 }} baseColor="#07051A" palette={{ shadow: "#05040F", accents: ["#2FD5C8", "#FF6A3A", "#E2368F"] }} vignette={0.5}>
      <DepthLayer depth="background" parallax={0}>
        <div style={{ position: "absolute", inset: 0, ...bgT }}>
          <MapBackdrop frame={frame} o={0.35 + 0.65 * mapO} />
        </div>
      </DepthLayer>
      <DepthLayer depth="subject" parallax={0}>
        <div style={{ position: "absolute", inset: 0, opacity: mapO, ...mapT }}>
          <RangeRing draw={mapO} radius={0} ang={0} />
          <SunMark s={mapO} frame={frame} />
        </div>
        {/* the radio picture behind G: contours, then the galaxy with jets */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: 1 - 0.6 * dim }}>
          <g opacity={contourO}>
            <RadioContours cx={src.x} cy={src.y} s={34 * Z} draw={contour} frame={frame} />
          </g>
          <RadioGalaxy cx={src.x} cy={src.y} s={0.28 * Z} jets={jets} host={host} frame={frame} id="s53rg" />
        </svg>
        {/* warm halos (cool off for the explained ones; G's is gone; the three left swell in Part 15) */}
        {DWARFS.map((d, i) => {
          if (i === G) return null;
          const p = P(d.x, d.y);
          const k = MORE.indexOf(i);
          const cool = k >= 0 ? more[k] : 0;
          const extra = TRIO.includes(i) ? warmUp * (0.45 + 0.25 * Math.sin(frame / 9 + i)) : 0;
          return (
            <div key={`h${i}`} style={{ position: "absolute", inset: 0, opacity: k >= 0 ? 1 - 0.6 * dim : 1 }}>
              <IrHalo x={p.x} y={p.y} expect={mapO} ir={mapO * (1.6 - 1.3 * cool + extra)} frame={frame} k={i} />
            </div>
          );
        })}
        {/* the galaxies found behind several more */}
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: 1 - 0.6 * dim }}>
          {MORE.map((i, k) => {
            const p = P(DWARFS[i].x + SRC.dx, DWARFS[i].y + SRC.dy);
            return morePop[k] > 0.01 ? <HotDogGalaxy key={i} id={`s53m${i}`} x={p.x} y={p.y} r={34 * Math.min(1.1, morePop[k]) * (p15 ? Z : 1)} rot={-18 + k * 20} heat={0.7} frame={frame} /> : null;
          })}
        </svg>
        {/* the seven red dwarfs (G stays drawn; the others come into frame as we pull back) */}
        {DWARFS.map((d, i) => {
          const p = i === G ? star : P(d.x, d.y);
          if (p.x < -200 || p.x > 2120 || p.y < -200 || p.y > 1280) return null;
          const fade = EXPLAINED.includes(i) ? 1 - 0.55 * dim : 1;
          return (
            <div key={i} style={{ position: "absolute", inset: 0, opacity: fade }}>
              <RedDwarf x={p.x} y={p.y} r={15 * Z} glow={0.85} id={`s53d${i}`} />
            </div>
          );
        })}
        <div style={{ position: "absolute", inset: 0, opacity: 1 - dim }}>
          <LetterTag x={star.x - 15 * Z - 44} y={star.y + 15 * Z + 34} s={gTag * interpolate(Z, [1, ZMAX], [0.7, 1.4], clamp)} text="G" />
        </div>
        {/* papers + arrows (slide off on "But not all of them") */}
        <div style={{ position: "absolute", inset: 0, transform: `translateX(${760 * off}px)`, opacity: 1 - off }}>
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <PaperCard x={1640} y={330} s={0.72 * papers[0]} rot={-6} year="2025" frame={frame} id="s53p1" />
            <PaperCard x={1700} y={720} s={0.72 * papers[1]} rot={5} year="2026" frame={frame} id="s53p2" />
          </svg>
          {MORE.map((i, k) => {
            const d = P(DWARFS[i].x, DWARFS[i].y);
            const from = k === 0 ? { x: 1540, y: 330 } : { x: 1600, y: 700 };
            return <MarkerArrow key={i} a={from} b={{ x: d.x + 46, y: d.y + (k === 0 ? -8 : 8) }} bend={k === 1 ? 60 : -40} draw={more[k]} />;
          })}
        </div>
        {/* ── Part 15 ── "?" tags on the three still-warm stars */}
        {TRIO.map((i, k) => {
          const s = Math.min(1.1, sp(qAt[k], "HEAVY_SLAM")) * qOut;
          if (s <= 0.01) return null;
          const p = P(DWARFS[i].x, DWARFS[i].y);
          return <LetterTag key={`q${i}`} x={p.x + 15 * Z + 40} y={p.y - 15 * Z - 30} s={s * 0.95} text="?" bg="#FFC56A" color="#2A0E44" />;
        })}
        {/* the magnifier sweeping the three: nothing found */}
        {lensO > 0.01 ? (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: lensO }}>
            <g transform={`translate(${lens.x} ${lens.y})`}>
              <circle r={82} fill="#A8FFF8" opacity={0.08} />
              <circle r={82} fill="none" stroke="#F2EEFF" strokeWidth={12} />
              <circle r={82} fill="none" stroke="#A8FFF8" strokeWidth={4} opacity={0.7} />
              <path d="M -50 -40 A 64 64 0 0 1 -10 -62" stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />
              <line x1={58} y1={58} x2={128} y2={128} stroke="#F2EEFF" strokeWidth={22} strokeLinecap="round" />
              <line x1={58} y1={58} x2={128} y2={128} stroke="#8A7BE0" strokeWidth={10} strokeLinecap="round" />
            </g>
          </svg>
        ) : null}
        {/* the 900-light-year line between the Sun and her star */}
        {herLine > 0.01 ? (
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", opacity: lineOut }}>
            <line x1={sunS.x - 90} y1={sunS.y} x2={sunS.x - 90} y2={sunS.y + (herS.y - sunS.y) * herLine} stroke="#D8CCFF" strokeWidth={4} strokeDasharray="10 10" strokeLinecap="round" />
            {herLine > 0.95 ? (
              <>
                <line x1={sunS.x - 104} y1={herS.y} x2={sunS.x - 76} y2={herS.y} stroke="#D8CCFF" strokeWidth={4} strokeLinecap="round" />
                <line x1={sunS.x - 104} y1={sunS.y} x2={sunS.x - 76} y2={sunS.y} stroke="#D8CCFF" strokeWidth={4} strokeLinecap="round" />
                <text x={sunS.x - 112} y={(sunS.y + herS.y) / 2 + 12} textAnchor="end" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#D8CCFF">
                  900 light years
                </text>
              </>
            ) : null}
          </svg>
        ) : null}
        {/* her star (Part 1's small, dim red star), with her lavender ring */}
        {herIn > 0.01 ? (
          <>
            <RedDwarf x={herS.x} y={herS.y} r={19 * Z * Math.min(1.1, herIn)} glow={1} id="s53her" />
            <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              <circle cx={herS.x} cy={herS.y} r={38 * Z * Math.min(1.1, herIn)} fill="none" stroke="#B3A4F5" strokeWidth={5} strokeDasharray="12 9" opacity={0.9} transform={`rotate(${frame * 0.8} ${herS.x} ${herS.y})`} />
            </svg>
          </>
        ) : null}
        {/* sight cones: ours (cyan, out to the three) → hers (coral, back at the Sun) */}
        <SightCone a={sunS} b={trioS} w={150} color="#7FF5EA" draw={coneOut * scopeIn} frame={frame} id="s53c1" />
        <SightCone a={herS} b={sunS} w={110} color="#FF8A5A" draw={coneBack} frame={frame} id="s53c2" />
        {p15 ? <MapTelescope x={scope.x} y={scope.y} ang={scopeAng} s={scopeIn * 0.95 * Math.min(1.6, Z)} lift={lift} /> : null}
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
        <KineticWrapper delay={L(W14.likely) - 4} exitAt={L(W15.but) - 2} preset="HEAVY_SLAM" style={{ left: 960, top: 1010 }} origin="50% 50%">
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="likely background galaxies" size={40} color="#1E0A0E" bg="#FFC56A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        {/* Part 15 chips */}
        <KineticWrapper delay={L(W15.few) - 4} exitAt={L(W15.probably) - 8} preset="HEAVY_SLAM" style={{ left: 960, top: 990 }} origin="50% 50%">
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="still warm · no clear answer" size={44} color="#2A0E44" bg="#FFC56A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W15.probably) - 4} exitAt={L(W15.probably2) - 8} preset="SNAPPY_POP" style={{ left: 960, top: 990 }} origin="50% 50%">
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="probably something natural" size={44} color="#F2EEFF" bg="#3A2B84" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W15.probably2) - 4} exitAt={L(W15.so) - 4} preset="ELASTIC_SQUASH" style={{ left: 960, top: 990 }} origin="50% 50%">
          <div style={{ transform: `translate(-50%, -50%) rotate(${7 * Math.sin((frame - L(W15.probably2)) / 6) * Math.exp(-Math.max(0, frame - L(W15.probably2)) / 50)}deg)` }}>
            <Chip text="…probably." size={52} color="#2A0E44" bg="#D8CCFF" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
