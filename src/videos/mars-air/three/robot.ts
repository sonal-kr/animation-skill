/**
 * The cast: three humanoid AIs (≈ 2.3 units tall, feet at y = 0, facing +z), one shared joint rig, three bespoke bodies.
 *   JUNIPER  slender, rounded, leaf crests, round heart-lamp, two soft oval eyes (polite, careful)
 *   LEDGER   broad and squared, lapels + lit tie, hex emblem, ticker visor (a company in a suit)
 *   CINDER   tall wedge, blade crest and shoulder shards, one unblinking eye-slit, ember cracks (certain)
 * `power` (0–1) drives every light on the body; pose() sets joints in radians.
 */
import * as THREE from "three";
import { AI, PAL, type AiId } from "../palette";
import { blob, glow, group, halo, lathe, mesh, metal, paint, plate, rbox, setGlow, shadows, tube } from "./mats";
import { rnd } from "./anim";

type V3 = [number, number, number];
export interface Pose {
  hips?: V3; hipsRot?: V3; spine?: V3; chest?: V3; neck?: V3; head?: V3;
  shL?: V3; elL?: number; wrL?: V3; shR?: V3; elR?: number; wrR?: V3;
  legL?: V3; knL?: number; legR?: V3; knR?: number;
  /** finger curl 0 open – 1 fist; point = index stays straight */
  curlL?: number; curlR?: number; pointL?: boolean; pointR?: boolean;
}
export const REST: Required<Pose> = {
  hips: [0, 0, 0], hipsRot: [0, 0, 0], spine: [0, 0, 0], chest: [0, 0, 0], neck: [0, 0, 0], head: [0, 0, 0],
  shL: [0.05, 0, 0.16], elL: 0.28, wrL: [0, 0, 0], shR: [0.05, 0, -0.16], elR: 0.28, wrR: [0, 0, 0],
  legL: [0, 0, 0.05], knL: 0.02, legR: [0, 0, -0.05], knR: 0.02, curlL: 0.35, curlR: 0.35, pointL: false, pointR: false,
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
  juniper: { hip: 1.1, hipW: 0.105, spine: 0.16, chestY: 0.3, shX: 0.245, shY: 0.2, up: 0.31, fo: 0.29, th: 0.5, sh: 0.5, neck: 0.31, head: 0.1, limb: 0.82 },
  ledger: { hip: 1.04, hipW: 0.13, spine: 0.16, chestY: 0.3, shX: 0.36, shY: 0.21, up: 0.3, fo: 0.28, th: 0.47, sh: 0.48, neck: 0.31, head: 0.09, limb: 1.12 },
  cinder: { hip: 1.18, hipW: 0.135, spine: 0.18, chestY: 0.33, shX: 0.39, shY: 0.24, up: 0.35, fo: 0.33, th: 0.55, sh: 0.53, neck: 0.34, head: 0.09, limb: 1.08 },
} as const;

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
  readonly d: (typeof DIM)[AiId];
  constructor(readonly id: AiId) {
    this.d = DIM[id];
    this.build();
    shadows(this.root);
    this.pose(REST);
    this.power(1);
  }
  private light(c: string, k: number) { const m = glow(c, k); this.lights.push({ m, c, k }); return m; }
  private glowAt(parent: THREE.Object3D, c: string, size: number, k: number, p: V3) { const s = halo(c, size, k); s.position.set(...p); parent.add(s); this.halos.push({ s, k, c }); }

  private build() {
    const { id, d, j } = this, C = AI[id];
    const shell = paint(C.main), deep = paint(id === "juniper" ? "#0B3D4A" : id === "ledger" ? "#3A0F5E" : "#2B0052", { emissiveIntensity: 1, roughness: 0.3 });
    const lite = paint(C.lite, { roughness: 0.26 });
    const joint = metal("#3A1C78"), dark = metal("#1A0A40", { roughness: 0.28 });
    const visor = new THREE.MeshPhysicalMaterial({ color: "#05000F", roughness: 0.06, metalness: 0.2, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.25 });
    const L = (k: number) => this.light(C.lite, k), M = (k: number) => this.light(C.main, k);
    const g = (name: string, parent: THREE.Object3D, p: V3) => { const o = new THREE.Group(); o.position.set(...p); parent.add(o); j[name] = o; return o; };
    const W = d.limb;

    const hips = g("hips", this.root, [0, d.hip, 0]);
    const spine = g("spine", hips, [0, d.spine * 0.6, 0]);
    const chest = g("chest", spine, [0, d.chestY, 0]);
    const neck = g("neck", chest, [0, d.neck - 0.02, -0.01]);
    const head = g("head", neck, [0, d.head, 0.01]);

    // ── pelvis + waist (segmented) ──
    hips.add(mesh(blob(0.3 * (0.7 + W * 0.35), 0.2, 0.22, 2.8, 0.1), deep, [0, 0, 0]));
    hips.add(mesh(blob(0.17 * (0.7 + W * 0.3), 0.2, 0.1, 2.6, 0.35), shell, [0, -0.01, 0.085]));
    for (const s of [-1, 1]) hips.add(mesh(blob(0.09, 0.2, 0.2, 2.6), shell, [s * (0.13 * W + 0.03), 0.0, 0], [0, 0, s * 0.16]));
    for (let i = 0; i < 4; i++) spine.add(mesh(new THREE.TorusGeometry(0.095 + 0.012 * i * W, 0.027, 10, 28), i % 2 ? joint : dark, [0, 0.015 + i * 0.047, 0], [Math.PI / 2, 0, 0], [1.05 * W + 0.1, 0.85, 1.1]));
    spine.add(mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.22, 10), M(2.2), [0, 0.09, -0.095]));

    if (id === "juniper") {
      chest.add(mesh(blob(0.42, 0.42, 0.28, 2.3, 0.2, (v) => { if (v.z > 0) v.z *= 1 + 0.1 * Math.cos(v.y * 9); }), shell, [0, 0.07, 0]));
      chest.add(mesh(blob(0.3, 0.3, 0.2, 2.2, 0.1), deep, [0, 0.03, -0.075]));
      // breast leaves
      const leaf: [number, number][] = [[0, -0.16], [0.085, -0.04], [0.1, 0.07], [0.03, 0.16], [-0.03, 0.06]];
      for (const s of [-1, 1]) chest.add(mesh(plate(leaf.map(([x, y]) => [x * s, y]), 0.014, 0.008, 1.6, 0.9, true), lite, [s * 0.065, 0.1, 0.142], [-0.05, s * 0.34, s * 0.1]));
      // heart lamp
      const core = group(mesh(new THREE.TorusGeometry(0.056, 0.012, 12, 36), dark), mesh(new THREE.SphereGeometry(0.046, 24, 16), L(3.4), [0, 0, -0.012], [0, 0, 0], [1, 1, 0.5]));
      core.position.set(0, 0.05, 0.165); chest.add(core); this.core.position.copy(core.position); this.glowAt(chest, C.main, 0.6, 0.55, [0, 0.05, 0.2]);
      // petal collar
      for (let i = 0; i < 7; i++) { const a = -2.35 + (i * 4.7) / 6; const p = mesh(plate([[0, 0], [0.05, 0.05], [0.035, 0.13], [0, 0.175], [-0.035, 0.13], [-0.05, 0.05]], 0.008, 0.006, 3, 0.8, true), i % 2 ? shell : lite, [Math.sin(a) * 0.1, 0.235, -Math.cos(a) * 0.085 - 0.01], [0, 0, 0]); p.rotation.order = "YXZ"; p.rotation.set(0.62, Math.PI - a, 0); chest.add(p); }
    } else if (id === "ledger") {
      chest.add(mesh(blob(0.6, 0.46, 0.34, 3.6, 0.13), shell, [0, 0.06, 0]));
      chest.add(mesh(blob(0.24, 0.43, 0.2, 3.4, 0.25), dark, [0, 0.055, 0.092]));
      for (const s of [-1, 1]) {
        const lap: [number, number][] = [[0.0, -0.2], [0.1, 0.02], [0.195, 0.085], [0.15, 0.13], [0.13, 0.22], [0.06, 0.2]];
        chest.add(mesh(plate(lap.map(([x, y]) => [x * s, y]), 0.022, 0.009, 0.9, 0.5), lite, [s * 0.012, 0.06, 0.175], [-0.03, s * 0.12, 0]));
        chest.add(mesh(rbox(0.1, 0.02, 0.01, 0.005), M(2), [s * 0.2, -0.05, 0.166], [0, s * 0.18, 0]));
      }
      for (let i = 0; i < 6; i++) { const b = mesh(rbox(0.052 - i * 0.004, 0.026, 0.012, 0.006), L(2.6), [0, 0.17 - i * 0.047, 0.203 - Math.abs(i - 2) * 0.003]); chest.add(b); this.ticker.push(b); }
      this.core.position.set(0, 0.08, 0.2); this.glowAt(chest, C.main, 0.55, 0.4, [0, 0.08, 0.24]);
      chest.add(mesh(lathe([[0.1, 0], [0.135, 0.05], [0.15, 0.1], [0.135, 0.105], [0.115, 0.05]], 6), lite, [0, 0.235, 0], [0, Math.PI / 6, 0]));
      // tail-coat plates
      for (const s of [-1, 1]) { const t = mesh(plate([[-0.085, 0], [0.085, 0], [0.11, -0.4], [0.02, -0.52], [-0.07, -0.42]], 0.016, 0.008, 1.6, 0.2), shell, [s * 0.15, 0.06, -0.12], [0.14, Math.PI + s * 0.5, 0]); hips.add(t); }
    } else {
      const facet = paint(C.main, { flatShading: true, roughness: 0.28 });
      chest.add(mesh(blob(0.64, 0.5, 0.36, 2.5, 0.34, (v) => { if (v.z > 0) v.z += 0.04 * (1 - Math.min(1, Math.abs(v.x) / 0.12)); }, 14), facet, [0, 0.07, 0]));
      for (const s of [-1, 1]) {
        chest.add(mesh(plate([[0.015, -0.15], [0.16, 0.0], [0.27, 0.16], [0.06, 0.13]].map(([x, y]) => [x * s, y]), 0.03, 0.012, 0.7, 0.4), deep, [0, 0.11, 0.18], [-0.12, s * 0.24, 0]));
        chest.add(mesh(tube([[s * 0.03, -0.14, 0.19], [s * 0.1, -0.06, 0.205], [s * 0.15, 0.03, 0.2], [s * 0.245, 0.11, 0.165]], 0.007, 20), L(3), [0, 0.06, 0.012]));
      }
      const gem = mesh(new THREE.OctahedronGeometry(0.06), L(3.6), [0, 0.1, 0.215], [0, 0, 0], [0.8, 1.35, 0.5]);
      chest.add(gem); this.core.position.set(0, 0.1, 0.22); this.glowAt(chest, C.main, 0.8, 0.6, [0, 0.1, 0.25]);
      for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.52; const b = mesh(plate([[-0.04, 0], [0.04, 0], [0.012, 0.23 - Math.abs(i - 2) * 0.03], [0, 0.26 - Math.abs(i - 2) * 0.03]], 0.014, 0.007), i % 2 ? deep : facet, [Math.sin(a) * 0.13, 0.26, -0.07 - Math.cos(a) * 0.06]); b.rotation.order = "YXZ"; b.rotation.set(-0.3, a * 0.8, -a * 0.35); chest.add(b); }
      for (let i = 0; i < 10; i++) { const e = new THREE.Mesh(new THREE.TetrahedronGeometry(0.012 + rnd(i) * 0.012), this.light(i % 2 ? C.lite : C.main, 2.6)); this.root.add(e); this.embers.push(e); }
      hips.add(mesh(plate([[-0.07, 0.04], [0.07, 0.04], [0.045, -0.16], [0, -0.26], [-0.045, -0.16]], 0.018, 0.008, 2), facet, [0, 0, 0.12], [-0.1, 0, 0]));
      for (const s of [-1, 1]) hips.add(mesh(plate([[-0.07, 0.05], [0.07, 0.05], [0.05, -0.22], [0, -0.32]], 0.016, 0.008, 1.5), deep, [s * 0.2, 0.02, 0.0], [0, s * 1.25, 0]));
    }

    // ── neck + head ──
    for (let i = 0; i < 3; i++) neck.add(mesh(new THREE.TorusGeometry(0.048 * (0.85 + W * 0.15), 0.016, 8, 24), i % 2 ? joint : dark, [0, -0.01 + i * 0.032, 0], [Math.PI / 2, 0, 0]));
    if (id === "juniper") {
      head.add(mesh(blob(0.235, 0.32, 0.27, 2.2, 0.1), shell, [0, 0.13, 0]));
      head.add(mesh(blob(0.196, 0.235, 0.15, 2.4, 0.12), visor, [0, 0.12, 0.073]));
      for (const s of [-1, 1]) {
        const e = mesh(new THREE.CapsuleGeometry(0.0155, 0.026, 8, 16), L(4), [s * 0.043, 0.13, 0.1455], [-0.04, s * 0.3, 0], [1, 1, 0.35]); head.add(e); this.eyes.push(e);
        head.add(mesh(new THREE.CylinderGeometry(0.047, 0.052, 0.03, 28), deep, [s * 0.122, 0.12, -0.005], [0, 0, Math.PI / 2]));
        head.add(mesh(new THREE.TorusGeometry(0.031, 0.006, 8, 28), M(2.6), [s * 0.139, 0.12, -0.005], [0, Math.PI / 2, 0]));
        const lf = mesh(plate([[0, 0], [0.05, 0.08], [0.045, 0.2], [0, 0.34], [-0.03, 0.19], [-0.03, 0.07]].map(([x, y]) => [x * s, y]), 0.008, 0.007, 2, 0.6, true), lite, [s * 0.095, 0.2, -0.03]); lf.rotation.order = "YXZ"; lf.rotation.set(-0.55, s * 0.5, -s * 0.34); head.add(lf);
        const vein = mesh(new THREE.CapsuleGeometry(0.0035, 0.2, 4, 8), M(2.4), [0, 0.15, 0.018]); lf.add(vein);
      }
      const smile = mesh(new THREE.TorusGeometry(0.026, 0.0042, 8, 20, 1.9), L(3), [0, 0.077, 0.1475], [0.02, 0, -Math.PI / 2 - 0.95], [1, 1, 0.4]); head.add(smile);
      this.headTop.position.set(0, 0.3, 0);
    } else if (id === "ledger") {
      head.add(mesh(rbox(0.25, 0.28, 0.255, 0.055, 5), shell, [0, 0.13, 0]));
      head.add(mesh(rbox(0.262, 0.05, 0.268, 0.02, 3), lite, [0, 0.258, 0]));
      head.add(mesh(rbox(0.222, 0.115, 0.08, 0.034, 5), visor, [0, 0.145, 0.1]));
      for (const s of [-1, 1]) {
        const e = mesh(rbox(0.05, 0.02, 0.01, 0.005), L(4), [s * 0.05, 0.153, 0.1415]); head.add(e); this.eyes.push(e);
        head.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.03, 6), deep, [s * 0.135, 0.13, 0], [0, 0, Math.PI / 2]));
        head.add(mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.034, 6), M(2.2), [s * 0.137, 0.13, 0], [0, 0, Math.PI / 2]));
      }
      for (let i = 0; i < 7; i++) { const b = mesh(rbox(0.013, 0.018, 0.006, 0.002), M(2.4), [-0.066 + i * 0.022, 0.111, 0.1405]); head.add(b); this.ticker.push(b); }
      head.add(mesh(rbox(0.15, 0.055, 0.05, 0.02, 4), deep, [0, 0.035, 0.11]));
      for (let i = 0; i < 4; i++) head.add(mesh(rbox(0.1, 0.005, 0.01, 0.002), dark, [0, 0.02 + i * 0.011, 0.136]));
      head.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.012, 6), L(2.6), [0, 0.258, 0.137], [Math.PI / 2, 0, 0]));
      this.headTop.position.set(0, 0.3, 0);
    } else {
      const facet = paint(C.main, { flatShading: true, roughness: 0.26 });
      head.add(mesh(blob(0.235, 0.34, 0.3, 2.2, 0.28, (v) => { if (v.y < 0) v.z += 0.02; if (v.z > 0) v.z += 0.035 * (1 - Math.min(1, Math.abs(v.x) / 0.07)); }, 12), facet, [0, 0.14, 0]));
      head.add(mesh(blob(0.22, 0.11, 0.14, 2.6, 0.16, (v) => { if (v.z > 0) v.z += 0.04 * (1 - Math.min(1, Math.abs(v.x) / 0.09)); }, 28), visor, [0, 0.155, 0.103]));
      const slit = mesh(tube([[-0.083, 0.012, -0.034], [-0.04, 0.002, 0.0], [0, -0.004, 0.018], [0.04, 0.002, 0.0], [0.083, 0.012, -0.034]], 0.0085, 24), L(4.4), [0, 0.158, 0.189]); head.add(slit);
      head.add(mesh(new THREE.SphereGeometry(0.0165, 20, 14), this.light("#FFFFFF", 5), [0, 0.154, 0.205], [0, 0, 0], [1.25, 1, 0.5]));
      for (const s of [-1, 1]) {
        head.add(mesh(plate([[0, 0], [0.06, 0.02], [0.05, 0.2], [0.012, 0.36], [0.0, 0.16]].map(([x, y]) => [y * 0.0 + x, y]), 0.014, 0.007), deep, [s * 0.1, 0.16, -0.06], [-0.75, s * 0.2 + Math.PI / 2, -s * 0.2]));
        head.add(mesh(plate([[0.0, -0.06], [0.07, 0.0], [0.04, 0.05], [0.0, 0.02]].map(([x, y]) => [x * s, y]), 0.02, 0.008), deep, [s * 0.028, 0.045, 0.135], [0.2, s * 0.6, 0]));
      }
      head.add(mesh(plate([[-0.02, -0.02], [0.02, -0.02], [0.02, 0.18], [0, 0.42], [-0.012, 0.2]], 0.022, 0.008), facet, [0.011, 0.27, 0.06], [-0.95, Math.PI / 2, 0]).rotateY(0));
      head.add(mesh(plate([[0.1, -0.02], [0.02, 0.06], [-0.16, 0.17], [-0.3, 0.2], [-0.16, 0.06], [-0.1, -0.02]], 0.018, 0.008), facet, [0.009, 0.28, 0.0], [0, -Math.PI / 2, 0]));
      this.headTop.position.set(0, 0.42, 0);
    }
    head.add(this.headTop); chest.add(this.core);

    // ── arms ──
    for (const S of ["L", "R"] as const) {
      const s = S === "L" ? 1 : -1;
      const sh = g(`sh${S}`, chest, [s * d.shX, d.shY - 0.02, 0]);
      sh.add(mesh(new THREE.SphereGeometry(0.07 * (0.7 + W * 0.35), 24, 18), joint));
      if (id === "juniper") {
        sh.add(mesh(blob(0.175, 0.16, 0.185, 2.1, -0.15, undefined, 28), shell, [s * 0.02, 0.028, 0], [0, 0, -s * 0.35]));
        sh.add(mesh(plate([[0, -0.1], [0.07, 0], [0, 0.13], [-0.07, 0]], 0.01, 0.008, 3, 1.5, true), lite, [s * 0.085, 0.045, 0.0], [-0.1, s * Math.PI / 2, 0]));
      } else if (id === "ledger") {
        sh.add(mesh(rbox(0.21, 0.17, 0.26, 0.045, 4), shell, [s * 0.025, 0.045, 0], [0, 0, -s * 0.12]));
        sh.add(mesh(rbox(0.15, 0.03, 0.275, 0.012, 3), lite, [s * 0.035, 0.135, 0], [0, 0, -s * 0.12]));
        for (let i = 0; i < 3; i++) sh.add(mesh(rbox(0.012, 0.018, 0.05, 0.005), M(2), [s * 0.136, 0.05, -0.07 + i * 0.07], [0, 0, -s * 0.12]));
      } else {
        for (let i = 0; i < 3; i++) sh.add(mesh(plate([[-0.11 + i * 0.015, -0.02], [0.11 - i * 0.015, -0.02], [0.07, 0.13], [0.0, 0.36 - i * 0.06], [-0.05, 0.14]], 0.028, 0.012, 1.4, 0.2), i % 2 ? deep : paint(C.main, { flatShading: true, roughness: 0.28 }), [s * (0.0 + i * 0.05), 0.07 - i * 0.055, 0], [0, s * Math.PI / 2, 0]).rotateX(0.5 + i * 0.22));
        sh.add(mesh(tube([[0, 0.02, 0.11], [s * 0.07, 0.0, 0.07], [s * 0.11, -0.01, 0]], 0.006, 14), L(2.6)));
      }
      sh.add(mesh(new THREE.CapsuleGeometry(0.043 * W, d.up - 0.1, 8, 20), dark, [0, -d.up / 2, 0]));
      sh.add(mesh(blob(0.115 * W, d.up * 0.62, 0.125 * W, 2.8, 0.12, undefined, 26), id === "cinder" ? deep : shell, [s * 0.008, -d.up * 0.5, 0]));
      const el = g(`el${S}`, sh, [0, -d.up, 0]);
      el.add(mesh(new THREE.SphereGeometry(0.047 * W, 20, 14), joint));
      el.add(mesh(new THREE.TorusGeometry(0.034 * W, 0.008, 8, 24), M(1.8), [s * 0.045 * W, 0, 0], [0, Math.PI / 2, 0]));
      const fo = blob(0.125 * W, d.fo * 0.84, 0.135 * W, 2.7, 0.2, undefined, id === "cinder" ? 10 : 28);
      el.add(mesh(fo, id === "cinder" ? paint(C.main, { flatShading: true, roughness: 0.28 }) : shell, [0, -d.fo * 0.5, 0]));
      el.add(mesh(rbox(0.018, d.fo * 0.45, 0.012, 0.005), L(2.2), [s * 0.0, -d.fo * 0.5, 0.0665 * W]));
      if (id === "ledger") el.add(mesh(rbox(0.125, 0.045, 0.135, 0.015), lite, [0, -d.fo * 0.88, 0]));
      if (id === "cinder") el.add(mesh(plate([[-0.05, -0.16], [0.05, -0.16], [0.02, 0.12], [0, 0.22]], 0.016, 0.008), deep, [s * 0.065, -d.fo * 0.45, -0.02], [-0.25, s * Math.PI / 2, 0]));
      if (id === "juniper") el.add(mesh(plate([[0, -0.11], [0.04, 0], [0, 0.12], [-0.04, 0]], 0.008, 0.006, 5, 0.5, true), lite, [s * 0.056, -d.fo * 0.42, 0], [0, s * Math.PI / 2, 0]));
      const wr = g(`wr${S}`, el, [0, -d.fo, 0]);
      wr.add(mesh(new THREE.SphereGeometry(0.03 * W, 16, 12), joint));
      // hand: palm facing the body, fingers along −y
      wr.add(mesh(rbox(0.036 * W, 0.085, 0.078 * W, 0.016, 4), deep, [0, -0.058, 0]));
      wr.add(mesh(rbox(0.012, 0.06, 0.062 * W, 0.006, 3), shell, [s * 0.02 * W, -0.055, 0]));
      const fs: THREE.Group[][] = [];
      for (let i = 0; i < 5; i++) {
        const thumb = i === 4, r = 0.0098 * (0.6 + W * 0.45), l1 = thumb ? 0.034 : 0.036 - Math.abs(i - 1.4) * 0.002, l2 = thumb ? 0.028 : 0.034;
        const a = new THREE.Group(); a.position.set(thumb ? -s * 0.008 : 0, thumb ? -0.04 : -0.1, thumb ? 0.04 * W : (0.0285 - i * 0.019) * W); if (thumb) a.rotation.set(-0.75, 0, -s * 0.35);
        const b = new THREE.Group(); b.position.set(0, -l1, 0);
        a.add(mesh(new THREE.CapsuleGeometry(r, l1, 6, 12), joint, [0, -l1 / 2, 0]), b);
        b.add(mesh(new THREE.CapsuleGeometry(r * 0.94, l2, 6, 12), deep, [0, -l2 / 2, 0]));
        if (i === 0 && S === "R") { this.fingerTipR.position.set(0, -l2 - r, 0); b.add(this.fingerTipR); }
        wr.add(a); fs.push([a, b]);
      }
      this.fingers[S] = fs;
      const hh = S === "L" ? this.handL : this.handR; hh.position.set(-s * 0.05, -0.1, 0.02); wr.add(hh);

      // ── legs ──
      const leg = g(`leg${S}`, hips, [s * d.hipW, -0.05, 0]);
      leg.add(mesh(new THREE.SphereGeometry(0.07 * (0.6 + W * 0.4), 20, 14), joint));
      leg.add(mesh(new THREE.CapsuleGeometry(0.05 * W, d.th - 0.12, 8, 20), dark, [0, -d.th / 2, 0]));
      leg.add(mesh(blob(0.165 * (0.45 + W * 0.55), d.th * 0.74, 0.18 * (0.45 + W * 0.55), 2.6, 0.22, undefined, id === "cinder" ? 12 : 28), id === "cinder" ? paint(C.main, { flatShading: true, roughness: 0.28 }) : shell, [s * 0.006, -d.th * 0.46, 0.004]));
      leg.add(mesh(rbox(0.014, d.th * 0.4, 0.012, 0.005), M(2), [s * 0.0865 * (0.45 + W * 0.55), -d.th * 0.45, 0.01]));
      const kn = g(`kn${S}`, leg, [0, -d.th, 0]);
      kn.add(mesh(new THREE.SphereGeometry(0.056 * (0.6 + W * 0.4), 20, 14), joint));
      kn.add(mesh(id === "cinder" ? plate([[-0.045, -0.05], [0.045, -0.05], [0.03, 0.06], [0, 0.15], [-0.03, 0.06]], 0.02, 0.009) : blob(0.1 * W, 0.115, 0.07, 2.6), lite, [0, 0.01, 0.052]));
      kn.add(mesh(blob(0.148 * (0.45 + W * 0.55), d.sh * 0.78, 0.168 * (0.45 + W * 0.55), 2.6, 0.2, (v) => { if (v.z < 0) v.z *= 1 + 0.35 * Math.max(0, v.y / 0.2); }, id === "cinder" ? 12 : 28), id === "cinder" ? deep : shell, [0, -d.sh * 0.5, 0]));
      kn.add(mesh(rbox(0.02, d.sh * 0.36, 0.012, 0.005), L(1.9), [0, -d.sh * 0.45, 0.083 * (0.45 + W * 0.55)], [0.05, 0, 0]));
      const ft = g(`ft${S}`, kn, [0, -d.sh, 0]);
      ft.add(mesh(new THREE.SphereGeometry(0.042 * W, 16, 12), joint, [0, 0.02, 0]));
      ft.add(mesh(blob(0.125 * (0.5 + W * 0.5), 0.09, 0.28, 2.9, -0.12, (v) => { if (v.z > 0) v.y *= 1 - v.z * 1.6; }, 26), deep, [0, -0.012, 0.045]));
      ft.add(mesh(blob(0.11 * (0.5 + W * 0.5), 0.06, 0.12, 2.6, -0.1, undefined, 22), shell, [0, 0.012, 0.085]));
    }
    // plant the feet: hip height = leg length + sole
    hips.position.y = d.th + d.sh + 0.05 + 0.057;
    this.hipY = hips.position.y;
  }
  private hipY = 1;
  pose(p: Pose) {
    const q = { ...REST, ...p }, { j } = this, set = (n: string, r: V3) => j[n].rotation.set(r[0], r[1], r[2]);
    j.hips.position.set(q.hips[0], this.hipY + q.hips[1], q.hips[2]);
    set("hips", q.hipsRot); set("spine", q.spine); set("chest", q.chest); set("neck", q.neck); set("head", q.head);
    // x: forward lift is positive in pose space; z: abduction, positive = outwards for the left arm
    for (const S of ["L", "R"] as const) {
      const sh = S === "L" ? q.shL : q.shR, wr = S === "L" ? q.wrL : q.wrR, leg = S === "L" ? q.legL : q.legR;
      j[`sh${S}`].rotation.order = "ZXY"; j[`sh${S}`].rotation.set(-sh[0], sh[1], sh[2]);
      j[`el${S}`].rotation.x = -(S === "L" ? q.elL : q.elR);
      set(`wr${S}`, wr);
      j[`leg${S}`].rotation.set(-leg[0], leg[1], leg[2]);
      const k = S === "L" ? q.knL : q.knR; j[`kn${S}`].rotation.x = k;
      j[`ft${S}`].rotation.x = leg[0] - k; j[`ft${S}`].rotation.z = -leg[2];
      const c = S === "L" ? q.curlL : q.curlR, pt = S === "L" ? q.pointL : q.pointR, s = S === "L" ? 1 : -1;
      this.fingers[S].forEach(([a, b], i) => { if (i === 4) { b.rotation.z = -s * c * 0.7; return; } const k2 = i === 0 && pt ? 0.04 : c * (1 + i * 0.06); a.rotation.z = -s * k2 * 1.35; b.rotation.z = -s * k2 * 1.5; });
    }
  }
  /** all body lights; flick in [0,1] */
  power(k: number, boost = 1) {
    this.lights.forEach((l) => setGlow(l.m, l.c, 0.02 + l.k * k * boost));
    this.halos.forEach((h) => { (h.s.material as THREE.SpriteMaterial).color.set(h.c).multiplyScalar(h.k * k * boost); });
  }
  /** per-frame life: blink, ticker, embers */
  live(frame: number, o: { blink?: boolean; eye?: number; talk?: number } = {}) {
    const { id } = this;
    const per = id === "juniper" ? 211 : 173, t = (frame + (id === "juniper" ? 60 : 130)) % per;
    const bl = o.blink === false ? 1 : t < 10 ? Math.abs(t - 5) / 5 : 1;
    const open = Math.max(0.08, bl * (o.eye ?? 1));
    this.eyes.forEach((e) => e.scale.setY(open));
    const talk = o.talk ?? 0;
    if (id === "ledger") this.ticker.forEach((b, i) => b.scale.setY(0.45 + 0.75 * Math.abs(Math.sin(frame / 13 + i * 1.7)) + talk * 0.6));
    this.embers.forEach((e, i) => {
      const life = ((frame / (150 + rnd(i) * 90) + rnd(i * 3.1)) % 1), a = rnd(i * 7.7) * 6.28 + life * 2.2, r = 0.3 + rnd(i * 5.3) * 0.3;
      e.position.set(Math.cos(a) * r, 0.9 + life * 1.9, Math.sin(a) * r * 0.7); e.rotation.set(life * 9, life * 7, 0); e.scale.setScalar(Math.sin(life * Math.PI) * 1.2 + 0.001);
    });
  }
  joint(n: string) { return this.j[n]; }
}
export const AI_COLORS = AI; export const PALETTE = PAL;
