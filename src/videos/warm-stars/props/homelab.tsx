/**
 * The lead's HOME LAB — her persistent set for every scene she appears in (user rule).
 * Front view (we face her across her desk): back wall with a whiteboard of the seven circled stars,
 * a night window onto the city, shelves, string lights; desk with her radio receiver (dark SIGNAL
 * light), a handheld thermal camera, laptop (lid back to us), mug, phone, desk lamp; her chair.
 * Also: helpers that place props on the lead's rig (head, hands), headphones, the thermal camera.
 */
import React from "react";
import { BODY, FIGURE_HEIGHT, skeleton, rand, rgba, type PoseParams, type Pt } from "../../../components/hybrid-kit";
import { FONT } from "./space";

// ─── layout ───────────────────────────────────────────────────────────────────
export const DESK_Y = 830; // desk top line
export const LEAD_AT = { x: 900, y: 1190, h: 700 }; // feet hidden behind the desk
export const SIGNAL = { x: 480, y: 702, w: 150, h: 52 }; // the dark SIGNAL pill on the radio (morph target)
export const CAM_REST = { x: 742, y: 806 }; // thermal camera lying on the desk

// ─── rig helpers: where the lead's head / hands are on screen ─────────────────
const rot = (p: Pt, c: Pt, deg: number): Pt => {
  const a = (deg * Math.PI) / 180;
  const dx = p.x - c.x;
  const dy = p.y - c.y;
  return { x: c.x + dx * Math.cos(a) - dy * Math.sin(a), y: c.y + dx * Math.sin(a) + dy * Math.cos(a) };
};
export function leadPoints(pose: PoseParams, x: number, y: number, height: number) {
  const d = BODY.female;
  const sk = skeleton(pose, d);
  const s = height / FIGURE_HEIGHT;
  const up = (p: Pt) => rot(p, sk.hip, sk.lean);
  const toS = (p: Pt): Pt => ({ x: x + p.x * s, y: y + p.y * s });
  const head = toS(up(rot(sk.head, sk.neckTop, pose.headTilt)));
  return {
    head,
    headR: d.headR * s,
    neck: toS(up(sk.neckBase)),
    tilt: sk.lean + pose.headTilt,
    handL: toS(up(sk.handL)),
    handR: toS(up(sk.handR)),
    shoulderL: toS(up(sk.shoulderL)),
    scale: s,
  };
}

// ─── back wall ────────────────────────────────────────────────────────────────
export const STARS = Array.from({ length: 46 }, (_, i) => ({ x: rand(`wb-x${i}`, 0.05, 0.95), y: rand(`wb-y${i}`, 0.1, 0.9), r: rand(`wb-r${i}`, 1.5, 3.6) }));
export const CIRCLED = [3, 9, 14, 21, 27, 33, 40];
/** whiteboard rect (background-layer coords) */
export const WB = { x: 150, y: 170, w: 500, h: 330 };
const BLDG = Array.from({ length: 14 }, (_, i) => ({ w: rand(`bw${i}`, 34, 70), h: rand(`bh${i}`, 60, 230) }));

