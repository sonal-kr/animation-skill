/** Loading, materials and light shared by every set. Everything is a pure function of the frame. */
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { PAL } from "../palette";
import { clamp01, lerp, rnd, type V3 } from "./geo";
export * from "./geo";

/** where the files live: Remotion sets staticFile, the preview uses the plain folder */
let base = (p: string) => "/mercy/" + p; export const setBase = (f: (p: string) => string) => { base = f; };
const tl = new THREE.TextureLoader(), gl = new GLTFLoader(), texs = new Map<string, Promise<THREE.Texture>>(), jobs: Promise<unknown>[] = [];
/** everything asked for so far has arrived */
export const loaded = async () => { while (jobs.length) await Promise.all(jobs.splice(0)); };
const track_ = <T,>(p: Promise<T>) => { jobs.push(p); return p; };
/** aniso 8 keeps floors sharp at low angles */
export function tex(path: string, srgb: boolean): THREE.Texture {
  const t = new THREE.Texture(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  let p = texs.get(path); if (!p) { p = tl.loadAsync(base(path)); texs.set(path, p); } track_(p.then((q) => { t.image = q.image; t.needsUpdate = true; })); return t;
}
export const bin = async (path: string) => { const r = await fetch(base(path)); if (!r.ok) throw new Error(path + " " + r.status); return r.arrayBuffer(); };

// ── the light that was worked out in advance, mixed live ─────────────────────
/** how many lanterns are lit, by height (rows) and direction (columns) */
export const LIT = { cols: 16, rows: 24, data: new Uint8Array(16 * 24 * 4), y0: 5, y1: 57 };
const litTex = new THREE.DataTexture(LIT.data, LIT.cols, LIT.rows); litTex.wrapS = THREE.RepeatWrapping; litTex.magFilter = litTex.minFilter = THREE.LinearFilter; litTex.needsUpdate = true; export const litDirty = () => { litTex.needsUpdate = true; };
export const BAKE = { uMoon: { value: new THREE.Color() }, uBed: { value: new THREE.Color() }, uGlow: { value: new THREE.Color() }, uLit: { value: litTex as THREE.Texture }, uSnow: { value: 0 }, uFrost: { value: 0 }, uTime: { value: 0 }, /** the long shadow of the die: start x, start z, reach, strength */ uShade: { value: new THREE.Vector4(0, 0, 1, 0) } };
const NOISE = `float hN(vec3 p){ return fract(sin(dot(p, vec3(127.1,311.7,74.7)))*43758.5453); }
  float nN(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(mix(hN(i),hN(i+vec3(1,0,0)),f.x),mix(hN(i+vec3(0,1,0)),hN(i+vec3(1,1,0)),f.x),f.y),mix(mix(hN(i+vec3(0,0,1)),hN(i+vec3(1,0,1)),f.x),mix(hN(i+vec3(0,1,1)),hN(i+vec3(1,1,1)),f.x),f.y),f.z); }`;
/** adds stored light and settled snow to a standard material; `baked` false = a prop that only takes the average light */
export function setLight(m: THREE.MeshStandardMaterial, baked: boolean, snow = 1, gray = 0) {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, BAKE);
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>\n${baked ? "attribute vec4 bake;" : ""} varying vec3 vBk, vWp, vWn;`)
      .replace("#include <begin_vertex>", `#include <begin_vertex>\n vBk = ${baked ? "bake.rgb*bake.rgb" : "vec3(.32,.05,.5)"}; mat4 mW = modelMatrix;\n #ifdef USE_INSTANCING\n mW = modelMatrix*instanceMatrix;\n #endif\n vWp = (mW*vec4(transformed,1.)).xyz; vWn = normalize(mat3(mW)*objectNormal);`);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\n varying vec3 vBk, vWp, vWn; uniform vec3 uMoon, uBed, uGlow; uniform sampler2D uLit; uniform float uSnow, uFrost; uniform vec4 uShade; ${NOISE}
      float snowAt(){ if(uSnow <= 0.) return 0.; vec3 n = normalize(vWn); float d = min(length((vWp.xz-vec2(-4.2,-14.6))*vec2(1.,.8))*.30, length(vWp.xz-vec2(-1.,-7.))*.24), reg = 1.3-d + (nN(vWp*vec3(1.7,.6,1.7))-.5)*1.1 + smoothstep(8.,30.,vWp.y)*.8; return smoothstep(.35,.62, n.y*.8 + (nN(vWp*9.)-.5)*.35 - (1.-clamp(reg*uSnow*1.2,0.,1.))*1.1 + .02)*step(.25,n.y); }`)
      .replace("#include <map_fragment>", `#include <map_fragment>\n ${gray ? `{ vec3 mp = diffuseColor.rgb/max(diffuse, vec3(.001)); diffuseColor.rgb = diffuse*mix(mp, vec3(dot(mp, vec3(.3,.55,.15))), ${gray.toFixed(2)}); }` : ""}`)
      .replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>\n float sK = ${snow ? "snowAt()" : "0."}; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.80,.87,.98)*(.86+.14*nN(vWp*30.)), sK); roughnessFactor = mix(roughnessFactor, .75, sK);`)
      .replace("#include <metalnessmap_fragment>", `#include <metalnessmap_fragment>\n metalnessFactor *= 1.-sK;`)
      .replace("#include <lights_fragment_maps>", `#include <lights_fragment_maps>\n vec2 lu = vec2(atan(vWp.x, -vWp.z)/6.2831853, (vWp.y-${LIT.y0.toFixed(1)})/${(LIT.y1 - LIT.y0).toFixed(1)}); float lk = texture2D(uLit, vec2(lu.x, clamp(lu.y+.04, .03, .97))).r*.7 + texture2D(uLit, vec2(lu.x, clamp(lu.y+.2, .03, .97))).r*.3;
        irradiance += vBk.x*uMoon + vBk.y*uBed + vBk.z*uGlow*lk; float occ = clamp(vBk.x*1.6 + vBk.z*1.5 + vBk.y*2. + .06, 0., 1.); iblIrradiance *= occ; radiance *= occ;`);
    s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>", `if(uShade.w > .001){ float al = (uShade.x-vWp.x)/uShade.z, z0 = uShade.y+al*.10, wd = .030+.30*al; vec2 q = vec2((al-.62)/.46, (vWp.z-z0)/max(wd,.01)); float neck = smoothstep(.02,.10,al)*smoothstep(1.,.80,abs(vWp.z-z0)/(wd*.72))*step(al,.72), ball = smoothstep(1.06,.90,length(q)); outgoingLight *= 1.-uShade.w*max(neck,ball)*step(0.,al)*step(-17.,vWp.z)*step(vWp.z,-13.); }\n#include <opaque_fragment>`);
  }; m.customProgramCacheKey = () => `lit${baked}${snow}${gray}`; return m;
}
export interface PbrOpt { size?: number; tint?: string; normal?: number; rough?: number; metal?: number; env?: number; baked?: boolean; snow?: number; side?: THREE.Side; gray?: number; lift?: number }
/** a scanned material; `size` = metres that one texture tile covers */
export function pbr(id: string, o: PbrOpt = {}) {
  const k = 1 / (o.size ?? 1), T = (s: string, c: boolean) => { const t = tex(`tex/${id}_${s}.jpg`, c); t.repeat.set(k, k); return t; }, a = T("a", false);
  const m = new THREE.MeshStandardMaterial({ map: T("d", true), normalMap: T("n", false), roughnessMap: a, metalness: o.metal ?? 0, roughness: o.rough ?? 1, envMapIntensity: o.env ?? 0.6, side: o.side ?? THREE.FrontSide }); m.color.set(o.tint ?? "#ffffff").multiplyScalar(o.lift ?? 1); m.normalScale.setScalar(o.normal ?? 1);
  return setLight(m, o.baked ?? false, o.snow ?? 1, o.gray ?? 0);
}
/** plain-coloured but still lit by the room */
export const paint = (c: string, o: THREE.MeshPhysicalMaterialParameters = {}, snow = 0) => setLight(new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.5, ...o }), false, snow) as THREE.MeshPhysicalMaterial;
export const brass = (o: { rough?: number; tint?: string; baked?: boolean } = {}) => { const m = pbr("metal_plate_02", { size: 0.7, metal: 1, rough: o.rough ?? 0.75, normal: 0.35, env: 1.15, baked: o.baked }); m.map = null; m.color.set(o.tint ?? PAL.brass); return m; };

