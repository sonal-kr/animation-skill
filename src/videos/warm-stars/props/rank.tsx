/**
 * Part 5 · S13 — a 1964 radio observatory on a snowy night, and inside it a mechanical split-flap
 * "rank board" (RANK CIVILIZATIONS BY: ART / KINDNESS / FOLLOWERS / ENERGY). The astronomer is a real
 * person, so he is never given a face: only a wool sleeve and a hand on the board's lever.
 * Exterior world = 1920×1080 subject plane; the lit window shows the interior (rendered to scale).
 */
import React from "react";
import { rand, rgba } from "../../../components/hybrid-kit";
import { FONT } from "./space";

const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

// ─── exterior ────────────────────────────────────────────────────────────────
/** the observatory's lit window (16:9, so the interior frame maps onto it exactly) */
export const OBS_WIN = { x: 640, y: 560, w: 256, h: 144 };
const BLD = { x: 560, y: 470, w: 640, h: 370 };
const GROUND_Y = 840;

export const NightSky: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width={3200} height={2000} style={{ ...SVG, left: -640, top: -500 }}>
    <defs>
      <linearGradient id="ob-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#050A22" />
        <stop offset="0.6" stopColor="#13234E" />
        <stop offset="1" stopColor="#2A4072" />
      </linearGradient>
    </defs>
    <rect width={3200} height={2000} fill="url(#ob-sky)" />
    {Array.from({ length: 120 }, (_, i) => (
      <circle key={i} cx={rand(`obs-x${i}`, 0, 3200)} cy={rand(`obs-y${i}`, 0, 1150)} r={rand(`obs-r${i}`, 0.9, 2.4)} fill={i % 4 ? "#EAF2FF" : "#BFD8FF"} opacity={0.35 + 0.45 * Math.abs(Math.sin(frame / 37 + i * 1.3))} />
    ))}
  </svg>
);

/** distant snowy hills + a row of pines (background plane) */
export const SnowHills: React.FC = () => (
  <svg width={3200} height={1400} style={{ ...SVG, left: -640, top: -160 }}>
    <g transform="translate(640 160)">
      <path d="M -640 760 Q -200 640 300 720 T 1300 700 T 2560 690 L 2560 1240 L -640 1240 Z" fill="#9FB4DA" />
      <path d="M -640 760 Q -200 640 300 720 T 1300 700 T 2560 690" stroke="#D8E4F7" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
      {Array.from({ length: 34 }, (_, i) => {
        const x = -600 + i * 98 + rand(`hp-${i}`, -20, 20);
        const h = rand(`hph-${i}`, 70, 140);
        const y = 735 + rand(`hpy-${i}`, -12, 12);
        return (
          <g key={i}>
            <path d={`M ${x} ${y - h} L ${x + h * 0.32} ${y} L ${x - h * 0.32} ${y} Z`} fill={i % 2 ? "#2A3D6A" : "#324876"} />
            <path d={`M ${x} ${y - h} L ${x + h * 0.12} ${y - h * 0.62} L ${x - h * 0.12} ${y - h * 0.62} Z`} fill="#E6EEFB" opacity={0.85} />
          </g>
        );
      })}
    </g>
  </svg>
);

