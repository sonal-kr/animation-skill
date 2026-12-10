/**
 * S68 · Forty Minutes Blind (global 42977–43433, offset 42977)
 * dayBloom (bright, after a whole video of night: the blackouts land hardest on a bright sky) · out of her eye (zDive)
 * into a giant stylised eye — her peach skin, auburn brow — looking up at a daytime sky (sun, clouds, a bird, a plane).
 * "your own eyes go blind": the eye darts between things in the sky; during every dart the sky behind it drops to
 * black for a few frames and a BLIND tag flicks on (darts ≥ 0.6 s apart, never a strobe).
 * "for about forty minutes every single day": a 24-hour day dial — each dart drops a thin black tick on the ring, then
 * many more rain in and sweep together into one black ≈ 40 min wedge while a sun runs once round the ring.
 * "and you never notice": one more dart and the sky stays bright — no black — and a "?" pops over the eye.
 * Exit: matchMorph(the iris → the next-video frame) → S69.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { TactileStage, DepthLayer, Glow, springTrack, springAt, breathe, rand } from "../../../components/hybrid-kit";
import { FONT } from "../props/space";
import { BigEye, circlePath } from "../props/wow";
import { P17, W17 } from "../cues";

const o = P17.S68.offset;
const L = (g: number) => g - o;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const C = (p: number, wx: number, wy: number) => {
  const s = Math.exp(0.9 * p);
  return { x: s * (wx - 960), y: s * (wy - 540), push: p };
};
const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

const EYE = { x: 960, y: 700, s: 1.15 };
/** the darts: when, and where the iris lands (eye px) */
const DARTS = [
  { at: L(W17.own) - 4, g: { x: -170, y: -50 }, dark: true },
  { at: L(W17.blind) - 4, g: { x: 150, y: -70 }, dark: true },
  { at: L(W17.about) + 2, g: { x: -40, y: -95 }, dark: true },
  { at: L(W17.every) - 2, g: { x: 190, y: -30 }, dark: true },
  { at: L(W17.never) - 2, g: { x: -120, y: -80 }, dark: false },
  { at: L(W17.noticeEnd) - 4, g: { x: 0, y: -40 }, dark: false },
];
const DART_LEN = 7; // frames the sky is black for each dart (exaggerated from ~3)
/** sky things the eye jumps between (world) */
const SIGHTS = [
  { kind: "bird", x: 520, y: 210 },
  { kind: "plane", x: 1430, y: 150 },
  { kind: "cloud", x: 860, y: 110 },
  { kind: "sun", x: 1620, y: 300 },
];
const CAM_END = C(0.05, 960, 580);
/** the iris on screen at the end (morph source into S69) */
export const S68_IRIS_PATH = (() => {
  const s = Math.exp(0.9 * CAM_END.push);
  const g = DARTS[DARTS.length - 1].g;
  const wx = EYE.x + g.x * EYE.s, wy = EYE.y + g.y * EYE.s;
  return circlePath(960 - CAM_END.x + s * (wx - 960), 540 - CAM_END.y + s * (wy - 540), 150 * EYE.s * s);
})();

/** the day dial (overlay, screen coords) */
const DIAL = { x: 1640, y: 250, r: 150 };
const TICKS = Array.from({ length: 34 }, (_, i) => ({ a: rand(`s68t${i}`, 0, 360), at: i < 4 ? DARTS[i].at : L(W17.forty) - 10 + i * 2.2 }));
const WEDGE_DEG = 10; // 40 min of 24 h

