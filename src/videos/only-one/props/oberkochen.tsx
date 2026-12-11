/**
 * Part 8 · S28 set: a spring morning in a small town in a wooded valley of the Swabian Jura (Oberkochen). Layers for
 * parallax: sky + sun, far ridges, wooded slopes with rock outcrops, the town on the valley floor (steep red roofs,
 * white walls, a church spire) and the long optics plant at its edge, valley mist, a meadow, the road, and the
 * yellow German town-entry sign. Each layer is drawn in world space 1920×1080 and placed by the scene's camera.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { rand } from "../../../components/hybrid-kit";
import { FONT, SVG } from "./cine";

/** where the optics plant's lit window sits (zDive target) */
export const PLANT = { x: 1010, y: 610, w: 420, h: 70 };

export const MorningSky: React.FC<{ t: number }> = ({ t }) => (
  <AbsoluteFill>
    <AbsoluteFill style={{ background: "linear-gradient(180deg, #6FA4E0 0%, #A9CBEF 38%, #F6E2C2 64%, #FFD9A0 72%, #F4C890 100%)" }} />
    {/* low sun at left, haze */}
    <AbsoluteFill style={{ background: "radial-gradient(circle at 18% 58%, rgba(255,246,214,1) 0%, rgba(255,226,160,0.7) 6%, rgba(255,214,150,0.25) 20%, rgba(255,214,150,0) 42%)" }} />
    <svg width={1920} height={1080} style={SVG}>
      {Array.from({ length: 6 }, (_, i) => {
        const x = ((rand(`os-cx${i}`, 0, 2200) + t * 0.15 * (1 + i * 0.2)) % 2300) - 200;
        const y = rand(`os-cy${i}`, 60, 300);
        const w = rand(`os-cw${i}`, 180, 380);
        return <ellipse key={i} cx={x} cy={y} rx={w} ry={w * 0.16} fill="#FFFFFF" opacity={0.35} style={{ filter: "blur(10px)" }} />;
      })}
    </svg>
  </AbsoluteFill>
);

/** a ridge silhouette path across the frame */
const ridge = (seed: string, base: number, amp: number, n = 14) => {
  let d = `M -200 1080 L -200 ${base}`;
  for (let i = 0; i <= n; i++) {
    const x = -200 + (i / n) * 2320;
    const y = base - amp * (0.5 + 0.5 * Math.sin(i * 1.3 + rand(seed + i, 0, 3))) - rand(seed + "b" + i, 0, amp * 0.35);
    d += ` L ${x.toFixed(0)} ${y.toFixed(0)}`;
  }
  return d + " L 2120 1080 Z";
};

export const FarRidges: React.FC = () => (
  <svg width={1920} height={1080} style={SVG}>
    <path d={ridge("fr1", 560, 90)} fill="#8FA8C8" opacity={0.75} />
    <path d={ridge("fr2", 600, 70)} fill="#7894B4" opacity={0.85} />
  </svg>
);

/** wooded slopes: two hillsides framing the valley, conifer texture, a limestone outcrop */
export const WoodedSlopes: React.FC = () => {
  const trees = (seed: string, x0: number, x1: number, yTop: (x: number) => number, yBot: number, col: string, n: number) =>
    Array.from({ length: n }, (_, i) => {
      const x = rand(`${seed}x${i}`, x0, x1);
      const top = yTop(x);
      const y = rand(`${seed}y${i}`, top + 10, yBot);
      const h = rand(`${seed}h${i}`, 26, 44);
      return <path key={i} d={`M ${x} ${y - h} L ${x - h * 0.32} ${y} L ${x + h * 0.32} ${y} Z`} fill={col} />;
    });
  const leftTop = (x: number) => 470 + (x / 820) * 210;
  const rightTop = (x: number) => 500 + ((1920 - x) / 760) * 170;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <linearGradient id="ob-slopeL" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3E6A48" />
          <stop offset="1" stopColor="#5C8A58" />
        </linearGradient>
        <linearGradient id="ob-slopeR" x1="1" y1="0" x2="0" y2="0">
          <stop offset="0" stopColor="#2E5238" />
          <stop offset="1" stopColor="#4E7A50" />
        </linearGradient>
      </defs>
      <path d="M -100 470 Q 300 500 820 680 L 820 1080 L -100 1080 Z" fill="url(#ob-slopeL)" />
      <path d="M 2020 500 Q 1600 540 1160 670 L 1160 1080 L 2020 1080 Z" fill="url(#ob-slopeR)" />
      {trees("tl", -80, 800, leftTop, 760, "#2C5034", 150)}
      {trees("tr", 1180, 1960, rightTop, 760, "#22402A", 150)}
      {/* limestone outcrop on the left slope, catching the sun */}
      <path d="M 250 520 L 300 500 L 352 512 L 380 548 L 340 560 L 268 556 Z" fill="#E6DCC4" />
      <path d="M 268 556 L 340 560 L 380 548 L 372 566 L 300 572 Z" fill="#B8AA90" />
    </svg>
  );
};

