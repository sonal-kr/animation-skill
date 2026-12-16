/**
 * The true story: a rover on the real Mars, its gold oxygen box, a jar, a small dog, and a swarm of 2,900 boxes that can
 * lie across a crater or fly up and draw pictures. Units ≈ metres (hero props a little oversized so they read).
 */
import * as THREE from "three";
import { PAL } from "../palette";
import { canvasTex, col, FONT, fresnel, glow, group, halo, label, matte, mesh, metal, paint, rbox, setGlow, shadows, tube } from "./mats";
import { body, skin } from "./loft";
import { rnd } from "./anim";

type V3 = [number, number, number];

export class Rover {
  root = new THREE.Group(); private wheels: THREE.Group[] = []; private mast = new THREE.Group(); private headG = new THREE.Group(); private arm = new THREE.Group(); hatch = new THREE.Group(); private led = glow(PAL.cyan, 2);
  constructor() {
    const w = paint("#E6DEFF", { roughness: 0.42, metalness: 0.15 }), vio = paint("#5A28C8", { roughness: 0.4 }), dark = metal("#1C0C50"), lav = metal("#8A66F0", { roughness: 0.3 }), ora = paint(PAL.orange), { root } = this;
    root.add(mesh(rbox(1.5, 0.42, 2.5, 0.08), w, [0, 1.12, 0]), mesh(rbox(1.56, 0.1, 2.56, 0.04), vio, [0, 1.0, 0]), mesh(rbox(1.3, 0.05, 2.2, 0.02), dark, [0, 1.35, 0]));
    for (let i = 0; i < 9; i++) root.add(mesh(rbox(0.18 + rnd(i) * 0.26, 0.08 + rnd(i + 3) * 0.14, 0.16 + rnd(i + 6) * 0.3, 0.03), [lav, w, vio][i % 3], [(rnd(i + 11) - 0.5) * 1.05, 1.42, (rnd(i + 21) - 0.5) * 1.8]));
    for (let i = 0; i < 5; i++) root.add(mesh(rbox(0.02, 0.06, 0.16, 0.01), this.led, [0.785, 1.16, -0.8 + i * 0.4]));
    // power unit at the tail
    const rtg = new THREE.Group(); rtg.position.set(0, 1.36, -1.52); rtg.rotation.x = -0.5; rtg.add(mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.72, 28), dark)); for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283; rtg.add(mesh(rbox(0.015, 0.66, 0.2, 0.005), w, [Math.sin(a) * 0.36, 0, Math.cos(a) * 0.36], [0, a, 0])); } root.add(rtg);
    // rocker legs and six wheels
    for (const s of [-1, 1]) { root.add(mesh(tube([[s * 0.8, 1.05, -0.1], [s * 1.0, 0.86, 0.55], [s * 1.06, 0.42, 1.22]], 0.055, 20), lav), mesh(tube([[s * 0.8, 1.05, -0.1], [s * 1.0, 0.78, -0.55], [s * 1.06, 0.62, -0.75]], 0.055, 16), lav), mesh(tube([[s * 1.06, 0.42, -0.02], [s * 1.04, 0.66, -0.5], [s * 1.06, 0.42, -1.2]], 0.05, 16), lav)); for (const z of [1.22, -0.02, -1.2]) { const g = new THREE.Group(); g.position.set(s * 1.18, 0.3, z); g.add(mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.3, 40), metal("#4A2CA8", { roughness: 0.4 }), [0, 0, 0], [0, 0, Math.PI / 2]), mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.32, 6), ora, [0, 0, 0], [0, 0, Math.PI / 2])); for (let i = 0; i < 20; i++) { const a = (i / 20) * 6.283; g.add(mesh(rbox(0.31, 0.03, 0.045, 0.01), dark, [0, Math.cos(a) * 0.3, Math.sin(a) * 0.3], [a, 0, 0])); } this.wheels.push(g); root.add(g); } }
    // mast with the camera head
    this.mast.position.set(0.5, 1.35, 0.98); root.add(this.mast); this.mast.add(mesh(new THREE.CylinderGeometry(0.06, 0.08, 1.0, 20), w, [0, 0.5, 0]), mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.12, 20), dark, [0, 1.02, 0])); this.headG.position.y = 1.2; this.mast.add(this.headG); this.headG.add(mesh(rbox(0.56, 0.28, 0.3, 0.06), w), mesh(rbox(0.58, 0.05, 0.32, 0.02), vio, [0, 0.14, 0]), mesh(new THREE.CylinderGeometry(0.105, 0.115, 0.1, 30), dark, [0.07, 0.01, 0.18], [Math.PI / 2, 0, 0]), mesh(new THREE.SphereGeometry(0.08, 22, 14), paint("#0A2A80", { roughness: 0.05 }), [0.07, 0.01, 0.21], [0, 0, 0], [1, 1, 0.5]), mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.08, 20), dark, [-0.17, 0.03, 0.17], [Math.PI / 2, 0, 0]), mesh(new THREE.SphereGeometry(0.034, 14, 10), this.led, [-0.17, 0.03, 0.2]));
    // folded arm, dish, sample hatch for MOXIE
    this.arm.position.set(-0.45, 1.05, 1.3); root.add(this.arm); this.arm.add(mesh(tube([[0, 0, 0], [0.1, 0.16, 0.5], [0.75, 0.1, 0.62]], 0.06, 18), lav), mesh(rbox(0.34, 0.3, 0.3, 0.06), vio, [0.82, 0.06, 0.62]), mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.3, 14), dark, [0.82, -0.14, 0.7])); root.add(mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.03, 6), w, [-0.45, 1.75, -0.5], [0.5, 0, 0.2]), mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.4, 10), dark, [-0.45, 1.55, -0.5]));
    this.hatch.position.set(0.02, 1.4, 0.36); this.hatch.add(mesh(rbox(0.56, 0.04, 0.5, 0.02), ora, [0, 0, 0.25])); root.add(this.hatch, mesh(rbox(0.5, 0.02, 0.44, 0.01), glow(PAL.orange, 1.8), [0.02, 1.375, 0.6])); shadows(root);
  }
  update(f: number, o: { look: V3; open: number }) { this.headG.rotation.set(o.look[0], o.look[1], 0); this.hatch.rotation.x = -1.9 * o.open; this.arm.rotation.y = 0.1 * Math.sin(f / 60); setGlow(this.led, PAL.cyan, 1.6 + 0.8 * Math.sin(f * 0.12)); }
}

