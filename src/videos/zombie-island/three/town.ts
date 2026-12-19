/** Everything built on the island on day one (no wall yet): houses, council hall, school, radio, cannery, ferry dock, farms, trees. Merged into one mesh. */
import * as THREE from "three";
import { rnd } from "../../mars-air/three/anim";
import { canvasTex, fbm } from "../../mars-air/three/mats";
import { Bag, ball, cyl, gable, unitBox, type V3 } from "./bag";
import { coast, heightAt, LH, nearRay, PLACE, RAYS, WIND } from "./terrain";

const ROOF = ["#D81E7A", "#6A1FD0", "#E0701A", "#1A58D8", "#B0149A", "#3A2AC8"], WALL = ["#D8D4FF", "#B9C6FF", "#F3CFE4", "#FFE2B8", "#A9B4F4"], TRIM = "#1A1270", FRAME = "#F4F6FF";
export interface TownGeo { solid: THREE.BufferGeometry; win: THREE.BufferGeometry; /** the trees on the lighthouse cliff (cleared on Cinder's island) */ cliff: THREE.BufferGeometry; /** trees that Juniper fells for its container wall (Part 8 on) */ site: THREE.BufferGeometry }
export const place = (p: V3, yaw: number) => new THREE.Matrix4().makeRotationY(yaw).setPosition(...p);

function house(b: Bag, w: Bag, p: V3, yaw: number, id: number) {
  const R = (k: number) => rnd(id * 13.7 + k), W = 6 + R(1) * 2.6, D = 7 + R(2) * 3.4, two = R(3) > 0.45, H = 3.4 + (two ? 2.9 : 0) + R(4) * 0.6, rh = 2.3 + R(5) * 1.3, m = place(p, yaw);
  const wall = WALL[Math.floor(R(6) * WALL.length)], roof = ROOF[Math.floor(R(7) * ROOF.length)], cz = D * (0.25 - 0.5 * R(8));
  b.add(unitBox(), wall, { m, p: [0, H / 2 - 0.5, 0], s: [W, H + 1, D] }).add(unitBox(), TRIM, { m, p: [0, 0.1, 0], s: [W + 0.16, 0.7, D + 0.16] });
  b.add(gable(), roof, { m, p: [0, H - 0.12, 0], s: [W + 0.9, rh, D + 0.8] }).add(gable(), wall, { m, p: [0, H - 0.1, 0], s: [W, rh - 0.3, D + 0.84] }).add(unitBox(), TRIM, { m, p: [0, H + rh - 0.1, 0], s: [0.28, 0.2, D + 0.9] });
  b.add(unitBox(), "#7A2A9A", { m, p: [W * 0.28, H + rh * 0.75, cz], s: [0.9, 2.2, 0.9] }).add(unitBox(), TRIM, { m, p: [W * 0.28, H + rh * 0.75 + 1.15, cz], s: [1.1, 0.22, 1.1] });
  const wn = (x: number, y: number, z: number, ry: number, k: number, ww = 1.05, hh = 1.35) => {
    const nx = Math.sin(ry), nz = Math.cos(ry), at = (d: number): V3 => [x + nx * d, y, z + nz * d], r: V3 = [0, ry, 0];
    b.add(unitBox(), FRAME, { m, p: at(0), r, s: [ww + 0.34, hh + 0.34, 0.1] });
    w.add(unitBox(), "#ffffff", { m, p: at(0.05), r, s: [ww, hh, 0.08], seed: rnd(id * 5.3 + k * 1.7) });
    { const q = new THREE.Vector3(...at(0.09)).applyMatrix4(m); WINDOWS.push({ p: [q.x, q.y, q.z], ry: ry + yaw, w: ww, h: hh }); }
    b.add(unitBox(), FRAME, { m, p: at(0.1), r, s: [0.09, hh, 0.04] }).add(unitBox(), FRAME, { m, p: at(0.1), r, s: [ww, 0.09, 0.04] });
  };
  for (const s of [0, Math.PI]) {
    const z = (D / 2) * (s ? -1 : 1);
    wn(-W * 0.27, 1.75, z, s, 1 + s); if (s) wn(W * 0.22, 1.75, z, s, 9);
    if (two) { wn(-W * 0.25, 4.6, z, s, 2 + s); wn(W * 0.25, 4.6, z, s, 3 + s); }
    wn(0, H + rh * 0.36, z + (s ? -0.42 : 0.42), s, 7 + s, 0.8, 0.9);
  }
  for (const s of [1, -1]) for (const z of [-D * 0.26, D * 0.22]) { wn((W / 2) * s, 1.75, z, (s * Math.PI) / 2, 11 + z + s * 3); if (two) wn((W / 2) * s, 4.6, z, (s * Math.PI) / 2, 15 + z + s * 3); }
  b.add(unitBox(), ROOF[(id + 2) % 6], { m, p: [W * 0.2, 1.15, D / 2 + 0.04], s: [1.25, 2.4, 0.16] }).add(gable(), roof, { m, p: [W * 0.2, 2.55, D / 2 + 0.5], s: [2, 0.6, 1.2] }).add(unitBox(), "#8C86E0", { m, p: [W * 0.2, 0, D / 2 + 0.6], s: [1.7, 0.5, 1] });
}

