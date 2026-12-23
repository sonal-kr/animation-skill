/** The people of Parts 3 to 5: those who lie in Bed Nine, those who stand, those in coats. Faces come from cast.ts, bodies from scripts/mercy/sculpt/run2.ts. */
import * as THREE from "three";
import { CAST as FIRST } from "./cast";
import { CAST3 } from "./cast3";
import { brass, clamp01, curve, lathe, mergeRaw, mesh, paint, pbr, rnd, surf, taper, type V3 } from "./kit";
import { clothMat, Face, noFace, sculpt, skinMat, Ida } from "./people";

const CAST = { ...FIRST, ...CAST3 };
export const SIZE: Record<string, number> = { jonah: 0.112, wife: 0.112, gramps: 0.112, daughter: 0.112, father: 0.112, oldfather: 0.112, nell: 0.112, oldida: 0.112, theo: 0.108, mara: 0.108, nurse: 0.112, docd: 0.112, mother: 0.112 };
export const faceOf = (k: string) => { const c = CAST[k], F = c.face; return new Face({ head: `${k in CAST3 ? "w" : "q"}-${k}-head`, hair: `${k in CAST3 ? "w" : "q"}-${k}-hair`, scale: SIZE[k], eye: F.eye, er: F.er, open: F.open, tilt: F.tilt, iris: c.iris, brow: c.brow, lash: c.lash, hairRough: c.hairRough }); };
const bare = (g: THREE.BufferGeometry) => { g.deleteAttribute("axis"); g.deleteAttribute("birth"); return g; };
/** neck pivot with the face hung on it */
const headOn = (face: Face, S: number, y = -1.2) => { const n = new THREE.Group(), p = new THREE.Vector3(0, y * S, -0.22 * S); n.position.copy(p); face.root.position.copy(p).negate(); n.add(face.root); return n; };
/** a clay hand in the owner's skin colour; wrist at the origin, fingers +y, palm +z */
export async function clayHand(name: string, who: string, left = false, k = 1) { const m = mesh(await sculpt(name), skinMat(noFace(), 0.185, { tint: CAST[who]?.hand ?? who })); m.scale.set(left ? -k : k, k, k); const g = new THREE.Group(); g.add(m); return g; }