/** the gold box that really made oxygen */
export function makeMoxie(s = 0.46) {
  const gold = paint("#FFB81E", { metalness: 0.75, roughness: 0.24, envMapIntensity: 1 }), dark = metal("#2A1060"), g = new THREE.Group(), lit = glow(PAL.cyan, 2.2);
  g.add(mesh(rbox(1, 0.86, 1, 0.07, 4), gold), mesh(rbox(1.05, 0.08, 1.05, 0.03), paint(PAL.orange), [0, 0.34, 0]), mesh(rbox(1.05, 0.08, 1.05, 0.03), paint(PAL.orange), [0, -0.34, 0])); for (const x of [-0.42, 0.42]) for (const y of [-0.2, 0.2]) g.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.03, 12), dark, [x, y, 0.505], [Math.PI / 2, 0, 0]));
  const l = label("MOXIE", 0.21, "#3A0E7A", 1); l.position.set(0, 0.08, 0.512); g.add(l, mesh(rbox(0.6, 0.035, 0.02, 0.01), lit, [0, -0.13, 0.505])); g.add(mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.2, 20), dark, [0.28, 0.5, 0]), mesh(new THREE.TorusGeometry(0.1, 0.02, 8, 24), lit, [0.28, 0.6, 0], [Math.PI / 2, 0, 0]), mesh(tube([[-0.3, 0.42, 0], [-0.3, 0.62, 0], [-0.05, 0.62, 0], [-0.05, 0.42, 0]], 0.035, 20), metal("#8A66F0"))); g.scale.setScalar(s); shadows(g); const root = group(g); root.userData.lit = lit; return root;
}
export function makeMicrowave(s = 0.46) {
  const w = paint("#E6DEFF"), dark = paint("#12042E", { roughness: 0.08 }), g = new THREE.Group(); g.add(mesh(rbox(1.24, 0.74, 0.9, 0.06, 4), w), mesh(rbox(0.82, 0.56, 0.04, 0.04), dark, [-0.15, 0, 0.45]), mesh(rbox(0.04, 0.5, 0.06, 0.02), metal("#8A66F0"), [0.29, 0, 0.5]), mesh(rbox(0.24, 0.12, 0.02, 0.01), glow(PAL.lime, 1.4), [0.45, 0.2, 0.45]), mesh(rbox(0.66, 0.4, 0.01, 0.02), glow(PAL.orange, 0.6), [-0.15, 0, 0.455])); for (let i = 0; i < 9; i++) g.add(mesh(rbox(0.055, 0.045, 0.02, 0.01), metal("#5A30C8"), [0.38 + (i % 3) * 0.075, 0.05 - Math.floor(i / 3) * 0.08, 0.452])); g.scale.setScalar(s); shadows(g); return group(g);
}

