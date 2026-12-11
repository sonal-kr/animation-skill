/**
 * S21 · A Star, For a Moment (global 12540–13994, offset 12540) — IMAGINATION, back in the vessel at her scale.
 * The zDive opens on S18's set: the pancake at centre, eyes wide, the collector's red curve at left, the next drops
 * queued above, the red wall still rolling in. "You're blasted": the wall slams through her, white-out, shake; she
 * puffs up round and turns into a violet-white plasma ball (look-sheet frame 4), her face glowing inside it; the
 * chamber is lit violet by her now. "into plasma": PLASMA. "over 200,000 degrees": a temperature card counts up.
 * "roughly 40 times hotter than the surface of the Sun": Sun's surface = 1 orange segment, you = 40 violet, ×40.
 * "I'm… a star?" (her line, lip-sync): push onto her face, wonder → delight. "For a moment, yes.": a ring around her
 * starts to drain; she beams; a split second of "uh-oh" before "explode": she bursts (shock ring, tin sparks).
 * "you glow with exactly the light we need": wavy rays of every colour radiate; on "exactly" all but the violet
 * 13.5 nm ones fade grey; on "light we need" the collector gathers them into a cone to a bright focus at right.
 * "Thirteen and a half nanometers": one wave magnified with a bracket, 13.5 nm (S12's look). "Then you're gone.":
 * the glow dies, a dashed outline of her fades. "And the next droplet is already on its way.": the queue slides
 * down, the next drop falls into her spot, opens its eyes, glances nervously at the collector → matchMorph.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack, blinkAt, useSpeech, rgba, mix } from "../../../components/hybrid-kit";
import { FocusLayer, Pill } from "../props/camera";
import { Bokeh, Grade, Motes, SVG, Flare } from "../props/cine";
import { TinDroplet, type DropFace } from "../props/droplet";
import { MainPulseWall, CollectorCurve, LASER } from "../props/vessel";
import { ThermoCard, SunCompare, MomentRing, Burst, SpectrumRays, CollectedCone, NextDrops, VIOLET } from "../props/plasma";
import { WaveRibbon, HBracket } from "../props/printshop";
import { P6, W6 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const C = { x: 960, y: 560 };
const R = 118;
const IF = { x: 1820, y: 560 };
/** end frame: the new drop at screen (960, 540), zoom 1.6 */
export const S21_END_ZOOM = 1.6;
export const S21_DROP_PATH = (() => {
  const r = R * 0.92 * S21_END_ZOOM, n = 64;
  const pts = Array.from({ length: n }, (_, i) => [960 + Math.cos((i / n) * Math.PI * 2) * r, 540 + Math.sin((i / n) * Math.PI * 2) * r]);
  return `M ${pts.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join(" L ")} Z`;
})();

