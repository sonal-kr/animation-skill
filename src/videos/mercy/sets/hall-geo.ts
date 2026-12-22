/**
 * LANTERN HALL as pure geometry (no browser code). A 24-sided stone tower, 17 m to the wall, 57 m to the dome.
 * Bay 0 (north, -z) is Bed Nine. Bay 23 (left) is the tall window. Bay 1 (right) carries the bell.
 */
import * as THREE from "three";
import { block, cyl, flat, lathe, merge, rnd, rod, taper, tess, uvBox, xf, type Piece, type V3 } from "../three/geo";

export const HALL = { R: 17, N: 24, ground: 8.5, storey: 8, storeys: 6, top: 56.5, dome: 10, w: 2 * 17 * Math.tan(Math.PI / 24) };
export const floorY = (k: number) => (k <= 0 ? 0 : HALL.ground + (k - 1) * HALL.storey);
/** local bay frame: x along the wall, y up, z into the room; the wall face is z = 0 */
export const bay = (i: number) => { const a = (i * Math.PI * 2) / HALL.N, n = new THREE.Vector3(Math.sin(a), 0, -Math.cos(a)); return new THREE.Matrix4().makeBasis(new THREE.Vector3(Math.cos(a), 0, Math.sin(a)), new THREE.Vector3(0, 1, 0), n.clone().negate()).setPosition(n.multiplyScalar(HALL.R)); };
export const WINDOW = { w: 2.7, sill: 0.95, spring: 11.2, bay: 23 };

/** pointed arch outline: half width a, from y0, straight up to spring, then two arcs */
export function lancet(a: number, y0: number, spring: number, sharp = 1.25) {
  const p: [number, number][] = [[-a, y0], [a, y0], [a, spring]], R = a * 2 * sharp, cx = a - R, top = Math.sqrt(R * R - cx * cx), n = 9;
  for (let i = 1; i <= n; i++) { const t = (Math.asin(top / R) * i) / n; p.push([cx + R * Math.cos(t), spring + R * Math.sin(t)]); }
  for (let i = n - 1; i >= 1; i--) { const t = (Math.asin(top / R) * i) / n; p.push([-(cx + R * Math.cos(t)), spring + R * Math.sin(t)]); }
  p.push([-a, spring]); return { pts: p, apex: spring + top };
}
export const path = (p: [number, number][]) => { const h = new THREE.Path(); p.forEach(([x, y], i) => (i ? h.lineTo(x, y) : h.moveTo(x, y))); h.closePath(); return h; };
export const shape = (p: [number, number][]) => { const h = new THREE.Shape(); p.forEach(([x, y], i) => (i ? h.lineTo(x, y) : h.moveTo(x, y))); return h; };
/** wall panel with an arched opening; front face at z = 0 */
export function panel(w: number, y0: number, y1: number, hole: [number, number][] | null, depth: number) {
  const s = shape([[-w / 2, y0], [w / 2, y0], [w / 2, y1], [-w / 2, y1]]); if (hole) s.holes.push(path(hole));
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: !!hole, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2, bevelOffset: -0.05 }); g.translate(0, 0, -depth - (hole ? 0.05 : 0)); return g;
}
/** ring of cut stones round an arch */
export function stones(a: number, y0: number, spring: number, seed: number, size = 0.42, out = 0.12): THREE.BufferGeometry[] {
  const { pts } = lancet(a + size / 2 - 0.02, y0, spring), o: THREE.BufferGeometry[] = [], c = new THREE.CatmullRomCurve3(pts.slice(1).map(([x, y]) => new THREE.Vector3(x, y, 0)).concat(new THREE.Vector3(-a - size / 2 + 0.02, y0, 0)), false, "catmullrom", 0), L = c.getLength(), n = Math.round(L / 0.5);
  for (let i = 0; i < n; i++) { const p = c.getPointAt((i + 0.5) / n), t = c.getTangentAt((i + 0.5) / n), k = (i % 2 ? 1.16 : 1) * size; o.push(xf(block(k, L / n - 0.018, 0.34, 0.025, seed + i, 0.009), [p.x + Math.sign(p.x || 1) * (k - size) * 0.35 * Math.abs(t.y), p.y, -0.17 + out + 0.02 * rnd(seed, i)], [0, 0, Math.atan2(-t.x, t.y)])); }
  return o;
}

