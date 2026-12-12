/**
 * S56 set: a backstreet in Shenzhen at night. Magenta haze over a skyline of lit towers, a row of shophouses with
 * abstract neon signs (shapes only, no lettering), cables strung across the street, a wet road with neon reflections,
 * a parked e-scooter, and the hero: an anonymous grey block with frosted windows, a roller shutter and a security
 * camera. Inside, behind the frosted glass, a violet outline of a machine is being built; silhouettes move.
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";

export const STREET_Y = 900;
export const BLOCK = { x0: 960, x1: 1720, top: 250 };
export const WINDOWS = { x0: 1010, y0: [320, 460, 600], w: 112, h: 92, dx: 140, cols: 5 };
export const SHUTTER = { x0: 1110, x1: 1520, y0: 712, y1: STREET_Y };
export const winRect = (r: number, c: number) => ({ x: WINDOWS.x0 + c * WINDOWS.dx, y: WINDOWS.y0[r], w: WINDOWS.w, h: WINDOWS.h });

export const NeonSky: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs>
      <linearGradient id="sz-glass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.18} />
        <stop offset="0.5" stopColor="#FFFFFF" stopOpacity={0} />
      </linearGradient>
      <linearGradient id="sz-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0A0620" />
        <stop offset="0.55" stopColor="#2A0E48" />
        <stop offset="0.85" stopColor="#6A1E6A" />
        <stop offset="1" stopColor="#8A2A70" />
      </linearGradient>
    </defs>
    <rect x={-700} y={-500} width={3400} height={STREET_Y + 500} fill="url(#sz-sky)" />
    {/* far towers */}
    {Array.from({ length: 22 }, (_, i) => {
      const x = -500 + i * 135 + rand(`szt${i}`, -30, 30);
      const w = rand(`szw${i}`, 70, 150), top = rand(`szh${i}`, 60, 420);
      const cols = Math.floor(w / 16), rows = Math.floor((640 - top) / 22);
      return (
        <g key={i} opacity={0.85}>
          <rect x={x} y={top} width={w} height={700 - top} fill={i % 3 ? "#1A0E30" : "#221238"} />
          {Array.from({ length: cols * rows }, (_, k) => {
            const on = rand(`szo${i}-${k}`) > 0.62;
            if (!on) return null;
            return <rect key={k} x={x + 5 + (k % cols) * 16} y={top + 10 + Math.floor(k / cols) * 22} width={8} height={10} fill={rand(`szc${i}-${k}`) > 0.5 ? "#FFD49A" : "#9FE8FF"} opacity={0.55} />;
          })}
          {i % 4 === 1 ? <rect x={x} y={top - 6} width={w} height={6} fill={i % 8 === 1 ? "#FF4AD8" : "#4AE8FF"} opacity={0.6 + 0.4 * Math.sin(t * 0.06 + i)} /> : null}
          {i % 5 === 2 ? <circle cx={x + w / 2} cy={top - 14} r={4} fill="#FF3A3A" opacity={0.5 + 0.5 * Math.sin(t * 0.1 + i)} /> : null}
        </g>
      );
    })}
    {/* haze */}
    <rect x={-700} y={420} width={3400} height={320} fill="#B03A8A" opacity={0.16} style={{ filter: "blur(30px)" }} />
  </g>
);

