/**
 * S54 · What They Run (global 30403–30795, offset 30403) — the zDive lands inside the port's container X-ray hall at
 * night. "whoever has these machines makes the chips…": the gantry powers up (sign, beacon, sweep line) and the first
 * container rolls in on the conveyor. Each container stops in the gantry, the sweep line passes, and its contents show
 * in X-ray tones with every chip glowing EUV violet: "AI" (server racks), "smartphones" (boxed phones), "modern
 * weapons" (a missile on a cradle). The camera pushes onto the missile's guidance chip → matchMorph(chip → Taiwan).
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, AbsoluteFill } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack, ImpactBurst } from "../../../components/hybrid-kit";
import { Grade, SVG, Motes } from "../props/cine";
import { Pill } from "../props/camera";
import { ScanHall, Conveyor, Container, XrayContents, Gantry, WIN, CONT, FLOOR_Y, MISSILE_CHIP } from "../props/scanner";
import { P14, W14 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const COLORS = ["#2E7A80", "#A8432E", "#33456E"];
const CODES = ["40HC · 7730 418", "40HC · 2051 906", "40HC · 6614 273"];
const KINDS: (0 | 1 | 2)[] = [0, 1, 2];
const PUSH_AT = W14.weaponsEnd - 4;
/** the camera at the end (the missile chip at the frame centre) */
const CHIP_W = { x: 960 + MISSILE_CHIP.x, y: FLOOR_Y - 10 + MISSILE_CHIP.y };
const Z_END = 3.2;
/** the chip's outline on screen at the last frame (matchMorph source) */
export const S54_CHIP_PATH = (() => {
  const w = MISSILE_CHIP.w * Z_END, h = MISSILE_CHIP.h * Z_END;
  const x0 = 960 - w / 2, y0 = 540 - h / 2;
  return `M ${x0} ${y0} L ${x0 + w} ${y0} L ${x0 + w} ${y0 + h} L ${x0} ${y0 + h} Z`;
})();

