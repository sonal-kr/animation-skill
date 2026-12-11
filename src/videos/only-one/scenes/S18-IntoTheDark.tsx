/**
 * S18 · Into Total Darkness (global 10904–12191, offset 10904) — Part 5's last scene, IMAGINATION.
 * The camera falls with her: she holds frame centre, streaks rush up past, the nozzle's warm ring shrinks above.
 * "at around 250 km/h": a speed dial spins up to 250. "into total darkness": the streaks thin out, the ring goes
 * out, the dial fades: black, only her eyes (squeezed shut in the wind) and a faint violet rim.
 * "Okay. Why is it so dark in here?" (her line): she opens her eyes, looks left, right, up (lip-sync on the drop).
 * "Then a laser hits you": a red glint far left; a thin red packet streaks in and taps her; the red flash lights
 * the chamber for the first time: the collector's iridescent curve at left (look-sheet frame 4), the nozzle above
 * with the next drops queued, eyes shut. A dim red ambience stays. "a weak one": "weak pre-pulse", 1 of 5 bars.
 * "just enough to flatten you into a pancake": she spreads into a wobbling pancake; "pancake".
 * "Hey, I was round a second ago." (her line): indignant pancake, a dashed ghost of her round self behind her.
 * "Then the real one arrives.": the collector's centre glows deep red, a low tremor, a towering red wall of light
 * starts to roll in from the left; her eyes go wide. Part 6 lands the hit.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack, blinkAt, useSpeech, rgba, mix } from "../../../components/hybrid-kit";
import { FocusLayer, Pill } from "../props/camera";
import { Bokeh, Grade, Motes, SVG, Flare } from "../props/cine";
import { TinDroplet, type DropFace } from "../props/droplet";
import { FallStreaks, SpeedDial, PowerTag, PrePulse, MainPulseWall, CollectorCurve, DropQueue, LASER } from "../props/vessel";
import { P5, W5 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

const C = { x: 960, y: 560 };
const R = 118;

/** fall speed 0..1 at a local frame */
const speedAt = (f: number, into: number, dark: number) => (f < into ? 1 : Math.max(0, 1 - (f - into) / (dark - into)) ** 2);