/** glass jar with a level of oxygen in it */
export class Jar {
  root = new THREE.Group(); private liq: THREE.Mesh; private top: THREE.Mesh; private bub: THREE.InstancedMesh;
  constructor() { const gl = fresnel(PAL.cyan, 1.6, 2, 0.03); this.root.add(mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.56, 40, 1, true), gl, [0, 0.31, 0]), mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.07, 40), metal("#5A30C8"), [0, 0.02, 0]), mesh(new THREE.TorusGeometry(0.215, 0.02, 10, 44), paint(PAL.orange), [0, 0.59, 0], [Math.PI / 2, 0, 0])); this.liq = mesh(new THREE.CylinderGeometry(0.19, 0.19, 1, 36), new THREE.MeshStandardMaterial({ color: PAL.azure, emissive: PAL.cyan, emissiveIntensity: 0.5, transparent: true, opacity: 0.85, roughness: 0.2 })); this.top = mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.01, 36), glow(PAL.cyan, 1.5)); this.bub = new THREE.InstancedMesh(new THREE.SphereGeometry(0.011, 8, 6), glow("#CFFFFF", 1.4), 14); this.root.add(this.liq, this.top, this.bub); }
  update(f: number, k: number) { const h = Math.max(0.004, k * 0.5); this.liq.scale.y = h; this.liq.position.y = 0.055 + h / 2; this.top.position.y = 0.055 + h; const m = new THREE.Matrix4(); for (let i = 0; i < 14; i++) { const t = (f / (50 + rnd(i) * 40) + rnd(i + 2)) % 1, a = rnd(i + 5) * 6.28, r = rnd(i + 8) * 0.15, s = k > 0.05 ? 1 : 0.0001; m.makeScale(s, s, s).setPosition(Math.cos(a) * r, 0.06 + t * h, Math.sin(a) * r); this.bub.setMatrixAt(i, m); } this.bub.instanceMatrix.needsUpdate = true; }
}