export const S68FortyMinutesBlind: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = (a: number, b: number, ease = Easing.inOut(Easing.quad)) => interpolate(frame, [a, b], [0, 1], { ...clamp, easing: ease });

  const gaze = springTrack(frame, fps, [
    { frame: 0, value: { x: 0, y: -40 } },
    ...DARTS.map((d) => ({ frame: d.at, value: d.g, preset: "SNAPPY_POP" as const })),
  ]);
  const dark = DARTS.reduce((m, d) => {
    if (!d.dark) return m;
    const t = frame - d.at;
    const v = t < 0 || t > DART_LEN + 4 ? 0 : t < 2 ? t / 2 : t < DART_LEN ? 1 : 1 - (t - DART_LEN) / 4;
    return Math.max(m, v);
  }, 0);
  const blinkAt = L(W17.notice) + 4;
  const blink = interpolate(frame, [blinkAt, blinkAt + 4, blinkAt + 10], [1, 0.08, 1], clamp);
  const open = Math.min(1, prog(0, 14, Easing.out(Easing.cubic)) * 0.4 + 0.6) * blink;

  const cam = springTrack(frame, fps, [
    { frame: 0, value: C(0.55, 960, 660) },
    { frame: 8, value: C(0.12, 960, 600), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W17.about) - 10, value: C(-0.02, 1000, 560), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W17.and2) - 10, value: CAM_END, preset: "TACTILE_WEIGHT" as const },
  ]);

  const dialIn = Math.min(1.05, springAt(frame, fps, "SNAPPY_POP", DARTS[0].at - 4));
  const gather = prog(L(W17.every) + 6, L(W17.dayEnd) + 4, Easing.inOut(Easing.cubic));
  const sunRun = prog(L(W17.every) - 6, L(W17.dayEnd) + 10, Easing.inOut(Easing.sin));
  const min40 = Math.min(1.06, springAt(frame, fps, "HEAVY_SLAM", L(W17.forty) - 4));
  const counter = Math.round(40 * prog(L(W17.forty) - 6, L(W17.minutes) + 10, Easing.out(Easing.cubic)));
  const q = Math.min(1.08, springAt(frame, fps, "ELASTIC_SQUASH", L(W17.notice) - 6));
  const dialOut = prog(L(W17.noticeEnd) - 6, L(W17.noticeEnd) + 8);

  return (
    <TactileStage mode="dayBloom" camera={{ ...cam, roll: 0.2 * breathe(frame, fps, 8, "s68roll") }} baseColor="#BFE4FF" palette={{ shadow: "#5A7AA8", accents: ["#FFB43A", "#3A1A10", "#B3A4F5"] }} vignette={0.25}>
      <DepthLayer depth="background" parallax={0.45}>
        <svg width={1920} height={1080} style={SVG}>
          <defs>
            <linearGradient id="s68-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#5AAEF2" />
              <stop offset="0.6" stopColor="#A8DCFF" />
              <stop offset="1" stopColor="#FFF0D8" />
            </linearGradient>
          </defs>
          <rect x={-1200} y={-900} width={4320} height={2900} fill="url(#s68-sky)" />
          {Array.from({ length: 7 }, (_, i) => {
            const x = rand(`s68cx${i}`, -400, 2300) + frame * 0.25 * (1 + (i % 3));
            const y = rand(`s68cy${i}`, 40, 520);
            const s = rand(`s68cs${i}`, 0.6, 1.3);
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${s})`} opacity={0.9}>
                <ellipse cx={0} cy={0} rx={120} ry={40} fill="#FFFFFF" />
                <ellipse cx={-50} cy={-26} rx={60} ry={44} fill="#FFFFFF" />
                <ellipse cx={40} cy={-34} rx={70} ry={52} fill="#FFFFFF" />
                <ellipse cx={0} cy={18} rx={120} ry={18} fill="#DCEBFA" />
              </g>
            );
          })}
        </svg>
      </DepthLayer>
      <DepthLayer depth="midground" parallax={0.7}>
        <svg width={1920} height={1080} style={SVG}>
          {/* the things in the sky the eye jumps between */}
          {SIGHTS.map((t, i) => {
            if (t.kind === "sun") return <g key={i}><circle cx={t.x} cy={t.y} r={70} fill="#FFE36A" /><circle cx={t.x} cy={t.y} r={110} fill="#FFE36A" opacity={0.25} /></g>;
            if (t.kind === "bird") {
              const flap = Math.sin(frame / 5) * 14;
              const x = t.x + frame * 0.6;
              return <path key={i} d={`M ${x - 40} ${t.y - flap} Q ${x - 20} ${t.y - 20} ${x} ${t.y} Q ${x + 20} ${t.y - 20} ${x + 40} ${t.y - flap}`} stroke="#2A2A40" strokeWidth={7} fill="none" strokeLinecap="round" />;
            }
            if (t.kind === "plane") {
              const x = t.x - frame * 0.9;
              return (
                <g key={i} transform={`translate(${x} ${t.y}) rotate(-6)`}>
                  <path d="M 200 0 L 700 0" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.7} />
                  <path d="M -60 0 Q -60 -14 -40 -14 L 70 -14 Q 90 -14 90 0 Q 90 14 70 14 L -40 14 Q -60 14 -60 0 Z" fill="#F2EEFF" />
                  <path d="M 0 0 L 40 -60 L 60 -60 L 40 0 Z" fill="#B3A4F5" />
                  <path d="M 60 -10 L 86 -44 L 98 -44 L 90 -8 Z" fill="#B3A4F5" />
                </g>
              );
            }
            return null;
          })}
        </svg>
        {/* the sky drops to black during each dart */}
        {dark > 0.01 ? <div style={{ position: "absolute", left: -1400, top: -1000, width: 4800, height: 3200, background: "#0A0A1C", opacity: 0.9 * dark }} /> : null}
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <svg width={1920} height={1080} style={SVG}>
          <BigEye x={EYE.x} y={EYE.y} s={EYE.s} gaze={gaze} open={open} frame={frame} id="s68eye" />
        </svg>
        <Glow x={EYE.x + gaze.x * EYE.s - 60} y={EYE.y + gaze.y * EYE.s - 64} radius={40} color="#FFFFFF" core="#FFFFFF" intensity={0.25} halo={1.5} />
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        {/* BLIND flicks on during the dark darts */}
        {dark > 0.3 ? (
          <div style={{ position: "absolute", left: 960, top: 150, transform: `translate(-50%, -50%) scale(${0.9 + 0.1 * dark})`, fontFamily: FONT, fontWeight: 900, fontSize: 70, letterSpacing: "0.2em", color: "#F2EEFF", padding: "6px 30px", borderRadius: 18, border: "5px solid #F2EEFF" }}>BLIND</div>
        ) : null}
        {/* the day dial */}
        {dialIn > 0.01 && dialOut < 0.99 ? (
          <svg width={1920} height={1080} style={{ ...SVG, opacity: 1 - dialOut }}>
            <g transform={`translate(${DIAL.x} ${DIAL.y}) scale(${dialIn})`}>
              <circle r={DIAL.r + 26} fill="rgba(255,255,255,0.9)" stroke="#3A5A8A" strokeWidth={5} />
              {/* day half / night half */}
              <path d={`M 0 ${-DIAL.r} A ${DIAL.r} ${DIAL.r} 0 0 1 0 ${DIAL.r}`} fill="none" stroke="#FFD23A" strokeWidth={22} opacity={0.55} />
              <path d={`M 0 ${DIAL.r} A ${DIAL.r} ${DIAL.r} 0 0 1 0 ${-DIAL.r}`} fill="none" stroke="#3A3A7A" strokeWidth={22} opacity={0.45} />
              {Array.from({ length: 24 }, (_, h) => {
                const a = (h / 24) * Math.PI * 2 - Math.PI / 2;
                return <line key={h} x1={Math.cos(a) * (DIAL.r - 30)} y1={Math.sin(a) * (DIAL.r - 30)} x2={Math.cos(a) * (DIAL.r - (h % 6 ? 38 : 46))} y2={Math.sin(a) * (DIAL.r - (h % 6 ? 38 : 46))} stroke="#3A5A8A" strokeWidth={h % 6 ? 3 : 5} />;
              })}
              <text x={0} y={-DIAL.r + 70} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} fill="#3A5A8A">24 h</text>
              {/* black ticks: one per dart, then the rest of the day's, sweeping into one wedge */}
              {TICKS.map((t, i) => {
                if (frame < t.at) return null;
                const target = -WEDGE_DEG / 2 + (i / (TICKS.length - 1)) * WEDGE_DEG;
                const deg = t.a + (target - t.a) * gather - 90;
                const a = (deg * Math.PI) / 180;
                return <line key={i} x1={Math.cos(a) * (DIAL.r - 11)} y1={Math.sin(a) * (DIAL.r - 11)} x2={Math.cos(a) * (DIAL.r + 11)} y2={Math.sin(a) * (DIAL.r + 11)} stroke="#0A0A1C" strokeWidth={3 + 2 * gather} />;
              })}
              {/* the sun runs once round the ring: every single day */}
              {sunRun > 0 && sunRun < 1 ? (
                <circle cx={Math.cos(sunRun * Math.PI * 2 - Math.PI / 2) * (DIAL.r + 40)} cy={Math.sin(sunRun * Math.PI * 2 - Math.PI / 2) * (DIAL.r + 40)} r={16} fill="#FFB43A" stroke="#FFFFFF" strokeWidth={4} />
              ) : null}
              {/* the counter */}
              <text x={0} y={18} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={min40 > 0.01 ? 64 * Math.max(0.6, Math.min(1, min40)) : 40} fill="#0A0A1C" style={{ fontVariantNumeric: "tabular-nums" }}>
                {counter > 0 ? `≈ ${counter}` : "0"}
              </text>
              <text x={0} y={56} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill="#3A5A8A">min blind</text>
            </g>
          </svg>
        ) : null}
        {/* never notice: a "?" over the eye */}
        {q > 0.01 ? (
          <div style={{ position: "absolute", left: 1290, top: 430, transform: `translate(-50%, -50%) scale(${q})`, width: 120, height: 120, borderRadius: 60, background: "#B3A4F5", border: "6px solid #FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 900, fontSize: 78, color: "#FFFFFF", boxShadow: "0 10px 0 rgba(58,90,138,0.35)" }}>?</div>
        ) : null}
      </DepthLayer>
    </TactileStage>
  );
};
