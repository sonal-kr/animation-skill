/**
 * One film, many places. Every place is a Place: its own THREE.Scene, camera, lens and a fixed set of lights (so shaders never recompile).
 * A part is a list of shots; each shot names a place and draws it as a pure function of the global frame.
 */
import * as THREE from "three";
import { clamp01, ss, track, wob, type Key } from "../../mars-air/three/anim";
import { col, glow, halo, mesh, softTex } from "../../mars-air/three/mats";
import type { Lens, World } from "../../zombie-island/three/engine";
import { PAL } from "../palette";

export type V3 = [number, number, number];
/** camera key: frame, position, look-at, field of view */
export const K = (f: number, p: V3, l: V3, fov = 32): Key => ({ f, v: [...p, ...l, fov] });
export interface CamOpt { hand?: number; roll?: number; focus?: V3 | THREE.Vector3; blur?: number; shake?: number }
export interface Grade { exposure?: number; vignette?: number; fade?: number; bloom?: number; ao?: number; aoK?: number; sat?: number }

export class Place {
  scene = new THREE.Scene(); camera = new THREE.PerspectiveCamera(32, 16 / 9, 0.05, 900);
  lens: Lens = { focus: 0, aperture: 0, bloom: 1, exposure: 1.05, vignette: 0.62, saturation: 1.1, ao: 0.4, aoK: 0.8, lift: new THREE.Color(0.004, 0, 0.018) };
  key = new THREE.SpotLight("#ffffff", 0, 0, 0.6, 0.7, 1.4); rimA = new THREE.DirectionalLight(PAL.cyan, 0); rimB = new THREE.DirectionalLight(PAL.pink, 0); hemi = new THREE.HemisphereLight(PAL.azure, PAL.plum, 0.25);
  pA = new THREE.PointLight(PAL.cyan, 0, 0, 1.6); pB = new THREE.PointLight(PAL.purple, 0, 0, 1.6); look = new THREE.Vector3();
  constructor(env: THREE.Texture, o: { fog?: string; fogK?: number; env?: number; shadow?: number } = {}) {
    const { scene, key } = this; scene.environment = env; scene.environmentIntensity = o.env ?? 0.5; scene.background = col(o.fog ?? PAL.ink); if (o.fogK) scene.fog = new THREE.FogExp2(new THREE.Color(o.fog ?? PAL.ink), o.fogK);
    key.castShadow = true; key.shadow.mapSize.set(o.shadow ?? 1536, o.shadow ?? 1536); key.shadow.camera.near = 0.4; key.shadow.camera.far = 80; key.shadow.normalBias = 0.02; key.shadow.radius = 4; scene.add(key, key.target, this.rimA, this.rimA.target, this.rimB, this.rimB.target, this.hemi, this.pA, this.pB);
  }
  spot(p: V3, t: V3, k: number, c: string = "#FFF1E4", angle = 0.6, pen = 0.7) { const s = this.key; s.position.set(...p); s.target.position.set(...t); s.intensity = k; s.color.set(c); s.angle = angle; s.penumbra = pen; }
  rim(l: THREE.DirectionalLight, dir: V3, k: number, c: string) { l.position.set(...dir).multiplyScalar(20).add(this.look); l.target.position.copy(this.look); l.intensity = k; l.color.set(c); }
  point(l: THREE.PointLight, p: V3, k: number, c: string) { l.position.set(...p); l.intensity = k; l.color.set(c); }
  cam(keys: Key[], f: number, o: CamOpt = {}) {
    const c = track(keys, f), h = o.hand ?? 0.012, { camera, look } = this;
    camera.position.set(c[0] + wob(f, 1, 260) * h, c[1] + wob(f, 2, 310) * h, c[2] + wob(f, 5, 290) * h); look.set(c[3] + wob(f, 3, 280) * h, c[4] + wob(f, 4, 330) * h, c[5]);
    if (o.shake) { camera.position.x += Math.sin(f * 2.3) * o.shake; camera.position.y += Math.sin(f * 1.9 + 1) * o.shake; }
    camera.up.set(0, 1, 0); camera.lookAt(look); camera.rotateZ((o.roll ?? 0) + (o.shake ? Math.sin(f * 1.7) * o.shake * 0.25 : 0)); camera.fov = c[6]; camera.updateMatrixWorld();
    const t = o.focus; this.lens.aperture = t ? o.blur ?? 0.3 : 0; this.lens.focus = t ? camera.position.distanceTo(t instanceof THREE.Vector3 ? t : new THREE.Vector3(...t)) : 0;
  }
  grade(g: Grade = {}) { const l = this.lens; l.exposure = g.exposure ?? 1.05; l.vignette = g.vignette ?? 0.62; l.fade = g.fade ?? 0; l.bloom = g.bloom ?? 1; l.ao = g.ao ?? 0.4; l.aoK = (g.aoK ?? 0.8) * (1 - (g.fade ?? 0)); l.saturation = g.sat ?? 1.1; }
}

