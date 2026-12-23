/** Same digital clay as video 8, other output: colour zones, joints and face weights in one compact file. */
import fs from "fs";
import type { Mesh } from "../../mercy/sculpt/sdf";
export * from "../../mercy/sculpt/sdf";
const DIR = "public/three-shops/mesh";
/** zone (which colour) and tone per corner, up to 4 joints with weights, face weights (jaw, smile, brow, lid) */
export interface Rigged { pos: number[]; nor: number[]; zone: number[]; tone: number[]; bl: number[]; lp: number[]; bi: number[]; bw: number[]; fw: number[]; idx: number[] }
export function saveRig(name: string, m: Rigged) {
  const n = m.pos.length / 3; let R = 0; for (const p of m.pos) R = Math.max(R, Math.abs(p)); const parts: Buffer[] = [], head: Record<string, number> = { n, tris: m.idx.length / 3, R, wide: n > 65535 ? 1 : 0 }; let o = 0;
  const add = (k: string, a: Int16Array | Uint8Array | Uint16Array | Uint32Array | Int8Array) => { const b = Buffer.from(a.buffer, a.byteOffset, a.byteLength), p = Buffer.alloc((4 - (b.length % 4)) % 4); head[k] = o; o += b.length + p.length; parts.push(b, p); }, c = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x));
  const P = new Int16Array(n * 4), N = new Int8Array(n * 4), Z = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { for (let k = 0; k < 3; k++) { P[i * 4 + k] = Math.round(c(m.pos[i * 3 + k] / R, -1, 1) * 32767); N[i * 4 + k] = Math.round(c(m.nor[i * 3 + k], -1, 1) * 127); } Z[i * 4] = m.zone[i]; Z[i * 4 + 1] = Math.round(c(m.tone[i] * 0.5, 0, 1) * 255); Z[i * 4 + 2] = Math.round(c(m.bl[i], 0, 1) * 255); Z[i * 4 + 3] = Math.round(c(m.lp[i], 0, 1) * 255); }
  add("pos", P); add("nor", N); add("zone", Z); add("bi", Uint8Array.from(m.bi)); add("bw", Uint8Array.from(m.bw, (x) => Math.round(c(x, 0, 1) * 255))); add("fw", Uint8Array.from(m.fw, (x) => Math.round(c(x, 0, 1) * 255))); add("idx", n > 65535 ? Uint32Array.from(m.idx) : Uint16Array.from(m.idx));
  let h = Buffer.from(JSON.stringify(head)); h = Buffer.concat([h, Buffer.alloc((4 - (h.length % 4)) % 4, 32)]); const l = Buffer.alloc(4); l.writeUInt32LE(h.length); fs.mkdirSync(DIR, { recursive: true }); fs.writeFileSync(`${DIR}/${name}.bin`, Buffer.concat([l, h, ...parts])); console.log(name, n, "corners", (m.idx.length / 3000).toFixed(1) + "k tris", ((o + h.length) / 1e6).toFixed(2), "MB");
}
/** polygonise returns zone in col[0], tone in col[1], the first two joints + weights packed by the caller */
export function rigged(m: Mesh, joints: (x: number, y: number, z: number, zone: number) => [number, number][], fw?: number[]): Rigged {
  const n = m.pos.length / 3, r: Rigged = { pos: m.pos, nor: m.nor, zone: [], tone: [], bl: [], lp: [], bi: [], bw: [], fw: fw ?? m.w, idx: m.idx };
  for (let i = 0; i < n; i++) { r.zone.push(Math.round(m.col[i * 4])); r.tone.push(m.col[i * 4 + 1]); r.bl.push(m.col[i * 4 + 2]); r.lp.push(m.col[i * 4 + 3]); let j = joints(m.pos[i * 3], m.pos[i * 3 + 1], m.pos[i * 3 + 2], m.col[i * 4]).filter((q) => q[1] > 0.004).sort((a, b) => b[1] - a[1]).slice(0, 4); const s = j.reduce((a, q) => a + q[1], 0) || 1; while (j.length < 4) j = [...j, [0, 0]]; for (const q of j) { r.bi.push(q[0]); r.bw.push(q[1] / s); } }
  return r;
}
export function join(list: Rigged[]): Rigged { const o: Rigged = { pos: [], nor: [], zone: [], tone: [], bl: [], lp: [], bi: [], bw: [], fw: [], idx: [] }; for (const m of list) { const b = o.pos.length / 3; for (const k of ["pos", "nor", "zone", "tone", "bl", "lp", "bi", "bw", "fw"] as const) for (const v of m[k]) o[k].push(v); for (const i of m.idx) o.idx.push(i + b); } return o; }
