/** The two mornings at the wall: the same three people, the same three keys, the same steps. */
import { MAYOR, NELL } from "../cast";
import { sw, WALL, type SwitchRoom } from "../sets/switch";
import { DEVBELT, dev, e, face, idle, inHand, K, lerp, loc, mix, mixP, PI, type Pose, pulse, type Stage, stand, stroll, THREE, type Things, tip, type V3 } from "./kit";
export const E90 = PI / 2, W90 = 1.5 * PI; void DEVBELT; void face; void loc; void stand;
export const hole = (k: number, out = 0): V3 => sw(WALL.x - 0.05 - out, WALL.hole[k][0], WALL.hole[k][1]);
/** where they start and where they stand at the wall: mayor, Dev, Nell */
export const FAR: V3[] = [sw(1.18, 0, -0.98), sw(1.18, 0, 1.0), sw(1.02, 0, 0.0)], NEAR: V3[] = [sw(2.18, 0, -0.98), sw(2.18, 0, 1.0), sw(2.12, 0, 0.06)];
/** the low view from the foot of the wall, then along it: a = first frame of the low view, m, d = the two turns */
export const LOW = (a: number, m: number, d: number) => [
  K(a, sw(2.84, 0.36, -0.22), sw(0.6, 1.52, 0.0), 54), K(a + 50, sw(2.86, 0.46, 0.08), sw(0.6, 1.52, 0.0), 53), K(a + 78, sw(2.84, 0.98, -0.42), sw(1.1, 1.58, -0.12), 52),
  K(m - 8, sw(2.50, 1.50, -2.05), sw(2.90, 1.20, -0.55), 34), K(m + 36, sw(2.52, 1.45, -1.86), sw(2.90, 1.19, -0.60), 32), K(d - 12, sw(2.50, 1.44, -0.12), sw(2.90, 1.19, 0.98), 34), K(d + 34, sw(2.52, 1.40, -0.02), sw(2.90, 1.19, 0.94), 32)];
/** hand on a key: k 0 to 1, t = how far the key is turned */
const onKey = (at: V3, i: number, side: "L" | "R", k: number, t: number, sc = 1): Pose => { const h = tip(at, E90, hole(i, 0.085), { back: 0.150, sc }), m = side === "L" ? 1 : -1, r: V3 = [0.23 * m, 0.92, 0.12], a = t * 1.25, p: V3 = [Math.sin(a) * -0.9 * m, -Math.cos(a), 0]; const q = mix(r, h, k); return side === "L" ? { hL: q, fL: [-0.1 * k, 0.1 * k, 1], pL: mix([-0.6, -0.8, 0], p, k) } : { hR: q, fR: [0.1 * k, 0.1 * k, 1], pR: mix([0.6, -0.8, 0], p, k) }; };
export const POCKETS: Pose = { hL: [0.166, 0.93, 0.028], hR: [-0.166, 0.93, 0.028], fL: [-0.26, -1, -0.04], fR: [0.26, -1, -0.04] };
export interface Trio { go: number; m: number; d: number; mo?: Pose; mk?: number; dO?: Pose; dk?: number; nell?: Pose; nk?: number; nMove?: boolean }
export function trio(f: number, s: Stage, T: Things, R: SwitchRoom, o: Trio) {
  const st = (i: number): Pose => { const p = stroll(f, FAR[i], NEAR[i], o.go + i * 7, 0.0155); return { ...p, yaw: E90 }; }, tm = e(f, o.m, o.m + 24), td = e(f, o.d, o.d + 24); R.key = [{ at: 2, turn: tm * E90 }, { at: 2, turn: td * E90 }, { at: 2, turn: 0 }];
  const km = pulse(f, o.m - 40, o.m + 66, 32, 30), kd = pulse(f, o.d - 40, o.d + 70, 32, 34); let m = st(0), d = st(1), n = st(2); m = { ...m, ...onKey(NEAR[0], 0, "R", km, tm, 1.08), head: [0.12 * km, 0, 0], brow: 0.35, smile: 0.0, chest: [0.04 + 0.08 * km, 0, 0] }; d = { ...d, ...onKey(NEAR[1], 1, "L", kd, td), head: [0.16 * kd, 0, 0], brow: 0.4, smile: 0.05, chest: [0.04 + 0.08 * kd, 0, 0] };
  if (o.mo) m = mixP(m, { ...m, ...o.mo }, o.mk ?? 1); if (o.dO) d = mixP(d, { ...d, ...o.dO }, o.dk ?? 1); if (o.nell) n = mixP(n, { ...n, ...o.nell }, o.nk ?? 1); s.people.add(MAYOR, m); dev(s, T, d); return s.people.add(NELL, n); }
/** Nell's hand on the third key; out = pulled this far */
export const nellKey = (out: number, at: V3 = NEAR[2]): Pose => { const q = loc(at, E90, hole(2, 0.095 + out)), h: V3 = [q[0] - 0.018, q[1] - 0.036, q[2] - 0.145]; return { hR: h, fR: [0.12, 0.25, 1], pR: [0.1, -1, 0.2], hL: [0.166, 0.93, 0.028], fL: [-0.26, -1, -0.04] }; };
/** a key as it sits in its hole, pulled out by so much */
export const keyM = (i: number, out: number, turn = 0) => new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0, 0, PI / 2)).multiply(new THREE.Matrix4().makeRotationY(PI / 2 + turn)).setPosition(...sw(WALL.x - 0.115 - out, WALL.hole[i][0], WALL.hole[i][1]));
/** from one place and turn to another */
export const blendM = (A: THREE.Matrix4, B: THREE.Matrix4, k: number) => { const p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p2 = new THREE.Vector3(), q2 = new THREE.Quaternion(); A.decompose(p, q, s); B.decompose(p2, q2, s); return new THREE.Matrix4().compose(p.lerp(p2, k), q.slerp(q2, k), new THREE.Vector3(1, 1, 1)); };
export { idle, inHand, lerp };
