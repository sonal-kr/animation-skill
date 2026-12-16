/**
 * The cast: three humanoid AIs (≈ 2–2.3 units tall, feet at y = 0, facing +z), one shared joint rig, three bespoke bodies.
 * Every body is a dark glossy undersuit with fitted armour plates raised over it; light lives in the gaps.
 *   JUNIPER  slender and smooth, petal collar, round heart-lamp, two soft eyes, a thin halo (polite, careful)
 *   LEDGER   broad and squared, lapels + lit tie, flat cap line, ticker visor (a company in a suit)
 *   CINDER   tall wedge, horns and swept shoulder blades, one unblinking eye-slit, ember cracks (certain)
 * `power` (0–1) drives every light on the body; pose() sets joints in radians.
 */
import * as THREE from "three";
import { AI, type AiId } from "../palette";
import { glow, halo, group, lathe, mesh, metal, paint, rbox, setGlow, shadows, tube } from "./mats";
import { body, mirrorPlate, plateOn, skin, type Body, type Plate } from "./loft";
import { rnd } from "./anim";

type V3 = [number, number, number];
export interface Pose {
  hips?: V3; hipsRot?: V3; spine?: V3; chest?: V3; neck?: V3; head?: V3;
  /** shoulder: [forward lift, twist, outwards (+x)] */
  shL?: V3; elL?: number; wrL?: V3; shR?: V3; elR?: number; wrR?: V3;
  legL?: V3; knL?: number; legR?: V3; knR?: number;
  /** finger curl 0 open – 1 fist; point = index stays straight */
  curlL?: number; curlR?: number; pointL?: boolean; pointR?: boolean;
}
export const REST: Required<Pose> = {
  hips: [0, 0, 0], hipsRot: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], neck: [0, 0, 0], head: [0, 0, 0],
  shL: [0.05, 0, 0.14], elL: 0.26, wrL: [0, 0, 0], shR: [0.05, 0, -0.14], elR: 0.26, wrR: [0, 0, 0],
  legL: [0, 0.12, 0.06], knL: 0.02, legR: [0, -0.12, -0.06], knR: 0.02, curlL: 0.3, curlR: 0.3, pointL: false, pointR: false,
};
export const blendPose = (a: Pose, b: Pose, k: number): Pose => {
  const A = { ...REST, ...a }, B = { ...REST, ...b }, o: Record<string, unknown> = {};
  for (const key of Object.keys(REST) as (keyof Pose)[]) {
    const x = A[key], y = B[key];
    o[key] = Array.isArray(x) ? x.map((v, i) => v + ((y as number[])[i] - v) * k) : typeof x === "number" ? x + ((y as number) - x) * k : k > 0.5 ? y : x;
  }
  return o as Pose;
};

const DIM = {
  juniper: { hipW: 0.07, chestY: 0.3, shX: 0.208, shY: 0.205, up: 0.3, fo: 0.285, th: 0.5, sh: 0.5, neck: 0.31, head: 0.07, limb: 0.92, leg: 0.8 },
  ledger: { hipW: 0.092, chestY: 0.3, shX: 0.282, shY: 0.2, up: 0.295, fo: 0.28, th: 0.47, sh: 0.48, neck: 0.32, head: 0.06, limb: 1.2, leg: 1.05 },
  cinder: { hipW: 0.098, chestY: 0.33, shX: 0.325, shY: 0.235, up: 0.345, fo: 0.33, th: 0.56, sh: 0.55, neck: 0.325, head: 0.055, limb: 1.2, leg: 1.08 },
} as const;

interface Mats { shell: THREE.Material; lite: THREE.Material; suit: THREE.Material; deep: THREE.Material; joint: THREE.Material; visor: THREE.Material; L: (k: number) => THREE.MeshBasicMaterial; M: (k: number) => THREE.MeshBasicMaterial }

export class Robot {
  root = new THREE.Group();
  private j: Record<string, THREE.Group> = {};
  private fingers: { L: THREE.Group[][]; R: THREE.Group[][] } = { L: [], R: [] };
  private lights: { m: THREE.MeshBasicMaterial; c: string; k: number }[] = [];
  private halos: { s: THREE.Sprite; k: number; c: string }[] = [];
  private eyes: THREE.Object3D[] = [];
  private ticker: THREE.Object3D[] = [];
  private embers: THREE.Mesh[] = [];
  headTop = new THREE.Object3D();
  core = new THREE.Object3D();
  handR = new THREE.Object3D();
  handL = new THREE.Object3D();
  fingerTipR = new THREE.Object3D();
  private hipY = 1;
  private readonly d: (typeof DIM)[AiId];
  private readonly mt: Mats;

  constructor(readonly id: AiId) {
    this.d = DIM[id];
    const C = AI[id];
    this.mt = {
      shell: paint(C.main, { side: THREE.DoubleSide }),
      lite: paint(C.lite, { roughness: 0.26, side: THREE.DoubleSide }),
      suit: new THREE.MeshPhysicalMaterial({ color: "#12062E", roughness: 0.3, metalness: 0.55, clearcoat: 0.6, clearcoatRoughness: 0.2, envMapIntensity: 0.85 }),
      deep: paint(id === "juniper" ? "#063B52" : id === "ledger" ? "#3A1076" : "#3A0070", { roughness: 0.28, side: THREE.DoubleSide }),
      joint: metal("#4A2A90", { roughness: 0.3 }),
      visor: new THREE.MeshPhysicalMaterial({ color: "#04000C", roughness: 0.05, metalness: 0.3, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.3, side: THREE.DoubleSide }),
      L: (k) => this.light(C.lite, k),
      M: (k) => this.light(C.main, k),
    };
    this.core3();
    this.torso();
    this.headUnit();
    this.limbs();
    shadows(this.root);
    this.pose(REST);
    this.power(1);
  }

