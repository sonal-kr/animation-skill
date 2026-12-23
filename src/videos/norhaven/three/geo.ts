/** Geometry helpers without any browser code, so the light baker (Node) and the film build exactly the same set. All sizes in metres. */
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const smooth = (a: number, b: number, x: number) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
/** repeatable random number 0 to 1 */
export const rnd = (s: number, t = 0) => { let h = Math.imul(Math.round(s * 1009) ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(Math.round(t * 911) + 0x7f4a7c15, 0xc2b2ae35); h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); h ^= h >>> 12; h = Math.imul(h, 0x297a2d39); h ^= h >>> 15; return (h >>> 0) / 4294967296; };
const h3 = (x: number, y: number, z: number) => rnd(x * 7.13 + y * 157.31, z * 3.77 + y * 11.7);
export const noise3 = (x: number, y: number, z: number) => {
  const a = Math.floor(x), b = Math.floor(y), c = Math.floor(z), f = (t: number) => t * t * (3 - 2 * t), u = f(x - a), v = f(y - b), w = f(z - c), L = lerp;
  return L(L(L(h3(a, b, c), h3(a + 1, b, c), u), L(h3(a, b + 1, c), h3(a + 1, b + 1, c), u), v), L(L(h3(a, b, c + 1), h3(a + 1, b, c + 1), u), L(h3(a, b + 1, c + 1), h3(a + 1, b + 1, c + 1), u), v), w);
};
export const fbm3 = (x: number, y: number, z: number, o = 4) => { let s = 0, a = 0.5; for (let i = 0; i < o; i++) { s += a * noise3(x, y, z); x = x * 2.03 + 7.1; y = y * 2.03 + 3.7; z = z * 2.03 + 11.3; a *= 0.5; } return s; };

