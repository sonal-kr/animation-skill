/**
 * Part 6 (IMAGINATION) props: the laser's amplifier line, seen side-on at imagination scale.
 * A dark sub-fab hall under the machine: cable trays and status lights on the back wall, a grated floor, one long
 * glass beam tube running left → right. A small SEED laser at the left, then four amplifier cabinets, each bigger
 * than the last (pink CO₂ discharge tubes behind a window that flash as the pulse passes), and at the far right the
 * vessel's bulkhead port the pulse dives into. World coordinates: x 0 … AMP_WORLD_W, screen-height y.
 */
import React from "react";
import { mix, rgba, rand } from "../../../components/hybrid-kit";
import { FONT, SVG } from "./cine";
import { LASER, STEEL } from "./vessel";

export const AMP_Y = 520; // beam axis
export const AMP_FLOOR = 900;
export const SEED_X = 300;
/** amplifier centres (world x), spaced so the pulse reaches each on its word */
export const AMP_X = [1215, 1650, 2145, 2925];
export const PORT_X = 3825;
export const AMP_WORLD_W = 4600;
const AMP_SIZE = [
  { w: 300, h: 480 },
  { w: 340, h: 530 },
  { w: 420, h: 590 },
  { w: 520, h: 680 },
];

/** the back wall + floor of the hall (draw with a slower parallax: pass the camera x × p as `cx`) */
export const AmpHall: React.FC<{ cx: number; lit: number }> = ({ cx, lit }) => (
  <svg width={1920} height={1080} style={SVG}>
    <defs>
      <linearGradient id="ah-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#07060F" />
        <stop offset="0.6" stopColor={mix("#120E26", "#2A0E18", lit * 0.4)} />
        <stop offset="1" stopColor="#0A0814" />
      </linearGradient>
      <linearGradient id="ah-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={mix("#1A1830", "#3A1420", lit * 0.5)} />
        <stop offset="1" stopColor="#05040A" />
      </linearGradient>
    </defs>
    <rect x={0} y={0} width={1920} height={AMP_FLOOR} fill="url(#ah-wall)" />
    <g transform={`translate(${-cx} 0)`}>
      {/* wall panels, cable trays, status lights */}
      {Array.from({ length: 34 }, (_, i) => (
        <g key={i}>
          <rect x={i * 160} y={120} width={152} height={AMP_FLOOR - 200} fill="#100E1E" stroke="#1E1B34" strokeWidth={3} />
          <circle cx={i * 160 + 24} cy={150} r={4} fill={i % 3 ? "#5BE0FF" : "#FFC24A"} opacity={0.55} />
        </g>
      ))}
      {[200, 236, 272].map((y, k) => (
        <g key={k}>
          <rect x={0} y={y} width={AMP_WORLD_W + 600} height={14} fill={["#2A2640", "#22203A", "#1C1A30"][k]} />
          <rect x={0} y={y} width={AMP_WORLD_W + 600} height={3} fill="#4A4670" opacity={0.6} />
        </g>
      ))}
    </g>
    <rect x={0} y={AMP_FLOOR} width={1920} height={1080 - AMP_FLOOR} fill="url(#ah-floor)" />
    <g transform={`translate(${-cx * 1.25} 0)`}>
      {Array.from({ length: 70 }, (_, i) => <line key={i} x1={i * 80} y1={AMP_FLOOR} x2={i * 80 - 60} y2={1080} stroke="#2A2844" strokeWidth={3} />)}
    </g>
    <rect x={0} y={AMP_FLOOR} width={1920} height={4} fill={mix("#3A3660", LASER, lit * 0.6)} opacity={0.8} />
  </svg>
);

