/**
 * S51 · Fought Over (global 29350–29860, offset 29350) — CHAPTER FIVE. The matchMorph turns her booklet into a
 * chessboard seen straight from above in a dark room, one spotlight on it. The brass plate in the near border engraves
 * CHAPTER FIVE · THE MOST FOUGHT-OVER MACHINE. "which makes this machine": the machine lands in the centre as the
 * piece everyone wants (violet window glowing) and the camera cranes down from top-down to a low angle. "one of the
 * most powerful objects": flag-coloured pieces slam onto the board around it (US, NL, CN, JP, DE, KR). "in world
 * politics": the light turns cold, a red rim catches every piece. "Under pressure from the United States": a tall US
 * queen slides up against the orange NL rook, which leans; a dashed path runs from the machine to the red CN piece.
 * "the Netherlands": the rook slides into that path and blocks it (✕). whip(right) to the gate.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, AbsoluteFill } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack, ImpactBurst } from "../../../components/hybrid-kit";
import { Grade, SVG, Motes } from "../props/cine";
import { Pill } from "../props/camera";
import { EuvMachine } from "../props/machine";
import { Board, Piece, project, F, FRAME_HALF, NEAR, type Cam, type Flag, type Kind } from "../props/chess";
import { P13, W13 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const CAM0: Cam = { phi: 89.9, D: 14.6, tx: 0, tz: 0.32, yaw: 0 };
/** the board's outer frame on screen at frame 0 (matchMorph target) */
export const S51_BOARD_PATH = (() => {
  const c = [project({ x: -FRAME_HALF, y: 0, z: -FRAME_HALF }, CAM0), project({ x: FRAME_HALF, y: 0, z: -FRAME_HALF }, CAM0), project({ x: FRAME_HALF, y: 0, z: NEAR }, CAM0), project({ x: -FRAME_HALF, y: 0, z: NEAR }, CAM0)];
  return `M ${c.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L ")} Z`;
})();

type PieceDef = { id: string; flag: Flag; kind: Kind; H: number; X: number; Z: number };
const RING: PieceDef[] = [
  { id: "cn", flag: "CN", kind: "bishop", H: 1.45, X: 2.5, Z: 2.5 },
  { id: "us", flag: "US", kind: "queen", H: 1.95, X: -2.5, Z: 3.5 },
  { id: "nl", flag: "NL", kind: "rook", H: 1.25, X: -1.5, Z: 2.5 },
  { id: "jp", flag: "JP", kind: "bishop", H: 1.35, X: -2.5, Z: -1.5 },
  { id: "de", flag: "DE", kind: "pawn", H: 0.95, X: -3.5, Z: 0.5 },
  { id: "kr", flag: "KR", kind: "pawn", H: 0.95, X: 3.5, Z: -0.5 },
  { id: "us2", flag: "US", kind: "pawn", H: 0.95, X: -0.5, Z: -3.5 },
  { id: "cn2", flag: "CN", kind: "pawn", H: 0.95, X: 3.5, Z: 1.5 },
  { id: "de2", flag: "DE", kind: "bishop", H: 1.35, X: 2.5, Z: -2.5 },
  { id: "jp2", flag: "JP", kind: "pawn", H: 0.95, X: 1.5, Z: -3.5 },
  { id: "nl2", flag: "NL", kind: "pawn", H: 0.95, X: -1.5, Z: -2.5 },
  { id: "kr2", flag: "KR", kind: "pawn", H: 0.95, X: -3.5, Z: -2.5 },
];
const MW = 3.5, MH = MW * (660 / 1500), MB = 0.12;

