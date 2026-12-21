/**
 * People, second generation: sculpted heads (one shared skull function for skin, hair and beard, so everything fits), real eyes with lids and brows,
 * a mouth that opens, tailored clothes, hands with jointed fingers. ≈ 1.78 units tall, feet at y = 0, facing +z.
 */
import * as THREE from "three";
import { rnd } from "../../mars-air/three/anim";
import { body, plateOn, skin, type Body } from "../../mars-air/three/loft";
import { canvasTex, matte, mesh, mixc, shadows } from "../../mars-air/three/mats";
import type { V3 } from "./kit";

export type HairCut = "side" | "crop" | "bun" | "long" | "bald" | "curls" | "bob" | "slick";
export type Outfit = "suit" | "hoodie" | "coat" | "shirt" | "vest" | "blazer";
export interface Look { skin: string; hair: HairCut; hairC: string; outfit: Outfit; main: string; second?: string; accent?: string; pants?: string; beard?: number; woman?: boolean; build?: number; tall?: number; iris?: string; glasses?: string; seed?: number; age?: number; headset?: string }
export interface PPose {
  y?: number; lean?: V3; turn?: number; spine?: V3; neck?: V3; head?: V3; shL?: V3; elL?: number; shR?: V3; elR?: number; wrL?: V3; wrR?: V3;
  legL?: number; knL?: number; legR?: number; knR?: number; sit?: number; curlL?: number; curlR?: number; pointR?: boolean;
}
const REST: Required<PPose> = { y: 0, lean: [0, 0, 0], turn: 0, spine: [0, 0, 0], neck: [0, 0, 0], head: [0, 0, 0], shL: [0.04, 0, 0.12], elL: 0.22, shR: [0.04, 0, -0.12], elR: 0.22, wrL: [0, 0, 0], wrR: [0, 0, 0], legL: 0, knL: 0.02, legR: 0, knR: 0.02, sit: 0, curlL: 0.35, curlR: 0.35, pointR: false };
export const mixP = (a: PPose, b: PPose, k: number): PPose => { const A = { ...REST, ...a }, B = { ...REST, ...b }, o: Record<string, unknown> = {}; for (const q of Object.keys(REST) as (keyof PPose)[]) { const x = A[q], y = B[q]; o[q] = Array.isArray(x) ? x.map((v, i) => v + ((y as number[])[i] - v) * k) : typeof x === "number" ? x + ((y as number) - x) * k : k > 0.5 ? y : x; } return o as PPose; };

