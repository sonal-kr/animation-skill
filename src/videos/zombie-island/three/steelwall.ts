/** Ledger's steel wall at the tide gate: riveted plates that slam up, a double gate that can bend, floodlights, a rampart with people's lanterns. */
import * as THREE from "three";
import { rnd, sp } from "../../mars-air/three/anim";
import { glow, halo, mesh, rbox, setGlow } from "../../mars-air/three/mats";
import { PAL } from "../palette";
import { Bag, cyl, unitBox, type V3 } from "./bag";
import { roadAt } from "./terrain";

const PW = 5, PH = 9.4, N = 13; // plates, the three in the middle are gate posts + gate
const A = roadAt(0.035), T = roadAt(0.045).sub(roadAt(0.025)).normalize();
/** island-local centre of the gate on the road, outward direction (towards the sea), and the direction along the wall */
export const GATE = { at: new THREE.Vector3(A.x, 2.6, A.z), out: new THREE.Vector3(T.x, 0, T.z), along: new THREE.Vector3(-T.z, 0, T.x) };
export const outside = (x0: number, d: number, y: number, s = 0): V3 => [x0 + GATE.at.x + GATE.out.x * d + GATE.along.x * s, y, GATE.at.z + GATE.out.z * d + GATE.along.z * s];

const steel = (u: { bend: { value: number }; hit: { value: number } }) => {
  const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.7, clearcoat: 0.25, clearcoatRoughness: 0.4, envMapIntensity: 0.9 });
  m.onBeforeCompile = (s) => { s.uniforms.uB = u.bend; s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float uB;").replace("#include <begin_vertex>", "vec3 transformed = position; { float q = exp(-(position.x*position.x)/9.)*exp(-pow(position.y-3.4,2.)/8.); transformed.z -= uB*q*3.2; transformed.x += uB*.22*sin(position.y*1.7)*exp(-position.x*position.x/6.); }"); };
  return m;
};

