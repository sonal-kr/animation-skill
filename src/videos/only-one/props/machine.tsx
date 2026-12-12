/**
 * The EUV machine, exterior (designed once, reused everywhere it appears whole).
 *
 * Local units: origin at the floor under the machine's left end, y up is negative, 1 unit = 1 px at s = 1.
 * Full size at s = 1: 1500 wide × ~650 tall (≈ 4 m if she is 300 px tall).
 * Parts, left → right:
 *   light-source vessel (graphite, porthole with the star's glow, red laser conduit rising from the sub-fab floor)
 *   main body (white panel bank, long dark viewing window with the violet beam zigzagging between mirror silhouettes,
 *              brand band, control screen, vents and handles)
 *   wafer handler (glass hatch with a wafer, docked wafer pod, stack-light tower)
 *   plinth with hazard edge and glowing isolation feet; pipes and cable trays rising to the ceiling.
 * Side planes are drawn toward a vanishing point `vp` (local units) so the machine sits in any room's perspective.
 */
import React from "react";
import { rgba, mix, shade, light } from "../../../components/hybrid-kit";

export const MACHINE_W = 1500;
export const MACHINE_H = 650;

type V = { x: number; y: number };
const rr = (x: number, y: number, w: number, h: number, r = 18) => `M ${x + r} ${y} H ${x + w - r} Q ${x + w} ${y} ${x + w} ${y + r} V ${y + h - r} Q ${x + w} ${y + h} ${x + w - r} ${y + h} H ${x + r} Q ${x} ${y + h} ${x} ${y + h - r} V ${y + r} Q ${x} ${y} ${x + r} ${y} Z`;

/** visible side plane of a block edge, receding toward vp by depth fraction d */
function sidePlane(xEdge: number, yTop: number, yBot: number, vp: V, d: number) {
  const x2 = xEdge + (vp.x - xEdge) * d;
  const t2 = yTop + (vp.y - yTop) * d;
  const b2 = yBot + (vp.y - yBot) * d;
  return `M ${xEdge} ${yTop} L ${x2} ${t2} L ${x2} ${b2} L ${xEdge} ${yBot} Z`;
}

