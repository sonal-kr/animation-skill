/**
 * The EUV machine, exterior (designed once, reused everywhere it appears whole).
 *
 * Local units: origin at the floor under the machine's left end, y up is negative, 1 unit = 1 px at s = 1.
 * Full size at s = 1: 1500 wide × ~640 tall (≈ 4 m tall if she is 300 px).
 * Parts, left → right: light-source vessel (graphite, violet porthole) · main body (white panel bank, viewing ports
 * with the violet glow inside, brand band) · wafer handler (glass hatch, a wafer inside) · top cable trays + pipes ·
 * isolation feet on a dark plinth. A 3/4 top plane gives it volume; every solid has light / base / shade + a rim.
 */
import React from "react";
import { rgba, mix, shade, light } from "../../../components/hybrid-kit";

export const MACHINE_W = 1500;
export const MACHINE_H = 640;
/** 3/4 view depth offset of the top plane */
const DX = 70, DY = -46;

type Tint = { key: string; amb: string };
const box = (x: number, y: number, w: number, h: number, r = 18) => `M ${x + r} ${y} H ${x + w - r} Q ${x + w} ${y} ${x + w} ${y + r} V ${y + h - r} Q ${x + w} ${y + h} ${x + w - r} ${y + h} H ${x + r} Q ${x} ${y + h} ${x} ${y + h - r} V ${y + r} Q ${x} ${y} ${x + r} ${y} Z`;
const top = (x: number, y: number, w: number) => `M ${x + 8} ${y} L ${x + DX} ${y + DY} H ${x + w + DX - 8} L ${x + w} ${y} Z`;
const side = (x: number, y: number, h: number) => `M ${x} ${y} L ${x + DX} ${y + DY} V ${y + h + DY} L ${x} ${y + h} Z`;

