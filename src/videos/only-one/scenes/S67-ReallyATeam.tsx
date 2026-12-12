/**
 * S67 · Really A Team (global 35440–36420, offset 35440) — the matchMorph turns S66's lens into the machine's porthole
 * (the way the film first revealed the machine, S03). The camera pulls back: ASML's hall (S60's set) after hours,
 * dim, one light on the machine, nobody there: "No single country made that possible." "It took Dutch, German,
 * American, Japanese and Korean work": on each word a small team walks in (lanyard badges with their flag) and a
 * plain-text tag pops over them (DUTCH · GERMAN · AMERICAN · JAPANESE · KOREAN); the hall lights come up with every
 * team. "and decades of people refusing to quit": a time-lapse: the high windows cycle day and night, a year counter
 * runs 1985 → 2025 and the floor fills with people, row after row. "The most advanced machine humans have ever built":
 * the time-lapse settles at dusk, the tags leave, everyone faces the camera, a few wave. "is really a team.": a camera
 * flash, the frame becomes a photo with a white border. matchMorph(the photo → her phone's screen) → S68.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack, rand, mix } from "../../../components/hybrid-kit";
import { Grade, Motes, SVG, FONT } from "../props/cine";
import { EuvMachine, FloorReflection } from "../props/machine";
import { HallRoom, plateText, HALL_FLOOR } from "../props/highna";
import { Person, CountryTag, HallDusk, PhotoBorder, lookFor, type PersonLook } from "../props/team";
import type { Flag } from "../props/chess";
import { circlePath } from "../props/closing";
import { P16, W16 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const sm = (k: number) => k * k * (3 - 2 * k);
const L = (g: number) => g - P16.S67.offset;
const FPS = 60;

/** the machine (world) */
const MX = 360, MS = 0.8;
const PORT = { x: MX + 160 * MS, y: HALL_FLOOR - 290 * MS, r: 86 * MS };
const Z0 = 3.4;
export const S67_PORT_PATH = circlePath(960, 540, PORT.r * Z0);
/** the group-photo camera and the photo's inner rect (screen) */
export const PHOTO_CAM = { z: 1.04, fx: 960, fy: 640 };
export const PHOTO_RECT = { x0: 150, y0: 130, x1: 1770, y1: 880 };
/** the photo's inner rect in world units (the phone in S68 shows exactly this) */
export const PHOTO_WORLD = {
  x: PHOTO_CAM.fx + (PHOTO_RECT.x0 - 960) / PHOTO_CAM.z,
  y: PHOTO_CAM.fy + (PHOTO_RECT.y0 - 540) / PHOTO_CAM.z,
  w: (PHOTO_RECT.x1 - PHOTO_RECT.x0) / PHOTO_CAM.z,
  h: (PHOTO_RECT.y1 - PHOTO_RECT.y0) / PHOTO_CAM.z,
};
export const S67_PHOTO_PATH = (() => {
  const { x0, y0, x1, y1 } = PHOTO_RECT;
  return `M ${x0} ${y0} L ${x1} ${y0} L ${x1} ${y1} L ${x0} ${y1} Z`;
})();

// ── the people ───────────────────────────────────────────────────────────────────
type Slot = { x: number; y: number; s: number };
const ROW_C: Slot[] = Array.from({ length: 17 }, (_, i) => ({ x: 230 + i * 91, y: 905, s: 0.84 }));
const ROW_B: Slot[] = Array.from({ length: 15 }, (_, i) => ({ x: 190 + i * 110, y: 965, s: 0.93 }));
const ROW_A: Slot[] = Array.from({ length: 12 }, (_, i) => ({ x: 300 + i * 120, y: 1028, s: 1.02 }));
const EDGES: Slot[] = [{ x: 110, y: 930, s: 0.88 }, { x: 1810, y: 930, s: 0.88 }, { x: 60, y: 1000, s: 0.98 }, { x: 1860, y: 1000, s: 0.98 }];

const TEAMS: { flag: Flag; word: string; at: number; cx: number; ty: number; from: number; a: number[]; b: number[] }[] = [
  { flag: "NL", word: "DUTCH", at: W16.dutch, cx: 470, ty: 700, from: -1, a: [1, 2], b: [2, 3] },
  { flag: "DE", word: "GERMAN", at: W16.german, cx: 1450, ty: 700, from: 1, a: [9, 10], b: [11, 12] },
  { flag: "US", word: "AMERICAN", at: W16.american, cx: 770, ty: 596, from: -1, a: [3, 4], b: [5, 6] },
  { flag: "JP", word: "JAPANESE", at: W16.japanese, cx: 1150, ty: 596, from: 1, a: [7, 8], b: [9, 10] },
  { flag: "KR", word: "KOREAN", at: W16.korean, cx: 960, ty: 700, from: 1, a: [5, 6], b: [7, 8] },
];