const Block: React.FC<{ id: string; x: number; y: number; w: number; h: number; base: string; key0: string; amb: string; vp: V; r?: number; d?: number }> = ({ id, x, y, w, h, base, key0, amb, vp, r = 16, d = 0.07 }) => {
  const b = mix(base, amb, 0.14);
  const right = x + w < vp.x; // camera sees the right side
  const left = x > vp.x;
  return (
    <g>
      {right ? <path d={sidePlane(x + w - 2, y + 6, y + h, vp, d)} fill={shade(b, 0.2)} /> : null}
      {left ? <path d={sidePlane(x + 2, y + 6, y + h, vp, d)} fill={shade(b, 0.2)} /> : null}
      <defs>
        <linearGradient id={`mf-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={mix(light(b, 0.08), key0, 0.2)} />
          <stop offset="0.5" stopColor={b} />
          <stop offset="1" stopColor={shade(b, 0.12)} />
        </linearGradient>
      </defs>
      <path d={rr(x, y, w, h, r)} fill={`url(#mf-${id})`} />
      <path d={`M ${x + r} ${y + 3} H ${x + w - r}`} stroke={key0} strokeOpacity={0.85} strokeWidth={5} strokeLinecap="round" />
      <path d={`M ${x + 4} ${y + r} V ${y + h - r}`} stroke={key0} strokeOpacity={0.35} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
};

export const EuvMachine: React.FC<{
  x: number;
  y: number;
  s?: number;
  glow?: number;
  t?: number;
  keyLight?: string;
  ambient?: string;
  /** vanishing point in screen px (converted to local units internally) */
  vpScreen?: V;
  logo?: React.ReactNode;
  id?: string;
  /** pipes rising to the ceiling (off when the machine stands outdoors) */
  pipes?: boolean;
}> = ({ x, y, s = 1, glow = 1, t = 0, keyLight = "#FFE7B0", ambient = "#F2B24A", vpScreen, logo, id = "m", pipes = true }) => {
  const vp: V = vpScreen ? { x: (vpScreen.x - x) / s, y: (vpScreen.y - y) / s } : { x: 750, y: -400 };
  const WHITE = "#EEF0F7";
  const GRAPH = "#363955";
  const strobe = 0.8 + 0.2 * Math.sin(t * 1.7) * Math.sin(t * 0.37);
  const g = glow * strobe;
  const tone = (c: string, k = 0.14) => mix(c, ambient, k);
  // viewing window and its zigzag (window-local coordinates)
  const WIN = { x: 410, y: -470, w: 780, h: 170 };
  const zig = [
    { x: 0, y: 120 }, { x: 90, y: 30 }, { x: 190, y: 130 }, { x: 300, y: 36 }, { x: 410, y: 128 }, { x: 520, y: 40 }, { x: 630, y: 124 }, { x: 740, y: 60 },
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <radialGradient id={`pg-${id}`}>
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.22" stopColor="#E7B8FF" />
          <stop offset="0.6" stopColor="#9B4DFF" />
          <stop offset="1" stopColor="#2A0E70" />
        </radialGradient>
        <linearGradient id={`band-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1C5BD8" />
          <stop offset="1" stopColor="#2FA8F5" />
        </linearGradient>
        <linearGradient id={`win-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0E0A2E" />
          <stop offset="1" stopColor="#1E1258" />
        </linearGradient>
        <linearGradient id={`glass-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.28" />
          <stop offset="0.35" stopColor="#FFFFFF" stopOpacity="0.04" />
          <stop offset="0.36" stopColor="#FFFFFF" stopOpacity="0.12" />
          <stop offset="0.5" stopColor="#FFFFFF" stopOpacity="0.02" />
          <stop offset="1" stopColor="#9FD0FF" stopOpacity="0.1" />
        </linearGradient>
        <pattern id={`haz-${id}`} width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="28" height="28" fill="#1A1420" />
          <rect width="14" height="28" fill="#FFC72C" />
        </pattern>
        <linearGradient id={`wafer-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5BE0FF" />
          <stop offset="0.3" stopColor="#B98CFF" />
          <stop offset="0.6" stopColor="#FFB0E0" />
          <stop offset="1" stopColor="#7FF5C8" />
        </linearGradient>
      </defs>

      {/* pipes and cable trays rising to the ceiling */}
      {!pipes ? null : [{ px: 120, w: 34, top: -460 }, { px: 200, w: 22, top: -460 }, { px: 520, w: 30, top: -650 }, { px: 760, w: 22, top: -650 }, { px: 1050, w: 34, top: -650 }, { px: 1330, w: 24, top: -470 }].map((p, i) => (
        <g key={i}>
          <rect x={p.px} y={-1400} width={p.w} height={1400 + p.top} rx={p.w / 2} fill={tone("#C9CEDF", 0.22)} />
          <rect x={p.px + p.w * 0.18} y={-1400} width={p.w * 0.22} height={1400 + p.top} rx={3} fill="#FFFFFF" opacity={0.45} />
          <rect x={p.px - 6} y={p.top - 22} width={p.w + 12} height={22} rx={6} fill={tone("#9CA2C0", 0.2)} />
        </g>
      ))}

      {/* plinth: hazard edge + glowing isolation feet */}
      <path d={rr(-24, -40, MACHINE_W + 48, 40, 10)} fill={tone("#24202E", 0.1)} />
      <rect x={-24} y={-40} width={MACHINE_W + 48} height={9} fill={`url(#haz-${id})`} opacity={0.9} />
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i}>
          <rect x={20 + i * 156} y={-26} width={52} height={22} rx={7} fill={tone("#4A4460", 0.15)} />
          <rect x={26 + i * 156} y={-12} width={40} height={6} rx={3} fill="#FFC75A" opacity={0.7} />
        </g>
      ))}

      {/* red laser conduit rising from the sub-fab into the source */}
      <rect x={250} y={-210} width={40} height={210} rx={14} fill={tone("#5A2030", 0.1)} />
      <rect x={262} y={-210} width={16} height={210} rx={8} fill="#FF3A4A" opacity={0.55 + 0.25 * strobe} />

      {/* light-source vessel */}
      <Block id={`${id}-src`} x={0} y={-470} w={330} h={430} base={GRAPH} key0={keyLight} amb={ambient} vp={vp} />
      <circle cx={160} cy={-290} r={104} fill={tone("#55597A", 0.15)} />
      <circle cx={160} cy={-290} r={86} fill="#120A2E" />
      <circle cx={160} cy={-290} r={86} fill={`url(#pg-${id})`} opacity={0.9 * g} />
      <circle cx={160} cy={-290} r={86} fill="none" stroke={tone("#8A8EB0", 0.15)} strokeWidth={6} />
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return <circle key={i} cx={160 + Math.cos(a) * 96} cy={-290 + Math.sin(a) * 96} r={4.5} fill={tone("#B8BCD6", 0.15)} />;
      })}
      <path d="M 104 -346 A 80 80 0 0 1 196 -362" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.4} />
      <rect x={34} y={-150} width={262} height={44} rx={12} fill={shade(GRAPH, 0.1)} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={50 + i * 62} y={-133} width={42} height={10} rx={5} fill={i === 1 ? "#7FF5A0" : "#FFC75A"} opacity={Math.sin(t * 0.21 + i * 1.7) > 0 ? 1 : 0.35} />
      ))}
      {/* coupling bellows to the main body */}
      <rect x={316} y={-420} width={70} height={120} rx={26} fill={tone("#8A8FB0", 0.2)} />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={322 + i * 12} y={-418} width={5} height={116} rx={2.5} fill={tone("#6A6E90", 0.2)} />)}

      {/* main body */}
      <Block id={`${id}-body`} x={360} y={-650} w={880} h={610} base={WHITE} key0={keyLight} amb={ambient} vp={vp} r={24} />
      <rect x={360} y={-650} width={880} height={34} rx={20} fill={tone("#DDE1EE", 0.14)} />
      {/* brand band */}
      <rect x={360} y={-596} width={880} height={56} fill={`url(#band-${id})`} />
      <rect x={360} y={-596} width={880} height={8} fill="#FFFFFF" opacity={0.35} />
      {logo ? <g transform="translate(400 -590)">{logo}</g> : null}
      {/* long viewing window: the beam inside */}
      <g transform={`translate(${WIN.x} ${WIN.y})`}>
        <path d={rr(-12, -12, WIN.w + 24, WIN.h + 24, 26)} fill={tone("#C8CCE0", 0.2)} />
        <path d={rr(0, 0, WIN.w, WIN.h, 18)} fill={`url(#win-${id})`} />
        <g style={{ mixBlendMode: "screen" }} opacity={g}>
          <polyline points={zig.map((p) => `${p.x + 20},${p.y}`).join(" ")} fill="none" stroke="#9B4DFF" strokeWidth={22} strokeOpacity={0.3} strokeLinejoin="round" />
          {zig.slice(0, -1).map((p, i) => {
            const q = zig[i + 1];
            return <line key={i} x1={p.x + 20} y1={p.y} x2={q.x + 20} y2={q.y} stroke="#E2B4FF" strokeWidth={Math.max(2, 9 - i)} strokeLinecap="round" opacity={1 - i * 0.08} />;
          })}
        </g>
        {zig.slice(1, -1).map((p, i) => (
          <rect key={i} x={p.x + 20 - 26} y={p.y + (p.y < 80 ? -18 : 6)} width={52} height={12} rx={5} fill={tone("#9AA0C0", 0.1)} />
        ))}
        <path d={rr(0, 0, WIN.w, WIN.h, 18)} fill={`url(#glass-${id})`} />
      </g>
      {/* panels, handles, vents */}
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i}>
          <line x1={360 + (i + 1) * 126} y1={-272} x2={360 + (i + 1) * 126} y2={-52} stroke={shade(tone(WHITE), 0.12)} strokeWidth={4} />
          <rect x={360 + (i + 1) * 126 - 20} y={-200} width={8} height={50} rx={4} fill={shade(tone(WHITE), 0.22)} />
          {[0, 1, 2].map((k) => <rect key={k} x={384 + i * 126} y={-120 + k * 20} width={80} height={8} rx={4} fill={shade(tone(WHITE), 0.2)} />)}
        </g>
      ))}
      <rect x={870} y={-264} width={230} height={118} rx={14} fill="#10183A" />
      <rect x={882} y={-252} width={206} height={94} rx={8} fill="#132E66" />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={894} y={-242 + i * 20} width={60 + ((i * 37 + Math.floor(t / 20) * 13) % 120)} height={9} rx={4.5} fill={i === 1 ? "#B98CFF" : "#4FD8FF"} opacity={0.85} />
      ))}

      {/* wafer handler */}
      <Block id={`${id}-wh`} x={1240} y={-480} w={250} h={440} base={mix(WHITE, "#D6DAEA", 0.5)} key0={keyLight} amb={ambient} vp={vp} />
      <path d={rr(1268, -440, 194, 150, 16)} fill="#1C2448" />
      <ellipse cx={1365} cy={-350} rx={70} ry={18} fill={`url(#wafer-${id})`} />
      <ellipse cx={1365} cy={-353} rx={70} ry={16} fill="none" stroke="#FFFFFF" strokeOpacity={0.6} strokeWidth={2} />
      <path d={rr(1268, -440, 194, 150, 16)} fill={`url(#glass-${id})`} />
      {/* docked wafer pod */}
      <rect x={1290} y={-230} width={150} height={20} rx={6} fill={tone("#A8AECA", 0.2)} />
      <path d={rr(1304, -330, 122, 100, 14)} fill={tone("#E9ECF6", 0.2)} />
      <rect x={1304} y={-300} width={122} height={14} fill="#B3A4F5" opacity={0.8} />
      {/* stack light */}
      <rect x={1440} y={-600} width={12} height={120} rx={6} fill={tone("#9CA2C0", 0.2)} />
      {["#FF4A4A", "#FFC72C", "#3AE88A"].map((c, i) => (
        <rect key={i} x={1428} y={-660 + i * 22} width={36} height={20} rx={6} fill={c} opacity={i === 2 ? 1 : 0.28} />
      ))}
      <circle cx={1446} cy={-616} r={30} fill={rgba("#3AE88A", 0.25)} />

      {/* violet spill on the floor under the window */}
      <ellipse cx={800} cy={-4} rx={560} ry={24} fill={rgba("#9B4DFF", 0.14 * g)} />
    </g>
  );
};

/** Mirror reflection on a glossy floor: caller renders <EuvMachine> again inside this. */
export const FloorReflection: React.FC<{ y: number; opacity?: number; children: React.ReactNode; id: string; fade?: number }> = ({ y, opacity = 0.28, children, id, fade = 260 }) => (
  <g>
    <defs>
      <linearGradient id={`rf-${id}`} x1="0" y1={y} x2="0" y2={y + fade} gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#FFFFFF" stopOpacity={opacity} />
        <stop offset="1" stopColor="#FFFFFF" stopOpacity={0} />
      </linearGradient>
      <mask id={`rm-${id}`} maskUnits="userSpaceOnUse" x={-4000} y={y} width={8000} height={fade}>
        <rect x={-4000} y={y} width={8000} height={fade} fill={`url(#rf-${id})`} />
      </mask>
    </defs>
    <g mask={`url(#rm-${id})`}>
      <g transform={`translate(0 ${2 * y}) scale(1 -1)`}>{children}</g>
    </g>
  </g>
);