export interface HandSpec { mesh: string; p: V3; r: V3; left?: boolean }
/** someone lying against the pillows of Bed Nine; body units are half heads, waist at −4.2 */
export class Patient {
  root = new THREE.Group(); torso = new THREE.Group(); body = new THREE.Group(); neck!: THREE.Group; face: Face; hands: THREE.Group[] = []; readonly S: number;
  constructor(readonly who: string, private gown: string, private list: HandSpec[]) { this.S = SIZE[who]; this.face = faceOf(who); this.root.position.set(0, 0.80, -15.72); }
  async load() { const S = this.S, [g] = await Promise.all([sculpt(this.gown), this.face.load()]); this.body.add(mesh(g, clothMat("rough_linen", 0.09, { normal: 0.7 }))); for (const h of this.list) { const q = await clayHand(h.mesh, this.who, h.left); q.position.set(h.p[0] * S, h.p[1] * S, h.p[2] * S); q.rotation.set(...h.r); this.hands.push(q); this.body.add(q); } this.neck = headOn(this.face, S); this.body.add(this.neck); this.body.position.set(0, 4.3 * S, 0.25 * S); this.torso.add(this.body); this.root.add(this.torso); return this; }
  pose(f: number, o: { yaw?: number; pitch?: number; roll?: number; breath?: number; deep?: number; sit?: number } = {}) { const b = Math.sin(f * 0.055 * (o.breath ?? 1)) * (o.deep ?? 1); this.torso.rotation.set(-0.36 + 0.30 * (o.sit ?? 0) + b * 0.006, 0, 0); this.torso.scale.set(1, 1, 1 + 0.012 * b); this.torso.position.y = b * 0.0016; this.neck.rotation.set((o.pitch ?? 0) + 0.22 + b * 0.006, o.yaw ?? 0, o.roll ?? 0); }
  /** a point of the body in the world */
  at(p: V3) { this.root.updateWorldMatrix(true, true); return this.body.localToWorld(new THREE.Vector3(...p).multiplyScalar(this.S)); }
}
/** the last Ida out of bed: the very same head, ribbon and nightdress on standing bodies, one sculpture for each gesture */
export class IdaUp {
  root = new THREE.Group(); private src = new Ida(); private pv = new THREE.Group(); private bodies = new Map<string, THREE.Mesh>(); readonly S = 0.108; get face() { return this.src.face; } get neck() { return this.src.neck; }
  async load() { const N = ["stand", "touch", "rope0", "rope1", "rope2", "rope3"], [bs] = await Promise.all([Promise.all(N.map((n) => sculpt(`w-ida9-${n}`))), this.src.load()]), m = clothMat("rough_linen", 0.09, { normal: 0.7 }), up = new THREE.Group(); N.forEach((n, i) => { const o = mesh(bs[i], m); this.bodies.set(n, o); up.add(o); }); up.add(this.src.neck); up.position.y = 10.75 * this.S; this.pv.add(up); this.root.add(this.pv); return this; }
  /** feet at (x, y, z); body = which gesture; sway leans about the feet */
  pose(o: { body: string; x: number; z: number; y?: number; yaw: number; head?: V3; sway?: V3 }) { this.root.visible = true; this.root.position.set(o.x, o.y ?? 0, o.z); this.root.rotation.set(0, o.yaw, 0); this.pv.rotation.set(...(o.sway ?? [0, 0, 0])); this.neck.rotation.set(...(o.head ?? [0, 0, 0])); this.bodies.forEach((m, k) => { m.visible = k === o.body; }); }
  /** a point of the body (half heads) in the world */
  at(p: V3) { this.root.updateWorldMatrix(true, true); return this.pv.children[0].localToWorld(new THREE.Vector3(...p).multiplyScalar(this.S)); }
}
/** someone standing: a whole posed body with a living head. T = how much longer than a child below the shoulders */
export class Stander {
  root = new THREE.Group(); private pv = new THREE.Group(); private lean = new THREE.Group(); neck!: THREE.Group; face: Face; body!: THREE.Mesh; readonly S: number; readonly H: number;
  constructor(private mesh_: string, readonly who: string, T = 1, readonly k = 1) { this.S = SIZE[who]; this.H = 2 + 8.75 * T; this.face = faceOf(who); }
  async load() { const [b] = await Promise.all([sculpt(this.mesh_), this.face.load()]); this.body = mesh(b, clothMat("rough_linen", 0.12, { normal: 0.6, id2: "knitted_fleece" })); this.neck = headOn(this.face, this.S, -1.25); this.lean.add(this.body, this.neck); if (this.who === "jonah") await beard(this.face, "w-jonah-head", this.S, "#7A2C10"); this.lean.position.y = this.H * this.S; this.pv.add(this.lean); this.root.add(this.pv); this.root.scale.setScalar(this.k); return this; }
  /** feet at (x, y, z), or the head centre when `lie` is given: then rotation is free */
  pose(o: { x: number; z: number; y?: number; yaw: number; head?: V3; sway?: V3; stretch?: number }) { this.root.position.set(o.x, o.y ?? 0, o.z); this.root.rotation.set(0, o.yaw, 0); this.pv.rotation.set(...(o.sway ?? [0, 0, 0])); this.lean.position.set(0, this.H * this.S, 0); const s = o.stretch ?? 1; this.pv.scale.set(1 / Math.sqrt(s), s, 1 / Math.sqrt(s)); this.neck.rotation.set(...(o.head ?? [0, 0, 0])); }
  /** head centre at p, whole body turned by r: x lays it down, y then rolls it about its own length */
  lie(p: V3, r: V3, head: V3 = [0, 0, 0]) { this.root.position.set(...p); this.root.rotation.set(0, 0, 0); this.pv.scale.set(1, 1, 1); this.pv.rotation.set(...r); this.lean.position.set(0, 0, 0); this.neck.rotation.set(...head); }
  at(p: V3) { this.root.updateWorldMatrix(true, true); return this.body.localToWorld(new THREE.Vector3(...p).multiplyScalar(this.S)); }
}
/** someone in a long coat; origin = head centre */
export class Coated {
  root = new THREE.Group(); neck!: THREE.Group; face: Face; hands: THREE.Group[] = []; readonly S: number;
  constructor(readonly who: string, private coat: string, private list: HandSpec[]) { this.S = SIZE[who]; this.face = faceOf(who); }
  async load() { const S = this.S, [c] = await Promise.all([sculpt(this.coat), this.face.load()]); this.root.add(mesh(c, clothMat("poly_wool_herringbone", 0.16, { normal: 0.55, id2: "knitted_fleece" }))); for (const h of this.list) { const q = await clayHand(h.mesh, this.who, h.left); q.position.set(h.p[0] * S, h.p[1] * S, h.p[2] * S); q.rotation.set(...h.r); this.hands.push(q); this.root.add(q); } this.neck = headOn(this.face, S); this.root.add(this.neck); return this; }
  /** y = height of the head centre: 15.18 · S standing, about 1.2 sitting */
  place(x: number, z: number, yaw: number, y = 15.18 * this.S) { this.root.position.set(x, y, z); this.root.rotation.set(0, yaw, 0); }
  pose(f: number, o: { yaw?: number; pitch?: number; roll?: number; lean?: V3 } = {}) { const b = Math.sin(f * 0.045); this.root.children[0].scale.set(1, 1, 1 + b * 0.004); this.root.rotation.x = o.lean?.[0] ?? 0; this.root.rotation.z = o.lean?.[2] ?? 0; this.neck.rotation.set((o.pitch ?? 0) + b * 0.004, o.yaw ?? 0, o.roll ?? 0); }
}
/** a short beard: hundreds of small curls along the jaw and over the lip */
export async function beard(f: Face, head: string, S: number, c: string, n = 1000) { const hs: THREE.BufferGeometry[] = [], hd = await sculpt(head), P = hd.attributes.position, N = hd.attributes.normal; let made = 0; for (let i = 0; i < 30000 && made < n; i++) { const k = Math.floor(rnd(i, 1) * P.count), x = P.getX(k) / S, y = P.getY(k) / S, z = P.getZ(k) / S, ax = Math.abs(x); if (z < 0.02 || y < -1.14) continue; const edge = -0.56 - 0.08 * ax + (ax > 0.52 ? (ax - 0.52) * 3.2 : 0), mo = y > -0.605 && y < -0.475 && ax < 0.31 && z > 0.72; if (!(y < edge || mo)) continue; if (Math.abs(y + 0.665) < 0.070 && ax < 0.26) continue; if (N.getY(k) < -0.93) continue; made++; const v = new THREE.Vector3(N.getX(k), N.getY(k), N.getZ(k)), l = 0.050 + 0.050 * rnd(i, 2), q = new THREE.Vector3(x, y, z), d = (a: number, b: number, e: number) => new THREE.Vector3((rnd(i, a) - 0.5) * 0.08, (rnd(i, b) - 0.75) * 0.09, (rnd(i, e) - 0.5) * 0.08), a = q.clone().addScaledVector(v, l * 0.5).add(d(3, 4, 5)), e = q.clone().addScaledVector(v, l * 0.62).add(d(6, 7, 8)); hs.push(bare(taper(curve([q, a, e].map((w) => w.multiplyScalar(S).toArray() as V3)), (s) => 0.0140 * S * (1 - 0.7 * s), 3, 3))); } f.root.add(mesh(mergeRaw(hs), paint(c, { roughness: 0.75 }))); }
/** nurse's cap, doctor's spectacles, the mother's headwrap: they ride on the head */
export function headwear(f: Face, kind: "cap" | "glasses" | "wrap", S = 0.112) {
  const g = new THREE.Group(); if (kind === "cap") g.add(mesh(lathe([[0.60, 0], [0.66, 0.10], [0.62, 0.34], [0.50, 0.46], [0, 0.50]], 40), paint("#F4F7FC", { roughness: 0.8, sheen: 0.4 }), [0, 0.98 * S, -0.22 * S], [-0.28, 0, 0], S), mesh(new THREE.TorusGeometry(0.625, 0.035, 8, 48), paint("#0F7FD8", { roughness: 0.7 }), [0, 1.03 * S, -0.235 * S], [Math.PI / 2 - 0.28, 0, 0], S));
  else if (kind === "glasses") { const br = brass({ rough: 0.4, tint: "#B9C2D0" }), lens = new THREE.MeshPhysicalMaterial({ color: "#E8F6FF", roughness: 0.03, transparent: true, opacity: 0.10, clearcoat: 1, envMapIntensity: 1.6, depthWrite: false }); for (const k of [-1, 1]) { const c: V3 = [k * 0.335 * S, 0.02 * S, 1.005 * S]; g.add(mesh(new THREE.TorusGeometry(0.25 * S, 0.018 * S, 10, 48), br, c, [0, k * 0.16, 0], [1, 0.82, 1])); const l = mesh(new THREE.CircleGeometry(0.245 * S, 36), lens, c, [0, k * 0.16, 0], [1, 0.82, 1]); l.castShadow = false; l.renderOrder = 6; g.add(l, mesh(bare(taper(curve([[k * 0.58 * S, 0.05 * S, 0.955 * S], [k * 0.80 * S, 0.06 * S, 0.72 * S], [k * 0.93 * S, 0.04 * S, 0.10 * S], [k * 0.95 * S, -0.08 * S, -0.16 * S]]), () => 0.014 * S, 24, 6)), br)); } g.add(mesh(bare(taper(curve([[-0.085 * S, 0.05 * S, 1.03 * S], [0, 0.095 * S, 1.075 * S], [0.085 * S, 0.05 * S, 1.03 * S]]), () => 0.016 * S, 12, 6)), br)); }
  else { const m = pbr("fabric_pattern_07", { size: 0.12, tint: "#FFAA00", normal: 0.8, side: THREE.DoubleSide, lift: 4.0, gray: 0.5, snow: 0 }); g.add(mesh(new THREE.SphereGeometry(1, 40, 24, 0, Math.PI * 2, 0, 1.52), m, [0, 0.36 * S, -0.16 * S], [-0.34, 0, 0], [0.98 * S, 1.02 * S, 1.10 * S])); for (let i = 0; i < 5; i++) g.add(mesh(new THREE.TorusGeometry(0.92 + 0.02 * i, 0.07, 8, 48), m, [0, (0.42 + i * 0.09) * S, (-0.10 - i * 0.03) * S], [Math.PI / 2 - 0.34 + i * 0.03, 0.05 * (i % 2 ? 1 : -1), 0], [S, S * 1.08, S])); g.add(mesh(new THREE.SphereGeometry(0.30, 20, 14), m, [0.12 * S, 1.36 * S, 0.02 * S], [0.3, 0, 0.4], [S * 1.3, S * 0.8, S])); }
  f.root.add(g); return g;
}
/** a baby in a knitted blanket, seen close: cheek, hat, one arm that holds on */
export class Baby {
  root = new THREE.Group(); hand = new THREE.Group(); private body!: THREE.Mesh;
  async load() { const [h, hat] = await Promise.all([sculpt("ida-hold"), sculpt("q-hat")]), sk = skinMat(noFace(), 0.135, { tint: "#FFF2EC" }), kn = (c: string, z: number) => pbr("knitted_fleece", { size: z, tint: c, normal: 1.3, gray: 0.95, lift: 5.5, side: THREE.DoubleSide, snow: 0 }); this.body = mesh(surf(70, 50, (u, v) => { const a = u * 6.2832, t = v, e = Math.abs(2 * t - 1), r = Math.pow(Math.max(0, 1 - Math.pow(e, 3.4)), 0.5) * (1 - 0.30 * clamp01((t - 0.35) / 0.65)), w = (a / 6.2832 + t * 1.7) % 0.5, f = 1 + 0.075 * Math.exp(-w * 9) + 0.018 * Math.sin(a * 7 - t * 16); return [(t - 0.5) * 0.44, Math.sin(a) * 0.088 * r * f, Math.cos(a) * 0.098 * r * f]; }, (u, v) => [u * 0.6, v * 0.5]), kn("#F3E6CF", 0.10)); const u = noFace(), bs = 0.066; u.uS.value = bs / 0.1; u.uEye.value.set(0.345, -0.05, 0.60).multiplyScalar(0.1); u.uS.value = 0.1; u.uLid.value = 0.96; u.uSmile.value = 0.4; const head = new THREE.Group(); head.add(mesh(await sculpt("ida-head"), skinMat(u, 0.1, { tint: "#FFF6F2" }))); for (const k of [-1, 1]) head.add(mesh(new THREE.SphereGeometry(0.0262, 20, 16), skinMat(noFace(), 0.1, { tint: "#E9B391" }), [k * 0.0345, -0.005, 0.0585])); head.scale.setScalar(bs / 0.108); head.position.set(-0.225, 0.040, 0.030); head.rotation.set(-0.95, 0.35, 0.95, "YXZ"); const ht = mesh(hat, clothMat("knitted_fleece", 0.035, { normal: 1.0 }), [-0.258, 0.058, 0.002], [-0.55, 0.15, 0.92], 0.93); const g = mesh(h, sk); g.scale.setScalar(0.66); this.hand.add(g, mesh(lathe([[0.034, -0.135], [0.030, -0.10], [0.032, -0.06], [0.024, -0.030], [0.022, -0.012], [0.026, -0.006], [0.019, -0.002]], 28), kn("#FDC92B", 0.05))); this.root.add(this.body, head, ht, this.hand); return this; }
  pose(f: number) { const b = Math.sin(f * 0.09); this.body.scale.set(1, 1 + 0.018 * b, 1 + 0.012 * b); }
}
void clamp01;
