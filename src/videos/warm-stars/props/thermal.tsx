/**
 * Thermal-camera world for Part 3. Everything "seen in heat" is drawn in GREY = temperature
 * (0 = cold, 1 = hottest) and passed through ONE gradient-map filter, so every thermal view in
 * the video uses exactly the same colour code: indigo cold → violet → magenta → orange → yellow-white hot.
 */
import React from "react";
import { getLength, getPointAtLength } from "@remotion/paths";
import { rand, rgba } from "../../../components/hybrid-kit";
import { FONT } from "./space";

// ─── the one heat colour code ─────────────────────────────────────────────────
export const HEAT_STOPS = ["#08031C", "#22105C", "#561890", "#AE2A8E", "#F04E5A", "#FF9A3A", "#FFF3B0"];
const ch = (hex: string, i: number) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) / 255;
const table = (i: number) => HEAT_STOPS.map((h) => ch(h, i).toFixed(3)).join(" ");

/** Mount once per scene; apply with `style={{ filter: "url(#<id>)" }}`. */
export const ThermalDefs: React.FC<{ id: string }> = ({ id }) => (
  <svg width={0} height={0} style={{ position: "absolute" }}>
    <defs>
      <filter id={id} colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
        <feColorMatrix type="matrix" values="0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0.2126 0.7152 0.0722 0 0  0 0 0 1 0" />
        <feComponentTransfer>
          <feFuncR type="table" tableValues={table(0)} />
          <feFuncG type="table" tableValues={table(1)} />
          <feFuncB type="table" tableValues={table(2)} />
        </feComponentTransfer>
      </filter>
    </defs>
  </svg>
);

/** grey for a temperature 0..1 */
export const g = (v: number) => {
  const c = Math.round(Math.max(0, Math.min(1, v)) * 255)
    .toString(16)
    .padStart(2, "0");
  return `#${c}${c}${c}`;
};
/** CSS gradient of the heat code (for HUD bars that are NOT filtered) */
export const HEAT_CSS = (dir = "0deg") => `linear-gradient(${dir}, ${HEAT_STOPS.map((h, i) => `${h} ${(i / (HEAT_STOPS.length - 1)) * 100}%`).join(", ")})`;

/** soft heat blob (radial grey gradient) */
const Blob: React.FC<{ id: string; x: number; y: number; rx: number; ry?: number; v: number; o?: number }> = ({ id, x, y, rx, ry, v, o = 1 }) => (
  <>
    <defs>
      <radialGradient id={id}>
        <stop offset="0" stopColor={g(v)} stopOpacity={o} />
        <stop offset="0.45" stopColor={g(v * 0.8)} stopOpacity={o * 0.75} />
        <stop offset="1" stopColor={g(v * 0.5)} stopOpacity={0} />
      </radialGradient>
    </defs>
    <ellipse cx={x} cy={y} rx={rx} ry={ry ?? rx} fill={`url(#${id})`} />
  </>
);

// ─── her room, seen from her chair (reverse shot), in heat ────────────────────
export const POV = {
  window: { x: 980, y: 330, r: 240 },
  printer: { x: 310, y: 470 },
  socket: { x: 590, y: 540 },
  laptop: { x: 830, y: 800 },
  phone: { x: 1180, y: 928 },
  mug: { x: 1315, y: 880 },
  dog: { x: 1630, y: 868 },
};
export const CABLE = `M ${POV.socket.x} ${POV.socket.y + 14} C 600 640, 540 720, 560 800 S 600 880, 640 905`;
const CABLE_LEN = getLength(CABLE);
export const cablePoint = (t: number) => getPointAtLength(CABLE, Math.max(0, Math.min(1, t)) * CABLE_LEN);

const CITY_B = Array.from({ length: 16 }, (_, i) => ({ w: rand(`pc-w${i}`, 36, 74), h: rand(`pc-h${i}`, 80, 300) }));

export type PovHeat = { printer: number; city: number; dog: number; laptop: number; phone: number; cable: number };

