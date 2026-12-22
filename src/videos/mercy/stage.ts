/** Everything the film owns, built once: the hall, Bed Nine, Mercy, the Rowes, the doctors. Shots only pose it. */
import * as THREE from "three";
import type { World } from "./three/engine";
import { BAKE, clamp01, loaded, ss, type V3 } from "./three/kit";
import { Hall, type Mood } from "./sets/hall";
import { Mercy, RAIL, type MercyPose } from "./sets/mercy";
import { BedNine, DiceSet, Ward } from "./sets/bednine";
import { HeroLantern } from "./sets/lanterns";
import { Snowfall } from "./sets/outside";
import { Dust, Invade, Named, Nurses, Shafts } from "./sets/extras";
import { Coast } from "./sets/coast";
import { Lab } from "./sets/lab";
import { Yard } from "./sets/yard";
import type { Place } from "./three/place";
import { Baby, clayHand, Coated, headwear, Patient, Stander } from "./three/people2";
import { Classroom } from "./sets/classroom";
import { Globe } from "./sets/earth";
import { LoomHall } from "./sets/loom";
import { Reef } from "./sets/reef";
import { frostGlass, Vault } from "./sets/vault";
import { Village } from "./sets/village";
import { Years } from "./sets/years";
import { Doctor, Ida, IdaOne } from "./three/people";
import { bay } from "./sets/hall-geo";

export type Need = "ida2" | "ida1" | "docs" | "nurses" | "lab" | "coast" | "yard" | "nell" | "reef" | "class" | "loom" | "village" | "theo" | "oak" | "fleet" | "mara" | "vault" | "globe" | "gate" | "years";
export interface Shot { a: number; b: number; draw: (f: number, s: Stage) => void }
/** rotation (Euler) that points the fingers along `y` with the palm facing `z` */
export const aimHand = (y: V3, z: V3): V3 => { const Y = new THREE.Vector3(...y).normalize(), Z = new THREE.Vector3(...z); Z.addScaledVector(Y, -Z.dot(Y)).normalize(); const X = Y.clone().cross(Z), e = new THREE.Euler().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)); return [e.x, e.y, e.z]; };
/** wrist place that puts the held thing at `p` */
export const wristFor = (p: V3, r: V3, left = false, hold: V3 = [0.106, 0.442, 0.341], H = 0.36): V3 => { const v = new THREE.Vector3((left ? -1 : 1) * hold[0] * H, hold[1] * H, hold[2] * H).applyEuler(new THREE.Euler(...r)); return [p[0] - v.x, p[1] - v.y, p[2] - v.z]; };
/** place on the rail closest to a given x beside Bed Nine */
export const railT = (x: number, zMax = -9) => { let b = 0, d = 1e9; for (let i = 0; i <= 400; i++) { const p = RAIL.getPointAt(i / 400); if (p.z < zMax && Math.abs(p.x - x) < d) { d = Math.abs(p.x - x); b = i / 400; } } return b; };
export const mix3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
export const LANTERN: V3 = [0, 3.02, -14.62], DICE: V3 = [0.93, 0.6545, -15.60];

