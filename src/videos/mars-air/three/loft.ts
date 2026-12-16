/** Sculpting by cross-sections: a Body is a stack of superellipse rings; plates are raised skins that hug that body. */
import * as THREE from "three";

export interface Ring { y: number; w: number; d: number; /** front depth override */ f?: number; n?: number; x?: number; z?: number }
export type Body = (v: number, a: number, off?: number) => THREE.Vector3;

const cr = (p0: number, p1: number, p2: number, p3: number, t: number) =>
  0.5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t * t * t);

/** angle 0 = front (+z), positive towards +x */
export function body(rings: Ring[]): Body {
  const N = rings.length - 1;
  const at = (k: (r: Ring) => number, v: number) => {
    const x = Math.min(0.99999, Math.max(0, v)) * N, i = Math.floor(x), g = (j: number) => k(rings[Math.min(N, Math.max(0, j))]);
    return cr(g(i - 1), g(i), g(i + 1), g(i + 2), x - i);
  };
  return (v, a, off = 0) => {
    const w = Math.max(0.002, at((r) => r.w, v)) / 2, b = Math.max(0.002, at((r) => r.d, v)) / 2, f = Math.max(0.002, at((r) => r.f ?? r.d, v)) / 2, n = at((r) => r.n ?? 2.2, v);
    const s = Math.sin(a), c = Math.cos(a), dd = c > 0 ? f : b;
    const r = Math.pow(Math.pow(Math.abs(s) / w, n) + Math.pow(Math.abs(c) / dd, n), -1 / n) + off;
    return new THREE.Vector3(s * r + at((q) => q.x ?? 0, v), at((q) => q.y, v), c * r + at((q) => q.z ?? 0, v));
  };
}

function grid(nu: number, nv: number, fn: (u: number, v: number) => THREE.Vector3) {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const p = fn(i / nu, j / nv); pos.push(p.x, p.y, p.z); uv.push(i / nu, j / nv); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** the whole closed body surface */
export function skin(b: Body, nu = 40, nv = 28) {
  const g = grid(nu, nv, (u, v) => b(v, -Math.PI + u * Math.PI * 2));
  const n = g.attributes.normal as THREE.BufferAttribute;
  for (let j = 0; j <= nv; j++) {
    const a = j * (nu + 1), c = a + nu, m = new THREE.Vector3(n.getX(a) + n.getX(c), n.getY(a) + n.getY(c), n.getZ(a) + n.getZ(c)).normalize();
    n.setXYZ(a, m.x, m.y, m.z); n.setXYZ(c, m.x, m.y, m.z);
  }
  return g;
}

type Edge = number | ((t: number) => number);
export interface Plate {
  /** height range 0–1 of the body */
  v: [number, number];
  /** angular edges as functions of t (0 bottom – 1 top), or constants */
  l: Edge; r: Edge;
  /** thickness */
  t?: number;
  /** bend the bottom / top edges: added to v, by u in −1..1 */
  lo?: (u: number) => number; hi?: (u: number) => number;
  nu?: number; nv?: number; edge?: number;
}

/** raised armour plate with rounded edges, hugging `b` */
export function plateOn(b: Body, p: Plate) {
  const t0 = p.t ?? 0.014, nu = p.nu ?? 26, nv = p.nv ?? 26, e = p.edge ?? 0.06;
  const val = (k: Edge, t: number) => (typeof k === "number" ? k : k(t));
  // cluster samples at the rims so the rounded edge stays crisp
  const warp = (x: number, n: number) => {
    const i = Math.round(x * n);
    if (i === 0) return 0;
    if (i === n) return 1;
    if (i === 1) return 0.004;
    if (i === n - 1) return 0.996;
    if (i === 2) return e * 0.5;
    if (i === n - 2) return 1 - e * 0.5;
    return e + ((i - 3) / (n - 6)) * (1 - 2 * e);
  };
  const lift = (x: number) => { const k = Math.min(x, 1 - x); return k <= 0 ? -0.35 : k < 0.005 ? 0.62 : k < e * 0.75 ? 0.93 : 1; };
  return grid(nu, nv, (uu, vv) => {
    const u = warp(uu, nu), v = warp(vv, nv), U = u * 2 - 1;
    const v0 = p.v[0] + (p.lo?.(U) ?? 0), v1 = p.v[1] + (p.hi?.(U) ?? 0), V = v0 + (v1 - v0) * v;
    const a = val(p.l, v) + (val(p.r, v) - val(p.l, v)) * u;
    return b(V, a, t0 * Math.min(lift(u), lift(v)));
  });
}

/** mirrored copy for the other side of the body */
export const mirrorPlate = (p: Plate): Plate => {
  const neg = (k: Edge): Edge => (typeof k === "number" ? -k : (t: number) => -k(t));
  const { lo, hi } = p;
  return { ...p, l: neg(p.r), r: neg(p.l), lo: lo && ((u) => lo(-u)), hi: hi && ((u) => hi(-u)) };
};