export const PovRoom: React.FC<{ frame: number; heat: PovHeat; ripple: number; bead: number; wisp: number }> = ({ frame, heat, ripple, bead, wisp }) => {
  const W = POV.window;
  const carriage = 250 + 70 * Math.sin(frame / 14);
  const tail = Math.sin(frame / 6) * 10 * heat.dog;
  const bp = bead > 0 && bead < 1 ? cablePoint(bead) : null;
  return (
    <svg width={2300} height={1400} style={{ position: "absolute", left: -190, top: -160, overflow: "visible" }}>
      <defs>
        <clipPath id="pov-win">
          <circle cx={W.x} cy={W.y} r={W.r} />
        </clipPath>
        <linearGradient id="pov-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={g(0.13)} />
          <stop offset="1" stopColor={g(0.19)} />
        </linearGradient>
      </defs>
      <g transform="translate(190 160)">
        {/* wall + floor */}
        <rect x={-190} y={-160} width={2300} height={1400} fill="url(#pov-wall)" />
        <rect x={-190} y={760} width={2300} height={500} fill={g(0.11)} />
        <rect x={-190} y={752} width={2300} height={12} fill={g(0.2)} />
        {/* window: cold sky, warm city */}
        <circle cx={W.x} cy={W.y} r={W.r + 28} fill={g(0.21)} />
        <g clipPath="url(#pov-win)">
          <rect x={W.x - W.r} y={W.y - W.r} width={W.r * 2} height={W.r * 2} fill={g(0.03)} />
          <Blob id="pov-cityhaze" x={W.x} y={W.y + W.r} rx={W.r * 1.3} ry={W.r * 0.8} v={0.25 + 0.4 * heat.city} />
          {(() => {
            let bx = W.x - W.r - 10;
            return CITY_B.map((b, i) => {
              const x0 = bx;
              bx += b.w + 3;
              const top = W.y + W.r - b.h;
              return (
                <g key={i}>
                  <rect x={x0} y={top} width={b.w} height={b.h + 10} rx={5} fill={g(0.2 + 0.28 * heat.city)} />
                  {Array.from({ length: Math.floor(b.h / 30) }, (_, r) => (
                    <rect key={r} x={x0 + 8} y={top + 12 + r * 30} width={b.w - 16} height={10} rx={4} fill={g(0.3 + 0.55 * heat.city)} opacity={rand(`pcw${i}-${r}`) > 0.35 ? 1 : 0.3} />
                  ))}
                </g>
              );
            });
          })()}
          <rect x={W.x - W.r} y={W.y + W.r - 22} width={W.r * 2} height={22} fill={g(0.45 + 0.5 * heat.city)} />
        </g>
        <rect x={W.x - 9} y={W.y - W.r} width={18} height={W.r * 2} fill={g(0.21)} />
        <rect x={W.x - W.r} y={W.y - 9} width={W.r * 2} height={18} fill={g(0.21)} />
        {/* shelf with books + plant (plants run a little cool) */}
        <rect x={1380} y={300} width={520} height={18} rx={9} fill={g(0.2)} />
        {[0, 1, 2, 3, 4].map((k) => (
          <rect key={k} x={1400 + k * 36} y={190 + (k % 2) * 16} width={30} height={110 - (k % 2) * 16} rx={6} fill={g(0.17 + (k % 3) * 0.02)} />
        ))}
        <rect x={1700} y={240} width={70} height={60} rx={14} fill={g(0.18)} />
        {[-1, 0, 1].map((k) => (
          <ellipse key={k} cx={1735 + k * 26} cy={200 - (k === 0 ? 20 : 0)} rx={20} ry={44} fill={g(0.12)} transform={`rotate(${k * 28} ${1735 + k * 10} 240)`} />
        ))}
        {/* workbench + 3D printer */}
        <rect x={40} y={660} width={560} height={30} rx={10} fill={g(0.21)} />
        <rect x={70} y={690} width={26} height={120} fill={g(0.17)} />
        <rect x={540} y={690} width={26} height={120} fill={g(0.17)} />
        <rect x={150} y={330} width={330} height={330} rx={18} fill={g(0.2)} />
        <rect x={172} y={352} width={286} height={286} rx={12} fill={g(0.1)} />
        <rect x={190} y={590} width={250} height={22} rx={8} fill={g(0.3 + 0.45 * heat.printer)} />
        <Blob id="pov-bed" x={315} y={598} rx={150} ry={30} v={0.3 + 0.5 * heat.printer} o={0.8} />
        <path d="M 262 590 A 52 52 0 0 1 368 590 Z" fill={g(0.35 + 0.45 * heat.printer)} />
        <rect x={172} y={392} width={286} height={10} rx={5} fill={g(0.24)} />
        <rect x={carriage - 30} y={380} width={60} height={46} rx={10} fill={g(0.35 + 0.45 * heat.printer)} />
        <Blob id="pov-nozzle" x={carriage} y={434} rx={34} v={0.4 + 0.6 * heat.printer} />
        <rect x={420} y={340} width={50} height={40} rx={8} fill={g(0.3 + 0.5 * heat.printer)} />
        {/* wall socket + cable */}
        <rect x={POV.socket.x - 30} y={POV.socket.y - 36} width={60} height={72} rx={12} fill={g(0.24)} />
        <rect x={POV.socket.x - 14} y={POV.socket.y - 18} width={7} height={20} rx={3} fill={g(0.08)} />
        <rect x={POV.socket.x + 7} y={POV.socket.y - 18} width={7} height={20} rx={3} fill={g(0.08)} />
        <path d={CABLE} stroke={g(0.22 + 0.4 * heat.cable)} strokeWidth={10} fill="none" strokeLinecap="round" />
        {bp ? (
          <>
            <Blob id="pov-bead" x={bp.x} y={bp.y} rx={46} v={1} />
            <circle cx={bp.x} cy={bp.y} r={14} fill={g(1)} />
          </>
        ) : null}
        {/* dog bed on the floor + sleeping dog */}
        <ellipse cx={1660} cy={930} rx={230} ry={78} fill={g(0.2)} />
        <ellipse cx={1660} cy={905} rx={196} ry={58} fill={g(0.15)} />
        <Blob id="pov-dogglow" x={POV.dog.x} y={POV.dog.y} rx={230} ry={120} v={0.3 + 0.45 * heat.dog} o={0.7} />
        <ellipse cx={1680} cy={872} rx={140} ry={58} fill={g(0.38 + 0.45 * heat.dog)} />
        <path d={`M 1810 880 q 40 ${-20 + tail} 50 ${-50 + tail}`} stroke={g(0.35 + 0.4 * heat.dog)} strokeWidth={20} fill="none" strokeLinecap="round" />
        <circle cx={1545} cy={850} r={50} fill={g(0.45 + 0.48 * heat.dog)} />
        <ellipse cx={1512} cy={812} rx={20} ry={34} fill={g(0.35 + 0.4 * heat.dog)} transform="rotate(-30 1512 812)" />
        <ellipse cx={1505} cy={866} rx={22} ry={16} fill={g(0.55 + 0.45 * heat.dog)} />
        {/* her desk (foreground) */}
        <path d="M -200 905 Q -200 885 -180 885 L 1390 885 Q 1420 885 1426 905 L 1460 1300 L -200 1300 Z" fill={g(0.17)} />
        <rect x={-200} y={885} width={1620} height={10} rx={5} fill={g(0.23)} />
        {/* laptop: screen toward us (her view), keyboard deck on the desk */}
        <path d="M 640 880 L 652 640 Q 653 628 666 628 L 994 628 Q 1007 628 1008 640 L 1020 880 Z" fill={g(0.22 + 0.18 * heat.laptop)} />
        <path d="M 662 868 L 672 650 L 988 650 L 998 868 Z" fill={g(0.28 + 0.3 * heat.laptop)} />
        <path d="M 600 880 L 1060 880 L 1100 960 L 560 960 Z" fill={g(0.3 + 0.4 * heat.laptop)} />
        <Blob id="pov-cpu" x={830} y={920} rx={170} ry={46} v={0.4 + 0.6 * heat.laptop} />
        {/* phone lying flat (battery end hottest) */}
        <path d="M 1112 948 L 1124 908 L 1240 908 L 1252 948 Z" fill={g(0.28 + 0.4 * heat.phone)} />
        <Blob id="pov-phone" x={1210} y={928} rx={60} ry={26} v={0.35 + 0.65 * heat.phone} />
        {/* mug of coffee (hot, kept modest so it never steals focus) */}
        <rect x={1282} y={830} width={66} height={80} rx={14} fill={g(0.5)} />
        <path d="M 1348 848 q 26 4 22 26 q -4 16 -22 14" stroke={g(0.42)} strokeWidth={10} fill="none" strokeLinecap="round" />
        {[0, 1].map((k) => {
          const t = (frame / 80 + k * 0.5) % 1;
          return <path key={k} d={`M ${1300 + k * 26} ${822 - t * 70} q 10 -14 0 -28 q -10 -14 0 -28`} stroke={g(0.45)} strokeWidth={6} fill="none" strokeLinecap="round" opacity={Math.sin(t * Math.PI) * 0.6} />;
        })}
        {/* heat leaking off machine, city and dog */}
        {ripple > 0
          ? [
              { x: 315, y: 330, w: 180 },
              { x: 980, y: 90, w: 300 },
              { x: 1640, y: 800, w: 220 },
            ].map((s, i) =>
              [0, 1, 2].map((k) => {
                const t = (frame / 50 + k / 3 + i * 0.2) % 1;
                const y = s.y - t * 160;
                const x = s.x + (k - 1) * (s.w / 3);
                return (
                  <path key={`${i}-${k}`} d={`M ${x} ${y} q 16 -22 0 -44 q -16 -22 0 -44`} stroke={g(0.85)} strokeWidth={9} fill="none" strokeLinecap="round" opacity={ripple * Math.sin(t * Math.PI) * 0.8} />
                );
              }),
            )
          : null}
        {/* energy leaves the laptop as an equal-size warm wisp */}
        {wisp > 0 && wisp < 1 ? (
          <g opacity={Math.sin(wisp * Math.PI)}>
            <Blob id="pov-wisp" x={830 + 30 * Math.sin(wisp * 6)} y={600 - wisp * 260} rx={46} v={0.9} />
            <circle cx={830 + 30 * Math.sin(wisp * 6)} cy={600 - wisp * 260} r={14} fill={g(0.9)} />
          </g>
        ) : null}
      </g>
    </svg>
  );
};

