/**
 * Mars outside: sunset sky with a blue sun halo (real Mars sunsets are blue), ridge, valley, mesas, three colonies.
 * World layout (units ≈ metres): the heroes' ridge at z ≈ 0, y = RIDGE; colonies at x = −78 / 0 / 78, z = −150, ground y = 0.
 * The middle colony is the detailed one: machine bank (x −50…−26), dome front (z ≈ −128), tank (x 27, z −118).
 */
import * as THREE from "three";
import { PAL } from "../palette";
import { col, fbm, fresnel, glow, group, halo, matte, mesh, metal, mixc, noise, paint, rbox, setGlow, shadows, tube, canvasTex } from "./mats";
import { rnd } from "./anim";

type V3 = [number, number, number];
export const RIDGE = 24;
export const DOME_R = 22;
export const COLONY: V3 = [0, 0, -150];
export const TANK: V3 = [27, 0, -118];
export const TANK_R = 4.6;
export const TANK_H = 13;
export const SUN = new THREE.Vector3(0.34, 0.085, -1).normalize();

// ── sky ─────────────────────────────────────────────────────────────────────
export function makeSky() {
  const u = { stars: { value: 1 }, night: { value: 0 }, sun: { value: SUN }, time: { value: 0 } };
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(900, 48, 32),
    new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, uniforms: u,
      vertexShader: `varying vec3 p; void main(){ p = normalize(position); vec4 q = projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position = q; }`,
      fragmentShader: `varying vec3 p; uniform float night, time, stars; uniform vec3 sun;
        float h(vec3 q){ return fract(sin(dot(q, vec3(12.9898,78.233,37.719)))*43758.5453); }
        float n2(vec2 q){ vec2 i=floor(q), f=fract(q); f=f*f*(3.-2.*f); float a=h(vec3(i,1.)),b=h(vec3(i+vec2(1,0),1.)),c=h(vec3(i+vec2(0,1),1.)),d=h(vec3(i+vec2(1,1),1.)); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
        void main(){ vec3 d = normalize(p); float y = max(d.y, 0.);
          vec3 ink = vec3(.006,.0,.035), vio = vec3(.13,.0,.46), mag = vec3(1.,.0,.40), ora = vec3(1.,.40,.0), azu = vec3(.0,.40,1.);
          float s = max(dot(d, sun), 0.);
          vec3 c = mix(ora, mag, smoothstep(.0,.11,y)); c = mix(c, vio, smoothstep(.07,.30,y)); c = mix(c, ink, smoothstep(.26,.72,y));
          float band = n2(vec2(atan(d.x,-d.z)*7., y*46.)) * n2(vec2(atan(d.x,-d.z)*17.+3., y*90.));
          c += mag*band*smoothstep(.0,.05,y)*smoothstep(.30,.06,y)*.55;
          c = mix(c, azu*1.1, pow(s, 60.)*.9); c += azu*pow(s, 14.)*.35; c += vec3(.75,.95,1.)*smoothstep(.99955,.99975,s)*9.; c += vec3(.4,.75,1.)*pow(s,900.)*2.5;
          vec3 cell = floor(d*210.); float st = h(cell); vec3 cc = (cell+.5)/210.; float sd = length(d-normalize(cc))*210.;
          float star = stars*step(.9955, st)*smoothstep(.55,.0,sd)*(.6+.4*sin(time*.05+st*900.));
          c += star*mix(vec3(.6,.95,1.), vec3(1.,.6,1.), h(cell+3.))*2.6*smoothstep(.10,.34,d.y+night*.2);
          vec3 nc = mix(vec3(.075,.0,.22), vec3(.004,.0,.03), smoothstep(.0,.5,y)) + star*vec3(.8,.9,1.)*2.4;
          c = mix(c, nc, night); gl_FragColor = vec4(c, 1.); }`,
    }),
  );
  m.frustumCulled = false; m.renderOrder = -10;
  return { mesh: m, u };
}