/** abstract neon sign shapes, cycling flicker */
const Neon: React.FC<{ x: number; y: number; kind: number; color: string; t: number; seed: number }> = ({ x, y, kind, color, t, seed }) => {
  const flick = seed % 4 === 0 ? (Math.sin(t * 0.9 + seed) > 0.85 ? 0.3 : 1) : 1;
  const st = { fill: "none", stroke: color, strokeWidth: 6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  const shape =
    kind === 0 ? <rect x={-60} y={-26} width={120} height={52} rx={18} {...st} /> :
    kind === 1 ? <circle r={30} {...st} /> :
    kind === 2 ? <path d="M -50 0 L 30 0 M 10 -22 L 34 0 L 10 22" {...st} /> :
    kind === 3 ? <path d="M -40 -30 L -40 30 M -10 -30 L -10 30 M 20 -30 L 20 30 M -50 0 L 30 0" {...st} /> :
    <path d="M -46 20 Q -20 -36 0 0 T 46 -20" {...st} />;
  return (
    <g transform={`translate(${x} ${y})`} opacity={flick}>
      <g opacity={0.5} style={{ filter: "blur(8px)" }}>{shape}</g>
      {shape}
    </g>
  );
};

export const Shophouses: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {[-260, 120, 500].map((x, i) => (
      <g key={i}>
        <rect x={x} y={360 + i * 20} width={380} height={STREET_Y - 360 - i * 20} fill={["#24182E", "#2A1A30", "#201628"][i]} />
        {/* upper windows */}
        {[0, 1].map((r) => [0, 1, 2].map((c) => (
          <g key={`${r}${c}`}>
            <rect x={x + 30 + c * 115} y={400 + i * 20 + r * 120} width={80} height={70} fill={rand(`shw${i}${r}${c}`) > 0.4 ? "#FFC27A" : "#141020"} opacity={0.6} />
            <rect x={x + 30 + c * 115 + 50} y={400 + i * 20 + r * 120 + 74} width={36} height={22} rx={3} fill="#4A4458" />
          </g>
        )))}
        {/* awning + lit shopfront */}
        <rect x={x} y={STREET_Y - 170} width={380} height={170} fill="#FFB070" opacity={0.25} />
        <rect x={x + 20} y={STREET_Y - 150} width={340} height={150} fill="#3A2418" />
        <rect x={x + 20} y={STREET_Y - 150} width={340} height={150} fill="#FFB070" opacity={0.28} />
        {[0, 1, 2].map((k) => <rect key={k} x={x + 34} y={STREET_Y - 130 + k * 40} width={312} height={6} fill="#5A3A28" />)}
        {Array.from({ length: 21 }, (_, k) => <rect key={k} x={x + 40 + (k % 7) * 44} y={STREET_Y - 150 + Math.floor(k / 7) * 40} width={rand(`sb${i}${k}`, 14, 30)} height={18} rx={3} fill={["#E86A5A", "#5AB8E8", "#F2D06A", "#8AE07A"][k % 4]} opacity={0.75} />)}
        <rect x={x + 20} y={STREET_Y - 150} width={340} height={150} fill="url(#sz-glass)" />
        <path d={`M ${x - 10} ${STREET_Y - 186} L ${x + 390} ${STREET_Y - 186} L ${x + 370} ${STREET_Y - 160} L ${x + 10} ${STREET_Y - 160} Z`} fill={["#1E6A6A", "#7A2A4A", "#2A4A8A"][i]} />
        <Neon x={x + 190} y={340 + i * 20} kind={(i * 2) % 5} color={["#FF4AD8", "#4AE8FF", "#7AFF8A"][i]} t={t} seed={i * 3} />
        <Neon x={x + 330} y={520 + i * 20} kind={(i * 2 + 1) % 5} color={["#4AE8FF", "#FFB84A", "#FF4AD8"][i]} t={t} seed={i * 3 + 1} />
      </g>
    ))}
    {/* cables across the street */}
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M -300 ${300 + i * 26} Q 700 ${360 + i * 30} 2200 ${250 + i * 20}`} fill="none" stroke="#0A0612" strokeWidth={3} opacity={0.8} />)}
  </g>
);

/** the anonymous block. `glow` lights the frosted glass from inside; `shut` 0 = shutter a third open, 1 = closed */
export const GreyBlock: React.FC<{ glow: number; shut: number; t: number }> = ({ glow, shut, t }) => {
  const B = BLOCK;
  const openH = (SHUTTER.y1 - SHUTTER.y0) * 0.36 * (1 - shut);
  const flick = 0.85 + 0.15 * Math.sin(t * 0.31) * Math.sin(t * 0.07);
  return (
    <g>
      <defs>
        <linearGradient id="gb-wall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4A4858" />
          <stop offset="1" stopColor="#2E2C3A" />
        </linearGradient>
        <linearGradient id="gb-frost" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C8C0E8" />
          <stop offset="1" stopColor="#9890C0" />
        </linearGradient>
      </defs>
      <rect x={B.x0} y={B.top} width={B.x1 - B.x0} height={STREET_Y - B.top} fill="url(#gb-wall)" />
      {/* side wall in shade */}
      <path d={`M ${B.x1} ${B.top} L ${B.x1 + 90} ${B.top + 30} L ${B.x1 + 90} ${STREET_Y} L ${B.x1} ${STREET_Y} Z`} fill="#1E1C28" />
      {/* floor bands + stains */}
      {[440, 580, 700].map((y) => <rect key={y} x={B.x0} y={y} width={B.x1 - B.x0} height={8} fill="#24222E" />)}
      {Array.from({ length: 6 }, (_, i) => <rect key={i} x={B.x0 + 40 + i * 120} y={B.top + 10} width={10} height={rand(`gbs${i}`, 40, 140)} fill="#24222E" opacity={0.4} />)}
      {/* roof: parapet, AC units, water tank */}
      <rect x={B.x0 - 10} y={B.top - 16} width={B.x1 - B.x0 + 20} height={18} fill="#56546A" />
      {[1040, 1180, 1500].map((x) => <rect key={x} x={x} y={B.top - 56} width={90} height={40} rx={4} fill="#3A3848" />)}
      <rect x={1610} y={B.top - 110} width={70} height={94} rx={10} fill="#3A3848" />
      {/* frosted windows */}
      {[0, 1, 2].map((r) => Array.from({ length: WINDOWS.cols }, (_, c) => {
        const w = winRect(r, c);
        return (
          <g key={`${r}${c}`}>
            <rect x={w.x - 6} y={w.y - 6} width={w.w + 12} height={w.h + 12} fill="#1E1C28" />
            <rect x={w.x} y={w.y} width={w.w} height={w.h} fill="url(#gb-frost)" opacity={0.25 + 0.15 * glow} />
            <rect x={w.x} y={w.y} width={w.w} height={w.h} fill="#B46BFF" opacity={0.25 * glow * flick} />
            <rect x={w.x + w.w / 2 - 2} y={w.y} width={4} height={w.h} fill="#1E1C28" />
          </g>
        );
      }))}
      {/* the shutter */}
      <rect x={SHUTTER.x0 - 16} y={SHUTTER.y0 - 24} width={SHUTTER.x1 - SHUTTER.x0 + 32} height={28} rx={6} fill="#5A5868" />
      {openH > 1 ? (
        <g>
          <rect x={SHUTTER.x0} y={SHUTTER.y1 - openH} width={SHUTTER.x1 - SHUTTER.x0} height={openH} fill="#2A1450" />
          <rect x={SHUTTER.x0} y={SHUTTER.y1 - openH} width={SHUTTER.x1 - SHUTTER.x0} height={openH} fill="#C99BFF" opacity={0.55 * glow * flick} />
        </g>
      ) : null}
      <rect x={SHUTTER.x0} y={SHUTTER.y0} width={SHUTTER.x1 - SHUTTER.x0} height={SHUTTER.y1 - SHUTTER.y0 - openH} fill="#6A6878" />
      {Array.from({ length: Math.floor((SHUTTER.y1 - SHUTTER.y0 - openH) / 14) }, (_, i) => (
        <rect key={i} x={SHUTTER.x0} y={SHUTTER.y0 + i * 14 + 10} width={SHUTTER.x1 - SHUTTER.x0} height={3} fill="#4A4858" />
      ))}
      {/* leak line under the shutter + spill on the wet road */}
      <rect x={SHUTTER.x0} y={SHUTTER.y1 - openH - 3} width={SHUTTER.x1 - SHUTTER.x0} height={3} fill="#E6D2FF" opacity={0.9 * glow} />
      <ellipse cx={(SHUTTER.x0 + SHUTTER.x1) / 2} cy={STREET_Y + 30} rx={260 + openH} ry={26 + openH * 0.2} fill="#B46BFF" opacity={0.35 * glow * flick} style={{ filter: "blur(14px)" }} />
      {/* side door + keypad */}
      <rect x={990} y={730} width={80} height={170} rx={4} fill="#26242E" />
      <rect x={1076} y={790} width={20} height={30} rx={4} fill="#14121A" />
      <circle cx={1086} cy={800} r={3} fill="#FF3A3A" />
      {/* security camera */}
      <g transform="translate(980 290)">
        <rect x={-6} y={-4} width={30} height={8} fill="#2A2834" />
        <rect x={18} y={-14} width={50} height={26} rx={8} fill="#D0CCD8" transform="rotate(18 18 0)" />
        <circle cx={66} cy={18} r={4} fill="#FF3A3A" opacity={0.5 + 0.5 * Math.sin(t * 0.15)} />
      </g>
    </g>
  );
};

/** the machine's outline as seen through the frosted windows, drawn on with `build` 0..1 */
export const MACHINE_OUTLINE = "M 1030 690 L 1030 470 Q 1030 440 1060 440 L 1170 440 L 1170 360 Q 1170 335 1195 335 L 1310 335 Q 1335 335 1335 360 L 1335 420 L 1620 420 Q 1660 420 1660 460 L 1660 690 Z M 1100 690 L 1100 560 L 1300 560 L 1300 690 M 1380 500 L 1600 500 L 1600 640 L 1380 640 Z";
export const BuildOutline: React.FC<{ build: number; glow: number; id: string }> = ({ build, glow, id }) => {
  if (build <= 0.005) return null;
  return (
    <g>
      <defs>
        <clipPath id={`bo-${id}`}>
          {[0, 1, 2].map((r) => Array.from({ length: WINDOWS.cols }, (_, c) => { const w = winRect(r, c); return <rect key={`${r}${c}`} x={w.x} y={w.y} width={w.w} height={w.h} />; }))}
        </clipPath>
      </defs>
      <g clipPath={`url(#bo-${id})`} style={{ mixBlendMode: "screen" }}>
        <path d={MACHINE_OUTLINE} fill="none" stroke="#C99BFF" strokeWidth={14} pathLength={1} strokeDasharray={`${build} 1`} opacity={0.5 * glow} style={{ filter: "blur(6px)" }} />
        <path d={MACHINE_OUTLINE} fill="none" stroke="#F0E2FF" strokeWidth={4} pathLength={1} strokeDasharray={`${build} 1`} opacity={0.8 * glow} />
      </g>
    </g>
  );
};