// ─── selfie background: the wall behind her (front-view lab) in heat ─────────
export const SelfieWall: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width={2300} height={1400} style={{ position: "absolute", left: -190, top: -160, overflow: "visible" }}>
    <g transform="translate(190 160)">
      <rect x={-190} y={-160} width={2300} height={1400} fill={g(0.15)} />
      <rect x={-140} y={80} width={700} height={460} rx={20} fill={g(0.19)} />
      <rect x={1300} y={20} width={560} height={600} rx={36} fill={g(0.04)} />
      <rect x={1300} y={300} width={560} height={16} fill={g(0.2)} />
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={-100 + i * 190} cy={40 + Math.sin(i * 1.3) * 30} r={10} fill={g(0.45 + 0.1 * Math.sin(frame / 25 + i))} />
      ))}
      <rect x={300} y={560} width={1320} height={700} rx={120} fill={g(0.16)} />
    </g>
  </svg>
);

// ─── city at night, side view, in heat (S09) ─────────────────────────────────
const CITY = Array.from({ length: 30 }, (_, i) => ({
  x: -260 + i * 84 + rand(`cx${i}`, -10, 10),
  w: rand(`cw${i}`, 56, 96),
  h: rand(`ch${i}`, 120, 360),
  born: i % 3 === 0 ? rand(`cb${i}`, 0.15, 0.95) : 0,
  tall: rand(`ct${i}`, 0, 1),
}));
export const HeatCity: React.FC<{ frame: number; grow: number; glow: number }> = ({ frame, grow, glow }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <rect x={-1200} y={-2000} width={4400} height={4200} fill={g(0.03)} />
    <Blob id="hc-dome" x={960} y={900} rx={1300} ry={520} v={0.2 + 0.4 * glow} />
    {/* far layer */}
    {CITY.map((b, i) => (
      <rect key={`f${i}`} x={b.x + 40} y={900 - b.h * 0.6 * (1 + 0.5 * grow)} width={b.w * 0.8} height={b.h * 2} rx={6} fill={g(0.16 + 0.16 * glow)} />
    ))}
    {/* near layer: towers rise as the civilization grows */}
    {CITY.map((b, i) => {
      const up = b.born === 0 ? 1 : Math.max(0, Math.min(1, (grow - b.born) / 0.12));
      if (up <= 0) return null;
      const s = up < 1 ? 1 - Math.pow(1 - up, 3) * 1.0 + Math.sin(up * Math.PI) * 0.08 : 1;
      const h = b.h * (1 + 0.7 * grow * b.tall) * s;
      const top = 960 - h;
      return (
        <g key={`n${i}`}>
          <rect x={b.x} y={top} width={b.w} height={h + 200} rx={8} fill={g(0.26 + 0.22 * glow)} />
          {Array.from({ length: Math.floor(h / 34) }, (_, r) =>
            [0, 1].map((c) =>
              rand(`hw${i}-${r}-${c}`) > 0.3 ? <rect key={`${r}-${c}`} x={b.x + 10 + c * (b.w / 2 - 6)} y={top + 14 + r * 34} width={b.w / 2 - 14} height={12} rx={4} fill={g(0.45 + 0.5 * glow)} /> : null,
            ),
          )}
        </g>
      );
    })}
    {/* streets + traffic */}
    <rect x={-1200} y={960} width={4400} height={1200} fill={g(0.2 + 0.15 * glow)} />
    <rect x={-1200} y={960} width={4400} height={16} fill={g(0.6 + 0.4 * glow)} />
    {Array.from({ length: 24 }, (_, i) => {
      const x = ((i * 173 + frame * (i % 2 ? 6 : -5)) % 2600 + 2600) % 2600 - 340;
      return <circle key={i} cx={x} cy={1000 + (i % 3) * 26} r={7} fill={g(0.75 + 0.25 * glow)} />;
    })}
  </svg>
);