// ── ground ──────────────────────────────────────────────────────────────────
const sstep = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export function heightAt(x: number, z: number) {
  const flat = 1 - sstep(88, 130, Math.hypot(x * 0.62, z + 145)) ; // colony basin
  const ridge = sstep(-36 + 9 * noise(x * 0.05, 3), -9 + 3 * noise(x * 0.11, 8), z);
  const base = fbm(x * 0.018, z * 0.018) * 22 - 9 + fbm(x * 0.11, z * 0.11, 3) * 1.8;
  const floor = base * (1 - flat) + (fbm(x * 0.09, z * 0.09, 3) - 0.45) * 0.7 * flat;
  const top = RIDGE + (fbm(x * 0.13 + 5, z * 0.13, 4) - 0.47) * 2.2 * sstep(2.6, 7, Math.hypot(x, z * 1.1)) + sstep(10, 46, Math.abs(x)) * 5 * fbm(x * 0.05, 2);
  return floor * (1 - ridge) + top * ridge;
}
export function makeGround(tunnel = true) {
  const g = new THREE.PlaneGeometry(460, 330, 250, 190); g.rotateX(-Math.PI / 2); g.translate(0, 0, -128);
  const p = g.attributes.position as THREE.BufferAttribute, c = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) p.setY(i, heightAt(p.getX(i), p.getZ(i)));
  g.computeVertexNormals();
  const n = g.attributes.normal as THREE.BufferAttribute, a = mixc(PAL.orange, PAL.magenta, 0.1), b = mixc(PAL.magenta, PAL.purple, 0.4), d = mixc(PAL.purple, PAL.deepBlue, 0.35), o = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), s = 1 - n.getY(i), strata = Math.sin(p.getY(i) * 1.15 + noise(x * 0.06, z * 0.06) * 5) * 0.5 + 0.5;
    o.copy(a).lerp(b, Math.min(1, s * 2.1 + 0.25 * fbm(x * 0.05, z * 0.05))).lerp(d, Math.min(0.75, s * strata * 1.5));
    c[i * 3] = o.r * 0.66; c[i * 3 + 1] = o.g * 0.6; c[i * 3 + 2] = o.b * 0.66;
  }
  g.setAttribute("color", new THREE.BufferAttribute(c, 3));
  const bump = canvasTex(256, 256, (x) => {
    const im = x.createImageData(256, 256);
    for (let j = 0; j < 256; j++) for (let i = 0; i < 256; i++) { const t = (k: number) => Math.min(i, 256 - i) * k * 2, q = (k: number) => Math.min(j, 256 - j) * k * 2; const v = 255 * (0.7 * fbm(t(0.05), q(0.05), 5) + 0.3 * fbm(t(0.3) + 9, q(0.3), 2)); const k = (j * 256 + i) * 4; im.data[k] = im.data[k + 1] = im.data[k + 2] = v; im.data[k + 3] = 255; }
    x.putImageData(im, 0, 0);
  }, false);
  bump.wrapS = bump.wrapT = THREE.RepeatWrapping; bump.repeat.set(46, 33);
  const gm = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0, bumpMap: bump, bumpScale: 5, envMapIntensity: 0.35 });
  // the drain passes under the tank: cut the soil where the tunnel runs
  if (tunnel) gm.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vSoil;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvSoil = position;"); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vSoil;").replace("#include <clipping_planes_fragment>", "#include <clipping_planes_fragment>\nif (abs(vSoil.x-26.7) < 1.5 && vSoil.z < -113.5 && vSoil.z > -134.) discard;"); };
  const m = new THREE.Mesh(g, gm);
  m.receiveShadow = true;
  // rocks
  const rk = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), matte("#FFFFFF", { flatShading: true, roughness: 0.9 }), 420), mt = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  for (let i = 0; i < 420; i++) {
    const near = i < 130, x = near ? (rnd(i) - 0.5) * 44 : (rnd(i) - 0.5) * 300, z = near ? 12 - rnd(i + 500) * 22 : -30 - rnd(i + 500) * 180;
    const s = near ? 0.06 + rnd(i + 900) ** 3 * 0.75 : 0.3 + rnd(i + 900) ** 3 * 3.6;
    const clear = near ? Math.hypot(x, z) < 2.4 || (Math.abs(x) < 4 && z > 0) : (!tunnel && (Math.hypot(Math.abs(x) - 58, z + 148) < 30 || Math.hypot(x - 116, z + 148) < 30 || Math.hypot(x + 66, z + 98) < 15 || Math.hypot(x - 58, z + 104) < 17 || Math.hypot(x, z + 84) < 27 || Math.hypot(x + 27, z + 92) < 26 || Math.hypot(x + 47, z + 82) < 14 || Math.hypot(x - 111, z + 90) < 29 || Math.hypot(x - 57, z + 80) < 25 || Math.hypot(x - 36, z + 88) < 20 || Math.hypot(x + 49, z + 102) < 9 || Math.hypot(x + 27, z + 114) < 9 || (Math.abs(z + 120) < 8 && Math.abs(x) < 110))) || Math.hypot((x % 78) * 1, z + 150) < 46 || (Math.abs(x) < 60 && z > -130 && z < -86);
    e.set(rnd(i) * 6, rnd(i + 1) * 6, rnd(i + 2) * 6); q.setFromEuler(e);
    mt.compose(new THREE.Vector3(x, heightAt(x, z) + s * 0.2, z), q, clear ? new THREE.Vector3(1e-4, 1e-4, 1e-4) : new THREE.Vector3(s * 1.2, s * 0.75, s)); rk.setMatrixAt(i, mt);
    rk.setColorAt(i, mixc(PAL.orange, PAL.purple, 0.25 + rnd(i + 77) * 0.5).multiplyScalar(0.62));
  }
  rk.castShadow = true;
  // far mesas
  const far = new THREE.Group();
  for (let i = 0; i < 22; i++) {
    const a = -1.25 + (i / 21) * 2.5 + (rnd(i) - 0.5) * 0.08, r = 250 + rnd(i + 40) * 190, h = 18 + rnd(i + 80) * 44, w = 24 + rnd(i + 120) * 46;
    const mg = new THREE.CylinderGeometry(w * 0.74, w * 1.25, h, 90, 22), mp = mg.attributes.position as THREE.BufferAttribute, cc: number[] = [];
    for (let k = 0; k < mp.count; k++) { const x = mp.getX(k), y = mp.getY(k), z = mp.getZ(k), an = Math.atan2(z, x), f = 0.66 + 0.5 * fbm(Math.cos(an) * 2 + i * 9, Math.sin(an) * 2, 3) + 0.3 * Math.abs(fbm(Math.cos(an) * 9 + i, Math.sin(an) * 9 + y * 0.03, 3) - 0.45) + 0.05 * Math.sin((y / h) * 22); mp.setXYZ(k, x * f, y + (y > h * 0.45 ? fbm(x * 0.07, z * 0.07 + i, 3) * 4 - 2 : 0), z * f); const st = 0.5 + 0.5 * Math.sin((y / h) * 22 + fbm(x * 0.05, i, 2) * 5), t = Math.min(1, Math.max(0, y / h + 0.5)); cc.push(...mixc(PAL.purple, PAL.magenta, 0.25 + 0.5 * t).lerp(new THREE.Color(PAL.orange), 0.55 * t * st).multiplyScalar(0.36 + 0.3 * t).toArray()); }
    mg.setAttribute("color", new THREE.Float32BufferAttribute(cc, 3));
    mg.computeVertexNormals();
    far.add(mesh(mg, matte("#FFFFFF", { vertexColors: true, roughness: 1 }), [Math.sin(a) * r, h / 2 - 4, -60 - Math.cos(a) * r]));
  }
  return group(m, rk, far);
}