export const LabWall: React.FC<{ frame: number }> = ({ frame }) => {
  const wb = { x: 150, y: 170, w: 500, h: 330 };
  const win = { x: 1150, y: 150, w: 400, h: 420 };
  return (
    <svg width={2400} height={1300} style={{ position: "absolute", left: -240, top: -110, overflow: "visible" }}>
      <defs>
        <linearGradient id="hl-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1E1650" />
          <stop offset="0.55" stopColor="#2C2170" />
          <stop offset="1" stopColor="#3A2B84" />
        </linearGradient>
        <radialGradient id="hl-lampwash" cx="0.62" cy="0.62" r="0.5">
          <stop offset="0" stopColor="#FFB45A" stopOpacity="0.22" />
          <stop offset="1" stopColor="#FFB45A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hl-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#090730" />
          <stop offset="1" stopColor="#2A1E7A" />
        </linearGradient>
        <clipPath id="hl-winclip">
          <rect x={win.x + 240} y={win.y + 110} width={win.w} height={win.h} rx={28} />
        </clipPath>
      </defs>
      <g transform="translate(240 110)">
        <rect x={-240} y={-110} width={2400} height={1300} fill="url(#hl-wall)" />
        <rect x={-240} y={-110} width={2400} height={1300} fill="url(#hl-lampwash)" />
        {/* wainscot panel line + baseboard glimpses */}
        <rect x={-240} y={640} width={2400} height={10} rx={5} fill="#4A3A9A" opacity={0.6} />
        {/* window onto the night city */}
        <rect x={win.x - 18} y={win.y - 18} width={win.w + 36} height={win.h + 36} rx={40} fill="#5A4BB0" />
        <rect x={win.x - 18} y={win.y - 18} width={win.w + 36} height={10} rx={5} fill="#8A7BE0" opacity={0.7} />
      </g>
      <g clipPath="url(#hl-winclip)">
        <g transform="translate(240 110)">
          <rect x={win.x} y={win.y} width={win.w} height={win.h} fill="url(#hl-sky)" />
          {Array.from({ length: 22 }, (_, i) => (
            <circle key={i} cx={win.x + rand(`ws-x${i}`, 10, win.w - 10)} cy={win.y + rand(`ws-y${i}`, 10, win.h * 0.55)} r={rand(`ws-r${i}`, 1, 2.6)} fill="#FFFDF6" opacity={0.35 + 0.45 * Math.abs(Math.sin(frame / 40 + i))} />
          ))}
          <circle cx={win.x + 300} cy={win.y + 90} r={34} fill="#F2EEFF" opacity={0.9} />
          <circle cx={win.x + 314} cy={win.y + 80} r={30} fill="#1A1460" opacity={0.9} />
          {(() => {
            let bx = win.x - 10;
            return BLDG.map((b, i) => {
              const x0 = bx;
              bx += b.w + 4;
              const top = win.y + win.h - b.h;
              return (
                <g key={i}>
                  <rect x={x0} y={top} width={b.w} height={b.h + 20} rx={6} fill={i % 2 ? "#18124A" : "#211862"} />
                  {Array.from({ length: Math.floor(b.h / 26) }, (_, r) =>
                    [0, 1].map((c) => (rand(`lw${i}-${r}-${c}`) > 0.45 ? <rect key={`${r}-${c}`} x={x0 + 8 + c * (b.w / 2 - 4)} y={top + 12 + r * 26} width={8} height={10} rx={2} fill="#FFD66A" opacity={0.75} /> : null)),
                  )}
                </g>
              );
            });
          })()}
          <circle cx={win.x + 210} cy={win.y + win.h - 236} r={5} fill="#FF3D6A" opacity={Math.sin(frame / 18) > 0 ? 0.95 : 0.25} />
        </g>
      </g>
      <g transform="translate(240 110)">
        {/* mullions */}
        <rect x={win.x + win.w / 2 - 7} y={win.y} width={14} height={win.h} rx={7} fill="#5A4BB0" />
        <rect x={win.x} y={win.y + win.h * 0.46} width={win.w} height={14} rx={7} fill="#5A4BB0" />
        <rect x={win.x - 30} y={win.y + win.h + 12} width={win.w + 60} height={22} rx={11} fill="#6A5AC8" />
        {/* whiteboard with the seven circled stars */}
        <rect x={wb.x - 14} y={wb.y - 14} width={wb.w + 28} height={wb.h + 28} rx={22} fill="#7D6FD6" />
        <rect x={wb.x} y={wb.y} width={wb.w} height={wb.h} rx={12} fill="#F2EEFF" />
        <rect x={wb.x} y={wb.y} width={wb.w} height={wb.h * 0.18} rx={12} fill="#FFFFFF" opacity={0.5} />
        {STARS.map((s, i) => (
          <circle key={i} cx={wb.x + s.x * wb.w} cy={wb.y + s.y * wb.h} r={s.r} fill="#3A2B84" opacity={0.75} />
        ))}
        {CIRCLED.map((k, i) => (
          <circle key={`c${k}`} cx={wb.x + STARS[k].x * wb.w} cy={wb.y + STARS[k].y * wb.h} r={15} fill="none" stroke="#E2368F" strokeWidth={4} strokeLinecap="round" strokeDasharray={`${70 + i * 3} 200`} transform={`rotate(${i * 50} ${wb.x + STARS[k].x * wb.w} ${wb.y + STARS[k].y * wb.h})`} />
        ))}
        <rect x={wb.x + 14} y={wb.y + wb.h - 66} width={250} height={52} rx={10} fill="#F2EEFF" />
        <text x={wb.x + 26} y={wb.y + wb.h - 26} fontFamily={FONT} fontWeight={900} fontSize={34} fill="#E2368F">7 / 5,000,000</text>
        <path d={`M ${wb.x + 330} ${wb.y + wb.h - 40} q 40 -30 80 0 t 70 -10`} stroke="#3A2B84" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} />
        <rect x={wb.x + wb.w - 110} y={wb.y + 24} width={80} height={74} rx={6} fill="#FFE36A" transform={`rotate(4 ${wb.x + wb.w - 70} ${wb.y + 60})`} />
        <rect x={wb.x + 40} y={wb.y + wb.h + 14} width={wb.w - 80} height={14} rx={7} fill="#5A4BB0" />
        {/* shelf right: plant, books, a little model dish */}
        <rect x={1640} y={360} width={360} height={18} rx={9} fill="#6A5AC8" />
        {[0, 1, 2, 3].map((k) => (
          <rect key={k} x={1660 + k * 34} y={250 + (k % 2) * 14} width={28} height={110 - (k % 2) * 14} rx={6} fill={["#2FD5C8", "#FFC72C", "#E2368F", "#8A7BE0"][k]} />
        ))}
        <g transform="translate(1850 360)">
          <rect x={-34} y={-60} width={68} height={60} rx={14} fill="#C9603A" />
          {[-1, 0, 1].map((k) => (
            <ellipse key={k} cx={k * 26} cy={-90 - (k === 0 ? 22 : 0)} rx={20} ry={46} fill={k === 0 ? "#3FBF6A" : "#2F9E50"} transform={`rotate(${k * 28 + Math.sin(frame / 60 + k) * 2} ${k * 10} -60)`} />
          ))}
        </g>
        <g transform="translate(1785 352)">
          <path d="M -36 -64 A 40 40 0 0 0 36 -64 Z" fill="#E9E4FF" transform="rotate(-20)" />
          <rect x={-4} y={-50} width={8} height={50} rx={4} fill="#B3A4F5" />
          <rect x={-22} y={-8} width={44} height={10} rx={5} fill="#B3A4F5" />
        </g>
        {/* string lights */}
        <path d="M -200 40 Q 420 120 960 60 T 2120 70" stroke="#14103A" strokeWidth={3} fill="none" />
        {Array.from({ length: 22 }, (_, i) => {
          const t = i / 21;
          const x = -200 + t * 2320;
          const y = 40 + Math.sin(t * Math.PI * 2.1) * 34 + 30;
          const on = 0.6 + 0.4 * Math.sin(frame / 25 + i * 1.7);
          return (
            <g key={i}>
              <circle cx={x} cy={y + 12} r={18} fill="#FFC75A" opacity={0.12 * on} />
              <ellipse cx={x} cy={y + 12} rx={6} ry={8} fill={i % 3 === 0 ? "#FF9A6A" : "#FFD98A"} opacity={0.55 + 0.45 * on} />
            </g>
          );
        })}
      </g>
    </svg>
  );
};