/** the town on the valley floor + the optics plant (long, low, glass) */
export const ValleyTown: React.FC<{ t: number; plantGlow: number }> = ({ t, plantGlow }) => {
  const houses = Array.from({ length: 34 }, (_, i) => {
    const x = 560 + rand(`vh-x${i}`, 0, 820);
    const y = 660 + rand(`vh-y${i}`, 0, 70);
    const w = rand(`vh-w${i}`, 34, 62);
    const h = rand(`vh-h${i}`, 22, 34);
    return { x, y, w, h, roof: ["#B8482E", "#9E3A26", "#C45A34", "#8A3422"][i % 4], wall: i % 5 === 0 ? "#F0E2C8" : "#FAF4EA", i };
  }).sort((a, b) => a.y - b.y);
  const glow = 0.55 + 0.45 * plantGlow;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <linearGradient id="vt-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8AAE6A" />
          <stop offset="1" stopColor="#5E8A48" />
        </linearGradient>
        <linearGradient id="vt-glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9AB8E0" />
          <stop offset="0.5" stopColor="#DCE8FA" />
          <stop offset="1" stopColor="#8AA6D0" />
        </linearGradient>
      </defs>
      {/* valley floor */}
      <path d="M 640 660 Q 960 640 1300 660 L 1500 1080 L 420 1080 Z" fill="url(#vt-floor)" />
      {/* the optics plant: long white halls with glass bands, a sawtooth roof, lit from inside */}
      <g>
        <rect x={PLANT.x - PLANT.w / 2} y={PLANT.y - 20} width={PLANT.w} height={PLANT.h + 40} fill="#F4F6FA" />
        {Array.from({ length: 10 }, (_, i) => {
          const x = PLANT.x - PLANT.w / 2 + i * (PLANT.w / 10);
          return <path key={i} d={`M ${x} ${PLANT.y - 20} L ${x + PLANT.w / 10} ${PLANT.y - 44} L ${x + PLANT.w / 10} ${PLANT.y - 20} Z`} fill={i % 2 ? "#DDE4F0" : "#C8D2E6"} />;
        })}
        <rect x={PLANT.x - PLANT.w / 2 + 10} y={PLANT.y + 4} width={PLANT.w - 20} height={22} fill="url(#vt-glass)" />
        <rect x={PLANT.x - PLANT.w / 2 + 10} y={PLANT.y + 4} width={PLANT.w - 20} height={22} fill="#B46BFF" opacity={0.25 * glow} style={{ mixBlendMode: "multiply" }} />
        <rect x={PLANT.x - PLANT.w / 2 + 10} y={PLANT.y + 36} width={PLANT.w - 20} height={14} fill="url(#vt-glass)" opacity={0.8} />
        {/* the glint of mirrors inside */}
        <circle cx={PLANT.x + 40} cy={PLANT.y + 15} r={10 + 4 * Math.sin(t / 9)} fill="#F0D8FF" opacity={0.7 * glow} style={{ filter: "blur(3px)" }} />
        <rect x={PLANT.x + 170} y={PLANT.y - 60} width={22} height={56} fill="#E6EAF2" />
        <rect x={PLANT.x - PLANT.w / 2} y={PLANT.y + PLANT.h + 16} width={PLANT.w} height={6} fill="#5E7A50" opacity={0.6} />
      </g>
      {/* church: tower + pointed spire */}
      <g>
        <rect x={835} y={560} width={34} height={110} fill="#F6EEDC" />
        <path d="M 828 562 L 852 468 L 876 562 Z" fill="#6A7A8E" />
        <circle cx={852} cy={592} r={8} fill="#2A2A34" />
        <rect x={869} y={620} width={70} height={50} fill="#F6EEDC" />
        <path d="M 864 622 L 904 590 L 944 622 Z" fill="#A84430" />
      </g>
      {houses.map((h) => (
        <g key={h.i}>
          <rect x={h.x} y={h.y - h.h} width={h.w} height={h.h} fill={h.wall} />
          <path d={`M ${h.x - 4} ${h.y - h.h + 2} L ${h.x + h.w / 2} ${h.y - h.h - h.w * 0.55} L ${h.x + h.w + 4} ${h.y - h.h + 2} Z`} fill={h.roof} />
          {Array.from({ length: Math.floor(h.w / 16) }, (_, j) => <rect key={j} x={h.x + 6 + j * 16} y={h.y - h.h + 8} width={7} height={9} fill="#4A5A70" opacity={0.7} />)}
        </g>
      ))}
    </svg>
  );
};

