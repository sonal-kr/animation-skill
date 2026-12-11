/**
 * The lead as a drop of molten tin (S06–S07, IMAGINATION). Three states:
 *   round   — liquid-metal sphere: environment reflection band, hot specular, coloured rim, her little "bun" bead on top
 *   pancake — the pre-pulse squashes her into a wide disc (same face, squished)
 *   star    — the main pulse turns her into a violet-white plasma ball; her face glows inside it
 * `squash` blends round → pancake continuously; `plasma` blends → star. Face params mirror the rig's (brow, eyeOpen, smile).
 */
import React from "react";
import { mix, rgba } from "../../../components/hybrid-kit";

export interface DropFace {
  eyeOpen?: number; // 0..1.4
  brow?: number; // 0..1 raise
  browAngle?: number; // −1 angry … +1 worried
  smile?: number; // −1 … 1
  jaw?: number; // 0..1 open
  look?: { x: number; y: number };
  squint?: number; // 0..1
}

export const TinDroplet: React.FC<{
  id: string;
  x: number;
  y: number;
  r: number;
  squash?: number; // 0 round … 1 pancake
  plasma?: number; // 0 tin … 1 star
  face?: DropFace;
  rim?: string; // environment light colour
  env?: { sky: string; ground: string };
  t?: number;
  /** 0..1: how dark it is around her (the body falls into shadow, eyes + rim stay) */
  dark?: number;
}> = ({ id, x, y, r, squash = 0, plasma = 0, face = {}, rim = "#FF3A4A", env = { sky: "#3A3C66", ground: "#0C0A1C" }, t = 0, dark = 0 }) => {
  const sx = 1 + 0.75 * squash;
  const sy = 1 - 0.58 * squash;
  const rx = r * sx, ry = r * sy;
  const { eyeOpen = 1, brow = 0.5, browAngle = 0, smile = 0.2, jaw = 0, look = { x: 0, y: 0 }, squint = 0 } = face;
  const P = plasma;
  const pulse = 1 + 0.04 * Math.sin(t * 0.9) * P;

  // face geometry (scaled into the squashed body)
  const eyeY = -ry * 0.12;
  const eyeDX = rx * (0.36 - 0.06 * squash);
  const eyeR = r * 0.17;
  const eyeH = eyeR * Math.max(0.12, eyeOpen) * (1 - 0.55 * squint) * (1 - 0.25 * squash);
  const featureInk = mix("#1E1030", "#5A1AA8", P);
  const sclera = mix("#FFFDF6", "#FFFFFF", P);
  const mouthY = ry * 0.4;
  const mw = rx * 0.26 * (1 + 0.4 * squash);
  // unhappy + open → a round "oh" mouth, so a frown never reads as a grin
  const oh = mouthY + r * 0.24 * jaw + r * 0.04;
  const mouth = jaw > 0.15 && smile < -0.2
    ? `M 0 ${mouthY - r * 0.02} C ${mw * 0.42} ${mouthY - r * 0.02}, ${mw * 0.42} ${oh}, 0 ${oh} C ${-mw * 0.42} ${oh}, ${-mw * 0.42} ${mouthY - r * 0.02}, 0 ${mouthY - r * 0.02} Z`
    : jaw > 0.15
    ? `M ${-mw * 0.55} ${mouthY} Q 0 ${mouthY - r * 0.04} ${mw * 0.55} ${mouthY} Q ${mw * 0.5} ${mouthY + r * 0.28 * jaw} 0 ${mouthY + r * 0.3 * jaw} Q ${-mw * 0.5} ${mouthY + r * 0.28 * jaw} ${-mw * 0.55} ${mouthY} Z`
    : `M ${-mw} ${mouthY} Q 0 ${mouthY + r * 0.22 * smile} ${mw} ${mouthY}`;

  return (
    <g transform={`translate(${x} ${y})`}>
      <defs>
        <radialGradient id={`dt-${id}`} cx="0.36" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.18" stopColor="#E8ECF8" />
          <stop offset="0.5" stopColor="#A6ADC6" />
          <stop offset="0.82" stopColor="#5A6084" />
          <stop offset="1" stopColor="#2A2C48" />
        </radialGradient>
        <linearGradient id={`de-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={env.sky} stopOpacity={0.45} />
          <stop offset="0.42" stopColor={env.sky} stopOpacity={0.12} />
          <stop offset="0.6" stopColor={env.ground} stopOpacity={0.4} />
          <stop offset="1" stopColor={env.ground} stopOpacity={0.15} />
        </linearGradient>
        <linearGradient id={`dr-${id}`} x1="1" y1="0" x2="0.2" y2="1">
          <stop offset="0" stopColor={rim} stopOpacity={0} />
          <stop offset="0.45" stopColor={rim} stopOpacity={0.15} />
          <stop offset="0.75" stopColor={rim} stopOpacity={0.9} />
          <stop offset="1" stopColor={rim} stopOpacity={0.5} />
        </linearGradient>
        <filter id={`drb-${id}`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={r * 0.06} /></filter>
        <radialGradient id={`dp-${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.35" stopColor="#F4DAFF" />
          <stop offset="0.65" stopColor="#C16BFF" />
          <stop offset="0.88" stopColor="#7A22F0" />
          <stop offset="1" stopColor="#4A0FB8" />
        </radialGradient>
        <radialGradient id={`dc-${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#E9C4FF" stopOpacity={0.9} />
          <stop offset="0.3" stopColor="#B44BFF" stopOpacity={0.5} />
          <stop offset="0.65" stopColor="#7A22F0" stopOpacity={0.16} />
          <stop offset="1" stopColor="#5A10D0" stopOpacity={0} />
        </radialGradient>
      </defs>

      {/* plasma corona + rays (behind) */}
      {P > 0.01 ? (
        <g style={{ mixBlendMode: "screen" }} opacity={P}>
          <circle r={r * 3.4 * pulse} fill={`url(#dc-${id})`} />
          {Array.from({ length: 16 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2 + t * 0.01;
            const L = r * (2.2 + 0.9 * ((i * 7) % 5) / 5);
            return <path key={i} d={`M ${Math.cos(a - 0.09) * r * 0.8} ${Math.sin(a - 0.09) * r * 0.8} L ${Math.cos(a) * L} ${Math.sin(a) * L} L ${Math.cos(a + 0.09) * r * 0.8} ${Math.sin(a + 0.09) * r * 0.8} Z`} fill="#E2B4FF" opacity={0.22 + 0.2 * (((i * 5) % 3) / 2)} filter={`url(#drb-${id})`} />;
          })}
        </g>
      ) : null}

      {/* tin body */}
      <g opacity={1 - P}>
        {/* her bun bead */}
        <circle cx={0} cy={-ry - r * 0.12 * (1 - squash)} r={r * 0.26 * (1 - 0.6 * squash)} fill={`url(#dt-${id})`} />
        <ellipse rx={rx} ry={ry} fill={`url(#dt-${id})`} />
        <ellipse rx={rx} ry={ry} fill={`url(#de-${id})`} style={{ mixBlendMode: "multiply" }} opacity={0.75} />
        {/* coloured rim (environment light) */}
        <ellipse rx={rx - r * 0.05} ry={ry - r * 0.05} fill="none" stroke={`url(#dr-${id})`} strokeWidth={r * 0.1} />
        {/* hot specular */}
        <ellipse cx={-rx * 0.38} cy={-ry * 0.46} rx={rx * 0.2} ry={ry * 0.12} fill="#FFFFFF" transform={`rotate(-28 ${-rx * 0.38} ${-ry * 0.46})`} />
        <circle cx={-rx * 0.16} cy={-ry * 0.62} r={r * 0.045} fill="#FFFFFF" />
        <circle cx={0} cy={-ry - r * 0.18 * (1 - squash)} r={r * 0.06} fill="#FFFFFF" opacity={0.9} />
      </g>

      {/* darkness: the body falls into shadow, a thin rim survives */}
      {dark > 0.01 ? <ellipse rx={rx} ry={ry} fill="#05030C" opacity={0.86 * dark} /> : null}
      {dark > 0.01 ? <circle cx={0} cy={-ry - r * 0.12 * (1 - squash)} r={r * 0.27 * (1 - 0.6 * squash)} fill="#05030C" opacity={0.8 * dark} /> : null}
      {dark > 0.01 ? <ellipse rx={rx - r * 0.03} ry={ry - r * 0.03} fill="none" stroke={rim} strokeWidth={r * 0.05} opacity={0.6 * dark} /> : null}

      {/* plasma ball */}
      {P > 0.01 ? <ellipse rx={rx * (1 + 0.5 * P) * pulse} ry={ry * (1 + 0.5 * P) * pulse + r * 0.5 * P * squash} fill={`url(#dp-${id})`} opacity={P} /> : null}

      {/* face */}
      <g>
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <ellipse cx={sd * eyeDX} cy={eyeY} rx={eyeR} ry={eyeH} fill={sclera} opacity={1 - 0.35 * P} />
            <ellipse cx={sd * eyeDX + look.x * eyeR * 0.4} cy={eyeY + look.y * eyeH * 0.35} rx={eyeR * 0.58} ry={Math.min(eyeH, eyeR * 0.62)} fill={featureInk} />
            <circle cx={sd * eyeDX + look.x * eyeR * 0.4 - eyeR * 0.2} cy={eyeY + look.y * eyeH * 0.35 - eyeR * 0.22} r={eyeR * 0.18} fill="#FFFFFF" />
            {/* brow */}
            <path
              d={`M ${sd * eyeDX - eyeR * 1.05} ${eyeY - eyeR * (1.35 + 0.6 * brow) - sd * 0 + (sd < 0 ? 1 : -1) * 0} Q ${sd * eyeDX} ${eyeY - eyeR * (1.6 + 0.6 * brow)} ${sd * eyeDX + eyeR * 1.05} ${eyeY - eyeR * (1.35 + 0.6 * brow)}`}
              transform={`rotate(${sd * browAngle * 14} ${sd * eyeDX} ${eyeY - eyeR * 1.5})`}
              stroke={featureInk}
              strokeWidth={r * 0.06}
              strokeLinecap="round"
              fill="none"
            />
          </g>
        ))}
        <path d={mouth} stroke={featureInk} strokeWidth={r * 0.06} strokeLinecap="round" fill={jaw > 0.15 ? mix("#7A1E3E", "#5A1AA8", P) : "none"} />
        {/* cheeks */}
        {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * eyeDX * 1.25} cy={mouthY - r * 0.06} rx={r * 0.1} ry={r * 0.055} fill={rgba(mix("#FF8FA8", "#FFFFFF", P), 0.45 * (1 - 0.8 * dark))} />)}
      </g>
    </g>
  );
};
