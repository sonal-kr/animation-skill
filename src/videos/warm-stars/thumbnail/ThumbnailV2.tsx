/**
 * Warm Stars thumbnail v2 (Dec 2026), concept 2, built to Sonal's reference set
 * (Desktop/reference image/thumbnail reference). What makes those references rich, and what this copies:
 *  - depth: soft nebula far back, ONE detailed lit subject in the middle, dark silhouettes in front;
 *  - real light: the subject is shaded as a 3D object (lit side, shadow side, hot rim), not flat cut-outs;
 *  - detail inside the subject (panel seams, plates, running lights, ships) instead of extra props;
 *  - bloom, light beams, film grain; short white ALL-CAPS headline across the top + red arrow.
 *
 * Subject: a Dyson sphere, a real 3D panelled globe around a trapped star. Light leaks through every
 * seam, a patch is still unbuilt and beams blast out of it, a mechanical ring with tiny ships circles it,
 * and the whole thing sits in an infrared heat haze. Tiny observatory + person in the foreground for scale.
 *
 * Render: STILL_SCALE=1 node scripts/stills.mjs WarmStars-Thumbnail-V2 out/stills/thumb-v2 0
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { loadFont } from "@remotion/google-fonts/Montserrat";

const { fontFamily: MONT } = loadFont("normal", { weights: ["800"], subsets: ["latin"] });

const NIGHT = "#08031A";
const C = { x: 1010, y: 650 };
const R = 335;

// ─── helpers ───────────────────────────────────────────────────────────────
const rnd = (seed: string) => {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return ((h >>> 0) % 100000) / 100000;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mixC = (a: string, b: string, t: number) => {
  const A = rgb(a);
  const B = rgb(b);
  const k = Math.max(0, Math.min(1, t));
  return `#${A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, "0")).join("")}`;
};
type V = [number, number, number];
type P = [number, number];
const TX = -0.42; // tilt: show the north half
const TZ = 0.22; // roll
const rot = (v: V): V => {
  const [x, y, z] = v;
  const y1 = y * Math.cos(TX) - z * Math.sin(TX);
  const z1 = y * Math.sin(TX) + z * Math.cos(TX);
  return [x * Math.cos(TZ) - y1 * Math.sin(TZ), x * Math.sin(TZ) + y1 * Math.cos(TZ), z1];
};
const sph = (lat: number, lon: number): V => [Math.cos(lat) * Math.sin(lon), -Math.sin(lat), Math.cos(lat) * Math.cos(lon)];
const scr = (v: V): P => [C.x + v[0] * R, C.y + v[1] * R];
const L = (() => {
  const l: V = [-0.55, -0.7, 0.5];
  const n = Math.hypot(...l);
  return l.map((q) => q / n) as V;
})();
const pts = (p: P[]) => p.map((q) => `${q[0].toFixed(1)},${q[1].toFixed(1)}`).join(" ");
const shrink = (p: P[], k: number): P[] => {
  const cx = p.reduce((s, q) => s + q[0], 0) / p.length;
  const cy = p.reduce((s, q) => s + q[1], 0) / p.length;
  return p.map((q) => [cx + (q[0] - cx) * k, cy + (q[1] - cy) * k]);
};

// ─── sphere: geodesic hex shell (Goldberg polyhedron), unfinished on one side ─
type Cell = { poly: P[]; n: V; c: P; size: number; f: number; key: string; state: "plate" | "frame" | "gone" };
const norm = (v: V): V => {
  const l = Math.hypot(v[0], v[1], v[2]);
  return [v[0] / l, v[1] / l, v[2] / l];
};
const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
/** The unfinished side (upper right, facing the viewer), in screen space. */
const OPEN_DIR = norm([0.6, -0.3, 0.74]);
const FREQ = 8;