/** the set as data: one entry per material */
export interface Piece { mat: string; geo: THREE.BufferGeometry }
export const xf = (g: THREE.BufferGeometry, p: V3 = [0, 0, 0], r: V3 = [0, 0, 0], s: V3 | number = 1) => g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), typeof s === "number" ? new THREE.Vector3(s, s, s) : new THREE.Vector3(...s)));
/** plain attributes only, no index: ready to merge */
export function flat(g: THREE.BufferGeometry) {
  const n = g.index ? g.toNonIndexed() : g; if (!n.attributes.normal) n.computeVertexNormals(); if (!n.attributes.uv) n.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(n.attributes.position.count * 2), 2));
  for (const k of Object.keys(n.attributes)) if (!["position", "normal", "uv"].includes(k)) n.deleteAttribute(k); n.morphAttributes = {}; n.clearGroups(); return n;
}
export const merge = (gs: THREE.BufferGeometry[]) => mergeGeometries(gs.map(flat), false)!;
/** box projection: texture coordinates in metres from the face direction */
export function uvBox(g0: THREE.BufferGeometry, ox = 0, oy = 0, turn = false) {
  const g = flat(g0), p = g.attributes.position, uv = g.attributes.uv as THREE.BufferAttribute, a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(), n = new THREE.Vector3();
  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2); n.copy(b).sub(a).cross(c.clone().sub(a)); const x = Math.abs(n.x), y = Math.abs(n.y), z = Math.abs(n.z);
    [a, b, c].forEach((v, k) => { let s = y >= x && y >= z ? v.x : x > z ? v.z : v.x, t = y >= x && y >= z ? v.z : v.y; if (turn) [s, t] = [t, s]; uv.setXY(i + k, s + ox, t + oy); });
  }
  return g;
}
/** split triangles until no edge is longer than `max`: light is stored per corner, so big walls need corners */
export function tess(g0: THREE.BufferGeometry, max: number | ((x: number, y: number, z: number) => number), passes = 7) {
  let g = flat(g0); const lim = typeof max === "number" ? () => max : max;
  for (let k = 0; k < passes; k++) {
    const P = g.attributes.position.array, N = g.attributes.normal.array, T = g.attributes.uv.array, op: number[] = [], on: number[] = [], ot: number[] = []; let split = 0;
    const get = (i: number) => [P[i * 3], P[i * 3 + 1], P[i * 3 + 2], N[i * 3], N[i * 3 + 1], N[i * 3 + 2], T[i * 2], T[i * 2 + 1]], mid = (a: number[], b: number[]) => a.map((v, i) => (v + b[i]) / 2), long = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) > lim((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    const out = (...v: number[][]) => { for (const q of v) { op.push(q[0], q[1], q[2]); const l = Math.hypot(q[3], q[4], q[5]) || 1; on.push(q[3] / l, q[4] / l, q[5] / l); ot.push(q[6], q[7]); } };
    for (let i = 0; i < P.length / 3; i += 3) {
      let [a, b, c] = [get(i), get(i + 1), get(i + 2)], e = [long(a, b), long(b, c), long(c, a)]; const n = +e[0] + +e[1] + +e[2]; if (!n) { out(a, b, c); continue; } split++;
      if (n === 3) { const x = mid(a, b), y = mid(b, c), z = mid(c, a); out(a, x, z, x, b, y, z, y, c, x, y, z); continue; }
      while (n === 1 ? !e[0] : e[2]) { [a, b, c] = [b, c, a]; e = [e[1], e[2], e[0]]; }
      const x = mid(a, b); if (n === 1) out(a, x, c, x, b, c); else { const y = mid(b, c); out(x, b, y, a, x, y, a, y, c); }
    }
    g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(op, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(on, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(ot, 2)); if (!split) break;
  }
  return g;
}
/** bevelled block, slightly irregular so no two stones match */
export function block(w: number, h: number, d: number, b = 0.03, seed = 0, rough = 0.012) {
  const s = new THREE.Shape(); s.moveTo(-w / 2 + b, -h / 2 + b); s.lineTo(w / 2 - b, -h / 2 + b); s.lineTo(w / 2 - b, h / 2 - b); s.lineTo(-w / 2 + b, h / 2 - b);
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(0.002, d - 2 * b), bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 1 }); g.translate(0, 0, -d / 2 + b);
  if (rough) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), q = (k: number) => (h3(Math.round(x * 60) + seed * 13, Math.round(y * 60) + k * 31, Math.round(z * 60)) - 0.5) * 2 * rough; p.setXYZ(i, x + q(1), y + q(2), z + q(3)); } g.computeVertexNormals(); }
  return g;
}
export const cyl = (r0: number, r1: number, h: number, seg = 10, open = false) => new THREE.CylinderGeometry(r0, r1, h, seg, 1, open);
export const lathe = (pts: [number, number][], seg = 32) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(Math.max(0.0001, x), y)), seg);
export const curve = (pts: V3[], closed = false, t = 0.5) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), closed, "catmullrom", t);
export const tube = (pts: V3[], r: number, seg = 32, rad = 8, closed = false) => new THREE.TubeGeometry(curve(pts, closed), seg, r, rad, closed);
/** straight rod between two points */
export function rod(a: V3, b: V3, r: number, seg = 6, r2 = r) { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), g = new THREE.CylinderGeometry(r2, r, d.length(), seg, 1); g.applyMatrix4(new THREE.Matrix4().compose(A.add(B).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()), new THREE.Vector3(1, 1, 1))); return g; }
/** tube whose radius follows r(t), with optional cross-section squash; carries axis and birth for growing plants */
export function taper(c: THREE.Curve<THREE.Vector3>, r: (t: number) => number, seg = 24, rad = 8, o: { b0?: number; b1?: number; uvK?: number; bump?: number; seed?: number } = {}) {
  const F = c.computeFrenetFrames(seg, false), pos: number[] = [], nor: number[] = [], uv: number[] = [], ax: number[] = [], bi: number[] = [], idx: number[] = [], P = new THREE.Vector3(), n = new THREE.Vector3(), L = c.getLength(), b0 = o.b0 ?? 0, b1 = o.b1 ?? 1;
  for (let i = 0; i <= seg; i++) { const t = i / seg; c.getPointAt(t, P); const R = r(t);
    for (let j = 0; j <= rad; j++) { const a = (j / rad) * Math.PI * 2, jj = j % rad, k = 1 + (o.bump ?? 0) * (rnd(jj + 1, i * 0.37 + (o.seed ?? 0)) - 0.5) * 2; n.copy(F.normals[i]).multiplyScalar(Math.cos(a)).addScaledVector(F.binormals[i], Math.sin(a)); pos.push(P.x + n.x * R * k, P.y + n.y * R * k, P.z + n.z * R * k); nor.push(n.x, n.y, n.z); uv.push((j / rad) * Math.max(1, Math.round(Math.PI * 2 * r(0) * (o.uvK ?? 1))) / (o.uvK ?? 1), t * L); ax.push(P.x, P.y, P.z); bi.push(b0 + (b1 - b0) * t); } }
  for (let i = 0; i < seg; i++) for (let j = 0; j < rad; j++) { const a = i * (rad + 1) + j, b = a + 1, d = a + rad + 1, e = d + 1; idx.push(a, b, d, b, e, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("axis", new THREE.Float32BufferAttribute(ax, 3)); g.setAttribute("birth", new THREE.Float32BufferAttribute(bi, 1)); g.setIndex(idx); if (o.bump) g.computeVertexNormals(); return g;
}
export const mergeRaw = (gs: THREE.BufferGeometry[]) => mergeGeometries(gs, false)!;
/** grid surface from a function of u, v (0 to 1) */
export function surf(nu: number, nv: number, fn: (u: number, v: number) => V3, uvs?: (u: number, v: number) => [number, number]) {
  const pos: number[] = [], uv: number[] = [], idx: number[] = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { pos.push(...fn(i / nu, j / nv)); uv.push(...(uvs ? uvs(i / nu, j / nv) : [i / nu, j / nv])); }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
