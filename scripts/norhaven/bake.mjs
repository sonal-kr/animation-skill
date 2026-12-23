/**
 * Light baker: node scripts/norhaven/bake.mjs [rays] [set…] → public/norhaven/bake/<set>.bin (sets are listed in src/videos/norhaven/sets/bakes.ts)
 * For every wall corner it traces rays through the real set and stores three soft lights in one byte each:
 *   R moon and sky through the window and the dome eye (bounce only), G the lantern over Bed Nine (bounce only), B the glow of the lantern field.
 * The film mixes the three live, so one bake serves every year of the story.
 */
import fs from "fs"; import os from "os"; import path from "path"; import { fileURLToPath } from "url"; import { Worker, isMainThread, parentPort, workerData } from "worker_threads"; import { build } from "esbuild";
const RAYS = +(process.argv[2] || 64), OUT = "public/norhaven/bake";
const unit = (d) => { const l = Math.hypot(...d); return d.map((x) => x / l); }, MOON = workerData?.SUN ?? [0, 1, 0], LAMP = workerData?.LAMP ?? [0, 0, 0], OPEN = workerData?.OPEN;

/** bounding volume tree over triangles, flat arrays */
function bvh(P) {
  const n = P.length / 9, C = new Float32Array(n * 3), ids = new Uint32Array(n); for (let i = 0; i < n; i++) { ids[i] = i; for (let k = 0; k < 3; k++) C[i * 3 + k] = (P[i * 9 + k] + P[i * 9 + 3 + k] + P[i * 9 + 6 + k]) / 3; }
  const box = [], meta = []; const make = (a, b) => {
    const me = meta.length / 2; meta.push(0, 0); box.push(0, 0, 0, 0, 0, 0); const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], cl = [1e9, 1e9, 1e9], ch = [-1e9, -1e9, -1e9];
    for (let q = a; q < b; q++) { const i = ids[q]; for (let k = 0; k < 3; k++) { for (let v = 0; v < 3; v++) { const x = P[i * 9 + v * 3 + k]; if (x < lo[k]) lo[k] = x; if (x > hi[k]) hi[k] = x; } const c = C[i * 3 + k]; if (c < cl[k]) cl[k] = c; if (c > ch[k]) ch[k] = c; } }
    for (let k = 0; k < 3; k++) { box[me * 6 + k] = lo[k] - 1e-4; box[me * 6 + 3 + k] = hi[k] + 1e-4; }
    const e = ch.map((x, k) => x - cl[k]), ax = e[0] > e[1] ? (e[0] > e[2] ? 0 : 2) : e[1] > e[2] ? 1 : 2; if (b - a <= 6 || e[ax] < 1e-6) { meta[me * 2] = a; meta[me * 2 + 1] = b - a; return me; }
    const m = (cl[ax] + ch[ax]) / 2; let i = a, j = b - 1; while (i <= j) { if (C[ids[i] * 3 + ax] < m) i++; else { const t = ids[i]; ids[i] = ids[j]; ids[j] = t; j--; } } if (i === a || i === b) i = (a + b) >> 1;
    make(a, i); const r = make(i, b); meta[me * 2] = r; meta[me * 2 + 1] = 0; return me; }; make(0, n);
  const T = new Float32Array(n * 9); for (let q = 0; q < n; q++) { const i = ids[q] * 9; for (let k = 0; k < 3; k++) { T[q * 9 + k] = P[i + k]; T[q * 9 + 3 + k] = P[i + 3 + k] - P[i + k]; T[q * 9 + 6 + k] = P[i + 6 + k] - P[i + k]; } }
  return { box: Float32Array.from(box), meta: Uint32Array.from(meta), T };
}
const st = new Int32Array(96); const hit = { t: 0, q: 0 };
/** nearest hit distance (or -1); any = stop at the first */
function trace({ box, meta, T }, ox, oy, oz, dx, dy, dz, tmax, any) {
  const ix = 1 / (dx || 1e-9), iy = 1 / (dy || 1e-9), iz = 1 / (dz || 1e-9); let best = tmax, f = -1, s = 0; st[s++] = 0;
  while (s) { const m = st[--s], b = m * 6; let a = (box[b] - ox) * ix, c = (box[b + 3] - ox) * ix, lo = a < c ? a : c, hi = a < c ? c : a; a = (box[b + 1] - oy) * iy; c = (box[b + 4] - oy) * iy; if (a > c) { const t = a; a = c; c = t; } if (a > lo) lo = a; if (c < hi) hi = c; a = (box[b + 2] - oz) * iz; c = (box[b + 5] - oz) * iz; if (a > c) { const t = a; a = c; c = t; } if (a > lo) lo = a; if (c < hi) hi = c; if (hi < 0 || lo > hi || lo > best) continue;
    const k = meta[m * 2 + 1]; if (!k) { st[s++] = meta[m * 2]; st[s++] = m + 1; continue; }
    for (let q = meta[m * 2], e = q + k; q < e; q++) { const o = q * 9, ex = T[o + 3], ey = T[o + 4], ez = T[o + 5], gx = T[o + 6], gy = T[o + 7], gz = T[o + 8], px = dy * gz - dz * gy, py = dz * gx - dx * gz, pz = dx * gy - dy * gx, det = ex * px + ey * py + ez * pz; if (det > -1e-10 && det < 1e-10) continue; const inv = 1 / det, tx = ox - T[o], ty = oy - T[o + 1], tz = oz - T[o + 2], u = (tx * px + ty * py + tz * pz) * inv; if (u < 0 || u > 1) continue; const qx = ty * ez - tz * ey, qy = tz * ex - tx * ez, qz = tx * ey - ty * ex, v = (dx * qx + dy * qy + dz * qz) * inv; if (v < 0 || u + v > 1) continue; const t = (gx * qx + gy * qy + gz * qz) * inv; if (t > 1e-3 && t < best) { best = t; f = q; if (any) return t; } } }
  hit.q = f; return f < 0 ? -1 : best;
}