/** reads the baked hall: one mesh per material */
export async function bakedSet(file: string, mats: Record<string, THREE.Material>) {
  const b = await bin(file), h = new DataView(b).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, h))) as { mat: string; verts: number; tris: number; pos: number; nor: number; uv: number; bake: number; idx: number }[], o = 4 + h, g = new THREE.Group();
  for (const p of head) { const e = new THREE.BufferGeometry(), at = (n: string, a: THREE.TypedArray, s: number, norm = true) => e.setAttribute(n, new THREE.BufferAttribute(a, s, norm));
    const q = new Int16Array(b, o + p.pos, p.verts * 4), f = new Float32Array(p.verts * 3); for (let i = 0; i < p.verts; i++) for (let k = 0; k < 3; k++) f[i * 3 + k] = (q[i * 4 + k] / 32767) * 70; at("position", f, 3, false); at("normal", new Int16Array(b, o + p.nor, p.verts * 4), 4); at("uv", new Float32Array(b, o + p.uv, p.verts * 2), 2, false); at("bake", new Uint8Array(b, o + p.bake, p.verts * 4), 4); e.setIndex(new THREE.BufferAttribute(new Uint32Array(b, o + p.idx, p.tris * 3), 1));
    if (!mats[p.mat]) throw new Error("no material " + p.mat); const m = new THREE.Mesh(e, mats[p.mat]); m.receiveShadow = true; m.castShadow = true; m.name = p.mat; g.add(m); }
  return g;
}
/** a scanned prop; its materials are switched to the room's light */
export function model(id: string, o: { tint?: string; env?: number; snow?: number; rough?: number; lift?: number } = {}): THREE.Group {
  const g = new THREE.Group(); track_(gl.loadAsync(base(`model/${id}/${id}.gltf`)).then((q) => { q.scene.traverse((c) => { const m = c as THREE.Mesh; if (!m.isMesh) return; m.castShadow = m.receiveShadow = true; const s = m.material as THREE.MeshStandardMaterial; s.envMapIntensity = o.env ?? 0.6; if (o.tint) s.color.set(o.tint); if (o.lift) s.color.multiplyScalar(o.lift); if (o.rough !== undefined) s.roughness = o.rough; for (const t of [s.map, s.normalMap, s.roughnessMap]) if (t) t.anisotropy = 4; setLight(s, false, o.snow ?? 0); }); g.add(q.scene); })); return g;
}