// ─── her chair (behind her) ──────────────────────────────────────────────────
export const Chair: React.FC<{ x: number }> = ({ x }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <rect x={x - 170} y={560} width={340} height={330} rx={70} fill="#241A5A" />
    <rect x={x - 150} y={578} width={300} height={22} rx={11} fill="#3A2E80" opacity={0.8} />
    <rect x={x - 170} y={560} width={24} height={330} rx={12} fill="#3A2E80" opacity={0.5} />
  </svg>
);

// ─── radio receiver with the dark SIGNAL light ───────────────────────────────
export const Radio: React.FC<{ frame: number; staticAmp: number; signal?: number; antennaTilt?: number }> = ({ frame, staticAmp, signal = 0, antennaTilt }) => {
  const ant = antennaTilt === undefined ? { x: -30, y: -196 } : { x: -198 * Math.sin((antennaTilt * Math.PI) / 180), y: -198 * Math.cos((antennaTilt * Math.PI) / 180) };
  const x0 = 360;
  const y0 = 630;
  const w = 330;
  const h = DESK_Y - y0;
  const pts = Array.from({ length: 34 }, (_, i) => {
    const n = rand(`st-${Math.floor(frame / 2)}-${i}`, -1, 1);
    return `${560 + i * 3.4},${760 + n * 16 * staticAmp}`;
  }).join(" ");
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {/* antenna */}
      <path d={`M ${x0 + 40} ${y0 + 6} L ${x0 + 40 + ant.x} ${y0 + 6 + ant.y}`} stroke="#B9B2E6" strokeWidth={6} strokeLinecap="round" />
      <circle cx={x0 + 40 + ant.x} cy={y0 + 4 + ant.y} r={8} fill="#E9E4FF" />
      <rect x={x0} y={y0} width={w} height={h} rx={26} fill="#E9E4FF" />
      <rect x={x0} y={y0} width={w} height={16} rx={8} fill="#FFFFFF" opacity={0.6} />
      <rect x={x0 + w - 18} y={y0 + 10} width={14} height={h - 20} rx={7} fill="#C2B8F0" />
      <rect x={x0 + 18} y={y0 + 22} width={w - 36} height={h - 44} rx={18} fill="#2A2160" />
      {/* SIGNAL pill: dark */}
      <rect x={SIGNAL.x - SIGNAL.w / 2} y={SIGNAL.y - SIGNAL.h / 2} width={SIGNAL.w} height={SIGNAL.h} rx={SIGNAL.h / 2} fill="#1A0E2E" />
      <rect x={SIGNAL.x - SIGNAL.w / 2 + 6} y={SIGNAL.y - SIGNAL.h / 2 + 6} width={SIGNAL.w - 12} height={SIGNAL.h - 12} rx={(SIGNAL.h - 12) / 2} fill={signal > 0 ? "#5A2A3A" : "#4A2238"} />
      <text x={SIGNAL.x} y={SIGNAL.y + 8} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={19} letterSpacing="0.08em" fill="#7A4A66">
        SIGNAL
      </text>
      <rect x={SIGNAL.x - SIGNAL.w / 2 + 12} y={SIGNAL.y - SIGNAL.h / 2 + 8} width={46} height={6} rx={3} fill="#FFFFFF" opacity={0.08} />
      {/* scope window with static */}
      <rect x={548} y={732} width={124} height={58} rx={12} fill="#0E3A44" />
      <polyline points={pts} fill="none" stroke="#2EEBE6" strokeWidth={3} strokeLinejoin="round" opacity={0.85} />
      {/* tuning dial */}
      <circle cx={610} cy={688} r={34} fill="#B3A4F5" />
      <circle cx={610} cy={688} r={24} fill="#8A7BE0" />
      <rect x={607} y={658} width={6} height={22} rx={3} fill="#FFFDF6" transform={`rotate(${-20 + 6 * Math.sin(frame / 50)} 610 688)`} />
      {/* speaker grille */}
      {[0, 1, 2].map((k) => (
        <rect key={k} x={402} y={748 + k * 14} width={120} height={7} rx={3.5} fill="#4A3C96" />
      ))}
    </svg>
  );
};

