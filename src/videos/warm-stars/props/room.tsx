/**
 * Warm Stars — S05 props: an isometric cutaway space-station module (magentaPlasma, cosy interior),
 * the wall screen showing the warm candidate, the "ALIENS?" dial, and the three story cards.
 * Isometric axes: a → down-left, b → down-right (from the back floor corner), h → up.
 */
import React from "react";
import { rand, breathe, rgba, shade, light, Glow } from "../../../components/hybrid-kit";
import { FONT } from "./space";

export const BF = { x: 860, y: 700 };
export const WALL_H = 430;
export const LEFT_LEN = 640;
export const RIGHT_LEN = 720;
const COS = 0.866;

export const iso = (a: number, b: number, h = 0) => ({ x: BF.x - a * COS + b * COS, y: BF.y + a * 0.5 + b * 0.5 - h });
const pts = (p: { x: number; y: number }[]) => p.map((q) => `${q.x},${q.y}`).join(" ");

/** CSS transform placing a local 2D plane (X right, Y down from the wall top) on a wall. */
export const rightWallMatrix = () => `matrix(${COS}, 0.5, 0, 1, ${BF.x}, ${BF.y - WALL_H})`;
export const leftWallMatrix = () => {
  const lt = iso(LEFT_LEN, 0, WALL_H);
  return `matrix(${COS}, -0.5, 0, 1, ${lt.x}, ${lt.y})`;
};
/** screen centre in frame px */
export const SCREEN = { u0: 90, u1: 560, y0: 40, y1: 320 };
export const screenCentre = () => {
  const u = (SCREEN.u0 + SCREEN.u1) / 2;
  const y = (SCREEN.y0 + SCREEN.y1) / 2;
  return { x: BF.x + COS * u, y: BF.y - WALL_H + 0.5 * u + y };
};

/** Iso box (top + two front faces), light from top-left. */
const Box: React.FC<{ a0: number; a1: number; b0: number; b1: number; h: number; color: string; z?: number }> = ({ a0, a1, b0, b1, h, color, z = 0 }) => (
  <>
    <polygon points={pts([iso(a1, b0, z), iso(a1, b1, z), iso(a1, b1, z + h), iso(a1, b0, z + h)])} fill={light(color, 0.03)} />
    <polygon points={pts([iso(a0, b1, z), iso(a1, b1, z), iso(a1, b1, z + h), iso(a0, b1, z + h)])} fill={shade(color, 0.06)} />
    <polygon points={pts([iso(a0, b0, z + h), iso(a1, b0, z + h), iso(a1, b1, z + h), iso(a0, b1, z + h)])} fill={light(color, 0.1)} />
  </>
);