/** The observatory building, dome and the big radio dish, on snow. `children` = the interior seen in the window. */
export const Observatory: React.FC<{ frame: number; children?: React.ReactNode; winGlow: number }> = ({ frame, children, winGlow }) => {
  const w = OBS_WIN;
  return (
    <>
      <svg width={3200} height={1600} style={{ ...SVG, left: -640, top: -300 }}>
        <defs>
          <linearGradient id="ob-snow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#E9F0FC" />
            <stop offset="1" stopColor="#A9BCE0" />
          </linearGradient>
          <linearGradient id="ob-dish" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#E4ECF8" />
            <stop offset="1" stopColor="#8FA3CC" />
          </linearGradient>
          <radialGradient id="ob-spill" cx="0.5" cy="0" r="0.8">
            <stop offset="0" stopColor="#FFD58A" stopOpacity={0.55} />
            <stop offset="1" stopColor="#FFD58A" stopOpacity={0} />
          </radialGradient>
        </defs>
        <g transform="translate(640 300)">
          {/* radio dish: lattice mount + tilted bowl */}
          <g>
            <path d="M 1380 845 L 1500 560 L 1640 845" stroke="#556A98" strokeWidth={18} fill="none" strokeLinejoin="round" strokeLinecap="round" />
            {[0, 1, 2, 3].map((k) => (
              <path key={k} d={`M ${1395 + k * 28} ${810 - k * 66} L ${1625 - k * 30} ${810 - k * 66}`} stroke="#4A5E8C" strokeWidth={8} strokeLinecap="round" />
            ))}
            <path d="M 1408 790 L 1600 610 M 1595 790 L 1420 640" stroke="#4A5E8C" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
            <g transform="rotate(-28 1500 470)">
              <ellipse cx={1500} cy={470} rx={290} ry={104} fill="#3E5284" />
              <ellipse cx={1500} cy={458} rx={276} ry={92} fill="url(#ob-dish)" />
              <ellipse cx={1500} cy={470} rx={210} ry={62} fill="#C3D1EC" opacity={0.6} />
              {[-2, -1, 0, 1, 2].map((k) => (
                <path key={k} d={`M ${1500 + k * 110} ${462 - (k === 0 ? 0 : 0)} Q ${1500 + k * 60} ${470} ${1500} ${470}`} stroke="#9AAED6" strokeWidth={4} fill="none" opacity={0.7} />
              ))}
              <path d="M 1230 440 Q 1500 360 1770 440" stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.9} />
              {/* feed legs + horn */}
              <path d="M 1300 470 L 1500 300 L 1700 470" stroke="#6A7EAA" strokeWidth={7} fill="none" strokeLinecap="round" />
              <rect x={1486} y={282} width={28} height={36} rx={9} fill="#2E3E6A" />
            </g>
          </g>
          {/* building */}
          <rect x={BLD.x} y={BLD.y} width={BLD.w} height={BLD.h} rx={26} fill="#5D6E96" />
          <rect x={BLD.x + BLD.w - 120} y={BLD.y} width={120} height={BLD.h} rx={26} fill="#4A5A84" />
          <rect x={BLD.x} y={BLD.y} width={BLD.w} height={22} rx={11} fill="#8496C0" />
          <path d={`M ${BLD.x - 14} ${BLD.y + 4} Q ${BLD.x + BLD.w / 2} ${BLD.y - 34} ${BLD.x + BLD.w + 14} ${BLD.y + 4} Q ${BLD.x + BLD.w / 2} ${BLD.y + 16} ${BLD.x - 14} ${BLD.y + 4} Z`} fill="#F1F6FF" />
          {/* dome */}
          <path d={`M 910 ${BLD.y + 2} A 130 130 0 0 1 1170 ${BLD.y + 2} Z`} fill="#9DB0D8" />
          <path d={`M 1010 ${BLD.y + 2} A 130 130 0 0 1 1170 ${BLD.y + 2} Z`} fill="#7E92BF" opacity={0.8} />
          <path d={`M 925 ${BLD.y - 30} A 118 118 0 0 1 1100 ${BLD.y - 116}`} stroke="#F1F6FF" strokeWidth={16} fill="none" strokeLinecap="round" />
          <rect x={1022} y={BLD.y - 124} width={30} height={124} rx={12} fill="#2E3E6A" transform={`rotate(-14 1037 ${BLD.y})`} />
          {/* door + small lamp */}
          <rect x={1060} y={700} width={70} height={140} rx={14} fill="#3A4A76" />
          <circle cx={1095} cy={682} r={9} fill="#FFD58A" />
          {/* window: frame + glow spill on the snow */}
          <rect x={w.x - 16} y={w.y - 16} width={w.w + 32} height={w.h + 32} rx={18} fill="#3A4A76" />
          <rect x={w.x - 30} y={w.y + w.h + 12} width={w.w + 60} height={16} rx={8} fill="#F1F6FF" />
          {/* snow ground */}
          <path d={`M -640 ${GROUND_Y + 10} Q 300 ${GROUND_Y - 24} 1000 ${GROUND_Y} T 2560 ${GROUND_Y - 6} L 2560 1300 L -640 1300 Z`} fill="url(#ob-snow)" />
          <ellipse cx={w.x + w.w / 2} cy={GROUND_Y + 40} rx={260} ry={60} fill="url(#ob-spill)" opacity={winGlow} />
          {/* footprints to the door */}
          {Array.from({ length: 9 }, (_, i) => (
            <ellipse key={i} cx={1300 - i * 26 + (i % 2) * 8} cy={GROUND_Y + 160 - i * 13} rx={9} ry={5} fill="#8FA3CC" opacity={0.6} />
          ))}
        </g>
      </svg>
      {/* the interior, seen through the window (exactly the interior frame, scaled) */}
      <div style={{ position: "absolute", left: w.x, top: w.y, width: w.w, height: w.h, overflow: "hidden", borderRadius: 6 * winGlow }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: "0 0", transform: `scale(${w.w / 1920})` }}>{children}</div>
        <div style={{ position: "absolute", inset: 0, background: "#FFD58A", opacity: 0.18 * winGlow * (0.9 + 0.1 * Math.sin(frame / 9)) }} />
      </div>
    </>
  );
};

