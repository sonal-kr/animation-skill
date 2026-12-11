/**
 * Warm Stars — YouTube thumbnail (no character). Frames 0/1/2 = the three text variants in TEXTS.
 *
 * One bold image: a big red star half-caged by an alien honeycomb shell (still being built: open frames and
 * missing cells along its lower edge), split straight down — true colour on the
 * left, infrared on the right, where the dark shell turns out to be the hottest thing in the sky. That is the
 * video's whole idea in one frame: a megastructure can hide its star, but not its heat.
 *
 * Detail lives INSIDE the one subject (solar-cell plates, bevels, ribs, running lights, star granulation,
 * prominences, a thermal HUD scale) and in a rich-but-soft teal/violet nebula — never as extra props.
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { loadFont } from "@remotion/google-fonts/Nunito";
import { rand } from "../../../components/hybrid-kit";
import { HEAT_STOPS } from "../props/thermal";

const { fontFamily: NUNITO } = loadFont("normal", { weights: ["900"], subsets: ["latin"] });

const W = 1920;
const H = 1080;
const C = { x: 960, y: 556 };
const R = 372;
const SEAM = { x: C.x - 10, tilt: 7 }; // the visible | infrared split (deg from vertical)

// ─── geometry ────────────────────────────────────────────────────────────────
type V3 = { x: number; y: number; z: number };
type P2 = { x: number; y: number };
const norm = (v: V3): V3 => {
  const l = Math.hypot(v.x, v.y, v.z);
  return { x: v.x / l, y: v.y / l, z: v.z / l };
};
const cross = (a: V3, b: V3): V3 => ({ x: a.y * b.z - a.z * b.y, y: a.z * b.x - a.x * b.z, z: a.x * b.y - a.y * b.x });
const add = (a: V3, b: V3, s = 1): V3 => ({ x: a.x + b.x * s, y: a.y + b.y * s, z: a.z + b.z * s });
const scl = (a: V3, s: number): V3 => ({ x: a.x * s, y: a.y * s, z: a.z * s });
const scr = (p: V3): P2 => ({ x: C.x + p.x, y: C.y + p.y });
const pts = (p: P2[]) => p.map((q) => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(" ");
const shrink = (p: P2[], c: P2, k: number) => p.map((q) => ({ x: c.x + (q.x - c.x) * k, y: c.y + (q.y - c.y) * k }));
const lerp = (a: P2, b: P2, t: number): P2 => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });

const SHELL_R = R * 1.05;
const CAP_N = norm({ x: -0.08, y: -0.3, z: 0.95 });
const CAP_ANG = 1.18;
const H_ANG = 0.165; // cell spacing (rad)

type Kind = "pv" | "plate" | "frame" | "hole";
type Cell = { poly: P2[]; c: P2; z: number; edge: number; k: number; kind: Kind; light: boolean };
const CELLS: Cell[] = (() => {
  const e1 = norm(cross({ x: 0, y: 1, z: 0 }, CAP_N));
  const e2 = cross(CAP_N, e1);
  const toSphere = (u: number, v: number): V3 => {
    const th = Math.hypot(u, v);
    if (th < 1e-6) return scl(CAP_N, SHELL_R);
    const dir = add(scl(e1, u / th), e2, v / th);
    return scl(add(scl(CAP_N, Math.cos(th)), dir, Math.sin(th)), SHELL_R);
  };
  const out: Cell[] = [];
  let k = 0;
  for (let j = -9; j <= 9; j++) {
    for (let i = -9; i <= 9; i++) {
      const u = (i + (j % 2 ? 0.5 : 0)) * H_ANG;
      const v = j * H_ANG * 0.866;
      const th = Math.hypot(u, v);
      const bias = Math.max(0, (u * 0.7 - v * 0.7) / CAP_ANG);
      const limit = CAP_ANG - bias * 0.42 - rand(`rg${i},${j}`, 0, 0.12);
      if (th > limit) continue;
      const edge = th / limit;
      let kind: Kind = rand(`pv${i},${j}`) < 0.6 ? "pv" : "plate";
      if (edge > 0.82) {
        const r = rand(`ho${i},${j}`);
        if (r < 0.16) kind = "hole";
        else if (r < 0.42) kind = "frame";
      }
      const rad = (H_ANG / Math.sqrt(3)) * 0.985;
      const corners = Array.from({ length: 6 }, (_, q) => {
        const a = (q / 6) * Math.PI * 2 + Math.PI / 6;
        return toSphere(u + Math.cos(a) * rad, v + Math.sin(a) * rad);
      });
      if (corners.some((c) => c.z < SHELL_R * 0.02)) continue;
      const cen = toSphere(u, v);
      out.push({ poly: corners.map(scr), c: scr(cen), z: cen.z / SHELL_R, edge, k: k++, kind, light: rand(`li${i},${j}`) < 0.12 });
    }
  }
  return out;
})();

// ─── shared pieces ───────────────────────────────────────────────────────────
const sparkle = (x: number, y: number, s: number, c: string, o = 1) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M 0 -12 Q 1.1 -1.1 12 0 Q 1.1 1.1 0 12 Q -1.1 1.1 -12 0 Q -1.1 -1.1 0 -12 Z" fill={c} />
  </g>
);

/** the teal/violet nebula field (the background the user liked) */
const Backdrop: React.FC<{ id: string }> = ({ id }) => (
  <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
    <defs>
      <radialGradient id={`${id}-bg`} cx="0.5" cy="0.5" r="0.85">
        <stop offset="0" stopColor="#2A1240" />
        <stop offset="0.45" stopColor="#120C34" />
        <stop offset="1" stopColor="#060820" />
      </radialGradient>
      <filter id={`${id}-neb`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="60" /></filter>
      <filter id={`${id}-neb2`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22" /></filter>
    </defs>
    <rect width={W} height={H} fill={`url(#${id}-bg)`} />
    <g filter={`url(#${id}-neb)`}>
      <ellipse cx={300} cy={260} rx={420} ry={230} fill="#137A92" opacity={0.46} transform="rotate(-18 300 260)" />
      <ellipse cx={560} cy={110} rx={360} ry={140} fill="#3B2C9A" opacity={0.5} />
      <ellipse cx={1680} cy={170} rx={400} ry={210} fill="#2B1C7A" opacity={0.58} />
      <ellipse cx={1780} cy={840} rx={320} ry={250} fill="#0F5A78" opacity={0.4} />
      <ellipse cx={170} cy={760} rx={280} ry={220} fill="#4A1E7A" opacity={0.45} />
    </g>
    <g filter={`url(#${id}-neb2)`} opacity={0.55}>
      {Array.from({ length: 16 }, (_, i) => {
        const x = rand(`nx${i}`, 60, 640);
        const y = rand(`ny${i}`, 60, 440);
        return <ellipse key={i} cx={x} cy={y} rx={rand(`nrx${i}`, 40, 120)} ry={rand(`nry${i}`, 20, 60)} fill={i % 3 ? "#2FB8C8" : "#7A5AE0"} opacity={rand(`no${i}`, 0.15, 0.4)} transform={`rotate(${rand(`nr${i}`, -40, 10)} ${x} ${y})`} />;
      })}
      {Array.from({ length: 10 }, (_, i) => {
        const x = rand(`mx${i}`, 1380, 1880);
        const y = rand(`my${i}`, 80, 420);
        return <ellipse key={`m${i}`} cx={x} cy={y} rx={rand(`mrx${i}`, 40, 110)} ry={rand(`mry${i}`, 18, 50)} fill={i % 2 ? "#7A5AE0" : "#2FB8C8"} opacity={rand(`mo${i}`, 0.12, 0.3)} transform={`rotate(${rand(`mr${i}`, 0, 40)} ${x} ${y})`} />;
      })}
      <path d="M 40 300 C 220 220, 420 260, 680 150" stroke="#06051A" strokeWidth={40} fill="none" opacity={0.7} />
    </g>
    {Array.from({ length: 650 }, (_, i) => {
      const r = Math.pow(rand(`sr${i}`), 3) * 2.2 + 0.5;
      return <circle key={i} cx={rand(`sx${i}`, 0, W)} cy={rand(`sy${i}`, 0, H)} r={r} fill={rand(`sw${i}`) > 0.8 ? "#FFE0C4" : rand(`sb${i}`) > 0.7 ? "#BFEFFF" : "#EEE8FF"} opacity={rand(`so${i}`, 0.3, 0.95)} />;
    })}
    {[[220, 120, 1.1], [470, 330, 0.8], [1600, 90, 1.0], [1760, 520, 0.9], [300, 520, 0.7], [760, 60, 0.7], [140, 900, 0.8]].map(([x, y, s], i) => (
      <g key={i}>
        <circle cx={x} cy={y} r={7 * s} fill="#DDF6FF" opacity={0.35} />
        {sparkle(x, y, s, "#F4FBFF", 0.95)}
      </g>
    ))}
    {[[420, 640, 24, -30], [1600, 330, 18, 25]].map(([x, y, r, a], i) => (
      <g key={`g${i}`} transform={`translate(${x} ${y}) rotate(${a})`} opacity={0.75}>
        <ellipse rx={r * 1.6} ry={r * 0.42} fill="#9A8AE8" opacity={0.35} />
        <ellipse rx={r * 0.7} ry={r * 0.22} fill="#E8E0FF" opacity={0.6} />
        <circle r={2.5} fill="#FFFFFF" />
      </g>
    ))}
  </svg>
);

// ─── the true-colour view ────────────────────────────────────────────────────
const PROMS: { deg: number; w: number; h: number }[] = []; // loops read as hoops behind the shell: left out

/** a solar-cell plate: tri-grid chords across the inner hex + a warm sheen */
const PvPlate: React.FC<{ c: Cell }> = ({ c }) => {
  const p = shrink(c.poly, c.c, 0.8);
  const chords: [P2, P2][] = [];
  for (const t of [0.33, 0.67]) {
    chords.push([lerp(p[0], p[1], t), lerp(p[4], p[3], t)]);
    chords.push([lerp(p[1], p[2], t), lerp(p[5], p[4], t)]);
    chords.push([lerp(p[2], p[3], t), lerp(p[0], p[5], t)]);
  }
  return (
    <g>
      <polygon points={pts(p)} fill="#231842" />
      {chords.map(([a, b], i) => <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#4A3C7A" strokeWidth={1.1} opacity={0.85} />)}
      <polygon points={pts([p[2], p[3], p[4], c.c])} fill="#FFB070" opacity={0.08} />
      <polyline points={pts([p[2], p[3], p[4]])} fill="none" stroke="#7A64B0" strokeWidth={1.6} strokeLinecap="round" opacity={0.9} />
    </g>
  );
};

const Visible: React.FC = () => (
  <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
    <defs>
      <radialGradient id="v-halo" cx={C.x} cy={C.y} r={R * 2.3} gradientUnits="userSpaceOnUse">
        <stop offset="0.38" stopColor="#FF6A3A" stopOpacity="0.55" />
        <stop offset="0.55" stopColor="#E0304A" stopOpacity="0.2" />
        <stop offset="1" stopColor="#E0304A" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="v-disc" cx="0.42" cy="0.4" r="0.65">
        <stop offset="0" stopColor="#FFE2B0" />
        <stop offset="0.35" stopColor="#FF9A52" />
        <stop offset="0.75" stopColor="#F04A34" />
        <stop offset="1" stopColor="#B01E2A" />
      </radialGradient>
      <radialGradient id="v-limb" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0.72" stopColor="#7A0A24" stopOpacity="0" />
        <stop offset="1" stopColor="#5A0420" stopOpacity="0.6" />
      </radialGradient>
      <linearGradient id="v-cell" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#3C2650" />
        <stop offset="1" stopColor="#1C1028" />
      </linearGradient>
      <clipPath id="v-discClip"><circle cx={C.x} cy={C.y} r={R} /></clipPath>
      <filter id="v-b2" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.4" /></filter>
      <filter id="v-b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
    </defs>
    <circle cx={C.x} cy={C.y} r={R * 2.3} fill="url(#v-halo)" />
    {/* prominences arching off the limb */}
    <g>
      {PROMS.map((pr, i) => {
        const a = (pr.deg * Math.PI) / 180;
        const at = (ang: number, rr: number) => ({ x: C.x + Math.cos(ang) * R * rr, y: C.y + Math.sin(ang) * R * rr });
        const o0 = at(a - pr.w, 0.98);
        const o1 = at(a + pr.w, 0.98);
        const i0 = at(a - pr.w * 0.45, 0.98);
        const i1 = at(a + pr.w * 0.45, 0.98);
        const co = at(a, 1 + pr.h * 1.9);
        const ci = at(a, 1 + pr.h * 0.9);
        const d = `M ${o0.x} ${o0.y} Q ${co.x} ${co.y} ${o1.x} ${o1.y} L ${i1.x} ${i1.y} Q ${ci.x} ${ci.y} ${i0.x} ${i0.y} Z`;
        return (
          <g key={i}>
            <path d={d} fill="#FF4A3A" opacity={0.5} filter="url(#v-b6)" />
            <path d={d} fill="#FF7A40" opacity={0.85} filter="url(#v-b2)" />
          </g>
        );
      })}
    </g>
    {/* the star: granulation, spots, limb darkening */}
    <circle cx={C.x} cy={C.y} r={R} fill="url(#v-disc)" />
    <g clipPath="url(#v-discClip)">
      {Array.from({ length: 520 }, (_, i) => {
        const a = rand(`gc-a${i}`, 0, Math.PI * 2);
        const d = Math.sqrt(rand(`gc-d${i}`)) * R;
        const fs = 1 - Math.pow(d / R, 2) * 0.65;
        const x = C.x + Math.cos(a) * d;
        const y = C.y + Math.sin(a) * d;
        const r = rand(`gc-r${i}`, 7, 15) * fs;
        return <ellipse key={i} cx={x} cy={y} rx={r} ry={r * fs} transform={`rotate(${(a * 180) / Math.PI} ${x} ${y})`} fill="#FFD6A0" opacity={0.12} stroke="#B8302E" strokeWidth={1.5} strokeOpacity={0.2} />;
      })}
      {[[-150, 250, 16], [-118, 268, 9], [40, 300, 12]].map(([dx, dy, r], i) => (
        <g key={i}>
          <ellipse cx={C.x + dx} cy={C.y + dy} rx={r * 2} ry={r * 1.4} fill="#9A2A20" opacity={0.4} />
          <ellipse cx={C.x + dx} cy={C.y + dy} rx={r} ry={r * 0.7} fill="#4A0A12" opacity={0.8} />
        </g>
      ))}
      <circle cx={C.x} cy={C.y} r={R} fill="url(#v-limb)" />
    </g>
    {/* the shell */}
    {CELLS.filter((c) => c.kind !== "hole").map((c) => {
      const limb = 1 - c.z;
      const outer = shrink(c.poly, c.c, 0.9);
      if (c.kind === "frame") {
        // open truss: the frame is up, the plate isn't — starlight straight through
        const f = shrink(c.poly, c.c, 0.86);
        return (
          <g key={c.k}>
            <polygon points={pts(f)} fill="none" stroke="#2A1838" strokeWidth={6} strokeLinejoin="round" />
            <polygon points={pts(f)} fill="none" stroke="#FFB868" strokeWidth={1.2} opacity={0.6} />
            {[0, 2, 4].map((q) => <line key={q} x1={f[q].x} y1={f[q].y} x2={f[(q + 3) % 6].x} y2={f[(q + 3) % 6].y} stroke="#2A1838" strokeWidth={2.4} />)}
          </g>
        );
      }
      const inner = shrink(c.poly, c.c, 0.78);
      return (
        <g key={c.k}>
          <polygon points={pts(outer)} fill="url(#v-cell)" />
          {c.kind === "pv" ? (
            <PvPlate c={c} />
          ) : (
            <g>
              <polygon points={pts(inner)} fill="#2A1A3A" opacity={0.9} />
              <polyline points={pts([inner[2], inner[3], inner[4]])} fill="none" stroke="#6A4A82" strokeWidth={2} strokeLinecap="round" />
              {[0, 2, 4].map((q) => <line key={q} x1={c.c.x} y1={c.c.y} x2={inner[q].x} y2={inner[q].y} stroke="#1A0E26" strokeWidth={1.4} opacity={0.7} />)}
              <circle cx={c.c.x} cy={c.c.y} r={2.6} fill="#4E3466" />
            </g>
          )}
          <polygon points={pts(outer)} fill="none" stroke="#FF9A50" strokeWidth={1.4} opacity={0.22 + 0.5 * limb} />
          {c.light ? (
            <g>
              <circle cx={outer[5].x} cy={outer[5].y} r={7} fill="#5FF2FF" opacity={0.3} />
              <circle cx={outer[5].x} cy={outer[5].y} r={2.4} fill="#C8FCFF" />
            </g>
          ) : null}
        </g>
      );
    })}
  </svg>
);

// ─── the same frame in infrared (grey = temperature, gradient-mapped) ─────────
const gr = (v: number) => {
  const c = Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, "0");
  return `#${c}${c}${c}`;
};
const ch = (hex: string, i: number) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) / 255;
const table = (i: number) => HEAT_STOPS.map((h) => ch(h, i).toFixed(3)).join(" ");
const HOT = CELLS.reduce((best, c) => (c.c.x > C.x + 120 && c.c.y > C.y - 80 && c.c.y < C.y + 80 && c.z > best.z ? c : best), CELLS[0]);

const HeatDefs: React.FC = () => (
  <svg width={0} height={0} style={{ position: "absolute" }}>
    <defs>
      <filter id="heat" colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
        <feColorMatrix type="matrix" values="0.333 0.333 0.333 0 0  0.333 0.333 0.333 0 0  0.333 0.333 0.333 0 0  0 0 0 1 0" />
        <feComponentTransfer>
          <feFuncR type="table" tableValues={table(0)} />
          <feFuncG type="table" tableValues={table(1)} />
          <feFuncB type="table" tableValues={table(2)} />
        </feComponentTransfer>
      </filter>
    </defs>
  </svg>
);

const HeatSubject: React.FC = () => (
  <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
    <defs>
      <radialGradient id="i-disc" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor={gr(0.5)} />
        <stop offset="0.85" stopColor={gr(0.46)} />
        <stop offset="1" stopColor={gr(0.4)} />
      </radialGradient>
      <filter id="i-soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" /></filter>
      <filter id="i-b3" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3" /></filter>
      <filter id="i-b8" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="14" /></filter>
    </defs>
    {/* stepped isotherm halo: the waste heat spreading off the shell */}
    <g filter="url(#i-b8)">
      {[[1.34, 0.22, 0.45], [1.18, 0.28, 0.75], [1.07, 0.35, 1]].map(([k, v, o], i) => <circle key={i} cx={C.x} cy={C.y} r={R * k} fill={gr(v)} opacity={o} />)}
    </g>
    <circle cx={C.x} cy={C.y} r={R} fill="url(#i-disc)" />
    <g filter="url(#i-soft)">
      {CELLS.filter((c) => c.kind !== "hole").map((c) => <polygon key={c.k} points={pts(c.poly)} fill={gr(c.kind === "frame" ? 0.6 : 0.82)} />)}
    </g>
    {CELLS.filter((c) => c.kind !== "hole").map((c) => (
      <g key={c.k}>
        <polygon points={pts(shrink(c.poly, c.c, 0.9))} fill={gr(c.kind === "frame" ? 0.66 : 0.9 - 0.08 * c.edge)} />
        {c.kind === "frame" ? null : <polygon points={pts(shrink(c.poly, c.c, 0.55))} fill={gr(0.99)} />}
      </g>
    ))}
  </svg>
);

/** thermal-camera HUD on the infrared half: colour scale + a lock on the hottest plate (unfiltered) */
const HeatHud: React.FC = () => {
  const t = HOT.c;
  const DR = R * 1.22; // dial radius
  const A0 = (64 * Math.PI) / 180; // cold end (lower right)
  const A1 = (-64 * Math.PI) / 180; // hot end (upper right)
  const N = 48;
  const heatAt = (f: number) => {
    const x = f * (HEAT_STOPS.length - 1);
    const i = Math.min(HEAT_STOPS.length - 2, Math.floor(x));
    const p = (h: string, k: number) => parseInt(h.slice(1 + k * 2, 3 + k * 2), 16);
    const c = [0, 1, 2].map((k) => Math.round(p(HEAT_STOPS[i], k) + (p(HEAT_STOPS[i + 1], k) - p(HEAT_STOPS[i], k)) * (x - i)));
    return `rgb(${c[0]},${c[1]},${c[2]})`;
  };
  const at = (a: number, r: number) => ({ x: C.x + Math.cos(a) * r, y: C.y + Math.sin(a) * r });
  const seg = (a: number, b: number, r0: number, r1: number) => {
    const p0 = at(a, r0), p1 = at(b, r0), p2 = at(b, r1), p3 = at(a, r1);
    return `M ${p0.x} ${p0.y} A ${r0} ${r0} 0 0 0 ${p1.x} ${p1.y} L ${p2.x} ${p2.y} A ${r1} ${r1} 0 0 1 ${p3.x} ${p3.y} Z`;
  };
  const READ = 0.93; // where the needle sits: near the top of the scale
  const aRead = A0 + (A1 - A0) * READ;
  const needleTip = at(aRead, DR - 4);
  const needleL = at(aRead - 0.035, DR + 46);
  const needleR = at(aRead + 0.035, DR + 46);
  return (
    <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
      <defs>

      </defs>
      {/* fine scan lines */}
      {Array.from({ length: 270 }, (_, i) => <rect key={i} x={0} y={i * 4} width={W} height={1.1} fill="#000" opacity={0.07} />)}
      {/* heat dial: a segmented arc of the heat code wrapped around the star, needle pinned near the top */}
      <path d={seg(A0 + 0.02, A1 - 0.02, DR - 6, DR + 30)} fill="#0A0618" opacity={0.55} />
      {Array.from({ length: N }, (_, i) => {
        const a = A0 + ((A1 - A0) * i) / N;
        const b = A0 + ((A1 - A0) * (i + 0.78)) / N;
        const f = i / (N - 1);
        const lit = f <= READ;
        return <path key={i} d={seg(a, b, DR, DR + 22)} fill={heatAt(f)} opacity={lit ? 1 : 0.28} />;
      })}
      {Array.from({ length: 9 }, (_, i) => {
        const a = A0 + ((A1 - A0) * i) / 8;
        const p0 = at(a, DR + 34);
        const p1 = at(a, DR + (i % 4 === 0 ? 56 : 44));
        return <line key={i} x1={p0.x} y1={p0.y} x2={p1.x} y2={p1.y} stroke="#EDE6FF" strokeWidth={i % 4 === 0 ? 3 : 2} opacity={0.8} strokeLinecap="round" />;
      })}
      <path d={seg(A0, A1, DR - 10, DR - 8)} fill="#EDE6FF" opacity={0.4} />
      <circle cx={needleTip.x} cy={needleTip.y} r={9} fill="#FFF3B0" opacity={0.5} />
      <path d={`M ${needleTip.x} ${needleTip.y} L ${needleL.x} ${needleL.y} L ${needleR.x} ${needleR.y} Z`} fill="#FFFBEA" stroke="#140A2A" strokeWidth={2} strokeLinejoin="round" />
      {/* lock brackets on the hottest plate */}
      {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy], i) => (
        <path key={i} d={`M ${t.x + sx * 46} ${t.y + sy * 26} L ${t.x + sx * 46} ${t.y + sy * 46} L ${t.x + sx * 26} ${t.y + sy * 46}`} stroke="#FFFFFF" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.95} />
      ))}
      <circle cx={t.x} cy={t.y} r={3} fill="#FFFFFF" />
    </svg>
  );
};