/** a small dog with a bubble helmet (≈ 0.62 tall, sitting, facing +z) */
export class Dog {
  root = new THREE.Group(); private chest = new THREE.Group(); head = new THREE.Group(); private tail = new THREE.Group(); private ears: THREE.Group[] = []; private eyes: THREE.Object3D[] = []; private tongue: THREE.Mesh; puff = halo(PAL.cyan, 0.2, 0);
  constructor() {
    const fur = matte("#FFB04A", { roughness: 0.85 }), cream = matte("#FFEBD0", { roughness: 0.85 }), dark = matte("#1C0A2C", { roughness: 0.3 }), suit = paint(PAL.azure, { roughness: 0.5, clearcoat: 0.4 }), trim = paint(PAL.magenta), { root, chest, head, tail } = this;
    root.add(mesh(skin(body([{ y: 0, w: 0.3, d: 0.34, z: -0.07 }, { y: 0.08, w: 0.34, d: 0.38, z: -0.07 }, { y: 0.17, w: 0.29, d: 0.31, z: -0.04 }, { y: 0.25, w: 0.2, d: 0.2, z: 0 }]), 32, 20), suit)); root.add(chest); chest.add(mesh(skin(body([{ y: 0.1, w: 0.2, d: 0.2, z: 0.04 }, { y: 0.2, w: 0.235, d: 0.235, z: 0.05 }, { y: 0.31, w: 0.2, d: 0.19, z: 0.04 }, { y: 0.38, w: 0.13, d: 0.13, z: 0.035 }]), 32, 20), suit), mesh(new THREE.TorusGeometry(0.085, 0.022, 10, 30), trim, [0, 0.375, 0.035], [Math.PI / 2 - 0.1, 0, 0]), mesh(rbox(0.1, 0.07, 0.02, 0.01), glow(PAL.lime, 1.4), [0, 0.245, 0.172]));
    for (const s of [-1, 1]) { root.add(mesh(new THREE.CapsuleGeometry(0.038, 0.16, 8, 16), suit, [s * 0.078, 0.12, 0.15]), mesh(new THREE.SphereGeometry(0.048, 18, 12), cream, [s * 0.078, 0.03, 0.172], [0, 0, 0], [1, 0.7, 1.35]), mesh(new THREE.SphereGeometry(0.1, 22, 16), suit, [s * 0.135, 0.1, 0.0], [0, 0, 0], [0.7, 1, 1.25]), mesh(new THREE.SphereGeometry(0.05, 18, 12), cream, [s * 0.15, 0.03, 0.11], [0, 0, 0], [1, 0.65, 1.6])); }
    tail.position.set(0, 0.1, -0.24); root.add(tail); tail.add(mesh(tube([[0, 0, 0], [0, 0.1, -0.07], [0, 0.2, -0.03]], 0.03, 16), fur), mesh(new THREE.SphereGeometry(0.036, 14, 10), cream, [0, 0.21, -0.025]));
    head.position.set(0, 0.5, 0.06); root.add(head); head.add(mesh(new THREE.SphereGeometry(0.135, 34, 24), fur, [0, 0, 0], [0, 0, 0], [1.06, 0.96, 0.98]), mesh(skin(body([{ y: -0.05, w: 0.1, d: 0.1 }, { y: 0, w: 0.135, d: 0.14 }, { y: 0.05, w: 0.1, d: 0.11 }]), 24, 14), cream, [0, -0.04, 0.115]), mesh(new THREE.SphereGeometry(0.027, 18, 12), dark, [0, -0.005, 0.185], [0, 0, 0], [1.25, 0.85, 0.8]), mesh(rbox(0.05, 0.15, 0.03, 0.014), cream, [0, 0.07, 0.112], [-0.5, 0, 0]));
    for (const s of [-1, 1]) { const e = group(mesh(new THREE.SphereGeometry(0.026, 18, 12), dark), mesh(new THREE.SphereGeometry(0.008, 8, 6), glow("#FFFFFF", 1.4), [0.008, 0.01, 0.022])); e.position.set(s * 0.06, 0.03, 0.113); this.eyes.push(e); head.add(e); const ear = new THREE.Group(); ear.position.set(s * 0.1, 0.09, -0.01); ear.add(mesh(skin(body([{ y: -0.13, w: 0.05, d: 0.02, x: s * 0.045, z: 0.02 }, { y: -0.06, w: 0.09, d: 0.03, x: s * 0.04, z: 0.01 }, { y: 0.01, w: 0.07, d: 0.035, x: s * 0.012 }, { y: 0.035, w: 0.02, d: 0.02 }]), 20, 14), matte("#D9701E", { roughness: 0.85 }))); this.ears.push(ear); head.add(ear); }
    this.tongue = mesh(rbox(0.045, 0.075, 0.014, 0.007), matte("#FF4F9A"), [0.012, -0.095, 0.165], [0.2, 0, 0]); head.add(this.tongue, this.puff);
    head.add(mesh(new THREE.SphereGeometry(0.245, 44, 30), fresnel(PAL.cyan, 1.25, 2.6, 0.012), [0, 0.0, 0.03])); shadows(root);
  }
  update(f: number, o: { breath: number; tilt: number; wag: number }) { const b = Math.sin(o.breath * Math.PI * 2); this.chest.scale.set(1 + 0.05 * b, 1 + 0.02 * b, 1 + 0.07 * b); this.head.position.y = 0.5 + 0.006 * b; this.head.rotation.set(-0.06 + 0.02 * b, 0.12 * Math.sin(f / 50), o.tilt); this.tail.rotation.z = Math.sin(f * 0.42) * 0.6 * o.wag; this.ears.forEach((e, i) => (e.rotation.z = (i ? 1 : -1) * (0.08 + 0.05 * b) + 0.1 * Math.sin(f * 0.42) * o.wag)); this.tongue.scale.y = 0.85 + 0.25 * b; const t = (f + 40) % 150, bl = t < 8 ? Math.abs(t - 4) / 4 : 1; this.eyes.forEach((e) => e.scale.setY(Math.max(0.1, bl))); const u = (o.breath + 0.3) % 1; this.puff.position.set(0, -0.05, 0.2 + u * 0.06); this.puff.scale.setScalar(0.05 + u * 0.12); (this.puff.material as THREE.SpriteMaterial).color.copy(col(PAL.cyan, 0.5 * Math.sin(u * Math.PI))); }
}