const LAMPS: V3[] = [];
/** every house window: centre (island space), the way it faces, size. Filled by town(). */
export const WINDOWS: { p: V3; ry: number; w: number; h: number }[] = [];
let _town: TownGeo | null = null;
export function town(): TownGeo {
  if (_town) return _town;
  const b = new Bag(), w = new Bag(), cl = new Bag(), si = new Bag();
  let id = 1;
  for (const [r, n] of [[32, 14], [48, 22], [64.5, 30], [82, 38]] as [number, number][]) for (let i = 0; i < n; i++) {
    const a = ((i + 0.5) / n) * 6.283 - 3.1416 + (rnd(id) - 0.5) * 0.03; id++;
    if (nearRay(a, r, 7.4)) continue;
    const x = Math.cos(a) * r, z = Math.sin(a) * r, off = (p: readonly number[], q: number) => Math.hypot(x - p[0], z - p[1]) < q;
    if (off(PLACE.hall, 17) || off(PLACE.school, 15) || off(PLACE.radio, 8)) continue;
    house(b, w, [x, heightAt(x, z), z], Math.atan2(-x, -z) + (rnd(id * 2.2) - 0.5) * 0.12, id);
  }
  for (const [x, z, y] of [[-96, 34, 1.2], [-120, 66, 0.4], [-168, -14, 1.9], [150, 18, 1.4], [152, 62, 1.7], [140, 82, 2.2], [44, 128, 2.6], [-70, -92, 0.5]] as V3[]) house(b, w, [x, heightAt(x, z), z], y, (id += 3));
  const win = (m: THREE.Matrix4, p: V3, s: V3, k: number) => { b.add(unitBox(), FRAME, { m, p: [p[0], p[1], p[2] - 0.04], s: [s[0] + 0.3, s[1] + 0.3, s[2]] }); w.add(unitBox(), "#fff", { m, p, s, seed: rnd(k) * 0.5 }); };

  { // council hall with the clock tower, facing the square
    const m = place([PLACE.hall[0], 7, PLACE.hall[1]], 0);
    b.add(unitBox(), "#CFCBFF", { m, p: [0, 4.4, 0], s: [22, 9.8, 13] }).add(gable(), "#3A2AC8", { m, p: [0, 9.2, 0], r: [0, Math.PI / 2, 0], s: [14.4, 5, 23.4] }).add(unitBox(), TRIM, { m, p: [0, 0.4, 0], s: [22.6, 1.4, 13.6] });
    b.add(unitBox(), "#DAD6FF", { m, p: [0, 11, 5.4], s: [6.4, 22, 6.4] }).add(unitBox(), TRIM, { m, p: [0, 16.2, 5.4], s: [7, 0.6, 7] }).add(unitBox(), TRIM, { m, p: [0, 22, 5.4], s: [7.2, 0.7, 7.2] }).add(new THREE.ConeGeometry(5.1, 7.5, 4), "#D81E7A", { m, p: [0, 26, 5.4], r: [0, Math.PI / 4, 0] }).add(cyl(0.08, 0.08, 3, 6), "#FDD43B", { m, p: [0, 31, 5.4] });
    for (const x of [-8.2, -5, 5, 8.2]) for (const y of [2.9, 6.6]) win(m, [x, y, 6.56], [1.6, 2.3, 0.1], x * 3 + y);
    for (const s of [-1, 1]) for (const z of [-4, 0, 4]) for (const y of [2.9, 6.6]) { b.add(unitBox(), FRAME, { m, p: [s * 11, y, z], s: [0.1, 2.6, 1.9] }); w.add(unitBox(), "#fff", { m, p: [s * 11.06, y, z], s: [0.08, 2.3, 1.6], seed: 0.3 }); }
    b.add(unitBox(), "#D81E7A", { m, p: [0, 2, 8.66], s: [2.8, 4, 0.2] }); for (let i = 0; i < 4; i++) b.add(unitBox(), "#9A94EC", { m, p: [0, 0.1 - i * 0.28, 9.4 + i * 0.55], s: [6 + i, 0.5, 0.9] });
    for (let r = 0; r < 4; r++) {
      const q = new THREE.Matrix4().makeRotationY((r * Math.PI) / 2).premultiply(new THREE.Matrix4().makeTranslation(0, 19, 5.4)).premultiply(m);
      w.add(cyl(2.1, 2.1, 0.1, 28), "#ffffff", { m: q, p: [0, 0, 3.24], r: [Math.PI / 2, 0, 0], seed: 0.01 });
      b.add(new THREE.TorusGeometry(2.2, 0.18, 8, 32), "#FDD43B", { m: q, p: [0, 0, 3.28] });
      for (let h = 0; h < 12; h++) b.add(unitBox(), "#14062A", { m: q, p: [Math.sin((h * Math.PI) / 6) * 1.75, Math.cos((h * Math.PI) / 6) * 1.75, 3.32], r: [0, 0, (-h * Math.PI) / 6], s: [0.09, 0.32, 0.05] });
      b.add(unitBox(), "#14062A", { m: q, p: [0.3, 0.52, 3.34], r: [0, 0, -0.52], s: [0.2, 1.3, 0.06] }).add(unitBox(), "#14062A", { m: q, p: [-0.42, 0.72, 3.36], r: [0, 0, 0.52], s: [0.14, 1.8, 0.06] });
    }
  }
  { // school
    const m = place([PLACE.school[0], 7, PLACE.school[1]], Math.PI * 1.25);
    b.add(unitBox(), "#FFD9A8", { m, p: [0, 3.6, 0], s: [20, 8, 10] }).add(gable(), "#E0701A", { m, p: [0, 7.5, 0], r: [0, Math.PI / 2, 0], s: [11.4, 3.6, 21.4] }).add(unitBox(), "#FFD9A8", { m, p: [0, 11.8, 0], s: [2.4, 3.6, 2.4] }).add(new THREE.ConeGeometry(2.2, 2.4, 4), "#D81E7A", { m, p: [0, 14.8, 0], r: [0, Math.PI / 4, 0] });
    for (let i = 0; i < 6; i++) for (const y of [2.2, 5.4]) win(m, [-8 + i * 3.2, y, 5.06], [1.8, 1.9, 0.1], i + y * 7);
  }
  { // radio room and mast
    const m = place([PLACE.radio[0], 7, PLACE.radio[1]], 0.8), S = "#8C86E0";
    b.add(unitBox(), "#A9B4F4", { m, p: [0, 1.9, 0], s: [7, 4.4, 6] }).add(unitBox(), TRIM, { m, p: [0, 4.2, 0], s: [7.6, 0.5, 6.6] }); win(m, [1.4, 2.2, 3.06], [2, 1.3, 0.1], 3);
    for (let i = 0; i < 9; i++) {
      const r0 = 1.5 - i * 0.15, y = 4.4 + i * 2.6;
      for (const [sx, sz] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) b.add(unitBox(), S, { m, p: [sx * r0 * 0.7, y + 1.3, sz * r0 * 0.7], s: [0.16, 2.7, 0.16] });
      for (let a = 0; a < 4; a++) b.add(unitBox(), S, { m, p: [Math.sin((a * Math.PI) / 2) * r0 * 0.7, y + 1.3, Math.cos((a * Math.PI) / 2) * r0 * 0.7], r: [0, (a * Math.PI) / 2, 0.75], s: [r0 * 1.8, 0.1, 0.1] });
    }
    w.add(ball(0.4, 8), "#FF2090", { m, p: [0, 28.4, 0], seed: 0.02 });
  }
  { // cannery: saw-tooth shed, cold store, chimney, slipway (outside any future wall, on the water)
    const m = place([PLACE.cannery[0], 2.8, PLACE.cannery[1]], -0.42);
    b.add(unitBox(), "#7C8CF0", { m, p: [0, 3.6, 0], s: [34, 8.4, 17] });
    for (let i = 0; i < 5; i++) { const x = -13.6 + i * 6.8; b.add(gable(), "#3A2AC8", { m, p: [x, 7.8, 0], s: [6.8, 3, 17.2] }); w.add(unitBox(), "#fff", { m, p: [x, 8.6, 8.66], s: [2.6, 0.8, 0.06], seed: 0.2 + i * 0.1 }); }
    for (let i = 0; i < 7; i++) win(m, [-14 + i * 4.6, 4, 8.56], [2.6, 1.8, 0.1], i + 70);
    b.add(unitBox(), "#D81E7A", { m, p: [4.4, 2.2, 8.6], s: [5.4, 5, 0.2] }).add(unitBox(), "#D4F4FF", { m, p: [23, 3.4, -1], s: [11, 8, 13] }).add(unitBox(), "#0089F5", { m, p: [23, 7.6, -1], s: [11.6, 0.6, 13.6] }); w.add(unitBox(), "#fff", { m, p: [23, 4, 5.56], s: [3.4, 2, 0.1], seed: 0.05 });
    b.add(cyl(1, 1.6, 20, 14), "#B0149A", { m, p: [-14, 12, -5] }).add(cyl(1.12, 1.12, 0.8, 14), "#FDD43B", { m, p: [-14, 21.6, -5] }).add(unitBox(), "#8C86E0", { m, p: [4.4, -1.6, 20], r: [0.2, 0, 0], s: [9, 0.8, 26] });
    for (let i = 0; i < 12; i++) b.add(unitBox(), ["#E0701A", "#1A58D8", "#FDD43B"][i % 3], { m, p: [-15 + (i % 4) * 1.7, 0.6 + Math.floor(i / 4) * 1.25, 12 + (i % 2) * 0.4], s: [1.5, 1.1, 1.5] });
  }
  { // ferry dock: stone quay, timber pier with lamps, crane
    const m = place([PLACE.ferryDock[0], 0, PLACE.ferryDock[1]], 0);
    b.add(unitBox(), "#6A60D0", { m, p: [4, 0.4, 0], s: [26, 5, 26] }).add(unitBox(), "#A06AD8", { m, p: [42, 1.9, 0], s: [58, 0.5, 8] });
    for (let i = 0; i < 12; i++) for (const s of [-1, 1]) {
      const x = 17 + i * 4.8; b.add(cyl(0.34, 0.4, 9, 8), "#3A1E80", { m, p: [x, -1.4, s * 3.8] });
      if (i % 2) { b.add(cyl(0.09, 0.09, 3.2, 6), TRIM, { m, p: [x, 3.6, s * 3.7] }); w.add(ball(0.26, 8), "#fff", { m, p: [x, 5.3, s * 3.7], seed: 0.01 }); }
    }
    b.add(unitBox(), "#E0701A", { m, p: [-3, 9, -8], s: [1.1, 13, 1.1] }).add(unitBox(), "#E0701A", { m, p: [4, 15, -8], s: [17, 0.9, 0.9] }).add(unitBox(), TRIM, { m, p: [11, 11.6, -8], s: [0.1, 6.4, 0.1] });
  }
  for (const [x, z] of WIND) { const y = heightAt(x, z); b.add(cyl(0.42, 0.8, 27, 12), "#E8ECFF", { p: [x, y + 13, z] }).add(unitBox(), "#E8ECFF", { p: [x, y + 27, z + 0.6], s: [1.2, 1.3, 3.4] }); }
  { const y = heightAt(-84, 104); b.add(unitBox(), "#7C8CF0", { p: [-84, y + 1.8, 104], s: [6, 4, 5] }).add(gable(), "#3A2AC8", { p: [-84, y + 3.8, 104], s: [6.8, 1.6, 5.8] }); w.add(unitBox(), "#fff", { p: [-84, y + 2, 101.4], s: [1.4, 1, 0.1], seed: 0.1 }); }
  { const y = heightAt(-108, 8); b.add(unitBox(), "#D81E7A", { p: [-108, y + 3, 8], s: [9, 7, 13] }).add(gable(), "#6A1FD0", { p: [-108, y + 6.3, 8], s: [10.4, 4.4, 14] }).add(unitBox(), "#FFE2B8", { p: [-108, y + 2.4, 14.6], s: [4, 5, 0.2] }).add(cyl(2.2, 2.2, 10, 14), "#8C86E0", { p: [-115, y + 5, 2] }).add(ball(2.3, 14), "#E8ECFF", { p: [-115, y + 10, 2] }); }
  for (const r of [19, 40, 73]) for (let i = 0, n = Math.round(r / 2.8); i < n; i++) { // street lamps
    const a = (i / n) * 6.283, x = Math.cos(a) * r, z = Math.sin(a) * r; if (Math.abs(x) < 12 && z < -14 && z > -40) continue;
    b.add(cyl(0.08, 0.12, 3.6, 6), TRIM, { p: [x, 8.8, z] }); w.add(ball(0.28, 8), "#fff", { p: [x, 10.7, z], seed: 0.01 }); LAMPS.push([x, 7, z]);
  }
  for (let i = 0; i < 620; i++) { // trees
    const x = (rnd(i * 1.3) - 0.5) * 400, z = (rnd(i * 2.7 + 5) - 0.5) * 400; if (coast(x, z) < 16 || Math.hypot(x, z) < 97 || (Math.abs(x + 138) < 40 && Math.abs(z - 20) < 40)) continue;
    if (Math.hypot(x - LH.x, z - LH.z) < 30 || Math.hypot(x - 80, z - 150) < 38 || Math.hypot(x - 178, z - 42) < 28 || Math.hypot(x + 108, z + 104) < 26 || Math.hypot(x + 95, z - 128) < 42 || fbm(x * 0.02 + 8, z * 0.02, 3) < 0.4) continue;
    const y = heightAt(x, z); if (y < 4) continue; const k = 0.8 + rnd(i + 0.2) * 0.8, b2 = Math.hypot(x - LH.x, z - LH.z) < 62 ? cl : Math.hypot(x, z) < 101.5 || Math.hypot(x + 81, z + 80) < 34 ? si : b;
    b2.add(cyl(0.22, 0.34, 2.4, 6), "#3A1E80", { p: [x, y + 0.9, z], s: k }); for (let q = 0; q < 3; q++) b2.add(new THREE.ConeGeometry(2.3 - q * 0.6, 3.4, 8), ["#0B6A58", "#0E8A4A", "#084A70", "#1FA044"][i % 4], { p: [x, y + (3 + q * 1.8) * k, z], r: [0, i, 0], s: k });
  }
  for (let i = 0; i < 260; i++) { // shore rocks
    const a = rnd(i * 3.7) * 6.283, r = 150 + rnd(i * 5.1) * 70, x = Math.cos(a) * r, z = Math.sin(a) * r, d = coast(x, z); if (d > 12 || d < -34 || Math.hypot(x + 120, z + 122) < 30) continue;
    const s = 0.7 + Math.pow(rnd(i * 9.1), 3) * 4.2; b.add(new THREE.DodecahedronGeometry(1, 0), ["#4B2AA8", "#3A1E80", "#6A3AB8"][i % 3], { p: [x, heightAt(x, z) + s * 0.2, z], r: [i, i * 2, i * 3], s: [s, s * 0.75, s * 1.1] });
  }
  return (_town = { solid: b.geo(), win: w.geo(), cliff: cl.geo(), site: si.geo() });
}