// ── colony ──────────────────────────────────────────────────────────────────
const windows = (seed: number, c1: string, c2: string) => canvasTex(128, 256, (x) => {
  x.fillStyle = "#000"; x.fillRect(0, 0, 128, 256);
  for (let j = 0; j < 14; j++) for (let i = 0; i < 6; i++) { const r = rnd(seed * 31 + j * 7 + i); if (r < 0.3) continue; x.globalAlpha = 0.35 + 0.65 * rnd(seed + j * 3 + i * 11); x.fillStyle = r > 0.66 ? c1 : r > 0.4 ? c2 : PAL.cyan; x.beginPath(); x.roundRect(8 + i * 19.5, 10 + j * 17.4, 12, 9, 3); x.fill(); }
});

export class Colony {
  root = new THREE.Group();
  private lit: { m: THREE.MeshStandardMaterial; i: number }[] = [];
  private frame = glow(PAL.azure, 0.9);
  private base = glow(PAL.orange, 2);
  private glass = fresnel(PAL.cyan, 0.85, 2.6, 0.012);
  private trees: THREE.Object3D[] = [];
  private inner = new THREE.PointLight(PAL.orange, 260, 60, 1.6);
  private bulbs = glow(PAL.yellow, 2.2);
  /** side domes + tunnels (hidden when colonies stand close together) */
  sats = new THREE.Group();
  constructor(readonly seed: number, detailed = false) {
    const { root } = this, R = DOME_R;
    const deck = matte("#3A1290", { roughness: 0.9, envMapIntensity: 0.3 }), plum = metal("#3C1C86", { roughness: 0.4 });
    root.add(mesh(new THREE.CylinderGeometry(R + 1.6, R + 2.6, 1.5, 72), plum, [0, 0, 0]), mesh(new THREE.CylinderGeometry(R - 0.3, R - 0.3, 0.1, 72), deck, [0, 0.8, 0]));
    root.add(mesh(new THREE.TorusGeometry(R + 1.65, 0.09, 8, 120), this.base, [0, 0.55, 0], [Math.PI / 2, 0, 0]));
    root.add(mesh(new THREE.SphereGeometry(R, 64, 28, 0, Math.PI * 2, 0, Math.PI / 2), this.glass, [0, 0.8, 0]));
    // geodesic frame
    const ico = new THREE.IcosahedronGeometry(R, 3), ed = new THREE.EdgesGeometry(ico, 0.1), ep = ed.attributes.position as THREE.BufferAttribute, segs: [THREE.Vector3, THREE.Vector3][] = [];
    for (let i = 0; i < ep.count; i += 2) { const a = new THREE.Vector3().fromBufferAttribute(ep, i), b = new THREE.Vector3().fromBufferAttribute(ep, i + 1); const front = detailed && a.z + b.z > 30 && a.y + b.y < 19 && Math.abs(a.x + b.x) < 22; if (a.y > -0.5 && b.y > -0.5 && a.y + b.y > 1 && !front) segs.push([a, b]); }
    const st = new THREE.InstancedMesh(new THREE.CylinderGeometry(detailed ? 0.055 : 0.09, detailed ? 0.055 : 0.09, 1, 6), this.frame, segs.length), m4 = new THREE.Matrix4(), up = new THREE.Vector3(0, 1, 0), q = new THREE.Quaternion();
    segs.forEach(([a, b], i) => { const d = b.clone().sub(a), l = d.length(); q.setFromUnitVectors(up, d.normalize()); m4.compose(a.clone().add(b).multiplyScalar(0.5), q, new THREE.Vector3(1, l, 1)); st.setMatrixAt(i, m4); });
    st.position.y = 0.8; root.add(st);
    // city under glass
    for (let i = 0; i < 19; i++) {
      const ring = i < 1 ? 0 : i < 7 ? 1 : 2, a = ring === 1 ? ((i - 1) / 6) * 6.28 + 0.4 : ((i - 7) / 12) * 6.28 + seed, r = ring === 0 ? 0 : ring === 1 ? 7.5 : 14;
      if (ring === 2 && Math.sin(a) > 0.62) continue; // open plaza at the front (+z)
      const h = ring === 0 ? 15.5 : ring === 1 ? 7 + rnd(i + seed) * 4.5 : 3.2 + rnd(i + seed) * 3, w = ring === 0 ? 5 : 3 + rnd(i * 3 + seed) * 1.6;
      const tx = windows(i + seed * 20, PAL.orange, PAL.yellow);
      const mt = new THREE.MeshStandardMaterial({ color: i % 3 === 0 ? "#2A0A78" : i % 3 === 1 ? "#4A0E8E" : "#0A2A80", roughness: 0.4, metalness: 0.2, emissive: "#ffffff", emissiveMap: tx, emissiveIntensity: 1.5, envMapIntensity: 0.7 });
      this.lit.push({ m: mt, i });
      const geo = i % 4 === 2 ? new THREE.CylinderGeometry(w * 0.55, w * 0.62, h, 28) : rbox(w, h, w * 0.9, 0.5, 4);
      root.add(mesh(geo, mt, [Math.cos(a) * r, 0.8 + h / 2, Math.sin(a) * r], [0, -a + 0.4, 0]));
      if (i % 2 === 0) root.add(mesh(new THREE.SphereGeometry(w * 0.34, 18, 10, 0, 6.3, 0, 1.57), paint(i % 4 ? PAL.magenta : PAL.azure), [Math.cos(a) * r, 0.75 + h, Math.sin(a) * r]));
    }
    root.add(mesh(new THREE.CylinderGeometry(0.06, 0.16, 5, 10), plum, [0, 18, 0]), mesh(new THREE.SphereGeometry(0.28, 14, 10), this.bulbs, [0, 20.5, 0]));
    // gardens
    for (let i = 0; i < 26; i++) {
      const a = rnd(i + seed * 9) * 6.28, r = 9.6 + rnd(i * 2 + seed) * 9.4; if (Math.sin(a) > 0.5 && r < 20.2 && r > 12 && Math.abs(Math.cos(a) * r) < 9) continue;
      const s = 0.7 + rnd(i * 5) * 0.8, t = group(mesh(new THREE.CylinderGeometry(0.08, 0.12, 1.1, 8), matte("#5A1A7A"), [0, 0.55, 0]), mesh(new THREE.IcosahedronGeometry(0.85, 2), matte(i % 3 ? "#12B82A" : PAL.lime, { roughness: 0.8 }), [0, 1.6, 0], [0, 0, 0], [1, 1.15, 1]), mesh(new THREE.IcosahedronGeometry(0.55, 2), matte(i % 2 ? PAL.leaf : "#0FA060", { roughness: 0.8 }), [0.4, 1.25, 0.25]));
      t.position.set(Math.cos(a) * r, 0.85, Math.sin(a) * r); t.scale.setScalar(s); root.add(t); this.trees.push(t);
    }
    // street lamps
    const lamps = new THREE.InstancedMesh(new THREE.SphereGeometry(0.16, 10, 8), this.bulbs, 40);
    for (let i = 0; i < 40; i++) { const a = (i / 40) * 6.28; m4.makeTranslation(Math.cos(a) * 11, 2.6, Math.sin(a) * 11); lamps.setMatrixAt(i, m4); }
    root.add(lamps);
    this.inner.position.set(0, 9, 11); if (detailed) root.add(this.inner);
    // satellite domes + tunnels
    root.add(this.sats);
    for (const s of [-1, 1]) {
      const x = s * 27, z = 13;
      this.sats.add(mesh(new THREE.SphereGeometry(5.4, 36, 18, 0, 6.3, 0, 1.57), this.glass, [x, 0.4, z]), mesh(new THREE.CylinderGeometry(5.9, 6.3, 0.9, 40), plum, [x, 0.2, z]), mesh(new THREE.TorusGeometry(5.8, 0.07, 8, 60), this.base, [x, 0.68, z], [Math.PI / 2, 0, 0]));
      for (let i = 0; i < 5; i++) { const t = this.trees[i].clone(); t.position.set(x + Math.cos(i * 1.26) * 2.9, 0.6, z + Math.sin(i * 1.26) * 2.9); t.scale.setScalar(0.95); this.sats.add(t); }
      this.sats.add(mesh(new THREE.CapsuleGeometry(1.1, 7, 8, 20), plum, [s * 23, 1.1, 8.6], [0, s * 0.8, Math.PI / 2]));
    }
    shadows(root, detailed, true);
  }
  /** k = colony life: 1 lit, 0 dark. Windows go out one block at a time. */
  life(k: number, frame: number, tint?: string) {
    this.lit.forEach(({ m, i }) => { const at = rnd(i * 3.7 + 1), on = Math.min(1, Math.max(0, (k - at * 0.8) / 0.2)); const flick = on > 0.05 && on < 0.95 ? 0.5 + 0.5 * Math.sign(Math.sin(frame * 1.7 + i)) : 1; m.emissiveIntensity = 1.5 * on * flick + 0.02; });
    setGlow(this.frame, tint ?? PAL.azure, 0.12 + 0.75 * k); if (tint) this.glass.uniforms.c.value.set(tint); setGlow(this.base, tint ?? PAL.orange, 0.1 + 1.9 * k); setGlow(this.bulbs, PAL.yellow, 0.05 + 2.2 * k);
    this.inner.intensity = 260 * k; this.glass.uniforms.k.value = 0.35 + 0.5 * k;
  }
}