/** A solid block: front face + top plane + right side plane, tinted by the room light. */
const Block: React.FC<{ id: string; x: number; y: number; w: number; h: number; base: string; tint: Tint; r?: number }> = ({ id, x, y, w, h, base, tint, r = 16 }) => {
  const b = mix(base, tint.amb, 0.16);
  return (
    <g>
      <path d={side(x + w, y, h)} fill={shade(b, 0.16)} />
      <path d={top(x, y, w)} fill={mix(light(b, 0.08), tint.key, 0.25)} />
      <path d={box(x, y, w, h, r)} fill={`url(#mf-${id})`} />
      <defs>
        <linearGradient id={`mf-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={light(b, 0.06)} />
          <stop offset="0.55" stopColor={b} />
          <stop offset="1" stopColor={shade(b, 0.1)} />
        </linearGradient>
      </defs>
      {/* key-light rim along the top edge */}
      <path d={`M ${x + r} ${y + 2} H ${x + w - r}`} stroke={tint.key} strokeOpacity={0.75} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
};

export const EuvMachine: React.FC<{
  x: number;
  y: number;
  s?: number;
  /** violet glow inside the ports, 0..1 */
  glow?: number;
  /** running frame for LEDs / glow flicker */
  t?: number;
  /** room light (key) and ambient tint */
  keyLight?: string;
  ambient?: string;
  /** slot for a logo on the brand band (rendered by caller); returns band rect in local units */
  logo?: React.ReactNode;
  id?: string;
}> = ({ x, y, s = 1, glow = 1, t = 0, keyLight = "#FFE7B0", ambient = "#F2B24A", logo, id = "m" }) => {
  const tint = { key: keyLight, amb: ambient };
  const WHITE = "#EEF0F7";
  const GRAPH = "#3A3D58";
  const strobe = 0.75 + 0.25 * Math.sin(t * 1.7) * Math.sin(t * 0.37);
  const g = glow * strobe;
  const port = (cx: number, cy: number, rx: number, ry: number, k: string) => (
    <g key={k}>
      <ellipse cx={cx} cy={cy} rx={rx + 7} ry={ry + 7} fill={shade(GRAPH, 0.1)} />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#1A0E3A" />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#pg-${id})`} opacity={g} />
      <ellipse cx={cx - rx * 0.35} cy={cy - ry * 0.4} rx={rx * 0.35} ry={ry * 0.18} fill="#FFFFFF" opacity={0.35} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <radialGradient id={`pg-${id}`}>
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.25" stopColor="#E7B8FF" />
          <stop offset="0.6" stopColor="#9B4DFF" />
          <stop offset="1" stopColor="#3A1290" />
        </radialGradient>
        <linearGradient id={`band-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1C5BD8" />
          <stop offset="1" stopColor="#2FA8F5" />
        </linearGradient>
      </defs>

      {/* plinth + isolation feet */}
      <path d={box(-20, -34, MACHINE_W + 40, 34, 10)} fill={mix("#2A2238", ambient, 0.12)} />
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i}>
          <rect x={30 + i * 178} y={-46} width={46} height={16} rx={6} fill={mix("#4A4460", ambient, 0.15)} />
          <rect x={36 + i * 178} y={-30} width={34} height={8} rx={4} fill="#FFC75A" opacity={0.55} />
        </g>
      ))}

      {/* overhead pipes and cable trays rising out of frame */}
      {[160, 230, 610, 980, 1220].map((px, i) => (
        <g key={i}>
          <rect x={px} y={-1200} width={i % 2 ? 22 : 30} height={1200 - (i === 0 || i === 1 ? 430 : 590)} rx={11} fill={mix("#C9CEDF", ambient, 0.2)} />
          <rect x={px + 4} y={-1200} width={6} height={1200 - (i === 0 || i === 1 ? 430 : 590)} rx={3} fill="#FFFFFF" opacity={0.5} />
        </g>
      ))}
      <path d={box(560, -650, 760, 26, 8)} fill={mix("#B7BCD0", ambient, 0.2)} />

      {/* light-source vessel (left, lower, graphite) */}
      <Block id={`${id}-src`} x={0} y={-460} w={330} h={426} base={GRAPH} tint={tint} />
      {port(165, -260, 74, 74, "srcport")}
      <circle cx={165} cy={-260} r={90} fill="none" stroke={mix("#6A6E90", ambient, 0.2)} strokeWidth={10} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        return <circle key={i} cx={165 + Math.cos(a) * 90} cy={-260 + Math.sin(a) * 90} r={5} fill={mix("#9CA0C0", ambient, 0.2)} />;
      })}
      <rect x={40} y={-110} width={250} height={40} rx={12} fill={shade(GRAPH, 0.08)} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={58 + i * 58} y={-100} width={38} height={8} rx={4} fill={i === 1 ? "#7FF5A0" : "#FFC75A"} opacity={0.55 + 0.45 * (Math.sin(t * 0.21 + i * 1.7) > 0 ? 1 : 0.3)} />
      ))}
      {/* the source → body coupling tube */}
      <rect x={300} y={-400} width={90} height={110} rx={30} fill={mix("#8A8FB0", ambient, 0.2)} />
      <rect x={300} y={-396} width={90} height={18} rx={9} fill="#FFFFFF" opacity={0.35} />

      {/* main body */}
      <Block id={`${id}-body`} x={360} y={-640} w={880} h={606} base={WHITE} tint={tint} r={22} />
      {/* panel seams + vent slots */}
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i}>
          <line x1={360 + (i + 1) * 126} y1={-626} x2={360 + (i + 1) * 126} y2={-48} stroke={shade(mix(WHITE, ambient, 0.16), 0.12)} strokeWidth={4} />
          {[0, 1, 2].map((k) => <rect key={k} x={384 + i * 126} y={-150 + k * 22} width={78} height={9} rx={4.5} fill={shade(mix(WHITE, ambient, 0.16), 0.2)} />)}
        </g>
      ))}
      {/* brand band */}
      <rect x={360} y={-560} width={880} height={54} fill={`url(#band-${id})`} />
      <rect x={360} y={-560} width={880} height={8} fill="#FFFFFF" opacity={0.35} />
      {logo ? <g transform="translate(400 -556)">{logo}</g> : null}
      {/* viewing ports along the light path */}
      {port(560, -380, 46, 34, "p1")}
      {port(800, -420, 58, 42, "p2")}
      {port(1050, -330, 46, 34, "p3")}
      {/* control screen */}
      <rect x={880} y={-250} width={220} height={120} rx={14} fill="#10183A" />
      <rect x={892} y={-238} width={196} height={96} rx={8} fill="#13306A" />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={904} y={-228 + i * 18} width={60 + ((i * 37 + Math.floor(t / 20) * 13) % 110)} height={8} rx={4} fill={i === 2 ? "#B98CFF" : "#4FD8FF"} opacity={0.85} />
      ))}

      {/* wafer handler (right) */}
      <Block id={`${id}-wh`} x={1240} y={-470} w={240} h={436} base={mix(WHITE, "#D8DCEA", 0.5)} tint={tint} />
      <rect x={1270} y={-420} width={180} height={150} rx={16} fill="#1C2448" />
      <rect x={1270} y={-420} width={180} height={150} rx={16} fill="url(#wh-glass)" />
      <defs>
        <linearGradient id="wh-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.35" />
          <stop offset="0.4" stopColor="#FFFFFF" stopOpacity="0.05" />
          <stop offset="1" stopColor="#7FB8FF" stopOpacity="0.15" />
        </linearGradient>
        <linearGradient id="wh-wafer" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5BE0FF" />
          <stop offset="0.3" stopColor="#B98CFF" />
          <stop offset="0.6" stopColor="#FFB0E0" />
          <stop offset="1" stopColor="#7FF5C8" />
        </linearGradient>
      </defs>
      <ellipse cx={1360} cy={-330} rx={66} ry={18} fill="url(#wh-wafer)" opacity={0.9} />
      <ellipse cx={1360} cy={-334} rx={66} ry={16} fill="none" stroke="#FFFFFF" strokeOpacity={0.6} strokeWidth={2} />
      <rect x={1290} y={-220} width={140} height={12} rx={6} fill="#7FF5A0" opacity={0.6 + 0.4 * Math.sin(t * 0.13)} />

      {/* glow spill on the floor in front of the ports */}
      <ellipse cx={760} cy={-6} rx={520} ry={26} fill={rgba("#9B4DFF", 0.12 * g)} />
    </g>
  );
};

/** Mirror reflection of the machine on a glossy floor: caller renders <EuvMachine> again inside this. */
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