const CELLS: Cell[] = (() => {
  const g = (1 + Math.sqrt(5)) / 2;
  const iv: V[] = (
    [
      [-1, g, 0], [1, g, 0], [-1, -g, 0], [1, -g, 0], [0, -1, g], [0, 1, g],
      [0, -1, -g], [0, 1, -g], [g, 0, -1], [g, 0, 1], [-g, 0, -1], [-g, 0, 1],
    ] as V[]
  ).map(norm);
  const faces = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ];
  const verts: V[] = [];
  const index = new Map<string, number>();
  const vid = (v: V) => {
    const k = v.map((q) => q.toFixed(4)).join(",");
    let i = index.get(k);
    if (i === undefined) {
      i = verts.length;
      verts.push(v);
      index.set(k, i);
    }
    return i;
  };
  const tris: number[][] = [];
  for (const [a, b, c] of faces) {
    const A = iv[a], B = iv[b], Cc = iv[c];
    const pt = (i: number, j: number) =>
      vid(norm([0, 1, 2].map((k) => A[k] + (B[k] - A[k]) * (i / FREQ) + (Cc[k] - A[k]) * (j / FREQ)) as V));
    for (let i = 0; i < FREQ; i++) {
      for (let j = 0; j < FREQ - i; j++) {
        tris.push([pt(i, j), pt(i + 1, j), pt(i, j + 1)]);
        if (j < FREQ - i - 1) tris.push([pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1)]);
      }
    }
  }
  const around: V[][] = verts.map(() => []);
  for (const t of tris) {
    const cen = norm([0, 1, 2].map((k) => (verts[t[0]][k] + verts[t[1]][k] + verts[t[2]][k]) / 3) as V);
    t.forEach((v) => around[v].push(cen));
  }
  const out: Cell[] = [];
  verts.forEach((v, vi) => {
    const n = rot(v);
    if (n[2] < 0.04) return;
    const e1 = norm(cross(v, Math.abs(v[1]) < 0.9 ? [0, 1, 0] : [1, 0, 0]));
    const e2 = cross(v, e1);
    const ring = around[vi].slice().sort((p, q) => Math.atan2(dot(p, e2), dot(p, e1)) - Math.atan2(dot(q, e2), dot(q, e1)));
    const poly = ring.map((p) => scr(rot(p)));
    const c = scr(n);
    const size = Math.max(...poly.map((q) => Math.hypot(q[0] - c[0], q[1] - c[1])));
    const key = String(vi);
    const f = dot(n, OPEN_DIR) + (rnd(`j${key}`) - 0.5) * 0.1;
    const r = rnd(`s${key}`);
    let state: Cell["state"] = "plate";
    if (f > 0.93) state = r < 0.8 ? "gone" : "frame";
    else if (f > 0.84) state = r < 0.35 ? "gone" : "frame";
    else if (f > 0.76) state = r < 0.55 ? "frame" : "plate";
    out.push({ poly, n, c, size, f, key, state });
  });
  return out;
})();
const OPEN_C: P = scr(OPEN_DIR);
const LIGHT2: P = [-0.6, -0.8];

const Plate: React.FC<{ c: Cell }> = ({ c }) => {
  const s = Math.max(0, dot(c.n, L));
  const rim = Math.pow(1 - c.n[2], 2.2);
  const v = rnd(`v${c.key}`);
  const solar = v < 0.38;
  let col = solar ? mixC("#120E3A", "#4B4FC8", Math.pow(s, 1.1)) : mixC("#170D34", v < 0.7 ? "#8475C4" : "#9D8FD6", Math.pow(s, 1.15) * (0.85 + v * 0.25));
  col = mixC(col, "#E0306A", rim * 0.7);
  const heat = Math.max(0, (c.f - 0.5) / 0.3);
  col = mixC(col, "#FF6A3A", heat * 0.55);
  const plate = shrink(c.poly, 0.92);
  const inner = shrink(c.poly, 0.6);
  const lit = plate.map((p, i) => {
    const q = plate[(i + 1) % plate.length];
    const mx = (p[0] + q[0]) / 2 - c.c[0];
    const my = (p[1] + q[1]) / 2 - c.c[1];
    const d = Math.hypot(mx, my) || 1;
    return { p, q, k: (mx / d) * LIGHT2[0] + (my / d) * LIGHT2[1] };
  });
  const light = rnd(`l${c.key}`) < 0.1 && c.n[2] > 0.3;
  return (
    <g>
      <polygon points={pts(plate)} fill={col} />
      <polygon points={pts(inner)} fill={solar ? "#8CA8FF" : "#FFFFFF"} opacity={(solar ? 0.08 : 0.05) + s * 0.08} />
      {solar && c.size > 18 && (
        <path
          d={`M${inner[0][0]},${inner[0][1]} L${inner[3 % inner.length][0]},${inner[3 % inner.length][1]} M${inner[1][0]},${inner[1][1]} L${inner[4 % inner.length][0]},${inner[4 % inner.length][1]}`}
          stroke="#8CFFF6"
          strokeWidth={1}
          opacity={0.25 + s * 0.3}
        />
      )}
      {lit.map((e, i) =>
        e.k > 0.35 ? <line key={i} x1={e.p[0]} y1={e.p[1]} x2={e.q[0]} y2={e.q[1]} stroke="#E4DAFF" strokeWidth={1.8} opacity={(0.2 + s * 0.5) * e.k} /> : null,
      )}
      {light && <circle cx={c.c[0]} cy={c.c[1]} r={10} fill="#1FF0E6" opacity={0.35} filter="url(#blur6)" />}
      {light && <circle cx={c.c[0]} cy={c.c[1]} r={3.2} fill="#8CFFF6" />}
    </g>
  );
};

