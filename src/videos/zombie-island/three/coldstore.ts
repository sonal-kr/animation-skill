/** The cold store (a freezer row behind glass) and the frost that grows over the lens. The freezer set is reused for Cinder's frozen people in later parts. */
import * as THREE from "three";
import { clamp01, rnd } from "../../mars-air/three/anim";
import { EXTRAS, type Colonist } from "../../mars-air/three/colonist";
import { canvasTex, glow, label, mesh, setGlow, softTex } from "../../mars-air/three/mats";
import { PAL } from "../palette";
import { Bag, cyl, unitBox, type V3 } from "./bag";
import { rbox } from "../../mars-air/three/mats";
import { islander } from "./lamproom";

let _frost: THREE.Texture | null = null;
/** ice crystals: r = growth order (0 first … 1 last), g = bright ridge */
export function frostTex() {
  if (_frost) return _frost;
  _frost = canvasTex(1024, 1024, (x) => {
    x.fillStyle = "rgb(255,0,0)"; x.fillRect(0, 0, 1024, 1024); let s = 1;
    const fern = (px: number, py: number, a: number, len: number, d: number, w: number) => {
      const n = Math.max(3, Math.round(len / 13)); let X = px, Y = py;
      for (let i = 0; i < n; i++) { s++; const k = i / n, b = a + (rnd(s) - 0.5) * 0.28, nx = X + Math.cos(b) * 13, ny = Y + Math.sin(b) * 13, e = Math.hypot(nx - 512, ny - 512) / 724, r = Math.round(235 * Math.min(1, Math.max(0, 1.04 - e))); x.strokeStyle = `rgb(${r},${Math.round(150 + 105 * rnd(s + 3))},0)`; x.lineWidth = Math.max(1, w * (1 - k)); x.beginPath(); x.moveTo(X, Y); x.lineTo(nx, ny); x.stroke(); X = nx; Y = ny; a = b; if (d > 0 && i % 2 === 1) for (const q of [-1, 1]) if (rnd(s + q * 7) > 0.25) fern(X, Y, a + q * (0.85 + 0.25 * rnd(s + 11)), len * 0.42 * (1 - k * 0.6), d - 1, w * 0.5); }
    };
    for (let i = 0; i < 58; i++) { const t = (i / 58) * 6.283 + rnd(i) * 0.1, R = 760 - rnd(i * 3) * 420; fern(512 + Math.cos(t) * R, 512 + Math.sin(t) * R, t + Math.PI + (rnd(i * 5) - 0.5) * 0.9, 300 + rnd(i * 7) * 260, 2, 8); }
  }, false);
  _frost.generateMipmaps = true;
  return _frost;
}
const FROST = `uniform sampler2D tF; uniform float k; float grow(vec2 u, out float ridge){ vec4 a = texture2D(tF, u); float e = length((u-.5)*vec2(1.,1.))*1.414; float soft = clamp((e - (1.15-k*1.3))*3.2, 0., 1.); float c = (1.-smoothstep(k*1.12-.07, k*1.12, a.r))*step(a.r,.985); ridge = a.g*c; return clamp(max(soft, c*.85)*smoothstep(0.,.08,k), 0., 1.); }`;

/** frost over the lens: lives on the camera, covers everything at k = 1 */
export class FrostVeil {
  mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  constructor() {
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: { tF: { value: frostTex() }, k: { value: 0 } }, vertexShader: `varying vec2 q; void main(){ q = vec2(uv.x, (uv.y-.5)*.5625+.5); gl_Position = vec4(position.xy, 0., 1.); }`, fragmentShader: `varying vec2 q; ${FROST} void main(){ float r; float a = grow(q, r); float e = length(q-.5); vec3 c = mix(mix(vec3(.02,.13,.60), vec3(.10,.40,.95), smoothstep(.0,.55,e)), vec3(.74,.95,1.), smoothstep(.25,1.,r)); gl_FragColor = vec4(c, a); }` }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 99;
  }
  set(k: number) { this.mesh.visible = k > 0.002; this.mesh.material.uniforms.k.value = k; }
}