export function boat(i: number) {
  const b = new Bag(), hull = ["#D81E7A", "#1A58D8", "#E0701A", "#6A1FD0"][i % 4], g = new THREE.BoxGeometry(11, 2.2, 3.8, 10, 2, 4), p = g.attributes.position as THREE.BufferAttribute;
  for (let k = 0; k < p.count; k++) { const y = p.getY(k), n = Math.max(0, p.getX(k) / 5.5 - 0.1) / 0.9; p.setZ(k, p.getZ(k) * (1 - n * n * 0.95) * (y < -0.5 ? 0.62 : 1)); p.setY(k, y + n * n * 0.9 * (y > 0 ? 1 : 0.5)); }
  g.computeVertexNormals();
  b.add(g, hull, { p: [0, 0.3, 0] }).add(unitBox(), FRAME, { p: [-1.6, 2.4, 0], s: [3.4, 2.4, 2.4] }).add(unitBox(), TRIM, { p: [-1.6, 3.75, 0], s: [3.9, 0.25, 2.8] }).add(unitBox(), "#00DCFF", { p: [0.14, 2.7, 0], s: [0.08, 1, 1.8] }).add(cyl(0.07, 0.1, 5, 6), "#FDD43B", { p: [1.6, 3.6, 0] }).add(unitBox(), "#FDD43B", { p: [0.2, 5.4, 0], r: [0, 0, 0.5], s: [3.2, 0.08, 0.08] });
  const m = new THREE.Mesh(b.geo(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, envMapIntensity: 0.6 })), o = new THREE.Group();
  m.castShadow = m.receiveShadow = true; o.add(m);
  return o;
}

