/** Bodies are posed by where hands and feet should be. All positions in the character's own space, metres of a 1.76 m adult: x = its left, y up, z forward. */
import * as THREE from "three";
import { ADULT, J, KID, NJ, ROBOT, type Skeleton, type V3 } from "./bones";
export interface Pose {
  /** place on the ground, turn, size */ at?: V3; yaw?: number; s?: number; /** whole body tipping: forward, sideways */ tip?: [number, number];
  /** hips moved from standing, and turned */ hip?: V3; hipR?: V3; /** forward bend, turn, side bend */ chest?: V3; head?: V3;
  /** wrists; elbow side; where fingers and palm point */ hL?: V3; hR?: V3; eL?: V3; eR?: V3; fL?: V3; fR?: V3; pL?: V3; pR?: V3;
  /** ankles, toes up (+) or down, foot turn, knee side */ aL?: V3; aR?: V3; tL?: number; tR?: number; yL?: number; yR?: number; kL?: V3; kR?: V3;
  /** face, 0 to 1 */ jaw?: number; smile?: number; brow?: number; blink?: number; look?: [number, number];
}
export const REST: Required<Pose> = { at: [0, 0, 0], yaw: 0, s: 1, tip: [0, 0], hip: [0, 0, 0], hipR: [0, 0, 0], chest: [0, 0, 0], head: [0, 0, 0], hL: [0.25, 0.86, 0.05], hR: [-0.25, 0.86, 0.05], eL: [0.35, 0, -1], eR: [-0.35, 0, -1], fL: [0, 0, 0], fR: [0, 0, 0], pL: [0, 0, 0], pR: [0, 0, 0], aL: [0.11, 0.085, 0], aR: [-0.11, 0.085, -0.02], tL: 0, tR: 0, yL: 0.16, yR: -0.16, kL: [0.12, 0, 1], kR: [-0.12, 0, 1], jaw: 0, smile: 0.35, brow: 0, blink: 0, look: [0, 0] };
const KEYS = Object.keys(REST) as (keyof Pose)[];
/** between two poses */
export const mixP = (a: Pose, b: Pose, k: number): Pose => { if (k <= 0) return a; if (k >= 1) return b; const o: Record<string, unknown> = {}; for (const q of KEYS) { const x = a[q] ?? REST[q], y = b[q] ?? REST[q]; if (a[q] === undefined && b[q] === undefined) continue; o[q] = Array.isArray(x) ? x.map((v, i) => v + ((y as number[])[i] - v) * k) : (x as number) + ((y as number) - (x as number)) * k; } return o as Pose; };
const v = () => new THREE.Vector3(), m4 = () => new THREE.Matrix4();
const X = v(), Y = v(), Zz = v();
/** turns the frame (dir, side) of the sculpture into another frame, around a joint */
const frame = (o: THREE.Matrix4, d: THREE.Vector3, p: THREE.Vector3) => { X.copy(d).normalize(); Zz.copy(p).addScaledVector(X, -p.dot(X)); if (Zz.lengthSq() < 1e-8) Zz.set(0, 0, 1).addScaledVector(X, -X.z); Zz.normalize(); Y.crossVectors(Zz, X); return o.makeBasis(X, Y, Zz); };
const F0 = m4(), F1 = m4(), T0 = m4(), E = new THREE.Euler(0, 0, 0, "YXZ");
const about = (o: THREE.Matrix4, at: V3, r: V3, move: V3 = [0, 0, 0]) => { o.makeRotationFromEuler(E.set(r[0], r[1], r[2])); o.setPosition(at[0] + move[0], at[1] + move[1], at[2] + move[2]); return o.multiply(T0.makeTranslation(-at[0], -at[1], -at[2])); };
const limb = (o: THREE.Matrix4, r0: THREE.Vector3, rd: THREE.Vector3, rp: THREE.Vector3, p: THREE.Vector3, d: THREE.Vector3, pole: THREE.Vector3) => { frame(F0, rd, rp).transpose(); frame(F1, d, pole); o.multiplyMatrices(F1, F0); X.copy(r0).applyMatrix4(o); o.setPosition(p.x - X.x, p.y - X.y, p.z - X.z); return o; };
export class Rig {
  bones = Array.from({ length: NJ }, m4); private root = m4(); private A = Array.from({ length: 14 }, v); readonly k: number; readonly sk: Skeleton;
  constructor(kind: "adult" | "kid" | "robot") { this.sk = kind === "adult" ? ADULT : kind === "kid" ? KID : ROBOT; this.k = this.sk.tall / 1.76; }
  solve(p0: Pose) {
    const p = {} as Required<Pose>; for (const q of KEYS) (p as Record<string, unknown>)[q] = p0[q] ?? REST[q]; const { sk, bones: B } = this, k = sk === ADULT ? 1 : this.k, [S, El, W, D, P, a, b, c, pole, rd, rp, fd, pn, tm] = this.A, bot = sk === ROBOT;
    this.root.makeRotationFromEuler(E.set(0, p.yaw, 0)); this.root.scale(X.setScalar(p.s)); this.root.setPosition(...p.at); if (p.tip[0] || p.tip[1]) this.root.multiply(F0.makeRotationFromEuler(E.set(p.tip[0], 0, p.tip[1])));
    about(B[0], sk.hips, p.hipR, [p.hip[0] * k, p.hip[1] * k, p.hip[2] * k]); about(B[1], sk.chest, p.chest).premultiply(B[0]); about(B[2], sk.head, p.head).premultiply(B[1]);
    for (const m of [1, -1]) {
      const i = m === 1 ? J.uaL : J.uaR, h = m === 1 ? p.hL : p.hR, e = m === 1 ? p.eL : p.eR, f = m === 1 ? p.fL : p.fR, q = m === 1 ? p.pL : p.pR; S.set(sk.sho[0] * m, sk.sho[1], sk.sho[2]).applyMatrix4(B[1]); a.set(sk.sho[0] * m, sk.sho[1], sk.sho[2]); b.set(sk.elb[0] * m, sk.elb[1], sk.elb[2]); c.set(sk.wri[0] * m, sk.wri[1], sk.wri[2]);
      const u = a.distanceTo(b), l = b.distanceTo(c); W.set(h[0] * k, h[1] * k, h[2] * k); D.copy(W).sub(S); const d = Math.min(D.length(), (u + l) * 0.9985); D.normalize(); W.copy(S).addScaledVector(D, d); pole.set(e[0], e[1], e[2]); pole.addScaledVector(D, -pole.dot(D)).normalize(); const x = (u * u - l * l + d * d) / (2 * d), y = Math.sqrt(Math.max(0, u * u - x * x)); El.copy(S).addScaledVector(D, x).addScaledVector(pole, y);
      rd.copy(b).sub(a); rp.set(0, 0, -1); limb(B[i], a, rd, rp, S, P.copy(El).sub(S), pole); limb(B[i + 1], b, rd, rp, El, P.copy(W).sub(El), pole);
      if (f[0] || f[1] || f[2]) { fd.set(f[0], f[1], f[2]); tm.copy(rd).normalize(); rp.set(tm.y * m, -tm.x * m, 0); pn.set(q[0], q[1], q[2]); if (pn.lengthSq() < 0.01) pn.set(-m, 0, 0); limb(B[i + 2], c, rd, rp, W, fd, pn); } else { B[i + 2].copy(B[i + 1]); }
      const g = m === 1 ? J.thL : J.thR, an = m === 1 ? p.aL : p.aR, kp = m === 1 ? p.kL : p.kR, tp = m === 1 ? p.tL : p.tR, ty = m === 1 ? p.yL : p.yR; a.set(sk.leg[0] * m, sk.leg[1], sk.leg[2]); b.set(sk.kne[0] * m, sk.kne[1], sk.kne[2]); c.set(sk.ank[0] * m, sk.ank[1], sk.ank[2]); S.copy(a).applyMatrix4(B[0]); const lk = bot ? 0.36 / 0.885 : k; W.set(an[0] * (bot ? 0.82 : k), (an[1] - 0.085) * lk + sk.ank[1], an[2] * lk + sk.ank[2] * 0);
      const u2 = a.distanceTo(b), l2 = b.distanceTo(c); D.copy(W).sub(S); const d2 = Math.min(D.length(), (u2 + l2) * 0.999); D.normalize(); W.copy(S).addScaledVector(D, d2); pole.set(kp[0], kp[1], kp[2]); pole.addScaledVector(D, -pole.dot(D)).normalize(); const x2 = (u2 * u2 - l2 * l2 + d2 * d2) / (2 * d2), y2 = Math.sqrt(Math.max(0, u2 * u2 - x2 * x2)); El.copy(S).addScaledVector(D, x2).addScaledVector(pole, y2);
      rd.copy(b).sub(a); rp.set(0, 0, 1); limb(B[g], a, rd, rp, S, P.copy(El).sub(S), pole); rd.copy(c).sub(b); limb(B[g + 1], b, rd, rp, El, P.copy(W).sub(El), pole); B[g + 2].makeRotationFromEuler(E.set(-tp, ty, 0)); X.copy(c).applyMatrix4(B[g + 2]); B[g + 2].setPosition(W.x - X.x, W.y - X.y, W.z - X.z);
    }
    for (const q of B) q.premultiply(this.root); return B;
  }
  /** the middle of a palm in the world: x thumb, y fingers, z out of the palm */
  grip(side: "L" | "R", o = m4()) { const m = side === "L" ? 1 : -1, { sk } = this, ax = (sk.wri[0] - sk.elb[0]), ay = sk.wri[1] - sk.elb[1], l = Math.hypot(ax, ay), dx = (ax / l) * m, dy = ay / l, h = sk.hand; o.makeBasis(X.set(0, 0, m === 1 ? 1 : 1), Y.set(dx, dy, 0), Zz.set(dy * m, -dx * m, 0)); o.setPosition(sk.wri[0] * m + dx * h * 0.45 + dy * m * h * 0.2, sk.wri[1] + dy * h * 0.45 - dx * m * h * 0.2, sk.wri[2] + 0.02); return o.premultiply(this.bones[side === "L" ? J.haL : J.haR]); }
  /** a point on top of the sleeve, a hand's width behind the wrist */
  sleeve(side: "L" | "R"): V3 { const m = side === "L" ? 1 : -1, { sk } = this, k = 0.78, p = new THREE.Vector3((sk.elb[0] + (sk.wri[0] - sk.elb[0]) * k) * m, sk.elb[1] + (sk.wri[1] - sk.elb[1]) * k, sk.wri[2]).applyMatrix4(this.bones[side === "L" ? J.faL : J.faR]); return [p.x, p.y + 0.047, p.z]; }
  headAt(o = m4()) { return o.makeTranslation(...this.sk.headAt).premultiply(this.bones[J.head]); }
}
// ── ready-made movement ──
const S = Math.sin, C = Math.cos;
/** one full cycle = two steps; stride 1.35 m at 1, feet never slide if phase = distance / (1.35 * size * k) */
export function walk(ph: number, k = 1, o: Pose = {}): Pose { const t = ph * Math.PI * 2, L = 0.34 * k, foot = (q: number): [number, number, number] => { const u = ((q % 1) + 1) % 1; if (u < 0.56) { const s = u / 0.56; return [L * (1 - 2 * s), 0, s > 0.78 ? -(s - 0.78) * 2.4 : (1 - Math.min(1, s * 6)) * 0.32]; } const s = (u - 0.56) / 0.44, e = s * s * (3 - 2 * s); return [-L + 2 * L * e, Math.sin(s * Math.PI) * 0.1 * (0.6 + 0.5 * k), s < 0.45 ? -0.53 * (1 - s) : 0.32 * ((s - 0.45) / 0.55)]; }, a = foot(ph), b = foot(ph + 0.5), up = (q: number[]) => 0.085 + q[1] + (q[2] < 0 ? -q[2] * 0.085 : 0);
  return { hip: [0.012 * S(t), -0.028 * k + 0.016 * C(2 * t), 0], hipR: [0.03 * k, -0.1 * k * S(t + 0.4), 0.025 * S(t)], chest: [0.05 * k, 0.17 * k * S(t + 0.4), -0.02 * S(t)], head: [-0.05 * k, -0.07 * k * S(t + 0.4), 0], aL: [0.085, up(a), a[0]], aR: [-0.085, up(b), b[0]], tL: a[2], tR: b[2], yL: 0.06, yR: -0.06, hL: [0.24, 0.885 + 0.05 * Math.abs(S(t)) * k, 0.03 - 0.23 * k * C(t + 0.3)], hR: [-0.24, 0.885 + 0.05 * Math.abs(S(t)) * k, 0.03 + 0.23 * k * C(t + 0.3)], ...o }; }