/** a steel shutter that falls across the lens (y: 1 above the picture, 0 covering it, −1 gone below) */
export class Shutter {
  mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>;
  constructor() {
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2.3), new THREE.ShaderMaterial({ depthTest: false, depthWrite: false, transparent: true, uniforms: { y: { value: 1 } }, vertexShader: `varying vec2 q; uniform float y; void main(){ q = uv; gl_Position = vec4(position.x*1.02, position.y + y*2.2, 0., 1.); }`,
      fragmentShader: `varying vec2 q; float bx(vec2 p, vec2 b, float r){ vec2 d = abs(p)-b+r; return length(max(d,0.))-r; } void main(){ vec2 p = vec2((q.x-.5)*16., (q.y-.5)*10.35); vec2 c = vec2(mod(p.x+2.,4.)-2., mod(p.y+1.7,3.4)-1.7); float e = bx(c, vec2(1.94,1.64), .12); float bev = smoothstep(-.16,-.02,e); float lit = .5+.5*c.y/1.7; vec3 base = mix(vec3(.035,.04,.22), vec3(.11,.13,.42), lit); base = mix(base, vec3(.30,.36,.85), bev*smoothstep(.2,1.,lit)); base = mix(base, vec3(.01,.01,.08), smoothstep(-.02,.02,e)); vec2 r = abs(c)-vec2(1.66,1.36); float rv = length(r); base = mix(base, mix(vec3(.05,.05,.25), vec3(.55,.62,1.), smoothstep(.1,-.1,r.x*sign(c.x)+r.y*sign(c.y)*-1.)), smoothstep(.15,.12,rv)); float low = smoothstep(.045,.0,q.y); float st = step(.5, fract((p.x+p.y)*.5)); base = mix(base, mix(vec3(.02,.0,.12), vec3(1.,.66,.02), st), low); gl_FragColor = vec4(base, 1.); }` }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 98;
  }
  set(y: number) { this.mesh.visible = Math.abs(y) < 0.999; this.mesh.material.uniforms.y.value = y; }
}