/** two big pines framing the shot (foreground plane) */
export const ForePines: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width={1920} height={1080} style={SVG}>
    {[
      { x: 40, h: 760, s: 1 },
      { x: 1880, h: 680, s: -1 },
    ].map((p, k) => {
      const sway = 1.2 * Math.sin(frame / 55 + k);
      return (
        <g key={k} transform={`rotate(${sway} ${p.x} 1100)`}>
          {[0, 1, 2, 3].map((t) => {
            const top = 1100 - p.h + t * p.h * 0.2;
            const wdt = 120 + t * 70;
            return (
              <g key={t}>
                <path d={`M ${p.x} ${top} L ${p.x + wdt} ${top + p.h * 0.34} L ${p.x - wdt} ${top + p.h * 0.34} Z`} fill={t % 2 ? "#14213F" : "#1A2A4E"} />
                <path d={`M ${p.x - wdt * 0.8} ${top + p.h * 0.3} Q ${p.x} ${top + p.h * 0.22} ${p.x + wdt * 0.8} ${top + p.h * 0.3}`} stroke="#DCE7F8" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.75} />
              </g>
            );
          })}
        </g>
      );
    })}
  </svg>
);

/** falling snow (overlay plane), deterministic */
export const Snowfall: React.FC<{ frame: number; opacity?: number; count?: number }> = ({ frame, opacity = 1, count = 90 }) => (
  <svg width={1920} height={1080} style={{ ...SVG, opacity }}>
    {Array.from({ length: count }, (_, i) => {
      const sp = rand(`sn-s${i}`, 0.6, 1.6);
      const r = rand(`sn-r${i}`, 2, 6) * (0.6 + 0.4 * sp);
      const y = (rand(`sn-y${i}`, 0, 1180) + frame * sp * 1.6) % 1180 - 60;
      const x = rand(`sn-x${i}`, -40, 1960) + 24 * Math.sin(frame / (40 + i % 7 * 6) + i);
      return <circle key={i} cx={x} cy={y} r={r} fill="#F4F8FF" opacity={0.35 + 0.4 * (sp - 0.6)} />;
    })}
  </svg>
);

// ─── interior: the rank board ────────────────────────────────────────────────
export const BOARD = { x: 230, y: 80, w: 1460, h: 760 };
export const TILE = { w: 104, h: 140, gap: 10, x0: 300, y0: 222 };
export const ICON = { x: 1372, y: 212, w: 196, h: 160 };
export const ROW_Y = [470, 596, 722];
export const RANK_T = { x: 300, w: 104, h: 108 };
export const BAR = { x: 600, w: 960, h: 48 };
/** the ⚡ tile centre (interior world coords) */
export const BOLT_AT = { x: ICON.x + ICON.w / 2, y: ICON.y + ICON.h / 2 };