// ── oxygen machines ─────────────────────────────────────────────────────────
export class MachineBank {
  root = new THREE.Group();
  private units: { g: THREE.Group; fan: THREE.Object3D; light: THREE.MeshBasicMaterial; puffs: THREE.Sprite[] }[] = [];
  private flow: THREE.InstancedMesh; private path: THREE.CatmullRomCurve3;
  constructor() {
    const body1 = paint("#3A14B0", { roughness: 0.35 }), body2 = paint(PAL.azure, { roughness: 0.35 }), dark = metal("#1C0C50"), trim = paint(PAL.orange), pipeM = metal("#5A34C0", { roughness: 0.25 });
    for (let i = 0; i < 6; i++) {
      const g = new THREE.Group(); g.position.set(-50 + i * 4.8, 0, -116);
      const light = glow(PAL.cyan, 2.2), b = i % 2 ? body2 : body1;
      g.add(mesh(rbox(3.9, 0.5, 3.9, 0.12), dark, [0, 0.25, 0]), mesh(rbox(3.5, 3.9, 3.3, 0.34, 5), b, [0, 2.4, 0]), mesh(rbox(3.62, 0.34, 3.42, 0.12), trim, [0, 3.65, 0]), mesh(rbox(3.62, 0.2, 3.42, 0.08), dark, [0, 1.0, 0]));
      // intake: ring, glowing throat, fan
      g.add(mesh(new THREE.TorusGeometry(1.08, 0.15, 14, 48), dark, [0, 2.35, 1.66]), mesh(new THREE.CircleGeometry(1.0, 40), glow(PAL.deepBlue, 0.6), [0, 2.35, 1.665]), mesh(new THREE.TorusGeometry(0.9, 0.035, 10, 48), light, [0, 2.35, 1.72]));
      const fan = new THREE.Group(); fan.position.set(0, 2.35, 1.72);
      for (let k = 0; k < 7; k++) { const bl = mesh(rbox(0.26, 0.82, 0.04, 0.02), pipeM, [0, 0.46, 0], [0, 0.5, 0]), h = group(bl); h.rotation.z = (k / 7) * 6.283; fan.add(h); }
      fan.add(mesh(new THREE.SphereGeometry(0.2, 18, 12), light)); g.add(fan);
      // stacks + meters
      for (const s of [-1, 1]) { g.add(mesh(new THREE.CylinderGeometry(0.36, 0.42, 1.0, 22), dark, [s * 0.85, 4.75, -0.7]), mesh(new THREE.TorusGeometry(0.36, 0.05, 8, 26), light, [s * 0.85, 5.25, -0.7], [Math.PI / 2, 0, 0])); }
      for (let k = 0; k < 4; k++) g.add(mesh(rbox(0.12, 0.28, 0.05, 0.03), light, [1.32, 2.95 - k * 0.4, 1.66]));
      g.add(mesh(rbox(0.5, 0.3, 0.05, 0.05), glow(PAL.lime, 1.8), [-1.2, 3.2, 1.67]));
      // outlet down into the main
      g.add(mesh(tube([[0, 0.9, 1.6], [0, 0.95, 2.6], [0, 0.95, 3.1]], 0.26, 20), pipeM), mesh(new THREE.TorusGeometry(0.3, 0.07, 10, 24), trim, [0, 0.95, 2.75]));
      const puffs = [0, 1, 2, 3].map(() => { const s = halo(PAL.cyan, 1, 0.3); g.add(s); return s; });
      shadows(g); this.root.add(g); this.units.push({ g, fan, light, puffs });
    }
    // main pipe: machines → tank
    const pts: V3[] = [[-53, 0.95, -112.9], [-30, 0.95, -112.9], [-10, 0.95, -113], [8, 0.95, -113.4], [16, 1.2, -115], [19.5, 4.5, -117], [20.4, 9.2, -118], [23, 10.6, -118]];
    this.path = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, "catmullrom", 0.3);
    const pg = new THREE.TubeGeometry(this.path, 160, 0.42, 14), pm = mesh(pg, pipeM); pm.castShadow = true; this.root.add(pm);
    const rings = new THREE.InstancedMesh(new THREE.TorusGeometry(0.45, 0.07, 8, 22), trim, 26), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), zz = new THREE.Vector3(0, 0, 1);
    for (let i = 0; i < 26; i++) { const t = i / 25; q.setFromUnitVectors(zz, this.path.getTangentAt(t)); m4.compose(this.path.getPointAt(t), q, new THREE.Vector3(1, 1, 1)); rings.setMatrixAt(i, m4); }
    this.root.add(rings);
    this.flow = new THREE.InstancedMesh(new THREE.TorusGeometry(0.475, 0.05, 8, 24), glow(PAL.cyan, 3), 30); this.flow.frustumCulled = false; this.root.add(this.flow);
  }
  update(f: number, on: number, pumpAt: number) {
    this.units.forEach((u, i) => {
      const k = f - pumpAt - i * 7, beat = k > 0 ? Math.exp(-((k % 60) / 13)) * Math.sin(((k % 60) / 60) * 18) * 0.05 : 0, start = Math.min(1, Math.max(0, k / 20)) * on;
      u.g.scale.set(1 + beat, 1 - beat, 1 + beat); u.fan.rotation.z = -f * 0.22 * on - i;
      setGlow(u.light, PAL.cyan, 0.3 + 2.4 * start + beat * 10);
      u.puffs.forEach((p, n) => { const t = ((f + n * 22 + i * 13) % 88) / 88; p.position.set((n % 2 ? 0.85 : -0.85) + Math.sin(t * 4 + n) * 0.3, 5.3 + t * 5, -0.7); p.scale.setScalar(0.7 + t * 2.6); (p.material as THREE.SpriteMaterial).color.copy(col(PAL.cyan, 0.42 * Math.sin(Math.PI * t) * start)); });
    });
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), zz = new THREE.Vector3(0, 0, 1);
    for (let i = 0; i < 30; i++) { const t = (i / 30 + f * 0.0011) % 1; q.setFromUnitVectors(zz, this.path.getTangentAt(t)); const s = on > 0.05 ? on : 0.0001; m4.compose(this.path.getPointAt(t), q, new THREE.Vector3(s, s, s * 4)); this.flow.setMatrixAt(i, m4); }
    this.flow.instanceMatrix.needsUpdate = true;
  }
}

