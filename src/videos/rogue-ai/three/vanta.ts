/**
 * VANTA. A tall violet machine that is never quite solid: black glass, violet armour that floats a finger off the body,
 * one ring-shaped pink eye, a crown of loose shards and a cloak made of fibre-optic light.
 * `solid` 0 to 1 dissolves the whole body into light (script: "It has no body"). ≈ 2.45 units tall, feet at y = 0, facing +z.
 */
import * as THREE from "three";
import { clamp01, rnd } from "../../mars-air/three/anim";
import { body, mirrorPlate, plateOn, skin, type Body, type Plate } from "../../mars-air/three/loft";
import { col, glow, halo, mesh, metal, paint, setGlow, shadows, tube } from "../../mars-air/three/mats";
import { REST, type Pose } from "../../mars-air/three/robot";
import { PAL } from "../palette";
import type { V3 } from "./kit";

const D = { hipW: 0.1, shX: 0.31, shY: 0.24, up: 0.37, fo: 0.37, th: 0.6, sh: 0.62, neck: 0.35 };
type Dis = { d: { value: number }; dt: { value: number }; dy: { value: number } };
/** noise-edged dissolve shared by every solid material on the body; the edge burns pink-violet */
const dissolve = <M extends THREE.Material>(m: M, u: Dis): M => {
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vDis;").replace("#include <project_vertex>", "#include <project_vertex>\nvDis = (modelMatrix*vec4(transformed,1.)).xyz;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vDis; uniform float d, dt, dy;
float dh(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719)))*43758.5453); }
float dn(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(dh(i),dh(i+vec3(1,0,0)),f.x),mix(dh(i+vec3(0,1,0)),dh(i+vec3(1,1,0)),f.x),f.y),mix(mix(dh(i+vec3(0,0,1)),dh(i+vec3(1,0,1)),f.x),mix(dh(i+vec3(0,1,1)),dh(i+vec3(1,1,1)),f.x),f.y),f.z); }`)
      .replace("#include <dithering_fragment>", `#include <dithering_fragment>
