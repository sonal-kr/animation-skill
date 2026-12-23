/** Loading, materials and light shared by every set. Everything is a pure function of the frame. */
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { PAL } from "../palette";
import { clamp01, lerp, rnd, type V3 } from "./geo";
export * from "./geo";

/** where the files live: Remotion sets staticFile, the preview uses the plain folder */
let root_ = (p: string) => "/" + p; export const setBase = (f: (p: string) => string) => { root_ = f; };
/** scanned materials and props are shared with video 8, everything else is our own */
const base = (p: string) => root_((/^(tex|model)\//.test(p) ? "mercy/" : "norhaven/") + p);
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

// ── light and weather shared by every material ────────────────────────────────
/** picture height / 1080, set once before a world is built; everything drawn in pixels is multiplied by it */
export const PX = { k: 1 }, pxs = () => PX.k.toFixed(3);
/** the 12 x 10 city blocks: rgb = colour of their light, a = how many windows burn */
export const BLK = { data: new Uint8Array(12 * 10 * 4), tex: null as unknown as THREE.DataTexture }; BLK.tex = new THREE.DataTexture(BLK.data, 12, 10); BLK.tex.magFilter = BLK.tex.minFilter = THREE.NearestFilter; BLK.tex.needsUpdate = true;
export const BAKE = { /** sun and sky bounce */ uMoon: { value: new THREE.Color() }, /** one warm lamp */ uBed: { value: new THREE.Color() }, /** open sky or room glow */ uGlow: { value: new THREE.Color() }, /** what loose things take from the three */ uProp: { value: new THREE.Vector3(0.32, 0.05, 0.5) }, uSnow: { value: 0 }, uFrost: { value: 0 }, uWet: { value: 0 }, uTime: { value: 0 }, /** street lamps: centre x z, radius that is lit, strength */ uLamp: { value: new THREE.Vector4(0, 0, 0, 0) }, uLampC: { value: new THREE.Color("#FFDFA6") }, /** share of lamps that work */ uLampOk: { value: 1 }, uBlk: { value: BLK.tex as THREE.Texture }, /** the pop-up city: on, place of the wave (z), width */ uPop: { value: new THREE.Vector3(0, 0, 90) }, /** brightness of windows */ uWin: { value: 1 } };
const NOISE = `float hN(vec3 p){ p = fract(p*.1031); p += dot(p, p.zyx+31.32); return fract((p.x+p.y)*p.z); }
  float nN(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(mix(hN(i),hN(i+vec3(1,0,0)),f.x),mix(hN(i+vec3(0,1,0)),hN(i+vec3(1,1,0)),f.x),f.y),mix(mix(hN(i+vec3(0,0,1)),hN(i+vec3(1,0,1)),f.x),mix(hN(i+vec3(0,1,1)),hN(i+vec3(1,1,1)),f.x),f.y),f.z); }`;
/** street lamps stand every 20 m on both sides of every street (60 m grid, 6.6 m from the middle, lamp head 5.2 m up) */
export const LAMP_GLSL = `uniform vec4 uLamp; uniform vec3 uLampC; uniform float uLampOk;
  float lampOn(vec2 q){ if(abs(q.x) > 372. || q.y < -318. || q.y > 312.) return 0.; float d = length(q-uLamp.xy); return smoothstep(0., 9., uLamp.z-d)*step(hN(vec3(floor(q+.5), 7.)), uLampOk); }
  float lampOne(vec2 q, vec3 p, vec3 n){ vec3 l = vec3(q.x, 5.2, q.y)-p; float d2 = dot(l,l); return lampOn(q)*max(0., dot(n, l)/sqrt(d2)*.85+.15)*(1./(1.+d2*.045))*smoothstep(420., 60., d2); }
  float lampLight(vec3 p, vec3 n){ if(uLamp.w <= 0.) return 0.; float s = 0.; vec2 c = floor(p.xz/60.+.5)*60.; vec2 al = floor(p.xz/20.)*20.+10.; s += lampOne(vec2(c.x-6.6, al.y), p, n) + lampOne(vec2(c.x+6.6, al.y), p, n); s += lampOne(vec2(al.x, c.y-6.6), p, n) + lampOne(vec2(al.x, c.y+6.6), p, n); return s*uLamp.w; }`;
/** stored light, street lamps, snow, frost and rain for any standard material; `baked` false = a loose thing that takes the average light */
export function setLight<T extends THREE.MeshStandardMaterial>(m: T, baked: boolean, snow = 1, gray = 0, calm = 0): T {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, BAKE);
    s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>\n${baked ? "attribute vec4 bake;" : "uniform vec3 uProp;"} varying vec3 vBk, vWp, vWn; uniform vec3 uPop;`)
      .replace("#include <begin_vertex>", `#include <begin_vertex>
 if(uPop.x > .5){ mat4 mQ = modelMatrix;
 #ifdef USE_INSTANCING
 mQ = modelMatrix*instanceMatrix;
 #endif
 vec4 pw = mQ*vec4(transformed,1.); vec2 bc = (floor(pw.xz/60.)+.5)*60.; float pk = clamp((bc.y+18.*sin(bc.x*.05)-uPop.y)/uPop.z, 0., 1.), pe = 1.-pow(1.-pk,3.); pe = pe*(1.+.22*sin(pk*3.14159)*(1.-pk)*1.6); if(pw.y > .2 && abs(pw.x) < 372. && pw.z < 312. && pw.z > -326.) transformed.y *= pe; }\n vBk = ${baked ? "bake.rgb*bake.rgb" : "uProp"}; mat4 mW = modelMatrix;\n #ifdef USE_INSTANCING\n mW = modelMatrix*instanceMatrix;\n #endif\n vWp = (mW*vec4(transformed,1.)).xyz; vWn = normalize(mat3(mW)*objectNormal);`);
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\n varying vec3 vBk, vWp, vWn; uniform vec3 uMoon, uBed, uGlow; uniform float uSnow, uFrost, uWet, uTime, uWin; ${NOISE} ${LAMP_GLSL}
      float snowAt(){ if(uSnow <= 0.) return 0.; vec3 n = normalize(vWn); return smoothstep(.30,.72, n.y*.95 + (nN(vWp*2.1)-.5)*.35 + (nN(vWp*9.)-.5)*.2 - (1.-uSnow)*1.2)*step(.2,n.y); }`)
      .replace("#include <map_fragment>", `#include <map_fragment>\n ${gray ? `{ vec3 mp = diffuseColor.rgb/max(diffuse, vec3(.001)); mp = mix(mp, vec3(dot(mp, vec3(.3,.55,.15))), ${gray.toFixed(2)}); ${calm ? `mp = mix(mp, vec3(uMean), ${calm.toFixed(2)});` : ""} diffuseColor.rgb = diffuse*mp; }` : ""}`)
      .replace("#include <roughnessmap_fragment>", `#include <roughnessmap_fragment>\n float sK = ${snow ? "snowAt()" : "0."}; ${snow ? `if(uFrost > 0.){ float fr = uFrost*clamp(normalize(vWn).y*.6+.4,0.,1.)*(.45+.55*smoothstep(.3,.8,nN(vWp*41.)*.6+nN(vWp*9.)*.4)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62,.74,.90), fr*.30); }
        if(uWet > 0.){ float up = smoothstep(.5,.95,normalize(vWn).y), pd = smoothstep(.46,.60,nN(vec3(vWp.xz*.33,1.))*.7+nN(vec3(vWp.xz*1.3,4.))*.3)*up; diffuseColor.rgb *= 1.-uWet*(.30+.20*pd); roughnessFactor = mix(roughnessFactor, mix(roughnessFactor*.45, .03, pd), uWet); }` : ""} diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62,.72,.90)*(.86+.14*nN(vWp*30.)), sK); roughnessFactor = mix(roughnessFactor, .75, sK);`)
      .replace("#include <metalnessmap_fragment>", `#include <metalnessmap_fragment>\n metalnessFactor *= 1.-sK;`)
      .replace("#include <lights_fragment_maps>", `#include <lights_fragment_maps>\n irradiance += vBk.x*uMoon + vBk.y*uBed + vBk.z*uGlow + uLampC*lampLight(vWp, normalize(vWn))*2.6; float occ = clamp(vBk.x*1.4 + vBk.z*1.2 + vBk.y*2. + .06, 0., 1.); iblIrradiance = mix(vec3(dot(iblIrradiance, vec3(.3,.55,.15))), iblIrradiance, .35)*occ*.55; radiance *= mix(occ, 1., .25);`);
  }; m.customProgramCacheKey = () => `lit${baked}${snow}${gray}${calm}`; return m;
}
/** adds to a material that already went through setLight */
export const patch = <T extends THREE.Material>(m: T, key: string, fn: (s: THREE.WebGLProgramParametersWithUniforms) => void): T => { const prev = m.onBeforeCompile, k = m.customProgramCacheKey(); m.onBeforeCompile = (s, r) => { prev.call(m, s, r); fn(s); }; m.customProgramCacheKey = () => k + key; return m; };
export interface PbrOpt { size?: number; tint?: string; normal?: number; rough?: number; metal?: number; env?: number; baked?: boolean; snow?: number; side?: THREE.Side; gray?: number; lift?: number; /** 0 to 1: how much of the stains and clouds of the scan are taken away */ calm?: number }
/** average colour of the scans (sRGB, measured): dividing by it makes `tint` the real colour of the finished surface */
const MEAN: Record<string, [number, number, number]> = { white_plaster_rough_01: [129, 117, 90], patterned_slate_tiles: [60, 57, 54], oak_wood_planks: [169, 122, 87], metal_plate_02: [87, 75, 64], poly_wool_herringbone: [126, 122, 117], leafy_grass: [157, 136, 92], aerial_grass_rock: [118, 101, 37], bark_brown_02: [99, 90, 67], red_laterite_soil_stones: [105, 65, 48] };
/** a scanned material; `size` = metres that one texture tile covers */
export function pbr(id: string, o: PbrOpt = {}) {
  const k = 1 / (o.size ?? 1), T = (s: string, c: boolean) => { const t = tex(`tex/${id}_${s}.jpg`, c); t.repeat.set(k, k); return t; }, a = T("a", false);
  const m = new THREE.MeshStandardMaterial({ map: T("d", true), normalMap: T("n", false), roughnessMap: a, metalness: o.metal ?? 0, roughness: o.rough ?? 1, envMapIntensity: o.env ?? 0.6, side: o.side ?? THREE.FrontSide }); m.color.set(o.tint ?? "#ffffff").multiplyScalar(o.lift ?? 1); { const q = MEAN[id]; if (q) { const c = new THREE.Color(`rgb(${q.join(",")})`), l = c.r * 0.3 + c.g * 0.55 + c.b * 0.15, g = o.gray ?? 0; m.color.r /= lerp(c.r, l, g); m.color.g /= lerp(c.g, l, g); m.color.b /= lerp(c.b, l, g); } } m.normalScale.setScalar(o.normal ?? 1);
  const q = MEAN[id], mean = q ? new THREE.Color(`rgb(${q.join(",")})`) : new THREE.Color(1, 1, 1), l = mean.r * 0.3 + mean.g * 0.55 + mean.b * 0.15, r = setLight(m, o.baked ?? false, o.snow ?? 1, o.gray ?? 0, o.calm ?? 0); return o.calm ? patch(r, "", (s) => { s.uniforms.uMean = { value: l }; s.fragmentShader = "uniform float uMean;\n" + s.fragmentShader; }) : r;
}
/** plain-coloured but still lit by the room */
export const paint = (c: string, o: THREE.MeshPhysicalMaterialParameters = {}, snow = 0) => setLight(new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.5, ...o }), false, snow);
/** round trees and hedges: clumps of leaves with dark gaps instead of smooth balls; k = clumps per metre */
export const foliage = (k: number) => { const m = paint("#ffffff", { roughness: 0.8, side: THREE.DoubleSide }); return patch(m, "leafball" + k, (s) => { s.fragmentShader = s.fragmentShader.replace("#include <map_fragment>", `#include <map_fragment>\n vec3 lp = vWp*${(k * 3.6).toFixed(2)}; vec3 lc_ = floor(lp); float l1 = nN(lp), l2 = nN(lp*2.3+7.), big = nN(vWp*${(k * 0.6).toFixed(2)}); float lf = l1*.6+l2*.4; float ndv = abs(dot(normalize(vWn), normalize(cameraPosition-vWp))), lod = smoothstep(26., 90., length(cameraPosition-vWp)); if(lf < mix(.62, .30, smoothstep(.0,.55,ndv))*(1.-lod)) discard; diffuseColor.rgb *= mix(vec3(.16,.26,.10), vec3(1.15,1.15,.75), smoothstep(.30,.78,lf))*(.55+.75*big); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb*vec3(1.5,1.3,.5), step(.74,l2)*.6);`).replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>\n { vec3 g = vec3(nN(lp+3.), nN(lp+11.), nN(lp+23.))-.5; normal = normalize(normal+(viewMatrix*vec4(g,0.)).xyz*2.1); }`); }); };
export const brass = (o: { rough?: number; tint?: string; baked?: boolean } = {}) => { const m = pbr("metal_plate_02", { size: 0.7, metal: 1, rough: o.rough ?? 0.75, normal: 0.35, env: 1.15, baked: o.baked }); m.map = null; m.color.set(o.tint ?? PAL.brass); return m; };

/** reads the baked hall: one mesh per material */
export async function bakedSet(file: string, mats: Record<string, THREE.Material>) {
  const b = await bin(file), h = new DataView(b).getUint32(0, true), head = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, h))) as { mat: string; range: number; verts: number; tris: number; pos: number; nor: number; uv: number; bake: number; idx: number }[], o = 4 + h, g = new THREE.Group();
  for (const p of head) { const e = new THREE.BufferGeometry(), at = (n: string, a: THREE.TypedArray, s: number, norm = true) => e.setAttribute(n, new THREE.BufferAttribute(a, s, norm));
    const q = new Int16Array(b, o + p.pos, p.verts * 4), f = new Float32Array(p.verts * 3); for (let i = 0; i < p.verts; i++) for (let k = 0; k < 3; k++) f[i * 3 + k] = (q[i * 4 + k] / 32767) * p.range; at("position", f, 3, false); at("normal", new Int16Array(b, o + p.nor, p.verts * 4), 4); at("uv", new Float32Array(b, o + p.uv, p.verts * 2), 2, false); at("bake", new Uint8Array(b, o + p.bake, p.verts * 4), 4); e.setIndex(new THREE.BufferAttribute(new Uint32Array(b, o + p.idx, p.tris * 3), 1));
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
/** one small repeating picture: r g = slope of fine grain, b = soft noise, a = freckles. A lookup is far cheaper than computing noise per pixel. */
let grain: THREE.DataTexture | null = null;
export const grainTex = () => { if (grain) return grain; const N = 256, h = new Float32Array(N * N), d = new Uint8Array(N * N * 4), lat = (p: number, s: number) => (x: number, y: number) => { const f = N / p, X = Math.floor(x / f), Y = Math.floor(y / f), u = (x / f) % 1, v = (y / f) % 1, su = u * u * (3 - 2 * u), sv = v * v * (3 - 2 * v), r = (a: number, b: number) => rnd(((a % p) + p) % p + s * 100, ((b % p) + p) % p); return lerp(lerp(r(X, Y), r(X + 1, Y), su), lerp(r(X, Y + 1), r(X + 1, Y + 1), su), sv); }; const o = [[8, 0.45], [16, 0.27], [32, 0.17], [64, 0.11]].map(([p, a], i) => [lat(p, i + 1), a] as const); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) h[y * N + x] = o.reduce((s, [f, a]) => s + f(x, y) * a, 0); const fr = new Float32Array(N * N); for (let i = 0; i < 150; i++) { const cx = rnd(i, 1) * N, cy = rnd(i, 2) * N, r = 2.4 + 4.2 * rnd(i, 3) ** 2, k = 0.45 + 0.55 * rnd(i, 4), e = 1 + 0.5 * rnd(i, 5); for (let y = -9; y <= 9; y++) for (let x = -9; x <= 9; x++) { const q = Math.hypot(x * e, y), v = k * clamp01((r - q) / 1.8), j = ((Math.floor(cy + y) + N) % N) * N + ((Math.floor(cx + x) + N) % N); fr[j] = Math.max(fr[j], v); } } for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = y * N + x, dx = h[y * N + ((x + 1) % N)] - h[y * N + ((x + N - 1) % N)], dy = h[((y + 1) % N) * N + x] - h[((y + N - 1) % N) * N + x]; d[i * 4] = 128 + Math.max(-127, Math.min(127, dx * 900)); d[i * 4 + 1] = 128 + Math.max(-127, Math.min(127, dy * 900)); d[i * 4 + 2] = Math.round(clamp01((h[i] - 0.2) * 1.6) * 255); d[i * 4 + 3] = Math.round(fr[i] * 255); } grain = new THREE.DataTexture(d, N, N); grain.wrapS = grain.wrapT = THREE.RepeatWrapping; grain.magFilter = THREE.LinearFilter; grain.minFilter = THREE.LinearMipmapLinearFilter; grain.generateMipmaps = true; grain.needsUpdate = true; return grain; };
/** things a hand's width from a flame: keep their colour instead of burning out */
export const tame = <T extends THREE.Material>(m: T, k = 0.8): T => { const prev = m.onBeforeCompile, key = m.customProgramCacheKey(); m.onBeforeCompile = (s, r) => { prev.call(m, s, r); s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>", `{ float mx = max(1e-4, max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b))); outgoingLight *= ${k.toFixed(3)}*log(1.+mx/${k.toFixed(3)})/mx; }\n#include <opaque_fragment>`); }; m.customProgramCacheKey = () => key + "tame" + k; return m; };
export { lerp, rnd };
