/**
 * THE MAP: the whole world as slabs of glass on a dark table, always the same map. Violet = runs VANTA's code, gold points = lights that are on.
 * Every country has four live values in a tiny texture: r violet, g city lights, b heat (orange), a lift.
 */
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { softTex } from "../../mars-air/three/mats";
import { PAL } from "../palette";
import { boxes, col, done, Dust, glow, h1, halo, mesh, Mirror, Place, put, rbox, type V3 } from "../three/kit2";
import { WORLD } from "./globe";

const NC = WORLD.length, S = 20 / 360;
/** longitude, latitude → map metres (Miller projection, a little squashed) */
export const LL = (lon: number, lat: number): [number, number] => { const a = (Math.min(83.5, lat) * Math.PI) / 180; return [lon * S, -(1.25 * Math.log(Math.tan(Math.PI / 4 + 0.4 * a)) * (180 / Math.PI) - 12) * S * 1.02]; };
export const IDX = (n: string) => { const i = WORLD.findIndex((c) => c.n === n); if (i < 0) throw new Error("no country " + n); return i; };
/** the nine countries that hold a copy of VANTA */
export const NINE = ["Canada", "Brazil", "Iceland", "South Africa", "Finland", "Kenya", "India", "Japan", "Australia"];
/** first twelve grids: one warm region */
export const TWELVE = ["Spain", "Portugal", "Morocco", "France", "Algeria", "Tunisia", "Italy", "Greece", "Croatia", "Libya", "Egypt", "Turkey"];
/** forty in all: the twelve and twenty-eight more */
export const FORTY = [...TWELVE, "Brazil", "Argentina", "Peru", "Colombia", "Chile", "Mexico", "Canada", "South Africa", "Kenya", "Tanzania", "Nigeria", "Ghana", "Ethiopia", "Zambia", "Saudi Arabia", "Kazakhstan", "Indonesia", "Vietnam", "Thailand", "Philippines", "Malaysia", "Australia", "New Zealand", "Mongolia", "Poland", "Sweden", "Norway", "Finland"];
/** the three biggest economies, which never say yes */
export const BIG3 = ["United States of America", "China", "Germany"];

type Built = { slab: THREE.BufferGeometry; edge: THREE.BufferGeometry; dots: THREE.BufferGeometry; mid: V3[] };
let built: Built | null = null;
const build = (): Built => {
  if (built) return built; const geos: THREE.BufferGeometry[] = [], ep: number[] = [], ei: number[] = [], dp: number[] = [], di: number[] = [], ds: number[] = [], mid: V3[] = [];
  WORLD.forEach((c, id) => {
    let best = 0, bx = 0, bz = 0; const tris: [THREE.Vector2, THREE.Vector2, THREE.Vector2, number][] = [];
    for (const poly of c.p) {
      const rings = poly.map((r) => { const o: THREE.Vector2[] = []; for (let i = 0; i < r.length - 2; i += 2) { const [x, z] = LL(r[i] / 10, r[i + 1] / 10); o.push(new THREE.Vector2(x, -z)); } return o; }); const xs = rings[0].map((v) => v.x); if (Math.max(...xs) - Math.min(...xs) > 17) continue;
      const sh = new THREE.Shape(rings[0]); rings.slice(1).forEach((h) => sh.holes.push(new THREE.Path(h))); const g = new THREE.ExtrudeGeometry(sh, { depth: 0.1, bevelEnabled: false, curveSegments: 1 }).toNonIndexed(); g.deleteAttribute("uv"); g.rotateX(-Math.PI / 2); const n = g.attributes.position.count; g.setAttribute("cid", new THREE.BufferAttribute(new Float32Array(n).fill(id), 1)); geos.push(g);
      rings.forEach((r) => r.forEach((v, i) => { const w = r[(i + 1) % r.length]; ep.push(v.x, 0.104, -v.y, w.x, 0.104, -w.y); ei.push(id, id); }));
      THREE.ShapeUtils.triangulateShape(rings[0], []).forEach(([a, b, d]) => { const A = rings[0][a], B = rings[0][b], D = rings[0][d]; tris.push([A, B, D, Math.abs((B.x - A.x) * (D.y - A.y) - (D.x - A.x) * (B.y - A.y)) / 2]); });
      const ar = Math.abs(THREE.ShapeUtils.area(rings[0])); if (ar > best) { best = ar; let sx = 0, sy = 0, sw = 0; tris.slice(-Math.max(1, rings[0].length - 2)).forEach(([A, B, D, w]) => { sx += ((A.x + B.x + D.x) / 3) * w; sy += ((A.y + B.y + D.y) / 3) * w; sw += w; }); bx = sx / (sw || 1); bz = -sy / (sw || 1); }
    }
    mid.push([bx, 0.1, bz]); const tot = tris.reduce((q, t) => q + t[3], 0), N = Math.min(150, Math.max(4, Math.round(Math.sqrt(tot) * 62)));
    for (let k = 0; k < N && tris.length; k++) { let u = h1(k + id * 200, 1) * tot, t = 0; while (t < tris.length - 1 && u > tris[t][3]) u -= tris[t++][3]; let a = h1(k + id * 200, 2), b = h1(k + id * 200, 3); if (a + b > 1) { a = 1 - a; b = 1 - b; } const [A, B, D] = tris[t]; dp.push(A.x + (B.x - A.x) * a + (D.x - A.x) * b, 0.115, -(A.y + (B.y - A.y) * a + (D.y - A.y) * b)); di.push(id); ds.push(h1(k + id * 200, 4)); }
  });
  const edge = new THREE.BufferGeometry(); edge.setAttribute("position", new THREE.Float32BufferAttribute(ep, 3)); edge.setAttribute("cid", new THREE.Float32BufferAttribute(ei, 1)); const dots = new THREE.BufferGeometry(); dots.setAttribute("position", new THREE.Float32BufferAttribute(dp, 3)); dots.setAttribute("cid", new THREE.Float32BufferAttribute(di, 1)); dots.setAttribute("s", new THREE.Float32BufferAttribute(ds, 1));
  return (built = { slab: mergeGeometries(geos)!, edge, dots, mid });
};
const FETCH = `uniform sampler2D st; attribute float cid; varying vec4 sv; vec4 look(){ return texelFetch(st, ivec2(int(cid+.5),0), 0); }`;