if (d < .999) { float e = dn(vDis*vec3(26.,18.,26.)+vec3(0.,-dt*.4,0.))*.45 + dn(vDis*7.)*.25 + clamp((vDis.y-dy)/2.5,0.,1.)*.3; float q = d*1.12 - e; if (q < 0.) discard; gl_FragColor.rgb += vec3(1.6,.12,2.6)*smoothstep(.07,.0,q); }`);
  };
  return m;
};

export class Vanta {
  root = new THREE.Group(); core = new THREE.Object3D(); eyeAt = new THREE.Object3D(); handR = new THREE.Object3D(); handL = new THREE.Object3D(); tipR = new THREE.Object3D(); headTop = new THREE.Object3D();
  private j: Record<string, THREE.Group> = {}; private fingers: { L: THREE.Group[][]; R: THREE.Group[][] } = { L: [], R: [] };
  private u: Dis = { d: { value: 1 }, dt: { value: 0 }, dy: { value: 0 } };
  private lights: { m: THREE.MeshBasicMaterial; c: string; k: number }[] = []; private halos: { s: THREE.Sprite; k: number; c: string }[] = [];
  private rings: THREE.Mesh[] = []; private shards: THREE.Mesh[] = []; private iris = new THREE.Group(); private pupil!: THREE.Mesh; private cloak!: THREE.LineSegments<THREE.BufferGeometry, THREE.ShaderMaterial>; private motes!: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;
  private shell; private lite; private suit; private glass; private joint; private hipY = 1;
  constructor() {
    const W = (m: THREE.Material) => dissolve(m, this.u);
    this.shell = W(paint("#5206E0", { side: THREE.DoubleSide, roughness: 0.24, metalness: 0.55, envMapIntensity: 1.15 }));
    this.lite = W(paint("#7A10F5", { side: THREE.DoubleSide, roughness: 0.2, metalness: 0.5, envMapIntensity: 1.1 }));
    this.suit = W(new THREE.MeshPhysicalMaterial({ color: "#0B0330", roughness: 0.28, metalness: 0.6, clearcoat: 0.8, clearcoatRoughness: 0.15, envMapIntensity: 1 }));
    this.glass = W(new THREE.MeshPhysicalMaterial({ color: "#04000F", roughness: 0.035, metalness: 0.25, clearcoat: 1, clearcoatRoughness: 0.01, envMapIntensity: 1.6, side: THREE.DoubleSide }));
    this.joint = W(metal("#3C1CA8", { roughness: 0.24 }));
    this.trunk(); this.headUnit(); this.limbs(); this.light(); shadows(this.root); this.pose({}); this.power(1);
  }
  private L(c: string, k: number) { const m = dissolve(glow(c, k), this.u); this.lights.push({ m, c, k }); return m; }
  private hal(p: THREE.Object3D, c: string, size: number, k: number, at: V3) { const s = halo(c, size, k); s.position.set(...at); p.add(s); this.halos.push({ s, k, c }); }
  private jnt(n: string, p: THREE.Object3D, at: V3) { const o = new THREE.Group(); o.position.set(...at); p.add(o); this.j[n] = o; return o; }
  private both(p: THREE.Object3D, b: Body, q: Plate, m: THREE.Material) { p.add(mesh(plateOn(b, q), m), mesh(plateOn(b, mirrorPlate(q)), m)); }

  private trunk() {
    const { shell, lite, suit, joint } = this, hips = this.jnt("hips", this.root, [0, 1, 0]), spine = this.jnt("spine", hips, [0, 0.1, 0]);
    const pel = body([{ y: -0.17, w: 0.07, d: 0.09, n: 2 }, { y: -0.1, w: 0.2, d: 0.16, n: 2 }, { y: -0.02, w: 0.285, d: 0.19, n: 2.1 }, { y: 0.05, w: 0.25, d: 0.175, n: 2.1 }, { y: 0.11, w: 0.17, d: 0.14, n: 2 }]);
    hips.add(mesh(skin(pel), suit), mesh(plateOn(pel, { v: [0.05, 0.9], l: (t) => -0.12 - t * 0.7, r: (t) => 0.12 + t * 0.7, hi: (u) => -0.26 * (1 - u * u), t: 0.018, edge: 0.05 }), shell)); this.both(hips, pel, { v: [0.4, 0.94], l: 1.1, r: 2.6, lo: (u) => 0.16 * u, t: 0.018 }, lite);
    for (let i = 0; i < 7; i++) spine.add(mesh(new THREE.TorusGeometry(0.066 + 0.004 * i, 0.0165, 12, 40), i % 2 ? joint : suit, [0, -0.005 + i * 0.033, 0], [Math.PI / 2, 0, 0], [1.14, 0.9, 1]));
    for (let i = 0; i < 6; i++) spine.add(mesh(new THREE.BoxGeometry(0.012, 0.018, 0.01), this.L(PAL.pink, 2.2), [0, 0.005 + i * 0.034, 0.075 + i * 0.0035]));
    // long front and back blades from the hips, like a coat that never touches the body
    for (const [z, r, s] of [[0.12, -0.1, 1], [-0.13, 0.14, 1.12]] as const) for (const x of [-1, 1]) hips.add(mesh(skin(body([{ y: -0.62 * s, w: 0.004, d: 0.008, z: z * 0.5, x: 0.05 * x, n: 1.7 }, { y: -0.36 * s, w: 0.075, d: 0.018, z: z * 0.35, x: 0.03 * x, n: 1.7 }, { y: -0.1, w: 0.12, d: 0.028, z: z * 0.12, n: 1.7 }, { y: 0.05, w: 0.08, d: 0.02, n: 1.7 }]), 20, 22), z > 0 ? shell : suit, [x * 0.082, 0.01, z], [r, x * 0.25, 0]));
    const chest = this.jnt("chest", spine, [0, 0.34, 0]);
    const tor = body([{ y: -0.2, w: 0.165, d: 0.14, n: 2 }, { y: -0.1, w: 0.25, d: 0.18, f: 0.19, n: 1.95 }, { y: 0.02, w: 0.4, d: 0.22, f: 0.255, n: 1.9 }, { y: 0.13, w: 0.54, d: 0.24, f: 0.285, n: 1.9 }, { y: 0.22, w: 0.55, d: 0.225, f: 0.235, n: 1.95 }, { y: 0.29, w: 0.3, d: 0.18, n: 2 }, { y: 0.35, w: 0.115, d: 0.125, n: 2 }]);
    chest.add(mesh(skin(tor, 56, 36), suit));
    // three ribs a side, each lifted higher than the last, open down the middle so the core shows
    for (let i = 0; i < 4; i++) this.both(chest, tor, { v: [0.16 + i * 0.165, 0.29 + i * 0.172], l: (t) => 0.14 + 0.05 * i + 0.1 * t, r: 1.95 - 0.12 * i, lo: (u) => 0.07 * u, hi: (u) => 0.09 * u, t: 0.02 + 0.007 * i, nu: 34, nv: 18, edge: 0.05 }, i === 3 ? lite : shell);
    this.both(chest, tor, { v: [0.2, 0.86], l: 2.12, r: 3.0, t: 0.02 }, shell);
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) chest.add(mesh(tube([0, 0.3, 0.65, 1].map((t): V3 => { const p = tor(0.3 + i * 0.165 + 0.075 * t, s * (0.18 + t * 1.15), 0.012); return [p.x, p.y, p.z]; }), 0.0042, 24), this.L(PAL.purple, 2.6)));
    const cp = tor(0.58, 0, 0.012); this.core.position.copy(cp); chest.add(this.core);
    chest.add(mesh(new THREE.SphereGeometry(0.036, 28, 20), this.L("#E6C4FF", 2.8), [cp.x, cp.y, cp.z]), mesh(new THREE.TorusGeometry(0.055, 0.007, 12, 48), lite, [cp.x, cp.y, cp.z]), mesh(new THREE.TorusGeometry(0.068, 0.0028, 8, 48), this.L(PAL.pink, 3), [cp.x, cp.y, cp.z + 0.002])); this.hal(chest, PAL.purple, 0.5, 0.34, [0, cp.y, cp.z + 0.05]);
    // high open collar
    const co = body([{ y: 0.24, w: 0.34, d: 0.25, n: 1.9 }, { y: 0.33, w: 0.25, d: 0.21, n: 1.9 }, { y: 0.43, w: 0.27, d: 0.25, n: 1.9 }, { y: 0.55, w: 0.36, d: 0.33, n: 1.9 }]);
    this.both(chest, co, { v: [0.02, 0.98], l: (t) => 1.15 + t * 0.95, r: 2.98, hi: (u) => -0.12 * u, t: 0.01, edge: 0.05 }, shell); this.both(chest, co, { v: [0.05, 0.6], l: (t) => 0.7 + t * 1.2, r: (t) => 1.5 + t * 0.9, t: 0.018, edge: 0.05 }, lite);
  }

  private headUnit() {
    const { shell, lite, suit, glass, joint } = this, neck = this.jnt("neck", this.j.chest, [0, D.neck - 0.02, -0.01]), head = this.jnt("head", neck, [0, 0.07, 0.012]);
    for (let i = 0; i < 6; i++) neck.add(mesh(new THREE.TorusGeometry(0.044, 0.0105, 10, 30), i % 2 ? joint : suit, [0, -0.04 + i * 0.021, 0], [Math.PI / 2, 0, 0]));
    const h = body([{ y: -0.015, w: 0.02, d: 0.05, z: 0.055, n: 2 }, { y: 0.03, w: 0.095, d: 0.155, z: 0.03, n: 2 }, { y: 0.1, w: 0.158, d: 0.215, z: 0.012, n: 2 }, { y: 0.18, w: 0.188, d: 0.25, z: 0, n: 2 }, { y: 0.26, w: 0.18, d: 0.245, z: -0.012, n: 2 }, { y: 0.325, w: 0.12, d: 0.17, z: -0.03, n: 2 }, { y: 0.355, w: 0.01, d: 0.02, z: -0.045, n: 2 }]);
    head.add(mesh(skin(h, 52, 40), suit));
    // the face: one sheet of black glass, no mouth
    head.add(mesh(plateOn(h, { v: [0.04, 0.86], l: (t) => -0.42 - 0.72 * Math.sin(Math.PI * Math.min(1, 0.1 + t * 0.82)), r: (t) => 0.42 + 0.72 * Math.sin(Math.PI * Math.min(1, 0.1 + t * 0.82)), hi: (u) => -0.06 * u * u, t: 0.009, nu: 44, nv: 40, edge: 0.03 }), glass));
    // hood: two long shells that meet in a ridge and sweep back past the skull
    this.both(head, h, { v: [0.08, 0.985], l: (t) => 1.22 - 0.95 * Math.max(0, t - 0.68) / 0.32, r: 3.12, t: 0.017, nu: 40, nv: 36, edge: 0.035 }, shell);
    for (const s of [-1, 1]) { head.add(mesh(skin(body([{ y: -0.05, w: 0.012, d: 0.07, n: 1.6, z: 0.02 }, { y: 0.06, w: 0.02, d: 0.09, n: 1.6 }, { y: 0.19, w: 0.015, d: 0.06, x: 0.018 * s, z: -0.07, n: 1.6 }, { y: 0.34, w: 0.002, d: 0.006, x: 0.05 * s, z: -0.19, n: 1.6 }]), 18, 24), lite, [s * 0.108, 0.16, -0.02])); const e = h(0.5, s * 1.18, 0.012); head.add(mesh(tube([[e.x, e.y - 0.09, e.z + 0.012], [e.x + s * 0.004, e.y, e.z], [e.x, e.y + 0.1, e.z - 0.004]], 0.003, 18), this.L(PAL.purple, 2.6))); }
    // the eye: a pupil and three thin rings floating in the glass
    const ep = h(0.545, 0, 0.014); this.iris.position.set(0, ep.y, ep.z); head.add(this.iris); this.eyeAt.position.set(0, ep.y, ep.z + 0.02); head.add(this.eyeAt);
    this.pupil = mesh(new THREE.SphereGeometry(0.0135, 24, 18), this.L("#FFE6F6", 6), [0, 0, 0.002], [0, 0, 0], [1, 1, 0.35]); this.iris.add(this.pupil);
    ([[0.031, 0.0042, PAL.pink, 4.2, 6.283], [0.045, 0.0018, PAL.purple, 3, 5.2], [0.056, 0.0026, PAL.pink, 2.6, 1.7], [0.056, 0.0026, PAL.pink, 2.6, 1.7]] as const).forEach(([r, w, c, k, arc], i) => { const m = mesh(new THREE.TorusGeometry(r, w, 10, 60, arc), this.L(c, k)); if (i === 3) m.rotation.z = Math.PI; this.rings.push(m); this.iris.add(m); });
    this.hal(head, PAL.pink, 0.3, 0.34, [0, ep.y, ep.z + 0.03]); head.add(mesh(tube([0.44, 0.34, 0.22, 0.1].map((v): V3 => { const p = h(v, 0, 0.0115); return [p.x, p.y, p.z]; }), 0.0014, 22), this.L(PAL.pink, 1.7)));
    for (let i = 0; i < 9; i++) { const m = mesh(new THREE.OctahedronGeometry(0.05), i % 2 ? lite : shell, [0, 0, 0], [0, 0, 0], [0.24, 1 + 0.7 * Math.sin((i / 8) * Math.PI), 0.12]); this.shards.push(m); head.add(m); }
    this.headTop.position.set(0, 0.4, 0); head.add(this.headTop);
  }

  private limbs() {
    const { shell, lite, suit, joint } = this, limb = (len: number, rs: [number, number, number?][], n = 2): Body => body(rs.map(([t, w, z]) => ({ y: -len * (1 - t), w, d: w * 1.08, z: z ?? 0, n })));
    for (const S of ["L", "R"] as const) {
      const s = S === "L" ? 1 : -1, side = (p: Plate) => (s > 0 ? p : mirrorPlate(p)), sh = this.jnt(`sh${S}`, this.j.chest, [s * D.shX, D.shY - 0.02, 0]);
      sh.add(mesh(new THREE.SphereGeometry(0.062, 24, 18), joint));
      // shoulder: three stacked blades that float outwards
      for (let i = 0; i < 3; i++) sh.add(mesh(skin(body([{ y: -0.12, w: 0.02, d: 0.05, x: 0.06 * s, n: 1.7 }, { y: -0.03, w: 0.13 - i * 0.02, d: 0.22 - i * 0.03, x: 0.03 * s, n: 1.75 }, { y: 0.055, w: 0.12 - i * 0.02, d: 0.2 - i * 0.03, x: 0.035 * s, n: 1.75 }, { y: 0.13, w: 0.045, d: 0.09, x: 0.1 * s, z: -0.03, n: 1.65 }, { y: 0.2 + 0.04 * i, w: 0.003, d: 0.006, x: (0.17 + 0.03 * i) * s, z: -0.08, n: 1.6 }]), 28, 30), i === 1 ? lite : shell, [s * (0.012 + i * 0.03), 0.045 - i * 0.055, 0], [0, 0, -s * i * 0.16], 1 - i * 0.12));
      const ub = limb(D.up, [[0, 0.066], [0.25, 0.076], [0.65, 0.096], [1, 0.08]]); sh.add(mesh(skin(ub, 26, 20), suit), mesh(plateOn(ub, side({ v: [0.12, 0.66], l: -0.5, r: 2.4, lo: (u) => 0.16 * u * u, t: 0.017, edge: 0.05 })), shell));
      const el = this.jnt(`el${S}`, sh, [0, -D.up, 0]); el.add(mesh(new THREE.SphereGeometry(0.04, 20, 14), joint), mesh(new THREE.TorusGeometry(0.03, 0.0035, 8, 28), this.L(PAL.pink, 2.6), [s * 0.036, 0, 0], [0, Math.PI / 2, 0]));
      const fb = limb(D.fo, [[0, 0.05], [0.2, 0.058], [0.62, 0.09], [0.88, 0.086], [1, 0.062]]); el.add(mesh(skin(fb, 26, 20), suit), mesh(plateOn(fb, side({ v: [0.08, 0.9], l: 0.3, r: 3.2, lo: (u) => 0.12 * u * u, hi: (u) => 0.1 * (1 - u * u), t: 0.02, edge: 0.045 })), shell), mesh(plateOn(fb, side({ v: [0.2, 0.74], l: -1.3, r: 0.02, t: 0.014 })), lite));
      { const p = fb(0.45, s * 0.16, 0.008); el.add(mesh(new THREE.BoxGeometry(0.005, D.fo * 0.5, 0.005), this.L(PAL.purple, 2.6), [p.x, -D.fo * 0.54, p.z])); }
      el.add(mesh(skin(body([{ y: -0.12, w: 0.012, d: 0.03, n: 1.6 }, { y: 0.02, w: 0.02, d: 0.07, n: 1.6, x: 0.012 * s, z: -0.015 }, { y: 0.19, w: 0.002, d: 0.005, n: 1.6, x: 0.03 * s, z: -0.09 }]), 16, 18), lite, [s * 0.03, -0.09, -0.045]));
      const wr = this.jnt(`wr${S}`, el, [0, -D.fo, 0]); wr.add(mesh(new THREE.SphereGeometry(0.027, 16, 12), joint));
      const pb = body([{ y: -0.105, w: 0.029, d: 0.082, n: 2.8 }, { y: -0.06, w: 0.038, d: 0.086, n: 2.8 }, { y: -0.02, w: 0.038, d: 0.06, n: 2.4 }, { y: 0, w: 0.032, d: 0.042, n: 2.2 }]); wr.add(mesh(skin(pb, 24, 14), suit), mesh(plateOn(pb, side({ v: [0.1, 0.88], l: 0.75, r: 2.4, t: 0.009 })), shell), mesh(new THREE.CircleGeometry(0.014, 20), this.L(PAL.pink, 2.4), [-s * 0.0205, -0.055, 0], [0, -s * Math.PI / 2, 0]));
      const fs: THREE.Group[][] = [];
      for (let i = 0; i < 5; i++) {
        const th = i === 4, r = 0.0086, l1 = th ? 0.042 : 0.054 - Math.abs(i - 1.4) * 0.004, l2 = th ? 0.036 : 0.056 - Math.abs(i - 1.4) * 0.004, a = new THREE.Group(), b = new THREE.Group();
        a.position.set(th ? -s * 0.006 : 0, th ? -0.035 : -0.104, th ? 0.036 : 0.0315 - i * 0.021); if (th) a.rotation.set(-0.75, 0, -s * 0.35); b.position.y = -l1;
        a.add(mesh(new THREE.CapsuleGeometry(r, l1, 6, 12), suit, [0, -l1 / 2, 0]), mesh(new THREE.SphereGeometry(r * 1.16, 12, 10), joint), b); b.add(mesh(new THREE.CylinderGeometry(r * 0.95, r * 0.3, l2, 12), shell, [0, -l2 / 2, 0]), mesh(new THREE.SphereGeometry(r * 1.1, 12, 10), joint), mesh(new THREE.SphereGeometry(r * 0.36, 8, 6), this.L(PAL.pink, 2.4), [0, -l2, 0]));
        if (i === 0 && S === "R") { this.tipR.position.y = -l2; b.add(this.tipR); } wr.add(a); fs.push([a, b]);
      }
      this.fingers[S] = fs; const hh = S === "L" ? this.handL : this.handR; hh.position.set(-s * 0.05, -0.1, 0.02); wr.add(hh);
      const leg = this.jnt(`leg${S}`, this.j.hips, [s * D.hipW, -0.05, 0]), tb = limb(D.th, [[0, 0.088, 0.006], [0.2, 0.1, 0.008], [0.6, 0.148, 0.006], [0.88, 0.152], [1, 0.12]]);
      leg.add(mesh(skin(tb, 28, 22), suit), mesh(plateOn(tb, side({ v: [0.1, 0.84], l: -0.75, r: 1.7, lo: (u) => 0.1 * u * u, hi: (u) => 0.13 * u, t: 0.02, edge: 0.045 })), shell), mesh(plateOn(tb, side({ v: [0.2, 0.7], l: 1.9, r: 3.6, t: 0.014 })), lite), mesh(tube([0.2, 0.4, 0.6, 0.8].map((v): V3 => { const p = tb(v, s * 1.8, 0.006); return [p.x, p.y, p.z]; }), 0.004, 20), this.L(PAL.purple, 2.4)));
      const kn = this.jnt(`kn${S}`, leg, [0, -D.th, 0]); kn.add(mesh(new THREE.SphereGeometry(0.05, 20, 14), joint), mesh(new THREE.TorusGeometry(0.034, 0.0035, 8, 28), this.L(PAL.pink, 2.2), [s * 0.046, 0, 0], [0, Math.PI / 2, 0]));
      kn.add(mesh(skin(body([{ y: -0.08, w: 0.01, d: 0.012, n: 1.7 }, { y: 0, w: 0.085, d: 0.045, n: 1.8 }, { y: 0.09, w: 0.05, d: 0.03, z: 0.008, n: 1.7 }, { y: 0.19, w: 0.003, d: 0.005, z: 0.02, n: 1.7 }]), 20, 20), lite, [0, 0, 0.056]));
      const sb = limb(D.sh, [[0, 0.066], [0.2, 0.074, -0.002], [0.55, 0.112, -0.014], [0.8, 0.124, -0.016], [1, 0.092, -0.002]]); kn.add(mesh(skin(sb, 28, 22), suit), mesh(plateOn(sb, { v: [0.05, 0.86], l: (t) => -0.5 - 0.6 * t, r: (t) => 0.5 + 0.6 * t, hi: (u) => -0.1 * (1 - u * u), t: 0.02, edge: 0.045 }), shell), mesh(plateOn(sb, { v: [0.24, 0.9], l: 1.5, r: 2 * Math.PI - 1.5, lo: (u) => 0.12 * u * u, t: 0.016, edge: 0.05 }), shell), mesh(tube([0.12, 0.3, 0.5, 0.7].map((v): V3 => { const p = sb(v, 0, 0.023); return [p.x, p.y, p.z]; }), 0.004, 20), this.L(PAL.purple, 2.4)));
      const ft = this.jnt(`ft${S}`, kn, [0, -D.sh, 0]), fo = body([{ y: -0.057, w: 0.1, d: 0.12, f: 0.36, n: 2.1 }, { y: -0.035, w: 0.096, d: 0.12, f: 0.33, n: 2.1 }, { y: 0.0, w: 0.08, d: 0.105, f: 0.2, n: 2 }, { y: 0.035, w: 0.066, d: 0.085, f: 0.1, n: 2 }]); ft.add(mesh(new THREE.SphereGeometry(0.037, 16, 12), joint, [0, 0.012, 0]), mesh(skin(fo, 34, 14), suit), mesh(plateOn(fo, { v: [0.2, 0.9], l: -1.25, r: 1.25, t: 0.012 }), shell));
    }
    this.hipY = D.th + D.sh + 0.107; this.j.hips.position.y = this.hipY;
  }

  /** cloak of light threads + the cloud of motes the body dissolves into */
  private light() {
    const N = 260, SEG = 22, P: number[] = [], A: number[] = [], T: number[] = [];
    for (let i = 0; i < N; i++) { const u = (i / (N - 1)) * 2 - 1, r = rnd(i + 3), r2 = rnd(i + 911); for (let k = 0; k < SEG; k++) for (const q of [k, k + 1]) { P.push(0, 0, 0); A.push(u, r, r2); T.push(q / SEG); } }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("a", new THREE.Float32BufferAttribute(A, 3)); g.setAttribute("q", new THREE.Float32BufferAttribute(T, 1));
    this.cloak = new THREE.LineSegments(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 }, k: { value: 1 }, spread: { value: 1 }, c1: { value: col(PAL.purple) }, c2: { value: col(PAL.pink) }, blow: { value: new THREE.Vector2() } },
      vertexShader: `attribute vec3 a; attribute float q; uniform float t, spread; uniform vec2 blow; varying float o; varying float m; varying float w;
        void main(){ float an = a.x*1.45; float r0 = .24 + .03*a.y; vec3 p = vec3(sin(an)*r0*1.25, 0., -cos(an)*r0*.62 - .02); float d = q*q*(3.-2.*q)*.5 + q*.5; float fl = (.32 + .5*a.y)*spread; p.x += sin(an)*fl*d; p.z -= (cos(an)*.55+.12)*fl*d*1.1; p.y = -d*(1.72 + .16*a.z) + .035*sin(an*3.);
          p.x += (.05*sin(t*.9 + a.y*9. + q*5.) + .02*sin(t*2.1+a.z*20.+q*9.))*d + blow.x*d*d; p.z += .05*cos(t*.8 + a.z*9. + q*4.)*d + blow.y*d*d; w = a.y; m = q; o = fract(q*1.3 - t*.22*(.6+a.z) + a.y*7.); gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
      fragmentShader: `uniform float k; uniform vec3 c1, c2; varying float o, m, w; void main(){ float run = smoothstep(.94,1.,o)*3.; float tip = smoothstep(.93,1.,m)*2.4; vec3 c = mix(c1, c2, w*w*.7)*(.05 + .20*(1.-m)*(.3+w) + run + tip*w); gl_FragColor = vec4(c*k*smoothstep(0.,.05,m), 1.); }` })); this.cloak.frustumCulled = false; this.cloak.position.set(0, 0.24, 0); this.j.chest.add(this.cloak);
    const M = 2600, mp = new Float32Array(M * 3), ms = new Float32Array(M * 3); for (let i = 0; i < M; i++) { const y = rnd(i) * 2.45, w = y > 1.25 && y < 2 ? 0.34 : y > 2 ? 0.12 : 0.2, a = rnd(i + 71) * 6.283, r = Math.sqrt(rnd(i + 501)); mp.set([Math.cos(a) * r * w, y, Math.sin(a) * r * w * 0.55], i * 3); ms.set([rnd(i + 11) - 0.5, rnd(i + 12), rnd(i + 13) - 0.5], i * 3); }
    const mg = new THREE.BufferGeometry(); mg.setAttribute("position", new THREE.BufferAttribute(mp, 3)); mg.setAttribute("s", new THREE.BufferAttribute(ms, 3));
    this.motes = new THREE.Points(mg, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { x: { value: 0 }, t: { value: 0 }, c1: { value: col(PAL.purple, 1.6) }, c2: { value: col(PAL.pink, 1.8) } },
      vertexShader: `attribute vec3 s; uniform float x, t; varying float o; varying float w; void main(){ float e = clamp(x*1.3 - (2.45-position.y)*.06 - s.y*.2, 0., 1.); vec3 p = position; float an = e*(3.+4.*s.y); p.xz = mat2(cos(an),-sin(an),sin(an),cos(an))*(p.xz*(1.+e*e*4.*(.2+s.y))); p += vec3(s.x, .4+s.y*1.6, s.z)*e*e*1.7; p += .05*sin(t*2.+s*40.)*e; o = smoothstep(0.,.1,e)*(1.-smoothstep(.72,1.,e)*.95); w = s.y; vec4 m = modelViewMatrix*vec4(p,1.); gl_Position = projectionMatrix*m; gl_PointSize = clamp((.5+w)*16./max(-m.z,.3), 1.5, 14.); }`,
      fragmentShader: `uniform vec3 c1, c2; varying float o, w; void main(){ float r = length(gl_PointCoord-.5); gl_FragColor = vec4(mix(c1,c2,w)*o*smoothstep(.5,.1,r), 1.); }` })); this.motes.frustumCulled = false; this.root.add(this.motes);
  }

  pose(p: Pose) {
    const q = { ...REST, ...p }, { j } = this, set = (n: string, r: V3) => j[n].rotation.set(r[0], r[1], r[2]); j.hips.position.set(q.hips[0], this.hipY + q.hips[1], q.hips[2]);
    set("hips", q.hipsRot); set("spine", q.spine); set("chest", q.chest); set("neck", q.neck); set("head", q.head);
    for (const S of ["L", "R"] as const) {
      const sh = S === "L" ? q.shL : q.shR, wr = S === "L" ? q.wrL : q.wrR, leg = S === "L" ? q.legL : q.legR, k = S === "L" ? q.knL : q.knR, c = S === "L" ? q.curlL : q.curlR, pt = S === "L" ? q.pointL : q.pointR, s = S === "L" ? 1 : -1;
      j[`sh${S}`].rotation.order = "ZXY"; j[`sh${S}`].rotation.set(-sh[0], sh[1], sh[2]); j[`el${S}`].rotation.x = -(S === "L" ? q.elL : q.elR); set(`wr${S}`, wr); j[`leg${S}`].rotation.set(-leg[0], leg[1], leg[2]); j[`kn${S}`].rotation.x = k; j[`ft${S}`].rotation.x = leg[0] - k; j[`ft${S}`].rotation.z = -leg[2];
      this.fingers[S].forEach(([a, b], i) => { if (i === 4) { b.rotation.z = -s * c * 0.7; return; } const z = i === 0 && pt ? 0.04 : c * (1 + i * 0.06); a.rotation.z = -s * z * 1.35; b.rotation.z = -s * z * 1.5; });
    }
  }
  /** all body lights, and the cloak */
  power(k: number, cloak = k) { this.lights.forEach((l) => setGlow(l.m, l.c, 0.01 + l.k * k)); this.halos.forEach((h) => (h.s.material as THREE.SpriteMaterial).color.set(h.c).multiplyScalar(h.k * k * clamp01(this.u.d.value * 1.4 - 0.4))); this.cloak.material.uniforms.k.value = cloak * clamp01(this.u.d.value * 1.6 - 0.6); this.cloak.visible = cloak > 0.01; }
  /** per-frame life. eye: 1 open, 0 closed to a line · solid: 1 body, 0 only light · wide = iris size */
  live(f: number, o: { eye?: number; wide?: number; solid?: number; spread?: number; blow?: [number, number]; look?: [number, number] } = {}) {
    const t = f / 60, u = this.u, e = o.eye ?? 1, w = o.wide ?? 1; u.d.value = o.solid ?? 1; u.dt.value = t; u.dy.value = this.root.position.y;
    const bt = (f + 40) % 263, bl = bt < 10 ? Math.abs(bt - 5) / 5 : 1; this.iris.scale.set(w, Math.max(0.05, e * bl) * w, 1); this.iris.position.x = (o.look?.[0] ?? 0) * 0.02; this.iris.rotation.z = 0; this.rings[1].rotation.z = t * 0.9; this.rings[2].rotation.z = -t * 0.6; this.rings[3].rotation.z = Math.PI - t * 0.6; this.pupil.scale.setScalar(0.85 + 0.15 * Math.sin(t * 2.4)); this.pupil.scale.z = 0.35;
    this.shards.forEach((s, i) => { const a = (i / 8 - 0.5) * 2.5, r = 0.225 + 0.012 * Math.sin(t * 1.3 + i); s.position.set(Math.sin(a) * r, 0.2 + Math.cos(a) * r, -0.085 - 0.03 * Math.cos(a)); s.rotation.set(-0.25, 0.25 * Math.sin(t * 0.7 + i * 2), -a); });
    const c = this.cloak.material.uniforms; c.t.value = t; c.spread.value = o.spread ?? 1; c.blow.value.set(...(o.blow ?? [0, 0])); const m = this.motes.material.uniforms, x = 1 - (o.solid ?? 1); m.x.value = x; m.t.value = t; this.motes.visible = x > 0.01 && x < 0.995;
    this.halos.forEach((h) => h.s.visible = u.d.value > 0.3);
  }
  part(n: string) { return this.j[n]; }
}
