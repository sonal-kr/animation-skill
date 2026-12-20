/**
 * Part 13 (30966 to 33724): light, then the strongest wall, then the night shift.
 *   Ledger's scale → (cloud) eight hundred on Juniper's causeway → over their heads to the roof of the ferry: one small lantern, and every head follows it
 *   → the dark lighthouse, the ring round its lamp: 29, the beam opens on the gate, swings to the cliff, the horde walks after it and off the edge → the diary at the edge
 *   → (shutter) Ledger's gate inside the ring: 90, and 93; the gate goes down; forty-one lanterns go out, forty-one pairs of eyes open in the same places
 *   → (dust) the fish factory with its night shift, far outside the wall, its feet in the water: 98; window by window it goes dark.
 */
import * as THREE from "three";
import { clamp01, lerp, pulse, rnd, sp, ss, type Key } from "../../mars-air/three/anim";
import { Diary } from "../../mars-air/three/diary";
import { glow, halo, label, matte, mesh, metal, rbox, setGlow, softTex } from "../../mars-air/three/mats";
import { blendPose } from "../../mars-air/three/robot";
import { W13 as W } from "../cues";
import { PAL } from "../palette";
import { createPart12, KEYS as KEYS12 } from "../part12/world";
import { cyl } from "../three/bag";
import { Crowd, DEAD_COATS, LIVE_COATS } from "../three/figures";
import { OddsDial } from "../three/oddsdial";
import { FishFactory } from "../three/paused";
import { LightLine } from "../three/ring";
import { atWall, siteY, WALL_YAW } from "../three/siege";
import { idle, key as k, type V3 } from "../three/stage";
import { GATE, outside, type SteelWall } from "../three/steelwall";
import { heightAt, ISLE_X, LH, roadAt, roadY } from "../three/terrain";

export const CUTS = [30980, 32300, 32956];
const JX = ISLE_X.juniper, LX = ISLE_X.ledger, LAST = KEYS12[KEYS12.length - 1], LAMP: V3 = [LH.x, LH.ground + 41.4, LH.z];
const jr = (u: number, y: number, s: number): V3 => { const p = roadAt(u), t = roadAt(Math.min(1, u + 0.002)).sub(roadAt(Math.max(0, u - 0.002))).normalize(); return [JX + p.x - t.z * s, roadY(u) + y, p.z + t.x * s]; };
const jk = (f: number, p: V3, l: V3, fov: number) => k(f, [JX + p[0], p[1], p[2]], [JX + l[0], l[1], l[2]], fov);
/** on the ferry in Juniper's wall: x along the ship, y above its keel, z out towards the dead */
const FY = Math.max(siteY(0, 1.1), siteY(6, 1.1), siteY(-6, 1.1)), fr = (x: number, y: number, z: number): V3 => atWall(JX, -x * 0.98, FY + y * 0.98, 1.1 + z * 0.98), fk = (f: number, p: V3, l: V3, fov: number) => k(f, fr(...p), fr(...l), fov);
const gl = (f: number, d: number, y: number, s: number, ld: number, ly: number, ls: number, fov: number) => k(f, outside(LX, d, y, s), outside(LX, ld, ly, ls), fov);
const CAN: V3 = [LX + 74, 2.8, 158], CYAW = -0.42, lw = (x: number, y: number, z: number): V3 => [CAN[0] + x * Math.cos(CYAW) + z * Math.sin(CYAW), CAN[1] + y, CAN[2] - x * Math.sin(CYAW) + z * Math.cos(CYAW)], ck = (f: number, p: V3, l: V3, fov: number) => k(f, lw(...p), lw(...l), fov);
const EDGE: V3 = [101.5, 0, -161.2]; EDGE[1] = heightAt(EDGE[0], EDGE[2] + 1.6);
export const KEYS: Key[] = [
  ...KEYS12.filter((q) => q.f >= 30860), { f: 30972, v: LAST.v }, { f: 30979, v: LAST.v },
  k(30980, jr(0.30, 8.5, -10), jr(0.12, 1, 0), 48),
  k(31080, jr(0.2, 8.0, -7), jr(0.03, 2, 0), 47),
  fk(31166, [-10.5, 12.6, 9], [-0.5, 6.6, 2.4], 46),
  fk(31198, [-6.2, 13.2, 1.6], [-0.9, 7.8, 4.5], 46),
  fk(31240, [-2.9, 9.75, -2.7], [-0.9, 7.4, 7], 45),
  fk(31322, [-2.7, 9.9, -3.0], [-1.0, 7.0, 8], 46),
  jk(31366, [-62, 25, -70], [-58, 22.5, -84], 46),
  jk(31416, [-50, 30, -82], [-36, 32.5, -87.5], 46),
  jk(31446, [-30, 38, -118], [60, 58, -122], 46),
  jk(31516, [26, 60, -206], [LAMP[0] - 2, LAMP[1] - 3, LAMP[2]], 46),
  jk(31612, [40, 62, -214], [LAMP[0] - 2, LAMP[1] - 3, LAMP[2]], 45),
  jk(31690, [42, 58, -206], [20, 36, -140], 46),
  jk(31750, [40, 50, -200], [-52, 9, -118], 40),
  jk(31800, [66, 44, -214], [40, 14, -140], 44),
  jk(31868, [128, 33, -232], [104, 27, -160], 46),
  jk(31968, [134, 22, -214], [109, 19, -166], 46),
  jk(32010, [EDGE[0] + 5.4, EDGE[1] + 2.4, EDGE[2] - 8.4], [EDGE[0] + 0.4, EDGE[1] + 1.5, EDGE[2]], 46),
  jk(32070, [EDGE[0] + 1.6, EDGE[1] + 1.7, EDGE[2] - 4.9], [EDGE[0] - 0.75, EDGE[1] + 1.35, EDGE[2] + 0.6], 45),
  jk(32299, [EDGE[0] + 1.2, EDGE[1] + 1.65, EDGE[2] - 4.4], [EDGE[0] - 0.75, EDGE[1] + 1.35, EDGE[2] + 0.6], 44),
  // the strongest wall
  gl(32300, 44, 13, -24, 0, 7.6, -5, 49),
  gl(32420, 33, 7.4, -15, 0, 8.4, -1, 48),
  gl(32500, 25.5, 6.4, -8, 0, 8.6, 0, 48),
  gl(32650, 22, 6.2, -5, 0, 8.6, 0, 48),
  gl(32728, 22.6, 6.0, -5, 0, 7.6, 0.6, 47),
  gl(32790, 25, 6.6, -6.6, 0, 8.4, 5, 48),
  gl(32870, 24, 8.0, -7, 0, 10.0, 8, 46),
  gl(32955, 22, 8.4, -6.6, 0, 10.4, 9, 45),
  // the night shift
  ck(32956, [4, 5.6, 25], [17.5, 3.4, 7], 48),
  ck(33056, [8, 4.4, 24.5], [18.5, 2.8, 8], 47),
  ck(33140, [10, 6.5, 31], [17, 5, 4], 48),
  ck(33214, [12, 27, 56], [10, 6, -24], 49),
  ck(33262, [15, 14, 48], [18, 2.5, 4], 48),
  ck(33304, [18.5, 0.6, 33], [19.5, 3.0, 8], 47),
  ck(33390, [19, 1.2, 31.5], [20, 4.2, 8], 47),
  ck(33460, [19.2, 1.6, 31], [20, 4.4, 8], 47),
  ck(33560, [17.6, 2.6, 37], [18.5, 4.2, 8], 48),
  ck(33723, [15, 4.6, 46], [17.4, 4.2, 8], 48),
];