/** blurred silhouettes of people behind frosted glass, window (r, c) + a sway */
export const FrostedFigure: React.FC<{ r: number; c: number; dx: number; o: number }> = ({ r, c, dx, o }) => {
  const w = winRect(r, c);
  return (
    <g opacity={o}>
      <defs><clipPath id={`ff-${r}${c}`}><rect x={w.x} y={w.y} width={w.w} height={w.h} /></clipPath></defs>
      <g clipPath={`url(#ff-${r}${c})`}>
        <g transform={`translate(${w.x + w.w / 2 + dx} ${w.y + w.h})`} style={{ filter: "blur(5px)" }}>
          <circle cx={0} cy={-62} r={15} fill="#140A28" opacity={0.75} />
          <path d="M -30 0 L -26 -36 Q -22 -46 0 -46 Q 22 -46 26 -36 L 30 0 Z" fill="#140A28" opacity={0.75} />
        </g>
      </g>
    </g>
  );
};

export const WetStreet: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs>
      <linearGradient id="sz-road" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1A1024" />
        <stop offset="1" stopColor="#06040A" />
      </linearGradient>
    </defs>
    <rect x={-700} y={STREET_Y} width={3400} height={500} fill="url(#sz-road)" />
    <rect x={-700} y={STREET_Y} width={3400} height={10} fill="#3A2E48" />
    {/* neon reflections */}
    {[{ x: -70, c: "#FF4AD8" }, { x: 310, c: "#4AE8FF" }, { x: 690, c: "#7AFF8A" }, { x: 1315, c: "#B46BFF" }].map((r, i) => (
      <rect key={i} x={r.x - 40} y={STREET_Y + 14} width={80} height={160} fill={r.c} opacity={0.18 + 0.04 * Math.sin(t * 0.1 + i)} style={{ filter: "blur(12px)" }} />
    ))}
    {/* puddles */}
    {[[200, 990, 160], [900, 1010, 220], [1600, 980, 140]].map(([x, y, w], i) => <ellipse key={i} cx={x} cy={y} rx={w} ry={14} fill="#3A2A5A" opacity={0.35} />)}
  </g>
);

/** a parked e-scooter, side view */
export const Scooter: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={110} ry={8} fill="#000" opacity={0.4} />
    {[-70, 70].map((cx) => <g key={cx}><circle cx={cx} cy={-28} r={28} fill="#14121A" /><circle cx={cx} cy={-28} r={12} fill="#5A5868" /></g>)}
    <path d="M -90 -40 L -30 -48 L 20 -48 L 50 -70 L 64 -120 L 74 -120" fill="none" stroke="#E0DCE8" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M -80 -50 Q -60 -80 -10 -78 L 30 -60 L -20 -46 Z" fill="#E86A8A" />
    <rect x={56} y={-130} width={40} height={10} rx={5} fill="#3A3848" />
    <circle cx={92} cy={-104} r={6} fill="#FFF2B0" />
  </g>
);

export { rgba };