export const S21AStarForAMoment: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P6.S21.offset;
  const L = (g: number) => g - o;
  const t = frame;

  // ── the hit ──
  const HIT = L(W6.youre) - 3;
  const front = frame < HIT ? interpolate(frame, [0, HIT], [430, C.x - R * 1.75 + 30], clamp) : interpolate(frame, [HIT, HIT + 18], [C.x - R * 1.75 + 30, 2700], clamp);
  const wallO = frame < HIT ? 1 : interpolate(frame, [HIT + 4, HIT + 40], [1, 0], clamp);
  const white = frame >= HIT ? Math.exp(-(frame - HIT) / 12) : 0;
  const quake = frame >= HIT ? Math.exp(-(frame - HIT) / 14) : 0;
  const shakeX = quake * 22 * Math.sin(frame * 2.9), shakeY = quake * 16 * Math.cos(frame * 3.7);
  const red = frame < HIT ? 0.9 : interpolate(frame, [HIT, HIT + 50], [0.9, 0], clamp);

  // ── the star ──
  const EXP = L(W6.explode) - 2;
  const plasma = Math.min(1, springAt(frame, fps, "SNAPPY_POP", HIT));
  const puff = springAt(frame, fps, "ELASTIC_SQUASH", HIT);
  const squash = frame < HIT ? 1 : Math.max(-0.08, 1 - puff);
  const burstB = frame >= EXP ? Math.min(1, (frame - EXP) / 46) : 0;
  const ballO = frame < EXP ? 1 : interpolate(frame, [EXP, EXP + 16], [1, 0], clamp);
  const ballR = R * (1 + 0.2 * plasma) * (1 + 1.6 * (1 - Math.pow(1 - burstB, 2)));
  const breatheS = 1 + 0.025 * Math.sin(frame * 0.18) * plasma;

  // the light she gives: star (before EXP) → emitter glow (after) → gone
  const GONE = L(W6.then);
  const emit = frame < EXP ? plasma : frame < GONE ? 1 : interpolate(frame, [GONE, L(W6.goneEnd)], [1, 0], clamp);
  const flashExp = frame >= EXP ? Math.exp(-(frame - EXP) / 10) : 0;

  // ── HUD cards ──
  const thermoP = springAt(frame, fps, "SNAPPY_POP", L(W6.over) - 10) * interpolate(frame, [L(W6.herIm) - 26, L(W6.herIm) - 8], [1, 0], clamp);
  const temp = 200000 * interpolate(frame, [L(W6.n200000) - 4, L(W6.degrees) + 4], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 3) });
  const over = springAt(frame, fps, "SNAPPY_POP", L(W6.over) - 4);
  const sunP = springAt(frame, fps, "SNAPPY_POP", L(W6.roughly) - 6) * interpolate(frame, [L(W6.herIm) - 22, L(W6.herIm) - 4], [1, 0], clamp);
  const sunFill = interpolate(frame, [L(W6.forty) - 2, L(W6.hotter) + 4], [0, 1], clamp);
  const times = springAt(frame, fps, "HEAVY_SLAM", L(W6.hotter) - 2);
  const sunHi = interpolate(frame, [L(W6.surface) - 4, L(W6.surface) + 6, L(W6.sunEnd) + 10], [0, 1, 0.4], clamp);

  // ── the moment ring ──
  const ringO = interpolate(frame, [L(W6.moment) - 10, L(W6.moment) + 4, EXP - 2, EXP], [0, 1, 1, 0], clamp);
  const ringLeft = interpolate(frame, [L(W6.moment) + 4, EXP], [1, 0], clamp);

  // ── spectrum, cone, 13.5 nm ──
  const raysReach = interpolate(frame, [EXP + 6, L(W6.glow) + 20], [0, 1], clamp);
  const sel = interpolate(frame, [L(W6.exactly) - 2, L(W6.exactly) + 30], [0, 1], clamp);
  const raysO = interpolate(frame, [L(W6.need) + 10, L(W6.need) + 40], [1, 0.55], clamp) * interpolate(frame, [GONE, L(W6.goneEnd)], [1, 0], clamp);
  const coneP = interpolate(frame, [L(W6.light) - 8, L(W6.need) + 20], [0, 1], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 2) });
  const coneO = interpolate(frame, [GONE, L(W6.goneEnd) + 6], [1, 0], clamp);
  const nmP = springAt(frame, fps, "SNAPPY_POP", L(W6.thirteen) - 6) * interpolate(frame, [GONE - 4, GONE + 14], [1, 0], clamp);
  const ghost = interpolate(frame, [GONE + 6, L(W6.gone), L(W6.goneEnd) + 20, L(W6.and2) + 10], [0, 0.9, 0.9, 0], clamp);

  // ── the next drop ──
  const shift = springAt(frame, fps, "TACTILE_WEIGHT", L(W6.next) - 8);
  const queueLit = frame < HIT ? 0.6 : frame < GONE ? 0.5 + 0.5 * emit : interpolate(frame, [GONE, L(W6.goneEnd)], [1, 0.55], clamp);
  const glint = frame > L(W6.way2) - 6 ? 0.5 + 0.5 * Math.sin((frame - L(W6.way2)) * 0.5) : 0;

  // ── her face ──
  const speech = useSpeech("viewer", o);
  const jaw = speech.isSpeaking ? Math.min(1, speech.mouth.open * 1.1) : 0;
  const blink = blinkAt(frame, fps, "drop21");
  let face: DropFace;
  if (frame < HIT) face = { eyeOpen: 1.4, brow: 1, browAngle: 0.6, smile: -0.5, jaw: 0.4, look: { x: -1, y: 0 } };
  else if (frame < L(W6.plasma) + 20) face = { eyeOpen: 0.15, squint: 1, brow: 0.2, browAngle: 0.8, smile: -0.4, jaw: 0.55 };
  else if (frame < L(W6.herIm) - 8) {
    const lk = frame < L(W6.roughly) ? { x: 0.6 * Math.sin((frame - L(W6.plasma)) * 0.05), y: -0.3 } : { x: 0.9, y: -0.5 };
    face = { eyeOpen: 1.2 - blink, brow: 0.8, browAngle: 0.3, smile: 0.15, jaw: 0, look: lk };
  } else if (frame < L(W6.herEnd)) face = { eyeOpen: 1.28 - blink, brow: 0.95, browAngle: 0.35, smile: frame < L(W6.herStar) ? 0.25 : 0.6, jaw, look: { x: 0, y: -0.15 } };
  else if (frame < EXP - 22) face = { eyeOpen: 0.75 - blink * 0.6, squint: 0.35, brow: 0.6, browAngle: 0.2, smile: 1, jaw: 0.2, look: { x: 0, y: 0 } };
  else face = { eyeOpen: 1.4, brow: 1, browAngle: 0.7, smile: -0.3, jaw: 0.3, look: { x: 0.4, y: -0.6 } };

  const newBlink = blinkAt(frame, fps, "drop21n");
  const face0: DropFace =
    frame < L(W6.already) - 4
      ? { eyeOpen: 0.06, smile: 0.1 }
      : frame < L(W6.way2) - 6
      ? { eyeOpen: 1.1 - newBlink, brow: 0.6, smile: 0.3, look: { x: 0, y: 0 } }
      : { eyeOpen: 1.3, brow: 0.9, browAngle: 0.7, smile: -0.2, jaw: 0.1, look: { x: -0.95, y: 0.1 } };

  // ── camera ──
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.12, tx: 960 } },
    { frame: HIT - 2, value: { z: 1.0, tx: 960 }, preset: "SNAPPY_POP" },
    { frame: L(W6.over) - 14, value: { z: 0.95, tx: 740 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W6.herIm) - 24, value: { z: 1.55, tx: 960 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W6.moment) - 8, value: { z: 1.28, tx: 960 }, preset: "TACTILE_WEIGHT" },
    { frame: EXP - 4, value: { z: 1.0, tx: 960 }, preset: "SNAPPY_POP" },
    { frame: L(W6.glow) - 12, value: { z: 0.88, tx: 960 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W6.next) - 10, value: { z: 1.1, tx: 960 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W6.already) - 20, value: { z: S21_END_ZOOM, tx: 960 }, preset: "TACTILE_WEIGHT" },
  ]);
  const zoom = cam.z;
  const focus = { x: C.x - shakeX, y: C.y - shakeY };
  const to = { x: cam.tx, y: 540 };

  const violetLit = Math.max(0.08, emit * (frame < EXP ? 1 : 0.85));
  const rim = mix(LASER, "#E9C4FF", plasma);
  const bg = mix("#4A0A14", "#3A1478", Math.min(1, plasma));

  return (
    <TactileStage mode="magentaPlasma" baseColor="#030208" palette={{ shadow: "#020106", accents: [VIOLET, LASER, "#E9C4FF"] }} vignette={0.62} grain={0.06}>
      <DepthLayer depth="farSky">
        <AbsoluteFill style={{ background: `radial-gradient(circle at ${(cam.tx / 1920) * 100}% 52%, ${rgba(bg, 0.95 * Math.max(red * 0.7, violetLit))} 0%, ${rgba("#160A3A", 0.75 * violetLit)} 38%, rgba(3,2,8,0) 78%)` }} />
      </DepthLayer>
      <DepthLayer depth="background">
        <FocusLayer zoom={Math.pow(zoom, 0.8)} focus={focus} carry={1} to={to} p={0.8}>
          <CollectorCurve lit={Math.max(0.35, Math.min(1, red + violetLit))} red={red} id="s21c" />
          <NextDrops x={C.x} y={C.y - R - 40} gap={112} r={36} shift={shift} target={C} rBig={R * 0.92} lit={queueLit} t={t} face0={face0} red={red} />
          {glint > 0.01 ? (
            <svg width={1920} height={1080} style={SVG}>
              <circle cx={72} cy={545} r={30} fill={LASER} opacity={0.35 * glint} style={{ filter: "blur(10px)" }} />
              <circle cx={72} cy={545} r={7} fill="#FFE0E2" opacity={glint} />
            </svg>
          ) : null}
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="subject">
        <FocusLayer zoom={zoom} focus={focus} carry={1} to={to} p={1}>
          <CollectedCone to={IF} p={coneP} o={coneO} id="s21" />
          <svg width={1920} height={1080} style={SVG}>
            <SpectrumRays x={C.x} y={C.y} reach={raysReach} sel={sel} o={raysO} t={t} />
            {/* the emitter glow after the burst */}
            {frame >= EXP && emit > 0.01 ? (
              <g style={{ mixBlendMode: "screen" }}>
                <circle cx={C.x} cy={C.y} r={260} fill={VIOLET} opacity={0.35 * emit} style={{ filter: "blur(50px)" }} />
                <circle cx={C.x} cy={C.y} r={70 + 10 * Math.sin(t * 0.3)} fill="#F4DAFF" opacity={0.85 * emit} style={{ filter: "blur(10px)" }} />
                <circle cx={C.x} cy={C.y} r={26} fill="#FFFFFF" opacity={emit} />
              </g>
            ) : null}
            {/* her: pancake → plasma star */}
            {ballO > 0.01 ? (
              <g opacity={ballO} transform={`translate(${C.x} ${C.y}) scale(${breatheS}) translate(${-C.x} ${-C.y})`}>
                <TinDroplet id="s21drop" x={C.x} y={C.y} r={ballR} squash={squash} plasma={plasma} face={face} rim={rim} env={{ sky: mix("#C0202E", "#8A4AFF", plasma), ground: "#06030F" }} t={t} />
              </g>
            ) : null}
            <MomentRing x={C.x} y={C.y} r={R * 1.9} left={ringLeft} o={ringO} />
            <Burst x={C.x} y={C.y} b={burstB} r={R} seed="s21b" />
            {/* dashed outline of her, fading: gone */}
            {ghost > 0.01 ? (
              <g opacity={ghost}>
                <circle cx={C.x} cy={C.y} r={R} fill="none" stroke="#E9C4FF" strokeWidth={5} strokeDasharray="16 12" />
                <circle cx={C.x} cy={C.y - R - R * 0.12} r={R * 0.26} fill="none" stroke="#E9C4FF" strokeWidth={4} strokeDasharray="10 9" />
              </g>
            ) : null}
          </svg>
          {plasma > 0.05 && frame < EXP + 30 ? <Flare x={C.x} y={C.y} color={VIOLET} size={0.7 + 0.5 * plasma + 1.2 * flashExp} streak={1300} opacity={0.55 * Math.max(ballO, flashExp)} ghosts={false} /> : null}
          <MainPulseWall front={front} y={C.y} h={1800} o={wallO} t={t + 1300} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <FocusLayer zoom={Math.pow(zoom, 1.15)} focus={focus} carry={1} to={to} p={1.15}>
          <Bokeh seed="s21fg" n={9} colors={[VIOLET, "#FF5A6A", "#E9C4FF"]} rMin={28} rMax={72} opacity={0.22 * Math.max(red, violetLit)} blur={10} />
          <Motes seed="s21m" n={50} color="#F4DAFF" t={t} size={2.2} opacity={0.5 * violetLit} />
        </FocusLayer>
        {/* the 13.5 nm callout: one wave magnified */}
        {nmP > 0.01 ? (
          <svg width={1920} height={1080} style={SVG} opacity={Math.min(1, nmP * 1.5)}>
            <g transform={`translate(1450 250) scale(${Math.min(1.05, nmP)}) translate(-1450 -250)`}>
              <rect x={1150} y={120} width={600} height={250} rx={28} fill="rgba(14,6,34,0.86)" stroke={rgba(VIOLET, 0.7)} strokeWidth={3} />
              <WaveRibbon id="s21w" x0={1190} x1={1710} y={280} lambda={130} amp={40} color="#D9A8FF" phase={-t * 0.12} width={7} />
              <HBracket x0={1190 + 130} x1={1190 + 260} y={196} color="#F4DAFF" label="13.5 nm" size={42} bg="rgba(40,14,90,0.95)" />
            </g>
          </svg>
        ) : null}
        <Pill frame={frame} fps={fps} at={L(W6.plasma) - 4} out={L(W6.over) - 14} x={960} y={860} size={64} color="#F6ECFF" bg="rgba(40,10,80,0.86)">
          PLASMA
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W6.exactly) + 4} out={L(W6.thirteen) - 10} x={960} y={930} size={46} color="#F6ECFF" bg="rgba(40,10,80,0.86)">
          exactly the light we need
        </Pill>
        <ThermoCard x={1260} y={150} p={thermoP} value={temp} over={over} />
        <SunCompare x={1260} y={390} p={sunP} fill={sunFill} times={times} sunHi={sunHi} />
        {white > 0.01 ? <AbsoluteFill style={{ background: `rgba(255,236,240,${0.9 * white})`, mixBlendMode: "screen" }} /> : null}
        {flashExp > 0.01 ? <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 52%, rgba(255,255,255,${0.85 * flashExp}) 0%, rgba(233,196,255,${0.5 * flashExp}) 40%, rgba(0,0,0,0) 80%)`, mixBlendMode: "screen" }} /> : null}
        <Grade shadows="#0A0418" highlights="#F4E0FF" strength={0.32} />
      </DepthLayer>
    </TactileStage>
  );
};
