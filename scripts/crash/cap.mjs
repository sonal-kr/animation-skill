// cap.mjs: closes the places at the back of three heads where the sculpting box cut the hair; writes public/crash/mesh
import { readFileSync, writeFileSync } from "fs";
for (const [src, out] of [["moth", "h-bari"], ["moth", "h-beanie"], ["crash", "h-sam"], ["crash", "hh-sam"]]) {
  const b = readFileSync(`public/${src}/mesh/${out}.bin`), h = b.readUInt32LE(0), d = JSON.parse(b.subarray(4, 4 + h).toString()), o = 4 + h, n = d.n, rd = (i, k) => b.readInt16LE(o + d.pos + i * 8 + k * 2), key = new Map(), id = [];
  if (src === "crash" && d.capped) continue; console.log(out, JSON.stringify(d));
  for (let i = 0; i < n; i++) { const s = [0, 1, 2].map((k) => rd(i, k)).join(); if (!key.has(s)) key.set(s, key.size); id.push(key.get(s)); }
  const idx = []; for (let i = 0; i < d.tris * 3; i++) idx.push(d.wide ? b.readUInt32LE(o + d.idx + i * 4) : b.readUInt16LE(o + d.idx + i * 2));
  const E = new Map(); for (let t = 0; t < d.tris; t++) for (let k = 0; k < 3; k++) { const a = idx[t * 3 + k], c = idx[t * 3 + (k + 1) % 3], A = id[a], C = id[c]; if (A === C) continue; const s = Math.min(A, C) + "_" + Math.max(A, C), q = E.get(s); if (q) q.c++; else E.set(s, { c: 1, a, b: c, A, C }); }
  const op = [...E.values()].filter((e) => e.c === 1 && rd(e.a, 1) / 32767 * d.R > 1.5), next = new Map(op.map((e) => [e.A, e])), used = new Set(), add = []; // loops
  for (const e0 of op) { if (used.has(e0)) continue; const L = []; let e = e0; while (e && !used.has(e)) { used.add(e); L.push(e); e = next.get(e.C); } add.push(L); }
  console.log(" loops", add.map((l) => l.length).join()); const N = n + add.length, T = d.tris + op.length, wide = N > 65535 ? 1 : d.wide, P = Buffer.alloc(N * 8), parts = { pos: P };
  b.copy(P, 0, o + d.pos, o + d.pos + n * 8); const four = {}; for (const k of ["nor", "zone", "bi", "bw", "fw"]) { four[k] = Buffer.alloc(N * 4); b.copy(four[k], 0, o + d[k], o + d[k] + n * 4); } const tri = [...idx];
  add.forEach((L, j) => { const v = n + j, c = [0, 1, 2].map((k) => Math.round(L.reduce((s, e) => s + rd(e.a, k), 0) / L.length)); c[2] -= Math.round((0.003 / d.R) * 32767); c.forEach((x, k) => P.writeInt16LE(x, v * 8 + k * 2)); for (const k of ["zone", "bi", "bw", "fw"]) four[k].copy(four[k], v * 4, L[0].a * 4, L[0].a * 4 + 4); four.nor.writeInt8(-127, v * 4 + 2); for (const e of L) tri.push(e.b, e.a, v); });
  const I = Buffer.alloc(tri.length * (wide ? 4 : 2)); tri.forEach((v, i) => (wide ? I.writeUInt32LE(v, i * 4) : I.writeUInt16LE(v, i * 2)));
  const all = [["idx", I], ["pos", P], ...Object.entries(four)], D = { ...d, n: N, tris: T, wide, capped: 1 }; let at = 0; const bufs = []; for (const [k, x] of all) { D[k] = at; const pad = Buffer.alloc((8 - (x.length % 8)) % 8); bufs.push(x, pad); at += x.length + pad.length; }
  let js = JSON.stringify(D); while ((4 + js.length) % 8) js += " "; const H = Buffer.alloc(4); H.writeUInt32LE(js.length); writeFileSync(`public/crash/mesh/${out}.bin`, Buffer.concat([H, Buffer.from(js), ...bufs]));
}
