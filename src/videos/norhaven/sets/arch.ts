/** Modern building parts as pure geometry (no browser code): used by the light baker and the film. Metres. */
import * as THREE from "three";
import { block, cyl, flat, lathe, merge, rnd, rod, tess, tube, uvBox, xf, type Piece, type V3 } from "../three/geo";

/** collects geometry by material */
export class Kit {
  out: Record<string, THREE.BufferGeometry[]> = {};
  /** box-mapped texture coordinates in metres; e = longest edge for stored light */
  add(m: string, g: THREE.BufferGeometry, e = 0, turn = false) { const u = uvBox(g, 0, 0, turn); (this.out[m] ??= []).push(flat(e ? tess(u, e) : u)); return this; }
  /** keeps the texture coordinates of the geometry */
  raw(m: string, g: THREE.BufferGeometry, e = 0) { (this.out[m] ??= []).push(flat(e ? tess(g, e) : g)); return this; }
  box(m: string, w: number, h: number, d: number, p: V3, e = 0, ry = 0, b = 0) { return this.add(m, xf(b ? block(w, h, d, b, 0, 0) : new THREE.BoxGeometry(w, h, d), p, [0, ry, 0]), e); }
  pieces(): Piece[] { return Object.entries(this.out).map(([mat, gs]) => ({ mat, geo: merge(gs) })); }
}
/** outline of a rounded rectangle, counter-clockwise from above, [x, z] with the length walked so far */
export function outline(w: number, d: number, r: number, seg = 4): { x: number; z: number; nx: number; nz: number; s: number }[] {
  const o: { x: number; z: number; nx: number; nz: number; s: number }[] = [], C = [[w / 2 - r, d / 2 - r, 0], [-w / 2 + r, d / 2 - r, 1], [-w / 2 + r, -d / 2 + r, 2], [w / 2 - r, -d / 2 + r, 3]]; let s = 0;
  const push = (x: number, z: number, nx: number, nz: number) => { const p = o[o.length - 1]; if (p) s += Math.hypot(x - p.x, z - p.z); o.push({ x, z, nx, nz, s }); };
  for (const [cx, cz, q] of C) for (let i = 0; i <= (r > 0.01 ? seg : 0); i++) { const a = (q + (r > 0.01 ? i / seg : 0.5)) * Math.PI / 2, nx = Math.cos(a), nz = Math.sin(a); if (r > 0.01) push(cx + nx * r, cz + nz * r, nx, nz); else { const a0 = q * Math.PI / 2, a1 = a0 + Math.PI / 2; push(cx, cz, Math.cos(a0), Math.sin(a0)); push(cx, cz, Math.cos(a1), Math.sin(a1)); } }
  const f = o[0]; push(f.x, f.z, f.nx, f.nz); return o;
}
/** outer wall between two heights: u = metres along the wall, v = metres above y0 */
export function wall(w: number, d: number, r: number, y0: number, y1: number, seg = 4, u0 = 0) {
  const o = outline(w, d, r, seg), pos: number[] = [], nor: number[] = [], uv: number[] = []; const L = o[o.length - 1].s, per = Math.max(1, Math.round(L / 3)) * 3 / L;
  for (let i = 0; i + 1 < o.length; i++) { const a = o[i], b = o[i + 1]; if (Math.hypot(a.x - b.x, a.z - b.z) < 1e-5) continue; const P = [[a, y0], [b, y1], [b, y0], [a, y0], [a, y1], [b, y1]] as const; for (const [q, y] of P) { pos.push(q.x, y, q.z); nor.push(q.nx, 0, q.nz); uv.push(u0 + (q === b ? b.s : a.s) * per, y - y0); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); return g;
}
/** flat slab with the same outline */
export function slab(w: number, d: number, r: number, y0: number, y1: number, seg = 4) {
  const o = outline(w, d, r, seg), pos: number[] = [], nor: number[] = []; for (let i = 0; i + 1 < o.length; i++) { const a = o[i], b = o[i + 1]; if (Math.hypot(a.x - b.x, a.z - b.z) < 1e-5) continue; pos.push(0, y1, 0, b.x, y1, b.z, a.x, y1, a.z, 0, y0, 0, a.x, y0, a.z, b.x, y0, b.z); nor.push(0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); return merge([g, wall(w, d, r, y0, y1, seg)]);
}
/** upright ring, for parapets and light strips */
export function ring(w: number, d: number, r: number, y0: number, y1: number, t: number, seg = 4) { return merge([wall(w, d, r, y0, y1, seg), flip(wall(w - 2 * t, d - 2 * t, Math.max(0.01, r - t), y0, y1, seg)), top(w, d, r, y1, t, seg)]); }
export const flip = (g: THREE.BufferGeometry) => { const p = g.attributes.position.array as Float32Array, n = g.attributes.normal.array as Float32Array, u = g.attributes.uv.array as Float32Array; for (let i = 0; i < p.length / 3; i += 3) { for (let k = 0; k < 3; k++) { const a = p[(i + 1) * 3 + k]; p[(i + 1) * 3 + k] = p[(i + 2) * 3 + k]; p[(i + 2) * 3 + k] = a; } for (let k = 0; k < 2; k++) { const a = u[(i + 1) * 2 + k]; u[(i + 1) * 2 + k] = u[(i + 2) * 2 + k]; u[(i + 2) * 2 + k] = a; } } for (let i = 0; i < n.length; i++) n[i] = -n[i]; return g; };
function top(w: number, d: number, r: number, y: number, t: number, seg: number) { const a = outline(w, d, r, seg), b = outline(w - 2 * t, d - 2 * t, Math.max(0.01, r - t), seg), pos: number[] = [], uv: number[] = []; for (let i = 0; i + 1 < a.length; i++) for (const q of [a[i], b[i + 1], a[i + 1], a[i], b[i], b[i + 1]]) { pos.push(q.x, y, q.z); uv.push(q.x, q.z); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); return g; }

/** the street lamp of Norhaven: slim mast, a bowed arm, a flat drop-shaped head. Foot at the origin, light 5.2 m up over +x */
export const lampPost = () => ({ mast: merge([lathe([[0.17, 0], [0.17, 0.05], [0.115, 0.09], [0.095, 0.5], [0.085, 0.9], [0.058, 1.0], [0.045, 4.4]], 14), tube([[0, 4.35, 0], [0.02, 5.0, 0], [0.22, 5.42, 0], [0.62, 5.5, 0]], 0.040, 14, 8), xf(new THREE.TorusGeometry(0.066, 0.012, 6, 16), [0, 1.0, 0], [Math.PI / 2, 0, 0]), xf(lathe([[0.02, 0.10], [0.10, 0.085], [0.27, 0.035], [0.31, 0.0], [0.29, -0.012]], 22), [0.66, 5.42, 0])]), bulb: xf(lathe([[0.285, 0], [0.26, -0.035], [0.15, -0.075], [0.001, -0.09]], 20), [0.66, 5.415, 0]) });
/** a bench of slats on two bent feet, 1.9 m wide, sitting towards +z */
export function bench(k: Kit, p: V3, ry: number) { const T = (g: THREE.BufferGeometry) => xf(g, p, [0, ry, 0]); for (let i = 0; i < 5; i++) k.add("wood", T(xf(block(1.9, 0.035, 0.085, 0.008, i, 0), [0, 0.45, -0.18 + i * 0.1])), 0.6, true); for (let i = 0; i < 4; i++) k.add("wood", T(xf(block(1.9, 0.085, 0.03, 0.008, i, 0), [0, 0.60 + i * 0.105, -0.27 - i * 0.022], [-0.2, 0, 0])), 0.6, true); for (const s of [-0.72, 0.72]) k.add("dark", T(merge([tube([[s, 0, 0.18], [s, 0.40, 0.16], [s, 0.425, -0.20], [s, 0.62, -0.29], [s, 1.0, -0.37]], 0.022, 18, 6), tube([[s, 0, -0.34], [s, 0.25, -0.26], [s, 0.42, -0.12]], 0.022, 8, 6)]))); }
/** round planter with a lip */
export const planter = (r: number, h: number) => lathe([[r * 0.80, 0], [r * 0.86, 0.03], [r, h * 0.85], [r * 1.05, h * 0.9], [r * 1.05, h], [r * 0.93, h], [r * 0.90, h * 0.86], [0, h * 0.86]], 30);
/** railing of thin bars from a to b */
export function railing(k: Kit, a: V3, b: V3, h = 1.05, m = "dark", step = 0.13) { const L = Math.hypot(b[0] - a[0], b[2] - a[2]), n = Math.round(L / step), P = (t: number, y: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + y, a[2] + (b[2] - a[2]) * t], g = [rod(P(0, h), P(1, h), 0.026, 8), rod(P(0, 0.1), P(1, 0.1), 0.014, 6)]; for (let i = 0; i <= n; i++) g.push(rod(P(i / n, 0.1), P(i / n, h), i % 10 === 0 ? 0.02 : 0.007, i % 10 === 0 ? 6 : 4)); k.add(m, merge(g)); }
/** a light chair, seat towards +z, and a cafe table */
export const chair = () => ({ shell: merge([xf(block(0.42, 0.022, 0.40, 0.009, 0, 0), [0, 0.45, 0]), xf(block(0.40, 0.34, 0.02, 0.009, 0, 0), [0, 0.68, -0.205], [-0.16, 0, 0])]), legs: merge([[-1, 1], [1, 1], [-1, -1], [1, -1]].map(([x, z]) => rod([x * 0.17, 0.44, z * 0.16], [x * 0.21, 0, z * 0.21], 0.011, 6)).concat([rod([-0.17, 0.44, -0.17], [-0.175, 0.60, -0.20], 0.011, 6), rod([0.17, 0.44, -0.17], [0.175, 0.60, -0.20], 0.011, 6)])) });
export const table = () => ({ top: lathe([[0, 0.735], [0.36, 0.735], [0.375, 0.745], [0.375, 0.752], [0.36, 0.762], [0, 0.762]], 40), leg: merge([lathe([[0.22, 0], [0.22, 0.012], [0.05, 0.03], [0.022, 0.06], [0.022, 0.70], [0.09, 0.735]], 20)]) });
/** the cup of Norhaven: small, round, with a loop handle; 9 cm high */
export const cup = () => merge([lathe([[0, 0.006], [0.020, 0.006], [0.024, 0], [0.027, 0.004], [0.036, 0.030], [0.041, 0.062], [0.0415, 0.086], [0.0395, 0.0875], [0.038, 0.085], [0.0375, 0.062], [0.032, 0.032], [0.022, 0.012], [0, 0.010]], 34), tube([[0.039, 0.070, 0], [0.058, 0.070, 0], [0.066, 0.050, 0], [0.056, 0.028, 0], [0.035, 0.026, 0]], 0.0048, 18, 8)]);
export { block, cyl, flat, lathe, merge, rnd, rod, tess, tube, uvBox, xf, THREE }; export type { Piece, V3 };
