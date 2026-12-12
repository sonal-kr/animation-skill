/**
 * The copy room for S47 ("So to copy it, you wouldn't copy one machine…"): a night office copy room (blinds onto the
 * city, a corkboard, paper reams, a cool ceiling panel) and a big floor-standing photocopier drawn in a ¾ oblique view
 * (front face + top; depth vector DEP). Its lid hinges at the back edge (`lid` = angle in degrees, 0 closed, 90 up).
 *
 *   CopyRoom, Copier (lid, scan glow, display, amber beacon), CopySheet (factory drawing / header-only blank)
 */
import React from "react";
import { rgba, mix, shade } from "../../../components/hybrid-kit";
import { FONT } from "./cine";

export type Pt = { x: number; y: number };
export const FLOOR_Y = 960;
export const CP = { x0: 760, x1: 1360, top: 590 }; // front face
export const DEP = { x: 96, y: -64 }; // front → back on screen
export const SLOT = { x: 760, y: 712 }; // output slot on the left face
export const GLASS_Y = CP.top; // the platen's front edge
export const DISPLAY = { x: 1170, y: 616, w: 170, h: 62 };

export const CopyRoom: React.FC<{ t: number; tube: number }> = ({ t, tube }) => (
  <g>
    <defs>
      <linearGradient id="cr-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#16262E" />
        <stop offset="1" stopColor="#22363C" />
      </linearGradient>
      <linearGradient id="cr-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2A3436" />
        <stop offset="1" stopColor="#141C1E" />
      </linearGradient>
      <linearGradient id="cr-night" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0A1030" />
        <stop offset="1" stopColor="#24305A" />
      </linearGradient>
      <radialGradient id="cr-tube" cx="0.5" cy="0">
        <stop offset="0" stopColor="#CFFFF4" stopOpacity="0.32" />
        <stop offset="1" stopColor="#CFFFF4" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect x={-400} y={-300} width={2720} height={FLOOR_Y + 300} fill="url(#cr-wall)" />
    <rect x={-400} y={FLOOR_Y} width={2720} height={500} fill="url(#cr-floor)" />
    {Array.from({ length: 16 }, (_, i) => <line key={i} x1={-400 + i * 180} y1={FLOOR_Y} x2={-900 + i * 260} y2={1400} stroke="#3A4648" strokeWidth={2} opacity={0.5} />)}
    <rect x={-400} y={FLOOR_Y - 18} width={2720} height={18} fill="#0E1618" />
    {/* window with blinds onto the night city */}
    <rect x={90} y={150} width={470} height={520} rx={8} fill="#2E4246" />
    <rect x={106} y={166} width={438} height={488} fill="url(#cr-night)" />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={106 + i * 49} y={500 - ((i * 53) % 120)} width={44} height={160 + ((i * 53) % 120)} fill="#121A40" />)}
    {Array.from({ length: 36 }, (_, i) => <rect key={`w${i}`} x={116 + ((i * 47) % 420)} y={430 + ((i * 29) % 200)} width={4} height={4} fill="#FFD890" opacity={0.6} />)}
    {Array.from({ length: 17 }, (_, i) => <rect key={`b${i}`} x={100} y={170 + i * 29} width={450} height={13} rx={3} fill="#9AB4B4" opacity={0.85} />)}
    <rect x={100} y={150} width={450} height={24} rx={4} fill="#5A7072" />
    {/* corkboard */}
    <rect x={1500} y={220} width={330} height={250} rx={10} fill="#5A3E26" />
    <rect x={1514} y={234} width={302} height={222} rx={6} fill="#B08A5A" />
    {[{ x: 1540, y: 256, c: "#FFF1A8", r: -6 }, { x: 1640, y: 270, c: "#FFFFFF", r: 4 }, { x: 1730, y: 250, c: "#BDEBFF", r: -3 }, { x: 1560, y: 360, c: "#FFFFFF", r: 3 }, { x: 1680, y: 350, c: "#FFC8C8", r: -5 }].map((n, i) => (
      <g key={i} transform={`rotate(${n.r} ${n.x + 40} ${n.y + 40})`}>
        <rect x={n.x} y={n.y} width={80} height={86} rx={3} fill={n.c} />
        {[0, 1, 2].map((k) => <rect key={k} x={n.x + 10} y={n.y + 22 + k * 16} width={56 - k * 10} height={5} rx={2.5} fill="#8A8A9A" opacity={0.6} />)}
        <circle cx={n.x + 40} cy={n.y + 8} r={6} fill="#D04A4A" />
      </g>
    ))}
    {/* shelf with paper reams */}
    <rect x={1480} y={640} width={380} height={16} rx={4} fill="#4A5A5C" />
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <rect x={1500 + i * 86} y={580} width={78} height={60} rx={5} fill={i % 2 ? "#E8EEF2" : "#DCE4EA"} />
        <rect x={1500 + i * 86} y={598} width={78} height={14} fill={["#5BA8D8", "#E8B04A", "#5BA8D8", "#7AC88A"][i]} />
      </g>
    ))}
    {/* ceiling panel */}
    <rect x={700} y={-20} width={700} height={36} rx={10} fill={mix("#3A5050", "#DFFFF8", tube)} />
    <rect x={400} y={0} width={1300} height={700} fill="url(#cr-tube)" opacity={tube} />
    {/* waste bin */}
    <path d={`M 1440 ${FLOOR_Y} L 1430 ${FLOOR_Y - 110} L 1530 ${FLOOR_Y - 110} L 1520 ${FLOOR_Y} Z`} fill="#3A4A4E" />
    <rect x={1426} y={FLOOR_Y - 118} width={108} height={12} rx={6} fill="#4E6064" />
    {/* tiny wall clock */}
    <circle cx={1180} cy={190} r={46} fill="#E8EEF2" />
    <circle cx={1180} cy={190} r={46} fill="none" stroke="#5A7072" strokeWidth={6} />
    <line x1={1180} y1={190} x2={1180 + 26 * Math.sin(t * 0.002)} y2={190 - 26 * Math.cos(t * 0.002)} stroke="#2A3436" strokeWidth={5} strokeLinecap="round" />
    <line x1={1180} y1={190} x2={1180 + 34 * Math.sin(t * 0.024)} y2={190 - 34 * Math.cos(t * 0.024)} stroke="#2A3436" strokeWidth={3} strokeLinecap="round" />
  </g>
);

