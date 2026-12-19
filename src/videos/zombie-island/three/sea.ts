/**
 * Sky and sea. One GLSL sky function is shared by the dome and by the water's reflection, so the sea always mirrors the same dusk.
 * Water: displaced radial mesh that follows the camera, tileable wave normals, fresnel reflection, analytic reflections of the islands,
 * the mainland and up to 12 light sources (lamps, fires), shallows + moving surf taken from the islands' own height map.
 */
import * as THREE from "three";
import { rnd } from "../../mars-air/three/anim";
import { fbm } from "../../mars-air/three/mats";
import { PAL } from "../palette";

export const SUNDIR = new THREE.Vector3(-0.42, 0.015, -1).normalize();
export const COAST_Z = -690;

// ── textures (built once, deterministic, tileable) ──────────────────────────
let _waves: THREE.DataTexture | null = null, _clouds: THREE.DataTexture | null = null;
export function waveTex() {
  if (_waves) return _waves;
  const N = 256, h = new Float32Array(N * N), W: [number, number, number, number][] = [];
  for (let i = 0; i < 46; i++) { const r = 2 + Math.pow(rnd(i + 1), 1.6) * 26, a = (rnd(i * 3.1 + 7) - 0.5) * 2.3; W.push([Math.round(Math.cos(a) * r), Math.round(Math.sin(a) * r), rnd(i * 5.7) * 6.283, 1 / Math.pow(r, 0.95)]); }
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let s = 0; for (const [kx, ky, p, a] of W) { const v = Math.sin(((i * kx + j * ky) / N) * 6.28318 + p); s += a * (1 - Math.abs(v)) * 1.4 - a * 0.5; } h[j * N + i] = s; }
  const d = new Uint8Array(N * N * 4), at = (i: number, j: number) => h[((j + N) % N) * N + ((i + N) % N)];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const k = (j * N + i) * 4, dx = (at(i + 1, j) - at(i - 1, j)) * 1.5, dy = (at(i, j + 1) - at(i, j - 1)) * 1.5; d[k] = 127.5 + 127 * Math.max(-1, Math.min(1, dx)); d[k + 1] = 127.5 + 127 * Math.max(-1, Math.min(1, dy)); d[k + 2] = 127.5 + 60 * Math.max(-2, Math.min(2, at(i, j))); d[k + 3] = 255; }
  _waves = new THREE.DataTexture(d, N, N); _waves.wrapS = _waves.wrapT = THREE.RepeatWrapping; _waves.magFilter = THREE.LinearFilter; _waves.minFilter = THREE.LinearMipmapLinearFilter; _waves.generateMipmaps = true; _waves.anisotropy = 8; _waves.needsUpdate = true;
  return _waves;
}
export function cloudTex() {
  if (_clouds) return _clouds;
  const N = 256, d = new Uint8Array(N * N * 4), sm = (t: number) => t * t * (3 - 2 * t);
  const f = (x: number, y: number, s: number, o: number) => fbm(x * s + o, y * s * 1.0 + o * 1.7, 5);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const u = i / N, v = j / N, a = sm(u), b = sm(v), g = (s: number, o: number) => (f(u, v, s, o) * (1 - a) + f(u - 1, v, s, o) * a) * (1 - b) + (f(u, v - 1, s, o) * (1 - a) + f(u - 1, v - 1, s, o) * a) * b;
    const k = (j * N + i) * 4; d[k] = 255 * Math.min(1, g(6, 3)); d[k + 1] = 255 * Math.min(1, g(14, 40)); d[k + 2] = 255 * Math.min(1, g(3, 90)); d[k + 3] = 255;
  }
  _clouds = new THREE.DataTexture(d, N, N); _clouds.wrapS = _clouds.wrapT = THREE.RepeatWrapping; _clouds.magFilter = THREE.LinearFilter; _clouds.minFilter = THREE.LinearMipmapLinearFilter; _clouds.generateMipmaps = true; _clouds.needsUpdate = true;
  return _clouds;
}