const CHARS = "ABCDEFGHIJKLMNOPRSTUVWXYZ";

/** One split-flap tile flipping from `a` to `b` at progress p (0..1). */
const Flap: React.FC<{ a: React.ReactNode; b: React.ReactNode; p: number; w: number; h: number; size: number; color?: string }> = ({ a, b, p, w, h, size, color = "#F4ECD8" }) => {
  const face = (c: React.ReactNode, half: "top" | "bot", extra?: React.CSSProperties) => (
    <div style={{ position: "absolute", left: 0, top: half === "top" ? 0 : h / 2, width: w, height: h / 2, overflow: "hidden", ...extra }}>
      <div style={{ position: "absolute", left: 0, top: half === "top" ? 0 : -h / 2, width: w, height: h, borderRadius: 12, background: half === "top" ? "#26262C" : "#1D1D22", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 900, fontSize: size, color, lineHeight: 1 }}>
        {c}
      </div>
    </div>
  );
  const settled = p >= 1 || p <= 0;
  const cur = p >= 1 ? b : a;
  return (
    <div style={{ position: "absolute", width: w, height: h }}>
      {face(settled ? cur : b, "top")}
      {face(settled ? cur : p < 0.5 ? a : b, "bot")}
      {!settled && p < 0.5 ? face(a, "top", { transformOrigin: "50% 100%", transform: `scaleY(${1 - 2 * p})`, filter: `brightness(${1 + p})` }) : null}
      {!settled && p >= 0.5 ? face(b, "bot", { transformOrigin: "50% 0%", transform: `scaleY(${2 * p - 1})`, filter: `brightness(${0.6 + 0.4 * (2 * p - 1)})` }) : null}
      <div style={{ position: "absolute", left: 0, top: h / 2 - 2, width: w, height: 4, background: "#0C0C10" }} />
      <div style={{ position: "absolute", left: -5, top: h / 2 - 7, width: 8, height: 14, borderRadius: 3, background: "#8C8674" }} />
      <div style={{ position: "absolute", right: -5, top: h / 2 - 7, width: 8, height: 14, borderRadius: 3, background: "#8C8674" }} />
    </div>
  );
};

export type FlapEvent = { at: number; text: string };
/**
 * What one tile of a flap word shows: tiles flip with a 3-frame stagger, each through one scrambled
 * letter (5 + 5 frames), like a real board.
 */
export function flapAt(frame: number, events: FlapEvent[], idx: number, len: number, seed: string): { a: string; b: string; p: number } {
  const padTo = (s: string) => s.padEnd(len, " ").slice(0, len);
  let prev = " ".repeat(len);
  let cur = prev;
  let start = -1e9;
  for (const e of events) {
    if (frame >= e.at) {
      prev = cur;
      cur = padTo(e.text);
      start = e.at;
    }
  }
  const s = start + idx * 3;
  const pa = prev[idx];
  const pb = cur[idx];
  if (pa === pb || frame >= s + 10) return { a: pb, b: pb, p: 1 };
  if (frame < s) return { a: pa, b: pa, p: 1 };
  const mid = CHARS[Math.floor(rand(`${seed}-${idx}-${start}`, 0, CHARS.length))];
  if (frame < s + 5) return { a: pa, b: mid, p: (frame - s) / 5 };
  return { a: mid, b: pb, p: (frame - s - 5) / 5 };
}

/** A single-tile flap that shows whole tokens (icons, roman numerals): one clean flip, 8 frames. */
export function flapToken(frame: number, events: FlapEvent[], delay = 0): { a: string; b: string; p: number } {
  let prev = " ";
  let cur = prev;
  let start = -1e9;
  for (const e of events) {
    if (frame >= e.at) {
      prev = cur;
      cur = e.text;
      start = e.at;
    }
  }
  const s = start + delay;
  if (prev === cur || frame >= s + 8) return { a: cur, b: cur, p: 1 };
  if (frame < s) return { a: prev, b: prev, p: 1 };
  return { a: prev, b: cur, p: (frame - s) / 8 };
}