if (isMainThread) {
  const t0 = Date.now(), tmp = path.resolve("out/nh-bake"); fs.mkdirSync(tmp, { recursive: true }); fs.mkdirSync(OUT, { recursive: true });
  await build({ entryPoints: ["src/videos/norhaven/sets/bakes.ts"], bundle: true, format: "esm", platform: "node", outfile: tmp + "/geo.mjs", logLevel: "error" });
  const { SETS } = await import("file://" + tmp.replace(/\\/g, "/") + "/geo.mjs?" + t0); for (const NAME of process.argv.slice(3).length ? process.argv.slice(3) : Object.keys(SETS)) { const S = SETS[NAME], pieces = S.build(), all = [...pieces.map((p) => p.geo), ...(S.blockers ? [S.blockers()] : [])]; console.log("──", NAME);
  const nv = pieces.reduce((s, p) => s + p.geo.attributes.position.count, 0), P = new Float32Array(all.reduce((s, g) => s + g.attributes.position.count, 0) * 3); let o = 0; for (const g of all) { P.set(g.attributes.position.array, o); o += g.attributes.position.array.length; }
  console.log(pieces.map((p) => `${p.mat}:${(p.geo.attributes.position.count / 3000).toFixed(0)}k`).join(" "), "triangles; corners", nv);
  const key = new Map(), map = new Uint32Array(nv), up = [], un = []; let i = 0; for (const p of pieces) { const a = p.geo.attributes.position.array, b = p.geo.attributes.normal.array; for (let k = 0; k < a.length; k += 3) { const s = `${Math.round(a[k] * 100)},${Math.round(a[k + 1] * 100)},${Math.round(a[k + 2] * 100)},${Math.round(b[k] * 3)},${Math.round(b[k + 1] * 3)},${Math.round(b[k + 2] * 3)}`; let q = key.get(s); if (q === undefined) { q = up.length / 3; key.set(s, q); up.push(a[k], a[k + 1], a[k + 2]); un.push(b[k], b[k + 1], b[k + 2]); } map[i++] = q; } } key.clear();
  const tree = bvh(P), U = up.length / 3, n = Math.max(1, Math.min(os.cpus().length, process.env.CI ? 8 : 3)), sh = (a) => { const s = new Float32Array(new SharedArrayBuffer(a.length * 4)); s.set(a); return s; }, w = { box: sh(tree.box), T: sh(tree.T), meta: new Uint32Array(new SharedArrayBuffer(tree.meta.length * 4)), P: sh(up), N: sh(un), res: new Float32Array(new SharedArrayBuffer(U * 12)), RAYS: S.rays ?? RAYS, n, SUN: unit(S.sun), LAMP: S.lamp, OPEN: S.glow === "open" }; w.meta.set(tree.meta);
  console.log(`${U} light points, ${n} workers, ${((Date.now() - t0) / 1000).toFixed(0)} s to set up`);
  await Promise.all(Array.from({ length: n }, (_, id) => new Promise((ok, no) => { const k = new Worker(fileURLToPath(import.meta.url), { workerData: { ...w, id } }); k.on("message", (m) => console.log(m)); k.on("error", no); k.on("exit", ok); })));
  // ready-made meshes: faces nobody can ever see (no light at all on any corner) are dropped, equal corners are shared
  const R = w.res, K = [1.6, 1.0, 1.0], head = [], chunks = []; let off = 0, at = 0, kept = 0, tot = 0; const push = (ta) => { const b = Buffer.from(ta.buffer, ta.byteOffset, ta.byteLength), pad = Buffer.alloc((4 - (b.length % 4)) % 4); chunks.push(b, pad); const o2 = off; off += b.length + pad.length; return o2; };
  for (const p of pieces) {
    const a = p.geo.attributes, n3 = a.position.count, m = new Map(), idx = [], pos = [], nor = [], uv = [], bk = [];
    for (let t = 0; t < n3; t += 3) { let s = 0; for (let k = 0; k < 3; k++) { const q = map[at + t + k] * 3; s += R[q] + R[q + 1] + R[q + 2]; } tot++; if (s < 1e-6) continue; kept++;
      for (let k = 0; k < 3; k++) { const v = t + k, q = map[at + v], f = [a.position.getX(v), a.position.getY(v), a.position.getZ(v), a.normal.getX(v), a.normal.getY(v), a.normal.getZ(v), a.uv.getX(v), a.uv.getY(v)], id = q + "|" + f.slice(3).map((x) => Math.round(x * 200)).join(","); let e = m.get(id); if (e === undefined) { e = pos.length / 4; m.set(id, e); pos.push(...f.slice(0, 3).map((x) => Math.round((x / S.range) * 32767)), 0); nor.push(...f.slice(3, 6).map((x) => Math.round(Math.max(-1, Math.min(1, x)) * 32767)), 0); uv.push(f[6], f[7]); for (let c = 0; c < 3; c++) bk.push(Math.round(255 * Math.sqrt(Math.min(1, R[q * 3 + c] * K[c])))); bk.push(0); } idx.push(e); } }
    at += n3; head.push({ mat: p.mat, range: S.range, verts: pos.length / 4, tris: idx.length / 3, pos: push(Int16Array.from(pos)), nor: push(Int16Array.from(nor)), uv: push(Float32Array.from(uv)), bake: push(Uint8Array.from(bk)), idx: push(Uint32Array.from(idx)) });
  }
  let hj = Buffer.from(JSON.stringify(head)); hj = Buffer.concat([hj, Buffer.alloc((4 - (hj.length % 4)) % 4, 32)]); const h4 = Buffer.alloc(4); h4.writeUInt32LE(hj.length); const buf = Buffer.concat([h4, hj, ...chunks]); fs.writeFileSync(`${OUT}/${NAME}.bin`, buf); console.log(`kept ${kept} of ${tot} triangles`, head.map((x) => `${x.mat} ${x.verts}`).join(", "));
 for (let c = 0; c < 3; c++) { const a = Array.from({ length: U }, (_, q) => R[q * 3 + c]).sort((x, y) => x - y); console.log("RGB"[c], [0.05, 0.25, 0.5, 0.75, 0.95, 0.995].map((q) => a[Math.floor(q * (U - 1))].toFixed(3)).join(" ")); }
  console.log(`done in ${((Date.now() - t0) / 1000).toFixed(0)} s, ${(buf.length / 1e6).toFixed(1)} MB`); }
} else {
  const W = workerData, { P, N, res, RAYS, n, id } = W, U = P.length / 3; let seed = 1234567 + id * 7919; const rand = () => { seed = (Math.imul(seed, 1664525) + 1013904223) | 0; return (seed >>> 0) / 4294967296; };
  for (let v = id; v < U; v += n) {
    const nx = N[v * 3], ny = N[v * 3 + 1], nz = N[v * 3 + 2], ox = P[v * 3] + nx * 0.02, oy = P[v * 3 + 1] + ny * 0.02, oz = P[v * 3 + 2] + nz * 0.02; const s = Math.abs(ny) < 0.9 ? 1 : 0; let tx = s ? nz : 1, ty = 0, tz = s ? -nx : 0; const l = Math.hypot(tx, ty, tz) || 1; tx /= l; tz /= l; const bx = ny * tz - nz * ty, by = nz * tx - nx * tz, bz = nx * ty - ny * tx; let A = 0, B = 0, C = 0; const j0 = rand(), j1 = rand();
    { let lx = LAMP[0] - ox, ly = LAMP[1] - oy, lz = LAMP[2] - oz; const ld = Math.hypot(lx, ly, lz); lx /= ld; ly /= ld; lz /= ld; const m = nx * lx + ny * ly + nz * lz, q = Math.min(1, Math.max(0, (ly - 0.62) / 0.2)); if (m > 0 && trace(W, ox, oy, oz, lx, ly, lz, ld - 0.02, true) < 0) B += RAYS * Math.min(1, (m * 1.1) / (ld * ld + 0.3)) * (1 - q * q * (3 - 2 * q)); }
    for (let r = 0; r < RAYS; r++) {
      const u = (r + j0) / RAYS, ph = 6.2831853 * ((r * 0.61803398875 + j1) % 1), rr = Math.sqrt(u), a = Math.cos(ph) * rr, b = Math.sin(ph) * rr, c = Math.sqrt(1 - u), dx = tx * a + bx * b + nx * c, dy = ty * a + by * b + ny * c, dz = tz * a + bz * b + nz * c, t = trace(W, ox, oy, oz, dx, dy, dz, 200, false), q = hit.q;
      // glow of the lantern field: how much of the lantern volume this ray sees
      const far = t < 0 ? 60 : t; let g = 0; for (let k = 0; k < 6; k++) { const d = ((k + 0.5) / 6) * far, y = oy + dy * d, x = ox + dx * d, z = oz + dz * d; if (y > 5.5 && y < 56 && x * x + z * z < 200) g += far / 6; } C += OPEN ? (t < 0 ? 1 : Math.min(1, t / 7) * 0.55) : 1 - Math.exp(-g / 9);
      if (t < 0) { A += dy > 0 ? 0.55 + 0.6 * Math.max(0, dx * MOON[0] + dy * MOON[1] + dz * MOON[2]) ** 3 : 0.22; continue; }
      const x = ox + dx * t, y = oy + dy * t, z = oz + dz * t, o = q * 9, T = W.T; let gx = T[o + 4] * T[o + 8] - T[o + 5] * T[o + 7], gy = T[o + 5] * T[o + 6] - T[o + 3] * T[o + 8], gz = T[o + 3] * T[o + 7] - T[o + 4] * T[o + 6]; const gl = Math.hypot(gx, gy, gz) || 1, sd = gx * dx + gy * dy + gz * dz > 0 ? -1 / gl : 1 / gl; gx *= sd; gy *= sd; gz *= sd; const hx = x + gx * 0.01, hy = y + gy * 0.01, hz = z + gz * 0.01;
      const m = gx * MOON[0] + gy * MOON[1] + gz * MOON[2]; if (m > 0 && trace(W, hx, hy, hz, MOON[0], MOON[1], MOON[2], 200, true) < 0) A += m * 2.6 * 0.55;
      let lx = LAMP[0] - hx, ly = LAMP[1] - hy, lz = LAMP[2] - hz; const ld = Math.hypot(lx, ly, lz); lx /= ld; ly /= ld; lz /= ld; const m2 = gx * lx + gy * ly + gz * lz; if (m2 > 0 && ld < 26 && trace(W, hx, hy, hz, lx, ly, lz, ld - 0.02, true) < 0) B += Math.min(6, m2 * 3.2 / (ld * ld)) * 0.9;
    }
    res[v * 3] = A / RAYS; res[v * 3 + 1] = B / RAYS; res[v * 3 + 2] = C / RAYS; if (id === 0 && Math.floor(v / n) % 12000 === 0) parentPort.postMessage(`  ${Math.round((v / U) * 100)}%`);
  }
}