// ── the swarm ───────────────────────────────────────────────────────────────
export const SWARM = 2900;
export interface Formation { p: Float32Array; c: Float32Array }
/** sample a coloured drawing (1000×500) into exactly SWARM evenly spread points; unit = half-height 1 */
export function drawn(draw: (x: CanvasRenderingContext2D) => void, seed = 0): Formation {
  const W = 1000, H = 500, cv = document.createElement("canvas"); cv.width = W; cv.height = H; const x = cv.getContext("2d", { willReadFrequently: true })!; draw(x); const d = x.getImageData(0, 0, W, H).data; let lit = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 128) lit++;
  let step = Math.sqrt(lit / SWARM), pts: number[][] = []; for (let tries = 0; tries < 12; tries++) { pts = []; for (let j = 0; j * step < H; j++) for (let i = 0; i * step < W; i++) { const u = Math.floor((i + 0.5 * (j % 2)) * step), v = Math.floor(j * step); if (u >= W) continue; const k = (v * W + u) * 4; if (d[k + 3] > 128) pts.push([u, v, d[k], d[k + 1], d[k + 2]]); } if (pts.length >= SWARM) break; step *= 0.985; }
  // stable shuffle, then trim to the exact count
  const ord = pts.map((q, i) => [rnd(i * 1.7 + seed), q] as const).sort((a, b) => a[0] - b[0]).map((q) => q[1]), p = new Float32Array(SWARM * 3), c = new Float32Array(SWARM * 3), o = new THREE.Color(); for (let i = 0; i < SWARM; i++) { const q = ord[i % ord.length]; p.set([(q[0] - W / 2) / (H / 2), (H / 2 - q[1]) / (H / 2), (rnd(i + seed) - 0.5) * 0.04], i * 3); o.setRGB(q[2] / 255, q[3] / 255, q[4] / 255, THREE.SRGBColorSpace); c.set([o.r, o.g, o.b], i * 3); } return { p, c };
}
export class Swarm {
  mesh: THREE.InstancedMesh; private u = { value: 0 }; private gold = new THREE.Color("#FFB81E"); ground: Float32Array;
  constructor(readonly home: V3) {
    const g = rbox(1, 0.86, 1, 0.1, 2), m = new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.34, metalness: 0.45, envMapIntensity: 0.9 });
    m.onBeforeCompile = (s) => { s.uniforms.uG = this.u; s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uG;").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\n#ifdef USE_COLOR\ntotalEmissiveRadiance += vColor.rgb*uG;\n#elif defined(USE_INSTANCING_COLOR)\ntotalEmissiveRadiance += vColor.rgb*uG;\n#endif"); };
    this.mesh = new THREE.InstancedMesh(g, m, SWARM); this.mesh.castShadow = true; this.mesh.frustumCulled = false; for (let i = 0; i < SWARM; i++) this.mesh.setColorAt(i, this.gold);
    // rows across the crater, leaving a clearing round the rover
    const pos: V3[] = []; const s = 1.62; for (let j = 0; pos.length < SWARM && j < 80; j++) for (let i = -34; i <= 34; i++) { const x = i * s, z = -78 - j * s; if (Math.hypot(x - home[0], (z - home[2]) * 0.9) < 5.4) continue; if (pos.length < SWARM) pos.push([x, 0, z]); } this.ground = new Float32Array(pos.flat());
  }
  /** spread 0–1: wave of boxes growing out of the clearing; air: amount of each formation; from/to mix k */
  update(f: number, o: { spread: number; ground: (x: number, z: number) => number; from: Formation | null; to: Formation | null; k: number; centre: V3; size: number; glow: number; pulse: number }) {
    this.u.value = o.glow; const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), c = new THREE.Color(), P = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), S = new THREE.Vector3(); this.mesh.visible = o.spread > 0.001;
    const at = (F: Formation | null, i: number, v: THREE.Vector3) => { if (F) v.set(o.centre[0] + F.p[i * 3] * o.size, o.centre[1] + F.p[i * 3 + 1] * o.size, o.centre[2] + F.p[i * 3 + 2] * o.size); else { const x = this.ground[i * 3], z = this.ground[i * 3 + 2]; v.set(x, o.ground(x, z) + 0.36, z); } return v; };
    for (let i = 0; i < SWARM; i++) {
      const gx = this.ground[i * 3] - this.home[0], gz = this.ground[i * 3 + 2] - this.home[2], r = Math.hypot(gx, gz), pop = Math.min(1, Math.max(0, (o.spread * 78 - r) / 5)), bounce = pop < 1 ? Math.sin(pop * Math.PI) * 0.5 : 0, d = rnd(i * 1.3), kk = Math.min(1, Math.max(0, (o.k * 1.45 - d * 0.45))), k = kk * kk * (3 - 2 * kk);
      at(o.from, i, a); at(o.to, i, b); P.lerpVectors(a, b, k); const mv = Math.sin(k * Math.PI), ang = rnd(i + 5) * 6.283; P.x += Math.cos(ang + k * 3) * mv * 7; P.y += mv * (o.from ? Math.sin(ang) * 5 : 6 + rnd(i + 9) * 8); P.z += Math.sin(ang + k * 3) * mv * 8;
      const air = (o.from ? 1 : k) * (o.to ? 1 : 1 - k); P.y += air * 0.16 * Math.sin(f / 14 + i); e.set(mv * 5 * (rnd(i + 2) - 0.5), mv * 6 * (rnd(i + 3) - 0.5) + (1 - air) * 0.06 * (rnd(i) - 0.5), mv * 4 * (rnd(i + 4) - 0.5)); q.setFromEuler(e); const s = Math.max(0.0001, pop + bounce) * (0.9 - 0.22 * air); m4.compose(P, q, S.set(s, s, s)); this.mesh.setMatrixAt(i, m4);
      const puls = 1 + o.pulse * 0.9 * Math.max(0, Math.sin(f * 0.16 - r * 0.32)); if (o.from) c.setRGB(o.from.c[i * 3], o.from.c[i * 3 + 1], o.from.c[i * 3 + 2], THREE.LinearSRGBColorSpace); else c.copy(this.gold); if (o.to) c.lerp(new THREE.Color().setRGB(o.to.c[i * 3], o.to.c[i * 3 + 1], o.to.c[i * 3 + 2], THREE.LinearSRGBColorSpace), k); c.multiplyScalar(puls * (0.85 + 0.3 * rnd(i + 31))); this.mesh.setColorAt(i, c);
    }
    this.mesh.instanceMatrix.needsUpdate = true; this.mesh.instanceColor!.needsUpdate = true;
  }
}