const quad = (a: Pt, b: Pt, c: Pt, d: Pt) => `${a.x},${a.y} ${b.x},${b.y} ${c.x},${c.y} ${d.x},${d.y}`;

/** the copier body (everything under the lid) */
export const CopierBody: React.FC<{ scan: number; scanX: number; shake: number; display: React.ReactNode; beacon: number; start: number }> = ({ scan, scanX, shake, display, beacon, start }) => {
  const { x0, x1, top } = CP;
  const sh = shake;
  const W = "#DCE2EA", Ws = shade(W, 0.12), Wd = shade(W, 0.26);
  const fl = { x: x0, y: top }, fr = { x: x1, y: top };
  const bl = { x: x0 + DEP.x, y: top + DEP.y }, br = { x: x1 + DEP.x, y: top + DEP.y };
  return (
    <g transform={`translate(${sh * 3} ${-Math.abs(sh) * 2})`}>
      {/* floor shadow */}
      <ellipse cx={(x0 + x1) / 2 + 60} cy={FLOOR_Y + 4} rx={420} ry={26} fill="#081012" opacity={0.6} />
      {/* right side face */}
      <polygon points={quad(fr, br, { x: br.x, y: FLOOR_Y - 10 + DEP.y }, { x: x1, y: FLOOR_Y - 10 })} fill={Ws} />
      {/* front face */}
      <rect x={x0} y={top} width={x1 - x0} height={FLOOR_Y - 10 - top} rx={14} fill={W} />
      <rect x={x0} y={top} width={x1 - x0} height={10} fill="#FFFFFF" opacity={0.5} />
      {/* paper drawers */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={x0 + 20} y={740 + i * 70} width={x1 - x0 - 40} height={60} rx={8} fill={Ws} />
          <rect x={(x0 + x1) / 2 - 60} y={762 + i * 70} width={120} height={14} rx={7} fill={Wd} />
        </g>
      ))}
      <rect x={x0 + 20} y={top + 30} width={340} height={14} rx={7} fill={Ws} />
      {/* control panel + display */}
      <rect x={DISPLAY.x - 20} y={DISPLAY.y - 16} width={DISPLAY.w + 40} height={DISPLAY.h + 70} rx={12} fill="#3A4A56" />
      <rect x={DISPLAY.x} y={DISPLAY.y} width={DISPLAY.w} height={DISPLAY.h} rx={6} fill="#0E2A2A" />
      <g>{display}</g>
      {[0, 1, 2, 3].map((i) => <rect key={i} x={DISPLAY.x + 4 + i * 34} y={DISPLAY.y + DISPLAY.h + 16} width={26} height={18} rx={5} fill="#6A7C88" />)}
      <circle cx={DISPLAY.x + DISPLAY.w - 14} cy={DISPLAY.y + DISPLAY.h + 26} r={14} fill={mix("#3AAA6A", "#9AFFC0", start)} />
      {start > 0.01 ? <circle cx={DISPLAY.x + DISPLAY.w - 14} cy={DISPLAY.y + DISPLAY.h + 26} r={28} fill={rgba("#9AFFC0", 0.35 * start)} /> : null}
      {/* amber beacon on top-right of the panel */}
      <rect x={x1 - 34} y={top - 34} width={22} height={30} rx={6} fill={mix("#6A5020", "#FFB830", beacon)} />
      {beacon > 0.01 ? <circle cx={x1 - 23} cy={top - 20} r={60} fill={rgba("#FFB830", 0.3 * beacon)} /> : null}
      {/* left face with the output slot */}
      <polygon points={quad({ x: x0, y: top }, { x: x0 + 10, y: top + 10 }, { x: x0 + 10, y: FLOOR_Y - 10 }, { x: x0, y: FLOOR_Y - 10 })} fill={Wd} />
      <rect x={SLOT.x - 8} y={SLOT.y - 8} width={16} height={22} rx={4} fill="#1A2428" />
      {/* output tray */}
      <polygon points={`${SLOT.x},${SLOT.y + 14} ${SLOT.x - 230},${SLOT.y + 52} ${SLOT.x - 230},${SLOT.y + 64} ${SLOT.x},${SLOT.y + 28}`} fill="#9AA6B2" />
      {/* top face (the platen) */}
      <polygon points={quad(fl, fr, br, bl)} fill={Ws} />
      <polygon points={quad({ x: fl.x + 24, y: fl.y - 6 }, { x: fr.x - 34, y: fr.y - 6 }, { x: br.x - 40, y: br.y + 6 }, { x: bl.x + 20, y: bl.y + 6 })} fill="#2A3A48" />
      {/* the scan bar's light under the glass */}
      {scan > 0.01 ? (
        <g style={{ mixBlendMode: "screen" }}>
          <polygon points={quad({ x: scanX - 18, y: top - 6 }, { x: scanX + 18, y: top - 6 }, { x: scanX + 18 + DEP.x, y: top + DEP.y + 6 }, { x: scanX - 18 + DEP.x, y: top + DEP.y + 6 })} fill="#DFFFF0" opacity={0.9 * scan} />
          <ellipse cx={scanX + DEP.x / 2} cy={top + DEP.y / 2} rx={120} ry={60} fill={rgba("#BFFFE6", 0.35 * scan)} style={{ filter: "blur(10px)" }} />
        </g>
      ) : null}
    </g>
  );
};

