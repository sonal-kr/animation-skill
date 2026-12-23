/** NORHAVEN as pure geometry: 12 x 10 blocks of 44 m on a 60 m grid, streets 16 m wide. x east, z towards the sea. The gate is at z = -330, the sea wall at z = 330. */
import { centre, colOf, rowOf, SPOT } from "../blocks";
import { Kit, ring, rnd, slab, wall, xf, lathe, cyl, THREE, type Piece, type V3 } from "./arch";

export const CITY = { west: -376, east: 376, north: -330, south: 330, sea: -3.2 } as const;
export interface House { x: number; z: number; w: number; d: number; h: number; r: number; type: number; roof: number; y0: number; seed: number }
/** blocks without ordinary houses: a square, a park or one special building stands there */
export const OPEN: number[] = [SPOT.market, SPOT.playground, SPOT.library, SPOT.hall, SPOT.tower];
/** every building of a block */
export function houses(b: number): House[] {
  const [cx, cz] = centre(b), c = colOf(b), r = rowOf(b), R = (k: number) => rnd(b * 3.7 + 11, k), T = centre(SPOT.tower), far = Math.hypot(cx - T[0], cz - T[1]), peak = 14 + 58 * Math.exp(-((far / 150) ** 2)) + 16 * R(1), low = r === 9 || c === 0 || c === 11 ? 0.62 : 1, out: House[] = [];
  const add = (x: number, z: number, w: number, d: number, h: number, k: number) => { const H = Math.max(2, Math.round((h * low) / 3.3)) * 3.3 + 0.9; out.push({ x: cx + x, z: cz + z, w, d, h: H, r: [0.6, 2.5, 5.5, 0.35][Math.floor(R(k + 40) * 4)], type: Math.floor(R(k + 20) * 4), roof: Math.floor(R(k + 30) * 4), y0: 0.15, seed: b * 10 + k }); };
  if (b === SPOT.market) { add(-13, -17, 15, 9, 15, 1); add(5, -17, 19, 9, 21, 2); add(17.5, 1, 8, 24, 17, 3); return out; }
  if (b === SPOT.playground) { add(-17, -15, 9, 13, 30, 1); add(16.5, -14.5, 10, 14, 37, 2); return out; }
  if (OPEN.includes(b)) return out;
  if (b === SPOT.farm) { add(0, 0, 40, 34, 21, 1); out[0].r = 2.5; out[0].roof = 9; return out; }
  if (b === SPOT.diceRoof) { add(-6, -5, 30, 32, 40, 1); out[0].roof = 9; out[0].r = 5.5; add(15, 12, 12, 18, 18, 2); return out; }
  if (b === SPOT.print) { add(0, -2, 41, 36, 13, 1); out[0].type = 3; out[0].r = 0.6; return out; }
  if (b === SPOT.depot) { add(0, 0, 42, 40, 10, 1); out[0].type = 1; out[0].r = 5.5; return out; }
  const p = Math.floor(R(2) * 5);
  if (p === 0) { add(-11, -11, 20, 20, peak, 1); add(12, -10, 18, 22, peak * 0.6, 2); add(-10, 13, 22, 16, peak * 0.45, 3); add(13, 13, 16, 15, peak * 0.85, 4); }
  else if (p === 1) { add(0, -15, 42, 13, peak * 0.62, 1); add(-15.5, 7, 12, 28, peak * 0.95, 2); add(14, 8, 15, 26, peak * 0.5, 3); }
  else if (p === 2) { add(-12, 0, 18, 42, peak * 0.55, 1); add(11, -12, 20, 18, peak * 1.1, 2); add(11, 12, 20, 17, peak * 0.4, 3); }
  else if (p === 3) { add(-13, -13, 16, 16, peak * 1.15, 1); add(6, -14, 18, 14, peak * 0.4, 2); add(-13, 8, 16, 24, peak * 0.42, 3); add(9, 9, 24, 24, peak * 0.7, 4); }
  else { add(-10, -12, 23, 18, peak * 0.72, 1); add(13, 0, 16, 42, peak * 0.52, 2); add(-10, 11, 22, 20, peak * 1.0, 3); }
  return out;
}
const FAC = ["fac0", "fac1", "fac2", "fac3"];
export function buildCity(): Piece[] {
  const k = new Kit(), put = (g: THREE.BufferGeometry, x: number, z: number, y = 0) => xf(g, [x, y, z]);
  for (let b = 0; b < 120; b++) {
    const [cx, cz] = centre(b);
    // the raised pavement of the block with a light strip in the kerb
    k.add("pave", put(slab(45.6, 45.6, 3.2, 0, 0.15, 3), cx, cz), 15); k.raw("led", put(wall(45.66, 45.66, 3.2, 0.05, 0.11, 3), cx, cz));
    for (const h of houses(b)) {
      const { x, z, w, d, h: H, r, type, y0 } = h, base = 4.2, y1 = y0 + H, up: [number, number, number, number, number][] = []; // w, d, y0, y1, r
      // glass ground floor, set back under the house; then one or two storeys-high volumes
      k.raw("shop", put(wall(w - 1.8, d - 1.8, Math.max(0.05, r - 0.6), y0, y0 + base, 2), x, z), 9); k.add("trim", put(slab(w, d, r, y0 + base, y0 + base + 0.35, 3), x, z));
      for (const [ax, az] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) k.add("trim", put(cyl(0.26, 0.26, base, 7, true), x + ax * (w / 2 - Math.max(0.7, r * 0.45)), z + az * (d / 2 - Math.max(0.7, r * 0.45)), y0 + base / 2));
      const cut = H > 30 && rnd(h.seed, 5) > 0.35 ? y0 + base + Math.round((H * 0.62) / 3.3) * 3.3 : y1; up.push([w, d, y0 + base + 0.35, cut, r]); if (cut < y1) up.push([w - 5, d - 4, cut, y1, Math.max(0.35, r - 1)]);
      up.forEach(([W, D, a, e, q], i) => {
        k.raw(FAC[type], put(wall(W, D, q, a, e, 3, h.seed * 3), x, z), 12); const last = i === up.length - 1; k.add("roof", put(slab(W - 0.3, D - 0.3, q, e - 0.1, e, 2), x, z), 14); k.add("trim", put(ring(W + 0.16, D + 0.16, q, e - 0.35, e + 0.75, 0.32, 3), x, z)); k.raw("led", put(ring(W + 0.26, D + 0.26, q, e + 0.42, e + 0.60, 0.1, 3), x, z));
        if (!last) { for (let t = 0; t < 7; t++) k.add("green", put(xf(new THREE.IcosahedronGeometry(0.55 + 0.5 * rnd(h.seed, t), 1), [-W / 2 + 1.4 + ((W - 2.8) * t) / 6, 0.3, D / 2 - 1.1]), x, z, e)); return; }
        const RR = (n: number) => rnd(h.seed, n + 60), iw = W - 4, id = D - 4; if (iw < 3 || id < 3) return;
        if (h.roof === 0) { const n = Math.floor(iw / 2.1), m = Math.floor(id / 3.0); for (let u = 0; u < n; u++) for (let v = 0; v < m; v++) k.add("solar", put(xf(new THREE.BoxGeometry(1.8, 0.07, 2.0), [-iw / 2 + 1 + u * 2.1, 0.75, -id / 2 + 1.5 + v * 3.0], [-0.42, 0, 0]), x, z, e)); }
        else if (h.roof === 1) { k.add("trim", put(slab(iw * 0.55, id * 0.55, 0.6, 0, 2.6, 2), x - iw * 0.12, z, e)); k.raw("sky", put(xf(new THREE.BoxGeometry(iw * 0.5, 0.3, id * 0.5), [0, 2.7, 0]), x - iw * 0.12, z, e)); for (let t = 0; t < 4; t++) k.add("dark", put(xf(new THREE.BoxGeometry(1.4, 1.1, 1.4), [iw * 0.36, 0.55, -id / 2 + 1 + t * (id - 2) / 3]), x, z, e)); }
        else if (h.roof === 2) { k.add("grass", put(slab(iw, id, 1.2, 0, 0.28, 2), x, z, e), 10); for (let t = 0; t < 9; t++) k.add("green", put(xf(new THREE.IcosahedronGeometry(0.7 + 0.8 * RR(t), 1), [(RR(t + 10) - 0.5) * (iw - 2), 0.8, (RR(t + 20) - 0.5) * (id - 2)]), x, z, e)); k.add("wood", put(slab(iw * 0.4, id * 0.34, 0.1, 0.28, 0.36, 1), x + iw * 0.2, z, e)); }
        else if (h.roof === 3) { const n = Math.max(1, Math.floor(iw / 5)); for (let u = 0; u < n; u++) { k.add("trim", put(xf(new THREE.BoxGeometry(3.4, 0.6, id * 0.8), [-iw / 2 + 2.5 + u * 5, 0.3, 0]), x, z, e)); k.raw("sky", put(xf(new THREE.BoxGeometry(2.9, 0.16, id * 0.76), [-iw / 2 + 2.5 + u * 5, 0.66, 0]), x, z, e)); } }
      });
    }
  }
  // the tower: a slim round glass tower with the lit room on top (the room itself is its own place)
  { const [x, z] = centre(SPOT.tower), P = (g: THREE.BufferGeometry, y = 0) => xf(g, [x, y, z]); k.add("trim", P(lathe([[0, 0.15], [19, 0.15], [19, 0.9], [17.5, 0.9], [17.5, 1.6], [16, 1.6], [16, 2.3], [0, 2.3]], 48)), 9); k.raw("shop", P(wall(23, 23, 11.49, 2.3, 9, 12)), 4); for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.2832; k.add("trim", P(xf(cyl(0.45, 0.6, 7, 12), [Math.cos(a) * 12.6, 5.8, Math.sin(a) * 12.6]))); } k.add("trim", P(slab(27, 27, 13.49, 9, 9.9, 12)), 9); k.raw("fac1", P(wall(24, 24, 11.99, 9.9, 78, 12)), 10); k.raw("led", P(ring(24.8, 24.8, 12.39, 78.1, 78.5, 0.4, 12))); k.add("trim", P(slab(24.6, 24.6, 12.29, 77.4, 78.9, 12)), 9); k.raw("fac1", P(wall(20, 20, 9.99, 78.9, 137, 12)), 10); k.add("trim", P(slab(23, 23, 11.49, 137, 138.2, 12)), 9); k.raw("led", P(ring(23.2, 23.2, 11.59, 137.4, 137.7, 0.3, 12))); }
  // the library: a drum of glass; the exchange hall: a shallow dome on columns
  { const [x, z] = centre(SPOT.library), P = (g: THREE.BufferGeometry, y = 0) => xf(g, [x, y, z]); k.add("trim", P(slab(36, 36, 17.99, 0.15, 0.75, 12)), 9); k.raw("shop", P(wall(30, 30, 14.99, 0.75, 12.4, 12)), 4); k.add("trim", P(slab(35, 35, 17.49, 12.4, 13.1, 12)), 9); k.raw("led", P(ring(35.2, 35.2, 17.59, 12.6, 12.85, 0.2, 12))); k.raw("sky", P(lathe([[12.5, 13.1], [11.5, 14.6], [8, 16.4], [4, 17.3], [0, 17.6]].reverse() as [number, number][], 40)), 5); for (let i = 0; i < 20; i++) { const a = (i / 20) * 6.2832; k.add("trim", P(xf(cyl(0.22, 0.22, 11.8, 10), [Math.cos(a) * 16.6, 6.6, Math.sin(a) * 16.6]))); } }
  { const [x, z] = centre(SPOT.hall), P = (g: THREE.BufferGeometry, y = 0) => xf(g, [x, y, z]); k.add("trim", P(slab(40, 40, 19.99, 0.15, 1.2, 12)), 9); k.raw("shop", P(wall(33, 33, 16.49, 1.2, 9.6, 12)), 4); for (let i = 0; i < 24; i++) { const a = (i / 24) * 6.2832; k.add("trim", P(xf(cyl(0.5, 0.62, 8.6, 12), [Math.cos(a) * 18.2, 5.5, Math.sin(a) * 18.2]))); } k.add("trim", P(slab(40, 40, 19.99, 9.8, 11.4, 12)), 9); k.raw("led", P(ring(40.2, 40.2, 20.09, 10.4, 10.75, 0.2, 12))); k.add("copper", P(lathe([[0, 21.5], [3.2, 21.3], [9, 19.6], [14, 16.2], [16.8, 12.6], [17.2, 11.4]], 56)), 4); k.raw("sky", P(lathe([[0, 23.2], [2.2, 22.8], [2.6, 21.6], [2.6, 21.2]], 28))); }
  // land walls to the west, north and east; the sea wall with its walk to the south; harbour basin in the south-east corner
  const W = (x: number, z: number, w: number, d: number, h: number, e = 16) => { k.add("conc", xf(new THREE.BoxGeometry(w, h, d), [x, h / 2, z]), e); k.add("trim", xf(new THREE.BoxGeometry(w + 0.7, 0.5, d + 0.7), [x, h + 0.25, z]), e); };
  W(-392, 0, 6, 672, 11); W(392, 0, 6, 672, 11); W(-202.5, -334, 385, 6, 11); W(202.5, -334, 385, 6, 11); for (const s of [-1, 1]) for (let i = 0; i < 12; i++) { k.add("trim", xf(new THREE.BoxGeometry(2.4, 11.6, 8.4), [s * (28 + i * 32), 5.8, -334])); k.add("trim", xf(new THREE.BoxGeometry(8.4, 11.6, 2.4), [s * 392, 5.8, -300 + i * 55])); }
  // sea wall: a broad stepped dam, open at the harbour mouth
  const dam = (x0: number, x1: number) => { const s = new THREE.Shape(); ([[318, 0.15], [320, 0.15], [321.5, 2.6], [323, 2.6], [323, 4.9], [331, 4.9], [331, 6.1], [331.6, 6.1], [331.6, 4.9], [333, 4.9], [341, -7], [318, -7]] as [number, number][]).forEach(([z, y], i) => (i ? s.lineTo(-z, y) : s.moveTo(-z, y))); const g = new THREE.ExtrudeGeometry(s, { depth: x1 - x0, bevelEnabled: false }); k.add("conc", xf(g, [x0, 0, 0], [0, Math.PI / 2, 0]), 16); }; dam(-392, 214); dam(306, 392);
  k.add("conc", xf(new THREE.BoxGeometry(92, 7, 3), [260, -3.4, 317]), 16); for (const x of [214, 306]) k.add("trim", xf(lathe([[0, 9.2], [1.6, 9.0], [2.2, 7.2], [2.2, 6.9], [3.2, 6.7], [3.4, 5.6], [4.2, -7]], 24), [x, 0, 331]));
  return k.pieces();
}
/** street trees: between the lamps on the avenue and in half of the other streets */
export function trees(): V3[] { const o: V3[] = []; for (let i = 0; i <= 12; i++) for (let n = 0; n < 31; n++) { const x = (i - 6) * 60, z = -300 + n * 20; if (Math.abs(((z + 330) % 60) - 30) < 13) continue; if (Math.abs(x) > 300 || (i !== 6 && rnd(i, n) > 0.55)) continue; for (const s of i === 6 && z > 138 && z < 178 ? [-1] : [-1, 1]) o.push([x + s * 9.4, 0.15, z + 0.0001]); } for (let j = 1; j < 10; j++) for (let n = 0; n < 35; n++) { const z = (j - 5) * 60, x = -340 + n * 20; if (Math.abs(((x + 390) % 60) - 30) < 13 || rnd(j + 40, n) > 0.4) continue; for (const s of [-1, 1]) o.push([x, 0.15, z + s * 9.4]); } return o; }
/** where lamps stand: must match LAMP_GLSL in kit.ts */
export function lamps(): { p: V3; ry: number }[] { const o: { p: V3; ry: number }[] = []; for (let i = 0; i <= 12; i++) for (let n = 0; n < 32; n++) { const x = (i - 6) * 60, z = -310 + n * 20; if (z > 312) continue; for (const s of [-1, 1]) { const X = x + s * 6.6; if (Math.abs(X) <= 372) o.push({ p: [X, 0, z], ry: s < 0 ? 0 : Math.PI }); } } for (let j = 0; j <= 10; j++) for (let n = 0; n < 38; n++) { const z = (j - 5) * 60, x = -370 + n * 20; for (const s of [-1, 1]) { const Z = z + s * 6.6; if (Z > -318 && Z < 312) o.push({ p: [x, 0, Z], ry: s < 0 ? -Math.PI / 2 : Math.PI / 2 }); } } return o; }