const Frame: React.FC<{ c: Cell }> = ({ c }) => (
  <g>
    <polygon points={pts(c.poly)} fill="none" stroke="#1A1038" strokeWidth={6} strokeLinejoin="round" />
    <polygon points={pts(c.poly)} fill="none" stroke="#B9A6FF" strokeWidth={1.5} strokeLinejoin="round" opacity={0.55} transform="translate(-1 -1.5)" />
    {c.poly.map((p, i) => (
      <circle key={i} cx={p[0]} cy={p[1]} r={3.2} fill="#2A1C55" />
    ))}
  </g>
);

const Sphere: React.FC = () => (
  <g>
    {/* the trapped star: only seen through seams, the bare frame and the gaps */}
    <circle cx={C.x} cy={C.y} r={R} fill="url(#coreG)" />
    <g clipPath="url(#sphereClip)">
      {/* boiling star surface: granulation cells + dark lanes */}
      {new Array(90).fill(0).map((_, i) => {
        const a = rnd(`ga${i}`) * Math.PI * 2;
        const d = Math.sqrt(rnd(`gd${i}`)) * R * 0.95;
        const x = OPEN_C[0] + Math.cos(a) * d;
        const y = OPEN_C[1] + Math.sin(a) * d;
        return <polygon key={i} points={hexPts(x, y, 14 + rnd(`gr${i}`) * 24)} transform={`rotate(${rnd(`gt${i}`) * 60} ${x} ${y})`} fill={i % 3 ? "#FF8A2A" : "#E8452E"} opacity={0.38} filter="url(#blur4)" />;
      })}
      {new Array(40).fill(0).map((_, i) => {
        const a = rnd(`ha${i}`) * Math.PI * 2;
        const d = Math.sqrt(rnd(`hd${i}`)) * R * 0.8;
        return <circle key={i} cx={OPEN_C[0] + Math.cos(a) * d} cy={OPEN_C[1] + Math.sin(a) * d} r={8 + rnd(`hr${i}`) * 14} fill="#FFF3B0" opacity={0.55} filter="url(#blur4)" />;
      })}
      <circle cx={OPEN_C[0]} cy={OPEN_C[1]} r={R * 0.45} fill="#FFF6D0" opacity={0.45} filter="url(#blur60)" style={{ mixBlendMode: "screen" }} />
    </g>
    {CELLS.filter((c) => c.state === "plate").map((c) => (
      <Plate key={c.key} c={c} />
    ))}
    {CELLS.filter((c) => c.state === "frame").map((c) => (
      <Frame key={c.key} c={c} />
    ))}
    {/* hot limb */}
    <circle cx={C.x} cy={C.y} r={R} fill="none" stroke="#FF3D7F" strokeWidth={26} opacity={0.6} filter="url(#blur10)" />
    <circle cx={C.x} cy={C.y} r={R - 1} fill="none" stroke="#FFB27A" strokeWidth={3} opacity={0.75} />
  </g>
);