export function buildHall(): Piece[] {
  const { R, N, w, ground, storey, storeys, top } = HALL, out: Record<string, THREE.BufferGeometry[]> = {}, add = (m: string, g: THREE.BufferGeometry) => (out[m] ??= []).push(flat(g));
  const near = (i: number) => Math.min(i, N - i) <= 3, put = (m: string, i: number, g: THREE.BufferGeometry, edge = 1.1, off = 0) => { const u = uvBox(g, i * w + off, 0); add(m, tess(u, near(i) ? (_x, y) => (y < 7 ? 0.42 : edge) : edge).applyMatrix4(bay(i))); };

  // ── walls ────────────────────────────────────────────────────────────────
  for (let i = 0; i < N; i++) {
    const win = i === WINDOW.bay;
    if (win) { const L = lancet(WINDOW.w / 2, WINDOW.sill, WINDOW.spring); put("alcove", i, panel(w + 0.1, -0.3, ground + storey, L.pts, 1.15), 0.8); for (const g of stones(WINDOW.w / 2, WINDOW.sill, WINDOW.spring, 71, 0.46, 0.14)) put("trim", i, g, 9);
      // sill, mullions and tracery
      put("trim", i, xf(block(WINDOW.w + 1.0, 0.22, 1.05, 0.04, 5), [0, WINDOW.sill - 0.1, -0.35]), 0.4);
      for (const x of [-WINDOW.w / 6, WINDOW.w / 6]) put("trim", i, xf(block(0.13, 11.6, 0.2, 0.035, 9, 0.004), [x, WINDOW.sill + 5.8, -0.86]), 9);
      for (let k = 1; k < 6; k++) put("trim", i, xf(block(WINDOW.w, 0.12, 0.17, 0.03, k, 0.004), [0, WINDOW.sill + k * 2.05, -0.86]), 9);
      put("trim", i, xf(new THREE.TorusGeometry(0.62, 0.07, 8, 28), [0, WINDOW.spring + 1.05, -0.86]), 9); for (const s of [-1, 1]) put("trim", i, xf(new THREE.TorusGeometry(0.44, 0.055, 6, 18, Math.PI), [s * 0.9, WINDOW.spring - 0.05, -0.86]), 9);
    } else if (i === 0) { const L = lancet(1.75, 0, 4.4, 1.05); put("alcove", i, panel(w + 0.1, -0.3, ground, L.pts, 0.42), 1); put("plaster", i, xf(new THREE.PlaneGeometry(3.9, 7.4), [0, 3.7, -0.36]), 0.4); for (const g of stones(1.75, 0, 4.4, 31, 0.42, 0.1)) put("trim", i, g, 9); }
    else if (i === 1) { put("alcove", i, panel(w + 0.1, 0, ground, null, 0.4), 1); }
    else { const L = lancet(1.25, 0, 3.7); put("wall", i, panel(w + 0.1, -0.3, ground, L.pts, 0.95), 1.3); put("wall", i, xf(new THREE.PlaneGeometry(3.2, 6.6), [0, 3.3, -0.96]), 1.2); for (const g of stones(1.25, 0, 3.7, i * 17)) put("trim", i, g, 9); }
    for (let k = win ? 2 : 1; k <= storeys - 0; k++) { if (k >= storeys + 1) break; const y = floorY(k), y1 = Math.min(top, y + storey); if (y1 - y < 1) continue; const L = lancet(1.05, y + 0.14, y + 3.6); put("wall", i, panel(w + 0.1, y, y1, L.pts, 0.9), 1.6, k * 3.3); put("wall", i, xf(new THREE.PlaneGeometry(2.6, 6.2), [0, y + 3.1, -0.9]), 1.5, k * 2.1); for (const g of stones(1.05, y, y + 3.6, i * 7 + k * 101)) put("trim", i, g, 9); }
    // string course under every gallery
    for (let k = 1; k <= storeys + 1; k++) { const y = k > storeys ? top : floorY(k); if (win && k === 1) continue; put("trim", i, xf(block(w + 0.12, 0.34, 0.5, 0.06, i + k, 0.01), [0, y - 0.2, 0.05]), 1.2); put("trim", i, xf(block(w + 0.12, 0.16, 0.34, 0.04, i + k + 50, 0.01), [0, y - 0.46, 0.0]), 1.2); }
    // plinth
    if (!win) for (const s of i === 0 ? [] : [0]) put("trim", i, xf(block(i > 1 ? 0.9 : w, 0.5, 0.3, 0.05, i, 0.01), [i > 1 ? -1.75 : s, 0.25, 0.08]), 0.5); if (i > 1 && !win) put("trim", i, xf(block(0.9, 0.5, 0.3, 0.05, i, 0.01), [1.75, 0.25, 0.08]), 0.5);
  }
  // ── clustered shafts between the bays, floor to dome, then the dome ribs ─────
  for (let i = 0; i < N; i++) {
    const m = bay(i + 0.5), rr = R / Math.cos(Math.PI / N) - 0.05; const place = (g: THREE.BufferGeometry, e = 1.4) => add("trim", tess(uvBox(g, i * 2.7), near(i) ? (_x, y) => (y < 7 ? 0.5 : e) : e).applyMatrix4(m)); void rr;
    for (const [x, z, r] of [[0, 0.02, 0.24], [-0.27, -0.06, 0.13], [0.27, -0.06, 0.13]]) { for (const [y0, y1, n] of [[0, 7, near(i) ? 14 : 5], [7, top, 36]] as const) { const g = new THREE.CylinderGeometry(r, r, y1 - y0, 10, n, true), uv = g.attributes.uv; for (let q = 0; q < uv.count; q++) uv.setXY(q, uv.getX(q) * 6.283 * r, uv.getY(q) * (y1 - y0) + i); add("trim", xf(g, [x, (y0 + y1) / 2, z + 0.02]).applyMatrix4(m)); } }
    for (let k = 0; k <= storeys + 1; k++) { const y = k > storeys ? top : floorY(k); place(xf(lathe([[0.3, 0], [0.46, 0.05], [0.46, 0.18], [0.36, 0.3], [0.3, 0.42], [0.25, 0.5]], 12), [0, y, 0])); if (k) place(xf(lathe([[0.25, 0], [0.3, 0.1], [0.44, 0.34], [0.5, 0.5], [0.5, 0.62]], 12), [0, y - 0.98, 0])); }
    const pts: V3[] = []; for (let j = 0; j <= 14; j++) { const t = (j / 14) * 1.36; pts.push([0, top + Math.sin(t) * HALL.dome, (1 - Math.cos(t)) * R + 0.05]); } const cr = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))); place(taper(cr, (t) => 0.3 - 0.1 * t, 20, 7), 2);
  }
  // dome shell with an open eye in the middle
  { const pr: [number, number][] = []; for (let j = 0; j <= 16; j++) { const t = (j / 16) * 1.36; pr.push([Math.cos(t) * R + 0.1, top + Math.sin(t) * HALL.dome]); } const g = lathe(pr, 48), uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 100, uv.getY(i) * 24); g.scale(-1, 1, 1); add("wall", tess(g, 2)); add("trim", xf(new THREE.TorusGeometry(3.62, 0.34, 10, 48), [0, top + Math.sin(1.36) * HALL.dome, 0], [Math.PI / 2, 0, 0])); }
  // ── floor: worn slate, a brass ring and a compass star in the middle ─────────
  { const g = new THREE.CircleGeometry(R + 1.2, 48); g.rotateX(-Math.PI / 2); add("floor", tess(uvBox(g), (x, _y, z) => (Math.hypot(x, z + 13) < 6 ? 0.4 : 1.1), 9)); for (const r of [4.2, 4.6, 12.6]) add("brass", xf(new THREE.TorusGeometry(r, 0.035, 4, 90), [0, 0.0, 0], [Math.PI / 2, 0, 0], [1, 1, 0.35]));
    for (let k = 0; k < 16; k++) { const l = k % 4 === 0 ? 4 : k % 2 === 0 ? 2.8 : 1.7, a = (k / 16) * Math.PI * 2, s = shape([[0, 0], [0.34, 0.7], [0, l]]), s2 = shape([[0, 0], [0, l], [-0.34, 0.7]]); for (const [q, mm] of [[s, "brass"], [s2, "trim"]] as const) add(mm, xf(uvBox(new THREE.ExtrudeGeometry(q, { depth: 0.012, bevelEnabled: false })), [0, 0.006, 0], [-Math.PI / 2, 0, a])); } }
  // ── galleries: planks, joists, iron railings; level 1 stops beside Bed Nine ───
  const r1 = R - 0.05, r0 = R - 1.55;
  for (let k = 1; k <= storeys; k++) for (let i = 0; i < N; i++) {
    if (k === 1 && (i <= 1 || i >= N - 2)) continue; const y = floorY(k), m = bay(i), W0 = 2 * r0 * Math.tan(Math.PI / N), W1 = 2 * r1 * Math.tan(Math.PI / N), planks = 5;
    for (let j = 0; j < planks; j++) { const z = 0.16 + (j * 1.4) / planks, ww = W1 + ((W0 - W1) * z) / 1.5; add("wood", uvBox(xf(block(ww, 0.07, 1.4 / planks - 0.02, 0.008, i * 9 + j + k * 77, 0.003), [0, y + 0.02 + 0.008 * rnd(i, j + k), z]), 0, j * 0.31 + k).applyMatrix4(m)); }
    for (const x of [-1.5, 0, 1.5]) { add("wood", uvBox(xf(block(0.14, 0.18, 1.5, 0.012, i, 0.004), [x, y - 0.12, 0.8]), 0, 0, true).applyMatrix4(m)); add("iron", rod([x, y - 0.95, 0.12], [x, y - 0.2, 1.25], 0.028, 5).applyMatrix4(m)); }
    const z = 1.49, half = W0 / 2; add("iron", rod([-half, y + 1.06, z], [half, y + 1.06, z], 0.026, 6).applyMatrix4(m)); add("iron", rod([-half, y + 0.16, z], [half, y + 0.16, z], 0.014, 4).applyMatrix4(m)); add("iron", rod([-half, y + 0.9, z], [half, y + 0.9, z], 0.011, 4).applyMatrix4(m));
    for (let j = 0; j < 13; j++) { const x = -half + (j / 12.5) * W0; add("iron", rod([x, y + 0.05, z], [x, y + (j % 6 ? 0.9 : 1.16), z], j % 6 ? 0.009 : 0.022, j % 6 ? 3 : 5).applyMatrix4(m)); if (j % 6 === 0) add("brass", xf(new THREE.SphereGeometry(0.042, 8, 6), [x, y + 1.19, z]).applyMatrix4(m)); }
  }
  // gallery ends beside Bed Nine
  for (const i of [2, N - 3]) { const m = bay(i), y = floorY(1), s = i === 2 ? -1 : 1, x = (s * 2 * r0 * Math.tan(Math.PI / N)) / 2; for (let j = 0; j < 6; j++) add("iron", rod([x, y + 0.05, 0.2 + j * 0.25], [x, y + 1.06, 0.2 + j * 0.25], 0.011, 4).applyMatrix4(m)); add("iron", rod([x, y + 1.06, 0.1], [x, y + 1.06, 1.49], 0.026, 6).applyMatrix4(m)); }
  // ── two iron spiral stairs ───────────────────────────────────────────────
  for (const i of [6.5, 17.5]) { const m = bay(i).multiply(new THREE.Matrix4().makeTranslation(0, 0, 2.75)), H = floorY(storeys), n = Math.round(H / 0.21); add("iron", xf(cyl(0.075, 0.075, H + 1.2, 10), [0, H / 2 + 0.6, 0]).applyMatrix4(m)); const rail: V3[] = [];
    for (let k = 0; k < n; k++) { const a = k * 0.29, y = (k + 1) * (H / n); add("iron", xf(uvBox(new THREE.ExtrudeGeometry(shape([[0.06, -0.03], [1.12, -0.17], [1.12, 0.17], [0.06, 0.03]]), { depth: 0.028, bevelEnabled: false })), [0, y, 0], [-Math.PI / 2, 0, a]).applyMatrix4(m)); const p: V3 = [Math.cos(a) * 1.09, y + 0.98, -Math.sin(a) * 1.09]; rail.push(p); add("iron", rod([p[0], y, p[2]], p, 0.01, 3).applyMatrix4(m)); }
    add("iron", new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rail.map((p) => new THREE.Vector3(...p))), n * 2, 0.022, 5).applyMatrix4(m)); }
  return Object.entries(out).map(([mat, gs]) => ({ mat, geo: merge(gs) }));
}
/** solid stand-ins that only block or bounce light while baking (never drawn) */
export function buildBlockers(): THREE.BufferGeometry { return merge([xf(new THREE.BoxGeometry(0.92, 0.3, 1.95), [0, 0.52, -15.1]), xf(new THREE.BoxGeometry(0.5, 0.6, 0.45), [0.98, 0.31, -15.75])]); }
/** the stone bars of the window alone: the only small thing whose moon shadow matters */
export function windowBars() { const g: THREE.BufferGeometry[] = []; for (const x of [-WINDOW.w / 6, WINDOW.w / 6]) g.push(xf(new THREE.BoxGeometry(0.13, 11.6, 0.2), [x, WINDOW.sill + 5.8, -0.86])); for (let k = 1; k < 6; k++) g.push(xf(new THREE.BoxGeometry(WINDOW.w, 0.12, 0.17), [0, WINDOW.sill + k * 2.05, -0.86])); return merge(g).applyMatrix4(bay(WINDOW.bay)); }