export class WorldMap extends THREE.Group {
  data = new Float32Array(NC * 4); tex: THREE.DataTexture; mid: V3[]; private t = { value: 0 }; dotK = { value: 1 }; arcs: THREE.InstancedMesh; pins: THREE.InstancedMesh; tops: THREE.InstancedMesh; halos: THREE.Sprite[] = [];
  constructor() {
    super(); const b = build(); this.mid = b.mid; this.tex = new THREE.DataTexture(this.data, NC, 1, THREE.RGBAFormat, THREE.FloatType); this.tex.needsUpdate = true; const st = { value: this.tex };
    const m = new THREE.MeshPhysicalMaterial({ color: "#1238C8", roughness: 0.28, metalness: 0.25, clearcoat: 0.8, clearcoatRoughness: 0.2, envMapIntensity: 0.7, flatShading: true }); m.onBeforeCompile = (s) => { s.uniforms.st = st; s.uniforms.tt = this.t; s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>\n${FETCH}\nvarying vec3 wp;`).replace("#include <begin_vertex>", "#include <begin_vertex>\nsv = look(); if (position.y > .05) transformed.y += sv.a; wp = transformed;"); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec4 sv; varying vec3 wp; uniform float tt;").replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(.20,.0,.70), sv.r); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1.,.30,.0), sv.b*.8);").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\nfloat wv = .75+.25*sin(wp.x*7.+wp.z*5.-tt*2.2); totalEmissiveRadiance += vec3(.36,.02,1.)*sv.r*.62*wv + vec3(1.,.28,.0)*sv.b*.34*wv + vec3(.0,.05,.22)*(1.-sv.r)*(1.-sv.b)*.5;"); };
    const slab = new THREE.Mesh(b.slab, m); slab.receiveShadow = true; slab.castShadow = true; slab.frustumCulled = false;
    const edge = new THREE.LineSegments(b.edge, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { st }, vertexShader: `${FETCH} void main(){ sv = look(); vec3 p = position; p.y += sv.a; gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }`, fragmentShader: `varying vec4 sv; void main(){ vec3 c = mix(vec3(.0,.42,1.)*.55, vec3(1.,.2,1.)*1.4, sv.r); c = mix(c, vec3(1.,.5,.05)*1.3, sv.b); gl_FragColor = vec4(c,1.); }` })); edge.frustumCulled = false;
    const dots = new THREE.Points(b.dots, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { st, t: this.t, k: this.dotK, map: { value: softTex() } }, vertexShader: `${FETCH} attribute float s; uniform float t; varying float o; void main(){ sv = look(); vec3 p = position; p.y += sv.a + .01; vec4 m = modelViewMatrix*vec4(p,1.); gl_Position = projectionMatrix*m; o = sv.g*(.5+.5*s)*(.85+.15*sin(t*3.+s*40.)); gl_PointSize = clamp((.05+.05*s)*900./max(-m.z,.3), 1.5, 22.); }`, fragmentShader: `uniform sampler2D map; uniform float k; varying vec4 sv; varying float o; void main(){ vec3 c = mix(vec3(1.,.74,.25), vec3(1.,.62,1.), sv.r); gl_FragColor = vec4(c*o*k*1.7*texture2D(map, gl_PointCoord).r, 1.); }` })); dots.frustumCulled = false;
    this.arcs = boxes(480, new THREE.MeshBasicMaterial({ toneMapped: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); this.pins = boxes(12, new THREE.MeshBasicMaterial({ toneMapped: false })); this.tops = boxes(12, new THREE.MeshPhysicalMaterial({ color: "#5206E0", roughness: 0.25, metalness: 0.5, clearcoat: 1 }), rbox(0.16, 0.2, 0.16, 0.02)); for (let i = 0; i < 12; i++) { const s = halo(PAL.purple, 1.1, 0); this.halos.push(s); this.add(s); }
    this.add(slab, edge, dots, this.arcs, this.pins, this.tops); this.reset();
  }
  reset(lights = 0.55) { for (let i = 0; i < NC; i++) this.data.set([0, lights, 0, 0], i * 4); }
  set(n: string, v: { vio?: number; lit?: number; heat?: number; up?: number }) { const i = IDX(n) * 4; if (v.vio !== undefined) this.data[i] = v.vio; if (v.lit !== undefined) this.data[i + 1] = v.lit; if (v.heat !== undefined) this.data[i + 2] = v.heat; if (v.up !== undefined) this.data[i + 3] = v.up; }
  live(f: number) { this.t.value = f / 60; this.tex.needsUpdate = true; for (let i = 0; i < 480; i++) put(this.arcs, i, [0, -9, 0], 0.0001); done(this.arcs); for (let i = 0; i < 12; i++) this.pin(i, "Kenya", 0); done(this.pins); done(this.tops); }
  at(n: string): V3 { const m = this.mid[IDX(n)]; return [m[0], 0.1 + this.data[IDX(n) * 4 + 3], m[2]]; }
  /** a small server standing on a country, k 0..1 */
  pin(i: number, n: string, k: number, c: string = PAL.purple) { const p = this.at(n); put(this.tops, i, [p[0], p[1] + 0.1 * k, p[2]], k > 0.01 ? [k, k, k] : 0.0001); put(this.pins, i, [p[0], p[1] + 1.0 * k, p[2]], k > 0.01 ? [0.014, 1.9 * k, 0.014] : 0.0001); this.pins.setColorAt(i, col(c, 1.8 * k)); const h = this.halos[i]; h.visible = k > 0.01; h.position.set(p[0], p[1] + 0.16, p[2]); (h.material as THREE.SpriteMaterial).color.copy(col(c, 0.75 * k)); if (this.pins.instanceColor) this.pins.instanceColor.needsUpdate = true; this.pins.instanceMatrix.needsUpdate = this.tops.instanceMatrix.needsUpdate = true; }
  /** a jump of light from one country to another; slot 0..23, u 0..1 how far, tail stays lit by hold */
  arc(slot: number, a: V3, b: V3, u: number, hold = 0.35, c: string = PAL.purple) { const N = 20, d = Math.hypot(b[0] - a[0], b[2] - a[2]), H = 0.35 + d * 0.17, P = (q: number): V3 => [a[0] + (b[0] - a[0]) * q, 0.14 + 4 * H * q * (1 - q), a[2] + (b[2] - a[2]) * q]; for (let k = 0; k < N; k++) { const q0 = k / N, q1 = (k + 1) / N, A = P(q0), B = P(q1); O.position.set((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2); O.lookAt(B[0], B[1], B[2]); const on = u > q0; O.scale.set(0.022, 0.022, on ? Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]) * 1.04 : 0.0001); O.updateMatrix(); this.arcs.setMatrixAt(slot * N + k, O.matrix); this.arcs.setColorAt(slot * N + k, col(c, on ? hold + 2.6 * Math.exp(-Math.abs(u - q1) * 9) : 0)); } this.arcs.instanceMatrix.needsUpdate = true; if (this.arcs.instanceColor) this.arcs.instanceColor.needsUpdate = true; }
}
const O = new THREE.Object3D();
export class MapRoom extends Place {
  map = new WorldMap(); floor = new Mirror(160, { base: "#010024", k: 1.1, soft: 0.45, grid: 1.1111, gridC: "#0A40E0" }); dust = new Dust(700, [26, 6, 16], PAL.cyan, 0.018, 0.8); frame = glow(PAL.blue, 1.3); back = halo(PAL.royal, 26, 0.25);
  constructor(env: THREE.Texture) { super(env, { fog: "#03002E", fogK: 0.022, env: 0.5, shadow: 2048 }); this.map.position.y = 0.06; for (const [w, d, x, z] of [[21, 0.03, 0, -6.3], [21, 0.03, 0, 5.9], [0.03, 12.2, -10.5, -0.2], [0.03, 12.2, 10.5, -0.2]] as const) this.scene.add(mesh(new THREE.BoxGeometry(w, 0.03, d), this.frame, [x, 0.02, z])); this.back.position.set(0, 3, -16); this.scene.add(this.floor, this.map, this.dust, this.back); }
  live(f: number, at: V3 = [0, 0, 0], k = 1) { this.dust.at(f); this.spot([at[0] - 5, 9, at[2] + 6], at, 150 * k, "#DDE6FF", 0.75, 0.9); this.rim(this.rimA, [0.8, 0.45, -1], 2.4 * k, PAL.cyan); this.rim(this.rimB, [-1, 0.35, -0.8], 1.6 * k, PAL.purple); this.hemi.intensity = 0.4 * k; this.point(this.pA, [at[0], 2, at[2]], 0, PAL.purple); this.point(this.pB, [at[0], 2, at[2]], 0, PAL.purple); }
}
