/** ONLINE: the place where money, hacking and deals happen. A canyon of server towers on a black mirror, one ring gate on the horizon. */
import * as THREE from "three";
import { PAL } from "../palette";
import { boxes, col, done, Dust, glow, h1, halo, mesh, Mirror, Place, put, type V3 } from "../three/kit";

/** towers covered in working lights: one instanced draw call, everything procedural in the shader */
export const towerMat = (o: { a?: string; b?: string; c?: string; k?: number; cell?: [number, number] } = {}) => new THREE.ShaderMaterial({
  uniforms: { t: { value: 0 }, k: { value: o.k ?? 1 }, on: { value: 1 }, halfOn: { value: 1 }, a: { value: col(o.a ?? PAL.azure) }, b: { value: col(o.b ?? PAL.cyan) }, c: { value: col(o.c ?? PAL.pink) }, cell: { value: new THREE.Vector2(...(o.cell ?? [0.34, 0.16])) }, fogC: { value: col(PAL.ink) }, fogK: { value: 0.012 }, eye: { value: new THREE.Vector3(0, 2, 0) }, eyeC: { value: col(PAL.purple) }, eyeK: { value: 0 } },
  vertexShader: `varying vec3 p, n, w; varying float id; void main(){ vec3 s = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); p = position*s; n = normal; vec4 q = modelMatrix*instanceMatrix*vec4(position,1.); w = q.xyz; id = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9,78.2)))*43758.5); gl_Position = projectionMatrix*viewMatrix*q; }`,
  fragmentShader: `uniform float t, k, on, halfOn, fogK, eyeK; uniform vec3 a, b, c, fogC, eye, eyeC; uniform vec2 cell; varying vec3 p, n, w; varying float id;
    float h(vec2 q){ return fract(sin(dot(q, vec2(41.3,289.1))+id*91.)*43758.5453); }
    void main(){ float on = on*(w.x < 0. ? halfOn : 1.); vec2 f = abs(n.x) > .5 ? p.zy : abs(n.z) > .5 ? p.xy : p.xz; vec3 v = normalize(cameraPosition-w); vec3 N = n;
      vec2 g = f/cell, i = floor(g), u = fract(g); float unit = floor(i.y/7.); float seam = step(u.y, .1)*step(mod(i.y,7.), .5); float r = h(i), r2 = h(i+7.7), ru = h(vec2(unit, 3.));
      float px = max(fwidth(g.x), fwidth(g.y)); float led = smoothstep(.36,.26,abs(u.x-.5))*smoothstep(.2,.1,abs(u.y-.5)); led = mix(led, .18, clamp(px*1.2-.3,0.,1.));
      float dens = smoothstep(.25,.95,fract(ru*7.3+id*3.1)); float live = step(1.-.62*dens, r)*step(.42, ru); float bl = .35 + .65*step(.35, fract(r2*13. + t*(.25+r2*1.4))); vec3 lc = r2 > .955 ? c*1.5 : mix(a, b, r*r); vec3 o = vec3(.004,.006,.045) + a*.012;
      float fr = pow(1.-abs(dot(N,v)), 3.); o += a*fr*.22; o += lc*led*live*bl*k*on*(.5+1.1*r2); o *= 1.-.7*seam; float col1 = step(.92, fract(f.x/(cell.x*9.)+.04)); o += b*col1*.5*on*smoothstep(.75,1.,fract(f.y*.05 - t*(.1+.2*id)+id*3.))*k*2.;
      float ed = length(w-eye); o += eyeC*eyeK*exp(-ed*.16)*(.12+.5*fr); if (abs(n.y) > .5) o = vec3(.004,.004,.03)+a*.03; float d = length(cameraPosition-w); o = mix(fogC, o, exp(-fogK*fogK*d*d)); gl_FragColor = vec4(o,1.); }`,
});

/** packets of light that race along straight lanes */
export class Streams extends THREE.InstancedMesh<THREE.BoxGeometry, THREE.ShaderMaterial> {
  constructor(readonly n: number, readonly lane: (i: number) => { p: V3; len: number; sp: number; axis?: "x" | "y" | "z"; c?: string }, k = 2.2) {
    super(new THREE.BoxGeometry(1, 1, 1), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { k: { value: k } }, vertexShader: `varying vec3 c; varying float z; attribute vec3 tint; void main(){ c = tint; z = position.z+.5; gl_Position = projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.); }`, fragmentShader: `uniform float k; varying vec3 c; varying float z; void main(){ gl_FragColor = vec4(c*k*z*z, 1.); }` }), n); this.frustumCulled = false;
    const t = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const c = col(lane(i).c ?? [PAL.cyan, PAL.azure, PAL.pink, PAL.purple][i % 4]); t.set([c.r, c.g, c.b], i * 3); } this.geometry.setAttribute("tint", new THREE.InstancedBufferAttribute(t, 3));
  }
  at(f: number, span: number, thick = 0.03) { for (let i = 0; i < this.n; i++) { const L = this.lane(i), u = ((h1(i, 9) * span + (f / 60) * L.sp) % span) - span / 2, a = L.axis ?? "z", p: V3 = [...L.p]; p[a === "x" ? 0 : a === "y" ? 1 : 2] += u; put(this, i, p, [thick, thick, L.len], a === "x" ? [0, Math.PI / 2, 0] : a === "y" ? [-Math.PI / 2, 0, 0] : [0, 0, 0]); } done(this); }
}