/** One cabinet. `flash` 0..1 = the discharge tubes lighting up as the pulse passes; `label` on its plate. */
const Cabinet: React.FC<{ cx: number; w: number; h: number; flash: number; label: string; idle: number; id: string }> = ({ cx, w, h, flash, label, idle, id }) => {
  const x = cx - w / 2;
  const top = AMP_FLOOR - h;
  const winY = AMP_Y - 70, winH = 140;
  const tubeGlow = Math.min(1, idle + flash);
  return (
    <g>
      <defs>
        <linearGradient id={`cab-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={STEEL.lo} />
          <stop offset="0.15" stopColor={STEEL.mid} />
          <stop offset="0.55" stopColor="#2C3050" />
          <stop offset="1" stopColor="#14162A" />
        </linearGradient>
      </defs>
      {/* body */}
      <rect x={x} y={top} width={w} height={h} rx={18} fill={`url(#cab-${id})`} />
      <rect x={x + 6} y={top + 4} width={w - 12} height={5} rx={2} fill={STEEL.hi} opacity={0.6} />
      {/* vents */}
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={x + 30} y={top + 34 + i * 14} width={w * 0.35} height={5} rx={2} fill="#0A0B18" />)}
      {/* window onto the discharge tubes */}
      <rect x={x + 20} y={winY} width={w - 40} height={winH} rx={12} fill="#0A0614" stroke="#5A5F88" strokeWidth={4} />
      {Array.from({ length: 5 }, (_, i) => {
        const ty = winY + 18 + i * 26;
        return (
          <g key={i}>
            <rect x={x + 34} y={ty} width={w - 68} height={10} rx={5} fill={mix("#3A1A40", "#FF9AD8", tubeGlow)} opacity={0.35 + 0.65 * tubeGlow} />
            <rect x={x + 34} y={ty - 4} width={w - 68} height={18} rx={9} fill="#FF7AC8" opacity={0.35 * tubeGlow} style={{ filter: "blur(6px)" }} />
          </g>
        );
      })}
      {/* the glow spills out of the window */}
      {flash > 0.02 ? <ellipse cx={cx} cy={AMP_Y} rx={w * 0.8} ry={h * 0.45} fill="#FF6AB8" opacity={0.35 * flash} style={{ filter: "blur(40px)", mixBlendMode: "screen" }} /> : null}
      {/* plate */}
      <rect x={cx - 120} y={AMP_FLOOR - 92} width={240} height={52} rx={10} fill="#0C0D1C" stroke="#4A4F78" strokeWidth={3} />
      <text x={cx} y={AMP_FLOOR - 56} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={28} letterSpacing={3} fill="#E9C4FF">{label}</text>
      {/* status light */}
      <circle cx={x + w - 30} cy={top + 30} r={9} fill={flash > 0.1 ? "#FF6A74" : "#5BE0FF"} />
      <circle cx={x + w - 30} cy={top + 30} r={20} fill={flash > 0.1 ? "#FF6A74" : "#5BE0FF"} opacity={0.3} style={{ filter: "blur(6px)" }} />
    </g>
  );
};

/** The seed laser: a small box at the far left with a red spark at its output. */
const Seed: React.FC<{ spark: number }> = ({ spark }) => (
  <g>
    <rect x={SEED_X - 210} y={AMP_Y - 90} width={190} height={180} rx={16} fill={STEEL.mid} />
    <rect x={SEED_X - 204} y={AMP_Y - 86} width={178} height={5} rx={2} fill={STEEL.hi} opacity={0.6} />
    <rect x={SEED_X - 20} y={AMP_Y - 22} width={30} height={44} rx={6} fill={STEEL.lo} />
    <rect x={SEED_X - 210} y={AMP_Y + 90} width={190} height={AMP_FLOOR - AMP_Y - 90} fill="#121428" />
    <text x={SEED_X - 115} y={AMP_Y + 8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} letterSpacing={3} fill="#E9C4FF">SEED</text>
    <text x={SEED_X - 115} y={AMP_Y + 42} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={20} letterSpacing={2} fill="#9A90C8">LASER</text>
    {spark > 0.01 ? (
      <g style={{ mixBlendMode: "screen" }}>
        <circle cx={SEED_X + 14} cy={AMP_Y} r={26 * spark} fill={LASER} opacity={0.45} style={{ filter: "blur(8px)" }} />
        <circle cx={SEED_X + 14} cy={AMP_Y} r={6 * spark} fill="#FFD6DA" />
      </g>
    ) : null}
  </g>
);