export const skyU = { night: { value: 0 }, time: { value: 0 }, sun: { value: SUNDIR }, tCloud: { value: null as THREE.Texture | null }, doom: { value: 0.6 } };
const SKY = `uniform float night, time, doom; uniform vec3 sun; uniform sampler2D tCloud;
  vec3 skyCol(vec3 d, float q){ float y = max(d.y, 0.); vec2 h = normalize(d.xz+1e-5), sh = normalize(sun.xz); float s = clamp(dot(h, sh)*.5+.5, 0., 1.); float s4 = s*s*s*s; s4 *= s4;
    vec3 ink = vec3(.004,.006,.075), roy = vec3(.0,.018,.40), vio = vec3(.17,.0,.62), pin = vec3(1.,.06,.36), ora = vec3(1.,.36,.0), sunc = vec3(1.,.72,.12);
    vec3 c = mix(mix(pin*.60, ora*1.15, s4), pin*mix(.34,.95,s), smoothstep(.0,.06+.03*s4,y));
    c = mix(c, vio*.9, smoothstep(.03,.13+.07*s,y)); c = mix(c, roy, smoothstep(.10,.30+.06*s,y)); c = mix(c, ink, smoothstep(.30,.85,y));
    c += sunc*exp(-y*26.)*pow(s,60.)*1.5;
    vec3 n = mix(vec3(.02,.03,.36), vec3(.003,.006,.10), smoothstep(.0,.5,y)); n += vec3(.28,.0,.34)*exp(-y*13.)*(.35+.65*s);
    // clouds: long streaks, lit from below
    vec2 uv = d.xz/(y+.10); vec3 t1 = texture2D(tCloud, uv*vec2(.045,.12)+vec2(time*.00006,.0)).rgb; float m = t1.r; if(q>.5) m = m*.62 + .38*texture2D(tCloud, uv*vec2(.13,.36)+vec2(time*.00011,.3)).g;
    float cl = smoothstep(.50,.70,m)*smoothstep(.012,.07,y)*smoothstep(1.3,.28,y);
    vec3 lit = mix(mix(pin, ora, s4*.8)*1.05, vio*1.1, smoothstep(.06,.34,y)), shade = mix(vec3(.20,.0,.44), vec3(.02,.01,.28), smoothstep(.05,.4,y));
    c = mix(c, mix(shade, lit, smoothstep(.72,.52,m)), cl*.82);
    n = mix(n, vec3(.035,.02,.30)+vec3(.12,.0,.16)*s4, cl*.75);
    return mix(c, n, night); }`;

export function makeSky() {
  skyU.tCloud.value = cloudTex();
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(5200, 64, 40),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, uniforms: { ...skyU, stars: { value: 1 } },
      vertexShader: `varying vec3 p; void main(){ p = position; vec4 q = projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position = q.xyww; gl_Position.z = q.w*.99999; }`,
      fragmentShader: `varying vec3 p; uniform float stars; ${SKY}
        float h3(vec3 q){ return fract(sin(dot(q, vec3(12.9898,78.233,37.719)))*43758.5453); }
        void main(){ vec3 d = normalize(p); vec3 c = skyCol(normalize(vec3(d.x, max(d.y,.0005), d.z)), 1.);
          vec3 cell = floor(d*190.); float st = h3(cell); vec3 cc = (cell+.5)/190.; float sd = length(d-normalize(cc))*190.;
          float star = step(.9955, st)*smoothstep(.5,.0,sd)*(.55+.45*sin(time*.045+st*900.));
          c += stars*star*mix(vec3(.55,.85,1.), vec3(1.,.7,1.), h3(cell+3.))*2.8*smoothstep(.16-.1*night,.5-.3*night,d.y);
          gl_FragColor = vec4(c,1.); }`,
    }),
  );
  m.frustumCulled = false; m.renderOrder = -10;
  return m as THREE.Mesh<THREE.SphereGeometry, THREE.ShaderMaterial>;
}