/** the lid: hinged on the back edge; `deg` 0 = closed flat, 90 = standing up; `leak` = scan light escaping the gap */
export const CopierLid: React.FC<{ deg: number; leak: number; shake: number }> = ({ deg, leak, shake }) => {
  const { x0, x1, top } = CP;
  const a = (deg * Math.PI) / 180;
  const hl = { x: x0 + DEP.x, y: top + DEP.y }, hr = { x: x1 + DEP.x, y: top + DEP.y };
  const free = (h: Pt) => ({ x: h.x - DEP.x * Math.cos(a), y: h.y - DEP.y * Math.cos(a) - 300 * Math.sin(a) });
  const fl = free(hl), fr = free(hr);
  const th = 26;
  const under = deg > 3;
  return (
    <g transform={`translate(${shake * 3} ${-Math.abs(shake) * 2})`}>
      {leak > 0.01 && under ? (
        <polygon points={quad({ x: fl.x, y: fl.y + th }, { x: fr.x, y: fr.y + th }, { x: x1, y: top }, { x: x0, y: top })} fill={rgba("#DFFFF0", 0.45 * leak)} style={{ filter: "blur(6px)", mixBlendMode: "screen" }} />
      ) : null}
      {/* thickness band (front edge when closed) */}
      <polygon points={quad(fl, fr, { x: fr.x, y: fr.y + th }, { x: fl.x, y: fl.y + th })} fill="#B8C2CE" />
      {/* the lid face */}
      <polygon points={quad(hl, hr, fr, fl)} fill={deg < 60 ? "#E8EDF3" : "#2E3E4C"} />
      {deg < 60 ? <polygon points={quad({ x: hl.x + 30, y: hl.y + 4 }, { x: hr.x - 30, y: hr.y + 4 }, { x: hr.x - 30 + (fr.x - hr.x) * 0.3, y: hr.y + (fr.y - hr.y) * 0.3 }, { x: hl.x + 30 + (fl.x - hl.x) * 0.3, y: hl.y + (fl.y - hl.y) * 0.3 })} fill="#FFFFFF" opacity={0.35} /> : null}
    </g>
  );
};