type Pdef = { slot: Slot; look: PersonLook; kind: "team"; team: number; k: number } | { slot: Slot; look: PersonLook; kind: "fill"; at: number };
const FLAGS: Flag[] = ["NL", "DE", "US", "JP", "KR"];
const PEOPLE: Pdef[] = (() => {
  const out: Pdef[] = [];
  const used = new Set<string>();
  TEAMS.forEach((tm, ti) => {
    [...tm.a.map((i) => ROW_A[i]), ...tm.b.map((i) => ROW_B[i])].forEach((slot, k) => {
      used.add(`${slot.x},${slot.y}`);
      out.push({ slot, look: lookFor(`tm${ti}-${k}`, { badge: tm.flag, suit: k === 1 || k === 3 ? true : undefined }), kind: "team", team: ti, k });
    });
  });
  const rest = [...ROW_C, ...ROW_B, ...ROW_A, ...EDGES].filter((s) => !used.has(`${s.x},${s.y}`));
  const D0 = L(W16.decades) - 6, D1 = L(W16.quit) + 6;
  rest.forEach((slot, i) => {
    const r = rand(`fill-at${i}`);
    const badge = rand(`fill-b${i}`) > 0.35 ? FLAGS[Math.floor(rand(`fill-f${i}`) * 5)] : null;
    out.push({ slot, look: lookFor(`fill${i}`, { badge }), kind: "fill", at: D0 + r * (D1 - D0) });
  });
  return out;
})();
const WAVERS = new Set([3, 11, 17, 26, 33, 41]);

/** the hall + machine + people at local frame `f` (world units), as a bare <g> */
export const HallWorldG: React.FC<{ f: number; id: string }> = ({ f, id }) => {
  const t = f + 4000;
  // time of day / light
  const D0 = L(W16.decades), D1 = L(W16.quit) + 20;
  const lapse = interpolate(f, [D0 - 10, D0 + 10, D1 - 20, D1 + 10], [0, 1, 1, 0], clamp);
  const cyc = ((f - D0) / 26) * Math.PI * 2;
  const dayness = lapse > 0 ? 0.5 + 0.5 * Math.cos(cyc) : 0;
  const DUSK_SKY = "#FF9E6A";
  const sky = lapse > 0.01 ? mix(DUSK_SKY, mix("#1A2050", "#BFDDF5", dayness), lapse) : DUSK_SKY;
  const arrived = TEAMS.reduce((a, tm) => a + springAt(f, FPS, "TACTILE_WEIGHT", L(tm.at) + 10), 0);
  const baseDark = Math.max(0.28, 1 - 0.14 * arrived);
  const dark = mix01(baseDark, 0.25 + 0.5 * (1 - dayness), lapse) * interpolate(f, [L(W16.most) - 10, L(W16.machine)], [1, 0.85], clamp);
  const spot = interpolate(f, [0, L(W16.dutch)], [1, 0.75], clamp);

  const machine = <EuvMachine x={MX} y={HALL_FLOOR} s={MS} t={t} glow={1} keyLight="#FFE2B0" ambient="#C8A8E0" vpScreen={{ x: 960, y: 420 }} id={`${id}m`} logo={plateText("EUV", 1)} />;

  // people
  const pose = springAt(f, FPS, "TACTILE_WEIGHT", L(W16.most) - 6); // face the camera, smile
  const nodes = PEOPLE.map((p, i) => {
    let x = p.slot.x, y = p.slot.y, o = 1, moving = 0, walk = 0, sc = p.slot.s;
    if (p.kind === "team") {
      const tm = TEAMS[p.team];
      const w0 = L(tm.at) - 34 - p.k * 4, w1 = w0 + 58;
      const u = interpolate(f, [w0, w1], [0, 1], clamp);
      if (u <= 0) return null;
      const startX = tm.from < 0 ? -260 - p.k * 70 : 2180 + p.k * 70;
      x = startX + (p.slot.x - startX) * sm(u);
      moving = u < 1 ? 1 : 0;
      walk = f * 0.32 + i;
    } else {
      const k = springAt(f, FPS, "SNAPPY_POP", p.at);
      if (k <= 0.01) return null;
      sc = p.slot.s * Math.min(1.06, k);
      o = Math.min(1, k * 2);
    }
    const lit = 1 - 0.6 * dark;
    const wave = WAVERS.has(i) ? springAt(f, FPS, "SNAPPY_POP", L(W16.really) - 10 + (i % 5) * 3) : 0;
    return { y, node: (
      <g key={i} opacity={o}>
        <Person x={x} y={y} s={sc} look={p.look} walk={walk} moving={moving} wave={wave} smile={0.4 + 0.6 * pose} lit={lit} turn={moving ? (TEAMS[(p as { team: number }).team]?.from ?? 0) * -1 : 0} id={`${id}p${i}`} />
      </g>
    ) };
  }).filter(Boolean) as { y: number; node: React.ReactNode }[];
  nodes.sort((a, b) => a.y - b.y);

  return (
    <g>
      <HallRoom t={t} />
      <FloorReflection y={HALL_FLOOR} id={`${id}r`} opacity={0.2}>{machine}</FloorReflection>
      {machine}
      <HallDusk dark={dark} sky={sky} skyGlow={1 - 0.5 * lapse * (1 - dayness)} spot={spot} spotX={MX + 750 * MS} id={`${id}d`} />
      {/* the machine's own glow survives the dimming */}
      <circle cx={PORT.x} cy={PORT.y} r={PORT.r * 1.9} fill="#B46BFF" opacity={0.25 * dark} style={{ filter: "blur(22px)", mixBlendMode: "screen" }} />
      {nodes.map((n) => n.node)}
    </g>
  );
};
export const HallWorld: React.FC<{ f: number; id: string }> = ({ f, id }) => (
  <svg width={1920} height={1080} style={SVG}>
    <HallWorldG f={f} id={id} />
  </svg>
);
function mix01(a: number, b: number, k: number) {
  return a + (b - a) * k;
}