// ── the oxygen tank ─────────────────────────────────────────────────────────
export class Tank {
  root = new THREE.Group();
  private liquid: THREE.Mesh; private top: THREE.Mesh; private liqM: THREE.ShaderMaterial; private topM = glow(PAL.cyan, 1.5); private glass = fresnel(PAL.cyan, 1.5, 2.2, 0.03);
  private bubbles: THREE.InstancedMesh; private gauge = glow(PAL.cyan, 2.4); private light = new THREE.PointLight(PAL.cyan, 260, 34, 1.7);
  private fall: THREE.Mesh; private out: THREE.InstancedMesh; private outPath: THREE.CatmullRomCurve3;
  constructor() {
    const { root } = this, R = TANK_R, H = TANK_H, dark = metal("#26108A", { roughness: 0.3 }), trim = paint(PAL.orange), lav = metal("#7A50E0", { roughness: 0.25 });
    root.position.set(...TANK);
    root.add(mesh(new THREE.CylinderGeometry(R + 0.7, R + 1.1, 0.9, 56, 1, true, 0.27, Math.PI * 2 - 0.54), dark, [0, 0.45, 0]), ...[-1, 1].map((q) => mesh(new THREE.RingGeometry(R + 0.3, R + 0.72, 40, 1, (q * Math.PI) / 2 + 0.3, Math.PI - 0.6), dark, [0, 0.9, 0], [-Math.PI / 2, 0, 0])), mesh(new THREE.CylinderGeometry(R + 0.25, R + 0.5, 2.4, 56, 1, true, 0.3, Math.PI * 2 - 0.6), lav, [0, 2.0, 0]));
    root.add(mesh(new THREE.SphereGeometry(R + 0.2, 48, 20, 0, 6.3, 0, 1.2), lav, [0, 2.6 + H - 3.0, 0], [0, 0, 0], [1, 0.62, 1]), mesh(new THREE.CylinderGeometry(R + 0.3, R + 0.3, 0.7, 56), dark, [0, 2.6 + H - 1.35, 0]));
    for (const y of [3.25, 6.2, 9.2, 12.2]) root.add(mesh(new THREE.TorusGeometry(R + 0.12, 0.12, 10, 72), y === 3.25 || y === 12.2 ? trim : dark, [0, y, 0], [Math.PI / 2, 0, 0]));
    for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283 + 0.39; root.add(mesh(rbox(0.22, H - 2.6, 0.3, 0.08), dark, [Math.sin(a) * (R + 0.1), 7.4, Math.cos(a) * (R + 0.1)], [0, a, 0])); }
    this.liqM = new THREE.ShaderMaterial({
      transparent: true, depthWrite: true, uniforms: { t: { value: 0 }, c: { value: col(PAL.cyan) }, d: { value: col(PAL.azure) }, k: { value: 1 } },
      vertexShader: `varying vec3 n; varying vec3 v; varying vec3 w; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); n = normalize(normalMatrix*normal); v = normalize(-mv.xyz); w = (modelMatrix*vec4(position,1.)).xyz; gl_Position = projectionMatrix*mv; }`,
      fragmentShader: `varying vec3 n; varying vec3 v; varying vec3 w; uniform vec3 c,d; uniform float t,k; void main(){ float f = 1.-abs(dot(normalize(n),normalize(v))); float a = atan(w.x-27., w.z+118.); float ca = sin(a*9.+w.y*1.1+t)*sin(a*5.-w.y*1.7-t*.7); vec3 q = mix(d*.55, c*.8, smoothstep(2.,14.,w.y)); q += c*.35*smoothstep(.55,1.,ca); q *= .5+.5*(1.-f)+f*f*.6; gl_FragColor = vec4(q*k, .9); }`,
    });
    this.liquid = mesh(new THREE.CylinderGeometry(R - 0.15, R - 0.15, 1, 56, 1, true), this.liqM);
    this.top = mesh(new THREE.CylinderGeometry(R - 0.16, R - 0.16, 0.08, 56), this.topM);
    this.bubbles = new THREE.InstancedMesh(new THREE.SphereGeometry(0.11, 10, 8), glow("#BFFFFF", 1.3), 46);
    this.fall = mesh(new THREE.CylinderGeometry(0.3, 0.36, 1, 18), glow(PAL.cyan, 1.8, { transparent: true, opacity: 0.85 }));
    root.add(this.liquid, this.top, this.bubbles, this.fall, mesh(new THREE.CylinderGeometry(R, R, 9.7, 64, 1, true), this.glass, [0, 8.1, 0]));
    // level gauge up the front
    root.add(mesh(rbox(0.5, 9.4, 0.16, 0.2), dark, [-1.5, 7.4, R + 0.2])); this.gaugeBar = mesh(rbox(0.26, 1, 0.1, 0.05), this.gauge); root.add(this.gaugeBar);
    // outlet: thick pipe to the dome (left) and the open service mouth (front), where the camera dives in
    this.outPath = new THREE.CatmullRomCurve3(([[-4.2, 2.0, -1.5], [-7, 1.9, -5], [-9.5, 1.6, -11], [-11, 1.4, -17]] as V3[]).map((p) => new THREE.Vector3(...p)));
    root.add(mesh(new THREE.TubeGeometry(this.outPath, 60, 0.8, 18), lav));
    this.out = new THREE.InstancedMesh(new THREE.TorusGeometry(0.86, 0.07, 8, 28), glow(PAL.magenta, 3), 10); this.out.frustumCulled = false; root.add(this.out);
    root.add(mesh(new THREE.CylinderGeometry(1.42, 1.42, 2.6, 40, 1, true), metal("#4A22B0", { side: THREE.DoubleSide, roughness: 0.3 }), [0, 1.75, R + 0.9], [Math.PI / 2, 0, 0]), mesh(new THREE.TorusGeometry(1.46, 0.2, 14, 48), trim, [0, 1.75, R + 2.2]), mesh(new THREE.TorusGeometry(1.26, 0.05, 10, 48), this.gauge, [0, 1.75, R + 2.28]));
    this.light.position.set(0, 7, R + 3); root.add(this.light);
    shadows(root);
  }
  private gaugeBar: THREE.Mesh;
  /** level 0–1; alarm 0–1 shifts cyan → orange → magenta; wave = slosh */
  update(f: number, level: number, alarm: number, flowing: number) {
    const H0 = 3.15, full = 8.9, h = Math.max(0.02, level * full), y = H0 + h;
    this.liquid.scale.y = h; this.liquid.position.y = H0 + h / 2; this.top.position.y = y; this.top.rotation.set(Math.sin(f / 23) * 0.012, 0, Math.cos(f / 19) * 0.012);
    this.liqM.uniforms.t.value = f * 0.045; this.liqM.uniforms.k.value = 0.35 + 0.65 * Math.min(1, level * 6);
    this.liquid.visible = this.top.visible = level > 0.004;
    const c = alarm < 0.5 ? mixc(PAL.cyan, PAL.orange, alarm * 2) : mixc(PAL.orange, PAL.magenta, alarm * 2 - 1);
    this.gauge.color.copy(c).multiplyScalar(1.7 + (alarm > 0.5 ? 0.6 * Math.sin(f * 0.35) : 0));
    this.gaugeBar.scale.y = Math.max(0.02, level) * 8.9; this.gaugeBar.position.set(-1.5, 2.95 + (Math.max(0.02, level) * 8.9) / 2, TANK_R + 0.28);
    this.light.color.copy(c); this.light.intensity = 60 + 220 * Math.min(1, level * 1.4);
    const m4 = new THREE.Matrix4();
    for (let i = 0; i < 46; i++) { const t = (f / (90 + rnd(i) * 80) + rnd(i + 9)) % 1, a = rnd(i + 3) * 6.28, r = Math.sqrt(rnd(i + 5)) * (TANK_R - 0.5); const s = t * h > h - 0.3 || level < 0.03 ? 0.0001 : 0.5 + rnd(i) * 1.1; m4.makeScale(s, s, s).setPosition(Math.sin(a) * r, H0 + t * h, Math.cos(a) * r); this.bubbles.setMatrixAt(i, m4); }
    this.bubbles.instanceMatrix.needsUpdate = true;
    const fh = Math.max(0.01, 10.6 - y); this.fall.visible = flowing > 0.02; this.fall.scale.set(flowing, fh, flowing); this.fall.position.set(-2.6, y + fh / 2, 0);
    const q = new THREE.Quaternion(), zz = new THREE.Vector3(0, 0, 1);
    for (let i = 0; i < 10; i++) { const t = (i / 10 + f * 0.006) % 1; q.setFromUnitVectors(zz, this.outPath.getTangentAt(t)); const s = Math.max(0.0001, flowing); m4.compose(this.outPath.getPointAt(t), q, new THREE.Vector3(s, s, s * 4)); this.out.setMatrixAt(i, m4); }
    this.out.instanceMatrix.needsUpdate = true;
  }
}