export class Stage implements World {
  nell!: Patient; nell2!: Patient; closing: THREE.Group[] = []; oldida!: Coated; oldbed!: Patient; docd!: Coated; baby!: Baby; theo!: Patient; carver!: Stander; nurse!: Stander; mara!: Stander; ringer!: Stander; reacher!: Stander; reef!: Reef; room9!: Classroom; loom!: LoomHall; village!: Village; vault!: Vault; globe!: Globe; years?: Years; private pane?: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>; private cast: THREE.Object3D[] = []; tintCoat = false;
  hall: Hall; mercy = new Mercy(); ida!: Ida; ida1!: IdaOne; docs: Doctor[] = []; lab!: Lab; coast!: Coast; yard!: Yard; private now: Hall | Place; bed = new BedNine(); ward = new Ward(); dice = new DiceSet(); blank = new HeroLantern({ shape: 0, chain: 6, size: 0.92 }); other = new HeroLantern({ shape: 1, chain: 4, size: 0.95, glass: "#FFC46A", tint: 0.12, threadTag: false }); named = new Named(); invade = new Invade(); shafts = new Shafts(); snow = new Snowfall(2600, [15, 15, 15], [-0.5, 7.0, -8.5], 0.030); snowNear = new Snowfall(420, [4.6, 3.6, 4.2], [-0.4, 1.9, -14.6], 0.0105); dust = new Dust(1500, [9, 5.5, 8], [0, 2.8, -13]); nurses!: Nurses; private shots: Shot[] = []; year = 2526;
  constructor(private env: THREE.Texture) {
    this.hall = new Hall(env); this.now = this.hall; const { scene } = this.hall; scene.add(this.mercy.root, this.bed.root, this.ward.root, this.dice.root, this.blank.root, this.other.root, this.named.root, this.invade.root, this.shafts.root, this.snow, this.snowNear, this.dust);
    this.blank.root.position.set(...LANTERN); this.dice.root.position.set(...DICE); this.blank.root.traverse((o) => { o.castShadow = false; }); this.named.root.traverse((o) => { o.castShadow = false; }); for (let i = 0; i < 6; i++) this.hall.field.hide.add(9990 + i);
  }
  async load(shots: Shot[], need: Need[]) { this.shots = shots; const { env } = this, { scene } = this.hall, has = (n: Need) => need.includes(n), jobs: Promise<unknown>[] = [this.hall.load(), this.mercy.load()]; if (has("ida2")) { this.ida = new Ida(); this.ida.root.position.set(0, 0.80, -15.72); scene.add(this.ida.root); jobs.push(this.ida.load()); } if (has("ida1")) { this.ida1 = new IdaOne(); scene.add(this.ida1.root, this.ida1.ring.root); jobs.push(this.ida1.load()); } if (has("docs")) { this.docs = [new Doctor("A"), new Doctor("B"), new Doctor("C")]; for (const d of this.docs) { scene.add(d.root); jobs.push(d.load()); } } if (has("nurses")) { this.nurses = new Nurses(); scene.add(this.nurses.root); } if (has("lab")) jobs.push((this.lab = new Lab(env)).load()); if (has("coast")) jobs.push((this.coast = new Coast(env)).load().then(async (c) => { if (this.ida1) c.scene.add(this.ida1.carve.root); if (has("oak") || has("fleet") || has("gate")) await c.extend({ oak: has("oak"), fleet: has("fleet"), gate: has("gate") }); if (this.carver) c.scene.add(this.carver.root); })); this.people(has, jobs, scene); if (has("yard")) jobs.push((this.yard = new Yard(env)).load()); await Promise.all(jobs); await loaded(); this.update(shots[0].a); return this; }
  /** the people and places of the later chapters */
  private people(has: (n: Need) => boolean, jobs: Promise<unknown>[], scene: THREE.Scene) {
    const { env } = this, put = <T extends { root: THREE.Group; load: () => Promise<unknown> }>(p: T) => { scene.add(p.root); this.cast.push(p.root); jobs.push(p.load()); return p; }, A = aimHand;
    if (has("years")) { this.years = new Years(); scene.add(this.years.root); jobs.push(this.years.load()); this.pane = new THREE.Mesh(new THREE.CircleGeometry(0.5, 64), frostGlass(0.42)); this.pane.renderOrder = 30; this.pane.visible = false; scene.add(this.pane); }
    if (has("nell")) {
      this.nell = put(new Patient("nell", "q-nell-gown", [{ mesh: "q-hand-lay", p: [0.70, -3.02, 2.36], r: A([-0.90, -0.14, 0.34], [-0.05, -0.95, -0.30]) }, { mesh: "q-hand-clasp", p: [-3.26, -4.07, 1.82], r: A([-0.72, -0.20, 0.62], [0.05, -0.97, -0.20]), left: true }])); this.nell2 = put(new Patient("nell", "q-nell-gown2", [{ mesh: "q-hand-lay", p: [-1.05, -4.16, 1.92], r: A([0.35, -0.10, 0.92], [0.05, -0.98, -0.1]), left: true }]));
      jobs.push(Promise.all([0, 1, 2, 3, 4, 5, 6].map((i) => clayHand(`q-close-${i}`, "nell"))).then((h) => h.forEach((g) => { const S = this.nell2.S; g.position.set(0.94 * S, -4.04 * S, 2.12 * S); g.rotation.set(...A([-0.10, -0.30, 0.95], [0.02, -0.95, -0.30])); this.closing.push(g); this.nell2.body.add(g); })));
      this.oldida = put(new Coated("oldida", "q-oldida-coat", [{ mesh: "q-hand-clasp", p: [0.52, -3.56, 2.14], r: A([-0.10, 0.02, 1], [0.12, 0.98, 0.02]) }, { mesh: "q-hand-lay", p: [-0.42, -3.62, 1.92], r: A([0.55, 0.05, 0.83], [0.05, -0.98, 0.05]), left: true }])); jobs.push(Promise.resolve().then(() => { this.tintCoat = true; })); this.oldbed = put(new Patient("oldida", "q-oldida-gown", [{ mesh: "q-hand-lay", p: [1.75, -4.06, 2.16], r: A([0.12, -0.12, 0.98], [0, -0.98, -0.12]) }, { mesh: "q-hand-lay", p: [-0.92, -4.12, 1.76], r: A([0.50, -0.10, 0.86], [0.05, -0.98, -0.1]), left: true }])); this.docd = put(new Coated("docd", "q-docd-coat", [{ mesh: "q-hand-palm", p: [2.18, -3.33, 1.50], r: A([0.42, 0.12, 0.90], [-0.10, 0.98, -0.10]) }, { mesh: "q-hand-palm", p: [-2.18, -3.33, 1.50], r: A([-0.42, 0.12, 0.90], [0.10, 0.98, -0.10]), left: true }])); headwear(this.docd.face, "glasses"); this.baby = put(new Baby());
    }
    if (has("theo")) { this.theo = put(new Patient("theo", "q-theo-gown", [{ mesh: "ida-easy", p: [1.25, -4.06, 1.98], r: A([-0.15, -0.10, 0.98], [0, -0.98, -0.12]) }, { mesh: "ida-easy", p: [-1.15, -4.06, 1.93], r: A([0.15, -0.10, 0.98], [0, -0.98, -0.12]), left: true }])); this.nurse = put(new Stander("q-nurse", "nurse", 1.42)); headwear(this.nurse.face, "cap"); this.carver = new Stander("q-theo-carve", "theo", 1, 1.10); this.cast.push(this.carver.root); jobs.push(this.carver.load()); }
    if (has("mara")) { this.mara = put(new Stander("q-mara-lie", "mara", 1)); this.ringer = put(new Stander("q-mara-ring", "mara", 1.26)); this.reacher = put(new Stander("q-mara-reach", "mara", 1.26)); }
    if (has("reef")) jobs.push((this.reef = new Reef(env)).load()); if (has("class")) jobs.push((this.room9 = new Classroom(env)).load()); if (has("loom")) jobs.push((this.loom = new LoomHall(env)).load()); if (has("village")) jobs.push((this.village = new Village(env)).load()); if (has("vault")) jobs.push((this.vault = new Vault(env)).load()); if (has("globe")) jobs.push((this.globe = new Globe(env)).load());
  }
  /** look through a frosted round pane; clear = size of the clear spot; call after the camera is set */
  through(clear: number) { const p = this.pane; if (!p) return; const c = this.hall.camera, d = new THREE.Vector3(); c.updateMatrixWorld(); c.getWorldDirection(d); p.visible = true; p.position.copy(c.position).addScaledVector(d, 0.42); p.quaternion.copy(c.quaternion); p.scale.setScalar(Math.tan((c.fov * Math.PI) / 360) * 1.95); p.material.uniforms.clear.value = clear; p.material.uniforms.cold.value = 0.8; }
  /** one wide ring of lanterns goes dark from one side and stops half way: k 0 to 1 */
  halfRing(n: number, k: number) { const base = this.patches(n), { pos } = this.hall.field; return (i: number) => { const y = pos[i * 3 + 1], b = base(i); if (y < 10 || y > 23.5) return b; const a = (Math.atan2(pos[i * 3], -pos[i * 3 + 2]) / (Math.PI * 2) + 1.30) % 1; return b * clamp01((a - k * 0.5) * 34 + (k <= 0 ? 1 : 0)); }; }
  get scene() { return this.now.scene; } get camera() { return this.now.camera; } get lens() { return this.now.lens; }
  /** film in another place; Mercy comes along when asked */
  go<T extends Place>(p: T, withMercy = false): T { this.now = p; p.quiet(); if (withMercy) { p.scene.add(this.mercy.root); this.mercy.rail(false); } return p; }
  update(f: number) { const s = this.shots.find((q) => f >= q.a && f < q.b) ?? this.shots[this.shots.length - 1]; this.reset(f); s.draw(f, this); }
  /** every frame starts from the same quiet state, so any frame can be drawn on its own */
  private reset(f: number) { this.now = this.hall; this.hall.scene.add(this.mercy.root); this.mercy.rail(true); BAKE.uRing.value.z = 0; BAKE.uGobo.value.w = 0; if (this.ida) this.ida.root.visible = false; if (this.ida1) { this.ida1.root.visible = this.ida1.ring.root.visible = this.ida1.carve.root.visible = false; } for (const d of this.docs) d.root.visible = false; for (const c of this.cast) c.visible = false; if (this.years) this.years.root.visible = false; if (this.pane) this.pane.visible = false; this.blank.root.position.set(...LANTERN); if (this.coast) this.coast.lamp.visible = false; this.dice.root.visible = false; this.other.root.visible = false; this.mercy.root.visible = true; BAKE.uShade.value.w = 0; const h = this.hall; h.rim.intensity = 0; h.face.intensity = 0; h.hemi.intensity = 0; h.grade(); if (this.nurses) { this.nurses.update(f, () => null); this.nurses.root.visible = false; } this.mercy.showVial(0); }
  /** the room as it was in a given year; c = share of lanterns lit, g = growth of the tree, w = winter 0 to 1 */
  room(f: number, o: { mood: Mood; year: number; lit: number; grow: number; winter: number; who?: boolean; belly?: boolean; /** what the years left at the bed */ hat?: { p: V3; r: V3; k?: number; flat?: number } | null; socks?: V3 | null; snowOut?: number; flies?: number; invade?: number; knot?: boolean; flame?: number; namedLit?: number | ((i: number) => number); coat?: boolean; broken?: boolean; tie?: number; named?: boolean; snowD?: number; ward?: number; shaft?: number; dust?: number; turn?: number; back?: number; amb?: number; shake?: number; tagTurn?: (i: number) => number; swing?: number; bell?: number; smoke?: number; light?: number; halo?: number; haloSize?: number }) {
    const { hall } = this, w = o.winter; this.year = o.year; hall.mood(o.mood); this.bed.update(f, { who: o.who ?? false, belly: o.belly, year: o.year, knot: o.knot ?? false, shake: o.shake, coat: o.coat, broken: o.broken, tie: o.tie, swing: o.bell }); this.ward.update(o.ward ?? (o.year < 2400 ? 1 : 0)); this.blank.update(f, { k: o.flame ?? 1, turn: o.turn, back: o.back ?? 0.05, amb: o.amb ?? 0.6 + 0.4 * o.mood.moon, light: o.light, haloSize: o.haloSize, swing: o.swing, smoke: o.smoke, halo: o.halo }); this.named.root.visible = o.named ?? true; if (this.named.root.visible) this.named.update(f, typeof o.namedLit === "function" ? o.namedLit : () => (o.namedLit as number) ?? 0, o.tagTurn ?? ((i) => 2.7 + i * 0.5 + 0.2 * Math.sin(f * 0.012 + i)), 0.4 + 0.5 * o.mood.moon);
    this.invade.update(o.invade ?? clamp01(o.grow * 1.05), w); this.years?.update(f, { year: o.year, hat: o.hat, socks: o.socks, snow: o.snowOut, flies: o.flies }); this.shafts.update(f, (o.shaft ?? 1) * o.mood.moon, o.mood.night > 0.5 ? "#6FB4FF" : "#FF9A50"); const d = o.snowD ?? (f / 60) * 0.85; this.snow.at(f, d, 0.85 * w, o.mood.bed); this.snowNear.at(f, d * 0.8, 0.75 * w, o.mood.bed); this.dust.at(f, o.dust ?? 0.55, o.mood.bed);
  }
  /** which lanterns burn when n of the ten thousand are lit; infections go dark in patches */
  patches(n: number, soft = 30) { const d = 1 - n / 10000, { patch } = this.hall.field; return (i: number) => clamp01((patch[i] - d) * soft + (n >= 9999 ? 1 : 0)); }
  /** last call: lanterns, sky, tree */
  finish(f: number, o: { lit: number | ((i: number) => number); grow: number; leaf?: number; sway?: number; haloK?: number; gain?: number }) { const { rise } = this.hall.field, c = typeof o.lit === "number" ? o.lit : 0; this.hall.finish(f, { lit: typeof o.lit === "number" ? (c <= 0 ? () => 0 : c >= 1 ? () => 1 : (i) => clamp01((c * 1.05 - rise[i] * 0.985) * 16)) : o.lit, grow: o.grow, leaf: o.leaf ?? 1 - Math.min(1, o.grow * 3), sway: o.sway, haloK: o.haloK, gain: o.gain }); }
  mercyPose(f: number, o: MercyPose) { this.mercy.update(f, this.year, o); this.mercy.upright(); }
  /** the same roll for all twelve dice of the film: 110 frames, lands facing the camera */
  roll(f: number, start: number, n: number, from: V3 = [0.075, 0, 0.055]) {
    const { dice } = this, N = 110, r = dice.r, C = [0.004, 0.062], at = (t: number): V3 => { const u = 1 - Math.pow(1 - clamp01(t), 2.6), a = 0.1 + u * 9.2, R = 0.070 * (1 - u) + 0.004; const x = C[0] + Math.cos(a) * R + (from[0] - C[0] - 0.070 * Math.cos(0.1)) * Math.pow(1 - u, 4), z = C[1] + Math.sin(a) * R * 0.62; const hop = t < 0.30 ? Math.abs(Math.sin((t / 0.30) * Math.PI)) * 0.030 : t < 0.48 ? Math.abs(Math.sin(((t - 0.30) / 0.18) * Math.PI)) * 0.009 : 0; return [x, r + hop, z]; };
    const t = clamp01((f - start) / N), p = f < start ? at(0) : at(t); dice.die.position.set(...p); const cam = new THREE.Vector3(0.0, 0.62, 1).normalize(), q = dice.face(n, cam), ax = new THREE.Vector3(), dq = new THREE.Quaternion(), i0 = Math.max(0, Math.floor(t * N)); for (let i = N; i > i0; i--) { const a = at(i / N), b = at((i - 1) / N), dx = a[0] - b[0], dz = a[2] - b[2], l = Math.hypot(dx, dz); if (l < 1e-6) continue; ax.set(dz / l, 0, -dx / l); q.premultiply(dq.setFromAxisAngle(ax, -l / r)); } dice.setSpin(q);
  }
  /** a few nurses at given places on a gallery: [angle, direction, speed] */
  onGallery(f: number, level: number, list: [number, number, number][], more = 0) { this.nurses.root.visible = true; this.nurses.update(f, (i) => { const k = i - list.length, R = 15.95, q = i < list.length ? list[i] : [more + k * 0.61, k % 2 ? 1 : -1, 0.6 + 0.2 * (k % 3)], a = q[0] + (q[1] * q[2] * (f / 60)) / R, y = 8.5 + ((i < list.length ? level : 1 + (k % 5)) - 1) * 8 + 0.06; if (i >= list.length && ((y < 9 && Math.cos(a) > 0.86) || 1 + (k % 5) === level)) return null; return { p: [Math.sin(a) * R, y, -Math.cos(a) * R], yaw: (q[1] > 0 ? Math.PI / 2 : -Math.PI / 2) - a, v: q[2] }; }); }
  /** nurses walking their rounds on the galleries and the floor */
  rounds(f: number, first = 0) { this.nurses.root.visible = true; this.nurses.update(f, (i) => { const lv = i % 7, v = 0.55 + 0.25 * ((i * 7) % 5) / 5, s = i % 2 ? 1 : -1, y = lv === 0 ? 0 : 8.5 + (lv - 1) * 8 + 0.06, R = lv === 0 ? 13.2 : 15.85, a0 = first + i * 2.399, a = a0 + (s * v * (f / 60)) / R, gap = lv === 1 && Math.cos(a) > 0.86; if (gap) return null; return { p: [Math.sin(a) * R, y, -Math.cos(a) * R], yaw: -a + (s > 0 ? Math.PI / 2 : -Math.PI / 2) + (s > 0 ? 0 : 0), v }; }); }
}
export { bay, ss };