/** The vessel's bulkhead at the end of the line: a big steel ring with a dark hole, red rim. */
const Port: React.FC<{ glow: number }> = ({ glow }) => (
  <g>
    <rect x={PORT_X - 40} y={60} width={900} height={AMP_FLOOR - 60} fill="#15172C" />
    <rect x={PORT_X - 40} y={60} width={10} height={AMP_FLOOR - 60} fill={STEEL.hi} opacity={0.4} />
    <circle cx={PORT_X + 80} cy={AMP_Y} r={190} fill={STEEL.mid} />
    <circle cx={PORT_X + 80} cy={AMP_Y} r={190} fill="none" stroke={STEEL.hi} strokeWidth={6} opacity={0.7} />
    {Array.from({ length: 16 }, (_, i) => {
      const a = (i / 16) * Math.PI * 2;
      return <circle key={i} cx={PORT_X + 80 + Math.cos(a) * 160} cy={AMP_Y + Math.sin(a) * 160} r={9} fill={STEEL.lo} stroke={STEEL.hi} strokeWidth={2} />;
    })}
    <circle cx={PORT_X + 80} cy={AMP_Y} r={118} fill="#030208" stroke={mix("#3A2E6A", LASER, glow)} strokeWidth={8} />
    <circle cx={PORT_X + 80} cy={AMP_Y} r={118} fill={LASER} opacity={0.25 * glow} style={{ filter: "blur(20px)" }} />
    <text x={PORT_X + 80} y={AMP_Y + 250} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} letterSpacing={4} fill="#C9A8FF">TO THE VESSEL →</text>
  </g>
);

/** gain stages passed at world x */
export const stagesAt = (x: number) => AMP_X.filter((a) => x > a).length;

/**
 * The line itself, in world space (translate by −camera x outside). `px` = pulse head world x, `f` = frame,
 * `passF` = frame each amplifier was passed (for the flashes), `spark` = seed glow.
 */