export function run(ph: number, o: Pose = {}): Pose { const w = walk(ph, 1.5), t = ph * Math.PI * 2; return { ...w, hip: [0, -0.06 + 0.04 * C(2 * t), 0], tip: [0.13, 0], hL: [0.2, 1.07 + 0.09 * C(t), 0.12 - 0.3 * C(t)], hR: [-0.2, 1.07 - 0.09 * C(t), 0.12 + 0.3 * C(t)], ...o }; }
/** breathing, small shifts of weight; every person differs by seed */
export function idle(f: number, seed = 0, o: Pose = {}): Pose { const a = f * 0.021 + seed * 5.1, b = f * 0.0083 + seed * 2.7, w = S(b) * 0.028; return { hip: [w, -0.012 - 0.004 * S(a), 0], hipR: [0, 0.06 * S(b * 1.3 + 1), 0.02 * S(b)], chest: [0.02 + 0.014 * S(a), 0.08 * S(b * 0.9 + 2), -0.02 * S(b)], head: [0.03 * S(a * 0.7 + 1), 0.16 * S(b * 1.7 + seed), 0.03 * S(b * 1.1)], hL: [0.245, 0.865 + 0.006 * S(a), 0.06 + 0.02 * S(b)], hR: [-0.245, 0.865 + 0.006 * S(a + 1), 0.06 - 0.02 * S(b)], blink: blink(f, seed), ...o }; }
/** eyes close for a moment every few seconds */
export const blink = (f: number, seed = 0) => { const p = 190 + 60 * S(seed * 9.7), t = ((f + seed * 83) % p + p) % p; return t < 5 ? t / 5 : t < 8 ? 1 : t < 15 ? 1 - (t - 8) / 7 : 0; };
export const sit = (h: number, o: Pose = {}): Pose => ({ hip: [0, h - 0.9, 0], hipR: [0, 0, 0], chest: [0.05, 0, 0], aL: [0.12, 0.085, 0.43], aR: [-0.12, 0.085, 0.43], hL: [0.14, h + 0.12, 0.33], hR: [-0.14, h + 0.12, 0.33], fL: [-0.2, -0.3, 1], fR: [0.2, -0.3, 1], pL: [0, -1, 0], pR: [0, -1, 0], ...o });
/** talking: jaw follows a made-up rhythm */
export const talk = (f: number, seed = 0) => Math.max(0, S(f * 0.31 + seed) * 0.5 + S(f * 0.53 + seed * 2) * 0.5) * 0.7;
