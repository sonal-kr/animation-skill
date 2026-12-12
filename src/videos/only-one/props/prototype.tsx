/**
 * S57 set: the secret prototype lab. A bare concrete room (fluorescent tubes, one flickering; cable trays; a scribbled
 * whiteboard; a laptop cart), and an improvised machine: a bolted steel vacuum vessel with a porthole, a drive laser
 * on the floor, an open aluminium-frame beamline with exposed mirror mounts, cables and tape, and at the far end a
 * wafer stage with an empty chip tray. On the wall: a split-flap schedule board.
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";
import { FONT } from "./cine";

export const LAB_FLOOR = 880;
export const PORT = { x: 410, y: 600, r: 52 };
export const STAGE = { x: 1630, y: 640 };
export const TRAY = { x: 1540, y: 790, cols: 4, rows: 2, cw: 46, ch: 34 };
export const BOARD = { x: 1080, y: 130, w: 700, h: 210 };
const MONO = "'Courier New', ui-monospace, monospace";

export const LabRoom: React.FC<{ t: number }> = ({ t }) => {
  const flick = Math.sin(t * 1.3) > 0.92 || Math.sin(t * 0.21) > 0.97 ? 0.25 : 1;
  return (
    <g>
      <defs>
        <linearGradient id="lb-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1E2826" />
          <stop offset="1" stopColor="#34403C" />
        </linearGradient>
        <linearGradient id="lb-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3A4442" />
          <stop offset="1" stopColor="#141A18" />
        </linearGradient>
      </defs>
      <rect x={-800} y={-600} width={3600} height={LAB_FLOOR + 600} fill="url(#lb-wall)" />
      {/* block wall courses */}
      {Array.from({ length: 30 }, (_, r) => <rect key={r} x={-800} y={-600 + r * 50} width={3600} height={2} fill="#141C1A" opacity={0.5} />)}
      {Array.from({ length: 30 * 18 }, (_, i) => {
        const r = Math.floor(i / 18), c = i % 18;
        return <rect key={i} x={-800 + c * 200 + (r % 2) * 100} y={-600 + r * 50} width={2} height={50} fill="#141C1A" opacity={0.4} />;
      })}
      {/* cable tray + drooping cables */}
      <rect x={-800} y={150} width={3600} height={16} fill="#4A5250" />
      {[0, 1, 2].map((i) => <path key={i} d={`M -800 ${170 + i * 6} ${Array.from({ length: 9 }, (_, k) => `Q ${-600 + k * 400} ${200 + i * 10 + (k % 2) * 20} ${-400 + k * 400} ${172 + i * 6}`).join(" ")}`} fill="none" stroke={["#1A1A1A", "#8A2A2A", "#2A4A8A"][i]} strokeWidth={5} />)}
      {/* fluorescent tubes */}
      {[-300, 400, 1100, 1800].map((x, i) => {
        const on = i === 2 ? flick : 1;
        return (
          <g key={x}>
            <rect x={x - 130} y={60} width={260} height={18} rx={9} fill="#E8FFF4" opacity={0.35 + 0.65 * on} />
            <path d={`M ${x - 130} 78 L ${x - 420} ${LAB_FLOOR} L ${x + 420} ${LAB_FLOOR} L ${x + 130} 78 Z`} fill="#D8FFF0" opacity={0.045 * on} style={{ filter: "blur(10px)" }} />
          </g>
        );
      })}
      {/* whiteboard */}
      <g transform="translate(-260 250)">
        <rect x={0} y={0} width={420} height={250} rx={8} fill="#E8ECEA" />
        <rect x={0} y={0} width={420} height={250} rx={8} fill="none" stroke="#9AA4A0" strokeWidth={8} />
        {Array.from({ length: 7 }, (_, i) => <path key={i} d={`M ${30 + rand(`wb${i}`) * 40} ${40 + i * 28} q 60 ${rand(`wq${i}`, -8, 8)} ${120 + rand(`wl${i}`) * 160} 0`} fill="none" stroke={i % 3 ? "#2A3A6A" : "#A83A3A"} strokeWidth={4} strokeLinecap="round" />)}
        <circle cx={330} cy={150} r={40} fill="none" stroke="#2A3A6A" strokeWidth={4} />
        <path d="M 300 150 L 360 150 M 330 120 L 330 180" stroke="#2A3A6A" strokeWidth={3} />
      </g>
      <rect x={-800} y={LAB_FLOOR} width={3600} height={500} fill="url(#lb-floor)" />
      <rect x={-800} y={LAB_FLOOR} width={3600} height={6} fill="#5A6462" />
    </g>
  );
};