export const AmpLine: React.FC<{ px: number; f: number; passF: number[]; spark: number; portGlow: number; moving: number }> = ({ px, f, passF, spark, portGlow, moving }) => {
  const g = stagesAt(px);
  const thick = 5 + g * 7;
  const bright = 0.35 + g * 0.16;
  const tail = Math.max(SEED_X, px - (260 + g * 90));
  return (
    <svg width={AMP_WORLD_W + 1000} height={1080} style={SVG}>
      <defs>
        <linearGradient id="al-tube" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B8C2FF" stopOpacity={0.35} />
          <stop offset="0.3" stopColor="#5A6090" stopOpacity={0.12} />
          <stop offset="0.7" stopColor="#5A6090" stopOpacity={0.1} />
          <stop offset="1" stopColor="#B8C2FF" stopOpacity={0.25} />
        </linearGradient>
      </defs>
      {/* the glass beam tube, flanges every 240 */}
      <rect x={SEED_X} y={AMP_Y - 34} width={PORT_X - SEED_X} height={68} fill="url(#al-tube)" />
      <line x1={SEED_X} y1={AMP_Y - 34} x2={PORT_X} y2={AMP_Y - 34} stroke="#9AA2D8" strokeWidth={3} opacity={0.5} />
      <line x1={SEED_X} y1={AMP_Y + 34} x2={PORT_X} y2={AMP_Y + 34} stroke="#9AA2D8" strokeWidth={3} opacity={0.35} />
      {Array.from({ length: Math.floor((PORT_X - SEED_X) / 240) }, (_, i) => (
        <g key={i}>
          <rect x={SEED_X + 120 + i * 240} y={AMP_Y - 44} width={16} height={88} rx={4} fill={STEEL.mid} />
          <rect x={SEED_X + 124 + i * 240} y={AMP_Y + 44} width={8} height={AMP_FLOOR - AMP_Y - 44} fill="#14162A" />
        </g>
      ))}
      <Seed spark={spark} />
      {AMP_X.map((cx, i) => {
        const since = passF[i] !== undefined && f >= passF[i] ? f - passF[i] : -1;
        const flash = since >= 0 ? Math.exp(-since / 16) : 0;
        const idle = since >= 0 ? 0.25 : 0.08;
        return <Cabinet key={i} id={`a${i}`} cx={cx} w={AMP_SIZE[i].w} h={AMP_SIZE[i].h} flash={flash} idle={idle} label={`AMP ${i + 1}`} />;
      })}
      <Port glow={portGlow} />
      {/* the pulse: a packet with a fading trail, thicker and brighter after each stage */}
      {moving > 0.01 ? (
        <g style={{ mixBlendMode: "screen" }}>
          <line x1={tail} y1={AMP_Y} x2={px} y2={AMP_Y} stroke={LASER} strokeWidth={thick * 4} strokeOpacity={0.25 * bright} strokeLinecap="round" style={{ filter: `blur(${6 + g * 3}px)` }} />
          <line x1={tail + (px - tail) * 0.35} y1={AMP_Y} x2={px} y2={AMP_Y} stroke="#FF5A66" strokeWidth={thick} strokeOpacity={Math.min(1, bright + 0.2)} strokeLinecap="round" />
          <line x1={px - 120 - g * 30} y1={AMP_Y} x2={px} y2={AMP_Y} stroke="#FFE0E2" strokeWidth={Math.max(2, thick * 0.4)} strokeLinecap="round" />
          <circle cx={px} cy={AMP_Y} r={10 + g * 8} fill="#FFFFFF" opacity={0.9} style={{ filter: `blur(${3 + g}px)` }} />
          <circle cx={px} cy={AMP_Y} r={40 + g * 34} fill={LASER} opacity={0.18 + g * 0.06} style={{ filter: "blur(18px)" }} />
          {/* sparks shed by the brighter stages */}
          {g >= 2
            ? Array.from({ length: 6 + g * 3 }, (_, i) => {
                const dx = rand(`alsx${i}`, -40, -260 - g * 40);
                const dy = rand(`alsy${i}`, -30 - g * 10, 30 + g * 10);
                return <circle key={i} cx={px + dx} cy={AMP_Y + dy} r={rand(`alsr${i}`, 1.5, 3.5)} fill="#FFD0D4" opacity={rand(`also${i}`, 0.3, 0.8)} />;
              })
            : null}
        </g>
      ) : null}
    </svg>
  );
};

/** "× 10,000" counter: big number with a small MORE THAN prefix. */
export const GainCounter: React.FC<{ value: string; more: number; pop: number; o: number }> = ({ value, more, pop, o }) =>
  o > 0.01 ? (
    <div style={{ position: "absolute", left: 960, top: 150, transform: `translate(-50%, -50%) scale(${1 + 0.12 * pop})`, opacity: o, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: FONT }}>
      <div style={{ fontWeight: 900, fontSize: 30, letterSpacing: 6, color: "#FFB0B8", opacity: more, height: 36 }}>MORE THAN</div>
      <div style={{ fontWeight: 900, fontSize: 120, lineHeight: 1, color: "#FFF0F2", textShadow: `0 0 30px ${rgba(LASER, 0.9)}, 0 0 8px ${rgba(LASER, 0.9)}`, padding: "6px 34px", borderRadius: 28, background: "rgba(24,4,10,0.72)", border: `3px solid ${rgba(LASER, 0.7)}` }}>
        {value}
      </div>
      <div style={{ marginTop: 10, fontWeight: 800, fontSize: 30, letterSpacing: 4, color: "#C9A8FF" }}>AMPLIFIED</div>
    </div>
  ) : null;
