// holes.mjs: finds open edges (cut-off places) in the head meshes
import { readFileSync, readdirSync } from "fs";
for (const dir of ["public/moth/mesh", "public/crash/mesh"]) for (const n of readdirSync(dir).filter((x) => /^hh?-/.test(x))) {
  const b = readFileSync(`${dir}/${n}`), h = b.readUInt32BE ? b.readUInt32LE(0) : 0, d = JSON.parse(b.subarray(4, 4 + h).toString()), o = 4 + h, P = [], key = new Map(), id = [];
  for (let i = 0; i < d.n; i++) { const p = [0, 1, 2].map((k) => (b.readInt16LE(o + d.pos + i * 8 + k * 2) / 32767) * d.R); const s = p.map((v) => v.toFixed(5)).join(); if (!key.has(s)) { key.set(s, P.length); P.push(p); } id.push(key.get(s)); }
  const E = new Map(); for (let t = 0; t < d.tris; t++) { const v = [0, 1, 2].map((k) => id[d.wide ? b.readUInt32LE(o + d.idx + (t * 3 + k) * 4) : b.readUInt16LE(o + d.idx + (t * 3 + k) * 2)]); for (let k = 0; k < 3; k++) { const a = v[k], c = v[(k + 1) % 3]; if (a === c) continue; const s = a < c ? a + "_" + c : c + "_" + a; E.set(s, (E.get(s) ?? 0) + 1); } }
  const op = [...E].filter(([, c]) => c === 1).map(([s]) => s.split("_").map(Number)); if (!op.length) continue; const pts = op.map(([a]) => P[a]), mn = [0, 1, 2].map((k) => Math.min(...pts.map((p) => p[k])).toFixed(3)), mx = [0, 1, 2].map((k) => Math.max(...pts.map((p) => p[k])).toFixed(3)); const all = [0, 1, 2].map((k) => [Math.min(...P.map((p) => p[k])).toFixed(3), Math.max(...P.map((p) => p[k])).toFixed(3)].join(".."));
  const back = pts.filter((p) => p[1] > 0.02 || P.length === 0).length; console.log(n, "open", op.length, "high ones", back, "box", mn.join(), mx.join(), "mesh", all.join(" | "));
}