const G = (x: number, y: number, a: number, b: number, s: number, t = s) => Math.exp(-(((x - a) / s) ** 2) - ((y - b) / t) ** 2);
/** the skull: direction → surface point (metres, head centre at 0). w = woman, softer jaw and brow */
const skull = (u: THREE.Vector3, o: { w: boolean; age: number; seed: number }) => {
  const { w, seed } = o, r1 = rnd(seed) - 0.5, r2 = rnd(seed + 5) - 0.5, dn = Math.max(0, -u.y), up = Math.max(0, u.y), fr = Math.max(0, u.z);
  let x = u.x * (0.083 - (w ? 0.003 : 0) + r1 * 0.004), y = u.y * (u.y < 0 ? 0.122 : 0.118), z = u.z * (u.z > 0 ? 0.098 : 0.112);
  x *= 1 - dn ** 1.6 * (w ? 0.36 : 0.24) - up ** 3 * 0.1; z *= 1 - fr * 0.05 * (1 - Math.abs(u.x)); if (u.z < 0) { z *= 1 - dn * 0.36; } z += dn * fr * 0.016;
  if (u.z > -0.1) {
    const a = Math.abs(x), k = Math.min(1, (u.z + 0.1) * 3);
    let d = 0; d -= 0.0115 * G(a, y, 0.034, 0.012, 0.022, 0.017); d += (w ? 0.003 : 0.0065) * G(a, y, 0.03, 0.036, 0.026, 0.009); d += 0.0065 * G(a, y, 0.05, -0.018, 0.02, 0.018);
    const ny = Math.max(0, Math.min(1, (0.026 - y) / 0.052)); const nose = y > -0.034 && y < 0.03 ? (0.004 + 0.0205 * ny ** 1.5 + r2 * 0.004) * Math.exp(-((a / (0.0085 + 0.0055 * ny)) ** 2)) * Math.min(1, (y + 0.034) / 0.007) : 0; d += nose; d += 0.0075 * G(a, y, 0.0125, -0.024, 0.0065, 0.0065);
    d += 0.0058 * G(a, y, 0, -0.053, 0.024, 0.013); d -= 0.0034 * G(a, y, 0, -0.072, 0.02, 0.006); d += 0.0085 * G(a, y, 0, -0.092, 0.02, 0.016); d -= 0.004 * o.age * G(a, y, 0.045, -0.045, 0.008, 0.02); d -= 0.0035 * G(a, y, 0.052, -0.06, 0.016, 0.02);
    z += d * k;
  }
  return new THREE.Vector3(x, y, z);
};
const sculpt = (fn: (u: THREE.Vector3) => THREE.Vector3, a = 96, b = 72) => {
  const g = new THREE.SphereGeometry(1, a, b), p = g.attributes.position as THREE.BufferAttribute, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); const q = fn(v); p.setXYZ(i, q.x, q.y, q.z); } g.computeVertexNormals();
  const n = g.attributes.normal as THREE.BufferAttribute; for (let r = 0; r <= b; r++) { const i = r * (a + 1), j = i + a, m = new THREE.Vector3(n.getX(i) + n.getX(j), n.getY(i) + n.getY(j), n.getZ(i) + n.getZ(j)).normalize(); n.setXYZ(i, m.x, m.y, m.z); n.setXYZ(j, m.x, m.y, m.z); } return g;
};
let weave: THREE.Texture | null = null;
const cloth = (c: string, o: Partial<THREE.MeshPhysicalMaterialParameters> = {}) => { weave ??= (() => { const t = canvasTex(128, 128, (x) => { x.fillStyle = "#808080"; x.fillRect(0, 0, 128, 128); for (let i = 0; i < 128; i += 2) for (let j = 0; j < 128; j += 2) { const v = 105 + 60 * (((i + j) / 2) % 2) + 24 * rnd(i * 13 + j); x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(i, j, 2, 2); } }, false); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(7, 7); return t; })(); return new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.82, sheen: 0.55, sheenRoughness: 0.5, sheenColor: mixc(c, "#ffffff", 0.35), bumpMap: weave, bumpScale: 0.35, envMapIntensity: 0.5, side: THREE.DoubleSide, ...o }); };
/** skin with a warm glow at grazing angles, so it never looks like plastic */
const flesh = (c: string) => { const m = new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.52, sheen: 0.5, sheenRoughness: 0.45, sheenColor: mixc(c, "#FF5A7A", 0.55), envMapIntensity: 0.42, clearcoat: 0.12, clearcoatRoughness: 0.5 }); m.emissive = mixc(c, "#FF2050", 0.5).multiplyScalar(0.045); return m; };
/** cloth folds: a body pushed in and out by a few soft waves */
const folds = (b: Body, k: number, s: number): Body => (v, a, off = 0) => b(v, a, off + k * (Math.sin(v * 17 + a * 2 + s) * 0.5 + Math.sin(v * 31 - a * 3 + s * 2.3) * 0.3 + Math.sin(a * 7 + v * 6 + s) * 0.35));