// ─── the split ───────────────────────────────────────────────────────────────
const TAN = Math.tan((SEAM.tilt * Math.PI) / 180);
const seamX = (y: number) => SEAM.x + (y - C.y) * TAN;
const irClip = `polygon(${seamX(-20)}px -20px, ${W + 20}px -20px, ${W + 20}px ${H + 20}px, ${seamX(H + 20)}px ${H + 20}px)`;

const Seam: React.FC = () => (
  <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
    <defs>
      <linearGradient id="seam" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFF4DE" stopOpacity="0.15" />
        <stop offset="0.2" stopColor="#FFF4DE" stopOpacity="0.95" />
        <stop offset="0.8" stopColor="#FFF4DE" stopOpacity="0.95" />
        <stop offset="1" stopColor="#FFF4DE" stopOpacity="0.15" />
      </linearGradient>
      <filter id="seam-glow" x="-200%" y="-10%" width="500%" height="120%"><feGaussianBlur stdDeviation="7" /></filter>
    </defs>
    <line x1={seamX(0)} y1={0} x2={seamX(H)} y2={H} stroke="url(#seam)" strokeWidth={14} opacity={0.5} filter="url(#seam-glow)" />
    <line x1={seamX(0)} y1={0} x2={seamX(H)} y2={H} stroke="url(#seam)" strokeWidth={3} />
    {/* small tick marks along the split, like a sensor edge */}
    {Array.from({ length: 13 }, (_, i) => {
      const y = 140 + i * 66;
      return <line key={i} x1={seamX(y)} y1={y} x2={seamX(y) + (i % 3 === 0 ? 16 : 8)} y2={y} stroke="#FFF4DE" strokeWidth={2} opacity={0.6} />;
    })}
  </svg>
);

