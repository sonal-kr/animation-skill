/** Everything the film owns. One world and one camera from the first frame to the last. Every frame starts from nothing, so any frame can be drawn alone.
 *  A place change is a GATE: the camera flies into a surface (a phone, a cube, a window) in which the next place is already visible, or backs out of one. */
import * as THREE from "three";
import type { Glow, Lens, World } from "./three/engine";
import { Mirror } from "./three/engine";
import { clamp01, G, HERE, lerp, loaded, OUT, ss, wob, type V3 } from "./three/kit";
import { Air, gradeOf, MOODS, mixMood, type Mood, type MoodName } from "./three/mood";
import { People } from "./three/people";
import { Cards, Rain } from "./three/fx";
import { RIVER } from "./sets/world";

// ── the camera path ──
export type Anchor = (f: number) => THREE.Matrix4;
export interface Key { f: number; v: number[]; on?: Anchor }
export interface KeyOpt { /** focus distance and strength of the lens blur */ fo?: number; ap?: number; roll?: number; on?: Anchor }
/** camera at p looking at l, metres of the world (or of `on`, a thing that moves) */
export const K = (f: number, p: V3, l: V3, fov = 36, o: KeyOpt = {}): Key => ({ f, v: [...p, ...l, fov, o.fo ?? 0, o.ap ?? 0, o.roll ?? 0], on: o.on });
/** a flat window: middle, direction towards the viewer, up, height */
export interface Pane { p: V3; n: V3; up?: V3; h: number }
type PaneF = Pane | ((f: number) => Pane);
/** f = the frame on which the camera passes. a = the pane in the place one leaves, b = the same pane in the place one enters.
 *  rev = false: a is a real surface that shows the next place, the camera dives in. rev = true: the camera backs out of b, a surface in the next place that shows this one. */