/** TURN n, drawn by the swarm at the start of each turn */
export const turnPicture = (n: number) => drawn((x) => { const f = (px: number) => `900 ${px}px ${FONT}`; x.font = f(185); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = PAL.yellow; x.fillText("TURN", 330, 258); x.fillStyle = PAL.cyan; x.font = f(260); x.fillText(String(n), 800, 260); x.strokeStyle = PAL.magenta; x.lineWidth = 22; x.beginPath(); x.arc(800, 250, 150, 0, 7); x.stroke(); }, 6 + n);
export const questionPicture = () => drawn((x) => { x.font = `900 560px ${FONT}`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = PAL.lime; x.fillText("?", 500, 275); }, 31);

/** the pictures the swarm draws */
export function pictures() {
  const C = { ...PAL }, font = (px: number) => `900 ${px}px ${FONT}`;
  const rocket = (x: CanvasRenderingContext2D, cx: number, cy: number, s: number, hull: string, fl = true) => { x.save(); x.translate(cx, cy); x.scale(s, s); x.fillStyle = hull; x.beginPath(); x.moveTo(0, -190); x.bezierCurveTo(70, -120, 74, 10, 56, 90); x.lineTo(-56, 90); x.bezierCurveTo(-74, 10, -70, -120, 0, -190); x.fill(); x.fillStyle = C.magenta; x.beginPath(); x.moveTo(58, 10); x.lineTo(112, 110); x.lineTo(58, 92); x.fill(); x.beginPath(); x.moveTo(-58, 10); x.lineTo(-112, 110); x.lineTo(-58, 92); x.fill(); x.globalCompositeOperation = "destination-out"; x.beginPath(); x.arc(0, -56, 36, 0, 7); x.fill(); x.globalCompositeOperation = "source-over"; x.fillStyle = C.cyan; x.beginPath(); x.arc(0, -56, 23, 0, 7); x.fill(); if (fl) { x.fillStyle = C.yellow; x.beginPath(); x.moveTo(-34, 108); x.lineTo(34, 108); x.lineTo(0, 190); x.fill(); } x.restore(); };
  const person = (x: CanvasRenderingContext2D, cx: number, cy: number, s: number, c: string) => { x.fillStyle = c; x.beginPath(); x.arc(cx, cy - 62 * s, 24 * s, 0, 7); x.fill(); x.beginPath(); x.roundRect(cx - 34 * s, cy - 32 * s, 68 * s, 104 * s, 30 * s); x.fill(); };
  const badges = drawn((x) => { ([["1", 190, C.cyan], ["2", 500, C.magenta], ["3", 810, C.orange]] as const).forEach(([t, cx, c]) => { x.strokeStyle = c; x.lineWidth = 26; x.beginPath(); x.arc(cx, 250, 122, 0, 7); x.stroke(); x.fillStyle = C.white; x.font = font(190); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(t, cx, 262); }); }, 1);
  const air = drawn((x) => { x.font = font(330); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = C.cyan; x.fillText("O", 350, 262); x.font = font(170); x.fillText("2", 520, 345); x.fillStyle = C.lime; x.beginPath(); x.moveTo(740, 60); x.lineTo(870, 220); x.lineTo(790, 220); x.lineTo(790, 430); x.lineTo(690, 430); x.lineTo(690, 220); x.lineTo(610, 220); x.fill(); }, 2);
  const lives = drawn((x) => { x.fillStyle = C.magenta; x.beginPath(); x.moveTo(500, 330); x.bezierCurveTo(300, 190, 340, 50, 430, 50); x.bezierCurveTo(475, 50, 495, 85, 500, 105); x.bezierCurveTo(505, 85, 525, 50, 570, 50); x.bezierCurveTo(660, 50, 700, 190, 500, 330); x.fill(); for (let i = 0; i < 10; i++) { const s = 1.0; person(x, 50 + i * 100, 400, s * 0.98, [C.cyan, C.orange, C.lime, C.azure, C.white][i % 5]); } }, 3);
  const ship = drawn((x) => { rocket(x, 500, 250, 1.2, C.white); x.fillStyle = C.orange; for (const [a, b, r] of [[200, 130, 16], [300, 330, 11], [760, 110, 13], [830, 300, 18], [690, 400, 10], [130, 290, 10]] as const) { x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); } }, 4);
  const choice = drawn((x) => { x.fillStyle = C.cyan; x.beginPath(); x.arc(195, 350, 165, Math.PI, 0); x.fill(); x.globalCompositeOperation = "destination-out"; x.beginPath(); x.arc(195, 350, 128, Math.PI, 0); x.fill(); x.globalCompositeOperation = "source-over"; x.fillStyle = C.orange; x.fillRect(130, 268, 34, 80); x.fillRect(178, 238, 38, 110); x.fillRect(230, 282, 32, 66); x.fillStyle = C.cyan; x.fillRect(10, 350, 370, 30); rocket(x, 820, 240, 1.0, C.white); x.fillStyle = C.yellow; x.font = font(330); x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("?", 520, 262); }, 5);
  const turn1 = drawn((x) => { x.font = font(185); x.textAlign = "center"; x.textBaseline = "middle"; x.fillStyle = C.yellow; x.fillText("TURN", 330, 258); x.fillStyle = C.cyan; x.font = font(260); x.fillText("1", 800, 260); x.strokeStyle = C.magenta; x.lineWidth = 22; x.beginPath(); x.arc(800, 250, 150, 0, 7); x.stroke(); }, 6);
  return { badges, air, lives, ship, choice, turn1 };
}

