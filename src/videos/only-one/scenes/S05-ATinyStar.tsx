/**
 * S05 · A Tiny Star (global 2350–2684, offset 2350) — Part 1's last scene; Part 2 continues from its strobe.
 * Through the pin, into the machine's vacuum vessel: near-black, the iridescent collector curving behind,
 * a nozzle above firing a thread of silver tin droplets. "Make a tiny star": a red laser pulse from the collector's
 * centre hole hits one droplet → a violet-white flash lights the whole vessel. Then again, faster and faster,
 * until it is a continuous strobe; "50,000 times every second" counts up.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack, breathe, rand } from "../../../components/hybrid-kit";
import { Pill, commas } from "../props/camera";
import { Bokeh, Grade, Flare, Shaft, SVG, Defocus } from "../props/cine";
import { P1, W1 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const C = { x: 1010, y: 560 };
const NOZZLE_Y = 120;
const DROP_EVERY = 6;
const DROP_V = 10;

/** flash frames (local): first on "star", then shrinking gaps down to a 2-frame strobe */
export function flashFrames(first: number, end: number): number[] {
  const out: number[] = [];
  let f = first, gap = 44;
  while (f < end) {
    out.push(f);
    f += Math.max(2, Math.round(gap));
    gap *= 0.74;
  }
  return out;
}

