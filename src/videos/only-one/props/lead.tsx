/**
 * Our lead in video 3 (same woman as video 2; she plays the viewer voice) and her outfits.
 * She roams: each scene dresses her for where she is. The clean-room suit is the rig's own body in white
 * (bald hair style under a drawn hood), plus nitrile gloves and overshoes.
 */
import React from "react";
import type { CharacterLook, PoseParams } from "../../../components/hybrid-kit";
import { shade, light, mix } from "../../../components/hybrid-kit";
import { LEAD as LEAD_V2 } from "../../warm-stars/lead";
import { leadPoints } from "../../warm-stars/props/homelab";

export { leadPoints };
export const LEAD: CharacterLook = LEAD_V2;

const SUIT_WHITE = "#F1EEFB";
export const SUIT: CharacterLook = {
  ...LEAD_V2,
  hairStyle: "bald",
  colors: { top: SUIT_WHITE, bottom: "#E6E2F6", shoes: "#5C8DF0", accent: "#B3A4F5" },
};

/** Hood framing her face (draw AFTER the character). `key` = room light colour for the rim. */
export const CleanroomHood: React.FC<{ head: { x: number; y: number }; headR: number; tilt: number; keyLight?: string; neck: { x: number; y: number } }> = ({ head, headR: R, tilt, keyLight = "#FFE7B0", neck }) => {
  const base = SUIT_WHITE;
  // outer hood (top + sides down to the neck) with the face opening cut out (even-odd)
  const outer = `M ${-R * 1.16} ${R * 0.2} C ${-R * 1.24} ${-R * 1.1}, ${-R * 0.6} ${-R * 1.42}, 0 ${-R * 1.42} C ${R * 0.6} ${-R * 1.42}, ${R * 1.24} ${-R * 1.1}, ${R * 1.16} ${R * 0.2} C ${R * 1.12} ${R * 0.8}, ${R * 0.8} ${R * 1.22}, ${R * 0.45} ${R * 1.3} L ${-R * 0.45} ${R * 1.3} C ${-R * 0.8} ${R * 1.22}, ${-R * 1.12} ${R * 0.8}, ${-R * 1.16} ${R * 0.2} Z`;
  const face = `M 0 ${-R * 0.86} C ${R * 0.62} ${-R * 0.86}, ${R * 0.9} ${-R * 0.42}, ${R * 0.9} ${R * 0.12} C ${R * 0.9} ${R * 0.7}, ${R * 0.5} ${R * 1.04}, 0 ${R * 1.04} C ${-R * 0.5} ${R * 1.04}, ${-R * 0.9} ${R * 0.7}, ${-R * 0.9} ${R * 0.12} C ${-R * 0.9} ${-R * 0.42}, ${-R * 0.62} ${-R * 0.86}, 0 ${-R * 0.86} Z`;
  const dx = neck.x - head.x, dy = neck.y - head.y;
  return (
    <g>
      {/* collar where the hood tucks into the suit */}
      <ellipse cx={head.x + dx} cy={head.y + dy + R * 0.05} rx={R * 0.62} ry={R * 0.26} fill={shade(base, 0.12)} />
      <g transform={`translate(${head.x} ${head.y}) rotate(${tilt})`}>
        <path d={`${outer} ${face}`} fill={base} fillRule="evenodd" />
        {/* inner rim of the opening + shade side */}
        <path d={face} fill="none" stroke={shade(base, 0.18)} strokeWidth={R * 0.1} />
        <path d={`M ${R * 0.55} ${-R * 1.25} C ${R * 1.05} ${-R * 0.95}, ${R * 1.18} ${-R * 0.2}, ${R * 1.1} ${R * 0.45}`} fill="none" stroke={shade(base, 0.12)} strokeWidth={R * 0.22} strokeLinecap="round" opacity={0.7} />
        <path d={`M ${-R * 0.9} ${-R * 0.95} C ${-R * 0.55} ${-R * 1.3}, ${-R * 0.1} ${-R * 1.36}, ${R * 0.25} ${-R * 1.34}`} fill="none" stroke={mix(light(base, 0.1), keyLight, 0.5)} strokeWidth={R * 0.12} strokeLinecap="round" />
        {/* lavender seam: her colour, kept on the suit */}
        <path d={`M 0 ${-R * 1.42} C ${R * 0.02} ${-R * 1.2}, ${R * 0.02} ${-R * 1.0}, 0 ${-R * 0.88}`} stroke="#B3A4F5" strokeWidth={R * 0.07} strokeLinecap="round" fill="none" />
      </g>
    </g>
  );
};

/** Nitrile gloves over her hands (draw after the character). */
export const Gloves: React.FC<{ hands: { x: number; y: number }[]; r: number }> = ({ hands, r }) => (
  <g>
    {hands.map((h, i) => (
      <g key={i}>
        <circle cx={h.x} cy={h.y} r={r} fill="#7B62F0" />
        <circle cx={h.x - r * 0.3} cy={h.y - r * 0.32} r={r * 0.38} fill="#A894FF" opacity={0.8} />
      </g>
    ))}
  </g>
);

/** Joints for a pose drawn at (x, y, height). */
export const joints = (pose: PoseParams, x: number, y: number, h: number) => leadPoints(pose, x, y, h);