// ─── Earth's night side: as the eye sees it, and in heat ─────────────────────
export const EARTH = { x: 960, y: 470, r: 330 };
const CLUSTERS = Array.from({ length: 34 }, (_, i) => {
  const a = rand(`ea${i}`, 0, Math.PI * 2);
  const d = Math.sqrt(rand(`ed${i}`, 0.02, 0.82));
  return { x: EARTH.x + Math.cos(a) * d * EARTH.r, y: EARTH.y + Math.sin(a) * d * EARTH.r * 0.92, s: rand(`es${i}`, 0.4, 1), born: rand(`eb${i}`, 0, 0.8) };
});
export const LAND = [
  "M 740 330 C 800 250, 930 260, 980 320 C 1030 380, 960 430, 900 460 C 840 490, 760 470, 730 420 Z",
  "M 1040 470 C 1100 440, 1190 470, 1200 540 C 1210 620, 1130 680, 1080 650 C 1030 620, 1000 520, 1040 470 Z",
  "M 760 560 C 820 540, 880 580, 870 640 C 860 700, 790 720, 760 680 C 730 640, 720 580, 760 560 Z",
];
export const EarthNormal: React.FC<{ id?: string }> = ({ id = "en" }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <defs>
      <radialGradient id={`${id}-b`} cx="0.28" cy="0.3" r="0.85">
        <stop offset="0" stopColor="#2A4A9A" />
        <stop offset="0.35" stopColor="#14245E" />
        <stop offset="1" stopColor="#0A1238" />
      </radialGradient>
      <clipPath id={`${id}-c`}>
        <circle cx={EARTH.x} cy={EARTH.y} r={EARTH.r} />
      </clipPath>
    </defs>
    <circle cx={EARTH.x} cy={EARTH.y} r={EARTH.r + 14} fill="#3A7BD5" opacity={0.18} />
    <circle cx={EARTH.x} cy={EARTH.y} r={EARTH.r} fill={`url(#${id}-b)`} />
    <g clipPath={`url(#${id}-c)`}>
      {LAND.map((d, i) => (
        <path key={i} d={d} fill="#1C2F6E" />
      ))}
      {CLUSTERS.map((c, i) => (
        <circle key={i} cx={c.x} cy={c.y} r={2 + 2 * c.s} fill="#FFD66A" opacity={0.75} />
      ))}
      <path d={`M ${EARTH.x - EARTH.r} ${EARTH.y - EARTH.r} A ${EARTH.r} ${EARTH.r} 0 0 0 ${EARTH.x - EARTH.r} ${EARTH.y + EARTH.r} L ${EARTH.x - EARTH.r - 400} ${EARTH.y + EARTH.r} Z`} fill="#8FD3FF" opacity={0.1} />
    </g>
    <path d={`M ${EARTH.x - EARTH.r * 0.7} ${EARTH.y - EARTH.r * 0.72} A ${EARTH.r} ${EARTH.r} 0 0 0 ${EARTH.x - EARTH.r * 0.72} ${EARTH.y + EARTH.r * 0.7}`} stroke="#8FD3FF" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.55} />
  </svg>
);
/** Earth in heat: `glow` 0..1 = how big / hot the civilization has grown. */
export const EarthHeat: React.FC<{ glow: number; pulse?: number; id?: string }> = ({ glow, pulse = 0, id = "eh" }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <defs>
      <radialGradient id={`${id}-halo`}>
        <stop offset={String(EARTH.r / (EARTH.r * 1.5))} stopColor={g(0.35 + 0.35 * glow + 0.15 * pulse)} />
        <stop offset="0.85" stopColor={g(0.12 + 0.1 * glow)} />
        <stop offset="1" stopColor={g(0.03)} />
      </radialGradient>
      <radialGradient id={`${id}-b`} cx="0.45" cy="0.42" r="0.7">
        <stop offset="0" stopColor={g(0.4 + 0.12 * glow)} />
        <stop offset="1" stopColor={g(0.3 + 0.1 * glow)} />
      </radialGradient>
      <clipPath id={`${id}-c`}>
        <circle cx={EARTH.x} cy={EARTH.y} r={EARTH.r} />
      </clipPath>
    </defs>
    <circle cx={EARTH.x} cy={EARTH.y} r={EARTH.r * 1.5 * (1 + 0.04 * pulse)} fill={`url(#${id}-halo)`} />
    <circle cx={EARTH.x} cy={EARTH.y} r={EARTH.r} fill={`url(#${id}-b)`} />
    <g clipPath={`url(#${id}-c)`}>
      {LAND.map((d, i) => (
        <path key={i} d={d} fill={g(0.46 + 0.1 * glow)} />
      ))}
      {CLUSTERS.map((c, i) => {
        const on = Math.max(0, Math.min(1, (glow - c.born * 0.6) / 0.3));
        if (on <= 0) return null;
        return <Blob key={i} id={`${id}-cl${i}`} x={c.x} y={c.y} rx={(22 + 36 * c.s) * (0.6 + 0.4 * on)} v={0.6 + 0.4 * on + 0.1 * pulse} />;
      })}
    </g>
  </svg>
);

