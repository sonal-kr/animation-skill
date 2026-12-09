/**
 * S10 · A Wild Idea (global 6989–7752, offset 6989)
 * lavaHeat, sepia lamp-light shift · tabletop pull-back → page slams up to camera (macro on paper).
 * Opens on Part 3's last frame (frozen): the infrared Earth cools into a 1960 desk globe with the same
 * continents; pull back into a physicist's study at night. "In 1960": the calendar sheds 1959.
 * "Freeman Dyson": hands type the byline. "short paper": ding, the page rises out. "wild idea": the
 * page slams up to fill the frame and a pencil sketches a star (spark). "civilization kept growing":
 * a planet whose city dots double. "all the energy of its star": rays, then every ray warms.
 * "star": the pencil rings the star with a dashed orbit → zDive into the drawn star.
 */
import React from "react";
import { Easing, Freeze, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, Glow, springAt, springTrack, breathe } from "../../../components/hybrid-kit";
import { StudyWall, StudyDesk, StudyProps, Globe, Typewriter, TypingHands, Page, Pencil, STROKES, strokePoint, SK, GLOBE, TW, PAGE, PAGE_IN_TW } from "../props/study";
import { Chip } from "../props/space";
import { S09TheBiggerItGlows } from "./S09-TheBiggerItGlows";
import { P3, P4, W4 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (t: number) => t * t * (3 - 2 * t);
/** Part 3's last frame: infrared Earth centre + radius on screen */
const P3_EARTH = { x: 963, y: 474, r: 341 };
const S0 = P3_EARTH.r / GLOBE.r;
const PUSH0 = Math.log(S0) / 0.9;
const BYLINE_LEN = 16;

type Ev = { a: number; b: number; d?: string; pt?: { x: number; y: number } };

export const S10AWildIdea: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P4.S10.offset;
  const L = (g: number) => g - o;

  // ── camera: on the globe (matches Part 3's Earth) → pull back → typewriter ─────
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { x: 960 + (GLOBE.x - 960) * S0 - P3_EARTH.x, y: 540 + (GLOBE.y - 540) * S0 - P3_EARTH.y, push: PUSH0 } },
    { frame: 14, value: { x: 40, y: 10, push: 0.04 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.physicist) - 14, value: { x: 113, y: -40, push: 0.38 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W4.paper), value: { x: 113, y: -80, push: 0.44 }, preset: "TACTILE_WEIGHT" },
  ]);
  const S = Math.exp(cam.push * 0.9);
  const toScreen = (wx: number, wy: number) => ({ x: 960 + (wx - 960) * S - cam.x, y: 540 + (wy - 540) * S - cam.y });

  const plateO = Easing.inOut(Easing.quad)(interpolate(frame, [2, 20], [1, 0], clamp));
  const heatTint = interpolate(frame, [0, 34], [0.75, 0], clamp);
  const calFlip = Easing.in(Easing.quad)(interpolate(frame, [L(W4.y1960) + 22, L(W4.y1960) + 52], [0, 1], clamp));

  // ── typing the byline ────────────────────────────────────────────────────────
  const T0 = L(W4.freeman) - 6;
  const typedRaw = (frame - T0) / 4 + 1;
  const typed = Math.max(0, Math.min(BYLINE_LEN, typedRaw));
  const lastKey = T0 + (Math.floor(typed) - 1) * 4;
  const strike = typed >= 1 && typed < BYLINE_LEN + 0.9 ? Math.max(0, 1 - (frame - lastKey) / 4) : 0;
  const ret = springAt(frame, fps, "SNAPPY_POP", L(W4.short));
  const shift = Math.floor(typed) * 6 * (1 - Math.min(1, ret));
  const bell = interpolate(frame, [L(W4.short), L(W4.short) + 4, L(W4.short) + 16], [0, 1, 0], clamp);
  const handsIn = springAt(frame, fps, "TACTILE_WEIGHT", T0 - 30);
  const handsOut = springAt(frame, fps, "TACTILE_WEIGHT", L(W4.paper) - 4);
  const tapOdd = Math.floor(typed) % 2 === 1;

  // ── the page: in the typewriter → rises → slams up to camera ─────────────────
  const rise = springAt(frame, fps, "HEAVY_SLAM", L(W4.paper)) * 84;
  const fly = springAt(frame, fps, "HEAVY_SLAM", L(W4.wild) - 8);
  const k = PAGE_IN_TW.k;
  const front = toScreen(PAGE_IN_TW.x + (960 - PAGE.x) * k, PAGE_IN_TW.y - rise + (540 - PAGE.y) * k); // where close-up centre (960,540) sits
  const A0 = k * S;
  const A = Math.exp(lerp(Math.log(A0), 0, fly));
  const cx = lerp(front.x, 960, fly);
  const cy = lerp(front.y, 540, fly);
  const settle = interpolate(frame, [L(W4.wild) + 20, L(W4.starEnd)], [0, 1], clamp);
  const pageRot = lerp(-6, -1.2, Math.min(1, fly)) + 0.25 * breathe(frame, fps, 6, "s10pg") * settle;
  const pageZoom = 1 + 0.06 * Easing.inOut(Easing.cubic)(interpolate(frame, [L(W4.if), L(W4.starEnd) + 10], [0, 1], clamp));
  const platenY = toScreen(0, TW.platenY - 18).y;
  const pageClip = fly <= 0.001 ? `inset(0 0 ${Math.max(0, 1080 - platenY)}px 0)` : "none";
  const studyDim = interpolate(fly, [0, 1], [0, 0.62], clamp);

  // ── the pencil sketch ────────────────────────────────────────────────────────
  const tStar = L(W4.wild) + 18;
  const tPlanet = L(W4.if) + 4;
  const dotTimes = [L(W4.civilization) + 4, L(W4.civilization) + 22, L(W4.civilization) + 38, L(W4.civilization) + 52, L(W4.civilization) + 66];
  const dotCounts = [1, 2, 4, 8, 16];
  const tRays = L(W4.oneDay) + 2;
  const tRing = L(W4.star) - 6;
  const ringEnd = P4.S10.duration - P4.S10.out - 2;
  const prog = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);
  let dots = 0;
  dotTimes.forEach((t, i) => {
    if (frame >= t) dots = Math.max(dots, Math.min(dotCounts[i], (i ? dotCounts[i - 1] : 0) + (frame - t + 1)));
  });
  const rays = STROKES.rays.map((_, i) => prog(tRays + i * 4, tRays + i * 4 + 5));
  const warm = STROKES.rays.map((_, i) => prog(L(W4.all) + i * 3, L(W4.all) + i * 3 + 10));
  const spark = frame >= L(W4.idea) ? Math.min(1, springAt(frame, fps, "SNAPPY_POP", L(W4.idea))) + Math.max(0, (frame - L(W4.idea) - 24) / 20) : 0;

  const events: Ev[] = [
    { a: tStar, b: tStar + 20, d: STROKES.star },
    { a: tStar + 22, b: tStar + 34, d: STROKES.hatch },
    { a: tPlanet, b: tPlanet + 17, d: STROKES.planet },
    ...dotTimes.map((t) => ({ a: t, b: t + 3, pt: { x: SK.planet.x + 4, y: SK.planet.y - 6 } })),
    ...STROKES.rays.map((d, i) => ({ a: tRays + i * 4, b: tRays + i * 4 + 4, d })),
    { a: tRing, b: ringEnd, d: STROKES.ring },
  ];
  const endPt = (e: Ev) => (e.d ? strokePoint(e.d, 1) : e.pt!);
  const startPt = (e: Ev) => (e.d ? strokePoint(e.d, 0) : e.pt!);
  const OFF = { x: 1900, y: 1260 };
  let pen = { x: OFF.x, y: OFF.y, lift: 1 };
  const cur = events.find((e) => frame >= e.a && frame <= e.b);
  if (cur) {
    const p = cur.d ? strokePoint(cur.d, (frame - cur.a) / Math.max(1, cur.b - cur.a)) : cur.pt!;
    pen = { x: p.x, y: p.y, lift: cur.d ? 0 : 0.3 * Math.sin(((frame - cur.a) / 3) * Math.PI) };
  } else {
    const prev = [...events].reverse().find((e) => e.b < frame);
    const next = events.find((e) => e.a > frame);
    const from = prev ? endPt(prev) : OFF;
    const to = next ? startPt(next) : { x: 1780, y: 120 };
    const a = prev ? prev.b : tStar - 24;
    const b = next ? next.a : ringEnd + 30;
    const u = smooth(interpolate(frame, [a, b], [0, 1], clamp));
    const hover = !next ? 1 : Math.sin(u * Math.PI);
    pen = { x: lerp(from.x, to.x, u) + (next && b - a > 30 ? 30 * Math.sin(u * Math.PI) : 0), y: lerp(from.y, to.y, u) - 20 * hover, lift: Math.min(1, 0.15 + hover) };
  }
  const penIn = springAt(frame, fps, "TACTILE_WEIGHT", tStar - 26);

  const lampFlicker = 0.5 + 0.04 * Math.sin(frame / 7) + 0.03 * Math.sin(frame / 3.3);

  return (
    <>
      <TactileStage mode="lavaHeat" camera={{ ...cam, roll: 0.2 * breathe(frame, fps, 8, "s10roll") }} baseColor="#24101F" palette={{ shadow: "#1A0812", accents: ["#FFB04A", "#5FA08C", "#D9443A"] }} vignette={0.55}>
        <DepthLayer depth="background" parallax={0.85}>
          <StudyWall frame={frame} calFlip={calFlip} />
        </DepthLayer>
        <DepthLayer depth="subject" parallax={1}>
          <StudyDesk />
          <Glow x={1640} y={DESK4_GLOW_Y} radius={170} color="#FFB04A" core="#FFF1C8" intensity={lampFlicker} halo={3} />
          <Globe spin={0.25 * Math.sin(frame / 140) + frame / 900} />
          {heatTint > 0.01 ? (
            <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              <defs>
                <radialGradient id="s10-tint">
                  <stop offset="0" stopColor="#FF9A3A" />
                  <stop offset="0.7" stopColor="#AE2A8E" />
                  <stop offset="1" stopColor="#561890" />
                </radialGradient>
              </defs>
              <circle cx={GLOBE.x} cy={GLOBE.y} r={GLOBE.r} fill="url(#s10-tint)" opacity={heatTint} />
            </svg>
          ) : null}
          <StudyProps frame={frame} />
          <Typewriter shift={shift} strike={strike} bell={bell} />
          {handsIn > 0.01 && handsOut < 0.99 ? <TypingHands y={TW.platenY + 150} tapL={tapOdd ? 0 : strike} tapR={tapOdd ? strike : 0} out={1 - Math.min(1, handsIn) + Math.min(1, handsOut)} /> : null}
        </DepthLayer>
        <DepthLayer depth="foreground" parallax={1.2}>
          <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
            <ellipse cx={-60} cy={1120} rx={260} ry={200} fill="#14060E" />
            <ellipse cx={1990} cy={1110} rx={240} ry={190} fill="#14060E" />
          </svg>
        </DepthLayer>
        <DepthLayer depth="overlayFx" parallax={0}>
          <div style={{ position: "absolute", inset: 0, background: "#14060E", opacity: studyDim }} />
          <div style={{ position: "absolute", inset: 0, clipPath: pageClip }}>
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: 1920,
                height: 2400,
                transformOrigin: "0 0",
                transform: `translate(${cx - 960 * A}px, ${cy - 540 * A}px) scale(${A})`,
              }}
            >
              <div style={{ position: "absolute", inset: 0, transformOrigin: `${SK.star.x}px ${SK.star.y}px`, transform: `rotate(${pageRot * Math.min(1, fly)}deg) scale(${pageZoom})` }}>
                <Page typed={typed} star={prog(tStar, tStar + 20)} hatch={prog(tStar + 22, tStar + 34)} planet={prog(tPlanet, tPlanet + 17)} rays={rays} dots={dots} warm={warm} ring={prog(tRing, ringEnd)} spark={spark} frame={frame} />
                {penIn > 0.01 ? (
                  <div style={{ position: "absolute", inset: 0, transform: `translate(${(1 - Math.min(1, penIn)) * 500}px, ${(1 - Math.min(1, penIn)) * 600}px)` }}>
                    <Pencil x={pen.x} y={pen.y} lift={pen.lift} />
                  </div>
                ) : null}
              </div>
            </div>
          </div>
          <KineticWrapper delay={L(W4.physicist) + 2} exitAt={L(W4.wild) - 10} preset="SNAPPY_POP" style={{ left: 120, top: 900 }} origin="0% 100%">
            <Chip text="Freeman Dyson · physicist" color="#FFE9C2" bg="rgba(26,8,18,0.88)" size={32} />
          </KineticWrapper>
          <KineticWrapper delay={L(W4.all)} exitAt={L(W4.star) + 4} preset="HEAVY_SLAM" style={{ left: 1010, top: 960 }} origin="50% 100%">
            <Chip text="All of its star's energy" color="#C9601A" bg="rgba(251,243,223,0.95)" size={30} />
          </KineticWrapper>
        </DepthLayer>
      </TactileStage>
      {plateO > 0 ? (
        <div style={{ position: "absolute", inset: 0, opacity: plateO }}>
          <Freeze frame={P3.S09.duration - 1}>
            <S09TheBiggerItGlows />
          </Freeze>
        </div>
      ) : null}
    </>
  );
};

const DESK4_GLOW_Y = 640;
/** The drawn star on the page when the dive starts. */
export const S10_STAR_FOCUS = { x: SK.star.x / 1920, y: SK.star.y / 1080 };