export const S05ATinyStar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P1.S05.offset;
  const L = (g: number) => g - o;

  const flashes = flashFrames(L(W1.star) - 4, P1.S05.duration + 60);
  const fired = flashes.filter((f) => f <= frame);
  const lastF = fired.length ? fired[fired.length - 1] : -999;
  const since = frame - lastF;
  const flash = lastF > -999 ? Math.max(0, 1 - since / 14) ** 1.6 : 0;
  const pulseIn = since <= 2 ? 1 : 0;
  const strobeRate = fired.length >= 2 ? 1 / Math.max(1, fired[fired.length - 1] - fired[fired.length - 2]) : 0;
  // sustained glow once the strobe is fast
  const sustain = interpolate(strobeRate, [0.1, 0.5], [0, 0.7], clamp);
  const light = Math.max(flash, sustain * (0.75 + 0.25 * Math.sin(frame * 2.3)));

  // camera: slow push + orbit; a kick on each early flash
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.12, x: 0 } },
    { frame: 8, value: { z: 1.0, x: 0 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W1.fifty), value: { z: 1.18, x: -30 }, preset: "TACTILE_WEIGHT" },
  ]);
  const kick = fired.length < 6 && since < 8 ? (1 - since / 8) * 6 : 0;
  const zoom = cam.z * (1 + 0.004 * breathe(frame, fps, 3, "s05"));

  // the counter
  const count = interpolate(springAt(frame, fps, "TACTILE_WEIGHT", L(W1.fifty) - 6), [0, 1], [0, 50000], clamp);

  // droplets falling from the nozzle; before the first flash they fall past, after it they vanish at C
  const first = flashes[0];
  const drops: { y: number; i: number }[] = [];
  for (let i = 0; i < 80; i++) {
    const born = -60 + i * DROP_EVERY;
    const y = NOZZLE_Y + 40 + (frame - born) * DROP_V;
    if (frame < born) continue;
    const reachC = born + (C.y - NOZZLE_Y - 40) / DROP_V;
    if (reachC >= first && y > C.y - 4) continue;
    if (y > 1140) continue;
    drops.push({ y, i });
  }

  return (
    <TactileStage mode="magentaPlasma" baseColor="#06030F" palette={{ shadow: "#05020C", accents: ["#B46BFF", "#FF3A4A", "#E9C4FF"] }} vignette={0.6} grain={0.06}>
      <AbsoluteFill style={{ transform: `translate(${cam.x + kick}px, ${kick * 0.5}px) scale(${zoom})`, transformOrigin: `${C.x}px ${C.y}px` }}>
        <DepthLayer depth="farSky">
          <AbsoluteFill style={{ background: `radial-gradient(circle at 53% 52%, ${light > 0.05 ? "#3A1478" : "#1A0A3A"} 0%, #10062A 35%, #06030F 75%)` }} />
          <AbsoluteFill style={{ background: "radial-gradient(circle at 53% 52%, #9B4DFF 0%, rgba(90,20,200,0.5) 25%, rgba(20,6,60,0) 60%)", opacity: light * 0.8, mixBlendMode: "screen" }} />
          {/* collector: giant iridescent dish curving behind, lit by every flash */}
          <Defocus px={3}>
            <svg width={1920} height={1080} style={SVG}>
              <defs>
                <linearGradient id="s05-irid" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#5BE0FF" />
                  <stop offset="0.3" stopColor="#B98CFF" />
                  <stop offset="0.55" stopColor="#FF9AD8" />
                  <stop offset="0.8" stopColor="#FFE36A" />
                  <stop offset="1" stopColor="#7FF5C8" />
                </linearGradient>
              </defs>
              <path d="M 220 -80 C -120 300, -120 780, 220 1160" fill="none" stroke="url(#s05-irid)" strokeWidth={90} opacity={0.18 + 0.55 * light} />
              <path d="M 300 -80 C -20 300, -20 780, 300 1160" fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={0.1 + 0.35 * light} />
              {/* vessel wall ribs */}
              {Array.from({ length: 7 }, (_, i) => (
                <path key={i} d={`M ${560 + i * 220} -40 Q ${700 + i * 210} 540 ${560 + i * 220} 1120`} stroke="#2A1E5A" strokeWidth={10} fill="none" opacity={0.35 + 0.4 * light} />
              ))}
            </svg>
          </Defocus>
        </DepthLayer>
        <DepthLayer depth="background">
          {/* the laser: from the collector's centre hole to the droplet, only during a pulse */}
          {pulseIn ? (
            <>
              <Shaft id="s05laser" x1={-40} y1={C.y + 10} x2={C.x - 40} y2={C.y} w1={110} w2={220} color="#FF2A3A" opacity={0.5} />
              <svg width={1920} height={1080} style={SVG}>
                <line x1={-40} y1={C.y + 8} x2={C.x - 20} y2={C.y + 1} stroke="#FF6A6A" strokeWidth={14} strokeLinecap="round" />
                <line x1={-40} y1={C.y + 8} x2={C.x - 20} y2={C.y + 1} stroke="#FFE0D8" strokeWidth={4} strokeLinecap="round" />
              </svg>
            </>
          ) : null}
        </DepthLayer>
        <DepthLayer depth="midground">
          <svg width={1920} height={1080} style={SVG}>
            {/* nozzle */}
            <rect x={C.x - 46} y={-40} width={92} height={NOZZLE_Y + 40} rx={22} fill="#2A2C48" />
            <rect x={C.x - 46} y={-40} width={20} height={NOZZLE_Y + 40} rx={10} fill="#4A4E78" />
            <rect x={C.x - 16} y={NOZZLE_Y} width={32} height={34} rx={9} fill="#6A7098" />
            <circle cx={C.x} cy={NOZZLE_Y + 34} r={5} fill="#FFB0A0" opacity={0.6} />
            {/* droplets */}
            {drops.map(({ y, i }) => (
              <g key={i} opacity={y > C.y + 10 ? Math.max(0.12, 0.5 - (y - C.y) / 900) : 1}>
                <line x1={C.x} y1={y - 26} x2={C.x} y2={y} stroke="#C8CCE8" strokeWidth={4} opacity={0.18} strokeLinecap="round" />
                <circle cx={C.x} cy={y} r={9} fill="#A6ADC6" />
                <circle cx={C.x - 3} cy={y - 3} r={3.4} fill="#FFFFFF" />
                <circle cx={C.x} cy={y} r={9} fill="none" stroke="#B46BFF" strokeWidth={2} opacity={0.3 + 0.6 * light} />
              </g>
            ))}
            {/* tin sparks from the latest flash */}
            {lastF > -999 && since < 22
              ? Array.from({ length: 22 }, (_, i) => {
                  const a = rand(`s05a${lastF}-${i}`) * Math.PI * 2;
                  const d = (since + 2) * rand(`s05v${lastF}-${i}`, 10, 24);
                  const x = C.x + Math.cos(a) * d, y = C.y + Math.sin(a) * d * 0.8;
                  return <line key={i} x1={x} y1={y} x2={x - Math.cos(a) * 18} y2={y - Math.sin(a) * 14} stroke={i % 3 ? "#E9C4FF" : "#FFFFFF"} strokeWidth={3} strokeLinecap="round" opacity={1 - since / 22} />;
                })
              : null}
          </svg>
        </DepthLayer>
        <DepthLayer depth="subject">
          <svg width={1920} height={1080} style={{ ...SVG, mixBlendMode: "screen" }}>
            <defs>
              <radialGradient id="s05-star">
                <stop offset="0" stopColor="#FFFFFF" />
                <stop offset="0.25" stopColor="#F4DAFF" />
                <stop offset="0.55" stopColor="#C16BFF" />
                <stop offset="0.85" stopColor="#7A22F0" stopOpacity={0.4} />
                <stop offset="1" stopColor="#4A0FB8" stopOpacity={0} />
              </radialGradient>
            </defs>
            {light > 0.01 ? <circle cx={C.x} cy={C.y} r={40 + 170 * light} fill="url(#s05-star)" opacity={Math.min(1, light * 1.2)} /> : null}
            {light > 0.01
              ? Array.from({ length: 12 }, (_, i) => {
                  const a = (i / 12) * Math.PI * 2 + frame * 0.01;
                  const Lr = (120 + 160 * ((i * 7) % 5) / 5) * light;
                  return <path key={i} d={`M ${C.x + Math.cos(a - 0.08) * 30} ${C.y + Math.sin(a - 0.08) * 30} L ${C.x + Math.cos(a) * (40 + Lr)} ${C.y + Math.sin(a) * (40 + Lr)} L ${C.x + Math.cos(a + 0.08) * 30} ${C.y + Math.sin(a + 0.08) * 30} Z`} fill="#E2B4FF" opacity={0.35 * light} />;
                })
              : null}
          </svg>
        </DepthLayer>
      </AbsoluteFill>
      <DepthLayer depth="foreground">
        <Flare x={C.x} y={C.y} color="#C77BFF" size={1.2 * Math.max(0.2, light)} streak={1700} opacity={light * 0.85} ghosts={light > 0.5} />
        <Bokeh seed="s05fg" n={8} colors={["#B46BFF", "#FF9AD8", "#FFFFFF"]} rMin={30} rMax={80} opacity={0.12 + 0.3 * light} blur={12} />
        <AbsoluteFill style={{ background: "#F4DAFF", opacity: pulseIn && fired.length < 5 ? 0.18 : 0, mixBlendMode: "screen" }} />
        <Pill frame={frame} fps={fps} at={L(W1.fifty) - 6} x={1470} y={880} size={52} color="#E9C4FF" mono>
          {commas(count)} × every second
        </Pill>
        <Grade shadows="#1A0640" highlights="#FFE0FF" strength={0.45} />
      </DepthLayer>
    </TactileStage>
  );
};