// ─── icons for the criterion tile ────────────────────────────────────────────
const IconSvg: React.FC<{ kind: number; s?: number }> = ({ kind, s = 1 }) => (
  <svg width={150 * s} height={120 * s} viewBox="-75 -60 150 120" style={{ display: "block" }}>
    {kind === 0 ? (
      <g>
        <path d="M -48 4 C -52 -38 30 -50 46 -14 C 56 8 30 6 24 18 C 18 32 34 44 4 46 C -30 48 -46 30 -48 4 Z" fill="#E9C98A" />
        {[
          [-26, -14, "#E2368F"],
          [-2, -26, "#2FD5C8"],
          [22, -18, "#FFC72C"],
          [-28, 16, "#6A5AE8"],
        ].map(([x, y, c], i) => (
          <circle key={i} cx={x as number} cy={y as number} r={9} fill={c as string} />
        ))}
        <path d="M 20 38 L 58 -40" stroke="#B5763A" strokeWidth={9} strokeLinecap="round" />
      </g>
    ) : kind === 1 ? (
      <path d="M 0 44 C -60 6 -52 -46 -16 -42 C -4 -41 0 -30 0 -26 C 0 -30 4 -41 16 -42 C 52 -46 60 6 0 44 Z" fill="#FF5A7A" />
    ) : kind === 2 ? (
      <g>
        <circle cx={-20} cy={-14} r={18} fill="#8FD0FF" />
        <path d="M -50 40 C -50 6 10 6 10 40 Z" fill="#8FD0FF" />
        <rect x={10} y={-40} width={58} height={38} rx={19} fill="#FF5A7A" />
        <text x={39} y={-12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={26} fill="#FFF">+1M</text>
      </g>
    ) : (
      <path d="M 12 -56 L -30 8 L -2 8 L -14 56 L 34 -12 L 6 -12 Z" fill="#FFC72C" stroke="#FFE9A6" strokeWidth={4} strokeLinejoin="round" />
    )}
  </svg>
);

/** the three civilizations on the board rows: a city planet, a ringed star, a spiral galaxy */
export const RowWorld: React.FC<{ kind: number; x: number; y: number; r: number; frame: number }> = ({ kind, x, y, r, frame }) => (
  <svg width={1920} height={1080} style={SVG}>
    {kind === 0 ? (
      <g>
        <circle cx={x} cy={y} r={r} fill="#2FB58A" />
        <path d={`M ${x - r * 0.7} ${y - r * 0.2} q ${r * 0.4} ${-r * 0.5} ${r * 0.8} ${-r * 0.1} q ${r * 0.2} ${r * 0.5} ${-r * 0.4} ${r * 0.5} Z`} fill="#1E8A68" />
        <circle cx={x + r * 0.3} cy={y - r * 0.3} r={r * 0.9} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.15} />
        {[0, 1, 2, 3, 4].map((k) => (
          <circle key={k} cx={x - r * 0.4 + k * r * 0.2} cy={y + r * 0.35 - (k % 2) * r * 0.2} r={3} fill="#FFE36A" />
        ))}
      </g>
    ) : kind === 1 ? (
      <g>
        <circle cx={x} cy={y} r={r * 0.55} fill="#FFC94A" />
        <circle cx={x} cy={y} r={r * 0.36} fill="#FFF3C2" />
        <ellipse cx={x} cy={y} rx={r * 1.05} ry={r * 0.36} fill="none" stroke="#FF9A3A" strokeWidth={5} strokeDasharray="8 6" transform={`rotate(${-18 + frame * 0.3} ${x} ${y})`} />
      </g>
    ) : (
      <g transform={`rotate(${frame * 0.4} ${x} ${y})`}>
        {Array.from({ length: 26 }, (_, i) => {
          const arm = i % 2;
          const t = Math.floor(i / 2) / 13;
          const a = arm * Math.PI + t * 3.6;
          const rr = r * (0.15 + t * 0.95);
          return <circle key={i} cx={x + Math.cos(a) * rr} cy={y + Math.sin(a) * rr * 0.75} r={4.5 - t * 2.5} fill={i % 3 ? "#C9A8FF" : "#FFE9C2"} />;
        })}
        <circle cx={x} cy={y} r={r * 0.2} fill="#FFF3E6" />
      </g>
    )}
  </svg>
);

