/** Loading, materials, merging and frame tools shared by every set. Everything is a pure function of the frame. */
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { clamp01, flat, lerp, merge, rnd, uvBox, type V3 } from "../../mercy/three/geo";
export { block, clamp01, curve, cyl, flat, lathe, lerp, merge, noise3, rnd, rod, smooth, surf, tube, uvBox, xf, type V3 } from "../../mercy/three/geo";
let base = (p: string) => "/three-shops/" + p; export const setBase = (f: (p: string) => string) => { base = f; };
/** picture height / 1080: everything drawn in pixels is multiplied by it */
export const PX = { k: 1 }, pxs = () => PX.k.toFixed(3);
const tl = new THREE.TextureLoader(), gl = new GLTFLoader(), jobs: Promise<unknown>[] = [];
export const loaded = async () => { while (jobs.length) await Promise.all(jobs.splice(0)); };
export const wait = <T,>(p: Promise<T>) => { jobs.push(p); return p; };
export const bin = async (path: string) => { const r = await fetch(base(path)); if (!r.ok) throw new Error(path + " " + r.status); return r.arrayBuffer(); };
const imgs = new Map<string, Promise<THREE.Texture>>();
export function tex(path: string, srgb: boolean) { const t = new THREE.Texture(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; if (srgb) t.colorSpace = THREE.SRGBColorSpace; let p = imgs.get(path); if (!p) imgs.set(path, (p = tl.loadAsync(base(path)))); wait(p.then((q) => { t.image = q.image; t.needsUpdate = true; })); return t; }

/** world-wide switches read by every material */
export const G = { uTime: { value: 0 }, uWet: { value: 0 }, uFogTop: { value: new THREE.Color() } };
export const GLSL_NOISE = `float hN(vec3 p){ p = fract(p*.1031); p += dot(p, p.zyx+31.32); return fract((p.x+p.y)*p.z); }
  float nN(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(mix(hN(i),hN(i+vec3(1,0,0)),f.x),mix(hN(i+vec3(0,1,0)),hN(i+vec3(1,1,0)),f.x),f.y),mix(mix(hN(i+vec3(0,0,1)),hN(i+vec3(1,0,1)),f.x),mix(hN(i+vec3(0,1,1)),hN(i+vec3(1,1,1)),f.x),f.y),f.z); }`;
type Shader = { uniforms: Record<string, { value: unknown }>; vertexShader: string; fragmentShader: string };
/** adds code to a standard material without losing earlier additions */
export function patch<T extends THREE.Material>(m: T, key: string, fn: (s: Shader) => void): T { const prev = m.onBeforeCompile, k0 = m.customProgramCacheKey(); m.onBeforeCompile = (s, r) => { prev.call(m, s, r); fn(s as unknown as Shader); }; m.customProgramCacheKey = () => k0 + "|" + key; return m; }
/** rain makes level ground dark, smooth and mirror-like, with puddles */
export const wettable = <T extends THREE.MeshStandardMaterial>(m: T) => patch(m, "wet", (s) => { Object.assign(s.uniforms, G); s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\n varying vec3 vWp;").replace("#include <begin_vertex>", "#include <begin_vertex>\n vWp = (modelMatrix*vec4(transformed,1.)).xyz;"); s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\n varying vec3 vWp; uniform float uWet; ${GLSL_NOISE} float pudW;`).replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>\n pudW = uWet*smoothstep(.42,.60, nN(vWp*vec3(.55,.2,.55))*.7+nN(vWp*vec3(1.9,.4,1.9))*.3); roughnessFactor = mix(roughnessFactor, .30, uWet*.75); roughnessFactor = mix(roughnessFactor, .045, pudW); diffuseColor.rgb *= 1.-.45*uWet;`).replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>\n normal = normalize(mix(normal, nonPerturbedNormal, pudW));`); });
export interface PbrOpt { size?: number; tint?: string; normal?: number; rough?: number; metal?: number; env?: number; side?: THREE.Side; lift?: number; gray?: number; wet?: boolean }
/** a scanned surface; size = metres per tile; gray 1 = take only the light and dark of the scan and colour it with the tint */
export function pbr(id: string, o: PbrOpt = {}) {
  const k = 1 / (o.size ?? 1), T = (s: string, c: boolean) => { const t = tex(`tex/${id}_${s}.jpg`, c); t.repeat.set(k, k); return t; }, a = T("a", false);
  const m = new THREE.MeshStandardMaterial({ map: T("d", true), normalMap: T("n", false), roughnessMap: a, roughness: o.rough ?? 1, metalness: o.metal ?? 0, envMapIntensity: o.env ?? 0.7, side: o.side ?? THREE.FrontSide }); m.color.set(o.tint ?? "#ffffff").multiplyScalar(o.lift ?? 1); m.normalScale.setScalar(o.normal ?? 1);
  if (o.gray) { const g = o.gray.toFixed(2); patch(m, "gray" + g, (s) => { s.fragmentShader = s.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>\n { vec3 mp = diffuseColor.rgb/max(diffuse, vec3(.001)); float l = dot(mp, vec3(.3,.55,.15)); diffuseColor.rgb = diffuse*mix(mp, vec3(l), ${g}); }`); }); }
  return o.wet ? wettable(m) : m;
}
export const paint = (c: string, o: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, envMapIntensity: 0.8, ...(o as THREE.MeshStandardMaterialParameters) });
/** a surface that shines by itself; k above 1 blooms */
export const glow = (c: string, k = 2) => { const m = new THREE.MeshBasicMaterial({ color: c, fog: true }); m.color.multiplyScalar(k); m.userData.c = c; return m; };
export const setGlow = (m: THREE.MeshBasicMaterial, k: number, c = m.userData.c as string) => { m.color.set(c).multiplyScalar(k); };
/** a prop from polyhaven.com (CC0); onto() collects its meshes for instancing */
export function model(id: string, o: { tint?: string; rough?: number; env?: number; lift?: number } = {}) { const g = new THREE.Group(); wait(gl.loadAsync(base(`model/${id}/${id}.gltf`)).then((q) => { q.scene.traverse((c) => { const m = c as THREE.Mesh; if (!m.isMesh) return; m.castShadow = m.receiveShadow = true; const s = m.material as THREE.MeshStandardMaterial; s.envMapIntensity = o.env ?? 0.7; if (o.tint) s.color.set(o.tint); if (o.lift) s.color.multiplyScalar(o.lift); if (o.rough !== undefined) s.roughness = o.rough; }); g.add(q.scene); })); return g; }
/** many copies of one prop */
export function models(id: string, at: { p: V3; r?: number; s?: number }[], o: Parameters<typeof model>[1] = {}) { const out = new THREE.Group(), src = model(id, o); wait((async () => { for (let i = 0; i < 400 && !src.children.length; i++) await new Promise((r) => setTimeout(r, 25)); src.updateMatrixWorld(true); src.traverse((c) => { const m = c as THREE.Mesh; if (!m.isMesh) return; const im = new THREE.InstancedMesh(m.geometry, m.material, at.length), M = new THREE.Matrix4(), q = new THREE.Quaternion(); at.forEach((a, i) => { M.compose(new THREE.Vector3(...a.p), q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), a.r ?? 0), new THREE.Vector3().setScalar(a.s ?? 1)).multiply(m.matrixWorld); im.setMatrixAt(i, M); }); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; out.add(im); }); })()); return out; }

/** collects geometry per material and makes one mesh for each: a whole street in a few draws */
export class Build {
  private g = new Map<THREE.Material, THREE.BufferGeometry[]>(); private M: THREE.Matrix4[] = [new THREE.Matrix4()];
  get m() { return this.M[this.M.length - 1]; }
  at(p: V3, ry: number, fn: () => void, s = 1) { this.M.push(this.m.clone().multiply(new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), ry), new THREE.Vector3(s, s, s)))); fn(); this.M.pop(); return this; }
  add(mat: THREE.Material, geo: THREE.BufferGeometry, p: V3 = [0, 0, 0], r: V3 = [0, 0, 0], s: V3 | number = 1, uv = true) { let g = geo.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), typeof s === "number" ? new THREE.Vector3(s, s, s) : new THREE.Vector3(...s))); g = uv ? uvBox(g) : flat(g); g.applyMatrix4(this.m); let l = this.g.get(mat); if (!l) this.g.set(mat, (l = [])); l.push(g); return this; }
  box(mat: THREE.Material, w: number, h: number, d: number, p: V3, b = 0, r: V3 = [0, 0, 0]) { return this.add(mat, b > 0 ? rbox(w, h, d, b) : new THREE.BoxGeometry(w, h, d), p, r); }
  done(o: { cast?: boolean; receive?: boolean } = {}) { const out = new THREE.Group(); for (const [mat, l] of this.g) { const m = new THREE.Mesh(merge(l), mat); m.castShadow = o.cast ?? !(mat as THREE.MeshBasicMaterial).isMeshBasicMaterial; m.receiveShadow = o.receive ?? true; if (mat.transparent) m.castShadow = false; out.add(m); } this.g.clear(); return out; }
}
/** box with rounded edges */
export function rbox(w: number, h: number, d: number, r = 0.02, seg = 2) { const b = Math.min(r, w / 2.01, h / 2.01, d / 2.01), g = new THREE.BoxGeometry(w, h, d, seg * 2 + 1, seg * 2 + 1, seg * 2 + 1), p = g.attributes.position, n = g.attributes.normal, v = new THREE.Vector3(), q = new THREE.Vector3(), H = [w / 2, h / 2, d / 2]; const snap = (x: number, half: number) => { const t = Math.round((x / half + 1) / 2 * (seg * 2 + 1)); return t <= seg ? -half + b * (1 - Math.cos((t / seg) * Math.PI / 2 * 0.9999)) * (seg ? 1 : 0) : half - b * (1 - Math.cos(((seg * 2 + 1 - t) / seg) * Math.PI / 2 * 0.9999)); }; for (let i = 0; i < p.count; i++) { v.set(snap(p.getX(i), H[0]), snap(p.getY(i), H[1]), snap(p.getZ(i), H[2])); q.set(Math.max(-H[0] + b, Math.min(H[0] - b, v.x)), Math.max(-H[1] + b, Math.min(H[1] - b, v.y)), Math.max(-H[2] + b, Math.min(H[2] - b, v.z))); const e = v.clone().sub(q); if (e.lengthSq() > 1e-12) { e.normalize(); v.copy(q).addScaledVector(e, b); n.setXYZ(i, e.x, e.y, e.z); } p.setXYZ(i, v.x, v.y, v.z); } return g; }
/** outline pulled into a solid; pts in x, y; depth along z */
export const slab = (pts: [number, number][], depth: number, bevel = 0, holes: [number, number][][] = []) => { const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))); for (const h of holes) s.holes.push(new THREE.Path(h.map(([x, y]) => new THREE.Vector2(x, y)))); return new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 24 }); };
export const ring = (w: number, h: number, r: number, n = 8): [number, number][] => { const o: [number, number][] = []; for (const [cx, cy, a0] of [[w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, 1], [-w / 2 + r, -h / 2 + r, 2], [w / 2 - r, -h / 2 + r, 3]]) for (let i = 0; i <= n; i++) { const a = (a0 + i / n) * Math.PI / 2; o.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return o; };

// ── frames ──
export const ss = (f: number, a: number, b: number) => { const x = clamp01((f - a) / (b - a)); return x * x * x * (x * (x * 6 - 15) + 10); };
export const lin = (f: number, a: number, b: number) => clamp01((f - a) / (b - a));
export const inOut = (f: number, a: number, b: number, e = 18) => ss(f, a, a + e) * (1 - ss(f, b - e, b));
/** arrives fast, swings past a little, settles */
export const spring = (f: number, a: number, len = 30, over = 0.16) => { const t = clamp01((f - a) / len); return t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(1 - t, 3) * Math.cos(t * Math.PI * 2.2) * (1 - t * 0.2) - over * 0; };
export const wob = (f: number, seed: number, period = 260) => Math.sin((f / period) * Math.PI * 2 + seed * 7.13) * 0.6 + Math.sin((f / (period * 0.617)) * Math.PI * 2 + seed * 3.7) * 0.4;
export const flicker = (f: number, seed = 0) => 1 + 0.05 * Math.sin(f * 0.21 + seed * 9) + 0.04 * Math.sin(f * 0.347 + seed * 5) + 0.03 * Math.sin(f * 0.083 + seed * 3);
export type Key = { f: number; v: number[] };
export const K = (f: number, p: V3, l: V3, fov = 32): Key => ({ f, v: [...p, ...l, fov] });
export function track(keys: Key[], f: number, ends = 0): number[] { const n = keys.length; if (f <= keys[0].f) return keys[0].v; if (f >= keys[n - 1].f) return keys[n - 1].v; let i = 0; while (f > keys[i + 1].f) i++; const tan = (j: number, d: number) => { if (j === 0) return (ends * (keys[1].v[d] - keys[0].v[d])) / (keys[1].f - keys[0].f); if (j === n - 1) return (ends * (keys[j].v[d] - keys[j - 1].v[d])) / (keys[j].f - keys[j - 1].f); const a = keys[j - 1], b = keys[j], c = keys[j + 1], s0 = (b.v[d] - a.v[d]) / (b.f - a.f), s1 = (c.v[d] - b.v[d]) / (c.f - b.f); if (s0 * s1 <= 0) return 0; const m = (s0 * (c.f - b.f) + s1 * (b.f - a.f)) / (c.f - a.f); return Math.sign(m) * Math.min(Math.abs(m), 2.5 * Math.min(Math.abs(s0), Math.abs(s1))); }; const a = keys[i], b = keys[i + 1], h = b.f - a.f, t = (f - a.f) / h, t2 = t * t, t3 = t2 * t; return a.v.map((_, d) => (2 * t3 - 3 * t2 + 1) * a.v[d] + (t3 - 2 * t2 + t) * h * tan(i, d) + (-2 * t3 + 3 * t2) * b.v[d] + (t3 - t2) * h * tan(i + 1, d)); }
export const col = (c: string, k = 1) => new THREE.Color(c).multiplyScalar(k);
export const mixc = (a: string, b: string, k: number) => new THREE.Color(a).lerp(new THREE.Color(b), clamp01(k));
export const mesh = (g: THREE.BufferGeometry, m: THREE.Material, p: V3 = [0, 0, 0], r: V3 = [0, 0, 0], s: V3 | number = 1) => { const o = new THREE.Mesh(g, m); o.position.set(...p); o.rotation.set(...r); if (typeof s === "number") o.scale.setScalar(s); else o.scale.set(...s); o.castShadow = o.receiveShadow = !(m as THREE.MeshBasicMaterial).isMeshBasicMaterial; return o; };
export const group = (...c: THREE.Object3D[]) => { const g = new THREE.Group(); if (c.length) g.add(...c); return g; };
export function canvasTex(w: number, h: number, draw: (x: CanvasRenderingContext2D) => void, srgb = true) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")!); const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
let soft: THREE.Texture | null = null;
export const softTex = () => (soft ??= canvasTex(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); for (let i = 0; i <= 12; i++) { const t = i / 12; g.addColorStop(t, `rgba(255,255,255,${Math.pow(1 - t, 2.6)})`); } x.fillStyle = g; x.fillRect(0, 0, 128, 128); }, false));
export const halo = (c: string, size: number, k = 0.5) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex(), color: col(c, k), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false })); s.scale.setScalar(size); return s; };
/** a set of copies whose places are written every frame: begin, put, put, done */
export class Copies { m: THREE.InstancedMesh; n = 0; private M = new THREE.Matrix4(); private p = new THREE.Vector3(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private s = new THREE.Vector3();
  constructor(g: THREE.BufferGeometry, mat: THREE.Material, max: number, colour = false) { this.m = new THREE.InstancedMesh(g, mat, max); this.m.frustumCulled = false; const lit = !(mat as THREE.MeshBasicMaterial).isMeshBasicMaterial; this.m.castShadow = lit && !mat.transparent; this.m.receiveShadow = lit; if (colour) this.m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(max * 3).fill(1), 3); this.m.count = 0; }
  begin() { this.n = 0; } full() { return this.n >= this.m.instanceMatrix.count; }
  put(p: V3, s: V3 | number = 1, r: V3 = [0, 0, 0], c?: THREE.Color) { if (this.full()) return; this.p.set(...p); this.q.setFromEuler(this.e.set(...r)); if (typeof s === "number") this.s.setScalar(s); else this.s.set(...s); this.m.setMatrixAt(this.n, this.M.compose(this.p, this.q, this.s)); if (c) this.m.setColorAt(this.n, c); this.n++; }
  mat(M: THREE.Matrix4, c?: THREE.Color) { if (this.full()) return; this.m.setMatrixAt(this.n, M); if (c) this.m.setColorAt(this.n, c); this.n++; }
  done() { this.m.count = this.n; this.m.visible = this.n > 0; this.m.instanceMatrix.needsUpdate = true; if (this.m.instanceColor) this.m.instanceColor.needsUpdate = true; } }
/** small repeating picture: r g = slope of cloth weave, b = soft noise */
let gr: THREE.DataTexture | null = null;
export const grainTex = () => { if (gr) return gr; const N = 128, d = new Uint8Array(N * N * 4), h = (x: number, y: number) => { x = (x + N) % N; y = (y + N) % N; const a = Math.sin((x / N) * Math.PI * 2 * 16), b = Math.sin((y / N) * Math.PI * 2 * 16), o = (Math.floor((x / N) * 32) + Math.floor((y / N) * 32)) % 2; return (o ? Math.abs(a) : Math.abs(b)) * 0.7 + 0.3 * rnd(x, y); }; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = (y * N + x) * 4; d[i] = 128 + 90 * (h(x + 1, y) - h(x - 1, y)); d[i + 1] = 128 + 90 * (h(x, y + 1) - h(x, y - 1)); d[i + 2] = 255 * h(x, y); d[i + 3] = 255; } gr = new THREE.DataTexture(d, N, N); gr.wrapS = gr.wrapT = THREE.RepeatWrapping; gr.magFilter = THREE.LinearFilter; gr.minFilter = THREE.LinearMipmapLinearFilter; gr.generateMipmaps = true; gr.anisotropy = 4; gr.needsUpdate = true; return gr; };
export { lerp as mix };