  private light(c: string, k: number) { const m = glow(c, k); this.lights.push({ m, c, k }); return m; }
  private glowAt(parent: THREE.Object3D, size: number, k: number, p: V3) { const c = AI[this.id].main, s = halo(c, size, k); s.position.set(...p); parent.add(s); this.halos.push({ s, k, c }); }
  private jnt(name: string, parent: THREE.Object3D, p: V3) { const o = new THREE.Group(); o.position.set(...p); parent.add(o); this.j[name] = o; return o; }
  private both(parent: THREE.Object3D, b: Body, p: Plate, m: THREE.Material) { parent.add(mesh(plateOn(b, p), m), mesh(plateOn(b, mirrorPlate(p)), m)); }

  // ── pelvis + waist ────────────────────────────────────────────────────────
  private core3() {
    const { id, d } = this, { shell, suit, deep, joint, M } = this.mt, J = id === "juniper", Lg = id === "ledger", Ci = id === "cinder", W = d.limb;
    const hips = this.jnt("hips", this.root, [0, 1, 0]);
    const spine = this.jnt("spine", hips, [0, 0.1, 0]);
    const pw = J ? 0.235 : 0.3;
    const pel = body([{ y: -0.15, w: pw * 0.28, d: 0.1, n: 2 }, { y: -0.1, w: pw * 0.72, d: 0.16, n: 2.2 }, { y: -0.03, w: pw, d: 0.2, n: 2.4 }, { y: 0.04, w: pw * 0.9, d: 0.185, n: 2.4 }, { y: 0.1, w: pw * 0.66, d: 0.15, n: 2.2 }]);
    hips.add(mesh(skin(pel), suit));
    hips.add(mesh(plateOn(pel, { v: [0.12, 0.86], l: (t) => -0.28 - t * 0.75, r: (t) => 0.28 + t * 0.75, hi: (u) => -0.22 * (1 - u * u), t: 0.013 }), shell));
    this.both(hips, pel, { v: [0.42, 0.92], l: 1.25, r: 2.5, lo: (u) => 0.12 * u, t: 0.013 }, Ci ? deep : shell);
    const wst = J ? 0.062 : Lg ? 0.094 : 0.074;
    for (let i = 0; i < 6; i++) spine.add(mesh(new THREE.TorusGeometry(wst + 0.003 * i * W, 0.017, 10, 32), i % 2 ? joint : suit, [0, -0.005 + i * 0.033, 0], [Math.PI / 2, 0, 0], [1.12, 0.92, 1]));
    for (let i = 0; i < 4; i++) spine.add(mesh(rbox(0.016, 0.018, 0.012, 0.004), M(1.9), [0, 0.01 + i * 0.045, -(wst + 0.02)]));
    if (Lg) for (const s of [-1, 1]) {
      const cb = body([{ y: -0.5, w: 0.1, d: 0.02, z: -0.15, x: 0.02 * s }, { y: -0.3, w: 0.17, d: 0.024, z: -0.11, x: 0.01 * s }, { y: -0.08, w: 0.15, d: 0.026, z: -0.055 }, { y: 0.06, w: 0.11, d: 0.026, z: -0.02 }]);
      hips.add(mesh(skin(cb, 24, 20), shell, [s * 0.095, 0.02, -0.085], [0, s * -0.42, 0]));
    }
    if (Ci) {
      hips.add(mesh(skin(body([{ y: -0.36, w: 0.006, d: 0.01, z: 0.02 }, { y: -0.2, w: 0.075, d: 0.03, z: 0.03, n: 1.8 }, { y: -0.04, w: 0.12, d: 0.05, z: 0.01, n: 1.8 }, { y: 0.05, w: 0.1, d: 0.04, z: -0.01, n: 1.8 }]), 22, 20), shell, [0, 0.02, 0.1]));
      for (const s of [-1, 1]) hips.add(mesh(skin(body([{ y: -0.46, w: 0.012, d: 0.02, n: 1.6, x: 0.07 * s }, { y: -0.24, w: 0.022, d: 0.13, n: 1.6, x: 0.04 * s }, { y: -0.06, w: 0.028, d: 0.17, n: 1.6 }, { y: 0.05, w: 0.02, d: 0.12, n: 1.6 }]), 20, 20), deep, [s * 0.185, 0.02, -0.02]));
    }
  }