export class Person {
  root = new THREE.Group(); head = new THREE.Group(); handL = new THREE.Object3D(); handR = new THREE.Object3D(); eyeAt = new THREE.Object3D();
  private hips = new THREE.Group(); private spine = new THREE.Group(); private neck = new THREE.Group(); private a: Record<string, THREE.Group> = {}; private lids: THREE.Mesh[] = []; private low: THREE.Mesh[] = []; private balls: THREE.Group[] = []; private brows: THREE.Mesh[] = []; private lipU!: THREE.Mesh; private lipD!: THREE.Mesh; private mouth!: THREE.Mesh; private teeth!: THREE.Mesh; private fingers: Record<string, THREE.Group[][]> = { L: [], R: [] }; private mz = 0;
  constructor(readonly look: Look) {
    const l = look, B = (l.build ?? 1) * (l.woman ? 0.9 : 1), sd = l.seed ?? 1; const { root, hips, spine, neck, head } = this;
    const sk = flesh(l.skin), main = cloth(l.main), second = cloth(l.second ?? "#F0ECFF", { roughness: 0.7 }), pants = cloth(l.pants ?? l.main), acc = cloth(l.accent ?? "#FF42A6", { roughness: 0.45, sheen: 0.8 }), dark = matte("#12062E", { roughness: 0.42 }), ex = { w: !!l.woman, age: l.age ?? 0.3, seed: sd };
    root.add(hips); hips.position.y = 0.94; spine.position.y = 0.07; hips.add(spine); neck.position.y = 0.475; spine.add(neck); head.position.set(0, 0.168, 0.02); head.scale.setScalar(1.2); neck.add(head);
    const hw = l.woman ? 1.12 : 1; hips.add(mesh(skin(folds(body([{ y: -0.13, w: 0.2 * B * hw, d: 0.17 }, { y: -0.04, w: 0.335 * B * hw, d: 0.225, n: 2.3 }, { y: 0.07, w: 0.27 * B, d: 0.185, n: 2.3 }, { y: 0.12, w: 0.24 * B, d: 0.17 }]), 0.003, sd), 36, 16), pants));
    // torso
    const sh = l.woman ? 0.375 : 0.445, tor = body([{ y: -0.13, w: (l.outfit === "hoodie" || l.outfit === "shirt" ? 0.375 : 0.34) * B * hw, d: l.outfit === "hoodie" || l.outfit === "shirt" ? 0.262 : 0.235, n: 2.4 }, { y: 0, w: (l.outfit === "hoodie" || l.outfit === "shirt" ? 0.325 : 0.3) * B, d: l.outfit === "hoodie" || l.outfit === "shirt" ? 0.236 : 0.215, n: 2.4 }, { y: 0.12, w: 0.315 * B, d: 0.225, f: l.woman ? 0.235 : 0.23, n: 2.4 }, { y: 0.27, w: sh * 0.94 * B, d: 0.235, f: l.woman ? 0.285 : 0.255, n: 2.5 }, { y: 0.37, w: sh * 0.95 * B, d: 0.21, f: 0.215, n: 2.35 }, { y: 0.432, w: sh * 0.66 * B, d: 0.17, n: 2.2 }, { y: 0.49, w: 0.16, d: 0.14, n: 2 }, { y: 0.51, w: 0.115, d: 0.118, n: 2 }]), T = folds(tor, 0.0032, sd);
    const open = l.outfit === "suit" || l.outfit === "coat" || l.outfit === "blazer" || l.outfit === "vest";
    spine.add(mesh(skin(open ? tor : T, 60, 40), open ? second : main));
    if (open) {
      const low = l.outfit === "coat" ? body([{ y: -0.62, w: 0.46 * B, d: 0.36, n: 2.3 }, { y: -0.35, w: 0.4 * B, d: 0.3, n: 2.3 }, { y: -0.12, w: 0.35 * B * hw, d: 0.25, n: 2.4 }, { y: 0, w: 0.31 * B, d: 0.225, n: 2.4 }]) : null; if (low) spine.add(mesh(plateOn(folds(low, 0.007, sd), { v: [0.01, 0.99], l: 0.16, r: 6.12, t: 0.012, nu: 70, nv: 30, edge: 0.02 }), main));
      const vL = (t: number) => 0.05 + 0.95 * Math.max(0, t - 0.34) ** 1.25; for (const s of [-1, 1]) { spine.add(mesh(plateOn(T, { v: [0.0, 0.93], l: s > 0 ? vL : -3.15, r: s > 0 ? 3.15 : (t) => -vL(t), t: 0.014, nu: 46, nv: 44, edge: 0.02 }), main)); if (l.outfit !== "vest") spine.add(mesh(plateOn(tor, { v: [0.36, 0.93], l: s > 0 ? (t) => vL(0.36 + 0.6 * t) : (t) => -vL(0.36 + 0.6 * t) - 0.28 * Math.sin(Math.min(1, t * 1.15) * 2.6) - 0.05, r: s > 0 ? (t) => vL(0.36 + 0.6 * t) + 0.28 * Math.sin(Math.min(1, t * 1.15) * 2.6) + 0.05 : (t) => -vL(0.36 + 0.6 * t), t: 0.0235, nu: 18, nv: 26, edge: 0.05 }), cloth(l.main, { roughness: 0.55 }))); }
      if (l.outfit !== "coat" && !l.woman && l.accent) { spine.add(mesh(plateOn(tor, { v: [0.22, 0.865], l: (t) => -0.12 - 0.11 * (1 - t) - (t > 0.93 ? 0.05 : 0), r: (t) => 0.12 + 0.11 * (1 - t) + (t > 0.93 ? 0.05 : 0), t: 0.011, nu: 14, nv: 26 }), acc)); }
      for (const v of [0.18, 0.3]) { const p = T(v, 0.2, 0.018); spine.add(mesh(new THREE.CylinderGeometry(0.0085, 0.0085, 0.005, 16), dark, [p.x, p.y, p.z], [Math.PI / 2, 0, 0])); }
    }
    const col0 = body([{ y: 0.455, w: 0.19, d: 0.17 }, { y: 0.5, w: 0.142, d: 0.142 }, { y: 0.532, w: 0.146, d: 0.15 }]); if (l.outfit === "hoodie") { spine.add(mesh(new THREE.TorusGeometry(0.1, 0.03, 14, 40), main, [0, 0.452, -0.012], [Math.PI / 2 + 0.22, 0, 0], [1.1, 1.05, 1.1]), mesh(skin(body([{ y: 0.2, w: 0.1, d: 0.03, z: -0.13 }, { y: 0.32, w: 0.23, d: 0.09, z: -0.135 }, { y: 0.45, w: 0.24, d: 0.12, z: -0.11 }, { y: 0.52, w: 0.16, d: 0.06, z: -0.09 }]), 30, 20), main)); for (const s of [-1, 1]) spine.add(mesh(new THREE.CapsuleGeometry(0.0045, 0.12, 4, 8), second, [s * 0.035, 0.35, 0.128], [0.12, 0, s * 0.05])); }
    else for (const s of [-1, 1]) spine.add(mesh(plateOn(col0, { v: [0.05, 0.95], l: s > 0 ? 0.12 : -3.1, r: s > 0 ? 3.1 : -0.12, lo: (u) => -0.12 * (1 - Math.abs(u)), t: 0.009, nu: 26, nv: 12 }), open ? second : main));
    spine.add(mesh(skin(body([{ y: 0.43, w: 0.13, d: 0.12 }, { y: 0.52, w: 0.1, d: 0.105, z: 0.0 }, { y: 0.62, w: 0.1, d: 0.108, z: 0.008 }]), 28, 12), sk));
    // head
    const S = (u: THREE.Vector3) => skull(u, ex); head.add(mesh(sculpt(S, 120, 90), sk));
    for (const s of [-1, 1]) {
      const ear = new THREE.Group(); ear.position.set(s * 0.081, -0.004, -0.008); ear.rotation.set(0.1, s * 0.35, s * -0.08); ear.add(mesh(new THREE.SphereGeometry(0.03, 20, 16), sk, [0, 0, 0], [0, 0, 0], [0.32, 1.05, 0.68]), mesh(new THREE.TorusGeometry(0.0205, 0.0052, 10, 26, 4.6), sk, [s * 0.005, 0.003, 0], [0, Math.PI / 2, 0.6 * s], [0.78, 1.16, 1])); head.add(ear);
      const eg = new THREE.Group(), ep = S(new THREE.Vector3(s * 0.36, 0.1, 0.93).normalize()); eg.position.set(s * 0.034, 0.0125, ep.z - 0.0125); eg.scale.setScalar(1.3); head.add(eg);
      const ball = new THREE.Group(); eg.add(ball); this.balls.push(ball); ball.add(mesh(new THREE.SphereGeometry(0.0158, 26, 20), new THREE.MeshPhysicalMaterial({ color: "#EDE8FA", roughness: 0.14, clearcoat: 1, envMapIntensity: 0.45 })), mesh(new THREE.SphereGeometry(0.01592, 24, 12, 0, 6.3, 0, 0.5), new THREE.MeshPhysicalMaterial({ color: l.iris ?? "#2A6BD8", roughness: 0.18, clearcoat: 1, emissive: mixc(l.iris ?? "#2A6BD8", "#ffffff", 0.1).multiplyScalar(0.12), envMapIntensity: 0.6 }), [0, 0, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.SphereGeometry(0.01604, 20, 8, 0, 6.3, 0, 0.235), matte("#05010C", { roughness: 0.1, envMapIntensity: 1 }), [0, 0, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.SphereGeometry(0.0021, 8, 6), new THREE.MeshBasicMaterial({ color: "#ffffff" }), [0.0045, 0.0055, 0.0146]));
      const lid = mesh(new THREE.SphereGeometry(0.0176, 26, 14, 0, 6.3, 0, 1.36), sk), lo = mesh(new THREE.SphereGeometry(0.0171, 26, 12, 0, 6.3, 0, 1.2), sk); eg.add(lid, lo); this.lids.push(lid); this.low.push(lo); lid.add(mesh(new THREE.TorusGeometry(0.01735, l.woman ? 0.0013 : 0.0008, 8, 30, Math.PI), matte("#160722"), [0, 0.0037, 0], [Math.PI / 2, 0, 0]));
      const br = (() => { const pts = [0.13, 0.3, 0.47, 0.62].map((q, i) => { const p = S(new THREE.Vector3(s * q, [0.325, 0.355, 0.365, 0.33][i], 0.9).normalize()); return p.setZ(p.z + 0.002); }); return new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, l.woman ? 0.0026 : 0.0042, 8), matte(l.hair === "bald" && !l.beard ? "#3A2030" : l.hairC, { roughness: 0.8 })); })(); br.scale.z = 1; head.add(br); this.brows.push(br);
      if (l.glasses) { const gm = matte(l.glasses, { roughness: 0.25, metalness: 0.4 }); head.add(mesh(new THREE.TorusGeometry(0.0255, 0.0026, 8, 36), gm, [s * 0.0355, 0.011, ep.z + 0.0165], [0, s * 0.12, 0], [1.22, 1.06, 1]), mesh(new THREE.BoxGeometry(0.003, 0.004, 0.1), gm, [s * 0.071, 0.014, ep.z - 0.038], [0, s * -0.16, 0])); if (s > 0) head.add(mesh(new THREE.BoxGeometry(0.014, 0.0035, 0.003), gm, [0, 0.013, ep.z + 0.0195])); }
    }
    // mouth
    this.mz = S(new THREE.Vector3(0, -0.45, 0.9).normalize()).z; const lipC = flesh(l.skin); lipC.color.copy(mixc(l.skin, l.woman ? "#D0204A" : "#B03048", l.woman ? 0.62 : 0.34)); const lip = (up: boolean) => { const pts = [-1, -0.55, -0.2, 0, 0.2, 0.55, 1].map((q) => new THREE.Vector3(q * 0.0225, (up ? 0.0028 * (1 - q * q) - (q === 0 ? 0.0012 : 0) : -0.0036 * (1 - q * q)), -0.0085 * q * q)); const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 28, up ? 0.0033 : 0.0041, 10), p = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) { const k = Math.min(1, (1 - Math.min(1, Math.abs(p.getX(i)) / 0.0235)) * 2.4); p.setZ(i, p.getZ(i) * (0.4 + 0.6 * k)); } g.computeVertexNormals(); return new THREE.Mesh(g, lipC); };
    this.lipU = lip(true); this.lipD = lip(false); this.mouth = mesh(new THREE.SphereGeometry(0.0195, 24, 14), new THREE.MeshBasicMaterial({ color: "#24040F" }), [0, -0.053, this.mz - 0.001], [0, 0, 0], [1, 0.01, 0.12]); this.teeth = mesh(new THREE.BoxGeometry(0.022, 0.0055, 0.004), matte("#F6F2FF", { roughness: 0.3 }), [0, -0.05, this.mz]); head.add(this.lipU, this.lipD, this.mouth, this.teeth);
    this.hairdo(S, l, sd); this.eyeAt.position.set(0, 0.0125, 0.12); head.add(this.eyeAt);
    if (l.headset) { const hm = matte(l.headset, { roughness: 0.3, metalness: 0.3 }); head.add(mesh(new THREE.TorusGeometry(0.104, 0.0085, 10, 50, Math.PI), hm, [0, 0.018, -0.012], [0.05, 0, 0], [0.94, 1.12, 1])); for (const s of [-1, 1]) head.add(mesh(new THREE.CylinderGeometry(0.037, 0.04, 0.03, 28), hm, [s * 0.098, 0.004, -0.008], [0, 0, Math.PI / 2]), mesh(new THREE.TorusGeometry(0.034, 0.012, 10, 28), dark, [s * 0.088, 0.004, -0.008], [0, Math.PI / 2, 0])); }
    // arms
    for (const Q of ["L", "R"] as const) {
      const s = Q === "L" ? 1 : -1, g = (n: string, p: THREE.Object3D, y: V3) => { const o = new THREE.Group(); o.position.set(...y); p.add(o); this.a[n + Q] = o; return o; }, SX = sh * 0.425 * B;
      const sleeve = l.outfit === "vest" ? second : main, limb = (len: number, r: number[], k = 0.0032) => skin(folds(body(r.map((w, i) => ({ y: -len + (len * i) / (r.length - 1), w: w * B, d: w * 1.06 * B, n: 2.1 }))), k, sd + s * 3), 26, 22);
      const S1 = g("sh", spine, [s * SX, 0.362, 0]); S1.add(mesh(new THREE.SphereGeometry(0.0615 * B, 24, 18), sleeve, [0, -0.004, 0], [0, 0, 0], [1, 1, 1.06]), mesh(limb(0.285, [0.09, 0.096, 0.104, 0.112, 0.114]), sleeve));
      const E = g("el", S1, [0, -0.28, 0]); E.add(mesh(new THREE.SphereGeometry(0.0475 * B, 20, 14), sleeve), mesh(limb(0.235, [0.074, 0.078, 0.086, 0.094, 0.093]), sleeve)); if (open) E.add(mesh(new THREE.CylinderGeometry(0.0345 * B, 0.0335 * B, 0.03, 26), second, [0, -0.243, 0])); E.add(mesh(new THREE.CapsuleGeometry(0.0255, 0.05, 6, 16), sk, [0, -0.25, 0], [0, 0, 0], [0.85, 1, 1.05]));
      const W = g("wr", E, [0, -0.268, 0]); W.add(mesh(skin(body([{ y: -0.092, w: 0.027, d: 0.078, n: 2.7 }, { y: -0.055, w: 0.033, d: 0.083, n: 2.6 }, { y: -0.02, w: 0.034, d: 0.062, n: 2.3 }, { y: 0.012, w: 0.034, d: 0.046, n: 2.1 }]), 24, 14), sk));
      const fs: THREE.Group[][] = []; for (let i = 0; i < 5; i++) { const th = i === 4, r = th ? 0.0098 : 0.0088 - (i === 3 ? 0.001 : 0), l1 = th ? 0.032 : 0.036 - Math.abs(i - 1.4) * 0.0025, l2 = th ? 0.026 : 0.037 - Math.abs(i - 1.4) * 0.003, A = new THREE.Group(), C = new THREE.Group(); A.position.set(th ? -s * 0.006 : 0, th ? -0.032 : -0.09, th ? 0.035 : 0.029 - i * 0.0193); if (th) A.rotation.set(-0.72, 0, -s * 0.3); C.position.y = -l1; A.add(mesh(new THREE.CapsuleGeometry(r, l1, 6, 12), sk, [0, -l1 / 2, 0]), C); C.add(mesh(new THREE.CapsuleGeometry(r * 0.92, l2 * 0.85, 6, 12), sk, [0, -l2 / 2, 0])); W.add(A); fs.push([A, C]); } this.fingers[Q] = fs; const hh = Q === "L" ? this.handL : this.handR; hh.position.set(-s * 0.035, -0.09, 0); W.add(hh);
      // legs
      const Lg = g("leg", hips, [s * 0.088 * B, -0.03, 0]), lg = (len: number, r: number[]) => skin(folds(body(r.map((w, i) => ({ y: -len + (len * i) / (r.length - 1), w: w * B, d: w * 1.08 * B, n: 2.15 }))), 0.0042, sd + s), 28, 24); Lg.add(mesh(lg(0.43, [0.122, 0.132, 0.15, 0.165, 0.168]), pants)); const Kn = g("kn", Lg, [0, -0.425, 0]); Kn.add(mesh(new THREE.SphereGeometry(0.0605 * B, 20, 14), pants), mesh(lg(0.42, [0.104, 0.108, 0.118, 0.126, 0.12]), pants));
      const shoe = body([{ y: -0.485, w: 0.092, d: 0.12, f: 0.33, n: 2.5 }, { y: -0.46, w: 0.094, d: 0.125, f: 0.33, n: 2.5 }, { y: -0.425, w: 0.082, d: 0.115, f: 0.24, n: 2.3 }, { y: -0.39, w: 0.078, d: 0.1, f: 0.12, n: 2.2 }]); Kn.add(mesh(skin(shoe, 34, 16), matte(l.outfit === "hoodie" ? "#EDE8FF" : "#160A34", { roughness: 0.3, envMapIntensity: 0.8 })));
    }
    root.scale.setScalar((l.tall ?? 1) * (l.woman ? 0.955 : 1)); shadows(root, true, true); this.pose({}); this.face({});
  }
  private hairdo(S: (u: THREE.Vector3) => THREE.Vector3, l: Look, sd: number) {
    const hm = new THREE.MeshPhysicalMaterial({ color: l.hairC, roughness: 0.42, sheen: 0.7, sheenRoughness: 0.35, sheenColor: mixc(l.hairC, "#ffffff", 0.35), envMapIntensity: 0.65 }), { head } = this, H = l.hair;
    const strand = (u: THREE.Vector3, n: number) => { const a = Math.atan2(u.x, H === "slick" ? u.z + 0.6 : u.z); return Math.sin(a * n + 5 * u.y + sd) * 0.5 + Math.sin(a * n * 2.3 - u.y * 9 + sd * 2) * 0.32; };
    if (H !== "bald") head.add(mesh(sculpt((u) => {
      const p = S(u), side = Math.abs(u.x), fr = u.z; let line = H === "long" || H === "bob" ? -0.25 : -0.12; const front = 0.6 + 0.12 * side + (H === "slick" ? 0.05 : 0); const need = fr > 0 ? THREE.MathUtils.lerp(line, front, Math.min(1, Math.max(0, (fr - 0.12) / 0.38))) : line - 0.28 * Math.min(1, -fr * 1.6); const m = THREE.MathUtils.smoothstep(u.y, need - 0.03, need + 0.09);
      let t = 0.011 + 0.012 * Math.max(0, u.y); if (H === "side") t += 0.019 * Math.max(0, u.y) * (0.6 + 0.6 * THREE.MathUtils.smoothstep(u.x * (sd % 2 ? 1 : -1), -0.5, 0.6)) + 0.012 * Math.max(0, fr) * u.y; if (H === "crop") t = 0.0065 + 0.006 * Math.max(0, u.y); if (H === "curls") t += 0.02 + 0.009 * Math.sin(u.x * 26 + sd) * Math.sin(u.y * 24) * Math.sin(u.z * 25 + 1); if (H === "slick") t = 0.012 + 0.008 * Math.max(0, u.y); if (H === "bob") t += 0.016 * (1 - Math.max(0, u.y) * 0.4); if (H === "long") t += 0.01;
      t += H === "curls" ? 0 : 0.0022 * strand(u, H === "crop" ? 34 : 17); return p.addScaledVector(u, -0.006 + (t + 0.006) * m);
    }, 128, 84), hm));
    if (H === "bun") head.add(mesh(sculpt((u) => u.clone().multiply(new THREE.Vector3(0.042, 0.04, 0.036)).multiplyScalar(1 + 0.05 * Math.sin(Math.atan2(u.y, u.x) * 9 + u.z * 6)), 48, 32), hm, [0, 0.075, -0.118]));
    if (H === "bob" || H === "long") { const L = H === "long"; const b = body([{ y: L ? -0.33 : -0.135, w: L ? 0.17 : 0.2, d: L ? 0.05 : 0.15, z: L ? -0.09 : -0.045, n: 2.2 }, { y: L ? -0.18 : -0.09, w: L ? 0.215 : 0.212, d: L ? 0.09 : 0.17, z: L ? -0.085 : -0.04, n: 2.3 }, { y: -0.03, w: 0.2, d: 0.18, z: -0.035, n: 2.3 }, { y: 0.05, w: 0.178, d: 0.18, z: -0.028, n: 2.2 }]); head.add(mesh(plateOn((v, a, off = 0) => b(v, a, off + 0.003 * Math.sin(a * 21 + sd) + 0.002 * Math.sin(a * 47)), { v: [0, 0.99], l: 0.98, r: 5.3, t: 0.012, nu: 90, nv: 24, edge: 0.05 }), hm)); }
    if (l.beard) { const k = l.beard; head.add(mesh(sculpt((u) => { const p = S(u), a = Math.abs(u.x); const jaw = THREE.MathUtils.smoothstep(-u.y, 0.2 + 0.35 * (1 - a) * (1 - THREE.MathUtils.smoothstep(a, 0.1, 0.4)) * 0, 0.42) * THREE.MathUtils.smoothstep(u.z, -0.25, 0.05); const lip = 1 - Math.exp(-(((p.x) / 0.026) ** 2) - ((p.y + 0.053) / 0.011) ** 2); const chinLine = u.y < -0.9 ? 0.6 : 1; return p.addScaledVector(u, -0.005 + (0.005 + 0.013 * k + 0.0015 * Math.sin(u.x * 60 + u.y * 45)) * jaw * lip * chinLine); }, 110, 76), hm)); }
  }
  pose(p: PPose) {
    const q = { ...REST, ...p }, { a } = this, k = q.sit; this.hips.position.set(q.lean[0], 0.94 - 0.44 * k + q.y, q.lean[2]); this.hips.rotation.set(0, q.turn, 0); this.spine.rotation.set(...q.spine); this.neck.rotation.set(...q.neck); this.head.rotation.set(...q.head);
    for (const S of ["L", "R"] as const) { const L = S === "L", sh = L ? q.shL : q.shR, s = L ? 1 : -1, c = L ? q.curlL : q.curlR; a[`sh${S}`].rotation.order = "ZXY"; a[`sh${S}`].rotation.set(-sh[0], sh[1], sh[2]); a[`el${S}`].rotation.x = -(L ? q.elL : q.elR); a[`wr${S}`].rotation.set(...(L ? q.wrL : q.wrR)); a[`leg${S}`].rotation.x = -((L ? q.legL : q.legR) + k * 1.5); a[`kn${S}`].rotation.x = (L ? q.knL : q.knR) + k * 1.5; this.fingers[S].forEach(([A, C], i) => { if (i === 4) { C.rotation.z = -s * c * 0.6; return; } const z = !L && i === 0 && q.pointR ? 0.05 : c * (1 + i * 0.05); A.rotation.z = -s * z * 1.3; C.rotation.z = -s * z * 1.45; }); }
  }
  /** open 0..1 mouth · wide −1..1 (smile +) · lids 0 shut 1 normal 1.3 wide · brow −1 (angry) .. 1 (raised) · look [x, y] */
  face(o: { open?: number; wide?: number; lid?: number; brow?: number; look?: [number, number] }) {
    const op = o.open ?? 0, w = o.wide ?? 0, L = Math.max(0, o.lid ?? 1), b = o.brow ?? 0, y = -0.053, W = 1 + 0.22 * w - 0.12 * op; this.lipU.position.set(0, y + 0.003 + op * 0.004, this.mz + 0.0032); this.lipD.position.set(0, y - 0.002 - op * 0.015, this.mz + 0.0025 - op * 0.002); this.lipU.scale.set(W, 1 - 1.9 * w, 1); this.lipD.scale.set(W * (1 - 0.1 * op), 1 + 0.9 * w + op * 0.6, 1); this.mouth.position.set(0, y - op * 0.0055 + 0.0005, this.mz - 0.0005); this.mouth.scale.set(W * 0.98, 0.02 + op * 0.62, 0.12); this.mouth.visible = op > 0.03; this.teeth.visible = op > 0.16; this.teeth.position.set(0, y + 0.0005 + op * 0.0035, this.mz + 0.0008); this.teeth.scale.x = W;
    for (const m of this.lids) m.rotation.x = 0.44 - 0.6 * Math.min(1.4, L); for (const m of this.low) m.rotation.x = Math.PI + 0.1 - 0.12 * w; this.brows.forEach((m, i) => { const s = i ? 1 : -1; m.position.y = 0.006 * b; m.rotation.z = s * 0.09 * Math.min(0, b) * -1 * -1; }); const k = o.look ?? [0, 0]; for (const e of this.balls) e.rotation.set(-k[1] * 0.35, k[0] * 0.45, 0);
  }
  /** blink on its own clock + talking mouth. talk 0..1 */
  live(f: number, o: { talk?: number; wide?: number; lid?: number; brow?: number; look?: [number, number] } = {}) { const sd = this.look.seed ?? 1, per = 190 + (sd % 5) * 27, t = (f + sd * 61) % per, bl = t < 9 ? Math.abs(t - 4.5) / 4.5 : 1, k = o.talk ?? 0, op = k * Math.max(0, 0.42 + 0.42 * Math.sin(f * 0.61 + sd) * Math.sin(f * 0.23 + 1) + 0.3 * Math.sin(f * 0.37 + sd * 2)); this.face({ open: op, wide: (o.wide ?? 0.22) + k * 0.25 * Math.sin(f * 0.19), lid: (o.lid ?? 1) * bl, brow: (o.brow ?? 0) + k * 0.3 * Math.sin(f * 0.08), look: o.look }); }
  joint(n: string) { return this.a[n]; }
}

