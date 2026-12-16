/** Portable dice beat: the 1–100 track, the d100 and the running number, placed anywhere in the story world. One kit plays many rolls. */
import * as THREE from "three";
import { PAL } from "../palette";
import { col, glow, halo, label, matte, mesh, metal, paint, rbox, setGlow, shadows } from "./mats";
import { Die } from "./arena";
import { text3 } from "./text3d";
import { clamp01, pulse, rnd, sp, ss } from "./anim";

type V3 = [number, number, number];
export interface Roll {
  /** where the kit stands, its size and yaw */
  at: V3; scale: number; yaw?: number;
  odds: number; n: number; verdict: string; color: string;
  /** slide the odds label sideways when the die lands right beside it */
  aside?: number;
  /** frames: kit rises · odds bar fills · die drops · die rests · kit leaves */
  show: number; oddsAt: number; rollAt: number; land: number; hide: number;
}
const L = 10, xOf = (n: number) => -L / 2 + ((n - 0.5) / 100) * L;
export const outcome = (odds: number, n: number) => (n >= 96 ? PAL.magenta : n <= odds / 5 ? PAL.cyan : n <= odds ? PAL.green : PAL.orange);

export class RollKit {
  root = new THREE.Group(); die = new Die(0.55); private bar = new THREE.Group(); private zone: THREE.Mesh; private fifth: THREE.Mesh; private bad: THREE.Mesh; private zM = glow(PAL.green, 1); private pin = new THREE.Group(); private nums: ReturnType<typeof label>[] = []; private pct = new Map<number, ReturnType<typeof label>>(); private words: THREE.Mesh[] = []; private bits: THREE.Sprite[] = []; private light = new THREE.PointLight("#FFF0E0", 0, 9, 1.5);
  private q0 = new THREE.Quaternion(); private q1 = new THREE.Quaternion(); private z = new THREE.Vector3(0, 0, 1);
  constructor(readonly rolls: Roll[], oddsShown: number[]) {
    const lav = metal("#5A30C8", { roughness: 0.28 }), dark = metal("#180848"), T = this.bar; this.root.add(T, this.die.root, this.light); this.light.position.set(0, 3.4, 3.2);
    T.add(mesh(rbox(L + 1.5, 0.5, 1.5, 0.14), lav, [0, 0.25, 0]), mesh(rbox(L + 1.3, 0.14, 1.32, 0.05), dark, [0, 0.53, 0]), mesh(rbox(L, 0.03, 0.78, 0.01), matte("#34107A", { roughness: 0.5 }), [0, 0.6, 0]), mesh(rbox(L + 1.52, 0.05, 1.52, 0.02), glow(PAL.azure, 1.8), [0, 0.06, 0])); for (const s of [-1, 1]) { T.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, L + 1.2, 16), paint("#CFC4F5"), [0, 0.8, s * 0.5], [0, 0, Math.PI / 2])); for (const e of [-1, 1]) T.add(mesh(new THREE.SphereGeometry(0.16, 20, 14), paint(PAL.orange), [e * (L / 2 + 0.62), 0.8, s * 0.5])); }
    const strip = (m: THREE.Material, h: number) => { const g = new THREE.BoxGeometry(1, h, 0.74); g.translate(0.5, 0, 0); const o = mesh(g, m, [-L / 2, 0.61, 0]); T.add(o); return o; }; this.zone = strip(this.zM, 0.05); this.fifth = strip(glow(PAL.cyan, 1.5), 0.06); this.bad = strip(glow(PAL.magenta, 1.6), 0.06); this.bad.position.x = -L / 2 + 0.95 * L; this.bad.scale.x = 0.05 * L;
    const tick = new THREE.InstancedMesh(new THREE.BoxGeometry(0.014, 0.02, 1), matte("#E8DEFF", { emissive: col(PAL.white, 0.5) }), 101), m4 = new THREE.Matrix4(); for (let i = 0; i <= 100; i++) { const l = i % 10 === 0 ? 0.3 : i % 5 === 0 ? 0.2 : 0.12; m4.makeScale(i % 10 ? 1 : 2, 1, l).setPosition(-L / 2 + (i / 100) * L, 0.61, 0.66 - l / 2); tick.setMatrixAt(i, m4); } T.add(tick);
    [1, 25, 50, 75, 100].forEach((n) => { const l = label(String(n), 0.32, PAL.white, 1.05); l.position.set(n === 1 ? -L / 2 : -L / 2 + (n / 100) * L, 0.27, 0.77); T.add(l); });
    this.pin.add(mesh(new THREE.ConeGeometry(0.14, 0.3, 4), glow(PAL.green, 2), [0, 1.18, -0.62], [Math.PI, 0, 0]), mesh(rbox(0.04, 0.55, 0.04, 0.01), glow(PAL.green, 2), [0, 0.85, -0.62])); T.add(this.pin); [...new Set(oddsShown)].forEach((o) => { const l = label(`ODDS ${o}%`, 0.5, PAL.yellow, 1.05, 900, 4); l.position.set(0, 1.7, -0.62); this.pct.set(o, l); this.pin.add(l); });
    for (let i = 1; i <= 100; i++) { const l = label(String(i), 0.72, PAL.white, 1.1); l.visible = false; this.nums.push(l); this.root.add(l); }
    rolls.forEach((r) => { const t = text3(r.verdict, 0.62, matte(r.color, { emissive: col(r.color, 0.18), roughness: 0.8 }), paint("#3A0E9E")); t.castShadow = true; this.words.push(t); this.root.add(t); }); for (let i = 0; i < 40; i++) { const s = halo(PAL.white, 0.2, 0); this.bits.push(s); this.root.add(s); } shadows(this.bar);
  }
  /** world x of the die for camera work */
  dieX(f: number) { const r = this.rolls.find((q) => f < q.hide + 20) ?? this.rolls[this.rolls.length - 1]; return r.at[0] + this.pathX(r, f) * r.scale; }
  private pathX(r: Roll, f: number) { const t = clamp01((f - r.rollAt - 12) / (r.land - r.rollAt - 12)), xn = xOf(r.n), x0 = r.n > 70 ? -4.5 : 4.5, e = 1 - Math.pow(1 - t, 2.7), rock = t >= 1 ? 0.05 * Math.sin((f - r.land) / 3.2) * Math.exp(-(f - r.land) / 9) : 0; return xn + (x0 - xn) * (1 - e) + rock; }
  update(f: number) {
    const i = this.rolls.findIndex((q) => f >= q.show - 4 && f < q.hide + 24); this.root.visible = i >= 0; this.words.forEach((w) => (w.visible = false)); this.bits.forEach((b) => (b.visible = false)); if (i < 0) return; const r = this.rolls[i];
    const up = sp(f, r.show, "HEAVY_SLAM") * (1 - ss(f, r.hide, r.hide + 22)), s = r.scale; this.root.position.set(r.at[0], r.at[1] + (up - 1) * 2.6 * s, r.at[2]); this.root.rotation.y = r.yaw ?? 0; this.root.scale.setScalar(s); this.light.intensity = 9 * s * s * clamp01(up);
    const o = r.odds * ss(f, r.oddsAt - 6, r.oddsAt + 30), pk = clamp01(sp(f, r.oddsAt + 4, "SNAPPY_POP")); this.zone.scale.x = Math.max(0.0001, (o / 100) * L); this.fifth.scale.x = Math.max(0.0001, (o / 500) * L); setGlow(this.zM, PAL.green, 0.9 + 0.2 * Math.sin(f * 0.1)); this.pin.visible = pk > 0.01; this.pin.position.x = -L / 2 + (o / 100) * L; this.pin.scale.setScalar(Math.max(0.001, pk)); this.pct.forEach((l, k) => { l.visible = k === r.odds; l.position.x = (r.aside ?? 0) * ss(f, r.rollAt - 6, r.rollAt + 12); });
    const y0 = 1.02 + 0.55 - 0.16, d = this.die, on = f >= r.rollAt - 14; d.root.visible = on; const x = this.pathX(r, f), fall = clamp01((f - r.rollAt + 14) / 26), bounce = f > r.rollAt + 12 ? 0.3 * Math.abs(Math.sin(clamp01((f - r.rollAt - 12) / 18) * Math.PI)) : 0, y = fall < 1 ? y0 + (1 - fall * fall) * 5.2 : y0 + bounce, rest = f >= r.land - 2; d.root.position.set(x, y, 0); this.q1.setFromAxisAngle(this.z, -(x - xOf(r.n)) / d.r).multiply(d.face(r.n, new THREE.Vector3(0, 0.34, 0.94))); if (fall < 1) { this.q0.setFromEuler(new THREE.Euler(f * 0.2, f * 0.31, f * 0.12)); this.q1.slerp(this.q0, 1 - fall); } d.orient(this.q1); d.light(rest ? r.color : PAL.white, rest ? 0.45 : 0.2);
    const cur = Math.max(1, Math.min(100, Math.round(((x + L / 2) / L) * 100 + 0.5))), nv = f >= r.rollAt + 10 && f < r.hide; this.nums.forEach((l, k) => { l.visible = nv && k + 1 === (rest ? r.n : cur); if (l.visible) { l.position.set(x, y + 1.02, 0.1); l.scale.setScalar((rest ? 1.15 : 0.85) * (1 + 0.35 * pulse(f, r.land, 8)) * clamp01(up)); l.material.color.copy(col(rest ? r.color : PAL.white, 1.1)); } });
    const w = this.words[i], wk = sp(f, r.land + 4, "HEAVY_SLAM"), wo = ss(f, r.hide - 6, r.hide + 12), qk = pulse(f, r.land + 12, 8) * Math.sin((f - r.land) * 0.6); w.visible = f > r.land + 4 && wo < 1; w.position.set(Math.max(-2.2, Math.min(2.2, xOf(r.n))), 3.42 + (1 - wk) * 2.4 + wo * 2, -0.2); w.scale.set((1 + qk * 0.1) * (1 - wo * 0.6), (1 - qk * 0.15) * (1 - wo * 0.6), 1);
    this.bits.forEach((b, k) => { const t = (f - r.land) / (30 + rnd(k) * 24); if (t <= 0 || t >= 1) return; b.visible = true; const a = (k / 40) * 6.283 + rnd(k) * 0.3, e = 1 - (1 - t) ** 2.4, q = e * (0.9 + rnd(k + 5) * 1.5); b.position.set(x + Math.cos(a) * q, y0 + 0.2 + Math.abs(Math.sin(a)) * q * 0.9 - t * t * 0.6, (rnd(k + 9) - 0.3) * q * 0.8); b.scale.setScalar((0.14 + rnd(k + 3) * 0.22) * (1 - t)); (b.material as THREE.SpriteMaterial).color.copy(col(k % 3 ? r.color : PAL.white, 2 * (1 - t))); });
  }
}