/** Light pouring out of the unfinished side: one bloom + a fan of shafts. */
const Leaks: React.FC = () => {
  const base = Math.atan2(OPEN_DIR[1], OPEN_DIR[0]);
  const shafts = new Array(9).fill(0).map((_, i) => {
    const a = base + (i - 4) * 0.17 + (rnd(`ba${i}`) - 0.5) * 0.08;
    const len = 520 + rnd(`bl${i}`) * 420;
    const w0 = 18 + rnd(`bw${i}`) * 30;
    const w1 = w0 * (2.6 + rnd(`bx${i}`) * 2);
    const ux = Math.cos(a);
    const uy = Math.sin(a);
    const o: P = [OPEN_C[0] + ux * R * 0.25, OPEN_C[1] + uy * R * 0.25];
    const end: P = [o[0] + ux * len, o[1] + uy * len];
    const poly: P[] = [
      [o[0] - uy * w0, o[1] + ux * w0],
      [o[0] + uy * w0, o[1] - ux * w0],
      [end[0] + uy * w1, end[1] - ux * w1],
      [end[0] - uy * w1, end[1] + ux * w1],
    ];
    return { poly, o, end, op: 0.35 + rnd(`bo${i}`) * 0.4 };
  });
  return (
    <g style={{ mixBlendMode: "screen" }}>
      <defs>
        {shafts.map((s, i) => (
          <linearGradient key={i} id={`shaft${i}`} x1={s.o[0]} y1={s.o[1]} x2={s.end[0]} y2={s.end[1]} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#FFF4CC" stopOpacity={s.op} />
            <stop offset="0.4" stopColor="#FFB83D" stopOpacity={s.op * 0.45} />
            <stop offset="1" stopColor="#FF5E3A" stopOpacity={0} />
          </linearGradient>
        ))}
      </defs>
      {shafts.map((s, i) => (
        <polygon key={i} points={pts(s.poly)} fill={`url(#shaft${i})`} />
      ))}
      <circle cx={OPEN_C[0]} cy={OPEN_C[1]} r={170} fill="#FFE7A0" opacity={0.45} filter="url(#blur60)" />
    </g>
  );
};

/** Builder ships at the edge of the unfinished side: hauling plates, tractor beams, welding sparks. */
const Builders: React.FC = () => {
  const edge = CELLS.filter((c) => c.state !== "gone" && c.f > 0.66 && c.f < 0.8 && c.n[2] > 0.25)
    .filter((c) => rnd(`b${c.key}`) < 0.32)
    .filter((c) => c.c[1] > 330 && !(c.c[1] > 700 && c.c[0] > 1150))
    .slice(0, 6);
  return (
    <g>
      {edge.map((c, i) => {
        const d = Math.hypot(c.n[0], c.n[1]) || 1;
        const off = 45 + rnd(`bo${c.key}`) * 45;
        const sx = c.c[0] + (c.n[0] / d) * off + (rnd(`bx${c.key}`) - 0.5) * 40;
        const sy = c.c[1] + (c.n[1] / d) * off - 20;
        const s = 0.9 + rnd(`bs${c.key}`) * 0.5;
        return (
          <g key={c.key}>
            <line x1={sx} y1={sy + 8} x2={c.c[0]} y2={c.c[1]} stroke="#8CFFF6" strokeWidth={3} opacity={0.5} />
            <line x1={sx} y1={sy + 8} x2={c.c[0]} y2={c.c[1]} stroke="#1FF0E6" strokeWidth={10} opacity={0.18} filter="url(#blur4)" />
            {/* spark where it welds */}
            <circle cx={c.c[0]} cy={c.c[1]} r={12} fill="#FFF6D0" opacity={0.7} filter="url(#blur4)" />
            <path d={`M${c.c[0] - 9},${c.c[1]} L${c.c[0] + 9},${c.c[1]} M${c.c[0]},${c.c[1] - 9} L${c.c[0]},${c.c[1] + 9}`} stroke="#FFFFFF" strokeWidth={2} />
            <g transform={`translate(${sx} ${sy}) scale(${s})`}>
              {i % 2 === 0 && <polygon points={hexPts(0, 22, 13)} fill="#6F64B8" stroke="#D8D0FF" strokeWidth={1.5} />}
              <path d="M-20,-4 L-8,-12 L12,-12 L22,-2 L12,6 L-12,6 Z" fill="#D8D0FF" />
              <path d="M-20,-4 L22,-2 L12,6 L-12,6 Z" fill="#7C6BC8" />
              <rect x={-2} y={-10} width={10} height={5} rx={2} fill="#8CFFF6" />
              <circle cx={-22} cy={-3} r={5} fill="#FFB83D" />
              <circle cx={-22} cy={-3} r={11} fill="#FF7A0A" opacity={0.45} filter="url(#blur4)" />
            </g>
          </g>
        );
      })}
    </g>
  );
};
const hexPts = (x: number, y: number, r: number) =>
  new Array(6)
    .fill(0)
    .map((_, i) => `${(x + Math.cos((i * Math.PI) / 3) * r).toFixed(1)},${(y + Math.sin((i * Math.PI) / 3) * r).toFixed(1)}`)
    .join(" ");