/** The whole board. `crit` = criterion flap events, `icon` = icon flap events (kind index as text),
 *  `rank` = rank-column events per row, `bars` 0..1 per row, `gold` 0..1 (energy bars), `xs` stamp 0..1.08 */
export const RankBoard: React.FC<{
  frame: number;
  crit: FlapEvent[];
  icon: FlapEvent[];
  rank: FlapEvent[][];
  bars: number[];
  gold: number;
  worlds: number[];
  stamp: number;
  stampIdx: number;
  boltGlow: number;
}> = ({ frame, crit, icon, rank, bars, gold, worlds, stamp, stampIdx, boltGlow }) => {
  const { x, y, w, h } = BOARD;
  const iconState = flapToken(frame, icon);
  const iconNode = (c: string) => (c === " " ? null : <IconSvg kind={Number(c)} />);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080 }}>
      <svg width={1920} height={1080} style={SVG}>
        {/* cabinet */}
        <rect x={x - 26} y={y - 26} width={w + 52} height={h + 52} rx={42} fill="#7A5A3A" />
        <rect x={x - 26} y={y - 26} width={w + 52} height={18} rx={9} fill="#A8825A" />
        <rect x={x} y={y} width={w} height={h} rx={26} fill="#121217" />
        <rect x={x + 40} y={y + 22} width={w - 80} height={84} rx={16} fill="#E9DFC4" />
        <text x={x + w / 2} y={y + 80} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={50} letterSpacing="0.12em" fill="#3A2A1A">
          RANK CIVILIZATIONS BY
        </text>
        {/* row tracks */}
        {ROW_Y.map((ry, i) => (
          <g key={i}>
            <rect x={BAR.x - 4} y={ry - BAR.h / 2 - 4} width={BAR.w + 8} height={BAR.h + 8} rx={(BAR.h + 8) / 2} fill="#26262E" />
            {Array.from({ length: 10 }, (_, k) => (
              <rect key={k} x={BAR.x + (k + 1) * (BAR.w / 10) - 2} y={ry - BAR.h / 2 + 6} width={4} height={BAR.h - 12} rx={2} fill="#33333D" />
            ))}
          </g>
        ))}
        <rect x={x + 30} y={y + h - 40} width={w - 60} height={8} rx={4} fill="#26262E" />
      </svg>
      {/* criterion word */}
      {Array.from({ length: 9 }, (_, i) => {
        const st = flapAt(frame, crit, i, 9, "crit");
        return (
          <div key={i} style={{ position: "absolute", left: TILE.x0 + i * (TILE.w + TILE.gap), top: TILE.y0 }}>
            <Flap a={st.a} b={st.b} p={st.p} w={TILE.w} h={TILE.h} size={96} />
          </div>
        );
      })}
      {/* icon tile */}
      <div style={{ position: "absolute", left: ICON.x, top: ICON.y }}>
        <Flap a={iconNode(iconState.a)} b={iconNode(iconState.b)} p={iconState.p} w={ICON.w} h={ICON.h} size={40} />
      </div>
      {boltGlow > 0.01 ? (
        <div style={{ position: "absolute", left: ICON.x - 40, top: ICON.y - 40, width: ICON.w + 80, height: ICON.h + 80, borderRadius: 40, boxShadow: `0 0 ${60 * boltGlow}px ${18 * boltGlow}px ${rgba("#FFC72C", 0.55 * boltGlow)}`, border: `5px solid ${rgba("#FFE36A", 0.8 * boltGlow)}` }} />
      ) : null}
      {/* rows: rank flap, world, bar */}
      {ROW_Y.map((ry, i) => {
        const r = flapToken(frame, rank[i], i * 4);
        const show = (c: string) => (c.trim() ? c : "–");
        const bw = Math.max(0, bars[i]) * BAR.w;
        const sc = Math.max(0, Math.min(1.1, worlds[i]));
        return (
          <React.Fragment key={i}>
            <div style={{ position: "absolute", left: RANK_T.x, top: ry - RANK_T.h / 2 }}>
              <Flap a={show(r.a)} b={show(r.b)} p={r.p} w={RANK_T.w} h={RANK_T.h} size={58} color={gold > 0.5 ? "#FFE36A" : "#F4ECD8"} />
            </div>
            <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1080, transformOrigin: `500px ${ry}px`, transform: `scale(${sc})` }}>
              <RowWorld kind={i} x={500} y={ry} r={46} frame={frame} />
            </div>
            <svg width={1920} height={1080} style={SVG}>
              <defs>
                <linearGradient id={`rb-gold-${i}`} x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#FF9A3A" />
                  <stop offset="1" stopColor="#FFE36A" />
                </linearGradient>
              </defs>
              {bw > 2 ? (
                <g>
                  <rect x={BAR.x} y={ry - BAR.h / 2} width={bw} height={BAR.h} rx={BAR.h / 2} fill="#8A8FA8" />
                  <rect x={BAR.x} y={ry - BAR.h / 2} width={bw} height={BAR.h} rx={BAR.h / 2} fill={`url(#rb-gold-${i})`} opacity={gold} />
                  <rect x={BAR.x + 10} y={ry - BAR.h / 2 + 7} width={Math.max(0, bw - 20)} height={8} rx={4} fill="#FFFFFF" opacity={0.35} />
                </g>
              ) : null}
            </svg>
          </React.Fragment>
        );
      })}
      {/* the red ✗ stamp over the rejected criterion */}
      {stamp > 0.01 ? (
        <svg width={1920} height={1080} style={SVG}>
          <g transform={`translate(${TILE.x0 + ([3, 8, 9][stampIdx] * (TILE.w + TILE.gap)) / 2 - 5} ${TILE.y0 + TILE.h / 2}) rotate(${-8 + stampIdx * 7}) scale(${stamp * [0.85, 1.6, 1.8][stampIdx]} ${stamp})`} opacity={Math.min(1, stamp * 1.4)}>
            <path d="M -110 -80 L 110 80 M 110 -80 L -110 80" stroke="#E8323A" strokeWidth={34} strokeLinecap="round" />
            <path d="M -110 -80 L 110 80 M 110 -80 L -110 80" stroke="#FF7A6A" strokeWidth={10} strokeLinecap="round" opacity={0.6} transform="translate(-4 -6)" />
          </g>
        </svg>
      ) : null}
    </div>
  );
};