// ─── HUD (crisp, NOT heat-filtered) ───────────────────────────────────────────
export const HudFrame: React.FC<{ frame: number; opacity?: number }> = ({ frame, opacity = 1 }) => (
  <div style={{ position: "absolute", inset: 0, opacity }}>
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      <g fill="none" stroke="#F2EEFF" strokeWidth={6} strokeLinecap="round" opacity={0.85}>
        <path d="M 70 170 V 70 H 170 M 1750 70 H 1850 V 170 M 70 910 V 1010 H 170 M 1850 910 V 1010 H 1750" />
      </g>
      <circle cx={120} cy={1040} r={0} />
      <circle cx={118} cy={120} r={11} fill="#FF3D6A" opacity={Math.sin(frame / 14) > -0.2 ? 0.95 : 0.25} />
      <text x={142} y={131} fontFamily={FONT} fontWeight={900} fontSize={30} fill="#F2EEFF" letterSpacing="0.08em" opacity={0.9}>
        IR
      </text>
    </svg>
    <div style={{ position: "absolute", right: 96, top: 250, width: 22, height: 520, borderRadius: 11, background: HEAT_CSS("0deg"), boxShadow: `0 0 0 3px ${rgba("#F2EEFF", 0.5)}` }} />
    <div style={{ position: "absolute", right: 130, top: 232, fontFamily: FONT, fontWeight: 900, fontSize: 26, color: "#FFF3B0" }}>60°</div>
    <div style={{ position: "absolute", right: 130, top: 752, fontFamily: FONT, fontWeight: 900, fontSize: 26, color: "#B9A8FF" }}>10°</div>
  </div>
);

