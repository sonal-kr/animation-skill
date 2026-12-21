/** THE GLOBE: Earth in the dark, drawn from real country outlines (Natural Earth, public domain). Violet = VANTA's. */
import * as THREE from "three";
import { NOISE } from "../../mars-air/three/arena";
import { canvasTex, fresnel } from "../../mars-air/three/mats";
import { PAL } from "../palette";
import { boxes, col, done, Dust, h1, halo, mesh, Place, put } from "../three/kit2";
import MAP from "../three/world-map.json";

export interface Country { n: string; p: number[][][] }
export const WORLD = MAP as Country[];
const path = (x: CanvasRenderingContext2D, c: Country, W: number, H: number) => { x.beginPath(); for (const poly of c.p) for (const r of poly) { const wide = Math.max(...r.filter((_, i) => !(i % 2))) - Math.min(...r.filter((_, i) => !(i % 2))) > 3400; for (let i = 0; i < r.length; i += 2) { const a = (((wide && r[i] < 0 ? r[i] + 3600 : r[i]) / 10 + 180) / 360) * W, b = ((90 - r[i + 1] / 10) / 180) * H; if (i) x.lineTo(a, b); else x.moveTo(a, b); } x.closePath(); } };
let et: THREE.Texture | null = null;
/** R = land, G = borders, B = city lights */
export const earthTex = () => (et ??= canvasTex(4096, 2048, (x) => {
  x.fillStyle = "#000"; x.fillRect(0, 0, 4096, 2048); x.globalCompositeOperation = "lighter"; WORLD.forEach((c, i) => { path(x, c, 4096, 2048); x.fillStyle = `rgb(${130 + Math.round(h1(i, 3) * 100)},0,0)`; x.fill("evenodd"); x.strokeStyle = "rgb(0,255,0)"; x.lineWidth = 3; x.lineJoin = "round"; x.stroke(); });
  const s = document.createElement("canvas"); s.width = 1024; s.height = 512; const y = s.getContext("2d", { willReadFrequently: true })!; y.fillStyle = "#fff"; WORLD.forEach((c) => { path(y, c, 1024, 512); y.fill("evenodd"); }); const d = y.getImageData(0, 0, 1024, 512).data;
  for (let i = 0; i < 9000; i++) { const g = Math.floor(i / 9), cx = h1(g, 31), cy = 0.12 + 0.62 * h1(g, 32), a = (cx + (h1(i, 33) - 0.5) * 0.022 + 1) % 1, b = cy + (h1(i, 34) - 0.5) * 0.03, q = (Math.floor(b * 512) * 1024 + Math.floor(a * 1024)) * 4; if (d[q + 3] < 200) continue; const r = 2 + 4.5 * h1(i, 35) ** 3; const gr = x.createRadialGradient(a * 4096, b * 2048, 0, a * 4096, b * 2048, r * 2.4); gr.addColorStop(0, "rgb(0,0,255)"); gr.addColorStop(1, "rgb(0,0,0)"); x.fillStyle = gr; x.fillRect(a * 4096 - r * 3, b * 2048 - r * 3, r * 6, r * 6); }
}, false));
export class Earth extends THREE.Group {
  u = { map: { value: earthTex() }, l: { value: new THREE.Vector3(-0.5, 0.55, 0.65).normalize() }, take: { value: 0 }, from: { value: new THREE.Vector3(0.3, 0.6, 0.7).normalize() }, k: { value: 1 }, t: { value: 0 }, city: { value: 1 } }; ball: THREE.Mesh; air: THREE.ShaderMaterial; air2: THREE.ShaderMaterial;
  constructor(readonly R = 1) {
    super(); this.ball = new THREE.Mesh(new THREE.SphereGeometry(R, 128, 88), new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: `varying vec2 u; varying vec3 o, n, w; void main(){ u = uv; o = normalize(position); n = normalize(mat3(modelMatrix)*normal); vec4 q = modelMatrix*vec4(position,1.); w = q.xyz; gl_Position = projectionMatrix*viewMatrix*q; }`,
      fragmentShader: `varying vec2 u; varying vec3 o, n, w; uniform sampler2D map; uniform vec3 l, from; uniform float take, k, t, city; ${NOISE}
        void main(){ vec3 m = texture2D(map, u).rgb; vec3 v = normalize(cameraPosition-w), N = normalize(n); float land = smoothstep(.25,.45,m.r), shade = m.r; float hgt = fb(o*9.); vec3 b = N + land*(vec3(fb(o*22.), fb(o*22.+4.), fb(o*22.+8.))-.5)*.55; float df = max(dot(normalize(b), l), 0.); float d2 = max(dot(N,l),0.);
          vec3 sea = mix(vec3(.0,.006,.10), vec3(.0,.055,.50), d2) ; float sp = pow(max(dot(reflect(-l,N),v),0.), 28.); sea += vec3(.2,.5,1.)*sp*.7; vec3 ld = mix(vec3(.0,.11,.42), vec3(.0,.42,.80), shade*1.1-.35+hgt*.45)*(.12+1.05*df);
          float ang = acos(clamp(dot(o, from), -1., 1.)); float fr = take*3.6 - ang + (fb(o*5.)-.5)*.7; float tk = smoothstep(.0,.12,fr), edge = exp(-abs(fr)*9.)*step(.001,take)*step(take,.999); ld = mix(ld, mix(vec3(.22,.0,.62), vec3(.55,.03,1.), shade*.8+hgt*.4-.2)*(.28+.95*df), tk); vec3 c = mix(sea, ld, land);
          c += mix(vec3(.0,.55,1.), vec3(1.,.15,.75), tk)*m.g*(.22+.5*tk); c += mix(vec3(1.,.72,.22), vec3(1.,.35,.85), tk)*m.b*(1.-.6*d2)*city; c += vec3(1.3,.15,1.4)*edge*(.25+land*1.4); float rim = pow(1.-max(dot(N,v),0.), 3.); c += mix(vec3(.0,.42,1.), vec3(.6,.05,1.), tk*.6)*rim*.9; gl_FragColor = vec4(c*k, 1.); }` }));
    this.air = fresnel(PAL.azure, 1.1, 3.4, 0); this.air2 = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending, uniforms: { c: { value: col(PAL.blue) }, k: { value: 1 } }, vertexShader: `varying vec3 n, v; void main(){ vec4 q = modelViewMatrix*vec4(position,1.); n = normalize(normalMatrix*normal); v = normalize(-q.xyz); gl_Position = projectionMatrix*q; }`, fragmentShader: `varying vec3 n, v; uniform vec3 c; uniform float k; void main(){ float f = pow(clamp(-dot(normalize(n),normalize(v)),0.,1.), 3.2); gl_FragColor = vec4(c*f*k*2.2, 1.); }` }); this.add(this.ball, new THREE.Mesh(new THREE.SphereGeometry(R * 1.16, 64, 44), this.air2));
  }
  live(f: number, o: { take?: number; k?: number; spin?: number; lon?: number; f0?: number } = {}) { this.u.take.value = o.take ?? 0; this.u.k.value = o.k ?? 1; this.u.t.value = f / 60; this.ball.rotation.set(0, -Math.PI / 2 - ((o.lon ?? 10) * Math.PI) / 180 + ((f - (o.f0 ?? 0)) / 60) * (o.spin ?? 0.05), 0); this.air2.uniforms.k.value = o.k ?? 1; this.air2.uniforms.c.value.copy(col(PAL.blue)).lerp(col(PAL.purple), Math.min(1, (o.take ?? 0) * 1.4)); }
}
export class GlobeRoom extends Place {
  earth = new Earth(1.5); days = boxes(365, new THREE.MeshBasicMaterial({ toneMapped: false }), new THREE.BoxGeometry(0.012, 0.012, 0.12)); stars = new Dust(1400, [90, 60, 90], "#A8C8FF", 0.16, 1.2, [0.1, 0.02, 0.04]); hal = halo(PAL.royal, 9, 0.5);
  constructor(env: THREE.Texture) { super(env, { fog: "#030020", env: 0.5 }); this.days.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(365 * 3), 3); this.scene.add(this.earth, this.days, this.stars, this.hal); this.hal.position.z = -2; void mesh; }
  /** ring of 365 days round the planet; left = days still to come, k = how far the ring has been drawn */
  ring(f: number, k: number, left: number, R = 2.15) { this.days.visible = k > 0.001; const c = new THREE.Color(); for (let i = 0; i < 365; i++) { const a = Math.PI / 2 - (i / 365) * 6.28318, on = i / 365 < k, mo = i % 30 === 0, live = i < left; put(this.days, i, [Math.cos(a) * R, Math.sin(a) * R, 0], on ? [1, 1, 1] : 0.0001, [0, 0, 0]); this.days.getMatrixAt(i, M4); M4.multiply(R4.makeRotationZ(a).multiply(R5)); if (on) { M4.scale(V.set(1, 1, mo ? 1.9 : 1)); } this.days.setMatrixAt(i, M4); this.days.setColorAt(i, live ? c.set(mo ? PAL.pink : PAL.sun).multiplyScalar(mo ? 2 : 1.6) : c.setRGB(0.12, 0.05, 0.4)); } done(this.days); void f; }
}
const M4 = new THREE.Matrix4(), R4 = new THREE.Matrix4(), R5 = new THREE.Matrix4().makeRotationY(Math.PI / 2), V = new THREE.Vector3();