/** the control-room wall behind the board */
export const ControlWall: React.FC<{ frame: number }> = ({ frame }) => (
  <svg width={2400} height={1500} style={{ ...SVG, left: -240, top: -210 }}>
    <defs>
      <linearGradient id="cw-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0B2F31" />
        <stop offset="1" stopColor="#164A46" />
      </linearGradient>
      <radialGradient id="cw-lamp" cx="0.5" cy="0.2" r="0.6">
        <stop offset="0" stopColor="#FFD58A" stopOpacity={0.3} />
        <stop offset="1" stopColor="#FFD58A" stopOpacity={0} />
      </radialGradient>
    </defs>
    <rect width={2400} height={1500} fill="url(#cw-wall)" />
    <rect width={2400} height={1500} fill="url(#cw-lamp)" opacity={0.85 + 0.15 * Math.sin(frame / 11)} />
    {Array.from({ length: 9 }, (_, i) => (
      <rect key={i} x={i * 300 - 40} y={0} width={10} height={1500} fill="#0A2628" opacity={0.6} />
    ))}
    <rect x={0} y={1130} width={2400} height={14} fill="#21605A" />
  </svg>
);

/** foreground console: dials, a chart-recorder trace, a tape reel; and the board lever */
export const Console: React.FC<{ frame: number; lever: number }> = ({ frame, lever }) => {
  const pts = Array.from({ length: 60 }, (_, i) => `${720 + i * 8},${960 + 16 * Math.sin(i * 0.7 + frame / 6) * Math.sin(i * 0.13 + frame / 40)}`).join(" ");
  const ang = -24 + lever * 92; // up-left → down-right
  const a = (ang * Math.PI) / 180;
  const knob = { x: 1790 + Math.sin(a) * 220, y: 900 - Math.cos(a) * 220 };
  return (
    <svg width={1920} height={1080} style={SVG}>
      <rect x={-60} y={890} width={2040} height={260} rx={40} fill="#5E4A36" />
      <rect x={-60} y={890} width={2040} height={18} rx={9} fill="#8A6C4C" />
      {[200, 330, 460].map((cx, k) => (
        <g key={k}>
          <circle cx={cx} cy={985} r={46} fill="#E9DFC4" />
          <circle cx={cx} cy={985} r={36} fill="#FFF8E6" />
          <rect x={cx - 3} y={950} width={6} height={36} rx={3} fill="#C9401A" transform={`rotate(${-40 + 30 * Math.sin(frame / (30 + k * 9) + k)} ${cx} ${985})`} />
        </g>
      ))}
      <rect x={700} y={920} width={500} height={90} rx={14} fill="#F4ECD8" />
      <polyline points={pts} fill="none" stroke="#2A5ABF" strokeWidth={4} strokeLinejoin="round" />
      <g transform={`translate(1360 975) rotate(${frame * 2})`}>
        <circle r={58} fill="#2A2A30" />
        <circle r={20} fill="#8C8674" />
        {[0, 1, 2].map((k) => (
          <circle key={k} cx={Math.cos((k * 2 * Math.PI) / 3) * 36} cy={Math.sin((k * 2 * Math.PI) / 3) * 36} r={10} fill="#5E4A36" />
        ))}
      </g>
      {/* lever */}
      <rect x={1740} y={880} width={100} height={60} rx={16} fill="#3A3A42" />
      <path d={`M 1790 900 L ${knob.x} ${knob.y}`} stroke="#B9B2A0" strokeWidth={18} strokeLinecap="round" />
      <circle cx={knob.x} cy={knob.y} r={30} fill="#D9302A" />
      <circle cx={knob.x - 8} cy={knob.y - 9} r={9} fill="#FF8A7A" opacity={0.8} />
      <circle cx={1790} cy={900} r={16} fill="#8C8674" />
    </svg>
  );
};