  // ── torso ─────────────────────────────────────────────────────────────────
  private torso() {
    const { id, d } = this, { shell, lite, suit, deep, L, M } = this.mt, J = id === "juniper", Lg = id === "ledger";
    const chest = this.jnt("chest", this.j.spine, [0, d.chestY, 0]);
    const tor = body(
      J ? [{ y: -0.155, w: 0.16, d: 0.125, n: 2 }, { y: -0.08, w: 0.215, d: 0.16, n: 2.1 }, { y: 0.02, w: 0.29, d: 0.18, f: 0.215, n: 2.2 }, { y: 0.11, w: 0.345, d: 0.19, f: 0.235, n: 2.3 }, { y: 0.19, w: 0.35, d: 0.185, f: 0.195, n: 2.3 }, { y: 0.25, w: 0.23, d: 0.155, n: 2.1 }, { y: 0.295, w: 0.105, d: 0.11, n: 2 }]
        : Lg ? [{ y: -0.165, w: 0.25, d: 0.185, n: 2.6 }, { y: -0.08, w: 0.33, d: 0.215, n: 2.8 }, { y: 0.02, w: 0.43, d: 0.235, f: 0.26, n: 3 }, { y: 0.12, w: 0.52, d: 0.24, f: 0.275, n: 3.2 }, { y: 0.2, w: 0.53, d: 0.23, f: 0.235, n: 3.1 }, { y: 0.262, w: 0.33, d: 0.19, n: 2.6 }, { y: 0.31, w: 0.13, d: 0.13, n: 2 }]
          : [{ y: -0.185, w: 0.185, d: 0.145, n: 1.9 }, { y: -0.1, w: 0.275, d: 0.19, f: 0.21, n: 1.8 }, { y: 0.02, w: 0.44, d: 0.23, f: 0.29, n: 1.75 }, { y: 0.13, w: 0.585, d: 0.25, f: 0.32, n: 1.75 }, { y: 0.215, w: 0.58, d: 0.235, f: 0.25, n: 1.85 }, { y: 0.285, w: 0.32, d: 0.19, n: 1.9 }, { y: 0.345, w: 0.12, d: 0.13, n: 2 }],
    );
    chest.add(mesh(skin(tor, 56, 36), suit));
    this.both(chest, tor, { v: [0.3, 0.86], l: (t) => 1.75 - t * 0.15, r: 3.02, t: 0.015 }, shell);
    for (let i = 0; i < 5; i++) { const p = tor(0.36 + i * 0.1, Math.PI, 0.004); chest.add(mesh(rbox(0.02, 0.03, 0.012, 0.004), M(2.2), [p.x, p.y, p.z])); }

    if (J) {
      this.both(chest, tor, { v: [0.34, 0.84], l: (t) => 0.16 + 0.1 * Math.sin(t * 3.1), r: (t) => 1.0 + 0.5 * Math.sin(Math.min(1, t * 1.15) * 1.9), lo: (u) => 0.1 * u, hi: (u) => -0.05 * u, t: 0.016, nu: 32, nv: 32 }, shell);
      this.both(chest, tor, { v: [0.07, 0.33], l: 0.14, r: (t) => 0.9 + t * 0.35, lo: (u) => 0.07 * u, hi: (u) => 0.08 * u, t: 0.011 }, shell);
      this.both(chest, tor, { v: [0.28, 0.6], l: 1.5, r: 1.95, t: 0.01 }, deep);
      const cp = tor(0.56, 0, 0.004);
      const core = group(mesh(new THREE.TorusGeometry(0.044, 0.008, 12, 40), lite), mesh(new THREE.TorusGeometry(0.03, 0.004, 10, 36), M(3)), mesh(new THREE.SphereGeometry(0.021, 20, 14), L(4), [0, 0, 0], [0, 0, 0], [1, 1, 0.5]));
      core.position.copy(cp); chest.add(core); this.core.position.copy(cp);
      this.glowAt(chest, 0.42, 0.5, [0, cp.y, cp.z + 0.03]);
      const col = body([{ y: 0.215, w: 0.27, d: 0.21, n: 2 }, { y: 0.26, w: 0.2, d: 0.17, n: 2 }, { y: 0.315, w: 0.175, d: 0.165, n: 2 }, { y: 0.36, w: 0.2, d: 0.19, n: 2 }]);
      for (let i = 0; i < 6; i++) {
        const a = Math.PI + (i - 2.5) * 0.78, w = (t: number) => 0.36 * Math.sin(Math.PI * (0.18 + 0.82 * t)) + 0.02;
        chest.add(mesh(plateOn(col, { v: [0.02, 0.98], l: (t) => a - w(t), r: (t) => a + w(t), t: 0.007, nu: 14, nv: 18, edge: 0.1 }), i % 2 ? lite : shell));
      }
    } else if (Lg) {
      chest.add(mesh(plateOn(tor, { v: [0.1, 0.9], l: (t) => -0.06 - 0.42 * t, r: (t) => 0.06 + 0.42 * t, t: 0.006 }), deep));
      this.both(chest, tor, { v: [0.06, 0.88], l: (t) => 0.1 + 0.62 * t * t, r: (t) => 1.45 - 0.12 * t, t: 0.016, nu: 32, nv: 30 }, shell);
      this.both(chest, tor, { v: [0.3, 0.9], l: (t) => 0.13 + 0.42 * t, r: (t) => 0.26 + 0.75 * t - 0.5 * Math.max(0, t - 0.72), t: 0.026, hi: (u) => -0.04 * u }, lite);
      this.both(chest, tor, { v: [0.46, 0.5], l: 0.72, r: 1.12, t: 0.02, nu: 12, nv: 10 }, deep);
      for (let i = 0; i < 7; i++) {
        const p = tor(0.8 - i * 0.092, 0, 0.012);
        const b = mesh(rbox(0.03 + (i === 0 ? 0.012 : 0) + i * 0.0022, 0.024, 0.01, 0.005), L(2.6), [p.x, p.y, p.z], [0.06 - (i < 3 ? 0.25 : 0), 0, 0]);
        chest.add(b); this.ticker.push(b);
      }
      const cp = tor(0.6, 0, 0.02); this.core.position.copy(cp); this.glowAt(chest, 0.4, 0.32, [0, cp.y, cp.z + 0.04]);
      chest.add(mesh(lathe([[0.075, 0], [0.098, 0.03], [0.102, 0.085], [0.094, 0.087], [0.086, 0.035]], 40), shell, [0, 0.265, -0.005]));
    } else {
      this.both(chest, tor, { v: [0.42, 0.88], l: (t) => 0.06 + 0.1 * t, r: (t) => 1.45 - 0.3 * (1 - t), lo: (u) => 0.16 * u, hi: (u) => -0.06 * u, t: 0.02, nu: 32, nv: 28, edge: 0.04 }, shell);
      this.both(chest, tor, { v: [0.2, 0.42], l: 0.06, r: (t) => 0.8 + t * 0.5, lo: (u) => 0.15 * u, hi: (u) => 0.16 * u, t: 0.014, edge: 0.05 }, deep);
      this.both(chest, tor, { v: [0.04, 0.2], l: 0.06, r: (t) => 0.7 + t * 0.5, lo: (u) => 0.1 * u, hi: (u) => 0.15 * u, t: 0.012, edge: 0.05 }, shell);
      for (const s of [-1, 1]) {
        const pts = [0, 0.25, 0.5, 0.75, 1].map((t): V3 => { const p = tor(0.385 + 0.2 * t, s * (0.05 + t * 1.2), 0.012); return [p.x, p.y, p.z]; });
        chest.add(mesh(tube(pts, 0.006, 28), L(2.6)));
      }
      const cp = tor(0.6, 0, 0.026);
      chest.add(mesh(new THREE.OctahedronGeometry(0.042), L(3.6), [cp.x, cp.y, cp.z], [0, 0, 0], [0.75, 1.5, 0.45]));
      chest.add(mesh(new THREE.TorusGeometry(0.058, 0.007, 4, 4), deep, [cp.x, cp.y, cp.z - 0.004], [0, 0, 0], [0.8, 1.5, 1]));
      this.core.position.copy(cp); this.glowAt(chest, 0.55, 0.5, [0, cp.y, cp.z + 0.03]);
      const col = body([{ y: 0.23, w: 0.36, d: 0.24, n: 1.9 }, { y: 0.31, w: 0.235, d: 0.2, n: 1.9 }, { y: 0.39, w: 0.22, d: 0.21, n: 1.9 }, { y: 0.48, w: 0.26, d: 0.25, n: 1.9 }]);
      this.both(chest, col, { v: [0.02, 0.96], l: (t) => 1.0 + t * 0.9, r: 3.05, hi: (u) => 0.02 * u, t: 0.01, edge: 0.05 }, shell);
      for (let i = 0; i < 10; i++) { const e = new THREE.Mesh(new THREE.TetrahedronGeometry(0.008 + rnd(i) * 0.008), i % 2 ? L(2.6) : M(2.6)); this.root.add(e); this.embers.push(e); }
    }
    chest.add(this.core);
  }

