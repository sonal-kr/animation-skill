/** Digital clay: shapes described as distance fields, blended softly, then turned into meshes. Runs offline in Node. */
import fs from "fs";
import { fbm3, noise3 } from "../../../src/videos/mercy/three/geo";
export type V = [number, number, number]; export type S = (x: number, y: number, z: number) => number;
export const len = Math.hypot, cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x)), sm = (a: number, b: number, x: number) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); }, mix = (a: number, b: number, k: number) => a + (b - a) * k;
export const U = (a: number, b: number, k: number) => { if (k <= 0) return Math.min(a, b); const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
export const D = (a: number, b: number, k: number) => -U(-a, b, k); export const I = (a: number, b: number, k: number) => -U(-a, -b, k);
export const ell = (x: number, y: number, z: number, c: V, r: V) => { const a = (x - c[0]) / r[0], b = (y - c[1]) / r[1], d = (z - c[2]) / r[2], k0 = len(a, b, d), k1 = len(a / r[0], b / r[1], d / r[2]); return k1 < 1e-9 ? -Math.min(...r) : (k0 * (k0 - 1)) / k1; };
export const sph = (x: number, y: number, z: number, c: V, r: number) => len(x - c[0], y - c[1], z - c[2]) - r;
/** capsule with two radii */
export const cap = (x: number, y: number, z: number, a: V, b: V, r0: number, r1 = r0) => { const p0 = x - a[0], p1 = y - a[1], p2 = z - a[2], b0 = b[0] - a[0], b1 = b[1] - a[1], b2 = b[2] - a[2], h = cl((p0 * b0 + p1 * b1 + p2 * b2) / (b0 * b0 + b1 * b1 + b2 * b2)); return len(p0 - b0 * h, p1 - b1 * h, p2 - b2 * h) - (r0 + (r1 - r0) * h); };
export const chain = (x: number, y: number, z: number, p: V[], r: number[], k = 0.02) => { let d = 1e9; for (let i = 0; i + 1 < p.length; i++) d = U(d, cap(x, y, z, p[i], p[i + 1], r[i], r[i + 1]), k); return d; };
export const box = (x: number, y: number, z: number, c: V, h: V, r: number) => { const a = Math.abs(x - c[0]) - h[0] + r, b = Math.abs(y - c[1]) - h[1] + r, d = Math.abs(z - c[2]) - h[2] + r; return len(Math.max(a, 0), Math.max(b, 0), Math.max(d, 0)) + Math.min(Math.max(a, b, d), 0) - r; };
export const rot = (x: number, y: number, a: number): [number, number] => { const c = Math.cos(a), s = Math.sin(a); return [x * c - y * s, x * s + y * c]; };
export { noise3, fbm3 };

export interface Mesh { pos: number[]; nor: number[]; col: number[]; w: number[]; uv: number[]; idx: number[] }
/** surface nets on a sparse grid, corners pulled exactly onto the surface */
export function polygonise(f: S, lo: V, hi: V, h: number, paint: (x: number, y: number, z: number, n: V) => [number, number, number, number], weights?: (x: number, y: number, z: number, n: V) => [number, number, number, number]): Mesh {
  const B = 8, N = [0, 1, 2].map((k) => Math.ceil((hi[k] - lo[k]) / h / B) * B + 1), at = (i: number, j: number, k: number) => i + N[0] * (j + N[1] * k), g = new Float32Array(N[0] * N[1] * N[2]).fill(1e6), R = B * h * 0.5 * 1.7321 * 1.35 + h;
  for (let k = 0; k < N[2] - 1; k += B) for (let j = 0; j < N[1] - 1; j += B) for (let i = 0; i < N[0] - 1; i += B) { const d = f(lo[0] + (i + B / 2) * h, lo[1] + (j + B / 2) * h, lo[2] + (k + B / 2) * h), near = Math.abs(d) < R; for (let c = k; c <= k + B; c++) for (let b = j; b <= j + B; b++) for (let a = i; a <= i + B; a++) { const q = at(a, b, c); if (near) { if (Math.abs(g[q]) > 1e5) g[q] = f(lo[0] + a * h, lo[1] + b * h, lo[2] + c * h); } else if (g[q] > 1e5) g[q] = d > 0 ? 2e5 : -2e5; } }
  const m: Mesh = { pos: [], nor: [], col: [], w: [], uv: [], idx: [] }, id = new Int32Array(g.length).fill(-1), e = h * 0.25;
  const grad = (x: number, y: number, z: number): V => { let a = f(x + e, y, z) - f(x - e, y, z), b = f(x, y + e, z) - f(x, y - e, z), c = f(x, y, z + e) - f(x, y, z - e), l = len(a, b, c); if (!(l > e * 0.2)) { const q = h * 1.5; a = f(x + q, y, z) - f(x - q, y, z); b = f(x, y + q, z) - f(x, y - q, z); c = f(x, y, z + q) - f(x, y, z - q); l = len(a, b, c); } return l > 1e-7 ? [a / l, b / l, c / l] : [0, 0, 1]; };
  for (let k = 0; k < N[2] - 1; k++) for (let j = 0; j < N[1] - 1; j++) for (let i = 0; i < N[0] - 1; i++) {
    let s = 0, px = 0, py = 0, pz = 0, n = 0; const v: number[] = []; for (let c = 0; c < 8; c++) { const d = g[at(i + (c & 1), j + ((c >> 1) & 1), k + (c >> 2))]; v.push(d); if (d < 0) s |= 1 << c; } if (s === 0 || s === 255 || v.some((d) => Math.abs(d) > 1e5)) continue;
    for (let a = 0; a < 8; a++) for (const b of [1, 2, 4]) { if (a & b) continue; const q = a | b; if ((v[a] < 0) === (v[q] < 0)) continue; const t = v[a] / (v[a] - v[q]); px += (a & 1) + (b === 1 ? t : 0); py += ((a >> 1) & 1) + (b === 2 ? t : 0); pz += (a >> 2) + (b === 4 ? t : 0); n++; }
    let x = lo[0] + (i + px / n) * h, y = lo[1] + (j + py / n) * h, z = lo[2] + (k + pz / n) * h; for (let q = 0; q < 2; q++) { const G = grad(x, y, z), d = cl(f(x, y, z), -h * 0.5, h * 0.5); x -= G[0] * d; y -= G[1] * d; z -= G[2] * d; } const G = grad(x, y, z);
    id[at(i, j, k)] = m.pos.length / 3; m.pos.push(x, y, z); m.nor.push(...G); m.col.push(...paint(x, y, z, G)); m.w.push(...(weights ? weights(x, y, z, G) : [0, 0, 0, 0])); m.uv.push(0, 0);
  }
  for (let k = 1; k < N[2] - 1; k++) for (let j = 1; j < N[1] - 1; j++) for (let i = 1; i < N[0] - 1; i++) { const a = g[at(i, j, k)]; if (Math.abs(a) > 1e5) continue; for (const [d, q] of [[0, [at(i, j - 1, k - 1), at(i, j, k - 1), at(i, j, k), at(i, j - 1, k)]], [1, [at(i - 1, j, k - 1), at(i - 1, j, k), at(i, j, k), at(i, j, k - 1)]], [2, [at(i - 1, j - 1, k), at(i, j - 1, k), at(i, j, k), at(i - 1, j, k)]]] as [number, number[]][]) { const b = g[at(i + (d === 0 ? 1 : 0), j + (d === 1 ? 1 : 0), k + (d === 2 ? 1 : 0))]; if ((a < 0) === (b < 0) || Math.abs(b) > 1e5) continue; const v = q.map((t) => id[t]); if (v.some((t) => t < 0)) continue; if (a < 0) m.idx.push(v[0], v[1], v[2], v[0], v[2], v[3]); else m.idx.push(v[0], v[2], v[1], v[0], v[3], v[2]); } }
  return m;
}
/** compact file: header length, header, positions, normals, colours, weights, uvs, corners */
export function save(file: string, m: Mesh, scale = 1) {
  const n = m.pos.length / 3; let R = 0; for (const p of m.pos) R = Math.max(R, Math.abs(p * scale)); const parts: Buffer[] = []; const head: Record<string, number> = { n, tris: m.idx.length / 3, R }; let o = 0; const add = (k: string, a: Int16Array | Uint8Array | Uint32Array | Float32Array) => { const b = Buffer.from(a.buffer, a.byteOffset, a.byteLength), p = Buffer.alloc((4 - (b.length % 4)) % 4); head[k] = o; o += b.length + p.length; parts.push(b, p); };
  const q3 = (a: number[], s: number) => { const r = new Int16Array(n * 4); for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) r[i * 4 + k] = Math.round(cl(a[i * 3 + k] * s, -1, 1) * 32767); return r; }, u4 = (a: number[]) => Uint8Array.from(a, (x) => Math.round(cl(x) * 255));
  add("pos", q3(m.pos, scale / R)); add("nor", q3(m.nor, 1)); add("col", u4(m.col)); add("w", u4(m.w)); add("uv", Float32Array.from(m.uv)); add("idx", Uint32Array.from(m.idx)); let h = Buffer.from(JSON.stringify(head)); h = Buffer.concat([h, Buffer.alloc((4 - (h.length % 4)) % 4, 32)]); const l = Buffer.alloc(4); l.writeUInt32LE(h.length); const DIR = file.startsWith("w-") ? "public/mercy/mesh3" : file.startsWith("q-") ? "public/mercy/mesh2" : "public/mercy/mesh"; fs.mkdirSync(DIR, { recursive: true }); fs.writeFileSync(`${DIR}/${file}.bin`, Buffer.concat([l, h, ...parts])); console.log(file, n, "corners", (m.idx.length / 3000).toFixed(1) + "k triangles", ((o + h.length) / 1e6).toFixed(2), "MB");
}
export const rgb = (h: string): V => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255); return c.map((x) => (x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4))) as V; };
export const mc = (a: V, b: V, k: number): V => { const t = cl(k); return [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)]; };