// ─── ring + ships ──────────────────────────────────────────────────────────
const RING = { rx: 640, ry: 128, tilt: -13 };
const ringPt = (t: number): P => {
  const a = (RING.tilt * Math.PI) / 180;
  const x = Math.cos(t) * RING.rx;
  const y = Math.sin(t) * RING.ry;
  return [C.x + x * Math.cos(a) - y * Math.sin(a), C.y + x * Math.sin(a) + y * Math.cos(a)];
};
const Ring: React.FC<{ half: "back" | "front" }> = ({ half }) => {
  const d = half === "front" ? `M${RING.rx},0 A${RING.rx},${RING.ry} 0 0 1 ${-RING.rx},0` : `M${-RING.rx},0 A${RING.rx},${RING.ry} 0 0 1 ${RING.rx},0`;
  const lights = new Array(26).fill(0).map((_, i) => (half === "front" ? 0.06 : Math.PI + 0.06) + (i / 26) * (Math.PI - 0.12));
  return (
    <g opacity={half === "back" ? 0.75 : 1}>
      <g transform={`translate(${C.x} ${C.y}) rotate(${RING.tilt})`}>
        <path d={d} stroke="#FF3D7F" strokeWidth={70} fill="none" opacity={0.22} filter="url(#blur10)" />
        <path d={d} stroke="#140B2E" strokeWidth={46} fill="none" />
        <path d={d} stroke={half === "front" ? "#3A2A72" : "#24184A"} strokeWidth={30} fill="none" transform="translate(0 -6)" />
        <path d={d} stroke="#120A28" strokeWidth={46} fill="none" strokeDasharray="5 46" />
        <path d={d} stroke="#C6B6FF" strokeWidth={3} fill="none" opacity={half === "front" ? 0.7 : 0.35} transform="translate(0 -20)" />
        <path d={d} stroke="#FF9F6B" strokeWidth={3} fill="none" opacity={0.55} transform="translate(0 20)" />
      </g>
      {lights.map((t, i) => {
        const [x, y] = ringPt(t);
        const c = i % 3 === 0 ? "#FFB83D" : "#8CFFF6";
        return (
          <g key={i}>
            <circle cx={x} cy={y - 4} r={9} fill={c} opacity={0.45} filter="url(#blur6)" />
            <circle cx={x} cy={y - 4} r={3} fill={c} />
          </g>
        );
      })}
    </g>
  );
};

const Ships: React.FC<{ front: boolean }> = ({ front }) => (
  <g>
    {new Array(46).fill(0).map((_, i) => {
      const t = rnd(`st${i}`) * Math.PI * 2;
      const isFront = Math.sin(t) > 0;
      if (isFront !== front) return null;
      const [bx, by] = ringPt(t);
      const off = (rnd(`so${i}`) - 0.5) * 150;
      const x = bx + (rnd(`sx${i}`) - 0.5) * 60;
      const y = by + off;
      const s = 0.6 + rnd(`ss${i}`) * 0.8 + (front ? 0.3 : 0);
      const dir = Math.cos(t) > 0 ? -1 : 1; // travel along the ring
      return (
        <g key={i} transform={`translate(${x} ${y}) scale(${s * dir} ${s})`} opacity={front ? 1 : 0.6}>
          <path d="M14,0 L-2,0" stroke="#1FF0E6" strokeWidth={8} opacity={0.5} filter="url(#blur4)" />
          <path d="M-16,-5 L6,-6 L14,0 L6,6 L-16,5 Z" fill="#D8D0FF" />
          <path d="M-16,1 L6,1 L14,0 L6,6 L-16,5 Z" fill="#7C6BC8" />
          <circle cx={16} cy={0} r={4} fill="#8CFFF6" />
        </g>
      );
    })}
  </g>
);

