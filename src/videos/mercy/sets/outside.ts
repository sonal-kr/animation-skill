/** What stands outside the tall window: sky, moon, sea, the cliff edge, and THE TREE, which grows for five hundred years. */
import * as THREE from "three";
import { PAL } from "../palette";
import { pxs, BAKE, GLSL_NOISE, clamp01, col, fbm3, lerp, mergeRaw, mesh, pbr, rnd, softTex, taper, type V3 } from "../three/kit";

export const MOON_DIR = new THREE.Vector3(-0.66, 0.42, -0.5).normalize();
const SKY = `uniform vec3 top, mid, hor, moonC; uniform float stars, cloud, t, day; uniform vec3 md;
  vec3 skyAt(vec3 d){ float h = d.y; vec3 c = mix(hor, mix(mid, top, smoothstep(.12,.7,h)), smoothstep(-.02,.26,h)); float m = max(0., dot(d, md)); c += moonC*(pow(m, 900.)*0. + pow(m, 60.)*.30 + pow(m, 7.)*.14);
    vec2 q = d.xz/(abs(h)+.16)*1.3; float n = nN(vec3(q*1.1+t*.004, 2.))*.55 + nN(vec3(q*2.7+t*.007, 5.))*.3 + nN(vec3(q*6.1, 9.))*.15; float cl = smoothstep(.50,.74,n)*smoothstep(.01,.14,h)*cloud; vec3 cc = mix(mix(hor*1.05, moonC*.55, pow(m,3.)) + moonC*.05, mix(vec3(.62,.74,.90), vec3(1.05,1.02,.98), smoothstep(.55,.85,n)), day); c = mix(c, cc, cl*.8);
    return c; }`;