export class Online extends Place {
  floor = new Mirror(260, { base: "#020018", k: 1.15, soft: 0.55, grid: 2.4, gridC: "#0050FF" }); towers: THREE.InstancedMesh; mat = towerMat({ k: 1.1 }); gate = new THREE.Group(); private gm: THREE.MeshBasicMaterial[] = []; private gh = halo(PAL.azure, 60, 0.35); streams; dust = new Dust(900, [40, 14, 40], PAL.cyan, 0.035, 0.9);
  sky: THREE.Mesh<THREE.SphereGeometry, THREE.ShaderMaterial>;
  constructor(env: THREE.Texture) {
    super(env, { fog: "#04003A", fogK: 0.013, env: 0.55 }); const { scene } = this; this.mat.uniforms.fogC.value = col("#04003A"); this.mat.uniforms.fogK.value = 0.013;
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(400, 40, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { k: { value: 1 } }, vertexShader: `varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`, fragmentShader: `varying vec3 p; uniform float k; void main(){ float h = max(p.y,0.); vec3 c = mix(vec3(.10,.02,.62), vec3(.008,.0,.075), smoothstep(0.,.42,h)); c += vec3(.0,.30,1.)*exp(-h*13.)*(.25+.55*smoothstep(.2,1.,-p.z)); c += vec3(1.,.04,.45)*exp(-h*26.)*smoothstep(.55,1.,-p.z)*.5; gl_FragColor = vec4(c*k,1.); }` })); scene.add(this.sky, this.floor);
    const N = 420; this.towers = boxes(N, this.mat); for (let i = 0; i < N; i++) { const s = i % 2 ? 1 : -1, row = Math.floor(h1(i, 1) ** 1.4 * 7), z = 26 - h1(i, 2) * 175, x = s * (9.5 + row * 5.2 + h1(i, 3) * 1.6), w = 2 + h1(i, 4) * 2.2, hh = 5 + row * 3.4 + h1(i, 5) ** 2 * 26; put(this.towers, i, [x, hh / 2, z], [w, hh, 2 + h1(i, 6) * 3]); } done(this.towers); scene.add(this.towers);
    // the gate: concentric arcs, the network's front door
    [[15, 0.5, PAL.azure, 2.2, 6.283], [16.4, 0.12, PAL.cyan, 3, 6.283], [18.4, 0.8, PAL.royal, 1.4, 4.4], [20.2, 0.16, PAL.pink, 2.6, 2.2], [13.4, 0.1, PAL.cyan, 2.4, 5.4]].forEach(([r, w, c, k, arc]) => { const m = glow(c as string, k as number, { fog: false }); this.gm.push(m); this.gate.add(mesh(new THREE.TorusGeometry(r as number, w as number, 8, 140, arc as number), m)); });
    this.gate.position.set(0, 13, -120); this.gh.position.set(0, 13, -122); scene.add(this.gate, this.gh);
    this.streams = new Streams(150, (i) => ({ p: [(h1(i, 21) - 0.5) * (i % 3 ? 62 : 14), i % 3 ? 2 + h1(i, 22) * 22 : 9 + h1(i, 22) * 10, -40], len: 3 + h1(i, 23) * 9, sp: (i % 2 ? 1 : -1) * (14 + h1(i, 24) * 30) }), 2); scene.add(this.streams, this.dust);
  }
  /** gate 0..1 · glowAt = where VANTA's violet light falls on the towers */
  live(f: number, o: { gate?: number; towers?: number; vio?: V3; vioK?: number; sky?: number } = {}) {
    const t = f / 60, g = o.gate ?? 1; this.mat.uniforms.t.value = t; this.mat.uniforms.on.value = o.towers ?? 1; this.mat.uniforms.halfOn.value = 1; this.mat.uniforms.eyeK.value = o.vioK ?? 0; if (o.vio) this.mat.uniforms.eye.value.set(...o.vio); this.gate.children.forEach((m, i) => (m.rotation.z = t * [0, 0.02, 0.05, -0.09, 0.06][i] + i)); [2.2, 3, 1.4, 2.6, 2.4].forEach((k, i) => this.gm[i].color.set([PAL.azure, PAL.cyan, PAL.royal, PAL.pink, PAL.cyan][i]).multiplyScalar(k * g)); (this.gh.material as THREE.SpriteMaterial).color.copy(col(PAL.azure, 0.35 * g)); this.streams.at(f, 190); this.dust.at(f); this.sky.material.uniforms.k.value = o.sky ?? 1;
  }
}