// ── frames ─────────────────────────────────────────────────────────────────
/** eased 0 to 1 between two frames */
export const ss = (f: number, a: number, b: number) => { const x = clamp01((f - a) / (b - a)); return x * x * x * (x * (x * 6 - 15) + 10); };
export const inOut = (f: number, a: number, b: number, e = 18) => ss(f, a, a + e) * (1 - ss(f, b, b + e));
/** slow natural drift */
export const wob = (f: number, seed: number, period = 260) => Math.sin((f / period) * Math.PI * 2 + seed * 7.13) * 0.6 + Math.sin((f / (period * 0.617)) * Math.PI * 2 + seed * 3.7) * 0.4;
/** a flame's brightness: never still, never blinking */
export const flicker = (f: number, seed = 0) => 1 + 0.05 * Math.sin(f * 0.21 + seed * 9) + 0.04 * Math.sin(f * 0.347 + seed * 5) + 0.03 * Math.sin(f * 0.083 + seed * 3);
export type Key = { f: number; v: number[] };
export const K = (f: number, p: V3, l: V3, fov = 32): Key => ({ f, v: [...p, ...l, fov] });
/** smooth path through keys: position and speed are both continuous */
export function track(keys: Key[], f: number, ends = 0): number[] {
  const n = keys.length; if (f <= keys[0].f) return keys[0].v; if (f >= keys[n - 1].f) return keys[n - 1].v; let i = 0; while (f > keys[i + 1].f) i++;
  const tan = (j: number, d: number) => { if (j === 0) return ends * (keys[1].v[d] - keys[0].v[d]) / (keys[1].f - keys[0].f); if (j === n - 1) return ends * (keys[j].v[d] - keys[j - 1].v[d]) / (keys[j].f - keys[j - 1].f); const a = keys[j - 1], b = keys[j], c = keys[j + 1], s0 = (b.v[d] - a.v[d]) / (b.f - a.f), s1 = (c.v[d] - b.v[d]) / (c.f - b.f); if (s0 * s1 <= 0) return 0; const m = (s0 * (c.f - b.f) + s1 * (b.f - a.f)) / (c.f - a.f); return Math.sign(m) * Math.min(Math.abs(m), 2.5 * Math.min(Math.abs(s0), Math.abs(s1))); };
  const a = keys[i], b = keys[i + 1], h = b.f - a.f, t = (f - a.f) / h, t2 = t * t, t3 = t2 * t; return a.v.map((_, d) => (2 * t3 - 3 * t2 + 1) * a.v[d] + (t3 - 2 * t2 + t) * h * tan(i, d) + (-2 * t3 + 3 * t2) * b.v[d] + (t3 - t2) * h * tan(i + 1, d));
}
export const col = (c: string, k = 1) => new THREE.Color(c).multiplyScalar(k);
export const mixc = (a: string, b: string, k: number) => new THREE.Color(a).lerp(new THREE.Color(b), clamp01(k));
export const mesh = (g: THREE.BufferGeometry, m: THREE.Material | THREE.Material[], p: V3 = [0, 0, 0], r: V3 = [0, 0, 0], s: V3 | number = 1) => { const o = new THREE.Mesh(g, m as THREE.Material); o.position.set(...p); o.rotation.set(...r); if (typeof s === "number") o.scale.setScalar(s); else o.scale.set(...s); o.castShadow = o.receiveShadow = true; return o; };
export const group = (...c: THREE.Object3D[]) => { const g = new THREE.Group(); if (c.length) g.add(...c); return g; };
export function canvasTex(w: number, h: number, draw: (x: CanvasRenderingContext2D) => void, srgb = true) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")!); const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
let soft: THREE.Texture | null = null;
export const softTex = () => (soft ??= canvasTex(128, 128, (x) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); for (let i = 0; i <= 12; i++) { const t = i / 12; g.addColorStop(t, `rgba(255,255,255,${Math.pow(1 - t, 2.6)})`); } x.fillStyle = g; x.fillRect(0, 0, 128, 128); }, false));
export const halo = (c: string, size: number, k = 0.5) => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex(), color: col(c, k), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, fog: false })); s.scale.setScalar(size); return s; };
const _m = new THREE.Matrix4(), _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3();
export const put = (o: THREE.InstancedMesh, i: number, p: V3, s: V3 | number = 1, r: V3 = [0, 0, 0]) => { _p.set(...p); _q.setFromEuler(_e.set(...r)); if (typeof s === "number") _s.setScalar(s); else _s.set(...s); o.setMatrixAt(i, _m.compose(_p, _q, _s)); };
export const GLSL_NOISE = NOISE;
export { lerp, rnd };