export const Crosshair: React.FC<{ x: number; y: number; label: string; s?: number }> = ({ x, y, label, s = 1 }) => (
  <div style={{ position: "absolute", left: x, top: y, transform: `scale(${s})`, transformOrigin: "0 0" }}>
    <svg width={1} height={1} style={{ position: "absolute", overflow: "visible" }}>
      <g stroke="#F2EEFF" strokeWidth={5} strokeLinecap="round" opacity={0.95}>
        <path d="M -54 0 H -22 M 22 0 H 54 M 0 -54 V -22 M 0 22 V 54" />
      </g>
      <circle r={30} fill="none" stroke="#F2EEFF" strokeWidth={3} opacity={0.5} />
    </svg>
    <div style={{ position: "absolute", left: 50, top: -92, padding: "6px 18px", borderRadius: 999, background: "rgba(8,3,28,0.78)", color: "#FFF3B0", fontFamily: FONT, fontWeight: 900, fontSize: 34, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{label}</div>
  </div>
);

/** Rainbow of visible light + the invisible infrared band past red (S09). */
export const SpectrumStrip: React.FC<{ marker: number; ir: number; pulse: number }> = ({ marker, ir, pulse }) => {
  const x0 = 380;
  const vis = 860;
  const irw = 320;
  const mx = x0 + marker * (vis + irw);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <defs>
        <linearGradient id="spec-vis" x1="0" x2="1">
          <stop offset="0" stopColor="#7B4BFF" />
          <stop offset="0.18" stopColor="#3B7BFF" />
          <stop offset="0.38" stopColor="#2FD5A0" />
          <stop offset="0.58" stopColor="#FFE36A" />
          <stop offset="0.78" stopColor="#FF8A3D" />
          <stop offset="1" stopColor="#E8283A" />
        </linearGradient>
        <linearGradient id="spec-ir" x1="0" x2="1">
          <stop offset="0" stopColor="#F04E5A" />
          <stop offset="0.5" stopColor="#FF9A3A" />
          <stop offset="1" stopColor="#FFD36A" />
        </linearGradient>
      </defs>
      <rect x={x0 - 8} y={952} width={vis + irw + 16} height={44} rx={22} fill="#0C0A2A" opacity={0.85} />
      <rect x={x0} y={960} width={vis} height={28} rx={14} fill="url(#spec-vis)" />
      <rect x={x0 + vis + 6} y={960} width={irw - 6} height={28} rx={14} fill="#2A0E3A" />
      <rect x={x0 + vis + 6} y={960} width={irw - 6} height={28} rx={14} fill="url(#spec-ir)" opacity={ir * (0.85 + 0.15 * pulse)} />
      {ir > 0 ? <rect x={x0 + vis} y={940} width={irw + 10} height={68} rx={34} fill="#FF9A3A" opacity={0.18 * ir * (1 + pulse)} /> : null}
      <path d={`M ${mx - 16} 926 L ${mx + 16} 926 L ${mx} 948 Z`} fill="#FFF3B0" />
    </svg>
  );
};

/** The sliding glass infrared lens edge (S09). */
export const LensEdge: React.FC<{ x: number }> = ({ x }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <rect x={x - 26} y={-20} width={52} height={1120} fill="#E9F6FF" opacity={0.16} />
    <rect x={x - 4} y={-20} width={8} height={1120} fill="#FFFFFF" opacity={0.75} />
    <rect x={x + 10} y={-20} width={4} height={1120} fill="#FFFFFF" opacity={0.3} />
    <rect x={x - 46} y={60} width={92} height={56} rx={28} fill="#F2EEFF" />
    <text x={x} y={99} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#AE2A8E">
      IR
    </text>
  </svg>
);