export interface SeaLight { p: THREE.Vector3; c: THREE.Color; k: number }
export class Sea {
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  u: Record<string, THREE.IUniform>;
  static readonly MAX = 12;
  constructor(height: THREE.Texture, islands: number[], size: number) {
    this.u = {
      ...skyU, tWave: { value: waveTex() }, tH: { value: height }, size: { value: size }, isl: { value: islands }, tide: { value: 0 }, cam: { value: new THREE.Vector3() }, amp: { value: 1 },
      lp: { value: Array.from({ length: Sea.MAX }, () => new THREE.Vector3()) }, lc: { value: Array.from({ length: Sea.MAX }, () => new THREE.Vector3()) }, haze: { value: 0.00042 },
    };
    const R = 150, A = 128, pos: number[] = [0, 0, 0], idx: number[] = [];
    for (let r = 0; r < R; r++) { const rad = 0.6 * Math.pow(9000 / 0.6, r / (R - 1)); for (let a = 0; a < A; a++) { const t = ((a + (r % 2) * 0.5) / A) * 6.28318; pos.push(Math.cos(t) * rad, 0, Math.sin(t) * rad); } }
    for (let a = 0; a < A; a++) idx.push(0, 1 + ((a + 1) % A), 1 + a);
    for (let r = 0; r < R - 1; r++) for (let a = 0; a < A; a++) { const p = 1 + r * A + a, q = 1 + r * A + ((a + 1) % A); idx.push(p, q, p + A, q, q + A, p + A); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
    const m = new THREE.ShaderMaterial({
      uniforms: this.u,
      vertexShader: `uniform float time, tide, amp; uniform vec3 cam; varying vec3 w; varying float hh;
        float wv(vec2 p, vec2 d, float l, float s){ float k = 6.2831/l; float x = sin(dot(p,d)*k + time*s); return x; }
        void main(){ vec3 p = position + vec3(cam.x, 0., cam.z); float f = exp(-length(position.xz)/170.)*amp; vec2 q = p.xz;
          float h = wv(q, normalize(vec2(.9,.5)), 31., .020)*.26 + wv(q, normalize(vec2(.3,1.)), 17., .029)*.15 + wv(q, normalize(vec2(-.6,.8)), 9.3, .041)*.07 + wv(q, normalize(vec2(1.,-.25)), 5.1, .058)*.035;
          p.y = tide + h*f; hh = h*f; w = p; gl_Position = projectionMatrix*viewMatrix*vec4(p,1.); }`,
      fragmentShader: `varying vec3 w; varying float hh; uniform sampler2D tWave, tH; uniform vec3 cam; uniform float size, tide, haze; uniform float isl[4]; uniform vec3 lp[${Sea.MAX}], lc[${Sea.MAX}]; ${SKY}
        float land(vec2 p){ float h = -9.; for(int i=0;i<4;i++){ vec2 q = (p-vec2(isl[i],0.))/size+.5; if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.) h = texture2D(tH, q).r; } return h; }
        void main(){ vec3 v = w - cam; float dist = length(v); v /= dist; vec2 p = w.xz; float t = time;
          vec3 a = texture2D(tWave, p*.0115 + vec2(.00022,.00009)*t).rgb*2.-1., b = texture2D(tWave, p.yx*.031 + vec2(-.00035,.00028)*t).rgb*2.-1., c = texture2D(tWave, p*.093 + vec2(.0007,-.0006)*t).rgb*2.-1., e = texture2D(tWave, p*.0029 - vec2(.00007,.00005)*t).rgb*2.-1.;
          float nearK = exp(-dist/140.);
          vec2 n2 = e.xy*.45 + a.xy*.55 + b.yx*.45 + c.xy*(.15+.5*nearK); float rough = mix(.16,.085,smoothstep(60.,900.,dist));
          vec3 n = normalize(vec3(-n2.x*rough, 1., -n2.y*rough));
          float ndv = max(dot(n,-v), .0); float F = .025 + .975*pow(1.-ndv, 5.); F = min(F, .80);
          vec3 r = reflect(v, n); r.y = abs(r.y)+.004; r = normalize(r);
          r.y += .10*(1.-ndv); r = normalize(r); vec3 refl = skyCol(r, 0.); float rs = pow(clamp(dot(normalize(r.xz), normalize(sun.xz))*.5+.5,0.,1.), 14.); refl *= mix(vec3(.42,.62,1.05), vec3(1.), rs);
          // the mainland and the islands stand in the reflection
          if(r.z < -.01){ float k = (${COAST_Z.toFixed(1)} - w.z)/r.z; if(k>0.){ float hy = r.y*k, hx = w.x + r.x*k; float top = 26. + 34.*texture2D(tCloud, vec2(hx*.00052,.31)).g; refl = mix(refl, vec3(.030,.0,.13)*(1.-.5*night)+vec3(.55,.08,.0)*doom*texture2D(tCloud, vec2(hx*.0017,.77)).r*.35, smoothstep(top+9., top-6., hy)*.92); } }
          for(int i=0;i<4;i++){ vec3 o = (w-vec3(isl[i],0.,0.))/vec3(188.,34.,176.), dd = r/vec3(188.,34.,176.); float A = dot(dd,dd), B = dot(o,dd), C = dot(o,o)-1.; float D = B*B-A*C; if(D>0. && -B+sqrt(D)>0. && C>0.) refl = mix(refl, vec3(.012,.012,.11), smoothstep(0., .25*A, D)*.8); }
          float h = land(p + n2*1.2), depth = tide - h;
          vec3 deep = mix(vec3(.0,.012,.17), vec3(.0,.006,.10), night), shal = mix(vec3(.0,.30,.62), vec3(.0,.09,.34), night);
          float sh = exp(-max(depth,0.)*.42); vec3 body = mix(deep, shal, sh*.85) + vec3(.0,.10,.30)*(1.-night*.6)*max(hh,0.)*1.4;
          vec3 col = mix(body, refl, F);
          for(int i=0;i<${Sea.MAX};i++){ vec3 L = lp[i]-w; float d2 = dot(L,L); L *= inversesqrt(d2); vec3 R = r; float al = max(dot(normalize(vec3(R.x,R.y*.34,R.z)), normalize(vec3(L.x,L.y*.34,L.z))), 0.); float sp = pow(al, 900.)*3.4 + pow(al, 140.)*.10; col += lc[i]*sp*(.15+F)*(1./(1.+d2*.0000022)); }
          // surf
          float ph = depth*1.9 + .0*t, band = sin(ph*3.1416 + t*.032 + a.z*2.2 + e.z*3.); float fz = (a.z*.5+c.z*.5)*.5+.5;
          float foam = smoothstep(1.5,.0,depth)*smoothstep(.30,.85, band*.5+.5)*smoothstep(.28,.62,fz) + smoothstep(.34,.02,depth)*.8; foam *= step(-2., h);
          foam += smoothstep(.30,.52,hh+.10*a.z)*smoothstep(.55,.8,fz)*.5*nearK;
          col = mix(col, mix(vec3(.80,.62,.98), vec3(.34,.46,.95), night), clamp(foam,0.,1.)*.72);
          vec3 hz = skyCol(normalize(vec3(v.x,.003,v.z)), 0.); col = mix(hz, col, exp(-pow(dist*.00052,2.2)));
          gl_FragColor = vec4(col, 1.); }`,
    });
    this.mesh = new THREE.Mesh(g, m); this.mesh.frustumCulled = false; this.mesh.renderOrder = -5;
  }
  update(cam: THREE.Vector3, tide: number, lights: SeaLight[], amp = 1) {
    this.u.cam.value.copy(cam); this.u.tide.value = tide; this.u.amp.value = amp;
    for (let i = 0; i < Sea.MAX; i++) { const l = lights[i]; (this.u.lp.value as THREE.Vector3[])[i].copy(l ? l.p : new THREE.Vector3(0, 1, 0)); (this.u.lc.value as THREE.Vector3[])[i].set(l ? l.c.r * l.k : 0, l ? l.c.g * l.k : 0, l ? l.c.b * l.k : 0); }
  }
}
void PAL;
