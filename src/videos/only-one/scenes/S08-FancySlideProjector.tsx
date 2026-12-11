/**
 * S08 · A Really Fancy Slide Projector (global 4530–5258, offset 4530) — Part 2's last scene.
 * Out of S07's die: "Dozens of layers, stacked like the floors of a skyscraper": layer slabs drop onto the die
 * one after another, faster and faster; their sides are lit like rows of office windows; the top narrows in
 * set-backs and a spire with a red beacon tops it off as a dusk skyline rises behind.
 * Then the camera pulls back: that whole picture was a slide, thrown onto the amber bay's wall by the vintage
 * carousel projector she is holding in her clean-room suit. "So it's basically a really fancy slide projector?"
 * Narrator: "Basically." (a beat; her pleased nod) "Just a few billion times more precise." The camera widens
 * to the real machine beside her; its beam blazes; a tag sets the scale.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, ContactShadow, useCharacterDrive, springAt, springTrack, breathe, rand, mix, shade } from "../../../components/hybrid-kit";
import { SUIT, CleanroomHood, Gloves, joints } from "../props/lead";
import { FocusLayer, Pill } from "../props/camera";
import { Bokeh, Grade, SVG, Motes, FONT, Flare } from "../props/cine";
import { EuvMachine, FloorReflection } from "../props/machine";
import { BayRoom, SlideProjector, PROJ_LENS_TIP, BAY_AMBER, BAY_KEY } from "../props/bay";
import { PatternShapes } from "../props/litho";
import { TYPE } from "../props/evidence";
import { P2, W2 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const FLOOR = 900;
const VP = { x: 1180, y: 470 };
const RECT = { x: 1210, y: 232, w: 690, h: 690 * (1080 / 1920) };
const RC = { x: RECT.x + RECT.w / 2, y: RECT.y + RECT.h / 2 };
const HER = { x: 1100, y: 1010, h: 560 };
const MACH = { x: -430, s: 0.95 };

export const S08FancySlideProjector: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P2.S08.offset;
  const L = (g: number) => g - o;
  const t = frame;

  // pull back from the slide to the bay, then widen to the machine
  const PULL = L(W2.skyscraperEnd) - 22;
  const WIDE = L(W2.just) - 4;
  const z0 = 1920 / RECT.w;
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: z0, c: 1, tx: 960, ty: 540 } },
    { frame: PULL, value: { z: 1.0, c: 0, tx: 960, ty: 540 }, preset: "TACTILE_WEIGHT" },
    { frame: WIDE, value: { z: 0.8, c: 1, tx: 1490, ty: 430 }, preset: "TACTILE_WEIGHT" },
  ]);
  const zoom = cam.z * (frame > PULL + 40 ? 1 + 0.003 * breathe(frame, fps, 4, "s08") : 1);
  const focus = RC;
  const to = { x: cam.tx, y: cam.ty };
  /** 0 = pure slide filling the frame, 1 = a projected image on the wall */
  const proj = interpolate(frame, [PULL, PULL + 26], [0, 1], clamp);

  // her
  // her pose keys; while she talks the rig adds gestures, but her hands stay on the projector (arms held)
  const KEYS = [
    { frame: 0, pose: { lean: 2, headTilt: 6, headTurn: 0.3, brow: 0.4, browAngle: 0.1, eyeOpen: 1.05, smile: 0.45, armL: 14, foreL: 124, armR: 18, foreR: 118 } },
    { frame: L(W2.herSo) - 6, pose: { lean: 4, headTilt: 8, headTurn: 0.35, brow: 0.7, browAngle: 0.25, eyeOpen: 1.15, smile: 0.5, armL: 14, foreL: 124, armR: 18, foreR: 118 } },
    { frame: L(W2.herFancy) - 4, pose: { lean: 6, headTilt: 10, headTurn: 0.35, brow: 0.9, browAngle: 0.3, eyeOpen: 1.2, smile: 0.7, armL: 26, foreL: 120, armR: 30, foreR: 114 } },
    { frame: L(W2.herEnd) + 4, pose: { lean: 3, headTilt: 12, headTurn: 0.3, brow: 0.8, browAngle: 0.35, eyeOpen: 1.15, smile: 0.6, armL: 16, foreL: 124, armR: 20, foreR: 118 } },
    { frame: L(W2.basically) + 4, pose: { lean: 1, headTilt: -4, headTurn: 0.3, brow: 0.5, browAngle: -0.1, eyeOpen: 1.0, smile: 0.85, armL: 14, foreL: 124, armR: 18, foreR: 118 } },
    { frame: L(W2.few) - 6, pose: { lean: -3, headTilt: -6, headTurn: -0.4, brow: 1, browAngle: 0.45, eyeOpen: 1.32, smile: 0.1, jaw: 0.25, armL: 12, foreL: 126, armR: 16, foreR: 120, shrug: 0.3 } },
  ];
  const driven = useCharacterDrive("viewer", KEYS, o);
  const held = springTrack(frame, fps, KEYS.map((k) => ({ frame: k.frame, value: { armL: k.pose.armL, foreL: k.pose.foreL, armR: k.pose.armR, foreR: k.pose.foreR }, preset: "SNAPPY_POP" as const })));
  const drive = { ...driven, pose: { ...driven.pose, ...held } };
  const pts = joints(drive.pose, HER.x, HER.y, HER.h);
  const hands = { x: (pts.handL.x + pts.handR.x) / 2, y: (pts.handL.y + pts.handR.y) / 2 };
  const projS = HER.h / 900;
  const projAt = { x: hands.x + 30 * projS, y: hands.y - 30 * projS };
  const projRot = -6 - (drive.pose.armR - 18) * 0.25;
  const a = (projRot * Math.PI) / 180;
  const tip = { x: projAt.x + (PROJ_LENS_TIP.x * Math.cos(a) - PROJ_LENS_TIP.y * Math.sin(a)) * projS, y: projAt.y + (PROJ_LENS_TIP.x * Math.sin(a) + PROJ_LENS_TIP.y * Math.cos(a)) * projS };
  const flickerLamp = 0.92 + 0.08 * Math.sin(t * 1.7) * Math.sin(t * 0.43);

  // the "few billion" beat: the machine's beam blazes
  const blaze = springAt(frame, fps, "SNAPPY_POP", L(W2.billion) - 4);
  const mGlow = 1 + 0.9 * Math.min(1, blaze);
  const winX = MACH.x + (410 + 400) * MACH.s, winY = FLOOR - 385 * MACH.s;

  return (
    <TactileStage mode="dayBloom" baseColor="#2A1408" palette={{ shadow: "#2A0E2A", accents: [BAY_AMBER, "#B46BFF", "#5BE0FF"] }} vignette={0.5} grain={0.05}>
      <DepthLayer depth="farSky">
        <FocusLayer zoom={zoom} focus={focus} carry={cam.c} to={to} p={1}>
          <BayRoom vp={VP} floorY={FLOOR} id="s08bay" />
          {/* the projected slide on the wall (a dark matte service panel makes it read) */}
          <div style={{ position: "absolute", left: RECT.x - 40, top: RECT.y - 34, width: RECT.w + 80, height: RECT.h + 68, borderRadius: 10, background: "linear-gradient(180deg, #3A2414, #241408)", boxShadow: "inset 0 0 0 4px #6A4220, 0 10px 30px rgba(40,16,4,0.5)" }} />
          <div style={{ position: "absolute", left: RECT.x, top: RECT.y, width: RECT.w, height: RECT.h, background: `rgba(0,0,0,${1 - proj})` }} />
          <div style={{ position: "absolute", left: RECT.x, top: RECT.y, width: RECT.w, height: RECT.h, overflow: "hidden", mixBlendMode: "screen", borderRadius: 6 * proj }}>
            <div style={{ width: 1920, height: 1080, transform: `scale(${RECT.w / 1920})`, transformOrigin: "0 0", filter: proj > 0 ? `sepia(${0.25 * proj}) blur(${0.8 * proj}px)` : undefined, opacity: 1 - proj * (1 - flickerLamp) }}>
              <SlideWorld frame={frame} fps={fps} L={L} />
            </div>
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 75% 75% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)", opacity: proj }} />
          </div>
          {/* projector beam (lens → the four corners), dust in it */}
          {proj > 0 ? (
            <svg width={1920} height={1080} style={{ ...SVG, mixBlendMode: "screen" }} opacity={proj}>
              <defs>
                <linearGradient id="s08-beam" gradientUnits="userSpaceOnUse" x1={tip.x} y1={tip.y} x2={RC.x} y2={RC.y}>
                  <stop offset="0" stopColor="#FFF4D8" stopOpacity={0.55} />
                  <stop offset="1" stopColor="#FFE6A8" stopOpacity={0.08} />
                </linearGradient>
                <filter id="s08-bs"><feGaussianBlur stdDeviation={5} /></filter>
              </defs>
              <path d={`M ${tip.x} ${tip.y - 4} L ${RECT.x} ${RECT.y} L ${RECT.x + RECT.w * 0.06} ${RECT.y + RECT.h} Z`} fill="url(#s08-beam)" filter="url(#s08-bs)" />
              <path d={`M ${tip.x} ${tip.y - 4} L ${RECT.x} ${RECT.y} L ${RECT.x + RECT.w} ${RECT.y} L ${RECT.x + RECT.w} ${RECT.y + RECT.h} L ${RECT.x} ${RECT.y + RECT.h} L ${tip.x} ${tip.y + 4} Z`} fill="url(#s08-beam)" opacity={0.5} filter="url(#s08-bs)" />
              <circle cx={tip.x} cy={tip.y} r={22} fill="#FFF4D8" opacity={0.7 * flickerLamp} />
            </svg>
          ) : null}
          {proj > 0 ? <Motes seed="s08beam" n={30} color="#FFFFFF" t={t} area={{ x: tip.x, y: RECT.y, w: RECT.x + RECT.w - tip.x, h: RECT.h + 120 }} size={2} opacity={0.55 * proj} /> : null}
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="background">
        <FocusLayer zoom={zoom} focus={focus} carry={cam.c} to={to} p={1}>
          <svg width={1920} height={1080} style={SVG}>
            <FloorReflection y={FLOOR} id="s08m" opacity={0.28} fade={220}>
              <EuvMachine x={MACH.x} y={FLOOR} s={MACH.s} t={t} keyLight={BAY_KEY} ambient={BAY_AMBER} vpScreen={VP} glow={mGlow} id="s08m-r" />
            </FloorReflection>
            <EuvMachine x={MACH.x} y={FLOOR} s={MACH.s} t={t} keyLight={BAY_KEY} ambient={BAY_AMBER} vpScreen={VP} glow={mGlow} id="s08m" />
          </svg>
          {blaze > 0.02 ? <Flare x={winX} y={winY} color="#B46BFF" size={0.8 * Math.min(1, blaze)} streak={900} opacity={0.55 * Math.min(1, blaze)} ghosts={false} /> : null}
          <Motes seed="s08m" n={60} color="#FFF1C8" t={t} area={{ x: -400, y: 60, w: 2700, h: 860 }} size={2.4} opacity={0.5} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="subject">
        <FocusLayer zoom={zoom} focus={focus} carry={cam.c} to={to} p={1}>
          {/* her, in her suit, holding the projector */}
          <ContactShadow x={HER.x} y={HER.y} width={200} color="#1A0806" />
          <ExperiencerCharacter id="viewer" x={HER.x} y={HER.y} height={HER.h} look={SUIT} rim="#B46BFF" drive={drive} lookAt={frame > L(W2.few) - 10 ? { x: -0.8, y: -0.3 } : { x: 0.7, y: -0.35 }} timelineOffset={o} />
          <svg width={1920} height={1080} style={SVG}>
            <CleanroomHood head={pts.head} headR={pts.headR} tilt={pts.tilt} neck={pts.neck} keyLight={BAY_KEY} />
            <SlideProjector x={projAt.x} y={projAt.y} s={projS} rot={projRot} lamp={proj > 0 ? flickerLamp : 0.2} tray={frame > L(W2.basically) - 2 ? Math.min(1, (frame - L(W2.basically) + 2) / 6) * 0.35 : 0} />
            <Gloves hands={[pts.handL, pts.handR]} r={pts.headR * 0.3} />
          </svg>
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="foreground">
        {proj > 0.5 ? (
          <Pill frame={frame} fps={fps} at={L(W2.billion) - 2} x={600} y={170} size={50} color="#E9C4FF" bg="rgba(26,10,40,0.82)">
            a few billion × more precise
          </Pill>
        ) : null}
        <Bokeh seed="s08fg" n={6} colors={[BAY_AMBER, BAY_KEY]} rMin={50} rMax={110} area={{ x: -100, y: 880, w: 2100, h: 260 }} opacity={0.24 * proj} blur={12} />
        <Grade shadows="#3A0E4A" highlights="#FFE6A8" strength={0.4} />
      </DepthLayer>
    </TactileStage>
  );
};