// ─── laptop (lid back to us), mug, phone, lamp ────────────────────────────────
export const DeskStuff: React.FC<{ frame: number; noMug?: boolean; noLaptop?: boolean }> = ({ frame, noMug = false, noLaptop = false }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    {/* laptop lid back */}
    {noLaptop ? null : (<>
    <path d={`M 1070 ${DESK_Y} L 1090 640 Q 1092 626 1106 626 L 1324 626 Q 1338 626 1340 640 L 1360 ${DESK_Y} Z`} fill="#C9BFF5" />
    <path d={`M 1090 640 Q 1092 626 1106 626 L 1324 626 Q 1338 626 1340 640 L 1342 652 L 1088 652 Z`} fill="#E9E4FF" opacity={0.8} />
    <circle cx={1215} cy={724} r={22} fill="#B3A4F5" />
    <rect x={1160} y={770} width={50} height={26} rx={8} fill="#FFC72C" transform="rotate(-8 1185 783)" />
    </>)}
    {/* mug + steam */}
    {noMug ? null : (<>
    <rect x={1400} y={760} width={66} height={72} rx={14} fill="#2FD5C8" />
    <rect x={1400} y={760} width={66} height={12} rx={6} fill="#7FF0E2" />
    <path d="M 1466 778 q 26 4 22 26 q -4 16 -22 14" stroke="#2FD5C8" strokeWidth={10} fill="none" strokeLinecap="round" />
    {[0, 1].map((k) => {
      const t = ((frame / 90 + k * 0.5) % 1);
      return <path key={k} d={`M ${1420 + k * 24} ${752 - t * 60} q 10 -14 0 -28 q -10 -14 0 -28`} stroke="#FFFDF6" strokeWidth={5} fill="none" strokeLinecap="round" opacity={Math.sin(t * Math.PI) * 0.4} />;
    })}
    </>)}
    {/* phone lying flat */}
    <path d={`M 1505 ${DESK_Y + 2} L 1515 ${DESK_Y - 12} L 1612 ${DESK_Y - 12} L 1622 ${DESK_Y + 2} Z`} fill="#14103A" />
    <path d={`M 1520 ${DESK_Y - 4} L 1526 ${DESK_Y - 10} L 1600 ${DESK_Y - 10} L 1606 ${DESK_Y - 4} Z`} fill="#3A2E80" />
    {/* desk lamp */}
    <ellipse cx={1720} cy={DESK_Y - 4} rx={60} ry={14} fill="#3A2E80" />
    <path d={`M 1720 ${DESK_Y - 10} L 1690 600 L 1590 560`} stroke="#5A4BB0" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx={1690} cy={600} r={12} fill="#8A7BE0" />
    <path d="M 1540 528 L 1640 548 L 1610 612 Z" fill="#FFC72C" />
    <path d="M 1540 528 L 1640 548 L 1636 556 L 1546 536 Z" fill="#FFE9A6" />
  </svg>
);