// ─── backdrop + foreground ─────────────────────────────────────────────────
const Heat: React.FC = () => (
  <g>
    <circle cx={C.x} cy={C.y} r={R * 2.3} fill="url(#heatG)" />
    {[0, 1, 2, 3].map((k) => {
      const r0 = R * (1.16 + k * 0.15);
      const d =
        new Array(181)
          .fill(0)
          .map((_, i) => {
            const a = (i / 180) * Math.PI * 2;
            const r = r0 + Math.sin(a * 16 + k * 1.7) * 7;
            return `${i ? "L" : "M"}${(C.x + Math.cos(a) * r).toFixed(1)},${(C.y + Math.sin(a) * r).toFixed(1)}`;
          })
          .join(" ") + "Z";
      return <path key={k} d={d} stroke="#FF4F7A" strokeWidth={3} fill="none" opacity={0.3 - k * 0.06} />;
    })}
  </g>
);

const Sky: React.FC = () => (
  <g>
    <rect width={1920} height={1080} fill="url(#skyG)" />
    <g filter="url(#blur60)">
      <ellipse cx={1480} cy={360} rx={420} ry={260} fill="#A10C6A" opacity={0.55} />
      <ellipse cx={1700} cy={620} rx={300} ry={240} fill="#5A1AA8" opacity={0.6} />
      <ellipse cx={360} cy={720} rx={460} ry={300} fill="#1E3AB8" opacity={0.5} />
      <ellipse cx={520} cy={380} rx={320} ry={200} fill="#4A1890" opacity={0.55} />
      <ellipse cx={1010} cy={640} rx={620} ry={420} fill="#6A1FB0" opacity={0.45} />
    </g>
    {new Array(230).fill(0).map((_, i) => {
      const x = rnd(`x${i}`) * 1920;
      const y = rnd(`y${i}`) * 1000;
      const r = 0.8 + Math.pow(rnd(`r${i}`), 3) * 3.6;
      const c = ["#FFFFFF", "#BFEFFF", "#FFC8E4", "#D8C4FF"][i % 4];
      return <circle key={i} cx={x} cy={y} r={r} fill={c} opacity={0.35 + rnd(`o${i}`) * 0.65} />;
    })}
    {[
      [180, 470, 20, "#8CFFF6"],
      [1780, 860, 24, "#FFC2DE"],
      [1610, 250, 16, "#FFE6A0"],
      [330, 860, 14, "#FFFFFF"],
    ].map(([x, y, s, c], i) => (
      <g key={i}>
        <circle cx={x as number} cy={y as number} r={(s as number) * 0.9} fill={c as string} opacity={0.35} filter="url(#blur6)" />
        <path
          d={`M${x},${(y as number) - (s as number)} Q${x},${y} ${(x as number) + (s as number)},${y} Q${x},${y} ${x},${(y as number) + (s as number)} Q${x},${y} ${(x as number) - (s as number)},${y} Q${x},${y} ${x},${(y as number) - (s as number)}Z`}
          fill={c as string}
        />
      </g>
    ))}
  </g>
);

const Foreground: React.FC = () => (
  <g>
    <path d="M0,1080 L0,978 C180,950 360,936 560,958 C760,982 920,1012 1120,1004 C1360,994 1600,944 1920,962 L1920,1080Z" fill={NIGHT} />
    <path d="M0,978 C180,950 360,936 560,958 C760,982 920,1012 1120,1004 C1360,994 1600,944 1920,962" stroke="#8E5CFF" strokeWidth={3} fill="none" opacity={0.65} />
    {/* observatory, slit open toward the sphere */}
    <g>
      <rect x={232} y={948} width={110} height={44} fill={NIGHT} />
      <path d="M226,950 A61,61 0 0 1 348,950 Z" fill={NIGHT} />
      <path d="M226,950 A61,61 0 0 1 348,950" stroke="#8E5CFF" strokeWidth={3} fill="none" opacity={0.7} />
      <path d="M296,900 L312,893 L322,948 L304,948 Z" fill="#FFB83D" opacity={0.9} />
      <circle cx={308} cy={924} r={26} fill="#FFB83D" opacity={0.35} filter="url(#blur10)" />
    </g>
    {/* a tiny person looking up */}
    <g transform="translate(420 944)">
      <circle cx={0} cy={-36} r={8} fill={NIGHT} stroke="#8E5CFF" strokeWidth={2} />
      <path d="M-8,-26 L8,-26 L10,0 L-10,0 Z" fill={NIGHT} stroke="#8E5CFF" strokeWidth={2} strokeLinejoin="round" />
      <path d="M8,-22 L22,-40" stroke={NIGHT} strokeWidth={5} strokeLinecap="round" />
      <path d="M8,-22 L22,-40" stroke="#8E5CFF" strokeWidth={1.5} strokeLinecap="round" opacity={0.7} />
    </g>
    {/* radio dish on the right */}
    <g transform="translate(1660 952)">
      <path d="M-6,0 L6,0 L4,-46 L-4,-46 Z" fill={NIGHT} />
      <path d="M-62,-78 Q-10,-10 54,-52 Z" fill={NIGHT} stroke="#8E5CFF" strokeWidth={3} strokeLinejoin="round" transform="rotate(-24 0 -50)" />
      <path d="M-4,-58 L-30,-100" stroke="#8E5CFF" strokeWidth={2} opacity={0.6} />
    </g>
  </g>
);