/** Station module shell: hull underside, floor, two padded walls with cut hull edges, rails, porthole, desk, shelf. */
export const RoomShell: React.FC<{ frame: number }> = ({ frame }) => {
  const T = 26; // wall thickness
  const BT = iso(0, 0, WALL_H);
  const LT = iso(LEFT_LEN, 0, WALL_H);
  const RT = iso(0, RIGHT_LEN, WALL_H);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {/* pressure hull under the floor (the cut shows its thickness) */}
      <polygon points={pts([iso(LEFT_LEN + 24, -24), iso(LEFT_LEN + 24, RIGHT_LEN + 24), iso(-24, RIGHT_LEN + 24), iso(-24, -24)])} fill="#8A7EA8" transform="translate(0 56)" />
      <polygon points={pts([iso(LEFT_LEN + 24, -24), iso(LEFT_LEN + 24, RIGHT_LEN + 24), iso(-24, RIGHT_LEN + 24), iso(-24, -24)])} fill="#D8D0E8" transform="translate(0 30)" />
      {/* floor */}
      <polygon points={pts([iso(0, 0), iso(LEFT_LEN, 0), iso(LEFT_LEN, RIGHT_LEN), iso(0, RIGHT_LEN)])} fill="#3A0A3E" />
      {Array.from({ length: 8 }, (_, i) => (
        <line key={`fa${i}`} x1={iso(i * 80, 0).x} y1={iso(i * 80, 0).y} x2={iso(i * 80, RIGHT_LEN).x} y2={iso(i * 80, RIGHT_LEN).y} stroke="#4A1250" strokeWidth={3} />
      ))}
      {Array.from({ length: 9 }, (_, i) => (
        <line key={`fb${i}`} x1={iso(0, i * 80).x} y1={iso(0, i * 80).y} x2={iso(LEFT_LEN, i * 80).x} y2={iso(LEFT_LEN, i * 80).y} stroke="#4A1250" strokeWidth={3} />
      ))}
      {/* rug */}
      <ellipse cx={iso(330, 330).x} cy={iso(330, 330).y} rx={250} ry={125} fill="#6A1E9E" />
      <ellipse cx={iso(330, 330).x} cy={iso(330, 330).y} rx={200} ry={98} fill="none" stroke="#C23BE8" strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" />
      {/* left wall (lit) */}
      <polygon points={pts([iso(0, 0), iso(LEFT_LEN, 0), LT, BT])} fill="#6A1E9E" />
      <polygon points={pts([iso(0, 0), iso(LEFT_LEN, 0), iso(LEFT_LEN, 0, 60), iso(0, 0, 60)])} fill="#4A1270" />
      {/* right wall (shade) */}
      <polygon points={pts([iso(0, 0), iso(0, RIGHT_LEN), RT, BT])} fill="#4A1270" />
      <polygon points={pts([iso(0, 0), iso(0, RIGHT_LEN), iso(0, RIGHT_LEN, 60), iso(0, 0, 60)])} fill="#3A0A3E" />
      {/* cut edges (wall tops + ends) */}
      <polygon points={pts([LT, BT, { x: BT.x, y: BT.y - T * 1.2 }, { x: LT.x - T, y: LT.y - T * 0.6 }])} fill="#F2ECFA" />
      <polygon points={pts([BT, RT, { x: RT.x + T, y: RT.y - T * 0.6 }, { x: BT.x, y: BT.y - T * 1.2 }])} fill="#D8D0E8" />
      <polygon points={pts([iso(LEFT_LEN, 0), LT, { x: LT.x - T, y: LT.y - T * 0.6 }, { x: iso(LEFT_LEN, 0).x - T, y: iso(LEFT_LEN, 0).y - T * 0.6 }])} fill="#B9AFC9" />
      <polygon points={pts([iso(0, RIGHT_LEN), RT, { x: RT.x + T, y: RT.y - T * 0.6 }, { x: iso(0, RIGHT_LEN).x + T, y: iso(0, RIGHT_LEN).y - T * 0.6 }])} fill="#8A7EA8" />
      {/* padded wall panels */}
      {Array.from({ length: 5 }, (_, i) =>
        [0, 1].map((r) => {
          const a0 = 30 + i * 122;
          const h0 = 40 + r * 190;
          return <polygon key={`pl${i}${r}`} points={pts([iso(a0, 0, h0), iso(a0 + 104, 0, h0), iso(a0 + 104, 0, h0 + 170), iso(a0, 0, h0 + 170)])} fill="#7A2AAE" opacity={0.55} />;
        }),
      )}
      {Array.from({ length: 6 }, (_, i) =>
        [0, 1].map((r) => {
          const b0 = 20 + i * 116;
          const h0 = 40 + r * 190;
          return <polygon key={`pr${i}${r}`} points={pts([iso(0, b0, h0), iso(0, b0 + 98, h0), iso(0, b0 + 98, h0 + 170), iso(0, b0, h0 + 170)])} fill="#5A1A86" opacity={0.5} />;
        }),
      )}
      {/* handrails */}
      <line x1={iso(40, 0, 205).x} y1={iso(40, 0, 205).y} x2={iso(600, 0, 205).x} y2={iso(600, 0, 205).y} stroke="#FFC93A" strokeWidth={10} strokeLinecap="round" />
      <line x1={iso(0, 590, 120).x} y1={iso(0, 590, 120).y} x2={iso(0, 700, 120).x} y2={iso(0, 700, 120).y} stroke="#FFC93A" strokeWidth={10} strokeLinecap="round" />
      {/* porthole on the right wall: Earth below */}
      <ellipse cx={iso(0, 650, 290).x} cy={iso(0, 650, 290).y} rx={44} ry={60} fill="#D8D0E8" transform={`rotate(-14 ${iso(0, 650, 290).x} ${iso(0, 650, 290).y})`} />
      <ellipse cx={iso(0, 650, 290).x} cy={iso(0, 650, 290).y} rx={33} ry={47} fill="#0C0A2A" transform={`rotate(-14 ${iso(0, 650, 290).x} ${iso(0, 650, 290).y})`} />
      <ellipse cx={iso(0, 650, 290).x + 6} cy={iso(0, 650, 290).y + 30} rx={34} ry={20} fill="#3B8CE8" opacity={0.9} />
      {/* cable run along the floor seam */}
      <path d={`M ${iso(600, 0, 6).x} ${iso(600, 0, 6).y} L ${iso(0, 0, 6).x} ${iso(0, 0, 6).y} L ${iso(0, 110, 6).x} ${iso(0, 110, 6).y}`} stroke="#2FD5F5" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.6} />
      {/* screen glow pooled on the floor */}
      <ellipse cx={iso(150, 330).x} cy={iso(150, 330).y} rx={260} ry={90} fill={rgba("#FF8A3A", 0.1 + 0.03 * Math.sin(frame / 11))} />
      {/* desk under the screen */}
      <Box a0={0} a1={120} b0={120} b1={540} h={150} color="#2A0A4A" />
      <Box a0={20} a1={70} b0={430} b1={500} h={40} z={150} color="#8A3BFF" />
      {/* mug */}
      <Box a0={60} a1={90} b0={190} b1={220} h={34} z={150} color="#FFE36A" />
      {/* shelf with jars on the left wall */}
      {[0, 1, 2].map((i) => (
        <Box key={i} a0={500 - i * 56} a1={540 - i * 56} b0={0} b1={40} h={40 + i * 10} z={300} color={["#2FD5F5", "#FF3DF0", "#FFE36A"][i]} />
      ))}
      <polygon points={pts([iso(560, 0, 300), iso(360, 0, 300), iso(360, 50, 300), iso(560, 50, 300)])} fill="#2A0A4A" />
    </svg>
  );
};