// ── the drain: camera tunnel from the empty tank to the AI hall ─────────────
export class Drain {
  root = new THREE.Group(); path: THREE.CatmullRomCurve3;
  private rings: THREE.InstancedMesh; private mat = glow(PAL.cyan, 2); readonly N = 74;
  constructor(pts: V3[]) {
    this.path = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, "centripetal");
    this.root.add(mesh(new THREE.TubeGeometry(this.path, 260, 1.36, 22), metal("#2A1080", { side: THREE.BackSide, roughness: 0.42, metalness: 0.5, envMapIntensity: 0.5 })));
    this.rings = new THREE.InstancedMesh(new THREE.TorusGeometry(1.3, 0.045, 8, 44), this.mat, this.N); this.rings.frustumCulled = false;
    const rib = new THREE.InstancedMesh(new THREE.TorusGeometry(1.36, 0.12, 8, 30), metal("#4420A8"), this.N * 2), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), zz = new THREE.Vector3(0, 0, 1), one = new THREE.Vector3(1, 1, 1);
    for (let i = 0; i < this.N * 2; i++) { const t = (i + 0.5) / (this.N * 2); q.setFromUnitVectors(zz, this.path.getTangentAt(t)); m4.compose(this.path.getPointAt(t), q, one); rib.setMatrixAt(i, m4); if (i < this.N) { const t2 = (i + 0.5) / this.N; q.setFromUnitVectors(zz, this.path.getTangentAt(t2)); m4.compose(this.path.getPointAt(t2), q, one); this.rings.setMatrixAt(i, m4); this.rings.setColorAt(i, new THREE.Color(1, 1, 1)); } }
    this.root.add(this.rings, rib);
  }
  /** head = camera progress 0–1; rings wake up ahead of it */
  update(head: number, f: number) {
    const c = new THREE.Color();
    for (let i = 0; i < this.N; i++) { const t = (i + 0.5) / this.N, d = t - head, k = 0.12 + 1.5 * Math.exp(-((d - 0.1) ** 2) / 0.02) * (0.6 + 0.4 * Math.sin(f * 0.5 - i)); c.copy(mixc(PAL.purple, PAL.cyan, Math.min(1, t * 1.6))).multiplyScalar(k); this.rings.setColorAt(i, c); }
    this.mat.color.setScalar(2); this.rings.instanceColor!.needsUpdate = true;
  }
}

/** Two moons and drifting dust */
export function makeDust(n: number, box: V3, at: V3, c: string, size: number, seed = 0) {
  const g = new THREE.BufferGeometry(), p = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { p[i * 3] = (rnd(i + seed) - 0.5) * box[0]; p[i * 3 + 1] = (rnd(i + seed + 1000) - 0.5) * box[1]; p[i * 3 + 2] = (rnd(i + seed + 2000) - 0.5) * box[2]; }
  g.setAttribute("position", new THREE.BufferAttribute(p, 3));
  const s = halo(c, 1), map = (s.material as THREE.SpriteMaterial).map;
  const o = new THREE.Points(g, new THREE.PointsMaterial({ map, color: col(c, 1.2), size, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, fog: false }));
  o.position.set(...at); return o;
}