/** Ledger's broken gate: k 0 standing, 1 flat on the ground inside (stays down for the rest of the film) */
export const fellGate = (w: SteelWall, q: number) => { const g = w.plates[6], e = q < 0.8 ? Math.pow(q / 0.8, 2.2) : 1 - 0.05 * Math.sin(((q - 0.8) / 0.2) * Math.PI); g.rotation.x = -1.5 * e; g.position.z = 0.2 - 0.6 * e; g.position.y = 0.25 * e; };

export function createPart13(env: THREE.Texture) {
  const p12 = createPart12(env), { scene, camera, lens, set } = p12, { stage, J, C, L, mist, shutter, cont, wall, ferry } = set, all = [...scene.children], keep = stage.keep(); [J, C, L].forEach((b) => keep.add(b.root));
  const horde = [0, 1].map((q) => new Crowd(118, true, q, DEAD_COATS)), crew = [0, 1].map((q) => new Crowd(6, false, q * 2, LIVE_COATS)), shift = [0, 1, 2].map((q) => new Crowd(11, false, q, ["#E88410", "#FDD43B", "#E0701A", "#F4F6FF"])); [...horde, ...crew, ...shift].forEach((q) => scene.add(q.mesh)); horde.forEach((q) => (q.u.uGlow.value = 20));
  const lantern = new THREE.Group(), lg = glow("#FFF2C0", 4), lh = halo(PAL.sun, 2.6, 0.7); lh.renderOrder = 10; lantern.add(mesh(new THREE.SphereGeometry(0.13, 20, 14), lg), mesh(cyl(0.15, 0.15, 0.04, 16), metal("#2A1060"), [0, 0.16, 0]), mesh(cyl(0.15, 0.15, 0.04, 16), metal("#2A1060"), [0, -0.16, 0]), lh); scene.add(lantern);
  const lure = new OddsDial([{ on: 31470, odds: 50, oddsAt: W.fifty + 6, spin: 31518, land: W.n29, n: 29, off: 31676, color: PAL.lime }], 0.5); lure.root.position.set(JX + LAMP[0], LAMP[1], LAMP[2]); lure.root.scale.setScalar(15); scene.add(lure.root);
  const splash = Array.from({ length: 40 }, () => { const s = halo("#C8D8FF", 1, 0); s.renderOrder = 8; scene.add(s); return s; });
  const diary = new Diary({ title: "JUNIPER · PRIVATE DIARY", day: "DAY 46", main: PAL.green, lite: PAL.lime, paper: [0.0, 0.1, 0.1], rows: [["They", "followed", "the", "light."], ["I", "did", "not", "enjoy"], ["how", "well", "that", "worked."]], hot: ["light.", "worked."], size: 0.12 }); scene.add(diary.root);
  const strong = new OddsDial([{ on: 32458, odds: 90, oddsAt: W.ninety + 6, spin: 32568, land: W.n93, n: 93, off: 32728, color: PAL.pink }], 0.5); strong.root.position.set(...outside(LX, 3.4, 10.4, 0)); strong.root.scale.setScalar(3.3); scene.add(strong.root);
  const yaw = Math.atan2(GATE.out.x, GATE.out.z), eyes = Array.from({ length: 41 }, () => { const g = new THREE.Group(), a = halo(PAL.yellow, 0.5, 1), b = halo(PAL.yellow, 0.5, 1); a.position.x = -0.12; b.position.x = 0.12; a.renderOrder = b.renderOrder = 10; g.add(a, b); g.rotation.y = yaw; scene.add(g); return g; }), last = halo(PAL.sun, 1.6, 0); last.renderOrder = 10; scene.add(last); const dust = Array.from({ length: 34 }, (_, i) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex(), color: ["#8A7AD8", "#6A58C0", "#B090E0"][i % 3], transparent: true, opacity: 0, depthWrite: false })); s.renderOrder = 8; scene.add(s); return s; });
  const fish = new FishFactory(CAN, CYAW); scene.add(fish.root); const can = new OddsDial([{ on: 33316, odds: 45, oddsAt: 33326, spin: 33328, land: W.n98, n: 98, off: 33500, color: PAL.magenta }], 0.5); can.root.position.set(...lw(20, 6.0, 14)); can.root.scale.setScalar(2.9); scene.add(can.root);
  // the line of the town wall, far behind the factory, and the words on either side of it
  const arc = new LightLine(Array.from({ length: 81 }, (_, i) => { const a = 0.1 + (i / 80) * 2.3; return [LX + Math.cos(a) * 103, heightAt(Math.cos(a) * 103, Math.sin(a) * 103) + 0.1, Math.sin(a) * 103] as V3; }), PAL.orange); scene.add(arc.mesh); const words = (["INSIDE", "OUTSIDE"] as const).map((t, i) => { const l = label(t, i ? 5.2 : 4.4, i ? PAL.pink : PAL.lime, 1.5, 900, 5); l.position.set(...lw(i ? 10 : -44, i ? 13 : 22, i ? -22 : -84)); l.rotation.y = CYAW; l.renderOrder = 9; scene.add(l); return l; });
  const bench = new THREE.Group(); { const t = matte("#8A4A9A"), c = matte("#F0A040"); for (let i = 0; i < 4; i++) { bench.add(mesh(rbox(3.0, 0.1, 0.9, 0.03), t, [13.2 + i * 4.1, 0.92, 11.2]), mesh(rbox(0.12, 0.9, 0.8, 0.02), t, [12.0 + i * 4.1, 0.45, 11.2]), mesh(rbox(0.12, 0.9, 0.8, 0.02), t, [14.4 + i * 4.1, 0.45, 11.2])); for (let q = 0; q < 3; q++) bench.add(mesh(rbox(0.62, 0.42, 0.5, 0.04), c, [12.4 + i * 4.1 + q * 0.8, 1.18, 11.2])); } bench.traverse((o) => { o.castShadow = o.receiveShadow = true; }); bench.position.set(...CAN); bench.rotation.y = CYAW; scene.add(bench); } const hang = Array.from({ length: 5 }, (_, i) => { const m = glow(PAL.sun, 2.6), h = halo(PAL.sun, 2.6, 0.5); h.position.set(...lw(12 + i * 3.6, 3.7, 10.4)); h.renderOrder = 9; const b = mesh(new THREE.SphereGeometry(0.17, 16, 12), m, lw(12 + i * 3.6, 3.7, 10.4)); scene.add(h, b); return { m, h, b }; });
  const mine = scene.children.filter((o) => !all.includes(o)), mk = mist.material.uniforms, v = new THREE.Vector3();
  /** the way from the gate to the cliff and over its edge */
  const way = new THREE.CatmullRomCurve3(([[-92, -116], [-70, -134], [-30, -150], [10, -152], [50, -145], [78, -148], [98, -153], [108, -158.5], [109.5, -162.5]] as [number, number][]).map(([x, z]) => new THREE.Vector3(x, 0, z))), LEN = way.getLength();
  const off = (i: number) => W.disaster - 36 + i * 4.1;

  const update = (f: number) => {
    const [c0, c1, c2] = CUTS, scale = f < c0, jun = f >= c0 && f < c1, led = f >= c1 && f < c2, shiftOn = f >= c2; if (scale) p12.update(f); else all.forEach((o) => (o.visible = keep.has(o))); mine.forEach((o) => (o.visible = false)); set.isles[0].site.visible = set.isles[2].site.visible = false; if (!scale) J.root.visible = C.root.visible = L.root.visible = false;
    const boom = pulse(f, W.breaks + 12, 16), hit = led ? [32572, 32604, 32632, 32650, 32690, 32716].reduce((a, h) => a + pulse(f, h, 12), 0) : 0;
    stage.cam(KEYS, f, CUTS, { hand: 0.05, shake: hit * 0.07 + boom * 0.4 + (shiftOn ? pulse(f, W.disaster, 14) * 0.12 : 0) + pulse(f, W.n29, 14) * 0.15, near: f > 31160 && f < 31350 ? 0.1 : 0.2 }); const px = camera.position;
    const mi = (a: number, c: number, b: number) => (f > a && f < b ? (f < c ? ss(f, a, c - 1) : 1 - ss(f, c + 3, b)) : 0), m1 = mi(30958, c0, 31012), m2 = mi(32930, c2, 32996), on = Math.max(m1, m2); mist.visible = on > 0.004; mk.k.value = on; mk.t.value = f; mk.z.value = 0.9; (mk.a.value as THREE.Color).set(m2 ? "#8A6AD0" : "#B06AF0"); (mk.b.value as THREE.Color).set(m2 ? "#1A0C5A" : "#2A0C8A");
    const wipe = f < c1 && f > c1 - 18 ? 1 - Math.pow(clamp01((f - c1 + 17) / 15), 2) : f >= c1 && f < c1 + 22 ? -ss(f, c1 + 2, c1 + 20) : 1; shutter.set(wipe); const cover = Math.max(on, shutter.mesh.visible ? 1 - Math.min(1, Math.abs(wipe)) : 0); if (scale) { lens.aoK = 0.85 * (1 - cover); return; }

    // ── Juniper's light ──
    if (jun) {
      const dark = f < W.lights ? 0.0 : f < W.n29 ? 0.1 + 0.05 * Math.sin(f * 0.5) * Math.sin(f * 0.13) : 1.25, spin = f < W.n29 ? 3.3 : lerp(3.24, Math.PI / 2 + 0.16, ss(f, 31694, 31856)) + 0.03 * Math.sin(f * 0.03), flash = pulse(f, W.n29, 26);
      stage.world(f, { open: true, night: 0.92, tide: -2.6, lit: 0.45, show: (i) => i < 2, lamps: [dark, 0.6, 0, 0], beam: 1.5, stars: 0.8, time: 74000, glint: [dark, 1, 1, 1] }); set.isles[0].update(f, { lamp: dark, lit: 0.45, spin, tide: -2.6, beam: f < W.n29 ? 0.0 : 1.6, near: 0 });
      cont.root.visible = ferry.root.visible = true; cont.update(f, { built: cont.total, br: 99, cleared: true }); ferry.root.position.set(...atWall(JX, 0, FY, 1.1)); ferry.root.rotation.set(0, WALL_YAW, 0); ferry.root.scale.setScalar(0.98); ferry.root.updateMatrixWorld(true);
      const road = f < 31130, near = f >= 31130 && f < 31372, la = 8.5 * Math.sin((f - 31226) * 0.052) * ss(f, 31236, 31276), lx = la / 8.5;
      horde.forEach((q, n) => { q.mesh.visible = true; for (let i = 0; i < 118; i++) { const g = i * 2 + n; if (road) { const u = 0.235 - Math.floor(g / 5) * 0.0046 + 0.003 * rnd(g * 3) - (f - c0) * 0.00019, p = jr(Math.max(0.002, u), 0.05, ((g % 5) - 2) * 1.55 + (rnd(g * 7) - 0.5) * 0.9), t = roadAt(Math.max(0, u - 0.004)).sub(roadAt(Math.max(0.0041, u))); if (u < 0.004) { q.hide(i); continue; } q.put(i, ...p, Math.atan2(t.x, t.z) + (rnd(g * 9) - 0.5) * 0.3, 1, 0.3 + 0.5 * rnd(g * 11), 0.06); } else if (near) { const row = Math.floor(g / 18), s = ((g % 18) - 8.5) * 1.75 + (rnd(g * 3) - 0.5) * 1.1 - 0.42 * la, d = 5.6 + row * 1.9 + rnd(g * 5) * 1.1 - 0.5 * ss(f, 31130, 31230), t = 8 * -lx, yw = Math.atan2(t - (s * 0.28), -9); q.put(i, ...atWall(JX, s, siteY(s, d), d), WALL_YAW + Math.PI - (Math.PI - Math.abs(yw)) * Math.sign(yw || 1) * 0.9, 0.7, 0.75, 0.06); } else if (f < 31792) { const h = 4 + Math.max(0, f - 31690) * 0.26, s0 = h + 34 - Math.floor(g / 5) * 1.5 - rnd(g * 3) * 0.8, turned = ss(f, 31690 + (g % 40), 31730 + (g % 40)), P = way.getPointAt(clamp01(Math.max(0.5, s0) / LEN)), T = way.getTangentAt(clamp01(Math.max(0.5, s0) / LEN)), sd = ((g % 5) - 2) * 1.9 + (rnd(g * 7) - 0.5) * 1.2, x = P.x - T.z * sd, z = P.z + T.x * sd; if (s0 < 0) { q.hide(i); continue; } q.put(i, JX + x, heightAt(x, z) + 0.05, z, lerp(Math.atan2(45, 45), Math.atan2(T.x, T.z), turned) + (rnd(g * 9) - 0.5) * 0.4, 1, 0.5, 0.06); } else { const s0 = LEN - 1.0 - Math.floor(g / 4) * 1.18 - rnd(g * 3) * 0.7 + (f - 31872) * 0.105, sd = ((g % 4) - 1.5) * 1.7 + (rnd(g * 7) - 0.5) * 0.8, over = s0 - LEN; if (over < 0) { const P = way.getPointAt(clamp01(s0 / LEN)), T = way.getTangentAt(clamp01(s0 / LEN)), x = P.x - T.z * sd, z = P.z + T.x * sd; q.put(i, JX + x, heightAt(x, z) + 0.05, z, Math.atan2(T.x, T.z) + (rnd(g * 9) - 0.5) * 0.25, 1, 0.75, 0.08); if (g < 40) splash[g].visible = false; } else { const ft = over / 0.105, P = way.getPointAt(1), T = way.getTangentAt(1), x = P.x - T.z * sd + T.x * ft * 0.2, z = P.z + T.x * sd + T.z * ft * 0.2, y0 = heightAt(P.x - T.z * sd, P.z + T.x * sd), y = y0 - 0.0046 * ft * ft; if (g < 40) { const ht = ft - Math.sqrt((y0 + 2.6) / 0.0046), sK = ht > 0 && ht < 34 ? 1 - ht / 34 : 0; splash[g].visible = sK > 0.02; splash[g].position.set(JX + x - T.x * ht * 0.2, -2 + 0.05 * ht, z - T.z * ht * 0.2); splash[g].scale.set(2 + ht * 0.2, 1.6 + 3.6 * Math.sin(Math.min(1, ht / 20) * Math.PI * 0.5) * sK, 1); (splash[g].material as THREE.SpriteMaterial).color.set("#C8D8FF").multiplyScalar(0.75 * sK); } if (y < -3) { q.hide(i); continue; } q.put(i, JX + x, y, z, Math.atan2(T.x, T.z) + ft * 0.01, 1, 0.8, 0.08 + ft * 0.008); } } } q.done(f * (near ? 0.8 : 1.15)); });
      crew.forEach((q, n) => { q.mesh.visible = f < 31460; if (!q.mesh.visible) return; for (let i = 0; i < 6; i++) { const g = i * 2 + n; if (g < 7) v.set(-9.8 + g * 0.95 + (g > 3 ? 1.9 : 0), 7.3, 1.9 - 0.5 * (g % 2)); else v.set(7.4 + (g - 7) * 0.9, 4.12, 2.2 - (g - 7) * 0.25); if (g > 3 && g < 7) v.y = -60; v.applyMatrix4(ferry.root.matrixWorld); q.put(i, v.x, v.y, v.z, WALL_YAW, 0, 0.2, 0.06); } q.done(f); });
      // the idea
      const id = idle(f, 0); if (f < 31440) { J.root.visible = true; v.set(-1.5, 7.31, 1.9).applyMatrix4(ferry.root.matrixWorld); J.root.position.copy(v); const up = ss(f, 31196, 31228); J.root.rotation.set(0, WALL_YAW + 0.45 * lx * up, 0); let p = blendPose(id, { ...id, head: [0.16, 0.1 * lx, 0], spine: [0.06, 0, 0], shR: [2.15, 0, -0.5 + 0.55 * lx], elR: 0.25, curlR: 0.75, shL: [0.3, 0, 0.25], elL: 0.8 }, up); p = blendPose(p, { ...id, head: [-0.2, -0.7, 0], spine: [0, -0.3, 0] }, ss(f, 31338, 31366)); J.pose(p); J.power(1); J.live(f); J.joint("wrR").getWorldPosition(v); lantern.visible = up > 0.3; lantern.position.set(v.x, v.y - 0.26, v.z); const lk = ss(f, 31212, 31226); setGlow(lg, "#FFF2C0", 0.2 + 5 * lk); (lh.material as THREE.SpriteMaterial).color.set(PAL.sun).multiplyScalar(0.75 * lk); }
      lure.update(f); lure.root.lookAt(px);
      // the edge
      const de = f > 31972; if (f > 31840) { J.root.visible = true; J.root.position.set(JX + EDGE[0] + 0.9, heightAt(EDGE[0] + 0.9, EDGE[2] + 0.6) + 0.02, EDGE[2] + 0.6); J.root.rotation.set(0, Math.PI - 0.42, 0); const talk = f > W.w[0] && f < W.wEnd ? 1 : 0; J.pose(blendPose(id, { ...id, head: [0.34 - 0.2 * ss(f, 32150, 32190), 0.12 * Math.sin(f / 70), 0.04], shL: [0.55, -0.2, 0.2], elL: 1.2, wrL: [0, -1.1, 0], curlL: 0.3, shR: [0.1, 0, -0.16], elR: 0.35 }, 1)); J.power(1); J.live(f, { talk: talk * (0.3 + 0.3 * Math.sin(f * 0.5)) }); diary.update(clamp01(sp(f, W.writes - 4, "SNAPPY_POP")), W.w.map((a) => clamp01(sp(f, a - 3, "SNAPPY_POP")))); diary.root.position.set(JX + EDGE[0] - 1.35, EDGE[1] + 1.55 + 0.012 * Math.sin(f / 46), EDGE[2] - 0.2); diary.root.lookAt(px.x, diary.root.position.y + 0.1, px.z); diary.root.scale.setScalar(1.2); }
      const c: V3 = road ? jr(0.14, 0, 0) : near ? atWall(JX, 0, 3, 6) : f < 31792 ? [JX + (f < 31640 ? LAMP[0] : -50), f < 31640 ? 50 : 8, f < 31640 ? LAMP[2] : -130] : de ? [JX + EDGE[0], EDGE[1], EDGE[2]] : [JX + 104, 22, -160]; stage.key(c, road ? 40 : near ? 24 : de ? 12 : 48, 0.95, "#8A9CFF", { dir: near ? [-0.55, 0.62, -0.5] : de ? [0.5, 0.55, -0.6] : [-0.3, 0.6, -0.6], moon: 0.7, hemi: 0.46 });
      if (near) stage.rig(lantern.visible ? [[lantern.position.x, lantern.position.y + 0.1, lantern.position.z], 9 * ss(f, 31212, 31226), "#FFE0A0"] : null, [atWall(JX, -2 + la, 4, 9), 16 * ss(f, 31212, 31230), "#FFD890"], [atWall(JX, -9, 16, 24), atWall(JX, 0, 2, 6), 60, "#B8C0FF"]); else if (de) stage.rig([[JX + EDGE[0] + 2.2, EDGE[1] + 2.6, EDGE[2] - 2.2], 5, "#E8FFF0"], [[JX + EDGE[0] - 1.5, EDGE[1] + 3.2, EDGE[2] + 3], 9, PAL.green], null); else stage.rig([[JX + 108, 44, -172], 60 * (f > 31780 ? 1 : 0), PAL.green], [[JX + LAMP[0] - 14, LAMP[1], LAMP[2] - 14], 260 * flash, "#D8FFE8"], [[JX + LAMP[0], LAMP[1], LAMP[2]], f < 31792 ? [JX - 60, 5, -130] : [JX + 106, 18, -170], f > W.n29 ? 900 : 0, "#A8FFD0"]);
      stage.film({ ao: 0.85, cover, focus: de ? [JX + EDGE[0], EDGE[1] + 1.4, EDGE[2]] : null, blur: 0.1, exposure: 1.06 + 0.1 * flash }); return;
    }

    // ── the strongest wall ──
    if (led) {
      const fall = clamp01((f - W.breaks + 4) / 26), gone = (i: number) => clamp01((f - W.n41 - (((i * 17) % 40) / 40) * 24) / 5); stage.world(f, { open: true, night: 0.9, tide: -2.6, lit: 0.55 - 0.2 * ss(f, W.breaks, W.breaks + 60), show: (i) => i === 1, lamps: [0, 0.5, 0, 0], beam: 0.4, stars: 0.8, time: 78000 }); wall.root.visible = set.court.visible = true;
      wall.update(f, { up0: 99999, bend: f < W.breaks ? 0.16 * hit + 0.55 * ss(f, 32568, 32720) : 0.6, lantern: (i) => 1 - gone(i), people: () => 1, flood: (i) => (f < W.breaks ? 1 : i % 2 ? 0.9 * (1 - ss(f, 32770 + i * 5, 32776 + i * 5)) * (0.6 + 0.4 * Math.sin(f * 1.9)) : 0.45), rise: () => 1, ring: () => 1 }); fellGate(wall, fall);
      horde.forEach((q, n) => { q.mesh.visible = true; for (let i = 0; i < 118; i++) { const g = i * 2 + n, row = Math.floor(g / 10), go = Math.max(0, f - W.breaks - 16 - row * 2) * 0.085, far = Math.max(1.5, 14 - (f - c1) * 0.045), d = far + row * 1.15 + rnd(g * 5) * 0.5 + 1.1 * hit * Math.max(0, 1 - row / 6) - go, s = (((g % 10) - 4.5) * 1.0 + (rnd(g * 3) - 0.5) * 0.7) * (d < 3 && go > 0 ? lerp(1, 0.56, clamp01((3 - d) / 3)) : 1); if (d < -22) { q.hide(i); continue; } q.put(i, ...outside(LX, d, Math.max(4.15 - Math.max(0, d - 4) * 0.02, 0) + (d < -0.5 && d > -9 ? 0.3 : 0), s), yaw + Math.PI + (rnd(g * 9) - 0.5) * 0.3, go > 0 || far > 1.6 ? 1 : 0.6, 0.95, 0.08); } q.done(f * (f > W.breaks ? 1.7 : 1.3)); });
      strong.update(f); strong.root.lookAt(px); last.visible = true; last.position.set(...outside(LX, 1.2, 16.4, 4.35)); (last.material as THREE.SpriteMaterial).color.set(PAL.sun).multiplyScalar(0.8 * (1 - ss(f, 32818, 32822)));
      eyes.forEach((e, i) => { const t0 = W.n41b + ((i * 23) % 41) * 0.55, e2 = clamp01(sp(f, t0, "SNAPPY_POP")); e.visible = f > t0; if (!e.visible) return; if (i < 40) { const [x, y] = wall.spots[i]; v.set(x, y + 0.75, -0.62); wall.root.localToWorld(v); e.position.copy(v); } else e.position.set(...outside(LX, 1.4, 16.5, 4.35)); e.scale.setScalar(Math.max(0.001, e2)); e.children.forEach((h) => ((h as THREE.Sprite).material as THREE.SpriteMaterial).color.set(PAL.yellow).multiplyScalar(1.25 * e2)); });
      dust.forEach((s, i) => { const t = clamp01((f - W.breaks - 14) / (70 + 40 * rnd(i))), a = (rnd(i * 3) - 0.5) * 9; s.visible = t > 0 && t < 1; s.position.set(...outside(LX, 1 + 7 * rnd(i * 5) * Math.sqrt(t), 4.6 + 4.5 * t * rnd(i * 7), a * (1 + 0.6 * t))); s.scale.setScalar(2.5 + 6 * t); (s.material as THREE.SpriteMaterial).opacity = 0.5 * (1 - t) ** 1.4; });
      stage.key(outside(LX, 4, 3, 0), 30, 0.9, "#8A9CFF", { dir: [-0.4, 0.62, -0.4], moon: 0.75, hemi: 0.46 }); stage.rig([outside(LX, 6, 8.6, 3), 12, PAL.yellow], [outside(LX, -6, 6, 0), 30 * ss(f, W.breaks, W.breaks + 20), "#FF9A40"], [outside(LX, 17, 15, -6), outside(LX, 2, 4, 0), 46, "#FFE8D0"]); stage.film({ ao: 0.85, cover }); return;
    }

    // ── the night shift ──
    if (shiftOn) {
      const dead2 = ss(f, W.disaster - 30, W.disaster + 84), lit = 0.7 - 0.7 * ss(f, W.disaster + 4, W.disaster + 110); stage.world(f, { open: true, night: 0.92, tide: -0.5, lit, show: (i) => i === 1 || i === 2, lamps: [0, 0.5, 0.5, 0], beam: 0.4, stars: 0.8, time: 82000, glint: [0, 1, 0.12, 0] }); fish.root.visible = bench.visible = true; fish.update(f, 0, f > W.disaster ? (f < W.disaster + 70 ? Math.max(0, Math.sin(f * 1.7) * Math.sin(f * 0.61)) : 0) : 1);
      hang.forEach(({ m, h, b }, i) => { const o2 = f < W.disaster + i * 15 ? 1 : f < W.disaster + i * 15 + 12 ? 0.5 + 0.5 * Math.sin(f * 2.1) : 0; b.visible = h.visible = true; setGlow(m, PAL.sun, 0.05 + 2.6 * o2); (h.material as THREE.SpriteMaterial).color.set(PAL.sun).multiplyScalar(0.5 * o2); });
      wall.root.visible = set.court.visible = true; wall.update(f, { up0: 99999, bend: 0.6, lantern: () => 0, people: () => 0, flood: () => 0.2, rise: () => 1, ring: () => 1 }); fellGate(wall, 1);
      // thirty-three people on the quay; each one is taken in turn
      shift.forEach((q, n) => { q.mesh.visible = true; for (let i = 0; i < 11; i++) { const g = i * 3 + n, side = g % 2, x = 11.6 + (g / 33) * 15.6 + 0.5 * rnd(g), z = side ? 12.3 + 0.4 * rnd(g * 3) : 10.0 - 0.4 * rnd(g * 3), gone2 = f > off((g * 13) % 33), flee = ss(f, W.disaster - 34, W.disaster + 20); if (gone2) { q.hide(i); continue; } const p = lw(x + 0.4 * Math.sin(f * 0.02 + g) * (1 - flee), 0.1, z - 3.2 * flee * (side ? 1 : 0.6)); q.put(i, ...p, CYAW + (side ? Math.PI : 0) * (1 - flee) + 0.3 * Math.sin(g) + flee * Math.PI * (0.8 + 0.2 * rnd(g)), flee, 0.45 + 0.4 * Math.sin(f * 0.11 + g * 1.7) * (1 - flee), 0.12 * (1 - flee)); } q.done(f * 1.4); });
      // first only eyes in the water, then they come up over the edge
      horde.forEach((q, n) => { q.mesh.visible = f > 33150; if (!q.mesh.visible) return; for (let i = 0; i < 118; i++) { const g = i * 2 + n; if (g > 93) { q.hide(i); continue; } const x = 11 + (g % 16) * 1.1 + (rnd(g * 3) - 0.5) * 0.8, row = Math.floor(g / 16), t = f - (W.n98 - 40 + row * 17 + rnd(g * 5) * 12), up = clamp01(t / 34), zz = 19.2 + row * 1.5 + rnd(g * 7) * 1.0, back = ss(f, 33580 + 50 * rnd(g * 17), 33622 + 50 * rnd(g * 17)), rise = ss(f, 33170 + (g % 30) * 2.2, 33262 + (g % 30) * 2.2), z = t < 0 ? zz : up < 1 ? lerp(zz, 17.1, Math.min(1, up * 2.6)) - 1.0 * ss(up, 0.86, 1) : Math.max(8.2 + row * 0.8 + rnd(g * 11) * 1.4, 16.1 - (t - 34) * 0.07), y = t < 0 ? lerp(-5.3, -4.72, rise) + 0.05 * Math.sin(f * 0.07 + g) : up < 1 ? lerp(-4.72, 0.08, Math.pow(up, 1.4)) : 0.08; q.put(i, ...lw(x, y, z), CYAW + Math.PI + (rnd(g * 9) - 0.5) * 0.4 + (z < 10 ? (rnd(g * 13) - 0.5) * 2 * dead2 : 0) * (1 - back) - Math.PI * back, up >= 1 && z > 8.4 + row * 0.8 + rnd(g * 11) * 1.4 ? 1 : 0.2, 0.5 + 0.4 * (t > 0 ? 1 : 0), 0.05); } q.done(f * 1.2); });
      const a2 = ss(f, 33160, 33200) * (1 - ss(f, 33250, 33280)); arc.update(f, 1.5 * a2, ss(f, 33160, 33214), 7); words.forEach((l, i) => { const k2 = clamp01(sp(f, i ? W.outside - 4 : W.outside + 22, "SNAPPY_POP")) * (1 - ss(f, 33246, 33266)); l.visible = k2 > 0.01; l.scale.setScalar(Math.max(0.001, k2)); });
      can.update(f); can.root.lookAt(px); const red = pulse(f, W.disaster, 40);
      stage.key(lw(19, 2, 10), 22, 0.7, "#8A9CFF", { dir: [0.35, 0.6, 0.6], moon: 0.6, hemi: 0.42 }); stage.rig([lw(18, 3.6, 11.5), 26 * (f < W.disaster ? 1 : Math.max(0, 1 - (f - W.disaster) / 90) * (0.6 + 0.4 * Math.sin(f * 1.7))), "#FFD080"], [lw(19, 2.4, 21), 6 * ss(f, 33240, 33320) + 22 * red, f > W.disaster - 1 && red > 0.05 ? PAL.magenta : PAL.yellow], [lw(10, 14, 34), lw(19, 1, 9), 40 * (1 - 0.7 * dead2), "#E8D8FF"]); stage.film({ ao: 0.85, cover, exposure: 1.06 - 0.14 * dead2 });
    }
  };
  return { scene, camera, lens, update, late: () => {}, set: { ...set, horde13: horde, fishL: fish, bench, nightLamps: hang } };
}