export class SteelWall {
  root = new THREE.Group(); private plates: THREE.Group[] = []; private u = { bend: { value: 0 }, hit: { value: 0 } }; private floods: { m: THREE.MeshBasicMaterial; h: THREE.Sprite; c: THREE.Mesh<THREE.CylinderGeometry, THREE.ShaderMaterial>; b: THREE.Mesh }[] = []; private lights: THREE.SpotLight[] = []; private lanterns: THREE.InstancedMesh; private people: THREE.InstancedMesh; readonly spots: V3[] = [];
  constructor(x0: number) {
    const { root } = this; root.position.set(x0 + GATE.at.x, GATE.at.y, GATE.at.z); root.rotation.y = Math.atan2(GATE.out.x, GATE.out.z); // local +z = outside
    const body = steel({ bend: { value: 0 }, hit: { value: 0 } }), gate = steel(this.u), c1 = "#5A68D8", c2 = "#3A46B0", dk = "#1A1A78", rv = "#A8B4FF", hz = "#FFB020";
    const plate = (i: number) => {
      const b = new Bag(), g = i === 6 ? 0 : 1; // 6 = the gate
      if (g) {
        b.add(rbox(PW - 0.08, PH, 0.3, 0.06), i % 2 ? c1 : c2, { p: [0, PH / 2, 0] }); for (const y of [0.7, 3.4, 6.1, 8.8]) b.add(unitBox(), dk, { p: [0, y, 0.2], s: [PW - 0.3, 0.34, 0.12] });
        for (const s of [-1, 1]) { b.add(unitBox(), dk, { p: [s * (PW / 2 - 0.3), PH / 2, 0.2], s: [0.34, PH - 0.3, 0.14] }); for (let q = 0; q < 12; q++) b.add(new THREE.SphereGeometry(0.075, 8, 6), rv, { p: [s * (PW / 2 - 0.3), 0.5 + q * 0.76, 0.28] }); }
        for (let q = 0; q < 6; q++) for (const y of [0.7, 3.4, 6.1, 8.8]) b.add(new THREE.SphereGeometry(0.06, 8, 6), rv, { p: [-1.6 + q * 0.64, y, 0.27] });
        b.add(unitBox(), dk, { p: [0, 4.6, -1.5], r: [0.5, 0, 0], s: [0.3, 0.3, 6.4] }); for (let q = 0; q < 4; q++) b.add(new THREE.ConeGeometry(0.13, 0.9, 6), rv, { p: [-1.9 + q * 1.26, PH + 0.4, 0.1], r: [0.5, 0, 0] });
      } else {
        for (const s of [-1, 1]) { const grid = new THREE.BoxGeometry(PW / 2 + 0.95, PH - 0.5, 0.36, 12, 24, 1); b.add(grid, "#4654C8", { p: [s * (PW / 4 + 0.48), PH / 2 - 0.2, 0.12] }); for (const y of [1.0, 4.4, 7.8]) b.add(new THREE.BoxGeometry(PW / 2 + 0.6, 0.5, 0.2, 12, 2, 1), hz, { p: [s * (PW / 4 + 0.48), y, 0.36] }); for (let q = 0; q < 8; q++) b.add(new THREE.BoxGeometry(0.22, 0.52, 0.04, 1, 2, 1), dk, { p: [s * (0.35 + q * 0.42), [1.0, 4.4, 7.8][q % 3], 0.48], r: [0, 0, 0.5] }); b.add(new THREE.BoxGeometry(0.2, PH - 1, 0.5, 2, 24, 1), dk, { p: [s * 0.14, PH / 2 - 0.2, 0.2] }); }
      }
      const m = new THREE.Mesh(b.geo(), g ? body : gate); m.castShadow = m.receiveShadow = true; const o = new THREE.Group(); o.add(m); return o;
    };
    for (let i = 0; i < N; i++) { const o = plate(i); o.position.x = (i - 6) * PW + Math.sign(i - 6) * 0.95; o.position.z = i === 6 ? 0.2 : -(Math.abs(i - 6) ** 1.6) * 0.12; o.rotation.y = -(i - 6) * 0.018; root.add(o); this.plates.push(o); }
    // gate towers + rampart
    const t = new Bag(); for (const s of [-1, 1]) { t.add(rbox(1.7, 12.6, 2.2, 0.1), "#2C36A0", { p: [s * 4.35, 6.2, 0] }).add(rbox(2.2, 0.5, 2.7, 0.08), dk, { p: [s * 4.35, 12.6, 0] }).add(cyl(0.1, 0.1, 2.4, 8), dk, { p: [s * 4.35, 13.9, 0] }); for (let q = 0; q < 8; q++) t.add(unitBox(), q % 2 ? hz : dk, { p: [s * 4.35, 0.5 + q * 0.4, 1.12], s: [1.7, 0.4, 0.04] }); }
    const t2 = new Bag(); t2.add(unitBox(), dk, { p: [0, 8.2, -1.5], s: [N * PW + 2, 0.22, 2.2] }); for (let q = 0; q < 34; q++) t2.add(cyl(0.04, 0.04, 1.1, 6), rv, { p: [-33 + q * 2, 8.8, -2.5] });
    const tw = new THREE.Mesh(t.geo(), body); tw.castShadow = tw.receiveShadow = true; this.towers = tw; root.add(tw); this.ramp = new THREE.Mesh(t2.geo(), body); this.ramp.castShadow = this.ramp.receiveShadow = true; root.add(this.ramp);
    for (const x of [-4.35, 4.35, -16, 16, -27, 27]) {
      const m = glow("#E8F4FF", 0), h = halo("#CFE8FF", 9, 0), y = Math.abs(x) < 5 ? 15 : 10.6, cone = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 6.5, 30, 28, 1, true), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { k: { value: 0 } }, vertexShader: `varying vec3 n, v; varying float y; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); n = normalize(normalMatrix*normal); v = normalize(-mv.xyz); y = uv.y; gl_Position = projectionMatrix*mv; }`, fragmentShader: `varying vec3 n, v; varying float y; uniform float k; void main(){ float f = clamp(abs(dot(normalize(n),normalize(v))),0.,1.); gl_FragColor = vec4(vec3(.62,.80,1.)*k*f*f*pow(clamp(y,0.,1.),2.)*.34, 1.); }` }));
      cone.geometry.translate(0, -15, 0); cone.position.set(x, y, 0.5); cone.rotation.x = -0.95; cone.rotation.z = x * 0.004; cone.frustumCulled = false; cone.renderOrder = 8; h.position.set(x, y, 0.9); h.renderOrder = 9; const bx = mesh(rbox(1.1, 0.7, 0.5, 0.1), m, [x, y, 0.5], [0.5, 0, 0]); root.add(bx, h, cone); this.floods.push({ m, h, c: cone, b: bx });
    }
    for (const x of [-9, 9]) { const L = new THREE.SpotLight("#D8ECFF", 0, 70, 0.75, 0.9, 1.0); L.position.set(x, 15, 2); L.target.position.set(x * 0.3, 0, 24); L.castShadow = x < 0; L.shadow.mapSize.set(1024, 1024); L.shadow.bias = -0.0005; L.shadow.normalBias = 0.04; root.add(L, L.target); this.lights.push(L); }
    // forty people on the rampart, one lantern each
    const body2 = new THREE.CapsuleGeometry(0.26, 0.9, 5, 12), q = new THREE.Matrix4(); this.people = new THREE.InstancedMesh(body2, new THREE.MeshStandardMaterial({ color: "#2A1C9A", roughness: 0.8 }), 40); this.lanterns = new THREE.InstancedMesh(new THREE.SphereGeometry(0.2, 10, 8), new THREE.MeshBasicMaterial({ toneMapped: false }), 40);
    for (let i = 0; i < 40; i++) { const x = -31 + i * 1.59 + (rnd(i) - 0.5) * 0.6; this.spots.push([x, 9.1, -1.3 + (rnd(i * 3) - 0.5)]); q.makeTranslation(x, 9.0, -1.3 + (rnd(i * 3) - 0.5)); this.people.setMatrixAt(i, q); this.people.setColorAt(i, new THREE.Color([PAL.blue, PAL.violet, PAL.orange, PAL.pink][i % 4]).multiplyScalar(0.5)); q.makeTranslation(x + 0.3, 9.45, -0.75); this.lanterns.setMatrixAt(i, q); this.lanterns.setColorAt(i, new THREE.Color(0, 0, 0)); }
    this.people.frustumCulled = this.lanterns.frustumCulled = false; root.add(this.people, this.lanterns);
  }
  private towers: THREE.Mesh; private ramp!: THREE.Mesh;
  /** up0 = frame the outer plates start to slam; bend 0–1; out(i) 0–1 lantern still lit; flood 0–1 each */
  update(f: number, o: { up0: number; bend: number; lantern: (i: number) => number; flood: (i: number) => number; people: (i: number) => number; /** day one: only the gate, its two side plates and the towers exist; rise(part) 0–1 for 5, 6 (gate), 7 and 0 (towers) */ rise?: (part: number) => number; /** the outer plates once Ledger finishes its ring (turn three on) */ ring?: (plate: number) => number }) {
    this.plates.forEach((p, i) => { const d = Math.abs(i - 6), k = o.rise ? (d > 1 ? o.ring?.(i) ?? 0 : o.rise(i)) : d < 3 ? 1 : sp(f, o.up0 + (d - 3) * 13, "HEAVY_SLAM"); p.visible = k > 0.01; p.position.y = o.rise && i === 6 ? (1 - k) * 15 : (k - 1) * 11; });
    this.u.bend.value = o.bend; const c = new THREE.Color(), q = new THREE.Matrix4();
    this.floods.forEach((w, i) => { const k = o.flood(i); setGlow(w.m, "#E8F4FF", 0.05 + 4 * k); w.h.material.color.set("#CFE8FF").multiplyScalar(0.55 * k); w.c.material.uniforms.k.value = k; }); this.lights.forEach((L, i) => (L.intensity = 88 * o.flood(i)));
    for (let i = 0; i < 40; i++) { const k = o.lantern(i), s = o.people(i); this.lanterns.setColorAt(i, c.set(PAL.sun).multiplyScalar(0.02 + 5 * k)); const [x, y, z] = this.spots[i]; q.makeScale(s, s, s); q.setPosition(x, y, z); this.people.setMatrixAt(i, q); }
    this.lanterns.instanceColor!.needsUpdate = true; this.people.instanceMatrix.needsUpdate = true; const tk = o.rise ? o.rise(0) : 1; this.towers.visible = tk > 0.01; this.towers.position.y = (tk - 1) * 13; this.ramp.visible = this.people.visible = this.lanterns.visible = !o.rise || (o.ring ? o.ring(0) > 0.95 : false); this.floods.forEach((w, i) => { const s = !o.rise || (i < 2 && tk > 0.97); w.h.visible = w.c.visible = w.b.visible = s; });
  }
}