/** soft warm pools on the paving under every street lamp and along the square */
export function poolGeo() {
  town(); const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  LAMPS.forEach(([x, , z], i) => { const r = 6.2, k = i * 4; for (const [a, c] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { pos.push(x + a * r, 7.12 + (i % 3) * 0.015, z + c * r); uv.push((a + 1) / 2, (c + 1) / 2); } idx.push(k, k + 2, k + 1, k, k + 3, k + 2); });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}

/** paved square, ring streets and the five roads out of town (flat, on the plateau at y = 7) */
export function streetGeo() {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  const quad = (a: V3, b: V3, c: V3, d: V3) => { const k = pos.length / 3; for (const p of [a, b, c, d]) { pos.push(...p); uv.push(p[0] / 7, p[2] / 7); } idx.push(k, k + 1, k + 2, k, k + 2, k + 3); };
  const ring = (r0: number, r1: number, y: number) => { for (let i = 0; i < 96; i++) { const a = (i / 96) * 6.28319, b = ((i + 1) / 96) * 6.28319; quad([Math.cos(a) * r0, y, Math.sin(a) * r0], [Math.cos(b) * r0, y, Math.sin(b) * r0], [Math.cos(b) * r1, y, Math.sin(b) * r1], [Math.cos(a) * r1, y, Math.sin(a) * r1]); } };
  ring(0, 21.5, 7.07); ring(38, 42.4, 7.05); ring(54.4, 58.2, 7.05); ring(71.6, 75.4, 7.05);
  for (const a of RAYS) for (let i = 0; i < 18; i++) { const r0 = 20 + i * 4.6, r1 = r0 + 4.7, cx = Math.cos(a), cz = Math.sin(a), w = 3.1, y = (r: number) => 0.09 + Math.max(7, ...[-w, 0, w].map((o) => heightAt(cx * r - cz * o, cz * r + cx * o))), p = (r: number, s: number): V3 => [cx * r - cz * w * s, y(r), cz * r + cx * w * s]; quad(p(r0, 1), p(r0, -1), p(r1, -1), p(r1, 1)); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const n = g.attributes.normal as THREE.BufferAttribute; for (let i = 0; i < n.count; i++) if (n.getY(i) < 0) n.setXYZ(i, -n.getX(i), -n.getY(i), -n.getZ(i));
  return g;
}
let _street: THREE.MeshStandardMaterial | null = null;
export function streetMat() {
  if (_street) return _street;
  const sets = (c: boolean) => { const t = canvasTex(512, 512, (x) => { x.fillStyle = c ? "#2A1C80" : "#222"; x.fillRect(0, 0, 512, 512); for (let j = 0; j < 12; j++) for (let i = 0; i < 12; i++) { const s = rnd(i * 3.1 + j * 17.7), ox = j % 2 ? 21 : 0, v = 150 + s * 90; x.fillStyle = c ? ["#5A48C4", "#6652D0", "#4C3CB4", "#7458C8"][Math.floor(s * 4)] : `rgb(${v},${v},${v})`; for (const w of [0, -512]) { x.beginPath(); x.roundRect(i * 42.67 + ox + 2 + w, j * 42.67 + 2, 38, 38, 9); x.fill(); } } }, c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
  return (_street = new THREE.MeshStandardMaterial({ map: sets(true), bumpMap: sets(false), bumpScale: 2, roughness: 0.55, envMapIntensity: 0.55, side: THREE.DoubleSide }));
}