/** Desk body (in front of her). */
export const Desk: React.FC = () => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <rect x={250} y={DESK_Y} width={1640} height={40} rx={12} fill="#7A62D0" />
    <rect x={250} y={DESK_Y} width={1640} height={8} rx={4} fill="#A896F0" />
    <rect x={270} y={DESK_Y + 36} width={1600} height={300} rx={18} fill="#4B3890" />
    <rect x={270} y={DESK_Y + 36} width={1600} height={20} fill="#2E2266" opacity={0.6} />
    {[0, 1].map((k) => (
      <g key={k}>
        <rect x={360 + k * 1040} y={DESK_Y + 90} width={380} height={120} rx={18} fill="#5A45A8" />
        <rect x={500 + k * 1040} y={DESK_Y + 140} width={100} height={14} rx={7} fill="#8A7BE0" />
      </g>
    ))}
  </svg>
);

// ─── headphones on the lead ───────────────────────────────────────────────────
export const Headphones: React.FC<{ head: Pt; headR: number; tilt: number; down: number; neck: Pt }> = ({ head, headR, tilt, down, neck }) => {
  // down 0 = on the head, 1 = resting around the neck
  const r = headR;
  const cx = head.x + (neck.x - head.x) * down;
  const cy = head.y + (neck.y - r * 0.05 - head.y) * down;
  const band = 1 - down;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <g transform={`rotate(${tilt * (1 - down)} ${cx} ${cy})`}>
        {band > 0.02 ? (
          <path d={`M ${cx - r * 1.08} ${cy} A ${r * 1.12} ${r * 1.22} 0 0 1 ${cx + r * 1.08} ${cy}`} stroke="#2A1F66" strokeWidth={r * 0.2} fill="none" strokeLinecap="round" opacity={band} />
        ) : null}
        {down > 0.02 ? (
          <path d={`M ${cx - r * 0.76} ${cy} Q ${cx} ${cy + r * 0.75} ${cx + r * 0.76} ${cy}`} stroke="#2A1F66" strokeWidth={r * 0.18} fill="none" strokeLinecap="round" opacity={down} />
        ) : null}
        {[-1, 1].map((s) => (
          <g key={s} transform={`rotate(${s * -18 * down} ${cx + s * r * (1.08 - 0.32 * down)} ${cy})`}>
            <rect x={cx + s * r * (1.08 - 0.32 * down) - r * 0.24} y={cy - r * 0.36} width={r * 0.48} height={r * 0.72} rx={r * 0.22} fill="#2FD5C8" />
            <rect x={cx + s * r * (1.08 - 0.32 * down) - r * 0.24} y={cy - r * 0.36} width={r * 0.48} height={r * 0.16} rx={r * 0.08} fill="#7FF0E2" />
          </g>
        ))}
      </g>
    </svg>
  );
};