/** The wall screen content (local plane), showing the warm candidate with its faint ghost rings. */
export const WallScreen: React.FC<{ frame: number; fps: number; glow: number }> = ({ frame, fps, glow }) => {
  const { u0, u1, y0, y1 } = SCREEN;
  const cx = (u0 + u1) / 2;
  const cy = (y0 + y1) / 2;
  const b = 0.8 + 0.2 * breathe(frame, fps, 1.8, "ws");
  return (
    <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: rightWallMatrix() }}>
      <svg width={RIGHT_LEN} height={WALL_H} style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id="ws-g" cx="50%" cy="50%" r="60%">
            <stop offset="0" stopColor="#3A0A3E" />
            <stop offset="1" stopColor="#12042A" />
          </radialGradient>
          <radialGradient id="ws-star" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#FFE9D6" stopOpacity={1} />
            <stop offset="0.2" stopColor="#FF8A3A" stopOpacity={0.9 * glow} />
            <stop offset="1" stopColor="#FF5A1A" stopOpacity={0} />
          </radialGradient>
        </defs>
        <rect x={u0 - 16} y={y0 - 16} width={u1 - u0 + 32} height={y1 - y0 + 32} rx={26} fill="#1A0838" />
        <rect x={u0} y={y0} width={u1 - u0} height={y1 - y0} rx={16} fill="url(#ws-g)" />
        {Array.from({ length: 40 }, (_, i) => (
          <circle key={i} cx={rand(`ws-x${i}`, u0 + 10, u1 - 10)} cy={rand(`ws-y${i}`, y0 + 10, y1 - 10)} r={rand(`ws-r${i}`, 0.8, 2)} fill="#E4DEFF" opacity={0.6} />
        ))}
        <circle cx={cx} cy={cy} r={90 * b} fill="url(#ws-star)" />
        {[34, 48, 62].map((r, i) => (
          <circle key={r} cx={cx} cy={cy} r={r} fill="none" stroke="#B3A4F5" strokeWidth={2} strokeDasharray="2 8" strokeLinecap="round" opacity={0.35 - i * 0.07} />
        ))}
        {/* scan lines + target brackets */}
        {Array.from({ length: 14 }, (_, i) => (
          <rect key={`l${i}`} x={u0} y={y0 + i * 20 + ((frame * 0.6) % 20)} width={u1 - u0} height={2} fill="#FFFFFF" opacity={0.04} />
        ))}
        {[-1, 1].map((sx) =>
          [-1, 1].map((sy) => (
            <path key={`${sx}${sy}`} d={`M ${cx + sx * 110} ${cy + sy * 70} h ${-sx * 26} M ${cx + sx * 110} ${cy + sy * 70} v ${-sy * 26}`} stroke="#FF3DF0" strokeWidth={5} strokeLinecap="round" />
          )),
        )}
        <rect x={u0} y={y0} width={u1 - u0} height={y1 - y0} rx={16} fill="none" stroke="#E05BFF" strokeWidth={4} strokeOpacity={0.5} />
      </svg>
    </div>
  );
};