/** the photo she took: the hall at the end of S67, cropped to the photo (for her phone's screen in S68) */
export const TeamPhoto: React.FC<{ w: number; h: number; x: number; y: number; id: string }> = ({ w, h, x, y, id }) => (
  <svg x={x} y={y} width={w} height={h} viewBox={`${PHOTO_WORLD.x} ${PHOTO_WORLD.y} ${PHOTO_WORLD.w} ${PHOTO_WORLD.h}`} preserveAspectRatio="xMidYMid slice">
    <HallWorldG f={P16.S67.duration} id={id} />
  </svg>
);

export const S67ReallyATeam: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: Z0, fx: PORT.x, fy: PORT.y } },
    { frame: L(W16.no) - 8, value: { z: 1.0, fx: 960, fy: 600 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W16.dutch) - 30, value: { z: 0.98, fx: 960, fy: 610 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W16.most) - 10, value: PHOTO_CAM, preset: "TACTILE_WEIGHT" },
  ]);
  const z = cam.z * (1 + 0.002 * Math.sin(frame / 41));
  const world: React.CSSProperties = { transform: `translate(${960 - cam.fx * z}px, ${540 - cam.fy * z}px) scale(${z})`, transformOrigin: "0 0" };

  // country tags over each team (world), leave before the photo
  const tagsOut = 1 - interpolate(frame, [L(W16.most) - 10, L(W16.most) + 14], [0, 1], clamp);
  // year counter during the time-lapse
  const D0 = L(W16.decades) - 4, D1 = L(W16.quit) + 8;
  const yearP = springAt(frame, fps, "SNAPPY_POP", D0 - 6) * (1 - springAt(frame, fps, "SNAPPY_POP", L(W16.most) - 6));
  const year = Math.round(interpolate(frame, [D0, D1], [1985, 2025], { ...clamp, easing: (x) => x * (2 - x) }));
  // flash + photo
  const TEAM = L(W16.team);
  const flash = frame >= TEAM - 2 ? Math.exp(-(frame - TEAM + 2) / 7) : 0;
  const border = springAt(frame, fps, "TACTILE_WEIGHT", TEAM + 2);

  return (
    <TactileStage mode="dayBloom" baseColor="#120E2A" palette={{ shadow: "#120E2A", accents: ["#B46BFF", "#FFE2B0", "#F2C230"] }} vignette={0.4} grain={0.05}>
      <DepthLayer depth="subject">
        <AbsoluteFill style={world}>
          <HallWorld f={frame} id="s67" />
          <svg width={1920} height={1080} style={SVG}>
            {TEAMS.map((tm, i) => (
              <CountryTag key={i} x={tm.cx} y={tm.ty} p={springAt(frame, fps, "SNAPPY_POP", L(tm.at) - 4)} flag={tm.flag} word={tm.word} o={tagsOut} />
            ))}
          </svg>
        </AbsoluteFill>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Motes seed="s67m" n={26} color="#FFE2B0" t={frame} size={2} opacity={0.25} />
        {yearP > 0.01 ? (
          <svg width={1920} height={1080} style={SVG}>
            <g transform={`translate(1660 120) scale(${Math.min(1.08, yearP)})`} opacity={Math.min(1, yearP * 1.5)}>
              <rect x={-150} y={-46} width={300} height={92} rx={46} fill="rgba(16,10,34,0.9)" stroke="#FFE2B0" strokeWidth={3} />
              <text x={0} y={22} fontFamily={FONT} fontWeight={900} fontSize={62} letterSpacing={4} fill="#FFFFFF" textAnchor="middle" style={{ fontVariantNumeric: "tabular-nums" }}>{year}</text>
            </g>
          </svg>
        ) : null}
        <Grade shadows="#1A1030" highlights="#FFE2B0" strength={0.22} />
        <svg width={1920} height={1080} style={SVG}>
          <PhotoBorder {...PHOTO_RECT} p={border} rot={0} />
        </svg>
        {flash > 0.01 ? <AbsoluteFill style={{ background: "#FFFFFF", opacity: flash }} /> : null}
      </DepthLayer>
    </TactileStage>
  );
};