export class Sky {
  uni = { top: { value: new THREE.Color() }, mid: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, moonC: { value: new THREE.Color() }, stars: { value: 1 }, cloud: { value: 1 }, t: { value: 0 }, md: { value: MOON_DIR.clone() }, disc: { value: 1 }, day: { value: 0 } };
  root = new THREE.Group(); sea: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>;
  constructor() {
    const dome = mesh(new THREE.SphereGeometry(700, 40, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: this.uni, vertexShader: `varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `${GLSL_NOISE}${SKY} uniform float disc; varying vec3 p; void main(){ vec3 d = normalize(p), c = skyAt(d); vec3 g = floor(d*190.); float s = hN(g); vec3 o = fract(d*190.)-.5; c += stars*step(.9965, s)*smoothstep(.26,.0,length(o))*vec3(.8,.9,1.)*(.5+1.6*hN(g+3.))*smoothstep(.02,.3,d.y);
        vec3 r = normalize(cross(md, vec3(0.,1.,0.))), u = cross(r, md); vec2 q = vec2(dot(d,r), dot(d,u))/.052; float l = length(q); if(dot(d,md)>0. && l<1.){ float n = nN(vec3(q*2.2,1.))*.6+nN(vec3(q*5.,4.))*.4; c = mix(c, moonC*(1.9-.95*smoothstep(.35,.62,n))*sqrt(1.-l*l*.55), smoothstep(1.,.94,l)*disc); } gl_FragColor = vec4(c,1.); }` }));
    dome.castShadow = dome.receiveShadow = false; dome.renderOrder = -10; this.root.add(dome);
    const g = new THREE.PlaneGeometry(1300, 1300, 1, 1); g.rotateX(-Math.PI / 2); this.sea = mesh(g, new THREE.ShaderMaterial({ uniforms: this.uni, fog: false, vertexShader: `varying vec3 w; void main(){ vec4 q = modelMatrix*vec4(position,1.); w = q.xyz; gl_Position = projectionMatrix*viewMatrix*q; }`,
      fragmentShader: `${GLSL_NOISE}${SKY} varying vec3 w; float hgt(vec2 p){ return nN(vec3(p*.10+vec2(t*.22,t*.05), t*.10))*1. + nN(vec3(p*.31-vec2(t*.2,t*.31), t*.2))*.42 + nN(vec3(p*.95+vec2(t*.5,0.), t*.4))*.16; }
        void main(){ vec3 v = normalize(w-cameraPosition); float d = length(w.xz-cameraPosition.xz), e = .35+d*.004; float h0 = hgt(w.xz); vec3 n = normalize(vec3(h0-hgt(w.xz+vec2(e,0.)), e*(1.6+d*.02), h0-hgt(w.xz+vec2(0.,e)))); vec3 r = reflect(v,n); r.y = abs(r.y)+.02; float f = .04+.96*pow(1.-max(dot(-v,n),0.),5.); vec3 c = mix(mid*.22+vec3(0.,.012,.02), skyAt(normalize(r)), f*.9); float sp = pow(max(dot(normalize(r),md),0.), 220.); c += moonC*sp*5.; float foam = smoothstep(1.22,1.42,h0+.12*nN(vec3(w.xz*2.,t))); c += foam*(hor*.5+moonC*.12); c = mix(c, hor, smoothstep(180.,620.,d)); gl_FragColor = vec4(c,1.); }` }), [0, -46, 0]) as unknown as Sky["sea"]; this.sea.castShadow = this.sea.receiveShadow = false; this.root.add(this.sea);
  }
  /** night 1 = moonlit night, 0 = warm dusk */
  set(f: number, night: number, day = 0, rain = 0) { const u = this.uni, m = (a: string, b: string, ka: number, kb: number, o: THREE.Color) => o.copy(col(a, ka)).lerp(col(b, kb), night); m("#0021BC", "#020C46", 0.5, 0.55, u.top.value); m("#0089F5", "#03208A", 0.5, 0.42, u.mid.value); m("#FF7A3A", "#0A5CC0", 0.7, 0.34, u.hor.value); m("#FFC070", "#BFE4FF", 0.9, 1.25, u.moonC.value); u.stars.value = night; u.t.value = f / 60; u.disc.value = Math.max(night, day * (1 - rain)); if (day > 0) { const mix = (o: THREE.Color, c: string, k: number, a: number) => o.lerp(col(c, k), a); mix(u.top.value, "#0A5CE0", 0.62, day); mix(u.mid.value, "#2F9BFF", 0.80, day); mix(u.hor.value, "#BFE6FF", 0.92, day); mix(u.moonC.value, "#FFF0CC", 1.5, day); u.stars.value *= 1 - day; } u.day.value = day * (1 - rain); u.cloud.value = 1; if (rain > 0) { u.top.value.lerp(col("#1C3A66", 0.55), rain); u.mid.value.lerp(col("#3C6496", 0.55), rain); u.hor.value.lerp(col("#7FA6CC", 0.55), rain); u.moonC.value.lerp(col("#9FC0E0", 0.35), rain); u.stars.value *= 1 - rain; } }
}

/** anything that grows: every corner knows when it was born; before that it has no thickness */
export function growMat(m: THREE.MeshStandardMaterial, uGrow: { value: number }) {
  const prev = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { prev.call(m, s, r); s.uniforms.uGrow = uGrow; s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\n attribute vec3 axis; attribute float birth; uniform float uGrow;").replace("#include <begin_vertex>", "vec3 transformed = mix(axis, position, smoothstep(birth, birth+.16, uGrow*1.16)); if(uGrow*1.16 <= birth) transformed = vec3(0.,-60.,0.);").replace(/#include <begin_vertex>/, ""); s.vertexShader = s.vertexShader; }; const key = m.customProgramCacheKey(); m.customProgramCacheKey = () => key + "grow"; return m;
}
const _v = new THREE.Vector3();
/** branching skeleton → one mesh */
export function branches(root: V3, dir: V3, len: number, rad: number, depth: number, seed: number, b0: number, b1: number, out: THREE.BufferGeometry[], tips: { p: THREE.Vector3; d: THREE.Vector3; b: number }[], o: { up?: number; gnarl?: number; bias?: V3; kids?: number; segs?: number } = {}) {
  const pts: THREE.Vector3[] = [], d = new THREE.Vector3(...dir).normalize(), p = new THREE.Vector3(...root), n = 7, g = o.gnarl ?? 0.35; pts.push(p.clone());
  for (let i = 1; i <= n; i++) { d.x += (rnd(seed, i) - 0.5) * g; d.y += (rnd(seed + 1, i) - 0.5) * g + (o.up ?? 0.05); d.z += (rnd(seed + 2, i) - 0.5) * g; if (o.bias) d.addScaledVector(_v.set(...o.bias), 0.08); d.normalize(); p.addScaledVector(d, len / n); pts.push(p.clone()); }
  const c = new THREE.CatmullRomCurve3(pts), r1 = depth > 0 ? 0.52 : 0.12, bm = lerp(b0, b1, 0.55); out.push(taper(c, (t) => rad * lerp(1, r1, t) * (1 + (depth > 2 ? 0.7 * Math.exp(-t * 9) : 0)), depth > 2 ? 26 : depth > 0 ? 12 : 6, depth > 2 ? 18 : depth > 1 ? 9 : depth > 0 ? 6 : 4, { b0, b1: bm + 0.05, bump: depth > 1 ? 0.07 : 0.03, seed }));
  if (depth === 0) { tips.push({ p: pts[n].clone(), d: d.clone(), b: b1 }, { p: pts[4].clone(), d: d.clone(), b: b1 }); return; }
  const kids = o.kids ?? (depth > 2 ? 6 : depth > 1 ? 5 : 4); for (let k = 0; k < kids; k++) { const t = k === 0 ? 1 : 0.35 + 0.62 * ((k + rnd(seed, 20 + k) * 0.6) / kids), q = c.getPointAt(Math.min(1, t)), e = c.getTangentAt(Math.min(1, t)), a = k * 2.4 + rnd(seed, 40) * 6, s = k === 0 ? 0.35 : 0.75 + 0.35 * rnd(seed, 50 + k), u = Math.abs(e.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0), x = u.clone().cross(e).normalize(), y = e.clone().cross(x); const nd = e.clone().multiplyScalar(1 - s * 0.55).addScaledVector(x, Math.cos(a) * s).addScaledVector(y, Math.sin(a) * s).normalize(); branches([q.x, q.y, q.z], [nd.x, nd.y, nd.z], len * (0.52 + 0.26 * rnd(seed, 60 + k)), rad * lerp(1, r1, t) * (k === 0 ? 0.95 : 0.55 + 0.2 * rnd(seed, 70 + k)), depth - 1, seed * 7 + k * 13 + 5, lerp(b0, bm, t), lerp(bm, b1, 0.5 + 0.5 * rnd(seed, 80 + k)), out, tips, { ...o, kids: undefined }); }
}
const asRaw = (gs: THREE.BufferGeometry[]) => { const g = mergeRaw(gs); return g; };

/** THE TREE. grow 0 = the sapling of 2027, 1 = the giant of 2526. It stands on the cliff edge in front of the window. */
export class Tree {
  root = new THREE.Group(); grow = { value: 1 }; leafK = { value: 0 }; private leaves: THREE.InstancedMesh; private mat;
  constructor() {
    this.mat = growMat(pbr("bark_brown_02", { size: 1.3, tint: "#B7A79A", normal: 1.4, env: 0.35 }) as THREE.MeshStandardMaterial, this.grow); const gs: THREE.BufferGeometry[] = [], tips: { p: THREE.Vector3; d: THREE.Vector3; b: number }[] = [];
    // leaning trunk, buttress roots over the cliff edge, six main limbs
    branches([0, -1.2, 0], [0.12, 1, 0.1], 15, 1.35, 4, 11, 0, 0.98, gs, tips, { up: 0.03, gnarl: 0.32, bias: [0.35, 0.1, 0.4] }); const t2: typeof tips = []; for (let k = 0; k < 7; k++) { const a = k * 0.9 + 0.3; branches([Math.cos(a) * 0.5, 0.9, Math.sin(a) * 0.5], [Math.cos(a), -0.42, Math.sin(a)], 4.6 + rnd(k, 1) * 2, 0.5, 1, 300 + k * 7, 0.18, 0.8, gs, t2, { up: -0.02, gnarl: 0.5, kids: 3 }); }
    const m = mesh(asRaw(gs), this.mat); m.frustumCulled = false; this.root.add(m);
    // leaves: small folded blades at the tips, gone in winter
    const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(0.05, 0.06, 0, 0.16); s.quadraticCurveTo(-0.05, 0.06, 0, 0); const lg = new THREE.ShapeGeometry(s, 3), n = Math.min(4200, tips.length * 5), lm = new THREE.MeshStandardMaterial({ color: "#6FA02A", roughness: 0.6, side: THREE.DoubleSide }); this.leaves = new THREE.InstancedMesh(lg, lm, n); this.leaves.castShadow = true; this.tips = tips; this.leaves.count = 0; this.leaves.frustumCulled = false; this.root.add(this.leaves);
    // the sapling: its own young shape, because a small tree is not a shrunken big one
    const yg: THREE.BufferGeometry[] = [], yt: typeof tips = []; branches([0, 0, 0], [0.05, 1, 0.03], 2.5, 0.042, 2, 77, 0, 1, yg, yt, { up: 0.08, gnarl: 0.22, kids: 7 }); this.young.add(mesh(asRaw(yg), growMat(pbr("bark_brown_02", { size: 0.5, tint: "#C9B49E", normal: 0.8, env: 0.35 }) as THREE.MeshStandardMaterial, { value: 1 }))); const yl = new THREE.InstancedMesh(lg, new THREE.MeshStandardMaterial({ color: "#8CC63A", roughness: 0.55, side: THREE.DoubleSide, emissive: "#2C5A08", emissiveIntensity: 0.25 }), yt.length * 7), mm = new THREE.Matrix4(); let c = 0; yt.forEach((q, i) => { for (let k = 0; k < 7; k++) { const r = (a: number) => rnd(i * 7 + k, a); mm.compose(q.p.clone().add(new THREE.Vector3((r(1) - 0.5) * 0.16, (r(2) - 0.6) * 0.2, (r(3) - 0.5) * 0.16)), new THREE.Quaternion().setFromEuler(new THREE.Euler(r(4) * 2 - 0.4, r(5) * 6.28, r(6) * 2.4 - 1.2)), new THREE.Vector3().setScalar(0.5 + 0.45 * r(7))); yl.setMatrixAt(c++, mm); } }); yl.castShadow = true; yl.frustumCulled = false; this.sapLeaves = yl; this.young.add(yl); this.root.add(this.young);
  }
  /** the colour of what grows on the twigs: green leaves, or white and pink */
  tint(c = "#6FA02A") { (this.leaves.material as THREE.MeshStandardMaterial).color.set(c); }
  private tips: { p: THREE.Vector3; d: THREE.Vector3; b: number }[]; young = new THREE.Group(); private sapLeaves!: THREE.InstancedMesh;
  /** g 0 to 1; leaf 0 to 1 */
  update(f: number, g: number, leaf: number) {
    const teen = g > 0.012 && g < 0.2; const big = teen ? 0 : clamp01((g - 0.03) / 0.97); this.grow.value = 0.35 + 0.65 * big; const s = lerp(0.09, 1, Math.pow(big, 0.8)); this.root.children[0].visible = big > 0.001; (this.root.children[0] as THREE.Mesh).scale.setScalar(s); this.young.visible = big <= 0.012; this.young.scale.setScalar(teen ? lerp(1, 2.6, clamp01(g / 0.13)) : 1); this.young.rotation.set(Math.sin(f * 0.03) * 0.012, 0, Math.cos(f * 0.024) * 0.02); this.sapLeaves.visible = leaf > 0.05;
    const L = this.leaves, n = leaf > 0.02 && big > 0.012 ? Math.min(4200, this.tips.length * 5) : 0; L.count = n; if (n) { const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), p = new THREE.Vector3(), z = new THREE.Vector3(), st = (this.tips.length * 5) / n; for (let i = 0; i < n; i++) { const t = this.tips[Math.floor((i * st) / 5) % this.tips.length], r = (a: number) => rnd(i, a), k = (this.grow.value * 1.16 > t.b ? 1 : 0) * leaf; p.set(t.p.x + (r(1) - 0.5) * 1.3, t.p.y + (r(2) - 0.5) * 1.1, t.p.z + (r(3) - 0.5) * 1.3).multiplyScalar(s); L.setMatrixAt(i, m.compose(p, q.setFromEuler(e.set(r(4) * 3 + Math.sin(f * 0.04 + i) * 0.12, r(5) * 6.28, r(6) * 3)), z.setScalar(k * (1.4 + r(7) * 1.6)))); } L.instanceMatrix.needsUpdate = true; }
  }
}
/** the strip of cliff between the wall and the sea */
export class Cliff {
  root = new THREE.Group(); private grass: THREE.InstancedMesh;
  constructor() {
    const g = new THREE.PlaneGeometry(46, 24, 90, 50); g.rotateX(-Math.PI / 2); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), e = z + 2.5 * Math.sin(x * 0.21) + 1.2 * Math.sin(x * 0.53 + 1), drop = Math.max(0, -e - 2.6); p.setY(i, (fbm3(x * 0.35 + 9, 1, z * 0.35, 4) - 0.5) * 0.9 - 0.25 - Math.pow(drop, 1.35) * 2.4 * (0.75 + 0.5 * fbm3(x * 0.5, 3, z * 0.7, 3))); } g.computeVertexNormals(); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / 3, (p.getZ(i) + p.getY(i)) / 3);
    this.root.add(mesh(g, pbr("rock_face_01", { size: 1.2, tint: "#93A088", normal: 1.2, env: 0.3 })));
    const b = new THREE.BufferGeometry(); b.setAttribute("position", new THREE.Float32BufferAttribute([-0.012, 0, 0, 0.012, 0, 0, 0.02, 0.24, 0.02, -0.012, 0, 0, 0.02, 0.24, 0.02, 0.006, 0.23, 0.02], 3)); b.computeVertexNormals(); const N = 2600; this.grass = new THREE.InstancedMesh(b, new THREE.MeshStandardMaterial({ color: "#5E8A2C", roughness: 0.9, side: THREE.DoubleSide }), N); const m = new THREE.Matrix4(), P = p; for (let i = 0; i < N; i++) { const k = Math.floor(rnd(i, 1) * 91 * 26) + 91 * 22, x = P.getX(k) + (rnd(i, 2) - 0.5) * 0.5, z = P.getZ(k) + (rnd(i, 3) - 0.5) * 0.5; m.compose(new THREE.Vector3(x, P.getY(k) - 0.02, z), new THREE.Quaternion().setFromEuler(new THREE.Euler((rnd(i, 4) - 0.5) * 0.7, rnd(i, 5) * 6.28, 0)), new THREE.Vector3(1, 0.6 + rnd(i, 6), 1)); this.grass.setMatrixAt(i, m); } this.grass.frustumCulled = false; this.root.add(this.grass);
  }
  update(green: number) { this.grass.visible = green > 0.05; (this.grass.material as THREE.MeshStandardMaterial).color.copy(new THREE.Color("#8A8450").lerp(new THREE.Color("#5E8A2C"), green)); }
}
/** falling flakes in a box; direction −1 lets the snow rise when time runs back */
export class Snowfall extends THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial> {
  constructor(n: number, size: V3, at: V3, px = 0.03) {
    const g = new THREE.BufferGeometry(), p = new Float32Array(n * 3), s = new Float32Array(n); for (let i = 0; i < n; i++) { p.set([rnd(i, 1), rnd(i, 2), rnd(i, 3)], i * 3); s[i] = rnd(i, 4); } g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("s", new THREE.BufferAttribute(s, 1));
    super(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.NormalBlending, uniforms: { map: { value: softTex() }, box: { value: new THREE.Vector3(...size) }, at: { value: new THREE.Vector3(...at) }, d: { value: 0 }, t: { value: 0 }, k: { value: 1 }, h: { value: 1080 }, px: { value: px }, uMoon: BAKE.uMoon, lamp: { value: new THREE.Vector4(0, 2.7, -14.35, 1) } },
      vertexShader: `attribute float s; uniform vec3 box, at; uniform float d, t, h, px; varying float a; varying vec3 w; void main(){ vec3 q = position; q.y = fract(q.y - d*(.55+.6*s)/box.y); q.x = fract(q.x + sin(t*.35+s*40.)*.012 + d*.10/box.x); q.z = fract(q.z + cos(t*.27+s*31.)*.012); a = smoothstep(0.,.08,q.y)*smoothstep(1.,.88,q.y); w = at+(q-.5)*box; vec4 m = viewMatrix*vec4(w,1.); gl_Position = projectionMatrix*m; gl_PointSize = ${pxs()}*(clamp(px*(.5+s)*projectionMatrix[1][1]*h*.5/max(-m.z,.05), 1.2, h*.05)); a *= smoothstep(.25,.9,-m.z); }`,
      fragmentShader: `uniform sampler2D map; uniform float k; uniform vec3 uMoon; uniform vec4 lamp; varying float a; varying vec3 w; void main(){ float x = texture2D(map, gl_PointCoord).a; float r = length(w-lamp.xyz); vec3 c = vec3(.10,.16,.30)*.9 + uMoon*.10 + vec3(1.,.62,.25)*lamp.w*1.5/(1.+r*r*1.2); gl_FragColor = vec4(c, smoothstep(.10,.55,x)*a*k); }` })); this.frustumCulled = false; this.renderOrder = 7;
  }
  /** d = metres fallen so far (may run backwards) */
  at(f: number, d: number, k: number, lamp = 1, h = 1080) { const u = this.material.uniforms; u.t.value = f / 60; u.d.value = d; u.k.value = k; u.lamp.value.w = lamp; u.h.value = h; this.visible = k > 0.004; }
}
/** falling rain: thin slanted streaks, one draw call */
export class Rain extends THREE.LineSegments<THREE.BufferGeometry, THREE.ShaderMaterial> {
  constructor(n: number, size: V3, at: V3) { const g = new THREE.BufferGeometry(), p = new Float32Array(n * 6), e = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const q = [rnd(i, 41), rnd(i, 42), rnd(i, 43)]; p.set(q, i * 6); p.set(q, i * 6 + 3); e[i * 2 + 1] = 1; } g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("e", new THREE.BufferAttribute(e, 1));
    super(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { box: { value: new THREE.Vector3(...size) }, at: { value: new THREE.Vector3(...at) }, t: { value: 0 }, k: { value: 0 } }, vertexShader: `attribute float e; uniform vec3 box, at; uniform float t; varying float a; void main(){ vec3 q = position; q.y = fract(q.y - t*(.75+.35*q.x)); a = .5+.5*e; vec3 w = at+(q-.5)*box + vec3(.05,.42,.02)*e; gl_Position = projectionMatrix*viewMatrix*vec4(w,1.); }`, fragmentShader: `uniform float k; varying float a; void main(){ gl_FragColor = vec4(.62,.78,.95, .34*a*k); }` })); this.frustumCulled = false; this.renderOrder = 1; }
  at(f: number, k: number) { this.visible = k > 0.01; this.material.uniforms.t.value = f / 60; this.material.uniforms.k.value = k; }
}
export { PAL };
