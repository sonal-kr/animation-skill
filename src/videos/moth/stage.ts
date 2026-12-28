/** Everything the film owns. One world, one camera path from the first frame to the last. Every frame starts from nothing, so any frame can be drawn alone. */
import * as THREE from "three";
import { MOTH, MOTH_HOT, RED, WARM, WARM_HOT } from "./palette";
import type { Glow, Lens, World } from "./three/engine";
import { Mirror } from "./three/engine";
import { clamp01, G, HERE, lerp, loaded, OUT, ROW, ss, wob, type V3 } from "./three/kit";
import { Air, keyMood, moodAt, type Mood } from "./three/mood";
import { Moths, type MothPose } from "./three/moth";
import { People } from "./three/people";
import { Cards, Rain } from "./three/fx";
import { AT, SEA } from "./sets/world";

// ── the one camera path ──
export type Anchor = (f: number) => THREE.Matrix4;
export interface Key { f: number; v: number[]; on?: Anchor }
export interface KeyOpt { /** focus distance and strength of the lens blur */ fo?: number; ap?: number; roll?: number; on?: Anchor }
/** camera at p looking at l, metres of the world (or of `on`, a thing that moves) */
export const K = (f: number, p: V3, l: V3, fov = 34, o: KeyOpt = {}): Key => ({ f, v: [...p, ...l, fov, o.fo ?? 0, o.ap ?? 0, o.roll ?? 0], on: o.on });
/** the camera dives into one light and comes out of another; f = the frame in the middle */
export interface Portal { f: number; a: V3 | ((f: number) => V3); /** where one comes out looking; only needed with rev = backing out of that light */ b?: V3 | ((f: number) => V3); rev?: boolean; /** metres of run-up on the far side */ back?: number; c?: "moth" | "warm" | "red" | "dark"; /** frames in and out */ i?: number; o?: number; /** colour on the far side */ c2?: Portal["c"] }
export interface Shot { n: number; a: number; b: number; keys?: Key[]; draw: (f: number, s: Stage) => void }
const TINT = { moth: [MOTH, MOTH_HOT, 1], warm: [WARM, WARM_HOT, 0.8], red: [RED, "#FFC0A0", 0.7], dark: ["#0A1430", "#5A78B8", 0.25] } as const;
const v3 = (q: V3 | ((f: number) => V3), f: number) => (typeof q === "function" ? q(f) : q);
/** adds yaw, pitch and log distance of the look to a key's numbers */
const turnsOf = (v: number[]) => { const o = v.slice(0, 10), x = v[3] - v[0], y = v[4] - v[1], z = v[5] - v[2], L = Math.hypot(x, y, z) || 1e-6; o.push(Math.atan2(x, z), Math.asin(y / L), Math.log(L)); return o; };
const unwrap = (V: (number[] | null)[]) => { const t = Math.PI * 2, fix = (r: number, i: number) => { const v = V[i]; if (v) v[10] = r + ((((v[10] - r + Math.PI) % t) + t) % t) - Math.PI; }; fix(V[1]![10], 2); fix(V[1]![10], 0); fix(V[2]![10], 3); };
export class Path {
  private seg: { a: number; b: number; K: Key[] }[] = []; private t = new THREE.Vector3();
  constructor(keys: Key[], readonly portals: Portal[]) { const P = [...portals].sort((x, y) => x.f - y.f); this.portals = P; const cut = [-1e9, ...P.map((p) => p.f), 1e9], S = [...keys].sort((x, y) => x.f - y.f); for (let i = 0; i + 1 < cut.length; i++) this.seg.push({ a: cut[i], b: cut[i + 1], K: S.filter((k) => k.f >= cut[i] && k.f < cut[i + 1]) }); for (const s of this.seg) if (!s.K.length) throw new Error(`no camera keys between ${s.a} and ${s.b}`); }
  private val(k: Key, f: number): number[] { if (!k.on) return k.v; const M = k.on(f), v = k.v.slice(); for (const o of [0, 3]) { this.t.set(v[o], v[o + 1], v[o + 2]).applyMatrix4(M); v[o] = this.t.x; v[o + 1] = this.t.y; v[o + 2] = this.t.z; } return v; }
  segOf(f: number) { return this.seg.findIndex((s) => f >= s.a && f < s.b); }
  /** position and speed are continuous; corners never overshoot */
  at(f: number): number[] {
    const S = this.seg[this.segOf(f)].K, n = S.length; let r: number[]; if (n === 1 || f <= S[0].f) r = this.val(S[0], f); else if (f >= S[n - 1].f) r = this.val(S[n - 1], f); else {
      let i = 0; while (f > S[i + 1].f) i++; const V = [i - 1, i, i + 1, i + 2].map((j) => (j >= 0 && j < n ? turnsOf(this.val(S[j], f)) : null)); unwrap(V); const a = V[1]!, b = V[2]!, h = S[i + 1].f - S[i].f, t = (f - S[i].f) / h, t2 = t * t, t3 = t2 * t;
      const tan = (p: number[] | null, q: number[], s: number[] | null, fp: number, fq: number, fs: number, d: number) => { if (!p || !s) { const o = (p ? q[d] - p[d] : s![d] - q[d]) / (p ? fq - fp : fs - fq); return o * 0.35; } const s0 = (q[d] - p[d]) / (fq - fp), s1 = (s[d] - q[d]) / (fs - fq); if (s0 * s1 <= 0) return 0; const m = (s0 * (fs - fq) + s1 * (fq - fp)) / (fs - fp); return Math.sign(m) * Math.min(Math.abs(m), 2.6 * Math.min(Math.abs(s0), Math.abs(s1))); };
      const f0 = S[i - 1]?.f ?? 0, f1 = S[i].f, f2 = S[i + 1].f, f3 = S[i + 2]?.f ?? 0; r = a.map((_, d) => (2 * t3 - 3 * t2 + 1) * a[d] + (t3 - 2 * t2 + t) * h * tan(V[0], a, b, f0, f1, f2, d) + (-2 * t3 + 3 * t2) * b[d] + (t3 - t2) * h * tan(a, b, V[3], f1, f2, f3, d));
      // far apart targets: turn the head evenly instead of sliding the point one looks at
      const w = ss(Math.hypot(a[3] - b[3], a[4] - b[4], a[5] - b[5]) / Math.min(Math.exp(a[12]), Math.exp(b[12])), 0.25, 0.8); if (w > 0) { const D = Math.exp(r[12]), c = Math.cos(r[11]), L = [r[0] + Math.sin(r[10]) * c * D, r[1] + Math.sin(r[11]) * D, r[2] + Math.cos(r[10]) * c * D]; for (let q = 0; q < 3; q++) r[3 + q] = lerp(r[3 + q], L[q], w); } }
    r = r.slice(); const w = this.wire(f); if (w && w.side === "b" && !w.p.rev) { const l = [r[3] - r[0], r[4] - r[1], r[5] - r[2]], L = Math.hypot(...l), d = ((w.p.back ?? 2.2) * w.k * w.k) / L; for (let q = 0; q < 3; q++) r[q] -= l[q] * d; } else if (w) { const L = v3(w.side === "a" ? w.p.a : w.p.b!, f), k = w.k, e = k * k * k * 0.985, g = Math.min(1, k * 1.5), g2 = g * g * (3 - 2 * g); for (let d = 0; d < 3; d++) { r[d] = lerp(r[d], L[d], e); r[3 + d] = lerp(r[3 + d], L[d], g2); } if (e > 0.9) { /* never look at the point one stands in */ const l = Math.hypot(r[3] - r[0], r[4] - r[1], r[5] - r[2]); if (l < 0.004) r[5] += 0.004; } r[8] *= 1 - g2; } return r;
  }
  /** how deep in a passage: k 0 to 1 at its middle */
  wire(f: number) { for (const p of this.portals) { const i = p.i ?? 26, o = p.o ?? 30; if (f >= p.f - i && f < p.f) return { p, side: "a" as const, k: (f - p.f + i) / i }; if (f >= p.f && f < p.f + o) return { p, side: "b" as const, k: 1 - (f - p.f) / o }; } return null; }
}
// ── places ──
export interface PlaceAir { amb: string; k: number; /** share of daylight and of mirror light that gets in */ sky?: number; gloss?: number; exp?: number; haze?: number; sat?: number; vig?: number; con?: number; ao?: number; bloom?: number }
export interface Place { root: THREE.Object3D; /** inner box in the world: inside it the room's own air counts */ lo: V3; hi: V3; /** shown when the camera is closer than this to the box */ near: number; air?: (f: number, s: Stage) => PlaceAir; /** the set's own standard state, before the shot changes it */ reset?: (f: number, s: Stage) => void; done?: (f: number, s: Stage) => void; /** shiny floor height */ mir?: number; soft?: number }
export class Stage implements World {
  scene = new THREE.Scene(); camera = new THREE.PerspectiveCamera(34, 16 / 9, 0.05, 6000); mirror = new Mirror(); air: Air; people = new People(); steam = new Cards(900, false); lights = new Cards(1600, true); rain = new Rain(); moths = new Moths(6); glows: Glow[] = []; prev: THREE.Matrix4 | null = null; look = new THREE.Vector3(); eye = new THREE.Vector3();
  points: THREE.PointLight[] = []; key = new THREE.PointLight("#fff", 0, 0, 1.7); spot = new THREE.SpotLight("#fff", 0, 0, 0.7, 0.6, 1.5); private pn = 0; hour = 6; mood: Mood; /** look tests: another camera */ force: number[] | null = null; path: Path; f = 0; inside = 0; here: Place | null = null; /** half width of the area with crisp sun shadows, and its middle */ sharp = 14; sharpAt: V3 | null = null;
  lens: Lens = { focus: 0, aperture: 0, bloom: 1, exposure: 1, fade: 0, vignette: 0.4, saturation: 1.1, ao: 0.35, aoK: 0.85, lift: new THREE.Color(0, 0.003, 0.012), contrast: 0.22, haze: 0.5, shutter: 0.5, wire: null };
  places = new Map<string, Place>(); tune: Partial<PlaceAir> & { fade?: number; shutter?: number; wet?: number; rain?: number; sun?: number; hemi?: number; flash?: number; win?: number; fog?: number } = {}; private cam = { p: new THREE.PerspectiveCamera(34, 16 / 9, 0.05, 6000) };
  constructor(r: THREE.WebGLRenderer, readonly shots: Shot[], portals: Portal[], readonly clock: (f: number) => number, private makers: Record<string, (s: Stage) => Place>) {
    const { scene } = this; this.air = new Air(r, scene); this.mood = moodAt(6); this.path = new Path(shots.flatMap((s) => s.keys ?? []), portals); for (let i = 0; i < 5; i++) { const p = new THREE.PointLight("#fff", 0, 0, 1.7); this.points.push(p); scene.add(p); }
    const k = this.key; k.castShadow = true; k.shadow.mapSize.set(1024, 1024); k.shadow.bias = -0.0012; k.shadow.normalBias = 0.03; k.shadow.camera.near = 0.08; k.shadow.camera.far = 26; k.shadow.radius = 4; const s = this.spot; s.castShadow = true; s.shadow.mapSize.set(1536, 1536); s.shadow.bias = -0.0005; s.shadow.normalBias = 0.025; s.shadow.camera.near = 0.15; s.shadow.camera.far = 34; s.shadow.radius = 3;
    scene.add(k, s, s.target, this.people.group, this.steam.m, this.lights.m, this.rain.m, this.moths.root); this.mirror.hide = [this.rain.m];
  }
  place<T extends Place>(n: string): T { let p = this.places.get(n); if (!p) { p = this.makers[n](this); this.places.set(n, p); this.scene.add(p.root); p.root.updateMatrixWorld(true); } return p as T; }
  /** true if the camera is so close that the place must be there */
  private wants(n: string, eye: THREE.Vector3): Place | null { const m = BOX[n]; if (m && !this.places.has(n)) { if (dist(eye, m.lo, m.hi) > m.near) return null; } const p = this.place(n); return dist(eye, p.lo, p.hi) <= p.near ? p : null; }
  shotAt(f: number) { return this.shots.find((q) => f >= q.a && f < q.b) ?? (f < this.shots[0].a ? this.shots[0] : this.shots[this.shots.length - 1]); }
  async prepare(f: number) { this.update(f); (globalThis as unknown as { note?: (t: string) => void }).note?.("updated " + f); await loaded(); }
  private place3(c: THREE.PerspectiveCamera, f: number) { const c0 = this.force ?? this.path.at(f), d = Math.hypot(c0[3] - c0[0], c0[4] - c0[1], c0[5] - c0[2]), h = Math.min(0.0022 * d, 0.03) * (this.path.wire(f) ? 0.3 : 1); c.position.set(c0[0] + wob(f, 1) * h, c0[1] + wob(f, 2, 310) * h, c0[2] + wob(f, 5, 290) * h); const l = new THREE.Vector3(c0[3] + wob(f, 3, 280) * h, c0[4] + wob(f, 4, 330) * h, c0[5]); c.up.set(0, 1, 0); c.lookAt(l); if (c0[9]) c.rotateZ(c0[9]); c.fov = c0[6]; c.near = Math.max(0.02, Math.min(0.4, d * 0.05)); c.far = Math.min(6000, 9000); c.aspect = 16 / 9; c.updateProjectionMatrix(); c.updateMatrixWorld(true); return { l, c0, d }; }
  update(f: number) {
    this.f = f; const { camera, lens, path } = this, shot = this.shotAt(f); this.hour = this.clock(f); this.mood = moodAt(this.hour); this.tune = {}; this.pn = 0; for (const p of this.points) p.intensity = 0; this.key.intensity = this.spot.intensity = 0; this.key.distance = 0; this.people.begin(); this.steam.begin(); this.lights.begin(); this.moths.begin(); this.glows = []; this.rain.set(0); G.uWet.value = 0; this.sharp = 14; this.sharpAt = null; ROW.uRowK.value = 0; ROW.uRowL.value.forEach((v) => v.set(1, 0));
    // camera now and one frame ago
    const now = this.place3(camera, f); this.look.copy(now.l); this.eye.copy(camera.position); const c0 = now.c0; if (!this.force && path.segOf(f) === path.segOf(f - 1) && f > 0) { this.place3(this.cam.p, f - 1); this.prev = this.cam.p.projectionMatrix.clone().multiply(this.cam.p.matrixWorldInverse); } else this.prev = null;
    // places round the camera
    let best: Place | null = null, bw = 0; const live: Place[] = []; for (const n of Object.keys(this.makers)) { const p = this.wants(n, this.eye); const q = this.places.get(n); if (q) q.root.visible = !!p; if (!p) continue; live.push(p); p.reset?.(f, this); if (p.air) { const w = 1 - clamp01(dist(this.eye, p.lo, p.hi) / (p.soft ?? 2.5)); if (w > bw) { bw = w; best = p; } } } this.here = best; this.inside = bw * bw * (3 - 2 * bw);
    shot.draw(f, this); for (const p of live) p.done?.(f, this);
    // air
    const m = this.mood, t = this.tune, A = best?.air?.(f, this), w = this.inside, mixN = (a: number, b: number | undefined) => (b === undefined ? a : lerp(a, b, w)); const wet = t.wet ?? 0; G.uWet.value = wet; if (t.rain) this.rain.set(t.rain); const at: V3 = this.sharpAt ?? [this.look.x, this.look.y, this.look.z]; this.air.set(t.win === undefined ? m : { ...m, win: t.win }, f, at, this.sharp, { flash: t.flash, drift: this.hour * 0.09, env: keyMood(this.hour) }); this.air.sun.intensity *= t.sun ?? 1; this.air.hemi.intensity *= t.hemi ?? 1; if (t.fog !== undefined) this.air.fog.density = t.fog;
    if (A) { const c = new THREE.Color(A.amb).multiplyScalar(A.k); HERE.amb.value.setRGB(0, 0, 0).lerp(c, w); HERE.sky.value.set(lerp(1, A.sky ?? 0.1, w), lerp(1, A.gloss ?? A.sky ?? 0.1, w)); } else { HERE.amb.value.setRGB(0, 0, 0); HERE.sky.value.set(1, 1); } OUT.sky.value.set(1, 1);
    lens.exposure = mixN(m.exp, A?.exp) * (t.exp ?? 1); lens.saturation = mixN(m.sat, A?.sat) * (t.sat ?? 1); lens.vignette = mixN(m.vig, A?.vig) + (t.vig ?? 0); lens.contrast = mixN(m.con, A?.con); lens.haze = mixN(0.45, A?.haze) * (t.haze ?? 1); lens.ao = mixN(0.55, A?.ao ?? 0.32); lens.aoK = 0.85; lens.bloom = mixN(1, A?.bloom) * (t.bloom ?? 1); lens.lift.set(m.lift).multiplyScalar(1 - 0.5 * w); lens.fade = t.fade ?? 0; lens.shutter = t.shutter ?? 0.55; lens.focus = c0[8] > 0.003 ? (c0[7] > 0 ? c0[7] : now.d) : 0; lens.aperture = c0[8];
    // mirror: wet street, polished floor or the sea, whichever is below us
    const my = best?.mir !== undefined && w > 0.5 ? best.mir : wet > 0.02 && this.eye.x > -5 && this.eye.x < 5 && this.eye.z > -10 && this.eye.z < 150 && this.eye.y < 14 ? 0 : SEA; this.mirror.on = this.eye.y > my + 0.05 && this.eye.y > -50 && !(best && w > 0.5 && best.mir === undefined); this.mirror.y = my;
    // passage
    const W = this.force ? null : path.wire(f); if (W) { const c = W.side === "b" ? W.p.c2 ?? W.p.c ?? "moth" : W.p.c ?? "moth", [a, b, k] = TINT[c], fwd = W.side === "b" && !W.p.rev, e = W.k, dt = f - W.p.f; let x = 0, y = 0; if (!fwd) { const q = new THREE.Vector3(...v3(W.side === "a" ? W.p.a : W.p.b!, f)).project(camera), u = 1 - clamp01((e - 0.35) / 0.5); if (Math.abs(q.x) < 1.6 && Math.abs(q.y) < 1.6 && q.z < 1) { x = q.x * u; y = q.y * u; } } lens.wire = { r: (fwd ? Math.pow(1 - e, 1.7) : Math.pow(e, 2.6)) * 2.7, x, y, out: fwd, t: (fwd ? 1 : -1) * Math.pow(Math.abs(dt), 1.12) * 0.42, c: new THREE.Color(a).multiplyScalar(k), hot: new THREE.Color(b).multiplyScalar(k * 1.2) }; } else lens.wire = null;
    this.people.done(); this.steam.done(); this.lights.done(); this.key.shadow.autoUpdate = this.key.intensity > 0; this.spot.shadow.autoUpdate = this.spot.intensity > 0; for (const l of [this.key, this.spot]) if (!l.shadow.map) l.shadow.needsUpdate = true;
  }
  /** a small lamp without shadow; r = how far it reaches */
  lamp(p: V3, k: number, c = WARM, r = 14) { const l = this.points[this.pn++ % this.points.length]; l.position.set(...p); l.intensity = k; l.color.set(c); l.distance = r; }
  /** the one lamp that throws shadows all round */
  keyAt(p: V3, k: number, c = MOTH, r = 24) { const l = this.key; l.position.set(...p); l.intensity = k; l.color.set(c); l.distance = r; }
  spotAt(p: V3, t: V3, k: number, c = WARM_HOT, angle = 0.6, soft = 0.6) { const s = this.spot; s.position.set(...p); s.target.position.set(...t); s.target.updateMatrixWorld(); s.intensity = k; s.color.set(c); s.angle = angle; s.penumbra = soft; }
  /** haze round a light */
  glow(p: V3, k: number, c: string | THREE.Color = WARM) { if (this.glows.length < 24 && k > 0.001) this.glows.push({ p: new THREE.Vector3(...p), c: new THREE.Color(c as string), k }); }
  /** soft shine drawn on top */
  shine(p: V3, s: number | [number, number], a: number, c: string = WARM, k = 1) { this.lights.put(p, s, a, c, k); }
  /** Moth: wings, its light on the things around it, and its haze */
  moth(p: V3, size: number, o: MothPose & { /** light on the room, haze */ light?: number; haze?: number; shadow?: boolean; reach?: number }) { this.moths.put(p, size, this.f, o, this.eye); const k = o.k * (1 - 0.72 * (o.spark ?? 0)); if (o.light) { if (o.shadow) this.keyAt(p, o.light * k, MOTH, o.reach ?? 24); else this.lamp(p, o.light * k, MOTH, o.reach ?? 10); } this.glow(p, (o.haze ?? 0.6) * k, MOTH); }
}
const dist = (e: THREE.Vector3, lo: V3, hi: V3) => Math.hypot(Math.max(lo[0] - e.x, 0, e.x - hi[0]), Math.max(lo[1] - e.y, 0, e.y - hi[1]), Math.max(lo[2] - e.z, 0, e.z - hi[2]));
/** where places are, known before they are built */
export const BOX: Record<string, { lo: V3; hi: V3; near: number }> = {};
export const box = (n: string, lo: V3, hi: V3, near: number) => { BOX[n] = { lo, hi, near }; return BOX[n]; };
export { AT, clamp01, lerp, ss }; export type { V3 };