/** the cast */
export const CAST = {
  /** the actor who becomes Quietwater's CEO */
  actor: { skin: "#E0A070", hair: "side", hairC: "#4A1E14", outfit: "suit", main: "#0B3BD0", second: "#F2EEFF", accent: "#FF42A6", beard: 0.35, iris: "#2E86E8", seed: 3, age: 0.4, tall: 1.02 } as Look,
  host: { skin: "#7A4426", hair: "curls", hairC: "#1C0A2C", outfit: "hoodie", main: "#FFAA00", second: "#F2EEFF", pants: "#1B1470", woman: true, iris: "#3A1C10", seed: 8, headset: "#6600D5" } as Look,
  freelancer: { skin: "#C98655", hair: "crop", hairC: "#20102E", outfit: "hoodie", main: "#00A8C8", second: "#FDD43B", pants: "#141060", iris: "#4A2A14", seed: 11, glasses: "#FDD43B", headset: "#FF42A6" } as Look,
  worker: { skin: "#F0BE98", hair: "bun", hairC: "#7A2A10", outfit: "shirt", main: "#FDD43B", second: "#FFFFFF", pants: "#1B1470", woman: true, iris: "#2E8A5A", seed: 14 } as Look,
  /** the Night Desk, always in this order */
  desk: [
    { skin: "#8A4B2A", hair: "bun", hairC: "#1C0A2C", outfit: "coat", main: "#0A1E9A", second: "#FDD43B", pants: "#0C0840", woman: true, iris: "#3A1C10", seed: 21, age: 0.7 },
    { skin: "#F2C6A0", hair: "slick", hairC: "#C8C0E8", outfit: "vest", main: "#4A0CB0", second: "#EDE8FF", accent: "#FFAA00", pants: "#0C0840", iris: "#4AA0D8", seed: 24, age: 1, beard: 0.8, glasses: "#FFAA00" },
    { skin: "#D99A6C", hair: "bob", hairC: "#FF42A6", outfit: "hoodie", main: "#00A0D8", second: "#CCFF00", pants: "#141060", woman: true, iris: "#2E8A5A", seed: 27 },
    { skin: "#5B2E1E", hair: "crop", hairC: "#120620", outfit: "blazer", main: "#FF8A00", second: "#1B1470", pants: "#0C0840", iris: "#2A1408", seed: 30, beard: 0.5, build: 1.1, tall: 1.05 },
  ] as Look[],
};