export type SheetKind = { kind: "factory"; name: string; town?: string; big?: boolean } | { kind: "blank"; header: string };

/** a copied sheet, centred at (x, y), `w` wide (A4 portrait proportions), rotation `rot`, `tilt` squash (0..1) */
export const CopySheet: React.FC<{ x: number; y: number; w: number; rot: number; tilt?: number; sheet: SheetKind; o?: number; glow?: number }> = ({ x, y, w, rot, tilt = 0, sheet, o = 1, glow = 0 }) => {
  if (o <= 0.01) return null;
  const W = 210, H = 297;
  const s = w / W;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s} ${s * (1 - 0.6 * tilt)}) translate(${-W / 2} ${-H / 2})`} opacity={o}>
      <rect x={6} y={10} width={W} height={H} rx={4} fill="#081012" opacity={0.35} />
      {glow > 0.01 ? <rect x={-10} y={-10} width={W + 20} height={H + 20} rx={10} fill={rgba("#FFFFFF", 0.4 * glow)} style={{ filter: "blur(8px)" }} /> : null}
      <rect width={W} height={H} rx={4} fill="#FBFCF8" />
      <rect x={W - 22} width={22} height={22} fill="#E6E8E2" />
      {sheet.kind === "factory" ? (
        <g>
          <text x={16} y={26} fontFamily={FONT} fontWeight={800} fontSize={11} letterSpacing={2} fill="#9AA2A8">COPY</text>
          {/* the factory, in toner grey */}
          <g transform="translate(24 70)">
            <rect x={0} y={60} width={162} height={70} fill="#5A6268" />
            <path d="M 0 60 L 0 34 L 32 60 L 32 34 L 64 60 L 64 34 L 96 60 L 96 34 L 128 60 L 128 34 L 162 60 Z" fill="#6E767C" />
            <rect x={132} y={-6} width={16} height={66} fill="#4A5258" />
            <circle cx={146} cy={-18} r={12} fill="#C8CCD0" />
            <circle cx={160} cy={-32} r={9} fill="#DDE0E2" />
            {[0, 1, 2, 3].map((i) => <rect key={i} x={12 + i * 38} y={80} width={24} height={18} rx={2} fill="#C8D2D8" />)}
            <rect x={70} y={104} width={24} height={26} fill="#3A4248" />
          </g>
          <text x={W / 2} y={sheet.big ? 246 : 244} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={sheet.big ? 40 : 30} letterSpacing={sheet.big ? 4 : 1} fill="#1E2428">{sheet.name}</text>
          {sheet.town ? <text x={W / 2} y={274} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={15} fill="#5A6268">{sheet.town}</text> : null}
        </g>
      ) : (
        <g>
          <rect x={14} y={14} width={W - 28} height={44} rx={6} fill="#1E2428" />
          <text x={W / 2} y={44} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={15} letterSpacing={1} fill="#FFFFFF">{sheet.header}</text>
        </g>
      )}
    </g>
  );
};
