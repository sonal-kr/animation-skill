/**
 * Part 4 (7634 to 10380): what is real, what our dead can do, and the three tests.
 *   the map-room table → the lens goes under the table's sea → (water) → up at the real Holy Island road: the tide takes it twice a day, a car is caught
 *   → (a leaf sweeps past) → a rainforest at ant height: one spore, a climb, a bite, a stalk → (spores fill the lens)
 *   → our causeway at night: one bite, six hours, one of them; they follow noise, then light; they walk; the tide closes over them … and eyes glow under the water
 *   → (dark water) → out of the table's sea again: three test badges for day 120.
 * Facts shown: Holy Island (Lindisfarne) is cut off by the tide twice a day; Ophiocordyceps ants climb, bite a leaf vein and a stalk grows from the head.
 */
import * as THREE from "three";
import { clamp01, inOut, lerp, pulse, rnd, sp, ss, wob, type Key } from "../../mars-air/three/anim";
import { EXTRAS } from "../../mars-air/three/colonist";
import { col, glow, halo, label, lathe, matte, mesh, metal, mixc, paint, rbox, setGlow, shadows, softTex } from "../../mars-air/three/mats";
import { W4 as W } from "../cues";
import { PAL } from "../palette";
import { createPart3, KEYS as KEYS3 } from "../part3/world";
import { ball, cyl, unitBox } from "../three/bag";
import { glideCam } from "../three/cam";
import { Forest, LeafWipe, SporeVeil, STEM, WOOD } from "../three/forest";
import { HOLY, HolyIsland, WaterVeil } from "../three/holyisland";
import { islander } from "../three/lamproom";
import { carrierGeo } from "../three/projection";
import { skyU } from "../three/sea";
import { LAB } from "../three/table";
import { ISLE_X, LOW, roadAt, roadY } from "../three/terrain";

type V3 = [number, number, number];
export const CUTS = [7722, 8392, 8962, 9684];
const JX = ISLE_X.juniper, U0 = 0.46, RP = roadAt(U0), TT = roadAt(U0 + 0.01).sub(RP).normalize(), Y0 = roadY(U0) + 0.1;
/** a point on our causeway: s to the right, y above the road, d towards the island (the camera side); −d is towards the mainland */
export const cw = (s: number, y: number, d: number): V3 => [JX + RP.x - TT.z * s - TT.x * d, Y0 + y, RP.z + TT.x * s - TT.z * d];
const k = (f: number, p: V3, l: V3, fov: number): Key => ({ f, v: [...p, ...l, fov] });
const at = (o: V3) => (f: number, p: V3, l: V3, fov: number): Key => k(f, [p[0] + o[0], p[1] + o[1], p[2] + o[2]], [l[0] + o[0], l[1] + o[1], l[2] + o[2]], fov);
const lb = at(LAB), hl = at(HOLY), fr = at(WOOD), ck = (f: number, p: V3, l: V3, fov: number): Key => k(f, cw(...p), cw(...l), fov);
const LAST = KEYS3[KEYS3.length - 1];
export const KEYS: Key[] = [
  ...KEYS3.filter((q) => q.f >= 7204), { f: LAST.f + 1, v: LAST.v },
  lb(7684, [0.9, 3.0, 8.4], [1.2, 0.1, 3.2], 46),
  lb(7721, [1.0, 0.35, 5.4], [1.1, 0.15, 1.5], 48),
  // the real road
  hl(7722, [-4.2, 1.2, 15], [0, 1.8, -30], 50),
  hl(7772, [-3.9, 2.0, 13.2], [8, 4.4, -80], 48),
  hl(7860, [-3.2, 3.0, 10.4], [18, 7.6, -110], 46),
  hl(7950, [-3.4, 3.8, 7.6], [15, 5.6, -90], 46),
  hl(8062, [-4.8, 4.3, 4.8], [8, 3.0, -50], 46),
  hl(8112, [-6.6, 3.5, 1.4], [2.4, 1.2, -15], 44),
  hl(8178, [-6.6, 3.0, -4.6], [1.2, 1.35, -13.4], 42),
  hl(8296, [-5.8, 2.7, -6.8], [1.3, 1.55, -13.4], 41),
  hl(8391, [-5.2, 3.1, -7.6], [1.8, 2.6, -13.8], 42),
  // the real fungus
  fr(8392, [-9.6, 3.2, 12.4], [-10.6, 1.4, 1], 42),
  fr(8470, [-9.2, 2.6, 9.4], [-9.3, 1.35, 1], 41),
  fr(8548, [-7.0, 2.3, 6.4], [-7.1, 1.3, 1], 40),
  fr(8612, [-6.5, 2.2, 5.9], [-6.8, 1.35, 1], 40),
  fr(8660, [1.0, 3.2, 8.8], [-0.2, 2.2, 0.4], 42),
  fr(8682, [2.0, 5.2, 7.6], [0.1, 4.4, 0.3], 42),
  fr(8706, [2.9, 8.9, 7.0], [0.3, 8.7, 0.2], 42),
  fr(8746, [4.0, 12.2, 7.0], [1.4, 13.7, 0.2], 41),
  fr(8796, [4.6, 12.0, 5.4], [3.2, 13.7, 0], 39),
  fr(8862, [4.9, 11.9, 5.5], [3.5, 13.3, 0], 39),
  fr(8922, [5.2, 11.6, 6.2], [3.8, 12.6, 0], 40),
  fr(8961, [4.5, 11.8, 4.6], [4.2, 12.0, 0], 40),
  // our dead
  ck(8962, [0.5, 1.6, 4.4], [0, 1.3, -2], 40),
  ck(9062, [0.35, 1.6, 3.2], [0, 1.22, 0], 38),
  ck(9112, [-0.2, 1.5, 2.15], [-0.12, 1.24, 0], 37),
  ck(9176, [-0.35, 1.55, 2.6], [0, 1.25, 0], 38),
  ck(9216, [0.02, 1.62, 1.95], [0, 1.4, 0], 37),
  ck(9262, [1.3, 3.5, 7.4], [0, 1.1, -5], 42),
  ck(9360, [1.0, 4.0, 8.6], [0, 1.0, -5], 43),
  ck(9398, [-1.7, 0.62, 7.2], [-0.2, 0.95, -4], 42),
  ck(9424, [-2.0, 1.1, 8.0], [-0.1, 1.0, -4], 42),
  ck(9480, [-1.6, 4.0, 9.4], [0, 1.4, -6], 43),
  ck(9560, [-0.6, 3.9, 8.6], [0, 1.6, -8], 43),
  ck(9683, [0, 2.9, 6.6], [0, 1.7, -8], 43),
  // the tests
  lb(9684, [0, 0.3, 6.9], [0, 0.6, 0], 46),
  lb(9748, [0, 2.95, 9.5], [0, 1.6, 0], 44),
  lb(9826, [0, 3.0, 9.2], [0, 1.65, 0], 44),
  lb(9880, [-2.5, 2.7, 7.6], [-2.5, 1.75, 0], 43),
  lb(9962, [-2.2, 2.6, 7.3], [-2.3, 1.75, 0], 43),
  lb(10018, [0, 2.6, 7.5], [0, 1.75, 0], 43),
  lb(10094, [0.15, 2.55, 7.2], [0.1, 1.75, 0], 43),
  lb(10150, [2.5, 2.7, 7.6], [2.5, 1.75, 0], 43),
  lb(10246, [2.3, 2.6, 7.3], [2.4, 1.75, 0], 43),
  lb(10306, [0, 3.0, 9.5], [0, 1.6, 0], 44),
  lb(10400, [0, 2.95, 9.0], [0, 1.62, 0], 44),
];