export interface Gate { f: number; a: PaneF; b: PaneF; rev?: boolean; /** width / height of the pane */ asp?: number; /** 0 = rectangle, 1 = round */ round?: number; corner?: number; /** frames of the approach on the side of the pane, frames until the camera is free on the other */ i?: number; o?: number; /** colour of the pane before the next place shows in it */ c?: string; k?: number; /** colour of the edge */ rim?: string; /** the pane is a die or a cube that must fade away */ solid?: boolean; /** nothing real to dive into: the next place only fades in, with soft edges */ air?: boolean }
/** the lights go out, the camera is somewhere else when they come back */
export interface Dark { f: number; dark: number; back: number; c?: string }
export type Cut = Gate | Dark;
export interface Shot { n: number; a: number; b: number; keys?: Key[]; draw: (f: number, s: Stage) => void }
export interface Pose3 { p: THREE.Vector3; q: THREE.Quaternion; fov: number; d: number; fo: number; ap: number }
const turnsOf = (v: number[]) => { const o = v.slice(0, 10), x = v[3] - v[0], y = v[4] - v[1], z = v[5] - v[2], L = Math.hypot(x, y, z) || 1e-6; o.push(Math.atan2(x, z), Math.asin(y / L), Math.log(L)); return o; };
const unwrap = (V: (number[] | null)[]) => { const t = Math.PI * 2, fix = (r: number, i: number) => { const v = V[i]; if (v) v[10] = r + ((((v[10] - r + Math.PI) % t) + t) % t) - Math.PI; }; fix(V[1]![10], 2); fix(V[1]![10], 0); fix(V[2]![10], 3); };
const lookQ = (() => { const m = new THREE.Matrix4(); return (p: THREE.Vector3, l: THREE.Vector3, up: THREE.Vector3) => new THREE.Quaternion().setFromRotationMatrix(m.lookAt(p, l, up)); })();
const UP = new THREE.Vector3(0, 1, 0), isDark = (c: Cut): c is Dark => "dark" in c, get = (q: PaneF, f: number) => (typeof q === "function" ? q(f) : q);
const basis = (q: Pane) => { const z = new THREE.Vector3(...q.n).normalize(), y = new THREE.Vector3(...(q.up ?? [0, 1, 0])); y.addScaledVector(z, -y.dot(z)); if (y.lengthSq() < 1e-6) y.set(0, 0, -1).addScaledVector(z, z.z); y.normalize(); return new THREE.Matrix4().makeBasis(new THREE.Vector3().crossVectors(y, z), y, z).setPosition(...q.p); };
export class Path {
  private seg: { a: number; b: number; K: Key[] }[] = []; private t = new THREE.Vector3(); readonly cuts: Cut[];
  constructor(keys: Key[], cuts: Cut[]) { const P = [...cuts].sort((x, y) => x.f - y.f); this.cuts = P; const c = [-1e9, ...P.map((p) => p.f), 1e9], S = [...keys].sort((x, y) => x.f - y.f); for (let i = 0; i + 1 < c.length; i++) this.seg.push({ a: c[i], b: c[i + 1], K: S.filter((k) => k.f > c[i] && k.f <= c[i + 1]) }); for (const s of this.seg) if (!s.K.length) { console.warn(`no camera keys between ${s.a} and ${s.b}`); s.K.push(K(s.a + 1, [0, 40, 40], [0, 5, 0])); } }
  private val(k: Key, f: number): number[] { if (!k.on) return k.v; const M = k.on(f), v = k.v.slice(); for (const o of [0, 3]) { this.t.set(v[o], v[o + 1], v[o + 2]).applyMatrix4(M); v[o] = this.t.x; v[o + 1] = this.t.y; v[o + 2] = this.t.z; } return v; }
  segOf(f: number) { return this.seg.findIndex((s) => f >= s.a && f < s.b); }
  /** the keys alone; position and speed are continuous, corners never overshoot */
  private raw(g: number, f: number): Pose3 {
    const S = this.seg[g].K, n = S.length; let r: number[]; if (n === 1 || f <= S[0].f) r = this.val(S[0], f); else if (f >= S[n - 1].f) r = this.val(S[n - 1], f); else {
      let i = 0; while (f > S[i + 1].f) i++; const V = [i - 1, i, i + 1, i + 2].map((j) => (j >= 0 && j < n ? turnsOf(this.val(S[j], f)) : null)); unwrap(V); const a = V[1]!, b = V[2]!, h = S[i + 1].f - S[i].f, t = (f - S[i].f) / h, t2 = t * t, t3 = t2 * t;
      const tan = (p: number[] | null, q: number[], s: number[] | null, fp: number, fq: number, fs: number, d: number) => { if (!p || !s) { const o = (p ? q[d] - p[d] : s![d] - q[d]) / (p ? fq - fp : fs - fq); return o * 0.5; } const s0 = (q[d] - p[d]) / (fq - fp), s1 = (s[d] - q[d]) / (fs - fq); if (s0 * s1 <= 0) return 0; const m = (s0 * (fs - fq) + s1 * (fq - fp)) / (fs - fp); return Math.sign(m) * Math.min(Math.abs(m), 2.6 * Math.min(Math.abs(s0), Math.abs(s1))); };
      const f0 = S[i - 1]?.f ?? 0, f1 = S[i].f, f2 = S[i + 1].f, f3 = S[i + 2]?.f ?? 0; r = a.map((_, d) => (2 * t3 - 3 * t2 + 1) * a[d] + (t3 - 2 * t2 + t) * h * tan(V[0], a, b, f0, f1, f2, d) + (-2 * t3 + 3 * t2) * b[d] + (t3 - t2) * h * tan(a, b, V[3], f1, f2, f3, d));
      const w = ss(Math.hypot(a[3] - b[3], a[4] - b[4], a[5] - b[5]) / Math.min(Math.exp(a[12]), Math.exp(b[12])), 0.25, 0.8); if (w > 0) { const D = Math.exp(r[12]), c = Math.cos(r[11]), L = [r[0] + Math.sin(r[10]) * c * D, r[1] + Math.sin(r[11]) * D, r[2] + Math.cos(r[10]) * c * D]; for (let q = 0; q < 3; q++) r[3 + q] = lerp(r[3 + q], L[q], w); } }
    const p = new THREE.Vector3(r[0], r[1], r[2]), l = new THREE.Vector3(r[3], r[4], r[5]), d = p.distanceTo(l), h = Math.min(0.0022 * d, 0.03); p.add(this.t.set(wob(f, 1), wob(f, 2, 310), wob(f, 5, 290)).multiplyScalar(h)); l.x += wob(f, 3, 280) * h; l.y += wob(f, 4, 330) * h; const q = lookQ(p, l, UP); if (r[9]) q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), r[9])); return { p, q, fov: r[6], d, fo: r[7], ap: r[8] };
  }
  private len(g: Gate) { return { i: g.i ?? 36, o: g.o ?? 34 }; }
  /** from the pane's own side to the other side */
  map(g: Gate, f: number) { const H = get(g.rev ? g.b : g.a, f), O = get(g.rev ? g.a : g.b, f), s = O.h / H.h; return { M: basis(O).multiply(new THREE.Matrix4().makeScale(s, s, s)).multiply(basis(H).invert()), s, H }; }
  private cross(g: Gate) { const o = this.cuts.indexOf(g), other = g.rev ? o : o + 1, fov = this.raw(other, g.f).fov, H = get(g.rev ? g.b : g.a, g.f), th = Math.tan((fov * Math.PI) / 360), a = g.asp ?? 16 / 9, fit = g.round ? 0.485 : 0.5; return { fov, d0: 0.93 * H.h * Math.min(fit / th, (fit * (g.round ? 1 : a)) / (th * (16 / 9))) }; }
  /** 0 = far from the gate, 1 = in it (only on the pane's side) */
  near(g: Gate, f: number) { const t = g.rev ? f - g.f : g.f - f; return clamp01(1 - t / this.len(g).i); }
  /** camera on the pane's side, bent towards the pane */
  private hold(g: Gate, seg: number, f: number): Pose3 { const c = this.raw(seg, f), k = this.near(g, f); if (k <= 0) return c; const { fov, d0 } = this.cross(g), H = get(g.rev ? g.b : g.a, f), B = basis(H), n = new THREE.Vector3().setFromMatrixColumn(B, 2), P = new THREE.Vector3(...H.p), v = c.p.clone().sub(P), L = Math.max(v.length(), d0 * 1.02), e = Math.pow(k, 1.55) * (1 - 0.18 * (1 - k) * k * 4), e2 = ss(k, 0, 0.92); v.normalize().lerp(n, e2).normalize(); const p = P.clone().addScaledVector(v, Math.exp(lerp(Math.log(L), Math.log(d0), e))), aim = c.p.clone().add(new THREE.Vector3(0, 0, -c.d).applyQuaternion(c.q)).lerp(P, ss(k, 0, 0.55)), q1 = lookQ(p, aim, UP), q0 = c.q.clone().slerp(q1, ss(k, 0, 0.35)), qn = new THREE.Quaternion().setFromRotationMatrix(B); return { p, q: q0.slerp(qn, ss(k, 0.3, 1)), fov: lerp(c.fov, fov, e2), d: p.distanceTo(P), fo: c.fo, ap: c.ap * (1 - ss(k, 0, 0.4)) }; }
  /** camera on the far side of a gate. t = frames since the pass (negative: seen through the pane) */
  private far(g: Gate, seg: number, f: number): Pose3 {
    const idx = this.cuts.indexOf(g), hs = g.rev ? idx + 1 : idx, dir = g.rev ? -1 : 1, t = (f - g.f) * dir, { o } = this.len(g), go = (x: Pose3, M: THREE.Matrix4, s: number): Pose3 => { const m = new THREE.Matrix4().compose(x.p, x.q, new THREE.Vector3(1, 1, 1)).premultiply(M), p = new THREE.Vector3(), q = new THREE.Quaternion(), sc = new THREE.Vector3(); m.decompose(p, q, sc); return { p, q, fov: x.fov, d: x.d * s, fo: 0, ap: 0 }; };
    if (t < 0) { const { M, s } = this.map(g, f); return go(this.hold(g, hs, f), M, s); }
    const c = this.raw(seg, f); if (t >= o) return c; const { M, s } = this.map(g, g.f), x0 = go(this.hold(g, hs, g.f), M, s), x1 = go(this.hold(g, hs, g.f - dir), M, s), v = x0.p.clone().sub(x1.p), L = v.length(), lim = Math.max(1e-6, Math.min(L * 14, get(g.rev ? g.a : g.b, g.f).h * 1.5)), run = lim * (1 - Math.exp((-t * L) / lim)); const p = x0.p.clone().addScaledVector(v.normalize(), run), k = ss(t, 0, o); return { p: p.lerp(c.p, k), q: x0.q.clone().slerp(c.q, ss(t, 0, o * 0.94)), fov: lerp(x0.fov, c.fov, k), d: lerp(x0.d, c.d, k), fo: c.fo, ap: c.ap * ss(t, o * 0.5, o) };
  }
  /** the camera at frame f in piece g of the path (g may be the neighbour across a gate) */
  pose(f: number, g = this.segOf(f)): Pose3 {
    const before = this.cuts[g - 1], after = this.cuts[g]; let r: Pose3 | null = null;
    if (before && !isDark(before)) { const { i, o } = this.len(before); if (before.rev ? f < before.f + i : f < before.f + o) r = before.rev ? this.hold(before, g, Math.max(f, before.f)) : this.far(before, g, f); }
    if (after && !isDark(after)) { const { i, o } = this.len(after); if (after.rev ? f > after.f - o : f > after.f - i) { const q = after.rev ? this.far(after, g, f) : this.hold(after, g, Math.min(f, after.f)); if (r) { const k = ss(f, after.f - (after.rev ? o : i), after.f - 4); r = { p: r.p.lerp(q.p, k), q: r.q.slerp(q.q, k), fov: lerp(r.fov, q.fov, k), d: lerp(r.d, q.d, k), fo: q.fo, ap: lerp(r.ap, q.ap, k) }; } else r = q; } }
    return r ?? this.raw(g, f);
  }
  /** the gate whose pane is in the picture now, and the piece of path seen in it */
  through(f: number): { g: Gate; k: number; seg: number } | null { const s = this.segOf(f); for (const [j, seg, rev] of [[s, s + 1, false], [s - 1, s - 1, true]] as [number, number, boolean][]) { const g = this.cuts[j]; if (!g || isDark(g) || !!g.rev !== rev) continue; const k = this.near(g, f); if (k > 0.001) return { g, k, seg }; } return null; }
  fade(f: number) { let k = 0, c = ""; for (const d of this.cuts) if (isDark(d)) { const q = f < d.f ? ss(f, d.f - d.dark, d.f - 1) : 1 - ss(f, d.f, d.f + d.back); if (q > k) { k = q; c = d.c ?? ""; } } return { k, c }; }
}
// ── places ──
export interface PlaceAir { amb: string; k: number; /** share of daylight and of mirror light that gets in */ sky?: number; gloss?: number; exp?: number; haze?: number; sat?: number; vig?: number; con?: number; ao?: number; bloom?: number }
export interface Place { root: THREE.Object3D; /** inner box in the world: inside it the room's own air counts */ lo: V3; hi: V3; /** shown when the camera is closer than this to the box */ near: number; air?: (f: number, s: Stage) => PlaceAir; /** the set's own standard state, before the shot changes it */ reset?: (f: number, s: Stage) => void; done?: (f: number, s: Stage) => void; /** shiny floor height */ mir?: number; soft?: number }
const PANE_V = "varying vec2 q; void main(){ q = uv*2.-1.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }";
export class Stage implements World {
  scene = new THREE.Scene(); camera = new THREE.PerspectiveCamera(36, 16 / 9, 0.05, 6000); mirror = new Mirror(); air: Air; people = new People(); steam = new Cards(700, false); lights = new Cards(2600, true); rain = new Rain(); glows: Glow[] = []; prev: THREE.Matrix4 | null = null; look = new THREE.Vector3(); eye = new THREE.Vector3();
  points: THREE.PointLight[] = []; key = new THREE.PointLight("#fff", 0, 0, 1.7); spot = new THREE.SpotLight("#fff", 0, 0, 0.7, 0.6, 1.5); pn = 0; mood: Mood = MOODS.morning; /** look tests: another camera */ force: number[] | null = null; path: Path; f = 0; inside = 0; here: Place | null = null; /** half width of the area with crisp sun shadows, and its middle */ sharp = 16; sharpAt: V3 | null = null; /** true while the picture inside a pane is drawn */ sub = false;
  lens: Lens = { focus: 0, aperture: 0, bloom: 1, exposure: 1, fade: 0, vignette: 0.4, saturation: 1.1, ao: 0.35, aoK: 0.85, lift: new THREE.Color(0, 0.003, 0.012), contrast: 0.22, haze: 0.5, shutter: 0.5, grade: [1.06, 1.1, 0.44, 1, 0, 0, 1, 1, 1] };
  pane: THREE.Mesh; private mark: THREE.Mesh; private paneU; private subLens: Lens | null = null; private skyNow: [MoodName, MoodName, number] = ["morning", "morning", 0];
  places = new Map<string, Place>(); tune: Partial<PlaceAir> & { fade?: number; shutter?: number; wet?: number; rain?: number; sun?: number; hemi?: number; flash?: number; win?: number; fog?: number; drift?: number; near?: number } = {};
  constructor(r: THREE.WebGLRenderer, readonly shots: Shot[], cuts: Cut[], private makers: Record<string, (s: Stage) => Place>) {
    const { scene } = this; this.air = new Air(r, scene); this.path = new Path(shots.flatMap((s) => s.keys ?? []), cuts); for (let i = 0; i < 5; i++) { const p = new THREE.PointLight("#fff", 0, 0, 1.7); this.points.push(p); scene.add(p); }
    const k = this.key; k.castShadow = true; k.shadow.mapSize.set(1024, 1024); k.shadow.bias = -0.0012; k.shadow.normalBias = 0.03; k.shadow.camera.near = 0.08; k.shadow.camera.far = 26; k.shadow.radius = 4; const s = this.spot; s.castShadow = true; s.shadow.mapSize.set(1536, 1536); s.shadow.bias = -0.0005; s.shadow.normalBias = 0.025; s.shadow.camera.near = 0.15; s.shadow.camera.far = 60; s.shadow.radius = 3;
    this.paneU = { t: { value: null as THREE.Texture | null }, td: { value: null as THREE.Texture | null }, res: { value: new THREE.Vector2(1, 1) }, nf: { value: new THREE.Vector4() }, gain: { value: 1 }, show: { value: 1 }, own: { value: new THREE.Color() }, rim: { value: new THREE.Color() }, shape: { value: new THREE.Vector3(1, 0, 0) } };
    this.pane = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ uniforms: this.paneU, side: THREE.DoubleSide, vertexShader: PANE_V, fragmentShader: `varying vec2 q; uniform sampler2D t, td; uniform vec2 res; uniform vec4 nf; uniform float gain, show; uniform vec3 own, rim, shape; void main(){ vec2 p = q*vec2(shape.x,1.); float d = shape.y > .5 ? length(q)-1. : length(max(abs(p)-vec2(shape.x,1.)+shape.z,0.))-shape.z; float w = fwidth(d)+1e-4; if(d > 0.) discard; vec2 u = gl_FragCoord.xy*res; vec3 c = texture2D(t, u).rgb*gain; c = (c.r >= 0. && c.g >= 0. && c.b >= 0.) ? c : vec3(0.); c = mix(own, c, show); c += rim*smoothstep(-.05-w, -.0, d); gl_FragColor = vec4(c, 1.); float zb = texture2D(td, u).x, zs = nf.x*nf.y/(nf.y-zb*(nf.y-nf.x))*nf.z, z0 = 1./gl_FragCoord.w; zs = mix(z0, max(zs, z0), show); float n = nf.w, F = 6000.; gl_FragDepth = clamp((F/(F-n))*(1.-n/max(zs,n)), 0., .999999); }` })); this.pane.frustumCulled = false; this.pane.visible = false; this.pane.matrixAutoUpdate = false; this.pane.renderOrder = 2;
    // first the pane is only marked where nothing stands in front of it, then the other place is drawn there, with its own depth
    { const pm = this.pane.material as THREE.ShaderMaterial; pm.stencilWrite = true; pm.stencilFunc = THREE.EqualStencilFunc; pm.stencilRef = 1; pm.depthFunc = THREE.AlwaysDepth; const mm = new THREE.ShaderMaterial({ uniforms: this.paneU, side: THREE.DoubleSide, colorWrite: false, depthWrite: false, stencilWrite: true, stencilRef: 1, stencilFunc: THREE.AlwaysStencilFunc, stencilZPass: THREE.ReplaceStencilOp, vertexShader: PANE_V, fragmentShader: "varying vec2 q; uniform vec3 shape; void main(){ vec2 p = q*vec2(shape.x,1.); float d = shape.y > .5 ? length(q)-1. : length(max(abs(p)-vec2(shape.x,1.)+shape.z,0.))-shape.z; if(d > 0.) discard; gl_FragColor = vec4(1.); }" }); this.mark = new THREE.Mesh(this.pane.geometry, mm); this.mark.frustumCulled = false; this.mark.renderOrder = 1; this.mark.matrixAutoUpdate = false; this.pane.add(this.mark); }
    // what still stands in front of the opening at the last moment melts away, and the opening grows past the edges of the picture
    { const cm = new THREE.ShaderMaterial({ uniforms: { ...this.paneU, al: this.coverU.al, so: this.coverU.so }, side: THREE.DoubleSide, transparent: true, vertexShader: PANE_V, fragmentShader: `varying vec2 q; uniform sampler2D t, td; uniform vec2 res; uniform vec4 nf; uniform float gain, al, so; uniform vec3 shape; void main(){ vec2 p = q*vec2(shape.x,1.); float d = shape.y > .5 ? length(q)-1. : length(max(abs(p)-vec2(shape.x,1.)+shape.z,0.))-shape.z; if(d > 0.) discard; if(shape.y < .5) d = max(d, max(abs(p.x)-shape.x, abs(p.y)-1.)); float a = al*mix(1., smoothstep(0., -.30, d), so); vec2 u = gl_FragCoord.xy*res; vec3 c = texture2D(t, u).rgb*gain; c = (c.r >= 0. && c.g >= 0. && c.b >= 0.) ? c : vec3(0.); gl_FragColor = vec4(c, a); float zb = texture2D(td, u).x, zs = nf.x*nf.y/(nf.y-zb*(nf.y-nf.x))*nf.z, z0 = 1./gl_FragCoord.w; zs = max(zs, z0); float n = nf.w, F = 6000.; gl_FragDepth = clamp((F/(F-n))*(1.-n/max(zs,n)), 0., .999999); }` }); cm.depthFunc = THREE.AlwaysDepth; this.cover = new THREE.Mesh(this.pane.geometry, cm); this.cover.frustumCulled = false; this.cover.matrixAutoUpdate = false; this.cover.renderOrder = 5000; this.cover.visible = false; scene.add(this.cover); }
    scene.add(k, s, s.target, this.people.group, this.steam.m, this.lights.m, this.rain.m, this.pane); this.mirror.hide = [this.rain.m, this.pane, this.cover];
  }
  place<T extends Place>(n: string): T { let p = this.places.get(n); if (!p) { if (!this.makers[n]) throw new Error("no place " + n); p = this.makers[n](this); this.places.set(n, p); this.scene.add(p.root); p.root.updateMatrixWorld(true); } return p as T; }
  private wants(n: string, eye: THREE.Vector3): Place | null { const m = BOX[n], deep = eye.y < -100; if (m && deep !== m.hi[1] < -100) return null; if (m && !this.places.has(n)) { if (dist(eye, m.lo, m.hi) > m.near) return null; } const p = this.place(n); return dist(eye, p.lo, p.hi) <= p.near ? p : null; }
  shotAt(f: number) { return this.shots.find((q) => q.b > q.a && f >= q.a && f < q.b) ?? this.shots.filter((q) => q.b > q.a)[f < 0 ? 0 : this.shots.filter((q) => q.b > q.a).length - 1]; }
  /** the shot that belongs to a piece of path, also when seen through a pane before or after its time */
  private shotOf(seg: number, f: number) { const c = this.path.cuts, a = c[seg - 1]?.f ?? -1e9, b = c[seg]?.f ?? 1e9; return this.shotAt(Math.min(Math.max(f, a), b - 1)); }
  /** the pane in this frame, if any */
  through(f: number) { return this.force ? null : this.path.through(f); }
  async prepare(f: number) { const t = this.through(f); if (t) { this.update(f, true); await loaded(); } this.update(f); (globalThis as unknown as { note?: (t: string) => void }).note?.("updated " + f); await loaded(); }
  /** a die (or cube) one flies into fades while the next place appears in it */
  dieFade() { const t = this.through(this.f); return t && t.g.solid ? 1 - ss(t.k, 0.10, 0.36) : 1; }
  /** hands the finished picture of the other place to the pane */
  give(t: THREE.Texture, d: THREE.Texture, w: number, h: number) { const u = this.paneU; u.t.value = t; u.td.value = d; u.res.value.set(1 / w, 1 / h); }
  /** which air: one mood or on the way between two */
  sky(a: MoodName, b: MoodName = a, k = 0) { this.skyNow = [a, b, k]; }
  private setCam(c: THREE.PerspectiveCamera, x: Pose3, sub: boolean) { c.position.copy(x.p); c.quaternion.copy(x.q); c.fov = x.fov; c.near = Math.max(0.002, Math.min(0.4, x.d * (sub ? 0.3 : 0.07))); c.far = 6000; c.aspect = 16 / 9; c.updateProjectionMatrix(); c.updateMatrixWorld(true); }
  update(f: number, sub = false) {
    this.f = f; this.sub = sub; const { camera, lens, path } = this, th = this.through(f), seg = sub && th ? th.seg : path.segOf(f), shot = this.shotOf(seg, f); this.tune = {}; this.pn = 0; for (const p of this.points) p.intensity = 0; this.key.intensity = this.spot.intensity = 0; this.key.distance = 0; this.people.begin(); this.steam.begin(); this.lights.begin(); this.glows = []; this.rain.set(0); G.uWet.value = 0; this.sharp = 16; this.sharpAt = null; this.skyNow = ["morning", "morning", 0];
    // camera now and one frame ago
    let x: Pose3; if (this.force) { const v = this.force, p = new THREE.Vector3(v[0], v[1], v[2]), l = new THREE.Vector3(v[3], v[4], v[5]); x = { p, q: lookQ(p, l, UP), fov: v[6], d: p.distanceTo(l), fo: 0, ap: 0 }; this.prev = null; } else { x = path.pose(f, seg); if (f > 0 && !(path.cuts[seg - 1] && isDark(path.cuts[seg - 1]) && f === path.cuts[seg - 1].f)) { this.setCam(this.cam, path.pose(f - 1, seg), sub); this.prev = this.cam.projectionMatrix.clone().multiply(this.cam.matrixWorldInverse); } else this.prev = null; }
    this.setCam(camera, x, sub); this.eye.copy(x.p); this.look.set(0, 0, -x.d).applyQuaternion(x.q).add(x.p);
    // seen through a pane the camera stands far behind it: what counts is the pane
    if (sub && th) { const o = get(th.g.rev ? th.g.a : th.g.b, f); this.eye.set(...o.p).addScaledVector(new THREE.Vector3(...o.n).normalize(), -0.02); this.setCam(camera, x, true); const dz = x.p.distanceTo(this.eye) * 0.86; if (dz > camera.near) { camera.near = dz; camera.updateProjectionMatrix(); } }
    let best: Place | null = null, bw = 0; const live: Place[] = []; for (const n of Object.keys(this.makers)) { const p = this.wants(n, this.eye); const q = this.places.get(n); if (q) q.root.visible = !!p; if (!p) continue; live.push(p); p.reset?.(f, this); if (p.air) { const w = 1 - clamp01(dist(this.eye, p.lo, p.hi) / (p.soft ?? 2.5)); if (w > bw) { bw = w; best = p; } } } this.here = best; this.inside = bw * bw * (3 - 2 * bw);
    const g = th?.g; this.pane.visible = false; this.cover.visible = false;
    shot.draw(f, this); const [ma, mb, mk] = this.skyNow; this.mood = mixMood(MOODS[ma], MOODS[mb], mk); for (const p of live) p.done?.(f, this); this.lampsOn(); if (this.tune.near) { camera.near = this.tune.near; camera.updateProjectionMatrix(); }
    const m = this.mood, t = this.tune, A = best?.air?.(f, this), w = this.inside, mixN = (a: number, b: number | undefined) => (b === undefined ? a : lerp(a, b, w)); const wet = t.wet ?? 0; G.uWet.value = wet; if (t.rain) this.rain.set(t.rain * (1 - this.inside)); const at: V3 = this.sharpAt ?? [this.look.x, this.look.y, this.look.z]; this.air.set(t.win === undefined ? m : { ...m, win: t.win }, f, at, this.sharp, { flash: t.flash, drift: t.drift, env: MOODS[mk < 0.5 ? ma : mb] }); this.air.sun.intensity *= t.sun ?? 1; this.air.hemi.intensity *= t.hemi ?? 1; if (t.fog !== undefined) this.air.fog.density = t.fog;
    if (A) { const c = new THREE.Color(A.amb).multiplyScalar(A.k); HERE.amb.value.setRGB(0, 0, 0).lerp(c, w); HERE.sky.value.set(lerp(1, A.sky ?? 0.1, w), lerp(1, A.gloss ?? A.sky ?? 0.1, w)); } else { HERE.amb.value.setRGB(0, 0, 0); HERE.sky.value.set(1, 1); } OUT.sky.value.set(1, 1);
    lens.exposure = mixN(m.exp, A?.exp) * (t.exp ?? 1); lens.saturation = mixN(m.sat, A?.sat) * (t.sat ?? 1); lens.vignette = mixN(m.vig, A?.vig) + (t.vig ?? 0); lens.contrast = mixN(m.con, A?.con); lens.haze = mixN(0.45, A?.haze) * (t.haze ?? 1); lens.ao = mixN(0.55, A?.ao ?? 0.32); lens.aoK = 0.85; lens.bloom = mixN(1, A?.bloom) * (t.bloom ?? 1); lens.lift.set(m.lift).multiplyScalar(1 - 0.5 * w); const fd = path.fade(f); lens.fade = Math.max(t.fade ?? 0, sub ? 0 : fd.k); lens.shutter = t.shutter ?? 0.5; lens.focus = x.ap > 0.003 ? (x.fo > 0 ? x.fo : x.d) : 0; lens.aperture = x.ap; lens.grade = gradeOf(m);
    const my = best?.mir !== undefined && w > 0.5 ? best.mir : wet > 0.02 && this.eye.y < 14 && this.eye.y > 0 && Math.abs(this.eye.z) > 130 ? 0 : RIVER; this.mirror.on = !sub && this.eye.y > my + 0.05 && this.eye.y > -30 && this.eye.y < 400 && !(best && w > 0.5 && best.mir === undefined); this.mirror.y = my;
    if (sub) this.subLens = { ...lens, lift: lens.lift.clone(), grade: lens.grade.slice() };
    else if (th && g && this.subLens) { // the pane, and the lens on its way to the next place
      const H = get(g.rev ? g.b : g.a, f), asp = g.asp ?? 16 / 9, o = this.subLens, k = ss(th.k, 0.25, 1); for (const q of ["exposure", "saturation", "vignette", "contrast", "haze", "ao", "bloom"] as const) lens[q] = lerp(lens[q], o[q], k); lens.lift.lerp(o.lift, k); lens.grade = lens.grade.map((v, i) => lerp(v, o.grade[i], k));
      this.pane.visible = true; this.pane.matrix.copy(basis(H)).multiply(new THREE.Matrix4().makeScale(H.h * (g.round ? 1 : asp), H.h, 1)); this.pane.matrixWorldNeedsUpdate = true; this.pane.updateMatrixWorld(true); const u = this.paneU, S = path.map(g, f).s; u.gain.value = o.exposure / lens.exposure; u.show.value = ss(th.k, 0.02, 0.34); u.own.value.set(g.c ?? "#000000").multiplyScalar(g.k ?? 1); u.rim.value.set(g.rim ?? "#000000").multiplyScalar(1.2 * (1 - ss(th.k, 0.5, 0.95))); u.shape.value.set(g.round ? 1 : asp, g.round ? 1 : 0, g.corner ?? 0); u.nf.value.set(this.subNear, 6000, 1 / S, camera.near); }
    if (!sub && th && g && this.subLens) { const k = th.k, al = g.air ? ss(k, 0.12, 0.62) : ss(k, 0.35, 0.74), grow = lerp(1, g.round ? 1.6 : 1.3, ss(k, g.air ? 0.3 : 0.58, g.air ? 0.84 : 0.93)); if (g.air) this.pane.visible = false; this.cover.visible = al > 0.002; this.coverU.al.value = al; this.coverU.so.value = g.air ? 1 - ss(k, 0.5, 0.84) : 0; (this.cover.material as THREE.ShaderMaterial).depthWrite = al > 0.5; this.cover.matrix.copy(this.pane.matrix).multiply(new THREE.Matrix4().makeScale(grow, grow, 1)); this.cover.matrixWorldNeedsUpdate = true; for (const q of this.glows) q.k *= 1 - ss(k, 0.35, 0.9); }
    this.mirror.k = 1; if (!sub) for (const c of path.cuts) if (!isDark(c) && f >= c.f && f < c.f + 30) this.mirror.k = ss(f, c.f - 1, c.f + 29);
    if (!sub) for (const c of path.cuts) if (!isDark(c) && f >= c.f && f < c.f + 18) for (const q of this.glows) q.k *= ss(f, c.f, c.f + 18);
    if (sub) this.subNear = camera.near;
    this.people.done(); this.steam.done(); this.lights.done(); this.key.shadow.autoUpdate = this.key.intensity > 0; this.spot.shadow.autoUpdate = this.spot.intensity > 0; for (const l of [this.key, this.spot]) if (!l.shadow.map) l.shadow.needsUpdate = true;
  }
  private subNear = 0.1; private cam = new THREE.PerspectiveCamera(36, 16 / 9, 0.05, 6000);
  /** a small lamp without shadow; r = how far it reaches */
  lamp(p: V3, k: number, c = "#FFD9A0", r = 14) { if (k >= 0.02) this.want.push({ p, k, c, r }); }
  private cover: THREE.Mesh; private coverU = { al: { value: 0 }, so: { value: 0 } };
  private want: { p: V3; k: number; c: string; r: number }[] = [];
  /** five lamps at a time: the ones that light most of what the lens sees */
  private lampsOn() { const e = this.eye, w = this.want.map((l) => { const d = Math.max(0.6, Math.hypot(l.p[0] - e.x, l.p[1] - e.y, l.p[2] - e.z) - l.r * 0.35); return { l, s: l.k / (d * d) }; }).sort((a, b) => b.s - a.s), n = this.points.length, cut = w[n]?.s ?? 0; w.slice(0, n).forEach(({ l, s }, i) => { const q = this.points[i]; q.position.set(...l.p); q.intensity = l.k * (cut ? ss(s / cut, 1, 1.35) : 1); q.color.set(l.c); q.distance = l.r; }); this.pn = this.want.length; this.want = []; }
  /** the one lamp that throws shadows all round */
  keyAt(p: V3, k: number, c = "#FFFFFF", r = 24) { const l = this.key; l.position.set(...p); l.intensity = k; l.color.set(c); l.distance = r; }
  spotAt(p: V3, t: V3, k: number, c = "#FFF2DC", angle = 0.6, soft = 0.6) { const s = this.spot; s.position.set(...p); s.target.position.set(...t); s.target.updateMatrixWorld(); s.intensity = k; s.color.set(c); s.angle = angle; s.penumbra = soft; }
  /** haze round a light */
  glow(p: V3, k: number, c: string | THREE.Color = "#FFD9A0") { if (this.glows.length < 24 && k > 0.001) this.glows.push({ p: new THREE.Vector3(...p), c: new THREE.Color(c as string), k }); }
  /** soft shine drawn on top */
  shine(p: V3, s: number | [number, number], a: number, c = "#FFD9A0", k = 1) { const S = Math.min(1.5, typeof s === "number" ? s : Math.max(...s)), d = Math.hypot(p[0] - this.eye.x, p[1] - this.eye.y, p[2] - this.eye.z), q = ss(d, 0.2 * S, 0.9 * S); if (q > 0) this.lights.put(p, s, a * q, c, k); }
}
const dist = (e: THREE.Vector3, lo: V3, hi: V3) => Math.hypot(Math.max(lo[0] - e.x, 0, e.x - hi[0]), Math.max(lo[1] - e.y, 0, e.y - hi[1]), Math.max(lo[2] - e.z, 0, e.z - hi[2]));
/** where places are, known before they are built */
export const BOX: Record<string, { lo: V3; hi: V3; near: number }> = {};
export const box = (n: string, lo: V3, hi: V3, near: number) => { BOX[n] = { lo, hi, near }; return BOX[n]; };
export { clamp01, lerp, ss }; export type { V3, MoodName };