const Tape: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} opacity={0.9}>
    <rect x={-26} y={-7} width={52} height={14} fill="#B8BCC4" transform="rotate(35)" />
    <rect x={-26} y={-7} width={52} height={14} fill="#C8CCD4" transform="rotate(-35)" />
  </g>
);

/** the improvised machine. `light` 0..1 = the source ignites; `beam` 0..1 = violet light travels down the beamline */
export const Prototype: React.FC<{ light: number; beam: number; t: number }> = ({ light, beam, t }) => {
  const strobe = 0.75 + 0.25 * Math.sin(t * 1.9) * Math.sin(t * 0.43);
  const L = light * strobe;
  // beamline mirror mounts + the zigzag inside
  const mounts = [{ x: 640, y: 540 }, { x: 800, y: 660 }, { x: 980, y: 520 }, { x: 1150, y: 650 }, { x: 1320, y: 530 }, { x: 1470, y: 620 }];
  const pathPts = [{ x: 560, y: 600 }, ...mounts];
  const segs = pathPts.length - 1;
  return (
    <g>
      {/* drive laser on the floor */}
      <rect x={-420} y={770} width={640} height={100} rx={10} fill="#3A3E48" />
      <rect x={-420} y={770} width={640} height={8} rx={4} fill="#6A707C" />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-400 + i * 50} y={790} width={20} height={60} rx={4} fill="#2A2E36" />)}
      <path d="M 220 820 L 330 820 L 360 790" fill="none" stroke="#FF3A3A" strokeWidth={5} opacity={0.4 + 0.6 * light} />
      <path d="M 220 820 L 330 820 L 360 790" fill="none" stroke="#FF3A3A" strokeWidth={18} opacity={0.2 * light} style={{ filter: "blur(6px)" }} />
      {/* scaffold frame */}
      {[600, 900, 1200, 1480].map((x) => (
        <g key={x}>
          <rect x={x - 8} y={460} width={16} height={LAB_FLOOR - 460} fill="#9AA0AC" />
          <rect x={x - 4} y={460} width={4} height={LAB_FLOOR - 460} fill="#D8DCE4" opacity={0.6} />
        </g>
      ))}
      <rect x={560} y={460} width={960} height={16} fill="#9AA0AC" />
      <rect x={560} y={700} width={960} height={16} fill="#9AA0AC" />
      <path d="M 600 716 L 900 870 M 900 716 L 600 870 M 1200 716 L 1480 870 M 1480 716 L 1200 870" stroke="#7A808C" strokeWidth={6} />
      {/* open beamline housing: back panel */}
      <rect x={560} y={476} width={960} height={224} fill="#14161E" opacity={0.85} />
      {/* violet light travelling the zigzag */}
      {Array.from({ length: segs }, (_, i) => {
        const k = Math.max(0, Math.min(1, beam * segs - i));
        if (k <= 0) return null;
        const a = pathPts[i], b = pathPts[i + 1];
        const e = { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
        const fade = Math.pow(0.8, i);
        return (
          <g key={i} style={{ mixBlendMode: "screen" }}>
            <line x1={a.x} y1={a.y} x2={e.x} y2={e.y} stroke="#B46BFF" strokeWidth={16} opacity={0.35 * fade * strobe} style={{ filter: "blur(5px)" }} />
            <line x1={a.x} y1={a.y} x2={e.x} y2={e.y} stroke="#F0E2FF" strokeWidth={4} opacity={0.9 * fade} />
          </g>
        );
      })}
      {mounts.map((m, i) => (
        <g key={i}>
          <rect x={m.x - 6} y={i % 2 ? m.y : 476} width={12} height={i % 2 ? 700 - m.y : m.y - 476} fill="#5A606C" />
          <circle cx={m.x} cy={m.y} r={24} fill="#2A2E38" stroke="#C8CCD4" strokeWidth={4} />
          <circle cx={m.x} cy={m.y} r={13} fill="#8A90A4" />
          <circle cx={m.x - 4} cy={m.y - 4} r={4} fill="#FFFFFF" opacity={0.7} />
        </g>
      ))}
      {/* cables + ties + tape across the frame */}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${580 + i * 10} 470 C ${800 + i * 30} ${400 - i * 10}, ${1100 - i * 20} ${420 + i * 8}, ${1500 - i * 10} 470`} fill="none" stroke={["#1A1A1A", "#C83A3A", "#3A6AC8", "#E8B830"][i]} strokeWidth={6} />)}
      {[700, 1000, 1300].map((x) => <rect key={x} x={x} y={428} width={8} height={30} rx={2} fill="#F2F2F2" opacity={0.8} />)}
      <Tape x={760} y={705} r={8} />
      <Tape x={1240} y={470} r={-12} />
      <Tape x={1500} y={700} r={20} />
      {/* the vacuum vessel */}
      <g>
        <rect x={290} y={800} width={20} height={80} fill="#5A606C" />
        <rect x={520} y={800} width={20} height={80} fill="#5A606C" />
        <rect x={250} y={420} width={330} height={400} rx={60} fill="#7A808C" />
        <rect x={250} y={420} width={330} height={400} rx={60} fill="url(#lb-vessel)" />
        <defs>
          <linearGradient id="lb-vessel" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#C8CCD4" stopOpacity={0.6} />
            <stop offset="0.4" stopColor="#8A90A0" stopOpacity={0} />
            <stop offset="1" stopColor="#2A2E38" stopOpacity={0.6} />
          </linearGradient>
        </defs>
        {[470, 760].map((y) => (
          <g key={y}>
            <rect x={238} y={y} width={354} height={22} rx={8} fill="#9AA0AC" />
            {Array.from({ length: 10 }, (_, i) => <circle key={i} cx={256 + i * 35} cy={y + 11} r={5} fill="#3A3E48" />)}
          </g>
        ))}
        {/* hoses */}
        <path d="M 260 520 C 160 520 150 700 210 820" fill="none" stroke="#1A1A22" strokeWidth={14} />
        <path d="M 570 700 C 620 760 620 820 700 870" fill="none" stroke="#1A1A22" strokeWidth={12} />
        {/* porthole */}
        <circle cx={PORT.x} cy={PORT.y} r={PORT.r + 16} fill="#4A4E58" />
        {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={PORT.x + Math.cos((i * Math.PI) / 4) * (PORT.r + 8)} cy={PORT.y + Math.sin((i * Math.PI) / 4) * (PORT.r + 8)} r={4} fill="#22262E" />)}
        <circle cx={PORT.x} cy={PORT.y} r={PORT.r} fill="#120A24" />
        <circle cx={PORT.x} cy={PORT.y} r={PORT.r} fill="#B46BFF" opacity={0.85 * L} />
        <circle cx={PORT.x} cy={PORT.y} r={PORT.r * 0.45} fill="#FFFFFF" opacity={L} />
        <circle cx={PORT.x - 18} cy={PORT.y - 18} r={10} fill="#FFFFFF" opacity={0.25} />
        {/* port to the beamline */}
        <rect x={576} y={570} width={40} height={60} rx={8} fill="#8A90A0" />
      </g>
      {/* the wafer stage + empty chip tray */}
      <g>
        <rect x={1530} y={680} width={210} height={200} rx={10} fill="#3A3C44" />
        <rect x={1530} y={680} width={210} height={10} rx={5} fill="#6A6C78" />
        <ellipse cx={STAGE.x} cy={STAGE.y + 34} rx={90} ry={22} fill="#2A2C34" />
        <ellipse cx={STAGE.x} cy={STAGE.y + 26} rx={82} ry={18} fill="#C8CCD8" />
        <ellipse cx={STAGE.x - 20} cy={STAGE.y + 20} rx={40} ry={6} fill="#FFFFFF" opacity={0.4} />
        <rect x={1508} y={STAGE.y + 40} width={12} height={40} fill="#5A606C" />
      </g>
      {/* laptop cart */}
      <g transform="translate(1830 640)">
        <rect x={0} y={60} width={220} height={14} fill="#5A606C" />
        <rect x={10} y={74} width={10} height={166} fill="#5A606C" />
        <rect x={200} y={74} width={10} height={166} fill="#5A606C" />
        <path d="M 30 60 L 40 -60 L 190 -60 L 180 60 Z" fill="#20242E" />
        <rect x={50} y={-48} width={128} height={92} fill="#0E1A2A" />
        <path d={`M 56 30 ${Array.from({ length: 12 }, (_, i) => `L ${60 + i * 10} ${20 - Math.abs(Math.sin(t * 0.08 + i)) * 40}`).join(" ")}`} fill="none" stroke="#5BE0FF" strokeWidth={2.5} />
      </g>
    </g>
  );
};

/** the empty chip tray: dashed slots that pulse when `hi` > 0 */
export const ChipTray: React.FC<{ hi: number; t: number }> = ({ hi, t }) => {
  const W = TRAY.cols * TRAY.cw + 24, H = TRAY.rows * TRAY.ch + 22;
  return (
    <g transform={`translate(${TRAY.x} ${TRAY.y})`}>
      <rect x={-W / 2 + 6} y={-H / 2 + 8} width={W} height={H} rx={8} fill="#000" opacity={0.35} />
      <rect x={-W / 2} y={-H / 2} width={W} height={H} rx={8} fill="#1E3A5A" />
      {Array.from({ length: TRAY.cols * TRAY.rows }, (_, i) => {
        const c = i % TRAY.cols, r = Math.floor(i / TRAY.cols);
        const x = -W / 2 + 12 + c * TRAY.cw, y = -H / 2 + 11 + r * TRAY.ch;
        return <rect key={i} x={x + 4} y={y + 4} width={TRAY.cw - 8} height={TRAY.ch - 8} rx={4} fill="#0E1E30" stroke={hi > 0 ? "#FF8A8A" : "#5A7AA0"} strokeWidth={2.5} strokeDasharray="6 5" opacity={0.6 + 0.4 * hi * (0.5 + 0.5 * Math.sin(t * 0.3 + i))} />;
      })}
    </g>
  );
};

/** split-flap schedule board. `rows` = cells per row (each a char + its flip phase 0..1, 1 = settled). */
export type FlapRow = { label: string; value: string; flipV: number; status: string; flipS: number; statusColor: string; blink?: number };
export const FlapBoard: React.FC<{ rows: FlapRow[]; hi: number }> = ({ rows, hi }) => {
  const B = BOARD;
  const cell = (ch: string, x: number, y: number, flip: number, color: string, key: string) => {
    const half = flip < 1 ? Math.abs(Math.cos(flip * Math.PI)) : 1;
    return (
      <g key={key} transform={`translate(${x} ${y})`}>
        <rect x={0} y={0} width={34} height={50} rx={4} fill="#1A1A1E" />
        <text x={17} y={38} textAnchor="middle" fontFamily={MONO} fontWeight={900} fontSize={38} fill={color}>{ch}</text>
        {flip < 1 ? <rect x={0} y={0} width={34} height={25 * (1 - half)} fill="#26262C" /> : null}
        <rect x={0} y={24} width={34} height={2} fill="#000" />
      </g>
    );
  };
  return (
    <g>
      <rect x={B.x - 14} y={B.y - 14} width={B.w + 28} height={B.h + 28} rx={14} fill="#08080A" />
      <rect x={B.x - 14} y={B.y - 14} width={B.w + 28} height={B.h + 28} rx={14} fill="none" stroke="#FFC24A" strokeWidth={3} opacity={0.4 * hi} />
      <text x={B.x + 10} y={B.y + 26} fontFamily={FONT} fontWeight={900} fontSize={22} letterSpacing={4} fill="#8A8A9A">SCHEDULE</text>
      {rows.map((r, i) => {
        const y = B.y + 48 + i * 74;
        return (
          <g key={i}>
            {r.label.split("").map((ch, k) => cell(ch, B.x + 10 + k * 36, y, 1, "#E8E8F0", `l${i}${k}`))}
            {r.value.split("").map((ch, k) => cell(ch, B.x + 430 + k * 36, y, r.flipV, "#FFFFFF", `v${i}${k}`))}
            {r.status ? (
              <g opacity={r.blink !== undefined ? 0.45 + 0.55 * r.blink : 1}>
                <rect x={B.x + 590} y={y} width={100} height={50} rx={6} fill="#1A1A1E" />
                <text x={B.x + 640} y={y + 36} textAnchor="middle" fontFamily={MONO} fontWeight={900} fontSize={26} fill={r.statusColor}>{r.status}</text>
                {r.flipS < 1 ? <rect x={B.x + 590} y={y} width={100} height={25 * (1 - Math.abs(Math.cos(r.flipS * Math.PI)))} fill="#26262C" /> : null}
              </g>
            ) : null}
          </g>
        );
      })}
    </g>
  );
};

export { rgba };