/** the astronomer's hand (wool sleeve + white cuff) reaching in from the right to the lever knob */
export const LeverHand: React.FC<{ knob: { x: number; y: number }; out: number }> = ({ knob, out }) => {
  const kx = knob.x + out * 420;
  const ky = knob.y + out * 80;
  return (
    <svg width={1920} height={1080} style={SVG}>
      <path d={`M 2100 ${ky + 160} Q ${kx + 220} ${ky + 120} ${kx + 70} ${ky + 18}`} stroke="#3A3F4A" strokeWidth={92} fill="none" strokeLinecap="round" />
      <path d={`M 2100 ${ky + 160} Q ${kx + 220} ${ky + 120} ${kx + 70} ${ky + 18}`} stroke="#4E5462" strokeWidth={30} fill="none" strokeLinecap="round" transform="translate(-6 -22)" opacity={0.7} />
      <rect x={kx + 40} y={ky - 22} width={44} height={74} rx={14} fill="#F2EEE6" transform={`rotate(-34 ${kx + 62} ${ky + 15})`} />
      <ellipse cx={kx + 14} cy={ky + 4} rx={46} ry={38} fill="#E2A47E" />
      {[0, 1, 2, 3].map((k) => (
        <rect key={k} x={kx - 34} y={ky - 26 + k * 16} width={40} height={17} rx={8.5} fill={k % 2 ? "#D8946E" : "#E8B48A"} />
      ))}
      <ellipse cx={kx + 30} cy={ky - 22} rx={14} ry={22} fill="#E8B48A" transform={`rotate(-40 ${kx + 30} ${ky - 22})`} />
    </svg>
  );
};
export const leverKnob = (lever: number) => {
  const a = ((-24 + lever * 92) * Math.PI) / 180;
  return { x: 1790 + Math.sin(a) * 220, y: 900 - Math.cos(a) * 220 };
};
