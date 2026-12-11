/**
 * S17 · A Drop of Molten Tin (global 10365–10930, offset 10365) — chapter two, IMAGINATION.
 * The zDive through S15's "?" opens on the CHAPTER TWO plate: A STAR IN A BOX cut through steel; light strobes on
 * behind the letters three times (the plasma's flashes), violet-white with a red edge. "Imagine": the IMAGINATION
 * tag stamps onto the plate (part-level overlay). "for a moment": the plate lifts. Behind it, inside the source
 * vessel at her scale: ribbed dark walls, portholes, the collector's iridescent rim glowing far below, and the
 * droplet nozzle coming down out of the dark with a warm service ring. She stands at the end of a service gantry
 * beside the nozzle tip, in her clean-room suit. "that you're": she turns to us, hand on her chest. "a drop":
 * liquid silver runs down over her. "of molten tin": she slumps into a silver drop with her face and bun bead,
 * jiggles round, then hops up and hangs from the nozzle tip like a drop from a tap. "a third the width of a human
 * hair": a giant hair drifts in behind her; three dashed drops stack across its width. "You've just been fired out
 * of the nozzle": a pressure ring runs down the nozzle, she pinches off and shoots down; the camera tilts after her
 * and whips down into S18.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ContactShadow, springAt, springTrack, breathe, blinkAt, type PoseKey } from "../../../components/hybrid-kit";
import { FocusLayer, Pill } from "../props/camera";
import { Bokeh, Grade, Motes, SVG, Flare } from "../props/cine";
import { TinDroplet } from "../props/droplet";
import { VBracket } from "../props/printshop";
import { ChapterPlate, VesselInterior, Nozzle, NozzleLight, Gantry, GiantHair, TinNeck } from "../props/vessel";
import { SuitLeadFigure } from "../sheet/SuitLeadFigure";
import { P5, W5 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const easeIn = (x: number) => x * x * x;

const DECK = 780;
const HER = { x: 960, y: DECK - 22, h: 360 };
const NOZ = { x: 1200, tipY: 470 };
const R = 62;
const HANG = { x: NOZ.x, y: NOZ.tipY + R * 1.07 + 4 };
const HAIR = { cx: NOZ.x, cy: HANG.y, w: R * 6, angle: -5 };

export const S17DropOfMoltenTin: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P5.S17.offset;
  const L = (g: number) => g - o;
  const t = frame;

  // ── the chapter plate ──
  const strobes = [L(10380), L(10393), L(10405)];
  const flash = strobes.reduce((a, s) => Math.max(a, frame >= s ? Math.exp(-(frame - s) / 4) : 0), 0);
  const steady = interpolate(frame, [L(10408), L(10420)], [0, 0.92], clamp);
  const plateLight = Math.min(1.1, Math.max(flash, steady) + 0.06 * Math.sin(t * 0.4) * steady);
  const shake = frame >= L(W5.imagine) ? Math.exp(-(frame - L(W5.imagine)) / 6) : 0;
  const lift = springAt(frame, fps, "TACTILE_WEIGHT", L(W5.moment) - 8);

  // ── her: turn to us, hand on chest, look at her hands ──
  const KEYS: PoseKey[] = [
    { frame: 0, pose: { lean: -2, headTilt: -8, headTurn: 0.45, brow: 0.5, eyeOpen: 1.1, smile: 0.35, armL: 10, foreL: 20, armR: 14, foreR: 30 } },
    { frame: L(W5.that) - 8, pose: { lean: 1, headTilt: 4, headTurn: 0.05, brow: 0.6, browAngle: 0.1, eyeOpen: 1.15, smile: 0.4, armL: 10, foreL: 14, armR: 26, foreR: 138 } },
    { frame: L(W5.drop) - 2, pose: { lean: -4, headTilt: 10, headTurn: 0, brow: 1, browAngle: 0.45, eyeOpen: 1.38, smile: -0.1, jaw: 0.6, armL: 34, foreL: -40, armR: 34, foreR: -40, shrug: 0.5 } },
  ];
  const look = frame < L(W5.that) - 8 ? { x: 0.7, y: -0.7 } : frame < L(W5.drop) - 2 ? { x: 0, y: 0 } : { x: -0.1, y: 0.8 };
  const silver = interpolate(frame, [L(W5.drop) - 2, L(W5.molten) + 6], [0, 1], clamp);
  const melt = ease(interpolate(frame, [L(W5.molten) + 2, L(W5.tin) + 4], [0, 1], clamp));
  const figO = 1 - interpolate(melt, [0.55, 0.85], [0, 1], clamp);

  // ── the drop: forms, jiggles, hops, hangs, is fired ──
  const FORM = L(W5.tin) - 6;
  const form = springAt(frame, fps, "ELASTIC_SQUASH", FORM);
  const HOP0 = L(W5.tin) + 34, HOP1 = HOP0 + 24;
  const hop = interpolate(frame, [HOP0, HOP1], [0, 1], clamp);
  const hopE = ease(hop);
  const latch = springAt(frame, fps, "ELASTIC_SQUASH", HOP1);
  const FIRE = L(W5.fired) - 2;
  const fall = interpolate(frame, [FIRE, FIRE + 24], [0, 1], clamp);
  const pulse = interpolate(frame, [L(W5.youve) + 6, FIRE], [0, 1], clamp);
  const groundY = DECK - R * 0.98;
  let dx = HER.x, dy = groundY, squash = 0;
  if (frame < HOP0) {
    squash = 1 - form; // flat puddle → round with overshoot
    dy = DECK - R * (1 - 0.58 * Math.max(0, squash)) - 2;
  } else if (frame < HOP1) {
    dx = HER.x + (HANG.x - HER.x) * hopE;
    const arc = -170 * Math.sin(Math.PI * hop);
    dy = groundY + (HANG.y - groundY) * hopE + arc * (1 - hopE * 0.6);
    squash = hop < 0.15 ? 0.5 * (1 - hop / 0.15) : -0.32 * Math.sin(Math.PI * hop);
  } else {
    dx = HANG.x;
    const sway = Math.sin((frame - HOP1) * 0.11) * 3 * Math.exp(-(frame - HOP1) / 90);
    const sag = frame >= FIRE ? 0 : 0.12 * pulse;
    squash = -0.18 * (1 - Math.min(1, latch)) - 0.12 - sag + 0.1 * Math.sin((frame - HOP1) * 0.5) * Math.exp(-(frame - HOP1) / 14);
    dy = NOZ.tipY + R * (1 - 0.58 * squash) + 4; // top of the drop sits on the tip
    dx += sway;
    if (frame >= FIRE) {
      dy = HANG.y + 1600 * easeIn(fall);
      squash = -0.42 * Math.min(1, fall * 4);
    }
  }
  const dropOn = frame >= FORM;
  const neckTo = frame >= HOP1 && frame < FIRE + 3 ? dy - R * (1 - 0.58 * squash) + 6 : 0;
  const blink = blinkAt(frame, fps, "drop17");
  const dropFace = (() => {
    if (frame < HOP0) return { eyeOpen: 1.1 - blink, brow: 0.8, browAngle: 0.3, smile: 0.05, jaw: 0.2 * Math.max(0, 1 - form), look: { x: -0.3, y: -0.6 } };
    if (frame < L(W5.youre2)) return { eyeOpen: 1.25, brow: 0.9, browAngle: 0.1, smile: 0.5, look: { x: 0.4, y: -0.9 } };
    if (frame < L(W5.third) + 10) return { eyeOpen: 1.15 - blink, brow: 0.7, browAngle: 0.35, smile: 0.1, look: { x: -0.8, y: 0.1 } };
    if (frame < L(W5.youve)) return { eyeOpen: 1.05 - blink, brow: 0.5, browAngle: 0.2, smile: 0.35, look: { x: 0.2, y: 0 } };
    if (frame < FIRE) return { eyeOpen: 1.38, brow: 1, browAngle: 0.5, smile: -0.2, jaw: 0.4, look: { x: 0, y: -0.9 } };
    return { eyeOpen: 0.4, squint: 1, brow: 0.2, browAngle: 0.6, smile: -0.3, jaw: 0.7, look: { x: 0, y: 0 } };
  })();

  // ── the hair ──
  const hairIn = springAt(frame, fps, "TACTILE_WEIGHT", L(W5.youre2) - 18);
  const hairOut = springAt(frame, fps, "TACTILE_WEIGHT", L(W5.youve) - 4);
  const hairY = HAIR.cy - 1100 * (1 - Math.min(1, hairIn)) + 1300 * Math.min(1, hairOut);
  const hairSlide = frame * 1.4;
  const ghosts = springAt(frame, fps, "SNAPPY_POP", L(W5.third) - 4) * (1 - Math.min(1, hairOut * 2));
  const bracket = springAt(frame, fps, "SNAPPY_POP", L(W5.hair) - 8) * (1 - Math.min(1, hairOut * 2));
  const ring = interpolate(frame, [L(W5.moment), L(W5.moment) + 20], [0.4, 1], clamp);

  // ── camera ──
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1, fx: 960, fy: 540 } },
    { frame: L(W5.moment) + 6, value: { z: 1.08, fx: 1070, fy: 560 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W5.drop) - 14, value: { z: 1.32, fx: 1000, fy: 590 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W5.tin) + 24, value: { z: 1.14, fx: 1090, fy: 570 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W5.youre2) - 6, value: { z: 0.9, fx: 1130, fy: 540 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W5.hair) + 6, value: { z: 1.14, fx: 1200, fy: 545 }, preset: "TACTILE_WEIGHT" },
    { frame: FIRE + 2, value: { z: 1.1, fx: 1200, fy: 1150 }, preset: "TACTILE_WEIGHT" },
  ]);
  const zoom = cam.z * (1 + 0.003 * breathe(frame, fps, 5, "s17"));
  const focus = { x: cam.fx, y: cam.fy };

  // silver liquid edge running down her (world coords)
  const top = HER.y - HER.h - 80, bot = HER.y + 10;
  const edge = top + (bot - top) * silver;
  const silverClip = (() => {
    const pts: string[] = [`${HER.x - 260}px ${top - 40}px`, `${HER.x + 260}px ${top - 40}px`];
    for (let i = 0; i <= 26; i++) {
      const x = HER.x + 260 - (520 * i) / 26;
      const drip = 18 * Math.sin(i * 1.9 + frame * 0.2) + 26 * Math.max(0, Math.sin(i * 0.9 + 1.3)) * silver;
      pts.push(`${x}px ${edge + drip}px`);
    }
    return `polygon(${pts.join(", ")})`;
  })();
  const meltTf = `translate(${HER.x}px, ${HER.y}px) scale(${1 + 0.6 * melt}, ${1 - 0.92 * melt}) translate(${-HER.x}px, ${-HER.y}px)`;

  return (
    <TactileStage mode="labViolet" baseColor="#06030F" palette={{ shadow: "#05020C", accents: ["#B46BFF", "#FF3A4A", "#E9C4FF"] }} vignette={0.62} grain={0.05}>
      <DepthLayer depth="background">
        <FocusLayer zoom={Math.pow(zoom, 0.85)} focus={focus} carry={1} p={0.85}>
          <VesselInterior t={t} id="s17v" />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="midground">
        <FocusLayer zoom={Math.pow(zoom, 0.95)} focus={focus} carry={1} p={0.95}>
          <Motes seed="s17mm" n={50} color="#C9A8FF" t={t} area={{ x: -300, y: -200, w: 2500, h: 1500 }} size={2.2} opacity={0.35} />
          {hairIn > 0.01 && hairOut < 1.2 ? (
            <svg width={1920} height={1080} style={SVG}>
              <GiantHair cx={HAIR.cx} cy={hairY} w={HAIR.w} angle={HAIR.angle} slide={hairSlide} id="s17hair" />
            </svg>
          ) : null}
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="subject">
        <FocusLayer zoom={zoom} focus={focus} carry={1} p={1}>
          <NozzleLight x={NOZ.x} tipY={NOZ.tipY} on={ring} />
          <svg width={1920} height={1080} style={SVG}>
            <Gantry x0={-500} x1={1100} y={DECK} id="s17g" lit={ring} />
          </svg>
          {/* her, then the silver running down her, both melting into the deck */}
          {figO > 0.01 ? (
            <AbsoluteFill style={{ transform: meltTf, opacity: figO }}>
              <ContactShadow x={HER.x} y={HER.y + 2} width={190} color="#05020A" />
              <AbsoluteFill>
                <SuitLeadFigure x={HER.x} y={HER.y} h={HER.h} keys={KEYS} lookAt={look} rim="#B46BFF" keyLight="#FFE9C0" offset={o} />
              </AbsoluteFill>
              {silver > 0.001 ? (
                <AbsoluteFill style={{ clipPath: silverClip, filter: "grayscale(1) sepia(0.3) hue-rotate(190deg) contrast(1.9) brightness(0.78)" }}>
                  <SuitLeadFigure x={HER.x} y={HER.y} h={HER.h} keys={KEYS} lookAt={look} rim="#FFFFFF" keyLight="#FFFFFF" offset={o} />
                </AbsoluteFill>
              ) : null}
            </AbsoluteFill>
          ) : null}
          <svg width={1920} height={1080} style={SVG}>
            {/* dashed drops across the hair's width */}
            {ghosts > 0.01
              ? [-1, 1].map((k) => (
                  <circle key={k} cx={HANG.x} cy={HANG.y + k * R * 2} r={R * Math.min(1, ghosts)} fill="rgba(233,196,255,0.08)" stroke="#E9C4FF" strokeWidth={4} strokeDasharray="12 10" opacity={Math.min(1, ghosts)} />
                ))
              : null}
            {ghosts > 0.01 ? <circle cx={HANG.x} cy={HANG.y} r={R + 6} fill="none" stroke="#E9C4FF" strokeWidth={4} strokeDasharray="12 10" opacity={Math.min(1, ghosts)} /> : null}
            <VBracket x={HANG.x + R + 70} y0={HANG.y - HAIR.w / 2} y1={HANG.y + HAIR.w / 2} color="#FFE6C0" label="1 hair" p={bracket} size={50} />
            <TinNeck x={NOZ.x} y0={NOZ.tipY - 6} y1={neckTo} w={R * 0.42} o={neckTo > 0 ? 1 : 0} />
            {dropOn ? (
              <g>
                {frame >= FIRE ? Array.from({ length: 7 }, (_, i) => <line key={i} x1={dx - 40 + i * 13} y1={dy - R * 1.6 - (i % 3) * 30} x2={dx - 40 + i * 13} y2={dy - R * 3.4 - (i % 3) * 30} stroke="#E9C4FF" strokeWidth={4} strokeLinecap="round" opacity={0.6 * Math.min(1, fall * 5)} />) : null}
                <TinDroplet id="s17drop" x={dx} y={dy} r={R} squash={squash} face={dropFace} rim="#B46BFF" env={{ sky: "#8A70D8", ground: "#120A28" }} t={t} />
              </g>
            ) : null}
            <Nozzle x={NOZ.x} tipY={NOZ.tipY} ring={ring} pulse={pulse > 0 && pulse < 1 ? pulse : -1} id="s17n" />
          </svg>
          {frame >= FIRE && frame < FIRE + 10 ? <Flare x={NOZ.x} y={NOZ.tipY} color="#C77BFF" size={0.6} streak={500} opacity={0.6 * (1 - (frame - FIRE) / 10)} ghosts={false} /> : null}
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <FocusLayer zoom={Math.pow(zoom, 1.15)} focus={focus} carry={1} p={1.15}>
          <Bokeh seed="s17fg" n={10} colors={["#B46BFF", "#FF9AD8", "#5BE0FF"]} rMin={24} rMax={70} opacity={0.22} blur={10} />
        </FocusLayer>
        <Pill frame={frame} fps={fps} at={L(W5.hair) - 6} out={L(W5.youve) - 2} x={1460} y={150} size={50} color="#E9C4FF" bg="rgba(26,10,46,0.88)">
          ⅓ the width of a hair
        </Pill>
        <Grade shadows="#0A0420" highlights="#F0DCFF" strength={0.32} />
        <ChapterPlate light={plateLight} lift={Math.min(1, lift)} t={t} shake={shake} />
      </DepthLayer>
    </TactileStage>
  );
};