export interface Shot { a: number; b: number; draw: (f: number, m: Movie) => Place }
/** the film world handed to ThreeFilm: builds a place the first time a shot needs it */
export class Movie implements World {
  private made = new Map<unknown, Place>(); private now!: Place;
  constructor(private env: THREE.Texture, private shots: Shot[]) { this.update(shots[0].a); }
  get scene() { return this.now.scene; } get camera() { return this.now.camera; } get lens() { return this.now.lens; }
  /** get or build a place */
  at<T extends Place>(C: new (env: THREE.Texture) => T): T { let p = this.made.get(C); if (!p) { p = new C(this.env); this.made.set(C, p); } return p as T; }
  update(f: number) { const s = this.shots.find((q) => f >= q.a && f < q.b) ?? (f < this.shots[0].a ? this.shots[0] : this.shots[this.shots.length - 1]); this.now = s.draw(f, this); this.now.camera.aspect = 16 / 9; }
}

// ── polished floor: a real mirror of the room, softened and broken up like wet stone ────────────────
export class Mirror extends THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial> {
  static all = new Set<Mirror>(); private rt: THREE.WebGLRenderTarget; private vc = new THREE.PerspectiveCamera(); u: Record<string, THREE.IUniform>;
  constructor(size: number, o: { base?: string; k?: number; soft?: number; grid?: number; gridC?: string; round?: boolean; res?: number } = {}) {
    const u = { t: { value: null as THREE.Texture | null }, m: { value: new THREE.Matrix4() }, base: { value: col(o.base ?? PAL.night) }, k: { value: o.k ?? 0.55 }, soft: { value: o.soft ?? 1 }, grid: { value: o.grid ?? 0 }, gc: { value: col(o.gridC ?? PAL.blue, 0.5) }, fogC: { value: col(PAL.ink) }, fogK: { value: 0 }, R: { value: size / 2 }, lit: { value: 0 }, lc: { value: col(PAL.violet) }, lp: { value: new THREE.Vector3() } };
    super(o.round ? new THREE.CircleGeometry(size / 2, 96) : new THREE.PlaneGeometry(size, size), new THREE.ShaderMaterial({ uniforms: u,
      vertexShader: `uniform mat4 m; varying vec4 q; varying vec3 w; void main(){ vec4 p = modelMatrix*vec4(position,1.); w = p.xyz; q = m*p; gl_Position = projectionMatrix*viewMatrix*p; }`,
      fragmentShader: `uniform sampler2D t; uniform vec3 base, gc, fogC, lc, lp; uniform float k, soft, grid, fogK, lit; varying vec4 q; varying vec3 w;
        float h(vec2 p){ return fract(sin(dot(p, vec2(41.3,289.1)))*43758.5453); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
        void main(){ vec3 v = cameraPosition - w; float d = length(v); v /= d; float fr = .18 + .82*pow(1.-max(v.y,0.), 2.6);
          float wet = .55 + .45*smoothstep(.25,.7, n(w.xz*.55)*.6+n(w.xz*2.1)*.4); vec2 uv = q.xy/q.w; vec2 b = (vec2(n(w.xz*7.),n(w.xz*7.+9.))-.5)*.006*soft; float s = soft*(1.4-wet);
          vec3 c = vec3(0.); float ws = 0.; for(int i=-4;i<=4;i++){ float a = float(i)/4.; float g = exp(-a*a*2.2); c += min(texture2D(t, uv+b+vec2(a*.0024,a*.013)*s).rgb, vec3(5.))*g; ws += g; } c /= ws;
          vec3 o = base*(.55+.45*wet) + c*k*fr*wet; float r = length(w.xz-lp.xz); o += lc*lit*exp(-r*r*.12);
          if (grid > 0.) { vec2 g = abs(fract(w.xz/grid-.5)-.5)*grid; float e = min(g.x,g.y); float l = (1.-smoothstep(.0, .012+d*.0011, e))*exp(-d*.03); o += gc*l; }
          o = mix(fogC, o, exp(-fogK*fogK*d*d)); gl_FragColor = vec4(o,1.); }` }));
    Mirror.all.add(this); this.u = u; this.rotation.x = -Math.PI / 2; const res = o.res ?? 0.5; this.rt = new THREE.WebGLRenderTarget(16, 16, { type: THREE.HalfFloatType, samples: 2 }); u.t.value = this.rt.texture;
    const n = new THREE.Vector3(0, 1, 0), pl = new THREE.Plane(), P = new THREE.Vector4(), Q = new THREE.Vector4(), v = new THREE.Vector3(), tg = new THREE.Vector3(), up = new THREE.Vector3(), sz = new THREE.Vector2();
    this.onBeforeRender = (r, scene, camera) => {
      const cam = camera as THREE.PerspectiveCamera, y = this.getWorldPosition(v).y; if (cam === this.vc || cam.position.y <= y) return; const cur = r.getRenderTarget(); if (cur) sz.set(cur.width, cur.height); else r.getSize(sz); const W = Math.max(16, Math.round(sz.x * res)), H = Math.max(16, Math.round(sz.y * res)); if (this.rt.width !== W) this.rt.setSize(W, H);
      if (scene.fog instanceof THREE.FogExp2) { u.fogC.value.copy(scene.fog.color); u.fogK.value = scene.fog.density; }
      const c = this.vc; c.fov = cam.fov; c.aspect = cam.aspect; c.near = cam.near; c.far = cam.far; c.position.set(cam.position.x, 2 * y - cam.position.y, cam.position.z); cam.getWorldDirection(tg); up.set(0, 1, 0).applyQuaternion(cam.quaternion); tg.y *= -1; up.y *= -1; c.up.copy(up); c.lookAt(tg.add(c.position)); c.updateMatrixWorld(); c.projectionMatrix.copy(cam.projectionMatrix);
      u.m.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
      pl.setFromNormalAndCoplanarPoint(n, tg.set(0, y + 0.002, 0)).applyMatrix4(c.matrixWorldInverse); P.set(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant); const e = c.projectionMatrix.elements; Q.set((Math.sign(P.x) + e[8]) / e[0], (Math.sign(P.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); P.multiplyScalar(2 / P.dot(Q)); e[2] = P.x; e[6] = P.y; e[10] = P.z + 1; e[14] = P.w;
      const hid = [...Mirror.all].filter((q) => q.visible); hid.forEach((q) => (q.visible = false)); const sh = r.shadowMap.autoUpdate; r.shadowMap.autoUpdate = false; r.setRenderTarget(this.rt); r.clear(); r.render(scene, c); r.shadowMap.autoUpdate = sh; r.setRenderTarget(cur); hid.forEach((q) => (q.visible = true));
    };
  }
  /** pool of light on the floor under a glowing body */
  pool(p: V3, c: string, k: number) { this.u.lp.value.set(...p); this.u.lc.value.set(c); this.u.lit.value = k; }
}

// ── atmosphere ──────────────────────────────────────────────────────────────
const h1 = (i: number, s = 0) => { const x = Math.sin(i * 127.1 + s * 311.7 + 1.3) * 43758.5453; return x - Math.floor(x); };
/** drifting motes in a box; GPU driven, one draw call */
export class Dust extends THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial> {
  constructor(n: number, box: V3, c: string, size = 0.05, k = 1, vel: V3 = [0.05, 0.08, 0.03]) {
    const g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), s = new Float32Array(n); for (let i = 0; i < n; i++) { p.set([h1(i, 1), h1(i, 2), h1(i, 3)], i * 3); s[i] = h1(i, 4); } g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("s", new THREE.BufferAttribute(s, 1));
    super(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 }, box: { value: new THREE.Vector3(...box) }, vel: { value: new THREE.Vector3(...vel) }, c: { value: col(c, k) }, z: { value: size }, map: { value: softTex() } },
      vertexShader: `attribute float s; uniform float t, z; uniform vec3 box, vel; varying float a; void main(){ vec3 q = fract(position + vel*t*(.4+s)/box + .02*sin(t*.4*(1.+s)+position.yzx*30.)); a = (.25+.75*s*s)*smoothstep(0.,.12,q.y)*smoothstep(1.,.85,q.y); vec4 m = modelViewMatrix*vec4((q-.5)*box,1.); gl_Position = projectionMatrix*m; float px = z*(.4+s)*900./max(-m.z,.2); a *= smoothstep(.25,1.4,-m.z); gl_PointSize = clamp(px,1.,46.); }`,
      fragmentShader: `uniform vec3 c; uniform sampler2D map; varying float a; void main(){ gl_FragColor = vec4(c*a*texture2D(map, gl_PointCoord).r, 1.); }` })); this.frustumCulled = false;
  }
  at(f: number, k?: number) { this.material.uniforms.t.value = f / 60; if (k !== undefined) this.visible = k > 0.005; }
}
/** soft light shaft: open cone, bright at the lamp, faded at grazing edges */
export const shaft = (r0: number, r1: number, h: number, c: string, k: number) => {
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { c: { value: col(c) }, k: { value: k }, t: { value: 0 } },
    vertexShader: `varying vec2 u; varying vec3 n, v; void main(){ u = uv; vec4 m = modelViewMatrix*vec4(position,1.); n = normalize(normalMatrix*normal); v = normalize(-m.xyz); gl_Position = projectionMatrix*m; }`,
    fragmentShader: `varying vec2 u; varying vec3 n, v; uniform vec3 c; uniform float k, t; void main(){ float e = pow(abs(dot(normalize(n), normalize(v))), 2.2); float s = .8+.2*sin(u.x*50.+t*.3)*sin(u.x*23.-t*.2); gl_FragColor = vec4(c*k*e*s*pow(max(u.y,0.),1.5), 1.); }` });
  const o = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, 48, 1, true), m); o.geometry.translate(0, -h / 2, 0); return o;
};
/** instanced boxes with per-item colour; matrix from a callback */
export const boxes = (n: number, m: THREE.Material, g: THREE.BufferGeometry = new THREE.BoxGeometry(1, 1, 1)) => { const o = new THREE.InstancedMesh(g, m, n); o.frustumCulled = false; return o; };
const _m = new THREE.Matrix4(), _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3();
export const put = (o: THREE.InstancedMesh, i: number, p: V3, s: V3 | number, r: V3 = [0, 0, 0]) => { _p.set(...p); _q.setFromEuler(_e.set(...r)); if (typeof s === "number") _s.setScalar(s); else _s.set(...s); o.setMatrixAt(i, _m.compose(_p, _q, _s)); };
export const done = (o: THREE.InstancedMesh) => { o.instanceMatrix.needsUpdate = true; if (o.instanceColor) o.instanceColor.needsUpdate = true; };
export { clamp01, ss, wob, col, glow, halo, mesh, h1 };
/** 0 to 1 with overshoot, for things that land */
export const land = (f: number, a: number, n = 16) => { const x = (f - a) / n; return x <= 0 ? 0 : x >= 2.2 ? 1 : 1 - Math.exp(-4.2 * x) * Math.cos(5.2 * x); };
export const show = (o: THREE.Object3D, k: number) => { o.visible = k > 0.002; if (o.visible) o.scale.setScalar(k); };