/** soft valley mist bands drifting */
export const ValleyMist: React.FC<{ t: number; o?: number }> = ({ t, o = 1 }) => (
  <svg width={1920} height={1080} style={SVG} opacity={o}>
    {Array.from({ length: 5 }, (_, i) => (
      <ellipse key={i} cx={((300 + i * 420 + t * (0.4 + i * 0.1)) % 2400) - 240} cy={690 + i * 14} rx={420} ry={26} fill="#FFFFFF" opacity={0.28} style={{ filter: "blur(14px)" }} />
    ))}
  </svg>
);

/** meadow + the road running into town */
export const MeadowRoad: React.FC = () => (
  <svg width={1920} height={1080} style={SVG}>
    <defs>
      <linearGradient id="mr-grass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7AA85A" />
        <stop offset="1" stopColor="#3E6A2E" />
      </linearGradient>
      <linearGradient id="mr-road" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#8A8E98" />
        <stop offset="1" stopColor="#4A4E58" />
      </linearGradient>
    </defs>
    <path d="M -200 760 Q 960 720 2120 760 L 2120 1300 L -200 1300 Z" fill="url(#mr-grass)" />
    <path d="M 930 738 L 990 738 L 1460 1300 L 420 1300 Z" fill="url(#mr-road)" />
    <path d="M 958 742 L 962 742 L 950 1300 L 930 1300 Z" fill="#F4F0E0" opacity={0.0} />
    {Array.from({ length: 9 }, (_, i) => {
      const k = i / 9, k2 = (i + 0.45) / 9;
      const y1 = 742 + Math.pow(k, 2) * 560, y2 = 742 + Math.pow(k2, 2) * 560;
      return <path key={i} d={`M ${960 - 2 - k * 10} ${y1} L ${960 + 2 + k * 10} ${y1} L ${960 + 2 + k2 * 10} ${y2} L ${960 - 2 - k2 * 10} ${y2} Z`} fill="#F4F0E0" />;
    })}
    {/* wildflowers */}
    {Array.from({ length: 90 }, (_, i) => {
      const x = rand(`mf-x${i}`, -100, 2020);
      const y = rand(`mf-y${i}`, 780, 1080);
      if (Math.abs(x - 960) < (y - 740) * 0.95 + 40) return null;
      return <circle key={i} cx={x} cy={y} r={2 + (y - 760) / 120} fill={["#FFF6D0", "#F4D04A", "#E8A0D0"][i % 3]} opacity={0.85} />;
    })}
  </svg>
);

/** the yellow German town-entry sign on two posts. (x, y) = top-left of the plate. */
export const TownSign: React.FC<{ x: number; y: number; w?: number; name: string; district: string }> = ({ x, y, w = 560, name, district }) => {
  const h = w * 0.42;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <defs>
        <linearGradient id="ts-post" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6A6E78" />
          <stop offset="0.5" stopColor="#C8CCD6" />
          <stop offset="1" stopColor="#5A5E68" />
        </linearGradient>
      </defs>
      {[0.18, 0.82].map((k, i) => <rect key={i} x={x + w * k - 9} y={y + h - 10} width={18} height={420} fill="url(#ts-post)" />)}
      <ellipse cx={x + w / 2} cy={y + h + 410} rx={w * 0.55} ry={18} fill="#1E3018" opacity={0.35} style={{ filter: "blur(8px)" }} />
      <rect x={x + 8} y={y + 10} width={w} height={h} rx={16} fill="#000000" opacity={0.25} style={{ filter: "blur(6px)" }} />
      <rect x={x} y={y} width={w} height={h} rx={16} fill="#FFD21A" />
      <rect x={x + 14} y={y + 14} width={w - 28} height={h - 28} rx={9} fill="none" stroke="#111111" strokeWidth={7} />
      <text x={x + w / 2} y={y + h * 0.56} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={w * 0.14} fill="#111111">{name}</text>
      <text x={x + w / 2} y={y + h * 0.8} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={w * 0.065} fill="#111111">{district}</text>
      {/* morning light on the plate */}
      <rect x={x} y={y} width={w} height={h} rx={16} fill="#FFFFFF" opacity={0.12} />
    </svg>
  );
};