export const COLD: V3 = [0, -420, 0];
export const POD_Z = -2.2, POD_W = 1.5, GLASS_Z = POD_Z + 0.62;
/** local x of pod i, the hero is in the middle */
export const podX = (i: number) => (i - 2) * 1.86;
export class ColdStore {
  root = new THREE.Group(); folk: Colonist[] = []; /** the glass doors (y 1.42 = shut) */ panes: THREE.Mesh[] = []; private glass: THREE.ShaderMaterial[] = []; private strips: THREE.MeshBasicMaterial[] = []; private inner: THREE.PointLight[] = []; private mist: THREE.Sprite[] = []; private key: THREE.PointLight; private back: THREE.PointLight; sign: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  constructor() {
    const { root } = this; root.position.set(...COLD);
    const b = new Bag(), st = "#3C4CC0", dk = "#121A78", ice = "#CFF4FF";
    b.add(unitBox(), "#1A2490", { p: [0, -0.05, 2], s: [18, 0.1, 12] }).add(unitBox(), dk, { p: [0, 2.5, -3.2], s: [18, 5.2, 0.2] }).add(unitBox(), "#0E1466", { p: [0, 4.6, 2], s: [18, 0.2, 12] });
    for (let i = 0; i < 9; i++) b.add(unitBox(), "#22309E", { p: [-8 + i * 2, 4.35, 2], s: [0.16, 0.34, 12] });
    for (let i = 0; i < 5; i++) {
      const x = podX(i), z = POD_Z; b.add(rbox(POD_W, 0.24, 1.3, 0.05), st, { p: [x, 0.14, z] }).add(rbox(POD_W, 0.34, 1.3, 0.06), st, { p: [x, 2.72, z] }).add(unitBox(), dk, { p: [x, 1.4, z - 0.55], s: [POD_W - 0.1, 2.5, 0.1] });
      for (const s of [-1, 1]) b.add(rbox(0.16, 2.5, 1.26, 0.04), st, { p: [x + s * (POD_W / 2 - 0.08), 1.42, z] }).add(unitBox(), "#8AA0FF", { p: [x + s * (POD_W / 2 - 0.08), 1.42, z + 0.64], s: [0.05, 2.3, 0.02] });
      b.add(rbox(0.07, 0.42, 0.1, 0.03), "#E8ECFF", { p: [x + POD_W / 2 - 0.08, 1.3, z + 0.7] }).add(unitBox(), dk, { p: [x, 2.72, z + 0.655], s: [0.8, 0.18, 0.02] });
      for (let q = 0; q < 7; q++) { const h = 0.08 + rnd(i * 9 + q) * 0.24; b.add(new THREE.ConeGeometry(0.02 + rnd(q + i) * 0.015, h, 6), ice, { p: [x - 0.6 + q * 0.2, 2.55 - h / 2, z + 0.66], r: [Math.PI, 0, 0] }); }
      for (const [a, c] of [[0.3, 3.0], [-0.3, 3.1]]) b.add(cyl(0.05, 0.05, 1.7, 10), "#6A7AF0", { p: [x + a, c + 0.75, z - 0.1] });
      const led = glow(PAL.cyan, 1.5); this.strips.push(led); root.add(mesh(unitBox(), led, [x, 2.72, z + 0.67], [0, 0, 0], [0.5, 0.05, 0.02]), mesh(unitBox(), led, [x, 2.5, z + 0.3], [0, 0, 0], [1.1, 0.03, 0.5]));
      const L = new THREE.PointLight("#8AE8FF", 0, 3.2, 1.5); L.position.set(x, 2.46, z + 0.5); root.add(L); this.inner.push(L);
      const c = islander(EXTRAS[[3, 8, 0, 5, 9][i]], i + 40, ["#4A66C0", "#5A58B8", "#3E6CC8", "#6A5AC0", "#4A7AC8"][i], ["#9AB8F0", "#B0A8F0", "#A8C8F8", "#8AA8E8", "#B8C8F8"][i], i === 1 || i === 4); c.root.position.set(x, 0.26, z - 0.02); c.root.rotation.y = [0.2, -0.1, 0.06, 0.15, -0.2][i];
      c.root.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined; if (m?.isMeshStandardMaterial) { const n = m.clone(); n.color.lerp(new THREE.Color("#9AC8FF"), 0.42); n.roughness = 0.5; (o as THREE.Mesh).material = n; } });
      c.pose({ head: [0.16 + 0.08 * rnd(i), (rnd(i * 3) - 0.5) * 0.4, (rnd(i * 5) - 0.5) * 0.2], shL: [0.1, 0, 0.1], elL: 0.5 + rnd(i) * 0.5, shR: i === 2 ? [1.55, 0.1, -0.02] : [0.1, 0, -0.1], elR: i === 2 ? 0.62 : 0.6 }); const per = 170 + (c.seed % 5) * 23; c.live((((4 - c.seed * 67) % per) + per) % per); /* eyes closed */ root.add(c.root); this.folk.push(c);
      const g = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { tF: { value: frostTex() }, k: { value: 0.8 }, hand: { value: i === 2 ? 1 : 0 }, lum: { value: 1 } }, vertexShader: `varying vec2 q, w; varying vec3 n, v; void main(){ w = position.xy; q = position.xy/2.42+.5; vec4 mv = modelViewMatrix*vec4(position,1.); n = normalize(normalMatrix*normal); v = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
        fragmentShader: `varying vec2 q, w; varying vec3 n, v; uniform float hand, lum; ${FROST} float cap(vec2 p, vec2 a, vec2 b, float r){ vec2 d=b-a; float h=clamp(dot(p-a,d)/dot(d,d),0.,1.); return length(p-a-d*h)-r; }
          void main(){ float r; float a = grow(q, r); vec2 p = (w-vec2(-.18,.16))*vec2(1.,1.); float h = length(p*vec2(1.,.9))-.052; h = min(h, cap(p, vec2(-.03,.04), vec2(-.045,.125), .0125)); h = min(h, cap(p, vec2(-.008,.045), vec2(-.012,.145), .013)); h = min(h, cap(p, vec2(.014,.045), vec2(.02,.14), .0125)); h = min(h, cap(p, vec2(.034,.035), vec2(.05,.115), .0115)); h = min(h, cap(p, vec2(.045,-.005), vec2(.092,.035), .0135));
            float pr = hand*smoothstep(.012,-.004,h); float rim = hand*smoothstep(.022,.006,abs(h-.006)); a = mix(a, a*.12, pr); vec3 c = mix(vec3(.03,.18,.70), vec3(.78,.96,1.), smoothstep(.2,1.,r)) + vec3(.6,.9,1.)*rim*.5; float f = pow(1.-abs(dot(normalize(n),normalize(v))), 3.); gl_FragColor = vec4(c*lum*(.55+.65*r) + vec3(.3,.7,1.)*f*.4, clamp(a*.88 + rim*.35 + f*.2 + .05, 0., .97)); }` });
      this.glass.push(g); const pane = new THREE.Mesh(new THREE.PlaneGeometry(POD_W - 0.3, 2.3), g); pane.position.set(x, 1.42, GLASS_Z); pane.renderOrder = 6; root.add(pane); this.panes.push(pane);
    }
    const m = new THREE.Mesh(b.geo(), new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.38, metalness: 0.25, clearcoat: 0.5, clearcoatRoughness: 0.25, envMapIntensity: 0.55 })); m.receiveShadow = true; root.add(m);
    this.sign = label("−30°", 0.5, PAL.cyan, 1.7, 900, 4); this.sign.position.set(podX(2), 3.42, POD_Z + 0.72); root.add(this.sign);
    for (let i = 0; i < 26; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex(), color: "#8AC8FF", transparent: true, opacity: 0.14, depthWrite: false, fog: false })); s.position.set((rnd(i) - 0.5) * 13, 0.15 + rnd(i * 3) * 0.5, -1.4 + rnd(i * 5) * 4); s.scale.set(3 + rnd(i * 7) * 3, 0.7 + rnd(i * 9) * 0.8, 1); s.renderOrder = 7; root.add(s); this.mist.push(s); }
    this.key = new THREE.PointLight("#9AD8FF", 0, 16, 1.3); this.key.position.set(-2.8, 3.9, 2.4); this.back = new THREE.PointLight("#FF7A20", 0, 14, 1.5); this.back.position.set(4.6, 1.2, 2.6); root.add(this.key, this.back);
  }
  /** clear: 0 frosted shut … 1 a clear patch in the ice; pods: 5 × 0–1 lit; frost: growth per pod (first use of the store: one person, four empty pods) */
  update(f: number, clear: number, pods: number[], sign: number, frost?: number[]) {
    this.glass.forEach((g, i) => { g.uniforms.k.value = frost ? frost[i] : i === 2 ? 1.0 - 0.56 * clear : 0.5; if (frost) g.uniforms.hand.value = 0; g.uniforms.lum.value = 0.35 + 0.65 * pods[i]; });
    pods.forEach((p, i) => { this.inner[i].intensity = 4.2 * p * (1 + 0.04 * Math.sin(f * 0.3 + i)); setGlow(this.strips[i], PAL.cyan, 0.06 + 2 * p); });
    this.mist.forEach((m, i) => { m.center.x = 0.5 + 0.16 * Math.sin(f * 0.008 + i * 1.9); m.material.opacity = 0.10 + 0.05 * Math.sin(f * 0.02 + i * 2.1); });
    this.key.intensity = 15; this.back.intensity = 11 * clamp01(0.85 + 0.15 * Math.sin(f * 0.09)); this.sign.visible = sign > 0.01; this.sign.scale.setScalar(Math.max(0.001, sign));
  }
}
