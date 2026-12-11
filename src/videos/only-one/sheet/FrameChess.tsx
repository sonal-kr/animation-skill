/**
 * Look sheet · frame 6 · THE MOST FOUGHT-OVER MACHINE: a dark chessboard under one hard spotlight; the machine is the
 * king piece (white body, violet port glow); pieces in flag colours close in from the dark; haze in the beam.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { TactileStage, DepthLayer, shade, light } from "../../../components/hybrid-kit";
import { Grade, Motes, SVG, Shaft, Defocus } from "../props/cine";

const VP = { x: 960, y: 260 };
/** board square corners in perspective: col/row in 0..8 (row 0 = far) */
const B = (c: number, r: number) => {
  const yN = 420, yF = 1180; // far and near board edges
  const t = Math.pow(r / 8, 1.25);
  const y = yN + (yF - yN) * t;
  const w = 520 + (2200 - 520) * t;
  return { x: VP.x - w / 2 + (w * c) / 8, y };
};

const Piece: React.FC<{ x: number; y: number; s: number; color: string; kind: "pawn" | "rook" | "bishop" }> = ({ x, y, s, color, kind }) => {
  const c = color, d = shade(color, 0.22), l = light(color, 0.18);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={56} ry={16} fill="#000" opacity={0.5} />
      <path d="M -50 0 Q -50 -22 -34 -26 H 34 Q 50 -22 50 0 Z" fill={d} />
      <path d="M -26 -26 C -20 -70, -16 -110, -20 -128 H 20 C 16 -110, 20 -70, 26 -26 Z" fill={c} />
      <path d="M -26 -26 C -20 -70, -16 -110, -20 -128 H -8 C -6 -100, -8 -60, -12 -26 Z" fill={l} opacity={0.6} />
      {kind === "pawn" ? <circle cx={0} cy={-152} r={30} fill={c} /> : null}
      {kind === "pawn" ? <circle cx={-10} cy={-162} r={10} fill={l} opacity={0.7} /> : null}
      {kind === "rook" ? <path d="M -30 -128 V -172 H -18 V -158 H -6 V -172 H 6 V -158 H 18 V -172 H 30 V -128 Z" fill={c} /> : null}
      {kind === "bishop" ? <path d="M 0 -200 C 30 -180, 30 -140, 0 -128 C -30 -140, -30 -180, 0 -200 Z" fill={c} /> : null}
      <path d="M -24 -130 H 24" stroke={d} strokeWidth={8} strokeLinecap="round" />
    </g>
  );
};

export const FrameChess: React.FC<{ t: number }> = ({ t }) => {
  const sq = [] as React.ReactNode[];
  for (let r = 0; r < 8; r++)
    for (let c = 0; c < 8; c++) {
      const a = B(c, r), b = B(c + 1, r), cc = B(c + 1, r + 1), d = B(c, r + 1);
      sq.push(<path key={`${c}-${r}`} d={`M ${a.x} ${a.y} L ${b.x} ${b.y} L ${cc.x} ${cc.y} L ${d.x} ${d.y} Z`} fill={(c + r) % 2 ? "#1A1630" : "#3A3456"} />);
    }
  const at = (c: number, r: number) => { const p = B(c + 0.5, r + 0.5); return { x: p.x, y: p.y, s: 0.45 + 0.75 * Math.pow((r + 0.5) / 8, 1.25) }; };
  const pieces: { c: number; r: number; color: string; kind: "pawn" | "rook" | "bishop" }[] = [
    { c: 1, r: 1, color: "#D8202A", kind: "rook" },
    { c: 2, r: 3, color: "#D8202A", kind: "pawn" },
    { c: 6, r: 1, color: "#2A64E8", kind: "bishop" },
    { c: 5, r: 3, color: "#2A64E8", kind: "pawn" },
    { c: 1, r: 5, color: "#FFC72C", kind: "pawn" },
    { c: 6, r: 5, color: "#E8EEF8", kind: "rook" },
    { c: 7, r: 3, color: "#16A86A", kind: "pawn" },
    { c: 0, r: 3, color: "#FF7A1A", kind: "pawn" },
  ];
  const k = at(3.5, 3.2);
  return (
    <TactileStage mode="voidNight" baseColor="#04030C" palette={{ shadow: "#020108", accents: ["#B46BFF", "#D8202A", "#2FA8F5"] }} vignette={0.7} grain={0.07}>
      <DepthLayer depth="farSky">
        <AbsoluteFill style={{ background: "radial-gradient(ellipse 50% 45% at 50% 52%, #2A2244 0%, #0C0A18 60%, #04030C 100%)" }} />
      </DepthLayer>
      <DepthLayer depth="background">
        <svg width={1920} height={1080} style={SVG}>
          {sq}
          {/* spotlight pool */}
          <ellipse cx={k.x} cy={k.y + 20} rx={520} ry={170} fill="#FFF1D8" opacity={0.18} />
        </svg>
      </DepthLayer>
      <DepthLayer depth="midground">
        <Defocus px={2.5}>
          <svg width={1920} height={1080} style={SVG}>
            {pieces.filter((p) => p.r < 3).map((p, i) => { const q = at(p.c, p.r); return <Piece key={i} x={q.x} y={q.y} s={q.s} color={p.color} kind={p.kind} />; })}
          </svg>
        </Defocus>
      </DepthLayer>
      <DepthLayer depth="subject">
        <Shaft id="spot" x1={k.x} y1={-60} x2={k.x} y2={k.y + 30} w1={60} w2={760} color="#FFF1D8" opacity={0.28} />
        <svg width={1920} height={1080} style={SVG}>
          {/* the machine as the king piece */}
          <g transform={`translate(${k.x} ${k.y}) scale(${k.s * 1.25})`}>
            <ellipse cx={0} cy={6} rx={110} ry={26} fill="#000" opacity={0.6} />
            <path d="M -100 0 Q -100 -30 -80 -36 H 80 Q 100 -30 100 0 Z" fill="#B8BCD8" />
            <rect x={-80} y={-250} width={160} height={216} rx={22} fill="#EEF0F7" />
            <rect x={-80} y={-250} width={50} height={216} rx={22} fill="#FFFFFF" opacity={0.6} />
            <rect x={30} y={-250} width={50} height={216} rx={22} fill="#C8CCE0" opacity={0.7} />
            <rect x={-80} y={-226} width={160} height={22} fill="#1C5BD8" />
            <ellipse cx={0} cy={-140} rx={34} ry={26} fill="#1A0E3A" />
            <ellipse cx={0} cy={-140} rx={26} ry={19} fill="#C77BFF" />
            <ellipse cx={0} cy={-140} rx={10} ry={8} fill="#FFFFFF" />
            {/* crown: a little cross like a king, made of a cable tray */}
            <rect x={-12} y={-310} width={24} height={64} rx={8} fill="#EEF0F7" />
            <rect x={-34} y={-292} width={68} height={22} rx={8} fill="#EEF0F7" />
          </g>
          {pieces.filter((p) => p.r >= 3).map((p, i) => { const q = at(p.c, p.r); return <Piece key={i} x={q.x} y={q.y} s={q.s} color={p.color} kind={p.kind} />; })}
        </svg>
        <Motes seed="chess" n={70} color="#FFF1D8" t={t} area={{ x: k.x - 340, y: 0, w: 680, h: 700 }} size={2.4} opacity={0.6} />
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Grade shadows="#0A0420" highlights="#FFE6C8" strength={0.45} />
      </DepthLayer>
    </TactileStage>
  );
};