export function createPart4(env: THREE.Texture) {
  const p3 = createPart3(env), { scene, camera, lens, set } = p3, { table: T, isles, roads, main, sea, sky, sun, moon, hemi, near, far, lights, wind, fog } = set, all = [...scene.children];
  const keep = new Set<THREE.Object3D>([sky, sea.mesh, main.root, isles[0].root, roads[0].root, sun, sun.target, moon, moon.target, hemi, ...near.map((q) => q.mesh), ...far.map((q) => q.mesh)]);
  const holy = new HolyIsland(), wood = new Forest(), water = new WaterVeil(), leaf = new LeafWipe(), spores = new SporeVeil(); scene.add(holy.root, wood.root, water.mesh, leaf.mesh, spores.mesh);
  const twice = label("2× A DAY", 1, "#FFFFFF", 1.25, 900, 6); twice.position.set(-9.5, 9.6, -34); twice.scale.setScalar(0.001); holy.root.add(twice);

  // ── our causeway: one person, a bite, six hours ──
  const night = new THREE.Group(); scene.add(night); const man = islander(EXTRAS[7], 90, PAL.orange, PAL.blue), mats: { m: THREE.MeshStandardMaterial; a: THREE.Color; b: THREE.Color }[] = []; night.add(man.root);
  man.root.traverse((o) => { const q = o as THREE.Mesh; if (!q.isMesh) return; const m0 = q.material as THREE.MeshStandardMaterial; if (!m0.isMeshStandardMaterial) return; const m = m0.clone(), lum = m.color.r * 0.3 + m.color.g * 0.5 + m.color.b * 0.2; q.material = m; mats.push({ m, a: m.color.clone(), b: mixc("#141258", "#6A86D8", Math.min(1, lum * 1.1)) }); });
  const eyes = [-1, 1].map((s) => { const e = mesh(new THREE.SphereGeometry(0.0185, 14, 10), glow(PAL.yellow, 9), [s * 0.0405, 0.116, 0.1015], [0, 0, 0], [1, 0.9, 0.5]); man.head.add(e); return e; });
  const bite = new THREE.Group(); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const a = (i / 4 - 0.5) * 2.1; bite.add(mesh(new THREE.SphereGeometry(0.0085, 10, 8), glow(PAL.yellow, 3.5), [Math.sin(a) * 0.034, s * (0.012 + Math.cos(a) * 0.022), 0], [0, 0, 0], [0.8, 1.3, 0.5])); } const bite2 = bite.clone(); bite2.position.z = -0.108; bite.add(bite2); const bh = halo(PAL.yellow, 0.42, 0.5); bh.position.z = -0.054; bite.add(bh); bite.position.set(0.01, -0.12, 0.054); man.joint("elR").add(bite);
  const hours = Array.from({ length: 6 }, (_, i) => { const m = glow(PAL.cyan, 1.8), o = mesh(new THREE.TorusGeometry(0.92, 0.035, 10, 26, Math.PI / 3 - 0.14), m); o.rotation.set(Math.PI / 2, 0, 0); const g = new THREE.Group(); g.add(o); g.rotation.y = (i * Math.PI) / 3 + 0.3; night.add(g); return { g, m }; }), hNum = [6, 5, 4, 3, 2, 1, 0].map((n) => { const l = label(`${n} ${n === 1 ? "HOUR" : "HOURS"}`, 0.2, n ? PAL.cyan : PAL.yellow, 1.5, 900, 4); night.add(l); return l; });
  const post = new THREE.Group(); post.add(mesh(cyl(0.05, 0.07, 3.7, 10), metal("#2A1A90"), [0, 1.85, 0]), mesh(cyl(0.035, 0.035, 0.9, 8), metal("#2A1A90"), [0.4, 3.68, 0], [0, 0, Math.PI / 2]), mesh(new THREE.ConeGeometry(0.24, 0.2, 20, 1, true), metal("#E8A828", { side: THREE.DoubleSide }), [0.82, 3.6, 0]), mesh(ball(0.09, 14), glow("#FFD890", 4), [0.82, 3.52, 0])); const pl = halo("#FFC870", 1.7, 0.5); pl.position.set(0.82, 3.52, 0); post.add(pl); post.position.set(...cw(-2.6, -0.1, -0.5)); post.rotation.y = Math.atan2(-TT.x, -TT.z); night.add(post);
  const lampS = new THREE.SpotLight("#FFDCA8", 0, 14, 0.62, 0.8, 1.1); lampS.position.set(...cw(-1.5, 4.4, 1.2)); lampS.target.position.set(...cw(0, 0.6, 0)); lampS.castShadow = true; lampS.shadow.mapSize.set(1024, 1024); lampS.shadow.bias = -0.0006; lampS.shadow.normalBias = 0.02; const rimN = new THREE.PointLight(PAL.azure, 0, 12, 1.3); rimN.position.set(...cw(1.6, 2.6, -2.4)); const beamS = new THREE.SpotLight("#C8FFB0", 0, 70, 0.13, 0.6, 0.9); beamS.position.set(...cw(-16, 15, 24)); night.add(lampS, lampS.target, rimN, beamS, beamS.target);
  // a bell buoy on a post: the noise
  const bell = new THREE.Group(), swing = new THREE.Group(); for (const s of [-1, 1]) bell.add(mesh(cyl(0.05, 0.06, 2.9, 8), metal("#E8ECFF"), [s * 0.52, 1.1, 0])); bell.add(mesh(cyl(0.045, 0.045, 1.2, 8), metal("#E8ECFF"), [0, 2.5, 0], [0, 0, Math.PI / 2])); swing.add(mesh(lathe([[0.02, 0], [0.1, -0.02], [0.17, -0.12], [0.2, -0.34], [0.3, -0.52], [0.33, -0.56], [0.28, -0.56]], 32), metal("#FFB820", { side: THREE.DoubleSide, roughness: 0.22 })), mesh(ball(0.06, 12), metal("#8A5A10"), [0, -0.52, 0])); swing.position.y = 2.46; bell.add(swing); bell.position.set(...cw(4.2, -0.2, -3.4)); bell.rotation.y = Math.atan2(-TT.x, -TT.z); night.add(bell); shadows(bell); shadows(post);
  const rings = [0, 1, 2, 3, 4].map(() => { const m = new THREE.MeshBasicMaterial({ color: col(PAL.sun, 1.6), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }), o = new THREE.Mesh(new THREE.TorusGeometry(1, 0.016, 8, 64), m); o.renderOrder = 8; night.add(o); return { o, m }; });
  // eyes under the water
  const EN = 90, eg = new THREE.BufferGeometry(); eg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(EN * 6), 3)); const em = new THREE.PointsMaterial({ map: softTex(), color: new THREE.Color(0, 0, 0), size: 0.27, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }), under = new THREE.Points(eg, em); under.frustumCulled = false; under.renderOrder = 8; night.add(under);
  const mist = Array.from({ length: 22 }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex(), color: i % 3 ? "#4A34C0" : "#8A2AA0", transparent: true, opacity: 0.16, depthWrite: false, fog: false })); s.position.set(...cw((rnd(i) - 0.5) * 30, 0.6 + rnd(i * 3) * 1.6, -7 - rnd(i * 5) * 46)); s.scale.set(11 + rnd(i * 7) * 14, 2.4 + rnd(i * 9) * 2.6, 1); s.renderOrder = 4; night.add(s); return s; });

  // ── three test badges ──
  const badge = (c: string, n: string, q: string) => {
    const g = new THREE.Group(), hex = (r: number) => { const s = new THREE.Shape(); for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.2832 + Math.PI / 6; i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r); } s.closePath(); return s; }, ex = (r: number, d: number, b: number) => new THREE.ExtrudeGeometry(hex(r), { depth: d, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelSegments: 4 });
    const rim = glow(c, 1.2); g.add(mesh(ex(1.16, 0.12, 0.05), metal("#E8A828", { roughness: 0.25 }), [0, 0, -0.16]), mesh(ex(1.04, 0.1, 0.03), matte("#1A0E80"), [0, 0, -0.04])); for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.2832 + Math.PI / 3; g.add(mesh(rbox(0.94, 0.035, 0.03, 0.01), rim, [Math.cos(a) * 0.86, Math.sin(a) * 0.86, 0.12], [0, 0, a + Math.PI / 2])); }
    const num = label(n, 0.24, "#FFFFFF", 1.15, 900, 4); num.position.set(0, 0.66, 0.15); const ask = new THREE.Group(), t = label(q, 0.25, c, 1.5, 900, 3), pw = 0.162 * q.length + 0.5; t.position.z = 0.1; ask.add(t, mesh(rbox(pw, 0.56, 0.08, 0.2), glow(c, 0.7), [0, 0, 0]), mesh(rbox(pw - 0.07, 0.49, 0.1, 0.18), matte("#120860"), [0, 0, 0.01])); ask.position.set(0, -1.34, 0.36); g.add(num, ask); T.root.add(g); return { g, rim, ask, icon: new THREE.Group() };
  };
  const B = [badge(PAL.pink, "TEST 1", "DID THE DEAD GET IN?"), badge(PAL.lime, "TEST 2", "HOW MANY ARE ALIVE?"), badge(PAL.cyan, "TEST 3", "HOW MANY STAY?")]; B.forEach((b) => { b.icon.position.set(0, -0.1, 0.14); b.g.add(b.icon); });
  const bricks: THREE.Object3D[] = []; { const ma = paint("#FF6AB8", { roughness: 0.45 }), mb = paint("#D81E7A", { roughness: 0.45 }); for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const w = r % 2 && (c === 0 || c === 3) ? 0.15 : 0.31, x = r % 2 ? [-0.555, -0.31, 0.02, 0.265][c] + (c > 1 ? 0.16 : 0.0) : -0.495 + c * 0.33, o = mesh(rbox(w, 0.19, 0.14, 0.025), (r + c) % 2 ? ma : mb, [x, -0.4 + r * 0.215, 0.06]); B[0].icon.add(o); if (r === 1 && (c === 1 || c === 2)) bricks.push(o); } } const peek = [-1, 1].map((s) => { const e = mesh(ball(0.03, 12), glow(PAL.yellow, 5), [s * 0.065 - 0.06, -0.18, 0.0]); B[0].icon.add(e); return e; });
  { const p = paint(PAL.lime, { roughness: 0.4 }); for (const [x, s] of [[-0.42, 0.74], [0.42, 0.74], [0, 1]] as const) B[1].icon.add(mesh(new THREE.SphereGeometry(0.15 * s, 22, 16), p, [x, 0.2 * s + 0.02, s === 1 ? 0.1 : 0]), mesh(new THREE.CapsuleGeometry(0.19 * s, 0.16 * s, 8, 20), p, [x, -0.16 * s, s === 1 ? 0.1 : 0], [0, 0, 0], [1.15, 1, 0.7])); } const cnt = Array.from({ length: 24 }, (_, i) => { const l = label(i === 0 ? "1,000" : i === 23 ? "?" : String(Math.round(1000 - i * 26 - rnd(i) * 20)), 0.27, "#FFFFFF", 1.3); l.position.set(0, -0.52, 0.24); B[1].icon.add(l); return l; });
  const ship = new THREE.Mesh(carrierGeo(), new THREE.MeshPhysicalMaterial({ color: "#7AD8FF", roughness: 0.35, metalness: 0.3, clearcoat: 0.6 })); ship.scale.setScalar(0.0036); ship.rotation.y = 0.16; ship.position.set(0.02, -0.12, 0.14); B[2].icon.add(ship); const waves = [0, 1].map((r) => { const g = new THREE.Group(); for (let i = 0; i < 5; i++) g.add(mesh(new THREE.TorusGeometry(0.13, 0.022, 8, 18, Math.PI), glow(PAL.blue, 1.4), [-0.52 + i * 0.26, 0, 0], [0, 0, Math.PI])); g.position.set(r * 0.13, -0.2 - r * 0.14, 0.2); B[2].icon.add(g); return g; });
  B.forEach((b) => shadows(b.g)); const d120 = label("DAY 120", 0.62, PAL.sun, 1.5, 900, 8); T.root.add(d120);
  const bl = new THREE.SpotLight("#FFF0E0", 0, 22, 0.6, 0.9, 1.1); bl.position.set(1.5, 6.5, 9.5); bl.target.position.set(0, 1.7, 0); T.root.add(bl, bl.target);

  const look = new THREE.Vector3(), v = new THREE.Vector3(), a1 = new THREE.Vector3(), a2 = new THREE.Vector3(), a3 = new THREE.Vector3(), mA = new THREE.Matrix4(), qA = new THREE.Quaternion(), qB = new THREE.Quaternion(), fireC = new THREE.Color("#FF6A10"); let tide = LOW;
  const basis = (fw: THREE.Vector3, up: THREE.Vector3, q: THREE.Quaternion) => { a1.copy(fw).normalize(); a2.copy(up).addScaledVector(a1, -up.dot(a1)).normalize(); a3.crossVectors(a1, a2); return q.setFromRotationMatrix(mA.makeBasis(a1, a2, a3)); };
  const X = new THREE.Vector3(1, 0, 0), UP = new THREE.Vector3(0, 1, 0);
  /** hero ant: 0 on the branch · 1 on the stem · 2 under the leaf */
  const stemPose = (y: number, p: THREE.Vector3, q: THREE.Quaternion) => { const u = clamp01((y + 0.5) / 21.5), c = STEM.getPointAt(u), t = STEM.getTangentAt(u); p.set(c.x + 0.02, c.y, c.z + 0.36); return basis(t, v.set(0, 0, 1), q); };
  const leafPose = (u: number, p: THREE.Vector3, q: THREE.Quaternion) => { wood.leaf.updateMatrix(); const M = wood.leaf.matrix, pt = (w: number) => new THREE.Vector3(w * 9.5, -2.0 * w * w + 0.02, 0).applyMatrix4(M), c = pt(u), d = pt(u + 0.02).sub(c); const nrm = new THREE.Vector3(0, -1, 0).transformDirection(M); p.copy(c).addScaledVector(nrm, 0.02); return basis(d, nrm, q); };
  const pB = new THREE.Vector3();

  const update = (f: number) => {
    const A = f < CUTS[0], H = f >= CUTS[0] && f < CUTS[1], F = f >= CUTS[1] && f < CUTS[2], N = f >= CUTS[2] && f < CUTS[3], D = f >= CUTS[3];
    all.forEach((o) => (o.visible = A || D ? true : N ? keep.has(o) : false)); if (A || D) p3.update(f); holy.root.visible = H; wood.root.visible = F; night.visible = N; scene.environmentIntensity = H ? 0.75 : F ? 0.45 : N ? 0.4 : 0.42;
    const c = glideCam(KEYS, f, CUTS), hand = H ? 0.03 : F ? 0.015 : N ? 0.012 : 0.02; camera.position.set(c[0] + wob(f, 1, 260) * hand, c[1] + wob(f, 2, 310) * hand, c[2] + wob(f, 5, 290) * hand); look.set(c[3] + wob(f, 3, 280) * hand, c[4] + wob(f, 4, 330) * hand, c[5]);
    camera.position.y += Math.sin(f * 1.9) * (pulse(f, 8780, 6) * 0.03 + pulse(f, 9386, 7) * 0.02 + pulse(f, 9410, 7) * 0.02); camera.up.set(0, 1, 0); camera.lookAt(look); camera.fov = c[6]; camera.near = H ? 0.2 : 0.06; if (H) camera.rotateZ(0.02 * Math.sin(f / 90)); camera.updateMatrixWorld();

    // ── covers ──
    water.set(f < 7760 + 20 ? (f < CUTS[0] ? -0.12 + 1.25 * Math.pow(clamp01((f - 7690) / 30), 1.4) : 1.13 - 1.27 * ss(f, 7728, 7772)) : f < CUTS[3] ? -0.12 + 1.25 * Math.pow(clamp01((f - 9644) / 37), 1.5) : 1.13 - 1.27 * ss(f, 9692, 9736), f, f > 9000 ? 1 : 0);
    leaf.set(f > 8320 && f < 8460 ? (f < CUTS[1] ? lerp(1.95, 0, 1 - Math.pow(1 - clamp01((f - 8338) / 50), 2.2)) : -1.95 * Math.pow(clamp01((f - 8396) / 48), 1.7)) : 2); spores.set(f < CUTS[2] ? ss(f, 8932, 8960) : 1 - ss(f, 8966, 9016), f);
    const cover = Math.max(water.mesh.visible ? clamp01(water.mesh.material.uniforms.l.value as number) : 0, leaf.mesh.visible ? 1 - clamp01(Math.abs(leaf.mesh.material.uniforms.x.value as number)) : 0, spores.mesh.visible ? (spores.mesh.material.uniforms.k.value as number) : 0);
    let foc: [THREE.Vector3, number] | null = null; lens.ao = 0.4; lens.exposure = 1.06; lens.fade = 0; lens.bloom = 1; lens.vignette = 0.64; lens.saturation = 1.1;

    // ── Holy Island ──
    if (H) {
      const tw = clamp01((f - 8018) / 62), cyc = f < 8018 ? lerp(lerp(2.3, -0.9, ss(f, 7726, 7786)), 1.0, ss(f, 7936, 8014)) : f < 8080 ? 0.05 + 0.95 * Math.cos(tw * Math.PI * 3) : lerp(-0.9, 1.02, ss(f, 8116, 8206)), carZ = f < 8092 ? 60 : lerp(46, -13.4, 1 - Math.pow(1 - clamp01((f - 8092) / 74), 2));
      const hz = f > 8168 ? (Math.sin((f - 8168) * 0.19) > 0 ? 1 : 0.05) : 0; holy.update(f, { level: cyc + 0.05 * Math.sin(f * 0.05), turn: f < 8018 ? 0.02 : f < 8080 ? 0.02 + tw : 0.06, dusk: f > 8018 && f < 8080 ? Math.pow(Math.sin(tw * Math.PI), 2) * 0.9 : 0.1 * ss(f, 8200, 8390), carZ, haz: hz, float: ss(f, 8180, 8220), on: 1 }); holy.car.visible = f > 8088;
      { const s = sp(f, W.twice - 4, "SNAPPY_POP") * (1 - ss(f, 8092, 8108)); twice.visible = s > 0.01 && f > W.twice - 4; twice.scale.setScalar(Math.max(0.001, s * 3.1)); twice.quaternion.copy(camera.quaternion); }
      const up = clamp01((f - 8176) / 24), d = holy.driver, wv = ss(f, 8204, 8222); d.root.visible = f > 8170; d.root.position.set(1.4 + lerp(1.7, 0, up), lerp(-0.5, 1.6, Math.min(1, up * 1.35)) + Math.sin(up * Math.PI) * 0.5 + holy.car.position.y, carZ + 0.15); d.root.rotation.y = -1.35; d.pose({ spine: [0.04, 0, 0.04 * Math.sin(f * 0.1)], head: [-0.05, 0.1 * Math.sin(f * 0.07), 0], legL: 0.5 * (1 - up), knL: 0.9 * (1 - up), shL: [lerp(0.6, 2.65 + 0.25 * Math.sin(f * 0.3), wv), 0, lerp(0.2, 0.35, wv)], elL: lerp(0.5, 0.25 + 0.2 * Math.sin(f * 0.3 + 0.6), wv), shR: [lerp(0.6, 2.65 + 0.25 * Math.sin(f * 0.3 + 1), wv), 0, lerp(-0.2, -0.0, wv)], elR: lerp(0.5, 0.2, wv) }); d.live(f);
      lens.ao = 0.9; lens.exposure = 0.98; lens.vignette = 0.4; lens.bloom = 0.8;
    }

    // ── the ant ──
    if (F) {
      const h = wood.hero, leave = ss(f, 8624, 8662), ub = f < 8562 ? lerp(0.62, 0.765, (f - 8392) / 170) : lerp(0.765, 1.0, leave), climbing = f >= 8662, y = lerp(0.5, 13.6, ss(f, 8660, 8738)), lu = lerp(0.05, 0.335, ss(f, 8740, 8776)), on = 1;
      if (!climbing) wood.onBranch(h, ub); else { stemPose(y, h.root.position, qA); if (f > 8726) { leafPose(lu, pB, qB); const t = ss(f, 8726, 8754); h.root.position.lerp(pB, t); qA.slerp(qB, t); } if (f < 8676) { const t = ss(f, 8660, 8674); const p0 = h.root.position.clone(), q0 = qA.clone(); wood.onBranch(h, 1); h.root.updateMatrix(); qB.copy(h.root.quaternion); h.root.position.lerp(p0, t); qA.copy(qB).slerp(q0, t); } h.root.quaternion.copy(qA); }
      const inf = ss(f, W.takes - 4, W.carpenter + 10), tw2 = inOut(f, 8546, 8622, 8) + 0.4 * inOut(f, 8776, 8800, 5), wk = f < 8562 ? f * 0.42 : climbing ? f * (f < 8776 ? 0.75 : 0) : 8562 * 0.42 + leave * 24; h.update(f, { walk: f >= 8776 ? 1.2 : wk, infected: inf, jaw: f > 8740 ? ss(f, W.down - 6, W.down + 3) : 0.35 + 0.2 * Math.sin(f * 0.1), grow: ss(f, W.grows - 4, W.heads + 2), twitch: tw2 * (1 - ss(f, 8800, 8812)), nod: ss(f, 8758, W.down + 4) });
      wood.line.forEach((a, i) => { const gap = [-0.30, -0.205, -0.11, 0.085, 0.165, -0.40][i], base = 0.62 + gap + (f - 8392) * 0.00086, u = i === 3 || i === 4 ? base + 0.0012 * Math.max(0, f - 8540) : Math.min(base, 0.773 + 0.85 * gap); a.root.visible = u > 0.02 && f < 8760; wood.onBranch(a, u); a.update(f, { walk: (i === 3 || i === 4 ? f : Math.min(f, 8392 + (0.153 - 0.15 * gap) / 0.00086)) * 0.42 + i * 1.3, infected: 0, jaw: 0.4, grow: 0, twitch: 0 }); });
      { const t = clamp01((f - 8496) / 44); wood.spore.visible = f > 8470 && f < 8560; h.root.updateMatrixWorld(); const hx = h.root.position; wood.spore.position.set(lerp(hx.x + 2.2, hx.x + 0.5, t) + 0.3 * Math.sin(f * 0.07) * (1 - t), lerp(5.2, hx.y + 0.75, t * t * (3 - 2 * t)), lerp(2.4, hx.z, t)); wood.spore.scale.setScalar(0.34 + 0.7 * pulse(f, 8540, 10)); wood.spore.material.color.set(PAL.yellow).multiplyScalar(ss(f, 8470, 8490) * (f < 8540 ? 1.3 : 1.3 + 2 * pulse(f, 8540, 10)) * (1 - ss(f, 8548, 8560))); }
      const lk: V3 = [look.x - WOOD[0], look.y - WOOD[1], look.z - WOOD[2]]; wood.update(f, on, lk); h.root.updateMatrixWorld(true); h.bulbWorld(v); wood.burst(f, 8912, v.clone()); foc = [f < 8640 ? new THREE.Vector3(h.root.position.x + WOOD[0], h.root.position.y + WOOD[1] + 0.4, h.root.position.z + WOOD[2]) : h.root.position.clone().add(new THREE.Vector3(...WOOD)), f > 8634 && f < 8730 ? 0.3 : 0.5]; lens.ao = 0.5; lens.exposure = 1.08;
    }

    // ── our dead ──
    if (N) {
      const turn = ss(f, W.youre - 10, W.youre + 16), wet = ss(f, 9424, 9478), ny = 0.8; tide = lerp(LOW, Y0 + 2.12, wet); skyU.night.value = ny; skyU.time.value = f + 4000; fog.color.copy(col("#2A0E80", 0.28)); fog.density = 0.014; wind.value = f; sky.visible = true; sky.material.uniforms.stars.value = 0.7;
      const lampOn = 1 - 0 * f, spin = 2.2 + f * 0.013; isles[0].update(f, { lamp: lampOn, lit: 0.6, spin, tide, beam: 1, near: 0 }); roads[0].update(f); main.update(f, 1.2, ny);
      // the person
      const hold = inOut(f, 9064, 9182, 18), br = Math.sin(f / 22); man.root.position.set(...cw(0, -0.02, f < 9379 ? 0 : 0.021 * (f - 9379))); man.root.rotation.y = Math.atan2(-TT.x, -TT.z); const noiseK = inOut(f, W.follow - 2, W.light - 8, 16), lightK = inOut(f, W.light - 4, 9384, 16), walk = ss(f, 9378, 9392), ph = f * 0.085, sw = Math.sin(ph) * walk;
      man.pose({ spine: [0.03 + 0.012 * br + 0.3 * turn, 0.5 * noiseK * turn - 0.5 * lightK * turn, 0.1 * turn + 0.06 * sw], head: [0.02 + 0.28 * hold * (1 - turn) + 0.05 * turn, 0.05 * wob(f, 2, 200) + 0.15 * hold * (1 - turn) + 0.5 * noiseK - 0.5 * lightK, 0.28 * turn], shL: [lerp(0.06 + 0.5 * hold, 1.1 + 0.08 * Math.sin(f * 0.06), turn), 0, 0.12], elL: lerp(0.25 + 1.2 * hold, 0.35, turn), shR: [lerp(lerp(0.06, 0.95, hold), 0.85 + 0.1 * Math.sin(f * 0.05 + 1), turn), lerp(0, 0.35, hold * (1 - turn)), -0.1], elR: lerp(lerp(0.25, 1.42, hold), 0.45, turn), legL: 0.3 * sw, legR: -0.3 * sw, knL: Math.max(0, -sw) * 0.5, knR: Math.max(0, sw) * 0.5 }); man.live(turn > 0.4 ? 4 - 90 * 67 : f);
      mats.forEach(({ m, a, b }) => m.color.copy(a).lerp(b, turn)); eyes.forEach((e) => { e.visible = turn > 0.02; e.scale.set(turn, 0.9 * turn, 0.5 * turn); }); { const s = sp(f, W.oneBite + 4, "SNAPPY_POP"); bite.visible = f > W.oneBite + 4; bite.scale.setScalar(Math.max(0.001, s)); bh.material.color.set(PAL.yellow).multiplyScalar(0.35 + 0.2 * Math.sin(f * 0.16) + 1.4 * pulse(f, W.oneBite + 8, 14)); }
      const left = f < W.six ? 6 : Math.max(0, 6 - Math.floor((f - W.six) / 11)), hs = sp(f, W.six - 8, "SNAPPY_POP") * (1 - ss(f, 9206, 9220)); hours.forEach(({ g, m }, i) => { g.visible = hs > 0.01 && f > W.six - 8; g.position.set(...cw(0, 1.0, 0)); g.scale.setScalar(Math.max(0.001, hs)); setGlow(m, i < left ? PAL.cyan : PAL.yellow, i < left ? 1.9 : 0.12 + 2.4 * pulse(f, W.six + (5 - i) * 11 + 11, 7)); }); hNum.forEach((l, i) => { l.visible = 6 - i === left && hs > 0.01 && f > W.six - 8; l.position.set(...cw(-0.8, 1.62, -0.25)); l.quaternion.copy(camera.quaternion); l.scale.setScalar(hs); });
      // the horde behind it
      const bp = cw(4.2, 1.6, -3.4), sweepS = lerp(-9, 3.0, ss(f, W.light - 6, 9384)), lp = cw(sweepS, 0, -2.2); const adv = f < 9379 ? 0 : 0.021 * (f - 9379), seen = ss(f, 9006, 9040); near.forEach((q, n) => { q.mesh.visible = seen > 0.01; for (let i = 0; i < q.n; i++) { const id = i * 3 + n, row = Math.floor(id / 6), s = ((id % 6) - 2.5) * 1.3 + (rnd(id * 3.3) - 0.5) * 0.7, d = -2.7 - row * 1.35 - rnd(id * 1.7) * 0.8 + adv, [x, , z] = cw(Math.sign(s) * Math.min(4, Math.abs(s)) || 0, 0, d), base = Math.atan2(-TT.x, -TT.z) + (rnd(id) - 0.5) * 0.4, dl = rnd(id * 7) * 14, nk = inOut(f, W.follow - 6 + dl, W.light - 6 + dl, 14), lk = inOut(f, W.light - 2 + dl, 9380 + dl * 0.5, 14), yN = Math.atan2(bp[0] - x, bp[2] - z), yL = Math.atan2(lp[0] - x, lp[2] - z), wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a)); q.put(i, x, Y0 - 0.02, z, base + wrap(yN - base) * nk + wrap(yL - base) * lk * (1 - nk), 0.15 + 0.85 * Math.max(walk, 0.5 * nk), 0.3 + 0.6 * rnd(id * 6.1) + 0.3 * Math.max(nk, lk), 0.06 + 0.1 * rnd(id * 8)); } q.done(f * 1.5); });
      far.forEach((q, n) => { q.mesh.visible = seen > 0.01; for (let i = 0; i < q.n; i++) { const id = i * 2 + n, d = 26 + rnd(id * 1.3) * 120 - adv, u = U0 + d / 662, p = roadAt(u), s = (rnd(id * 2.1) - 0.5) * 8; q.put(i, JX + p.x - TT.z * s, roadY(u) + 0.1, p.z + TT.x * s, Math.atan2(-TT.x, -TT.z) + (rnd(id * 5) - 0.5) * 0.6, 0.5, 0.4 + 0.6 * rnd(id * 6.1), 0.08); } q.done(f); });
      // bell, rings, beam
      const ring = inOut(f, W.follow - 10, W.light - 6, 10); bell.visible = f > 9232; swing.rotation.z = 0.6 * ring * Math.sin(f * 0.24); rings.forEach(({ o, m }, i) => { const t = (f - (W.follow - 4) - i * 13) / 40; o.visible = t > 0 && t < 1 && f < W.light + 30; o.position.set(...bp); o.quaternion.copy(camera.quaternion); o.scale.setScalar(0.3 + 3.8 * t); m.opacity = 0.7 * (1 - t) ** 1.5; });
      lampS.intensity = 34 * (1 - 0.45 * ss(f, 9230, 9280)) * (1 - 0.8 * wet); rimN.intensity = 13 * (1 - wet); beamS.target.position.set(...lp); beamS.intensity = 230 * lightK; post.visible = true;
      const ek = ss(f, 9546, 9640); em.color.set(PAL.yellow).multiplyScalar(2.6 * ek); const ep = eg.attributes.position as THREE.BufferAttribute; for (let i = 0; i < EN; i++) { const s = (rnd(i * 3.1) - 0.5) * 8.4, d = 3.6 - rnd(i * 1.9) * 24 + 0.012 * (f - 9540), wb = 0.05 * Math.sin(f * 0.05 + i), gap = 0.075; for (const e of [0, 1]) { const p = cw(s + (e ? gap : -gap) + wb, 0, d); ep.setXYZ(i * 2 + e, p[0], tide + 0.16, p[2]); } } ep.needsUpdate = true; under.visible = ek > 0.005;
      mist.forEach((m, i) => { m.center.x = 0.5 + 0.14 * Math.sin(f * 0.006 + i * 1.7); m.material.opacity = (0.15 + 0.06 * Math.sin(f * 0.012 + i * 2.3)) * (1 - 0.4 * wet); });
      const dd = 60; sun.target.position.set(...cw(0, 0, -4)); sun.position.copy(sun.target.position).add(v.set(-0.4 * dd, 0.5 * dd, -0.84 * dd)); const S = sun.shadow.camera; S.left = S.bottom = -20; S.right = S.top = 20; S.near = 1; S.far = 160; S.updateProjectionMatrix(); sun.shadow.normalBias = 0.03; sun.intensity = 1.0; sun.color.set("#A070FF"); moon.target.position.set(...cw(0, 1, -3)); moon.position.copy(camera.position).add(v.set(-20, 40, 20)); moon.intensity = 0.5; hemi.intensity = 0.36;
      lights.length = 0; lights.push({ p: isles[0].lampPos, c: isles[0].tint, k: 1.5 }); main.fires.filter((_, i) => i % 2 === 0).slice(0, 8).forEach((p) => lights.push({ p: v.clone().set(...p), c: fireC, k: 0.9 })); if (wet > 0.2) lights.push({ p: new THREE.Vector3(...cw(-1.8, 3.5, -0.5)), c: new THREE.Color("#FFC870"), k: 0.9 }); sea.update(camera.position, tide, lights, 0.5);
      foc = f < 9250 ? [new THREE.Vector3(...cw(0, 1.4, 0)), 0.36 * ss(f, 8990, 9040) * (1 - ss(f, 9222, 9250))] : null; lens.ao = f < 9240 ? 0.3 : 0.6;
    }

    // ── the three tests ──
    if (D) {
      T.die.root.visible = false; T.num.forEach((l) => (l.visible = false)); T.turnsTo(1 + 7 * ss(f, W.three, W.n120)); bl.intensity = 30; const act = [inOut(f, W.did - 10, W.town + 22, 22), inOut(f, W.howMany - 14, W.alive + 34, 22), inOut(f, W.carrier - 26, 10450, 22)], any = Math.max(...act);
      B.forEach((b, i) => { const s = sp(f, W.three + 4 + i * 11, "HEAVY_SLAM"), q = act[i], z = pulse(f, W.three + 14 + i * 11, 7) * Math.sin((f - W.three - 14 - i * 11) * 0.6); b.g.visible = f > W.three + 4 + i * 11; b.g.position.set((i - 1) * 2.75, 1.95 + (s - 1) * 2.6 + 0.04 * Math.sin(f / 28 + i * 2), 0.4 + 0.9 * q); b.g.rotation.set(0, (1 - Math.min(1, s)) * 5 + 0.08 * Math.sin(f / 46 + i) - (i - 1) * 0.1 * (1 - q), 0); b.g.scale.set((1 + 0.14 * q) * (1 + z * 0.08), (1 + 0.14 * q) * (1 - z * 0.1), 1 + 0.14 * q); setGlow(b.rim, [PAL.pink, PAL.lime, PAL.cyan][i], (0.7 + 1.3 * q) * (1 - 0.45 * any * (1 - q))); const a0 = [W.did, W.howMany, W.how2][i] - 4, a1 = [W.howMany - 24, W.carrier - 34, 99999][i], ak = sp(f, a0, "SNAPPY_POP") * (1 - ss(f, a1, a1 + 14)); b.ask.visible = f > a0 && ak > 0.01; b.ask.scale.setScalar(Math.max(0.001, ak)); });
      const open = ss(f, W.inside - 8, W.inside + 12) * 1; bricks.forEach((o, i) => { o.position.z = 0.06 + 0.9 * open * (0.6 + 0.4 * i); o.position.y = -0.185 - 1.5 * open * open; o.rotation.x = 2 * open; o.visible = open < 0.99; }); peek.forEach((e) => { e.visible = open > 0.4; e.scale.setScalar(Math.max(0.001, (open - 0.4) / 0.6) * (Math.sin(f * 0.05) > -0.96 ? 1 : 0.1)); });
      const ct = f < W.howMany ? 0 : f > W.alive + 8 ? 23 : 1 + (Math.floor((f - W.howMany) / 3) % 22); cnt.forEach((l, i) => (l.visible = i === ct)); if (ct === 23) cnt[23].scale.setScalar(1.25 + 0.2 * pulse(f, W.alive + 9, 8)); ship.position.y = -0.12 + 0.02 * Math.sin(f / 18); ship.rotation.z = 0.03 * Math.sin(f / 24); waves.forEach((w, i) => (w.position.x = 0.06 * Math.sin(f / 20 + i * 2) + i * 0.1)); d120.visible = f > W.n120 - 4; d120.scale.setScalar(Math.max(0.001, sp(f, W.n120 - 4, "SNAPPY_POP"))); d120.position.set(0, 3.95, -0.6);
      foc = null; lens.ao = 0.4;
    }
    lens.aperture = foc ? foc[1] : 0; lens.focus = foc && foc[1] > 0.003 ? camera.position.distanceTo(foc[0]) : 0; lens.aoK = 0.85 * (1 - cover);
    if (A) lens.aoK = 0.85 * (1 - cover);
  };
  void unitBox; void X; void UP;
  return { scene, camera, lens, update, late: () => {}, set: { ...set, holy, wood, night, badges: B, d120, p4all: all } };
}
