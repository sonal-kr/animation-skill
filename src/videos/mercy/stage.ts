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
import { Doctor, Ida, IdaOne } from "./three/people";
import { bay } from "./sets/hall-geo";

export type Need = "ida2" | "ida1" | "docs" | "nurses" | "lab" | "coast" | "yard";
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
  hall: Hall; mercy = new Mercy(); ida!: Ida; ida1!: IdaOne; docs: Doctor[] = []; lab!: Lab; coast!: Coast; yard!: Yard; private now: Hall | Place; bed = new BedNine(); ward = new Ward(); dice = new DiceSet(); blank = new HeroLantern({ shape: 0, chain: 6, size: 0.92 }); other = new HeroLantern({ shape: 1, chain: 4, size: 0.95, glass: "#FFC46A", tint: 0.12, threadTag: false }); named = new Named(); invade = new Invade(); shafts = new Shafts(); snow = new Snowfall(2600, [15, 15, 15], [-0.5, 7.0, -8.5], 0.030); snowNear = new Snowfall(420, [4.6, 3.6, 4.2], [-0.4, 1.9, -14.6], 0.0105); dust = new Dust(1500, [9, 5.5, 8], [0, 2.8, -13]); nurses!: Nurses; private shots: Shot[] = []; year = 2526;
  constructor(private env: THREE.Texture) {
    this.hall = new Hall(env); this.now = this.hall; const { scene } = this.hall; scene.add(this.mercy.root, this.bed.root, this.ward.root, this.dice.root, this.blank.root, this.other.root, this.named.root, this.invade.root, this.shafts.root, this.snow, this.snowNear, this.dust);
    this.blank.root.position.set(...LANTERN); this.dice.root.position.set(...DICE); this.blank.root.traverse((o) => { o.castShadow = false; }); this.named.root.traverse((o) => { o.castShadow = false; }); for (let i = 0; i < 6; i++) this.hall.field.hide.add(9990 + i);
  }
  async load(shots: Shot[], need: Need[]) { this.shots = shots; const { env } = this, { scene } = this.hall, has = (n: Need) => need.includes(n), jobs: Promise<unknown>[] = [this.hall.load(), this.mercy.load()]; if (has("ida2")) { this.ida = new Ida(); this.ida.root.position.set(0, 0.80, -15.72); scene.add(this.ida.root); jobs.push(this.ida.load()); } if (has("ida1")) { this.ida1 = new IdaOne(); scene.add(this.ida1.root, this.ida1.ring.root); jobs.push(this.ida1.load()); } if (has("docs")) { this.docs = [new Doctor("A"), new Doctor("B"), new Doctor("C")]; for (const d of this.docs) { scene.add(d.root); jobs.push(d.load()); } } if (has("nurses")) { this.nurses = new Nurses(); scene.add(this.nurses.root); } if (has("lab")) jobs.push((this.lab = new Lab(env)).load()); if (has("coast")) jobs.push((this.coast = new Coast(env)).load().then((c) => c.scene.add(this.ida1.carve.root))); if (has("yard")) jobs.push((this.yard = new Yard(env)).load()); await Promise.all(jobs); await loaded(); this.update(shots[0].a); return this; }
  get scene() { return this.now.scene; } get camera() { return this.now.camera; } get lens() { return this.now.lens; }
  /** film in another place; Mercy comes along when asked */
  go<T extends Place>(p: T, withMercy = false): T { this.now = p; p.quiet(); if (withMercy) { p.scene.add(this.mercy.root); this.mercy.rail(false); } return p; }
  update(f: number) { const s = this.shots.find((q) => f >= q.a && f < q.b) ?? this.shots[this.shots.length - 1]; this.reset(f); s.draw(f, this); }
  /** every frame starts from the same quiet state, so any frame can be drawn on its own */
  private reset(f: number) { this.now = this.hall; this.hall.scene.add(this.mercy.root); this.mercy.rail(true); BAKE.uRing.value.z = 0; BAKE.uGobo.value.w = 0; if (this.ida) this.ida.root.visible = false; if (this.ida1) { this.ida1.root.visible = this.ida1.ring.root.visible = this.ida1.carve.root.visible = false; } for (const d of this.docs) d.root.visible = false; this.dice.root.visible = false; this.other.root.visible = false; this.mercy.root.visible = true; BAKE.uShade.value.w = 0; const h = this.hall; h.rim.intensity = 0; h.face.intensity = 0; h.hemi.intensity = 0; h.grade(); if (this.nurses) { this.nurses.update(f, () => null); this.nurses.root.visible = false; } this.mercy.showVial(0); }
  /** the room as it was in a given year; c = share of lanterns lit, g = growth of the tree, w = winter 0 to 1 */
  room(f: number, o: { mood: Mood; year: number; lit: number; grow: number; winter: number; who?: boolean; knot?: boolean; flame?: number; namedLit?: number | ((i: number) => number); coat?: boolean; broken?: boolean; tie?: number; named?: boolean; snowD?: number; ward?: number; shaft?: number; dust?: number; turn?: number; back?: number; amb?: number; shake?: number; tagTurn?: (i: number) => number; swing?: number; bell?: number; smoke?: number; light?: number; halo?: number; haloSize?: number }) {
    const { hall } = this, w = o.winter; this.year = o.year; hall.mood(o.mood); this.bed.update(f, { who: o.who ?? false, year: o.year, knot: o.knot ?? false, shake: o.shake, coat: o.coat, broken: o.broken, tie: o.tie, swing: o.bell }); this.ward.update(o.ward ?? (o.year < 2400 ? 1 : 0)); this.blank.update(f, { k: o.flame ?? 1, turn: o.turn, back: o.back ?? 0.05, amb: o.amb ?? 0.6 + 0.4 * o.mood.moon, light: o.light, haloSize: o.haloSize, swing: o.swing, smoke: o.smoke, halo: o.halo }); this.named.root.visible = o.named ?? true; if (this.named.root.visible) this.named.update(f, typeof o.namedLit === "function" ? o.namedLit : () => (o.namedLit as number) ?? 0, o.tagTurn ?? ((i) => 2.7 + i * 0.5 + 0.2 * Math.sin(f * 0.012 + i)), 0.4 + 0.5 * o.mood.moon);
    this.invade.update(clamp01(o.grow * 1.05), w); this.shafts.update(f, (o.shaft ?? 1) * o.mood.moon, o.mood.night > 0.5 ? "#6FB4FF" : "#FF9A50"); const d = o.snowD ?? (f / 60) * 0.85; this.snow.at(f, d, 0.85 * w, o.mood.bed); this.snowNear.at(f, d * 0.8, 0.75 * w, o.mood.bed); this.dust.at(f, o.dust ?? 0.55, o.mood.bed);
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