export const S51FoughtOver: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P13.S51.offset;
  const L = (g: number) => g - o;
  const t = frame + 1500;

  const camT = springTrack(frame, fps, [
    { frame: 0, value: CAM0 },
    { frame: 40, value: { phi: 89.9, D: 12.4, tx: 0, tz: 1.3, yaw: 0 } },
    { frame: L(W13.machine) + 6, value: { phi: 44, D: 12.6, tx: 0, tz: 0.7, yaw: -8 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W13.world) - 10, value: { phi: 30, D: 11.4, tx: 0, tz: 0.6, yaw: -14 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W13.under) - 12, value: { phi: 26, D: 10.2, tx: -0.9, tz: 1.4, yaw: -18 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W13.netherlands) - 10, value: { phi: 29, D: 10.6, tx: 0.4, tz: 1.0, yaw: -10 }, preset: "TACTILE_WEIGHT" },
  ]);
  const cam: Cam = { ...camT, yaw: camT.yaw + 0.6 * Math.sin(frame / 50) };

  // ── plate + light ──
  const plate = [32, 40, 48, 56].map((f0) => interpolate(frame, [f0, f0 + 6], [0, 1], clamp));
  const sheen = interpolate(frame, [62, 104], [0, 1], clamp);
  const light = interpolate(frame, [0, 30, L(W13.machine) + 20], [0.75, 0.8, 1], clamp);
  const red = interpolate(frame, [L(W13.world) - 4, L(W13.politics) + 10], [0, 1], clamp);

  // ── the machine drops in ──
  const MDROP = L(W13.machine) + 4;
  const mk = springAt(frame, fps, "HEAVY_SLAM", MDROP - 14);
  const mLift = 4 * (1 - Math.min(1, mk));
  const mO = Math.min(1, mk * 4);

  // ── pieces ──
  const P0 = L(W13.most) + 2;
  const drop = (i: number) => P0 + i * 4;
  const US0 = L(W13.pressure) - 6, NL0 = L(W13.netherlands) - 6;
  const usK = springAt(frame, fps, "TACTILE_WEIGHT", US0);
  const nlK = springAt(frame, fps, "HEAVY_SLAM", NL0);
  const usFollow = springAt(frame, fps, "TACTILE_WEIGHT", NL0 + 4);
  const pos = (d: PieceDef) => {
    if (d.id === "us") {
      const a = { x: -2.5 + 0.35 * usK, z: 3.5 - 0.75 * usK };
      return { X: a.x + (-0.6 - a.x) * usFollow, Z: a.z + (2.6 - a.z) * usFollow };
    }
    if (d.id === "nl") return { X: -1.5 + 3.0 * nlK, Z: 2.5 - 1.0 * nlK };
    return { X: d.X, Z: d.Z };
  };
  const pushLean = d0(frame, US0 + 14, NL0) * -9;
  const pathO = interpolate(frame, [L(W13.under) + 4, L(W13.under) + 20], [0, 1], clamp);
  const blocked = springAt(frame, fps, "SNAPPY_POP", NL0 + 12);

  type Item = { d: number; node: React.ReactNode };
  const items: Item[] = [];
  RING.forEach((pd, i) => {
    const k = springAt(frame, fps, "HEAVY_SLAM", drop(i) - 12);
    if (k <= 0.001) return;
    const p = pos(pd);
    const lift = 3 * (1 - Math.min(1, k)) + 0.03 * Math.sin(t * 0.05 + i);
    const lean = pd.id === "nl" ? pushLean + (nlK > 0.02 && nlK < 0.98 ? -6 * Math.sin(nlK * Math.PI) : 0) : pd.id === "us" ? -4 * usK * (1 - usFollow) : 0;
    const base = project({ x: p.X, y: 0, z: p.Z }, cam);
    items.push({ d: base.d, node: <Piece key={pd.id} cam={cam} X={p.X} Z={p.Z} H={pd.H} kind={pd.kind} flag={pd.flag} lift={Math.max(0, lift)} lean={lean} o={Math.min(1, k * 4)} red={red} id={`s51${pd.id}`} /> });
  });
  // the machine on its round base
  {
    const b = project({ x: 0, y: mLift, z: 0 }, cam);
    const g = project({ x: 0, y: 0, z: 0 }, cam);
    const top = project({ x: 0, y: mLift + MB + MH, z: 0 }, cam);
    const bt = project({ x: 0, y: mLift + MB, z: 0 }, cam);
    const rx = (F / b.d) * 1.95;
    const sinp = Math.max(0.12, Math.sin((cam.phi * Math.PI) / 180));
    const sxm = ((F / b.d) * MW) / 1500;
    const sym = Math.max(0.01, (bt.y - top.y) / 660);
    items.push({
      d: b.d,
      node: (
        <g key="machine" opacity={mO}>
          <ellipse cx={g.x + rx * 0.3} cy={g.y + 6} rx={rx * 1.15} ry={rx * sinp * 1.15} fill="#05030A" opacity={0.6} style={{ filter: "blur(6px)" }} />
          <ellipse cx={b.x} cy={b.y} rx={rx} ry={rx * sinp} fill="#2A2238" />
          <rect x={b.x - rx} y={bt.y} width={rx * 2} height={Math.max(0, b.y - bt.y)} fill="#241C30" />
          <ellipse cx={bt.x} cy={bt.y} rx={rx} ry={rx * sinp} fill="#4A3E5E" stroke="#C99BFF" strokeOpacity={0.7} strokeWidth={3} />
          <g transform={`translate(${bt.x} ${bt.y}) scale(${sxm} ${sym}) translate(-750 0)`}>
            <EuvMachine x={0} y={0} s={1} t={t} glow={1} pipes={false} id="s51m" keyLight="#DFF6FF" ambient="#5A4A8A" />
          </g>
          <ellipse cx={bt.x} cy={bt.y - (bt.y - top.y) * 0.5} rx={rx * 1.2} ry={(bt.y - top.y) * 0.9} fill="#B46BFF" opacity={0.12 * mO} style={{ filter: "blur(30px)", mixBlendMode: "screen" }} />
        </g>
      ),
    });
  }
  items.sort((a, b) => b.d - a.d);

  // the dashed path machine → CN, and the block
  const pa = project({ x: 0.95, y: 0.02, z: 0.95 }, cam), pb = project({ x: 2.2, y: 0.02, z: 2.2 }, cam);
  const nlNow = pos(RING[2]);
  const bx = project({ x: nlNow.X, y: 1.6, z: nlNow.Z }, cam);
  const xMark = project({ x: 2.05, y: 0.35, z: 2.05 }, cam);
  const usNow = pos(RING[1]);
  const usTop = project({ x: usNow.X, y: 2.3, z: usNow.Z }, cam);
  const machineScreen = project({ x: 0, y: MB + MH * 0.6, z: 0 }, cam);

  return (
    <TactileStage mode="voidNight" baseColor="#081216" palette={{ shadow: "#04080A", accents: ["#BFF6FF", "#FF4A5A", "#B46BFF"] }} vignette={0.6} grain={0.05}>
      <DepthLayer depth="subject">
        <AbsoluteFill>
          <svg width={1920} height={1080} style={SVG}>
            <defs>
              <radialGradient id="s51-room" cx="0.5" cy="0.45" r="0.7">
                <stop offset="0" stopColor="#1A3438" />
                <stop offset="0.6" stopColor="#0A161A" />
                <stop offset="1" stopColor="#04080A" />
              </radialGradient>
            </defs>
            <rect x={0} y={0} width={1920} height={1080} fill="url(#s51-room)" />
            <rect x={0} y={0} width={1920} height={1080} fill="#FF2A3A" opacity={0.06 * red} />
            {/* the spotlight cone from above */}
            <path d="M 820 -40 L 1100 -40 L 1600 1080 L 320 1080 Z" fill="#BFF6FF" opacity={0.035 * light} />
            <Board cam={cam} light={light} red={red} plate={plate} sheen={sheen} />
            {pathO > 0.01 ? (
              <g opacity={pathO}>
                <line x1={pa.x} y1={pa.y} x2={pb.x} y2={pb.y} stroke="#C99BFF" strokeWidth={6} strokeDasharray="14 12" strokeLinecap="round" />
                <circle cx={pb.x} cy={pb.y} r={9} fill="#C99BFF" />
              </g>
            ) : null}
            {items.map((it) => it.node)}
            {blocked > 0.01 ? (
              <g transform={`translate(${xMark.x} ${xMark.y}) scale(${Math.min(1.08, blocked)})`}>
                <circle r={40} fill="#FF3A4A" opacity={0.25} style={{ filter: "blur(6px)" }} />
                <path d="M -22 -22 L 22 22 M 22 -22 L -22 22" stroke="#FF4A5A" strokeWidth={11} strokeLinecap="round" />
              </g>
            ) : null}
            {/* US pressure: chevrons from the queen toward the rook */}
            {frame > US0 + 8 && frame < NL0 + 4
              ? [0, 1, 2].map((i) => {
                  const ph = ((frame - US0) / 18 + i / 3) % 1;
                  const a = project({ x: usNow.X + 0.3 + ph * 0.5, y: 1.0, z: usNow.Z - 0.3 - ph * 0.5 }, cam);
                  return <path key={i} d={`M ${a.x - 12} ${a.y - 14} L ${a.x + 6} ${a.y} L ${a.x - 12} ${a.y + 14}`} stroke="#FF6A7A" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(ph * Math.PI)} />;
                })
              : null}
            <Motes seed="s51m" n={30} color="#BFF6FF" t={t} area={{ x: 300, y: 0, w: 1300, h: 1000 }} size={2} opacity={0.25} />
          </svg>
          <ImpactBurst at={MDROP} x={machineScreen.x} y={machineScreen.y + 60} color="#C99BFF" radius={420} flatten={0.35} particles={10} seed="s51md" />
          {RING.map((pd, i) => {
            const p = pos(pd);
            const s = project({ x: p.X, y: 0, z: p.Z }, cam);
            return <ImpactBurst key={pd.id} at={drop(i)} x={s.x} y={s.y} color="#BFF6FF" radius={110} flatten={0.35} particles={3} seed={`s51p${i}`} />;
          })}
          <ImpactBurst at={NL0 + 12} x={bx.x} y={bx.y + 40} color="#FF6A7A" radius={220} flatten={0.4} particles={6} seed="s51nl" />
        </AbsoluteFill>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Pill frame={frame} fps={fps} at={L(W13.pressure)} out={NL0 - 4} x={usTop.x} y={usTop.y - 40} color="#FFD6DA" bg="rgba(30,8,14,0.9)" size={40}>
          US pressure
        </Pill>
        <Pill frame={frame} fps={fps} at={NL0 + 14} x={bx.x + 40} y={bx.y - 120} color="#FFD6DA" bg="rgba(30,8,14,0.9)" size={40}>
          the Netherlands says no
        </Pill>
        <Grade shadows="#04101A" highlights="#DFF6FF" strength={0.22} />
      </DepthLayer>
    </TactileStage>
  );
};

/** 0 → 1 → 0 hump between two frames (pressure lean) */
function d0(frame: number, a: number, b: number) {
  if (frame <= a || frame >= b) return 0;
  const k = (frame - a) / (b - a);
  return Math.min(1, k * 4) * Math.min(1, (1 - k) * 6);
}