const Vignette: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse 78% 78% at 50% 50%, rgba(4,4,16,0) 58%, rgba(4,4,16,0.5) 100%)" }} />
);

// ─── the words ───────────────────────────────────────────────────────────────
/**
 * The text tells the same story as the picture: "cool" lines are plain visible-light lettering (chunky
 * indigo extrusion, white→lavender face, cyan rim); the "hot" word is seen through the heat camera
 * (heat-code face, white-hot core, bloom, honeycomb texture, scan lines, the HUD's lock brackets).
 * Variants render as separate frames of the composition.
 */
type Line = { text: string; hot?: boolean; size: number };
export const TEXTS: Line[][] = [
  [{ text: "THEY", size: 128 }, { text: "CAN'T", size: 128 }, { text: "HIDE", size: 200, hot: true }], // frame 0 — final
  [{ text: "WE SAW", size: 120 }, { text: "WHAT?", size: 170, hot: true }], // frame 1
  [{ text: "7 STARS", size: 118 }, { text: "TOO", size: 118 }, { text: "WARM", size: 164, hot: true }], // frame 2
];

const HEX_TILE = encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='42' height='72.75'><path d='M21 0 L42 12.12 L42 36.37 L21 48.5 L0 36.37 L0 12.12 Z M21 48.5 L21 72.75' fill='none' stroke='#000' stroke-opacity='0.2' stroke-width='3'/></svg>`,
);

const layer = (extra: React.CSSProperties): React.CSSProperties => ({ position: "absolute", left: 0, top: 0, whiteSpace: "nowrap", ...extra });

const Extrusion: React.FC<{ text: string; depth: number; from: string; to: string }> = ({ text, depth, from, to }) => (
  <>
    {/* soft cast shadow */}
    <span style={layer({ transform: `translate(${depth * 1.6 + 10}px, ${depth * 2.2 + 14}px)`, color: "#03020A", WebkitTextStroke: "26px #03020A", filter: "blur(10px)", opacity: 0.7 })}>{text}</span>
    {Array.from({ length: depth }, (_, k) => {
      const i = depth - k; // back to front
      const t = i / depth;
      return (
        <span key={i} style={layer({ transform: `translate(${i * 1.6}px, ${i * 2.2}px)`, color: mix(to, from, 1 - t), WebkitTextStroke: `18px ${mix(to, from, 1 - t)}` })}>
          {text}
        </span>
      );
    })}
  </>
);

const mix = (a: string, b: string, t: number) => {
  const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
  const c = [0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * Math.max(0, Math.min(1, t))));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
};

const CoolLine: React.FC<{ text: string; size: number }> = ({ text, size }) => (
  <div style={{ position: "relative", fontFamily: NUNITO, fontWeight: 900, fontSize: size, lineHeight: 0.9, letterSpacing: -1, whiteSpace: "nowrap" }}>
    <Extrusion text={text} depth={12} from="#3A2C8E" to="#0E0828" />
    {/* rim: dark outline + thin cyan edge light */}
    <span style={layer({ color: "#0E0828", WebkitTextStroke: "18px #0E0828" })}>{text}</span>
    <span style={layer({ color: "transparent", WebkitTextStroke: "5px #6FF0FF", opacity: 0.85, transform: "translate(-2px, -2px)" })}>{text}</span>
    {/* face */}
    <span style={{ position: "relative", backgroundImage: "linear-gradient(180deg, #FFFFFF 0%, #F4F0FF 45%, #C9BEFF 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>{text}</span>
  </div>
);

const HotLine: React.FC<{ text: string; size: number }> = ({ text, size }) => {
  const bracket = (sx: number, sy: number): React.CSSProperties => ({
    position: "absolute",
    width: 34,
    height: 34,
    [sx < 0 ? "left" : "right"]: -30,
    [sy < 0 ? "top" : "bottom"]: sy < 0 ? -6 : 2,
    borderColor: "#FFFFFF",
    borderStyle: "solid",
    borderWidth: `${sy < 0 ? 5 : 0}px ${sx > 0 ? 5 : 0}px ${sy > 0 ? 5 : 0}px ${sx < 0 ? 5 : 0}px`,
    borderRadius: 3,
    filter: "drop-shadow(0 0 6px rgba(255,200,140,0.9))",
  });
  return (
    <div style={{ position: "relative", marginTop: 14, fontFamily: NUNITO, fontWeight: 900, fontSize: size, lineHeight: 0.92, letterSpacing: -2, whiteSpace: "nowrap" }}>
      <Extrusion text={text} depth={14} from="#7A1660" to="#1A0420" />
      {/* heat bloom behind the word */}
      <span style={layer({ color: "#FF7A3A", WebkitTextStroke: "30px #FF6A3A", filter: "blur(26px)", opacity: 0.75 })}>{text}</span>
      <span style={layer({ color: "#2A0624", WebkitTextStroke: "18px #2A0624" })}>{text}</span>
      <span style={layer({ color: "transparent", WebkitTextStroke: "7px #F04E5A" })}>{text}</span>
      {/* face: the heat code, white-hot in the middle */}
      <span
        style={{
          position: "relative",
          backgroundImage: `radial-gradient(ellipse 60% 70% at 50% 48%, #FFFDF0 0%, ${HEAT_STOPS[6]} 30%, #FFD060 52%, ${HEAT_STOPS[5]} 74%, ${HEAT_STOPS[4]} 100%)`,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
          filter: "drop-shadow(0 0 10px rgba(255,190,110,0.85))",
        }}
      >
        {text}
      </span>
      {/* sensor texture: honeycomb + scan lines, clipped to the letters */}
      <span
        style={layer({
          backgroundImage: `url("data:image/svg+xml,${HEX_TILE}"), repeating-linear-gradient(180deg, rgba(0,0,0,0.07) 0px, rgba(0,0,0,0.07) 2px, rgba(0,0,0,0) 2px, rgba(0,0,0,0) 9px)`,
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          color: "transparent",
        })}
      >
        {text}
      </span>
      {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sy], i) => <div key={i} style={bracket(sx, sy)} />)}
    </div>
  );
};

const Words: React.FC<{ v: number }> = ({ v }) => {
  const lines = TEXTS[v] ?? TEXTS[0];
  return (
    <AbsoluteFill style={{ padding: `${[48, 78, 52][v] ?? 48}px 0 0 66px`, pointerEvents: "none" }}>
      <div style={{ transform: "rotate(-4deg)", transformOrigin: "0 0", display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
        {lines.map((l, i) => (l.hot ? <HotLine key={i} text={l.text} size={l.size} /> : <CoolLine key={i} text={l.text} size={l.size} />))}
      </div>
    </AbsoluteFill>
  );
};


export const WarmStarsThumbnail: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#060820" }}>
    <HeatDefs />
    <Backdrop id="v" />
    <Visible />
    <AbsoluteFill style={{ clipPath: irClip }}>
      <AbsoluteFill style={{ filter: "url(#heat)" }}>
        <Backdrop id="i" />
        <HeatSubject />
      </AbsoluteFill>
      <HeatHud />
    </AbsoluteFill>
    <Seam />
    <Vignette />
    <Words v={useCurrentFrame()} />
  </AbsoluteFill>
);