  // ── neck + head ───────────────────────────────────────────────────────────
  private headUnit() {
    const { id, d } = this, { shell, lite, suit, deep, joint, visor, L, M } = this.mt, J = id === "juniper", Lg = id === "ledger";
    const neck = this.jnt("neck", this.j.chest, [0, d.neck - 0.02, -0.012]);
    const head = this.jnt("head", neck, [0, d.head, 0.012]);
    const nk = J ? 0.038 : Lg ? 0.056 : 0.05;
    for (let i = 0; i < 5; i++) neck.add(mesh(new THREE.TorusGeometry(nk, 0.011, 8, 26), i % 2 ? joint : suit, [0, -0.03 + i * 0.021, 0], [Math.PI / 2, 0, 0]));
    /** place a small part flat on the head surface */
    const on = (b: Body, v: number, a: number, off: number, m: THREE.Mesh) => {
      const p = b(v, a, off), up = b(v + 0.03, a, off).sub(p).normalize(), rt = b(v, a + 0.04, off).sub(p).normalize(), nrm = rt.clone().cross(up).normalize();
      m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(up.clone().cross(nrm).normalize(), up, nrm));
      m.position.copy(p); head.add(m); return m;
    };
    const line = (b: Body, pts: [number, number][], off: number, r: number, m: THREE.Material) => head.add(mesh(tube(pts.map(([v, a]): V3 => { const p = b(v, a, off); return [p.x, p.y, p.z]; }), r, 40), m));