/** "ALIENS?" dial on the left wall. needle: −90 (NO) … +90 (YES). */
export const AliensDial: React.FC<{ needle: number; yes: number }> = ({ needle, yes }) => {
  const c = { x: 300, y: 270 };
  const R = 150;
  const arc = (a0: number, a1: number) => {
    const p = (a: number) => ({ x: c.x + Math.sin((a * Math.PI) / 180) * R, y: c.y - Math.cos((a * Math.PI) / 180) * R });
    const s = p(a0);
    const e = p(a1);
    return `M ${s.x} ${s.y} A ${R} ${R} 0 0 1 ${e.x} ${e.y}`;
  };
  const zones: [number, number, string, string][] = [
    [-88, -32, "#2FD5F5", "NO"],
    [-28, 28, "#FFE36A", "MAYBE"],
    [32, 88, "#FF3DF0", "YES"],
  ];
  return (
    <div style={{ position: "absolute", left: 0, top: 0, transformOrigin: "0 0", transform: leftWallMatrix() }}>
      <svg width={LEFT_LEN} height={WALL_H} style={{ overflow: "visible" }}>
        <rect x={c.x - 205} y={44} width={410} height={290} rx={40} fill="#2A0838" />
        <rect x={c.x - 205} y={44} width={410} height={290} rx={40} fill="none" stroke="#C23BE8" strokeWidth={5} opacity={0.5} />
        <text x={c.x} y={102} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#FFFDF6" letterSpacing="0.06em">
          ALIENS?
        </text>
        {zones.map(([a0, a1, col, label]) => {
          const mid = ((a0 + a1) / 2) * (Math.PI / 180);
          return (
            <g key={label}>
              <path d={arc(a0, a1)} stroke={col} strokeWidth={30} strokeLinecap="round" fill="none" opacity={label === "YES" ? 0.55 + 0.45 * yes : 0.85} />
              <text x={c.x + Math.sin(mid) * (R - 52)} y={c.y - Math.cos(mid) * (R - 52) + 8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={20} fill={col}>
                {label}
              </text>
            </g>
          );
        })}
        <g transform={`rotate(${needle} ${c.x} ${c.y})`}>
          <rect x={c.x - 7} y={c.y - R + 8} width={14} height={R - 8} rx={7} fill="#FFFDF6" />
        </g>
        <circle cx={c.x} cy={c.y} r={22} fill="#E05BFF" />
        <circle cx={c.x - 6} cy={c.y - 6} r={7} fill="#FFFDF6" opacity={0.6} />
      </svg>
    </div>
  );
};

/** One story card (capsule slab with icon + label). */
export const StoryCard: React.FC<{ kind: 0 | 1 | 2; seal?: number; frame: number }> = ({ kind, seal = 0, frame }) => {
  const labels = ["How we found them", "What they really are", "What they’d see of us"];
  const col = ["#FF8A3A", "#2FD5F5", "#FFE36A"][kind];
  return (
    <div style={{ position: "relative", width: 420, height: 150, borderRadius: 75, background: "#2A0838", boxShadow: `0 18px 0 ${rgba("#12042A", 0.6)}, inset 0 0 0 4px ${rgba(col, 0.45)}` }}>
      <svg width={150} height={150} style={{ position: "absolute", left: 0, top: 0 }}>
        <circle cx={75} cy={75} r={54} fill="#3A0A3E" />
        {kind === 0 ? (
          <>
            <circle cx={68} cy={68} r={30} fill="#12042A" stroke="#FFFDF6" strokeWidth={8} />
            <circle cx={68} cy={68} r={8} fill="#FF8A3A" />
            <circle cx={68} cy={68} r={14} fill={rgba("#FF8A3A", 0.3)} />
            <line x1={90} y1={90} x2={108} y2={108} stroke="#FFFDF6" strokeWidth={12} strokeLinecap="round" />
          </>
        ) : kind === 1 ? (
          <>
            <ellipse cx={86} cy={64} rx={30} ry={12} fill={rgba("#E05BFF", 0.45)} transform="rotate(-24 86 64)" />
            <ellipse cx={86} cy={64} rx={12} ry={5} fill={rgba("#FFE9D6", 0.6)} transform="rotate(-24 86 64)" />
            <circle cx={60} cy={84} r={9} fill="#FF8A3A" />
            <text x={60} y={68} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill="#2FD5F5">
              ?
            </text>
          </>
        ) : (
          <>
            <path d="M 34 76 Q 60 50 86 76 Q 60 102 34 76 Z" fill="#FFFDF6" />
            <circle cx={60} cy={76} r={11} fill="#8A3BFF" />
            <circle cx={60} cy={76} r={5} fill="#12042A" />
            <line x1={90} y1={76} x2={110} y2={76} stroke="#FFE36A" strokeWidth={4} strokeDasharray="2 6" strokeLinecap="round" />
            <circle cx={116} cy={76} r={6} fill="#2F7BFF" />
          </>
        )}
      </svg>
      <div style={{ position: "absolute", left: 150, top: 0, height: 150, width: 250, display: "flex", alignItems: "center", fontFamily: FONT, fontWeight: 900, fontSize: 31, lineHeight: 1.08, color: "#FFFDF6" }}>
        {labels[kind]}
      </div>
      {seal > 0.01 ? (
        <div style={{ position: "absolute", right: -26, top: -26, width: 76, height: 76, transform: `scale(${seal}) rotate(${frame * 0.6}deg)` }}>
          <svg width={76} height={76}>
            <polygon points={Array.from({ length: 16 }, (_, i) => { const r = i % 2 ? 24 : 38; const a = (i / 16) * Math.PI * 2; return `${38 + Math.cos(a) * r},${38 + Math.sin(a) * r}`; }).join(" ")} fill="#FFE36A" />
            <circle cx={38} cy={38} r={14} fill="#FF8A3A" />
          </svg>
        </div>
      ) : null}
    </div>
  );
};

/** Magenta night beyond the cutaway: gradient, stars, plasma glows. */
export const PlasmaNight: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => (
  <>
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, #1A0838 0%, #3A0A3E 60%, #6A1E9E 100%)" }} />
    <Glow x={1600} y={180} radius={260} color="#C21AA6" core="#E05BFF" intensity={0.22 + 0.05 * breathe(frame, fps, 6, "pn1")} halo={2.6} />
    <Glow x={260} y={320} radius={200} color="#2F7BFF" core="#8A3BFF" intensity={0.18} halo={2.4} />
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      {Array.from({ length: 120 }, (_, i) => (
        <circle key={i} cx={rand(`pn-x${i}`, 0, 1920)} cy={rand(`pn-y${i}`, 0, 760)} r={rand(`pn-r${i}`, 0.8, 2.2)} fill={i % 3 ? "#FFFDF6" : "#F5B3E8"} opacity={0.5 + 0.4 * breathe(frame, fps, rand(`pn-p${i}`, 2, 4), `pn${i}`)} />
      ))}
    </svg>
  </>
);