// ─── the slide: dozens of layers stacking into a skyscraper ───────────────────
const B = { x: 960, y: 800 };
const N = 44;
const C30 = 0.866;
const TH = (i: number) => (i === 0 ? 30 : 12);
const HALF = (i: number) => (i === 0 ? 190 : i < 22 ? 170 : i < 33 ? 148 : i < 40 ? 118 : 88);
const LAYER_COL = (i: number) => (i === 0 ? "#8C9AB8" : i < 4 ? "#7A4AD8" : i % 2 ? "#D89A3A" : "#4FB8D8");
const H0 = (() => {
  const h: number[] = [0];
  for (let i = 1; i <= N; i++) h.push(h[i - 1] + TH(i - 1));
  return h;
})();

export const SlideWorld: React.FC<{ frame: number; fps: number; L: (g: number) => number }> = ({ frame, fps, L }) => {
  const first = L(W2.dozens) - 6;
  const last = L(W2.skyscraper) - 10;
  const landAt = (i: number) => (i === 0 ? -999 : first + (last - first) * Math.pow((i - 1) / (N - 1), 0.72));
  const shown = Array.from({ length: N }, (_, i) => i).filter((i) => frame >= landAt(i));
  const top = shown.length ? shown[shown.length - 1] : 0;
  const spire = springAt(frame, fps, "HEAVY_SLAM", L(W2.skyscraper) - 2);
  const sky = interpolate(frame, [L(W2.floors), L(W2.skyscraper) + 10], [0, 1], clamp);
  const stackTop = H0[top] + TH(top);
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 2.1, fy: B.y - 30 - 190 * 0 } },
    { frame: first + 4, value: { z: 1.55, fy: B.y - 120 }, preset: "TACTILE_WEIGHT" },
    { frame: (first + last) / 2, value: { z: 1.1, fy: B.y - 260 }, preset: "TACTILE_WEIGHT" },
    { frame: last - 10, value: { z: 0.9, fy: B.y - 330 }, preset: "TACTILE_WEIGHT" },
  ]);
  const iso = (u: number, v: number, h: number) => ({ x: B.x + (u - v) * C30, y: B.y + (u + v) * 0.5 - h });

  const slab = (i: number) => {
    const p = springAt(frame, fps, "SNAPPY_POP", landAt(i));
    const drop = i === 0 ? 0 : (1 - Math.min(1, p)) * 90;
    const a = HALF(i), h0 = H0[i] + drop, h1 = h0 + TH(i);
    const col = LAYER_COL(i);
    const L0 = iso(-a, a, h0), F0 = iso(a, a, h0), R0 = iso(a, -a, h0);
    const L1 = iso(-a, a, h1), F1 = iso(a, a, h1), R1 = iso(a, -a, h1), K1 = iso(-a, -a, h1);
    const fresh = Math.max(0, 1 - (frame - landAt(i)) / 16);
    const windows = i > 3 && TH(i) >= 12 ? 9 : 0;
    const win = (A: { x: number; y: number }, Bp: { x: number; y: number }, side: number) =>
      Array.from({ length: windows }, (_, k) => {
        const s0 = (k + 0.25) / windows, s1 = (k + 0.75) / windows;
        const p0 = { x: A.x + (Bp.x - A.x) * s0, y: A.y + (Bp.y - A.y) * s0 };
        const p1 = { x: A.x + (Bp.x - A.x) * s1, y: A.y + (Bp.y - A.y) * s1 };
        const lit = rand(`w${i}-${side}-${k}`) > 0.35 && frame > landAt(i) + 4 + rand(`wd${i}-${side}-${k}`) * 20;
        return <path key={`${side}${k}`} d={`M ${p0.x} ${p0.y + 3} L ${p1.x} ${p1.y + 3} L ${p1.x} ${p1.y + 9} L ${p0.x} ${p0.y + 9} Z`} fill={lit ? "#FFE9A8" : shade(col, 0.45)} opacity={lit ? 0.95 : 0.6} />;
      });
    return (
      <g key={i} opacity={i === 0 ? 1 : Math.min(1, p * 3)}>
        <path d={`M ${L1.x} ${L1.y} L ${F1.x} ${F1.y} L ${F0.x} ${F0.y} L ${L0.x} ${L0.y} Z`} fill={shade(col, 0.18)} />
        <path d={`M ${F1.x} ${F1.y} L ${R1.x} ${R1.y} L ${R0.x} ${R0.y} L ${F0.x} ${F0.y} Z`} fill={shade(col, 0.38)} />
        {win(L1, F1, 0)}
        {win(F1, R1, 1)}
        <path d={`M ${K1.x} ${K1.y} L ${R1.x} ${R1.y} L ${F1.x} ${F1.y} L ${L1.x} ${L1.y} Z`} fill={mix(col, "#FFFFFF", 0.15 + 0.6 * fresh)} />
        <path d={`M ${L1.x} ${L1.y} L ${F1.x} ${F1.y} L ${R1.x} ${R1.y}`} fill="none" stroke="#FFFFFF" strokeOpacity={0.35} strokeWidth={2} />
        {i === top ? (
          <g transform={`matrix(${C30 * (2 * a) / 1000} ${0.5 * (2 * a) / 1000} ${-C30 * (2 * a) / 1000} ${0.5 * (2 * a) / 1000} ${K1.x} ${K1.y})`}>
            <PatternShapes fill={i === 0 ? "#FFC24A" : mix(col, "#FFFFFF", 0.45)} opacity={0.85} />
          </g>
        ) : null}
      </g>
    );
  };

  const topP = iso(0, 0, stackTop);
  const spireH = 150 * Math.min(1.08, spire);
  const beacon = Math.floor(frame / 18) % 2 ? 1 : 0.25;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #120A30 0%, #2A1450 50%, #6A3060 80%, #C8783A 100%)", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `translate(${960 - B.x}px, ${540 - cam.fy}px) scale(${cam.z})`, transformOrigin: `${B.x}px ${cam.fy}px` }}>
        <svg width={1920} height={1080} style={SVG}>
          {/* stars */}
          {Array.from({ length: 50 }, (_, i) => <circle key={i} cx={rand(`ss${i}`, -400, 2300)} cy={rand(`sy${i}`, -500, 500)} r={rand(`sr${i}`, 1, 2.6)} fill="#FFFFFF" opacity={0.25 + 0.5 * sky} />)}
          {/* dusk skyline rising behind the base */}
          <g opacity={sky} transform={`translate(0 ${(1 - sky) * 120})`}>
            {Array.from({ length: 22 }, (_, i) => {
              const w = rand(`bw${i}`, 60, 130), h = rand(`bh${i}`, 80, 300);
              const x = -500 + i * 140 + rand(`bx${i}`, 0, 40);
              if (Math.abs(x + w / 2 - B.x) < 330) return null;
              return (
                <g key={i}>
                  <rect x={x} y={B.y + 120 - h} width={w} height={h + 200} fill="#1A0E2A" />
                  {Array.from({ length: Math.floor(h / 30) }, (_, r) => <rect key={r} x={x + 10} y={B.y + 130 - h + r * 30} width={w - 20} height={6} fill="#FFC77A" opacity={rand(`bl${i}-${r}`) > 0.5 ? 0.5 : 0.08} />)}
                </g>
              );
            })}
            <rect x={-600} y={B.y + 120} width={3200} height={600} fill="#120820" />
          </g>
          {/* the die, then the layers */}
          {Array.from({ length: N }, (_, i) => i).filter((i) => i === 0 || frame >= landAt(i) - 1).map((i) => slab(i))}
          {/* spire + beacon on "skyscraper" */}
          {spire > 0.01 ? (
            <g>
              <path d={`M ${topP.x - 10} ${topP.y} L ${topP.x + 10} ${topP.y} L ${topP.x + 2} ${topP.y - spireH} L ${topP.x - 2} ${topP.y - spireH} Z`} fill="#D8DCEA" />
              <circle cx={topP.x} cy={topP.y - spireH} r={9} fill="#FF3A3A" opacity={beacon} />
              <circle cx={topP.x} cy={topP.y - spireH} r={26} fill="#FF3A3A" opacity={0.3 * beacon} />
            </g>
          ) : null}
        </svg>
      </AbsoluteFill>
      {/* layer counter (part of the slide) */}
      {top > 0 ? (
        <div style={{ position: "absolute", left: 80, top: 70, fontFamily: TYPE, fontWeight: 700, fontSize: 40, letterSpacing: 4, color: "#FFE9A8", textShadow: "0 0 18px rgba(255,194,74,0.6)" }}>
          LAYER {String(top).padStart(2, "0")}
        </div>
      ) : null}
      <div style={{ position: "absolute", right: 80, top: 70, fontFamily: FONT, fontWeight: 900, fontSize: 44, color: "#FFFFFF", opacity: interpolate(frame, [L(W2.skyscraper), L(W2.skyscraper) + 12], [0, 0.9], clamp) }}>
        one chip · dozens of layers
      </div>
    </AbsoluteFill>
  );
};