// ─── the handheld thermal camera ──────────────────────────────────────────────
/** Front view, lens toward us. `flash` 0..1 = shutter flash on the lens. */
export const ThermalCam: React.FC<{ x: number; y: number; s?: number; rot?: number; flash?: number; live?: number }> = ({ x, y, s = 1, rot: r = 0, flash = 0, live = 0 }) => (
  <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <rect x={-86} y={-60} width={172} height={120} rx={34} fill="#FFB21E" />
      <rect x={-86} y={-60} width={172} height={22} rx={11} fill="#FFD98A" opacity={0.8} />
      <rect x={-86} y={20} width={172} height={40} rx={20} fill="#E08A10" opacity={0.6} />
      <rect x={-40} y={52} width={80} height={56} rx={20} fill="#2A1238" />
      <circle cx={0} cy={0} r={50} fill="#2A1238" />
      <circle cx={0} cy={0} r={40} fill="#4A1E6A" />
      <circle cx={0} cy={0} r={28} fill={live > 0 ? `rgba(226,54,143,${0.35 + 0.4 * live})` : "#2A0E4A"} />
      <path d="M -24 -14 A 28 28 0 0 1 -6 -27" stroke="#E4D6FF" strokeWidth={6} strokeLinecap="round" fill="none" opacity={0.7} />
      <circle cx={62} cy={-36} r={7} fill={live > 0 ? "#FF3D6A" : "#7A3A4A"} />
      {flash > 0 ? <circle cx={0} cy={0} r={40 + 70 * flash} fill="none" stroke="#FFF3B0" strokeWidth={10 * (1 - flash)} opacity={1 - flash} /> : null}
      {flash > 0 ? <circle cx={0} cy={0} r={30} fill="#FFF3B0" opacity={(1 - flash) * 0.9} /> : null}
    </g>
  </svg>
);

export { rgba };