const Arrow: React.FC = () => (
  <g style={{ filter: "drop-shadow(0 6px 12px rgba(8,3,26,0.7))" }}>
    <path d="M1745,255 C1745,340 1650,390 1515,405" stroke="#F0262E" strokeWidth={34} strokeLinecap="round" fill="none" />
    <path d="M1406,417 L1508,345 L1522,465 Z" fill="#F0262E" />
  </g>
);

const HEAD = { text: "WE FOUND 7", size: 236, baseline: 212 };

export const WarmStarsThumbnailV2: React.FC = () => (
  <AbsoluteFill style={{ background: NIGHT }}>
    <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      <defs>
        <radialGradient id="skyG" cx={C.x} cy={C.y} r="1200" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#3A1478" />
          <stop offset="0.5" stopColor="#1A0A40" />
          <stop offset="1" stopColor={NIGHT} />
        </radialGradient>
        <radialGradient id="heatG">
          <stop offset="0.38" stopColor="#FF5E3A" stopOpacity={0.75} />
          <stop offset="0.55" stopColor="#E0306A" stopOpacity={0.4} />
          <stop offset="0.8" stopColor="#8A1080" stopOpacity={0.15} />
          <stop offset="1" stopColor="#8A1080" stopOpacity={0} />
        </radialGradient>
        <radialGradient id="coreG" cx="0.45" cy="0.42" r="0.6">
          <stop offset="0" stopColor="#FFFBE6" />
          <stop offset="0.4" stopColor="#FFD36B" />
          <stop offset="0.8" stopColor="#FF7A2A" />
          <stop offset="1" stopColor="#F0306A" />
        </radialGradient>
        <radialGradient id="vignette" cx="960" cy="600" r="1150" gradientUnits="userSpaceOnUse">
          <stop offset="0.55" stopColor={NIGHT} stopOpacity={0} />
          <stop offset="1" stopColor={NIGHT} stopOpacity={0.75} />
        </radialGradient>
        <linearGradient id="topShade" x1="0" y1="0" x2="0" y2="330" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor={NIGHT} stopOpacity={0.85} />
          <stop offset="1" stopColor={NIGHT} stopOpacity={0} />
        </linearGradient>
        {[4, 6, 10, 14, 60].map((s) => (
          <filter key={s} id={`blur${s}`} x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation={s} />
          </filter>
        ))}
        <clipPath id="sphereClip">
          <circle cx={C.x} cy={C.y} r={R} />
        </clipPath>
        <filter id="grain" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={7} />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>

      <Sky />
      <Heat />
      <Ring half="back" />
      <Ships front={false} />
      <Sphere />
      <Leaks />
      <Builders />
      <Ring half="front" />
      <Ships front />
      <Foreground />
      <rect width={1920} height={1080} fill="url(#vignette)" />
      <rect width={1920} height={330} fill="url(#topShade)" />
      <Arrow />
      <text x={960} y={HEAD.baseline} textAnchor="middle" fontFamily={MONT} fontWeight={800} fontSize={HEAD.size} fill="#FFFFFF" style={{ filter: "drop-shadow(0 8px 18px rgba(8,3,26,0.75))" }}>
        {HEAD.text}
      </text>
      <rect width={1920} height={1080} filter="url(#grain)" opacity={0.07} style={{ mixBlendMode: "overlay" }} />
    </svg>
  </AbsoluteFill>
);