/** event medallions for the arena: a dust storm, a broken machine */
export function medallion(kind: "storm" | "broken") {
  const c = kind === "storm" ? PAL.orange : PAL.magenta, t = canvasTex(512, 512, (x) => { x.fillStyle = "#1A0648"; x.fillRect(0, 0, 512, 512); x.translate(256, 256); if (kind === "storm") { for (let k = 0; k < 3; k++) { x.strokeStyle = [PAL.orange, PAL.yellow, PAL.orange][k]; x.lineWidth = 26 - k * 4; x.lineCap = "round"; x.beginPath(); for (let i = 0; i <= 70; i++) { const a = i * 0.11 + k * 2.09, r = 18 + i * 2.5; i ? x.lineTo(Math.cos(a) * r, Math.sin(a) * r) : x.moveTo(Math.cos(a) * r, Math.sin(a) * r); } x.stroke(); } } else { x.strokeStyle = PAL.azure; x.lineWidth = 24; x.beginPath(); x.arc(0, 0, 150, 0.5, 5.6); x.stroke(); x.fillStyle = PAL.azure; for (let i = 0; i < 6; i++) { x.save(); x.rotate(i * 1.047 + 0.2); x.beginPath(); x.roundRect(-18, 24, 36, 100, 14); x.fill(); x.restore(); } x.fillStyle = PAL.magenta; x.strokeStyle = "#1A0648"; x.lineWidth = 18; x.beginPath(); x.moveTo(40, -200); x.lineTo(-70, 20); x.lineTo(0, 20); x.lineTo(-40, 200); x.lineTo(90, -40); x.lineTo(14, -40); x.closePath(); x.stroke(); x.fill(); } });
  const g = group(mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.16, 56), metal("#5A30C8", { roughness: 0.25 }), [0, 0, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.TorusGeometry(0.7, 0.05, 10, 64), glow(c, 2), [0, 0, 0.08])), f = mesh(new THREE.CircleGeometry(0.64, 48), new THREE.MeshBasicMaterial({ map: t, toneMapped: false }), [0, 0, 0.085]); g.add(f); g.userData.face = f; return g;
}