export const S54WhatTheyRun: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P14.S54.offset;
  const L = (g: number) => g - o;
  const t = frame + 3000;

  // ── conveyor: stop-and-go steps; belt position u = 0 when container 0 is centred in the gantry ──
  const STEPS = [
    { at: L(W14.machines) + 8, from: -1.75, to: 0 },
    { at: L(W14.aiEnd) + 2, from: 0, to: 1 },
    { at: L(W14.smartphones) + 36, from: 1, to: 2 },
  ];
  let u = STEPS[0].from;
  for (const s of STEPS) {
    const k = springAt(frame, fps, "TACTILE_WEIGHT", s.at);
    if (frame >= s.at) u = s.from + (s.to - s.from) * k;
  }
  const arrive = STEPS.map((s) => s.at + 26);
  const contX = (i: number) => 960 + (u - i) * CONT.pitch;
  const y0 = FLOOR_Y - 10;

  // ── the gantry: power up, then a sweep per container ──
  const lit = interpolate(frame, [4, 18, 22, 30], [0, 1, 0.4, 1], clamp);
  const sweepK = (i: number) => interpolate(frame, [arrive[i], arrive[i] + 20], [0, 1], clamp);
  let scan: number | null = null;
  for (let i = 0; i < 3; i++) {
    const k = sweepK(i);
    if (k > 0 && k < 1) scan = WIN.x0 + (WIN.x1 - WIN.x0) * k;
  }
  const chipsK = (i: number) => interpolate(frame, [arrive[i] + 6, arrive[i] + 40], [0, 1], clamp);

  // ── camera ──
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.16, fx: 960, fy: 580 } },
    { frame: L(W14.chips) - 20, value: { z: 1.28, fx: 960, fy: 610 } },
    { frame: L(W14.modern) - 10, value: { z: 1.34, fx: 990, fy: 615 } },
    { frame: L(PUSH_AT), value: { z: Z_END, fx: CHIP_W.x, fy: CHIP_W.y }, preset: "TACTILE_WEIGHT" },
  ]);
  const z = cam.z * (1 + 0.002 * Math.sin(frame / 37));
  const world: React.CSSProperties = { transform: `translate(${960 - cam.fx * z}px, ${540 - cam.fy * z}px) scale(${z})`, transformOrigin: "0 0" };
  const toScreen = (p: { x: number; y: number }) => ({ x: 960 + (p.x - cam.fx) * z, y: 540 + (p.y - cam.fy) * z });
  const jolt = arrive.reduce((a, g) => a + (frame >= g - 8 && frame < g + 10 ? Math.exp(-(frame - g + 8) / 4) * Math.sin((frame - g + 8) * 2.2) : 0), 0);

  const labelPos = toScreen({ x: 960, y: WIN.y0 - 205 });
  const labels = [
    { at: L(W14.ai) - 2, out: L(W14.smartphones) - 14, text: "AI", color: "#D8B8FF" },
    { at: L(W14.smartphones) - 2, out: L(W14.modern) - 10, text: "smartphones", color: "#D8B8FF" },
    { at: L(W14.modern) - 2, out: L(PUSH_AT) + 4, text: "modern weapons", color: "#FF8A8A" },
  ];

  return (
    <TactileStage mode="voidNight" baseColor="#0A1C22" palette={{ shadow: "#03080C", accents: ["#BFF4FF", "#B46BFF", "#FFB860"] }} vignette={0.5} grain={0.06}>
      <DepthLayer depth="subject">
        <AbsoluteFill style={{ transform: `translate(${jolt * 3}px, ${jolt * 2}px)` }}>
          <AbsoluteFill style={world}>
            <svg width={1920} height={1080} style={SVG}>
              <defs>
                <clipPath id="s54-win"><rect x={WIN.x0} y={WIN.y0} width={WIN.x1 - WIN.x0} height={WIN.y1 - WIN.y0} /></clipPath>
              </defs>
              <ScanHall t={t} />
              <Conveyor roll={u * 18} />
              {KINDS.map((_, i) => <Container key={i} x={contX(i)} y={y0} color={COLORS[i]} code={CODES[i]} />)}
              {/* the x-ray view inside the gantry window, revealed by each container's sweep */}
              <g clipPath="url(#s54-win)">
                {KINDS.map((k, i) => {
                  const sk = sweepK(i);
                  if (sk <= 0) return null;
                  const edge = WIN.x0 + (WIN.x1 - WIN.x0) * sk;
                  return (
                    <g key={i}>
                      <defs>
                        <clipPath id={`s54-r${i}`}><rect x={WIN.x0 - 2000} y={WIN.y0} width={edge - WIN.x0 + 2000} height={WIN.y1 - WIN.y0} /></clipPath>
                      </defs>
                      <g clipPath={sk < 1 ? `url(#s54-r${i})` : undefined}>
                        <XrayContents x={contX(i)} y={y0} kind={k} chips={chipsK(i)} t={t} />
                      </g>
                    </g>
                  );
                })}
              </g>
              <Gantry scan={scan} beacon={t * 0.25} lit={lit} />
            </svg>
            {arrive.map((g, i) => <ImpactBurst key={i} at={g - 6} x={960} y={FLOOR_Y + 6} color="#FFD08A" radius={260} flatten={0.85} particles={6} seed={`s54a${i}`} />)}
            <Motes seed="s54m" n={40} color="#FFD08A" t={t} area={{ x: 0, y: 100, w: 1920, h: 700 }} size={2.4} opacity={0.4} />
          </AbsoluteFill>
        </AbsoluteFill>
      </DepthLayer>
      <DepthLayer depth="foreground">
        {labels.map((l, i) => (
          <Pill key={i} frame={frame} fps={fps} at={l.at} out={l.out} x={labelPos.x} y={labelPos.y} color={l.color} bg="rgba(16,8,34,0.9)" size={50}>
            {l.text}
          </Pill>
        ))}
        <Grade shadows="#03141C" highlights="#FFE6C0" strength={0.2} />
      </DepthLayer>
    </TactileStage>
  );
};