    if (J) {
      const h = body([{ y: 0, w: 0.07, d: 0.09, z: 0.028, n: 2 }, { y: 0.03, w: 0.135, d: 0.165, z: 0.018, n: 2 }, { y: 0.09, w: 0.18, d: 0.21, z: 0.008, n: 2.1 }, { y: 0.16, w: 0.2, d: 0.235, n: 2.1 }, { y: 0.22, w: 0.188, d: 0.225, z: -0.004, n: 2.1 }, { y: 0.265, w: 0.135, d: 0.165, z: -0.01, n: 2 }, { y: 0.288, w: 0.02, d: 0.03, z: -0.012, n: 2 }]);
      const fw = (t: number) => 0.62 + 0.5 * Math.sin(Math.PI * Math.min(1, 0.12 + t));
      head.add(mesh(skin(h, 44, 34), suit));
      head.add(mesh(plateOn(h, { v: [0.13, 0.78], l: (t) => -fw(t), r: fw, hi: (u) => -0.1 * u * u, lo: (u) => 0.12 * u * u, t: 0.007, nu: 36, nv: 30, edge: 0.04 }), visor));
      head.add(mesh(plateOn(h, { v: [0.79, 0.985], l: -3.1, r: 3.1, lo: (u) => -0.09 * u * u * (1 - 0.4 * u * u), t: 0.013, nu: 60, nv: 18 }), shell));
      this.both(head, h, { v: [0.06, 0.7], l: (t) => 1.02 + 0.22 * Math.sin(t * 3.1), r: 3.04, t: 0.013, nu: 26 }, shell);
      head.add(mesh(plateOn(h, { v: [0.02, 0.12], l: -0.75, r: 0.75, t: 0.012, hi: (u) => 0.07 * u * u }), shell));
      for (const s of [-1, 1]) {
        this.eyes.push(on(h, 0.5, s * 0.4, 0.0095, mesh(new THREE.CapsuleGeometry(0.0105, 0.021, 8, 16), L(3.6), [0, 0, 0], [0, 0, 0], [1, 1, 0.3])));
        const e = h(0.48, s * 1.55, 0.012);
        head.add(mesh(new THREE.CylinderGeometry(0.03, 0.034, 0.018, 28), deep, [e.x, e.y, e.z], [0, 0, Math.PI / 2]), mesh(new THREE.TorusGeometry(0.021, 0.0035, 8, 28), M(2.8), [e.x + s * 0.0105, e.y, e.z], [0, Math.PI / 2, 0]));
        const lf = skin(body([{ y: 0, w: 0.012, d: 0.035, n: 1.7 }, { y: 0.07, w: 0.014, d: 0.052, z: -0.03, n: 1.7 }, { y: 0.15, w: 0.01, d: 0.04, z: -0.085, n: 1.7 }, { y: 0.23, w: 0.003, d: 0.006, z: -0.16, n: 1.7 }]), 18, 20);
        head.add(mesh(lf, lite, [e.x + s * 0.008, e.y + 0.012, e.z - 0.012], [-0.35, 0, -s * 0.16]));
      }
      line(h, [[0.285, -0.2], [0.262, -0.1], [0.255, 0], [0.262, 0.1], [0.285, 0.2]], 0.0095, 0.0026, L(2.6));
      const hr = group(mesh(new THREE.TorusGeometry(0.21, 0.0045, 10, 90), L(2.3)), mesh(new THREE.TorusGeometry(0.225, 0.0075, 8, 90, Math.PI * 1.1), deep, [0, 0, -0.006], [0, 0, -Math.PI * 0.05]));
      hr.position.set(0, 0.17, -0.135); head.add(hr);
      this.headTop.position.set(0, 0.3, 0);
    } else if (Lg) {
      const h = body([{ y: 0, w: 0.12, d: 0.15, z: 0.02, n: 3 }, { y: 0.025, w: 0.17, d: 0.2, z: 0.012, n: 3.4 }, { y: 0.08, w: 0.2, d: 0.23, z: 0.004, n: 3.6 }, { y: 0.15, w: 0.212, d: 0.24, n: 3.8 }, { y: 0.21, w: 0.212, d: 0.24, n: 3.8 }, { y: 0.255, w: 0.2, d: 0.228, n: 3.6 }, { y: 0.275, w: 0.1, d: 0.12, n: 3 }]);
      head.add(mesh(skin(h, 60, 30), suit));
      head.add(mesh(plateOn(h, { v: [0.43, 0.68], l: -1.2, r: 1.2, t: 0.009, nu: 44, nv: 20, edge: 0.05 }), visor));
      head.add(mesh(plateOn(h, { v: [0.71, 0.985], l: -3.1, r: 3.1, t: 0.013, nu: 80, nv: 20 }), shell));
      this.both(head, h, { v: [0.06, 0.69], l: 1.28, r: 3.04, t: 0.013, nu: 30 }, shell);
      this.both(head, h, { v: [0.06, 0.4], l: 0.3, r: 1.22, t: 0.013, lo: (u) => -0.03 * u, nu: 26 }, shell);
      head.add(mesh(plateOn(h, { v: [0.05, 0.4], l: -0.24, r: 0.24, t: 0.006 }), deep));
      for (let i = 0; i < 3; i++) on(h, 0.14 + i * 0.07, 0, 0.008, mesh(rbox(0.036 + i * 0.004, 0.0035, 0.004, 0.001), M(1.6)));
      const brim = body([{ y: 0.205, w: 0.232, d: 0.262, n: 3.8 }, { y: 0.212, w: 0.25, d: 0.29, n: 3.8, z: 0.006 }, { y: 0.221, w: 0.25, d: 0.29, n: 3.8, z: 0.006 }, { y: 0.228, w: 0.23, d: 0.26, n: 3.8 }]);
      head.add(mesh(skin(brim, 72, 10), lite));
      for (const s of [-1, 1]) {
        this.eyes.push(on(h, 0.58, s * 0.46, 0.012, mesh(rbox(0.04, 0.015, 0.006, 0.003), L(3.8))));
        const e = h(0.5, s * 1.57, 0.014);
        head.add(mesh(new THREE.CylinderGeometry(0.036, 0.04, 0.018, 6), deep, [e.x, e.y, e.z], [0, 0, Math.PI / 2]), mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.021, 6), M(2.4), [e.x + s * 0.001, e.y, e.z], [0, 0, Math.PI / 2]));
      }
      for (let i = 0; i < 9; i++) this.ticker.push(on(h, 0.475, (i - 4) * 0.12, 0.0115, mesh(rbox(0.007, 0.011, 0.004, 0.001), M(2))));
      this.headTop.position.set(0, 0.28, 0);
    } else {
      const h = body([{ y: 0, w: 0.055, d: 0.08, f: 0.1, z: 0.04, n: 1.7 }, { y: 0.045, w: 0.12, d: 0.17, f: 0.2, z: 0.02, n: 1.75 }, { y: 0.12, w: 0.175, d: 0.22, f: 0.25, z: 0.004, n: 1.8 }, { y: 0.2, w: 0.198, d: 0.25, f: 0.265, z: -0.004, n: 1.85 }, { y: 0.27, w: 0.175, d: 0.24, z: -0.016, n: 1.85 }, { y: 0.325, w: 0.105, d: 0.16, z: -0.035, n: 1.8 }, { y: 0.352, w: 0.012, d: 0.02, z: -0.05, n: 1.8 }]);
      head.add(mesh(skin(h, 48, 34), suit));
      head.add(mesh(plateOn(h, { v: [0.4, 0.58], l: -1.15, r: 1.15, lo: (u) => 0.09 * Math.abs(u), hi: (u) => 0.1 * Math.abs(u), t: 0.008, nu: 45, nv: 18, edge: 0.04 }), visor));
      this.both(head, h, { v: [0.6, 0.97], l: 0.03, r: 3.1, lo: (u) => 0.1 * Math.sin(((u + 1) / 2) * Math.PI) * 0.8, t: 0.015, nu: 44, edge: 0.03 }, shell);
      this.both(head, h, { v: [0.1, 0.57], l: (t) => 0.5 + 0.62 * t, r: 3.02, hi: (u) => 0.05 * (1 - u), t: 0.014, nu: 30, edge: 0.035 }, shell);
      head.add(mesh(plateOn(h, { v: [0.01, 0.38], l: (t) => -0.63 + 0.35 * t, r: (t) => 0.63 - 0.35 * t, t: 0.01, edge: 0.05 }), deep));
      line(h, [-1, -0.6, -0.25, 0, 0.25, 0.6, 1].map((u): [number, number] => [0.475 + 0.09 * Math.abs(u), u * 0.86]), 0.011, 0.0048, L(3.8));
      on(h, 0.478, 0, 0.0125, mesh(new THREE.SphereGeometry(0.0115, 20, 14), this.light("#FFFFFF", 4.5), [0, 0, 0], [0, 0, 0], [1.5, 0.95, 0.5]));
      for (const s of [-1, 1]) {
        const e = h(0.62, s * 1.75, 0.006);
        head.add(mesh(skin(body([{ y: -0.02, w: 0.03, d: 0.07, n: 1.6 }, { y: 0.07, w: 0.034, d: 0.066, x: 0.03 * s, z: -0.035, n: 1.6 }, { y: 0.17, w: 0.024, d: 0.046, x: 0.042 * s, z: -0.085, n: 1.6 }, { y: 0.28, w: 0.004, d: 0.007, x: 0.028 * s, z: -0.145, n: 1.6 }]), 18, 22), deep, [e.x, e.y, e.z]));
      }
      head.add(mesh(skin(body([{ y: -0.02, w: 0.018, d: 0.19, n: 1.6 }, { y: 0.03, w: 0.016, d: 0.15, z: -0.02, n: 1.6 }, { y: 0.08, w: 0.01, d: 0.08, z: -0.07, n: 1.6 }, { y: 0.13, w: 0.002, d: 0.006, z: -0.14, n: 1.6 }]), 18, 18), lite, [0, 0.325, -0.015]));
      this.headTop.position.set(0, 0.42, 0);
    }
    head.add(this.headTop);
  }

  // ── arms + legs ───────────────────────────────────────────────────────────
  private limbs() {
    const { id, d } = this, { shell, lite, suit, deep, joint, L, M } = this.mt, J = id === "juniper", Lg = id === "ledger", Ci = id === "cinder", W = d.limb, lw = d.leg;
    const limb = (len: number, rs: [number, number, number?][], n = 2.1): Body => body(rs.map(([t, w, z]) => ({ y: -len * (1 - t), w, d: w * 1.08, z: z ?? 0, n })));
    for (const S of ["L", "R"] as const) {
      const s = S === "L" ? 1 : -1, side = (p: Plate) => (s > 0 ? p : mirrorPlate(p));
      const sh = this.jnt(`sh${S}`, this.j.chest, [s * d.shX, d.shY - 0.02, 0]);
      sh.add(mesh(new THREE.SphereGeometry(0.056 * (0.6 + W * 0.45), 24, 18), joint));
      if (J) {
        const pad = body([{ y: -0.085, w: 0.1, d: 0.125, x: 0.018 * s }, { y: -0.02, w: 0.13, d: 0.155, x: 0.01 * s }, { y: 0.045, w: 0.115, d: 0.14 }, { y: 0.08, w: 0.05, d: 0.06, x: -0.008 * s }, { y: 0.088, w: 0.004, d: 0.004, x: -0.01 * s }]);
        sh.add(mesh(plateOn(pad, side({ v: [0, 0.99], l: -0.75, r: 3.6, lo: (u) => 0.16 * u * u, t: 0.008, nu: 34 })), shell, [s * 0.012, 0.006, 0]));
        sh.add(mesh(plateOn(pad, side({ v: [0.24, 0.66], l: (t) => 1.55 - 0.5 * Math.sin(Math.PI * t), r: (t) => 1.59 + 0.5 * Math.sin(Math.PI * t), t: 0.014 })), lite, [s * 0.012, 0.006, 0]));
      } else if (Lg) {
        const pad = body([{ y: -0.11, w: 0.15, d: 0.185, n: 3 }, { y: -0.04, w: 0.172, d: 0.21, n: 3.2 }, { y: 0.035, w: 0.166, d: 0.2, n: 3.2 }, { y: 0.075, w: 0.14, d: 0.175, n: 3 }, { y: 0.088, w: 0.02, d: 0.02, n: 2.6 }]);
        const pg = group(mesh(skin(pad, 44, 24), shell), mesh(plateOn(pad, { v: [0.66, 0.8], l: -3.1, r: 3.1, t: 0.008, nu: 70, nv: 12 }), lite));
        for (let i = 0; i < 3; i++) pg.add(mesh(rbox(0.008, 0.016, 0.034, 0.003), M(2.1), [s * 0.092, -0.01, -0.05 + i * 0.05]));
        pg.position.set(s * 0.03, 0.012, 0); pg.rotation.z = -s * 0.1; sh.add(pg);
      } else {
        const pad = body([{ y: -0.11, w: 0.13, d: 0.15, n: 1.8, x: 0.01 * s }, { y: -0.03, w: 0.185, d: 0.235, n: 1.8, x: 0.016 * s }, { y: 0.06, w: 0.165, d: 0.22, n: 1.75, x: 0.03 * s }, { y: 0.15, w: 0.095, d: 0.14, n: 1.7, x: 0.08 * s, z: -0.02 }, { y: 0.25, w: 0.044, d: 0.07, n: 1.6, x: 0.145 * s, z: -0.05 }, { y: 0.36, w: 0.003, d: 0.006, n: 1.6, x: 0.2 * s, z: -0.085 }]);
        sh.add(mesh(skin(pad, 30, 34), shell, [s * 0.01, 0.03, 0]));
        sh.add(mesh(skin(body([{ y: -0.15, w: 0.09, d: 0.11, n: 1.7, x: 0.06 * s }, { y: -0.07, w: 0.13, d: 0.19, n: 1.7, x: 0.05 * s }, { y: 0, w: 0.1, d: 0.17, n: 1.7, x: 0.075 * s }, { y: 0.09, w: 0.05, d: 0.09, n: 1.6, x: 0.145 * s, z: -0.02 }, { y: 0.17, w: 0.003, d: 0.006, n: 1.6, x: 0.2 * s, z: -0.05 }]), 28, 28), deep, [s * 0.012, -0.01, 0]));
        sh.add(mesh(tube([0, 0.3, 0.6, 1].map((t): V3 => { const p = pad(0.26 + t * 0.5, s * (0.5 + t * 0.7), 0.006); return [p.x + s * 0.01, p.y + 0.03, p.z]; }), 0.0045, 24), L(2.6)));
      }
      const ub = limb(d.up, [[0, 0.066 * W], [0.25, 0.076 * W], [0.65, 0.09 * W], [1, 0.07 * W]], Ci ? 1.85 : 2.1);
      sh.add(mesh(skin(ub, 24, 18), suit));
      sh.add(mesh(plateOn(ub, side({ v: [0.14, 0.72], l: -0.6, r: 2.5, lo: (u) => 0.12 * u * u, t: 0.011, edge: 0.05 })), Ci ? deep : shell));

      const el = this.jnt(`el${S}`, sh, [0, -d.up, 0]);
      el.add(mesh(new THREE.SphereGeometry(0.037 * W, 20, 14), joint), mesh(new THREE.CylinderGeometry(0.026 * W, 0.026 * W, 0.084 * W, 24), suit, [0, 0, 0], [0, 0, Math.PI / 2]), mesh(new THREE.TorusGeometry(0.017 * W, 0.003, 8, 24), M(2), [s * 0.0425 * W, 0, 0], [0, Math.PI / 2, 0]));
      const fb = limb(d.fo, [[0, 0.052 * W], [0.2, 0.06 * W], [0.65, 0.088 * W], [0.9, 0.08 * W], [1, 0.06 * W]], Ci ? 1.8 : Lg ? 2.6 : 2.1);
      el.add(mesh(skin(fb, 24, 18), suit));
      el.add(mesh(plateOn(fb, side({ v: [0.1, 0.86], l: 0.35, r: 3.3, lo: (u) => 0.1 * u * u, hi: (u) => (Ci ? 0.13 : 0) * (1 - u * u), t: 0.013, edge: 0.05 })), shell));
      el.add(mesh(plateOn(fb, side({ v: [0.16, 0.8], l: -1.5, r: 0.05, t: 0.008 })), deep));
      { const p = fb(0.45, s * 0.2, 0.006); el.add(mesh(rbox(0.006, d.fo * 0.42, 0.006, 0.002), L(2.3), [p.x, -d.fo * 0.55, p.z])); }
      if (Lg) el.add(mesh(new THREE.CylinderGeometry(0.046, 0.043, 0.03, 32), lite, [0, -d.fo * 0.93, 0]));
      if (Ci) el.add(mesh(skin(body([{ y: -0.16, w: 0.02, d: 0.05, n: 1.6 }, { y: -0.03, w: 0.026, d: 0.075, n: 1.6, x: 0.01 * s }, { y: 0.08, w: 0.016, d: 0.04, n: 1.6, x: 0.03 * s, z: -0.03 }, { y: 0.17, w: 0.002, d: 0.005, n: 1.6, x: 0.045 * s, z: -0.06 }]), 18, 18), deep, [s * 0.05, -d.fo * 0.42, -0.015]));

      const wr = this.jnt(`wr${S}`, el, [0, -d.fo, 0]);
      wr.add(mesh(new THREE.SphereGeometry(0.025 * W, 16, 12), joint));
      const pb = body([{ y: -0.1, w: 0.026 * W, d: 0.074 * W, n: 3 }, { y: -0.06, w: 0.034 * W, d: 0.076 * W, n: 3 }, { y: -0.02, w: 0.034 * W, d: 0.056 * W, n: 2.6 }, { y: 0, w: 0.03 * W, d: 0.04 * W, n: 2.2 }]);
      wr.add(mesh(skin(pb, 24, 14), suit), mesh(plateOn(pb, side({ v: [0.12, 0.86], l: 0.75, r: 2.4, t: 0.007 })), shell));
      const fs: THREE.Group[][] = [];
      for (let i = 0; i < 5; i++) {
        const thumb = i === 4, r = 0.0082 * (0.6 + W * 0.45), l1 = thumb ? 0.034 : 0.037 - Math.abs(i - 1.4) * 0.002, l2 = thumb ? 0.028 : 0.037;
        const a = new THREE.Group(), b = new THREE.Group();
        a.position.set(thumb ? -s * 0.006 : 0, thumb ? -0.035 : -0.1, thumb ? 0.034 * W : (0.0285 - i * 0.019) * W);
        if (thumb) a.rotation.set(-0.75, 0, -s * 0.35);
        b.position.set(0, -l1, 0);
        a.add(mesh(new THREE.CapsuleGeometry(r, l1, 6, 12), suit, [0, -l1 / 2, 0]), mesh(new THREE.SphereGeometry(r * 1.12, 10, 8), joint), b);
        b.add(mesh(new THREE.CapsuleGeometry(r * 0.92, l2, 6, 12), thumb ? suit : deep, [0, -l2 / 2, 0]), mesh(new THREE.SphereGeometry(r * 1.06, 10, 8), joint));
        if (i === 0 && S === "R") { this.fingerTipR.position.set(0, -l2 - r, 0); b.add(this.fingerTipR); }
        wr.add(a); fs.push([a, b]);
      }
      this.fingers[S] = fs;
      const hh = S === "L" ? this.handL : this.handR; hh.position.set(-s * 0.05, -0.1, 0.02); wr.add(hh);

      const leg = this.jnt(`leg${S}`, this.j.hips, [s * d.hipW, -0.05, 0]);
      const tb = limb(d.th, [[0, 0.088 * lw, 0.006], [0.2, 0.1 * lw, 0.008], [0.6, 0.142 * lw, 0.006], [0.88, 0.148 * lw], [1, 0.12 * lw]], Ci ? 1.85 : Lg ? 2.4 : 2.1);
      leg.add(mesh(skin(tb, 28, 22), suit));
      leg.add(mesh(plateOn(tb, side({ v: [0.12, 0.86], l: -0.85, r: 1.75, lo: (u) => 0.08 * u * u, hi: (u) => 0.1 * u, t: 0.014, edge: 0.045 })), shell));
      leg.add(mesh(plateOn(tb, side({ v: [0.2, 0.76], l: 1.95, r: 3.7, t: 0.01 })), deep));
      leg.add(mesh(tube([0.22, 0.4, 0.6, 0.8].map((v): V3 => { const p = tb(v, s * 1.85, 0.004); return [p.x, p.y, p.z]; }), 0.0036, 20), M(2.2)));
      const kn = this.jnt(`kn${S}`, leg, [0, -d.th, 0]);
      kn.add(mesh(new THREE.SphereGeometry(0.048 * lw, 20, 14), joint), mesh(new THREE.CylinderGeometry(0.03 * lw, 0.03 * lw, 0.102 * lw, 26), suit, [0, 0, 0], [0, 0, Math.PI / 2]), mesh(new THREE.TorusGeometry(0.02 * lw, 0.0035, 8, 24), M(2), [s * 0.0515 * lw, 0, 0], [0, Math.PI / 2, 0]));
      const kc = body([{ y: -0.055, w: 0.05 * lw, d: 0.04 }, { y: 0, w: 0.085 * lw, d: 0.06 }, { y: Ci ? 0.07 : 0.045, w: (Ci ? 0.05 : 0.066) * lw, d: 0.045, z: Ci ? 0.012 : 0 }, { y: Ci ? 0.14 : 0.07, w: 0.006, d: 0.01, z: Ci ? 0.03 : -0.006 }]);
      kn.add(mesh(plateOn(kc, { v: [0.02, 0.98], l: -1.5, r: 1.5, t: 0.008, edge: 0.08 }), lite, [0, 0.004, 0.032 * lw + 0.006]));
      const sb = limb(d.sh, [[0, 0.07 * lw], [0.2, 0.078 * lw, -0.002], [0.55, 0.112 * lw, -0.012], [0.8, 0.122 * lw, -0.014], [1, 0.092 * lw, -0.002]], Ci ? 1.8 : Lg ? 2.5 : 2.1);
      kn.add(mesh(skin(sb, 28, 22), suit));
      kn.add(mesh(plateOn(sb, { v: [0.06, 0.84], l: (t) => -0.7 - 0.45 * t, r: (t) => 0.7 + 0.45 * t, hi: (u) => -0.07 * (1 - u * u), t: 0.014, edge: 0.05 }), Ci ? deep : shell));
      kn.add(mesh(plateOn(sb, { v: [0.22, 0.9], l: 1.45, r: 2 * Math.PI - 1.45, lo: (u) => 0.1 * u * u, t: 0.012, edge: 0.05 }), shell));
      kn.add(mesh(tube([0.14, 0.3, 0.5, 0.7].map((v): V3 => { const p = sb(v, 0, 0.0165); return [p.x, p.y, p.z]; }), 0.0042, 20), L(2.3)));
      const ft = this.jnt(`ft${S}`, kn, [0, -d.sh, 0]), fw = 0.1 * (0.5 + lw * 0.5);
      const fo = body([{ y: -0.057, w: fw, d: 0.12, f: 0.33, n: 2.6 }, { y: -0.035, w: fw * 0.98, d: 0.12, f: 0.315, n: 2.5 }, { y: -0.005, w: fw * 0.82, d: 0.105, f: 0.2, n: 2.3 }, { y: 0.03, w: fw * 0.66, d: 0.085, f: 0.1, n: 2.1 }]);
      ft.add(mesh(new THREE.SphereGeometry(0.036 * lw, 16, 12), joint, [0, 0.012, 0]), mesh(skin(fo, 34, 14), suit), mesh(plateOn(fo, { v: [0.22, 0.86], l: -1.2, r: 1.2, t: 0.008 }), shell), mesh(plateOn(fo, { v: [0.1, 0.8], l: 1.9, r: 2 * Math.PI - 1.9, t: 0.008 }), deep));
    }
    // plant the feet: hip height = leg length + sole
    this.hipY = d.th + d.sh + 0.05 + 0.057;
    this.j.hips.position.y = this.hipY;
  }

  pose(p: Pose) {
    const q = { ...REST, ...p }, { j } = this, set = (n: string, r: V3) => j[n].rotation.set(r[0], r[1], r[2]);
    j.hips.position.set(q.hips[0], this.hipY + q.hips[1], q.hips[2]);
    set("hips", q.hipsRot); set("spine", q.spine); set("chest", q.chest); set("neck", q.neck); set("head", q.head);
    for (const S of ["L", "R"] as const) {
      const sh = S === "L" ? q.shL : q.shR, wr = S === "L" ? q.wrL : q.wrR, leg = S === "L" ? q.legL : q.legR;
      j[`sh${S}`].rotation.order = "ZXY"; j[`sh${S}`].rotation.set(-sh[0], sh[1], sh[2]);
      j[`el${S}`].rotation.x = -(S === "L" ? q.elL : q.elR);
      set(`wr${S}`, wr);
      j[`leg${S}`].rotation.set(-leg[0], leg[1], leg[2]);
      const k = S === "L" ? q.knL : q.knR;
      j[`kn${S}`].rotation.x = k;
      j[`ft${S}`].rotation.x = leg[0] - k; j[`ft${S}`].rotation.z = -leg[2];
      const c = S === "L" ? q.curlL : q.curlR, pt = S === "L" ? q.pointL : q.pointR, s = S === "L" ? 1 : -1;
      this.fingers[S].forEach(([a, b], i) => {
        if (i === 4) { b.rotation.z = -s * c * 0.7; return; }
        const k2 = i === 0 && pt ? 0.04 : c * (1 + i * 0.06);
        a.rotation.z = -s * k2 * 1.35; b.rotation.z = -s * k2 * 1.5;
      });
    }
  }
  /** all body lights; flick in [0,1] */
  power(k: number, boost = 1) {
    this.lights.forEach((l) => setGlow(l.m, l.c, 0.02 + l.k * k * boost));
    this.halos.forEach((h) => (h.s.material as THREE.SpriteMaterial).color.set(h.c).multiplyScalar(h.k * k * boost));
  }
  /** per-frame life: blink, ticker, embers */
  live(frame: number, o: { blink?: boolean; eye?: number; talk?: number } = {}) {
    const { id } = this, per = id === "juniper" ? 211 : 173, t = (frame + (id === "juniper" ? 60 : 130)) % per;
    const bl = o.blink === false ? 1 : t < 10 ? Math.abs(t - 5) / 5 : 1, open = Math.max(0.08, bl * (o.eye ?? 1)), talk = o.talk ?? 0;
    this.eyes.forEach((e) => e.scale.setY(open));
    this.ticker.forEach((b, i) => b.scale.setY(0.45 + 0.75 * Math.abs(Math.sin(frame / 13 + i * 1.7)) + talk * 0.6));
    this.embers.forEach((e, i) => {
      const life = (frame / (150 + rnd(i) * 90) + rnd(i * 3.1)) % 1, a = rnd(i * 7.7) * 6.28 + life * 2.2, r = 0.3 + rnd(i * 5.3) * 0.3;
      e.position.set(Math.cos(a) * r, 0.9 + life * 1.9, Math.sin(a) * r * 0.7); e.rotation.set(life * 9, life * 7, 0); e.scale.setScalar(Math.sin(life * Math.PI) * 1.2 + 0.001);
    });
  }
  joint(n: string) { return this.j[n]; }
}