export const S18IntoTheDark: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P5.S18.offset;
  const L = (g: number) => g - o;
  const t = frame;

  // ── the fall ──
  const INTO = L(W5.into), DARK = L(W5.darkness) + 20;
  const speed = speedAt(frame, INTO, DARK);
  let scroll = 0;
  for (let f = 0; f < frame; f++) scroll += 46 * speedAt(f, INTO, DARK);
  const ambient = interpolate(frame, [INTO - 10, DARK], [1, 0], clamp);
  const ringY = 120 - Math.min(900, scroll * 0.08);
  const ringR = 70 / (1 + scroll * 0.0012);
  const dialP = springAt(frame, fps, "SNAPPY_POP", L(W5.n250) - 8) * interpolate(frame, [INTO, INTO + 20], [1, 0], clamp);
  const dialV = 250 * ease(interpolate(frame, [L(W5.n250) - 6, L(W5.kilometers) + 6], [0, 1], clamp));

  // ── the pre-pulse ──
  const HIT = L(W5.hits);
  const glint = interpolate(frame, [L(W5.then), L(W5.laser) - 10, HIT], [0, 1, 1.4], clamp) * (frame < HIT + 4 ? 1 : 0);
  const packet = interpolate(frame, [HIT - 20, HIT], [0, 1], clamp);
  const packetFade = interpolate(frame, [HIT, HIT + 14], [1, 0], clamp);
  const flash = frame >= HIT ? Math.exp(-(frame - HIT) / 30) : 0;
  const after = frame >= HIT ? interpolate(frame, [HIT, HIT + 30], [0, 1], clamp) : 0;
  // the chamber's light: 0 in the dark, flash on the hit, then a dim red ambience; the wall lights it more at the end
  const REAL = L(W5.then2);
  const wallP = ease(interpolate(frame, [REAL - 4, P5.S18.duration + 40], [0, 1], clamp));
  const lit = Math.min(1, Math.max(flash, 0.55 * after) + 0.5 * wallP);
  const dark = frame < HIT ? interpolate(frame, [INTO, DARK], [0, 1], clamp) : Math.max(0, 1 - lit * 2.2);
  const red = Math.min(1, flash * 1.2 + 0.7 * after);
  const jolt = frame >= HIT ? Math.sin((frame - HIT) * 0.9) * 16 * Math.exp(-(frame - HIT) / 8) : 0;
  const weakP = springAt(frame, fps, "SNAPPY_POP", L(W5.weak) - 8) * interpolate(frame, [L(W5.just) + 30, L(W5.flatten)], [1, 0], clamp);

  // ── pancake ──
  const flat = springAt(frame, fps, "ELASTIC_SQUASH", L(W5.flatten) - 6);
  const push = interpolate(frame, [L(W5.flatten) - 12, L(W5.flatten), L(W5.flatten) + 30], [0, 1, 0], clamp);
  const fallSquash = -0.32 * speed * interpolate(frame, [0, 24], [1.3, 1], clamp);
  const squash = frame < L(W5.flatten) - 6 ? fallSquash + 0.06 * Math.sin((frame - HIT) * 0.7) * Math.exp(-Math.max(0, frame - HIT) / 10) * (frame >= HIT ? 1 : 0) : Math.min(1.12, flat);
  const ghost = springAt(frame, fps, "SNAPPY_POP", L(W5.herRound) - 6) * interpolate(frame, [L(W5.then2) - 10, L(W5.then2) + 10], [1, 0], clamp);

  // ── her face ──
  const speech = useSpeech("viewer", o);
  const jaw = speech.isSpeaking ? Math.min(1, speech.mouth.open * 1.1) : 0;
  const blink = blinkAt(frame, fps, "drop18");
  const word = (g: number) => frame >= L(g);
  let face: DropFace;
  if (frame < L(W5.herOkay) - 8) face = { eyeOpen: 0.35, squint: 1, brow: 0.2, browAngle: 0.7, smile: -0.35, jaw: speed > 0.3 ? 0.55 : 0.1 };
  else if (frame < HIT - 4) {
    const lk = word(W5.herHere) ? { x: 0.1, y: -0.8 } : word(W5.herDark) ? { x: 0.8, y: -0.1 } : word(W5.herWhy) ? { x: -0.8, y: -0.1 } : { x: 0, y: 0 };
    face = { eyeOpen: (word(W5.herWhy) ? 1.25 : 1.05) - blink, brow: 0.8, browAngle: 0.6, smile: -0.1, jaw, look: lk };
  } else if (frame < L(W5.flatten) - 6) face = { eyeOpen: 1.38 - blink * 0.5, brow: 1, browAngle: 0.4, smile: -0.25, jaw: 0.35 * flash, look: { x: -0.9, y: 0 } };
  else if (frame < L(W5.herHey) - 6) face = { eyeOpen: 0.7, squint: 0.4, brow: 0.3, browAngle: 0.3, smile: -0.4, look: { x: -0.4, y: 0.2 } };
  else if (frame < REAL - 4) face = { eyeOpen: 1.1 - blink, brow: 0.2, browAngle: -0.9, smile: -0.55, jaw, look: { x: 0, y: 0 } };
  else face = { eyeOpen: 1.4, brow: 1, browAngle: 0.6, smile: -0.5, jaw: 0.4, look: { x: -1, y: 0 } };

  // ── camera ──
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.0, fy: 560 } },
    { frame: L(W5.herOkay) - 40, value: { z: 1.28, fy: 545 }, preset: "TACTILE_WEIGHT" },
    { frame: HIT - 6, value: { z: 0.92, fy: 540 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W5.flatten) - 12, value: { z: 1.12, fy: 560 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W5.herHey) - 8, value: { z: 1.24, fy: 560 }, preset: "TACTILE_WEIGHT" },
    { frame: REAL - 6, value: { z: 1.04, fy: 545 }, preset: "TACTILE_WEIGHT" },
  ]);
  const creep = interpolate(frame, [REAL, P5.S18.duration], [0, 0.12], clamp);
  const tremor = frame > REAL ? Math.min(1, (frame - REAL) / 40) : 0;
  const shakeX = tremor * 4 * Math.sin(frame * 1.7) * Math.sin(frame * 0.31);
  const shakeY = tremor * 3 * Math.cos(frame * 2.3);
  const zoom = cam.z + creep;
  const focus = { x: C.x - shakeX, y: cam.fy - shakeY };

  const rim = mix("#8A60FF", LASER, Math.min(1, red * 0.8 + wallP));
  const bgCore = mix("#1E0E48", "#4A0A14", Math.min(1, red));

  return (
    <TactileStage mode="magentaPlasma" baseColor="#030208" palette={{ shadow: "#020106", accents: ["#B46BFF", "#FF3A4A", "#E9C4FF"] }} vignette={0.7} grain={0.06}>
      <DepthLayer depth="farSky">
        {/* fall ambience (violet) → black → red ambience */}
        <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 55%, ${rgba("#2A1460", 0.9 * ambient)} 0%, ${rgba("#120838", 0.7 * ambient)} 40%, rgba(3,2,8,0) 80%)` }} />
        <AbsoluteFill style={{ background: `radial-gradient(circle at 20% 50%, ${rgba(bgCore, 0.95 * lit)} 0%, ${rgba("#160410", 0.8 * lit)} 45%, rgba(3,2,8,0) 85%)` }} />
      </DepthLayer>
      <DepthLayer depth="background">
        <FocusLayer zoom={Math.pow(zoom, 0.8)} focus={focus} carry={1} p={0.8}>
          {/* the nozzle's ring receding above */}
          {ambient > 0.01 ? (
            <svg width={1920} height={1080} style={SVG}>
              <ellipse cx={C.x} cy={ringY} rx={ringR * 1.6} ry={ringR * 0.45} fill="none" stroke="#FFF1D6" strokeWidth={5} opacity={ambient} />
              <ellipse cx={C.x} cy={ringY} rx={ringR * 3} ry={ringR} fill="#FFE6C0" opacity={0.25 * ambient} style={{ filter: "blur(16px)" }} />
            </svg>
          ) : null}
          <CollectorCurve lit={lit} red={red} id="s18c" />
          <DropQueue x={C.x} y={C.y - R - 40} n={3} gap={112} r={36} lit={lit * 0.9} red={red} t={t} />
        </FocusLayer>
        <FallStreaks seed="s18s" n={70} speed={speed} scroll={scroll} color="#C9A8FF" opacity={0.55 * ambient} />
      </DepthLayer>
      <DepthLayer depth="subject">
        <FocusLayer zoom={zoom} focus={focus} carry={1} p={1}>
          {/* red glint at the collector's centre, the pre-pulse packet */}
          <svg width={1920} height={1080} style={SVG}>
            {glint > 0.01 ? (
              <g style={{ mixBlendMode: "screen" }}>
                <circle cx={72} cy={C.y} r={40 + 30 * glint} fill={LASER} opacity={0.3 * Math.min(1, glint)} style={{ filter: "blur(14px)" }} />
                <circle cx={72} cy={C.y} r={7 + 3 * glint} fill="#FFE0E2" opacity={Math.min(1, glint)} />
              </g>
            ) : null}
            <PrePulse x0={60} x1={C.x - R + 6} y={C.y} p={packet} fade={packetFade} />
            {/* dashed ghost of the round her */}
            {ghost > 0.01 ? (
              <g opacity={Math.min(1, ghost)}>
                <circle cx={C.x} cy={C.y} r={R * Math.min(1.04, ghost)} fill="rgba(233,196,255,0.05)" stroke="#E9C4FF" strokeWidth={5} strokeDasharray="16 12" />
                <circle cx={C.x} cy={C.y - R - R * 0.12} r={R * 0.26} fill="none" stroke="#E9C4FF" strokeWidth={4} strokeDasharray="10 9" />
              </g>
            ) : null}
            <TinDroplet dark={dark * 0.92} id="s18drop" x={C.x + jolt} y={C.y} r={R} squash={squash} face={face} rim={rim} env={{ sky: mix("#6A3AD8", "#C0202E", red), ground: "#06030F" }} t={t} />
            {/* her own faint rim in the dark, so she never vanishes */}
            <ellipse cx={C.x + jolt} cy={C.y} rx={R * (1 + 0.75 * Math.max(0, squash)) + 6} ry={R * (1 - 0.58 * squash) + 6} fill="none" stroke={rim} strokeWidth={4} opacity={0.5 * dark} style={{ filter: "blur(3px)" }} />
            {/* flatten push glow */}
            {push > 0.01 ? <ellipse cx={C.x - R * 1.4} cy={C.y} rx={R * 0.8} ry={R * 1.3} fill={LASER} opacity={0.35 * push} style={{ filter: "blur(30px)", mixBlendMode: "screen" }} /> : null}
          </svg>
          {flash > 0.02 ? <Flare x={C.x - R} y={C.y} color={LASER} size={0.6 + flash} streak={1400} opacity={0.8 * flash} ghosts={false} /> : null}
          <MainPulseWall front={-260 + 760 * wallP} y={C.y} h={1700} o={Math.min(1, wallP * 3)} t={t} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <FocusLayer zoom={Math.pow(zoom, 1.15)} focus={focus} carry={1} p={1.15}>
          <Bokeh seed="s18fg" n={8} colors={["#B46BFF", "#FF5A6A"]} rMin={28} rMax={70} opacity={0.2 * Math.max(ambient, lit)} blur={10} />
          <Motes seed="s18m" n={40} color="#FFD8DC" t={t} size={2.2} opacity={0.45 * lit} />
        </FocusLayer>
        <SpeedDial x={1640} y={250} value={dialV} p={dialP} />
        <PowerTag x={960} y={900} p={weakP} lit={1} label="weak pre-pulse" />
        <Pill frame={frame} fps={fps} at={L(W5.pancake) - 4} out={L(W5.herHey) - 10} x={960} y={800} size={58} color="#FFE0E2" bg="rgba(40,8,14,0.86)">
          pancake
        </Pill>
        <Grade shadows="#0A0208" highlights="#FFE0E8" strength={0.35 * (1 - dark)} />
      </DepthLayer>
    </TactileStage>
  );
};
