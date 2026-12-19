/**
 * Turn three: the waterline that Cinder draws (a curtain of light between two places), anchors, its ring of quarry stone and the machines that pile it,
 * and Juniper's ferry that closes the gap in the container wall. Rings stand at the same radius as the container wall.
 */
import * as THREE from "three";
import { clamp01, rnd } from "../../mars-air/three/anim";
import { glow, halo, mesh, metal, paint, rbox, setGlow, shadows } from "../../mars-air/three/mats";
import { PAL } from "../palette";
import { Bag, cyl, unitBox } from "./bag";
import { WALL_A, WALL_R } from "./siege";
import type { V3 } from "./stage";
import { heightAt } from "./terrain";

/** z of the water's edge of South Cove at island x (sea level y) */
export const shoreZ = (x: number, level = -0.6) => { let z = 130; while (z < 245 && heightAt(x, z) > level) z += 0.5; return z; };
/** South Cove: x east, z metres out to sea from the water's edge, y from high tide */
export const COVE_Z = shoreZ(-8); export const cove = (x0: number, x: number, y: number, z: number): V3 => [x0 - 8 + x, y, COVE_Z + z];

export class LightLine {
  mesh: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>; private h = { value: 1 };
  constructor(P: V3[], c: string) { const pos: number[] = [], uv: number[] = [], idx: number[] = []; P.forEach((p, i) => { pos.push(p[0], p[1], p[2], p[0], p[1] + 1, p[2]); uv.push(i / (P.length - 1), 0, i / (P.length - 1), 1); if (i) { const a = i * 2; idx.push(a - 2, a, a - 1, a, a + 1, a - 1); } }); const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(c) }, k: { value: 1 }, t: { value: 0 }, d: { value: 1 }, h: this.h, l: { value: 60 } }, vertexShader: `varying vec2 q; uniform float h; attribute float dummy; void main(){ q = uv; vec3 p = position; p.y += uv.y*(h-1.); gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }`.replace("attribute float dummy; ", ""), fragmentShader: `varying vec2 q; uniform vec3 c; uniform float k, t, d, h, l; void main(){ if(abs(q.x-.5)*2.>d) discard; float y = q.y*h; float core = exp(-y*5.)*2.6; float cur = pow(max(0.,1.-q.y),1.4)*(.30+.12*sin(q.x*l*2.+t*.07)+.10*sin(q.x*l*5.3-t*.11))*smoothstep(1.2,3.,h); float grid = smoothstep(.93,1.,sin(y*4.-t*.18))*.35*(1.-q.y)*smoothstep(1.2,3.,h); gl_FragColor = vec4(c*k*(core+cur+grid), 1.); }` })); this.mesh.frustumCulled = false; this.mesh.renderOrder = 9; }
  /** k bright · draw 0–1 from the middle outwards · height in metres */
  update(f: number, k: number, draw: number, height: number) { this.mesh.visible = k > 0.01 && draw > 0.005; const u = this.mesh.material.uniforms; u.k.value = k; u.t.value = f; u.d.value = draw; this.h.value = Math.max(0.5, height); }
}

export class Anchor {
  root = new THREE.Group(); private chain: THREE.InstancedMesh; private m = new THREE.Matrix4();
  constructor() { const st = metal("#AEB8FF", { roughness: 0.3 }), g = new THREE.Group(); g.add(mesh(cyl(0.07, 0.08, 1.5, 10), st, [0, 0, 0]), mesh(rbox(0.9, 0.11, 0.11, 0.03), st, [0, 0.5, 0]), mesh(new THREE.TorusGeometry(0.15, 0.035, 8, 20), st, [0, 0.86, 0]), mesh(new THREE.TorusGeometry(0.56, 0.085, 10, 26, Math.PI), st, [0, -0.2, 0], [0, 0, Math.PI])); for (const s of [-1, 1]) g.add(mesh(new THREE.ConeGeometry(0.17, 0.34, 4), st, [s * 0.58, -0.12, 0], [0, 0, -s * 0.4])); shadows(g); this.root.add(g); this.chain = new THREE.InstancedMesh(new THREE.TorusGeometry(0.1, 0.028, 6, 14).scale(0.75, 1.3, 1), st, 34); this.chain.frustumCulled = false; this.root.add(this.chain); }
  /** from = bow of the boat, drop = metres below it */
  update(from: V3, drop: number, on: boolean) { this.root.visible = on; this.root.position.set(from[0], from[1] - drop, from[2]); for (let i = 0; i < 34; i++) { const y = 0.95 + i * 0.22; if (y > drop) this.m.makeScale(0, 0, 0); else { this.m.makeRotationY(i % 2 ? Math.PI / 2 : 0); this.m.setPosition(0, y, 0); } this.chain.setMatrixAt(i, this.m); } this.chain.instanceMatrix.needsUpdate = true; }
}

// ── the ring of stone ───────────────────────────────────────────────────────
const NB = 196, NL = 4, BH = 1.36;
export class StoneRing {
  mesh: THREE.InstancedMesh; readonly n = NB * NL; private cells: { p: V3; yaw: number; tilt: number; s: V3 }[] = []; private last = -1; private m = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private v = new THREE.Vector3(); private s = new THREE.Vector3(); private tops = new Map<number, number>();
  constructor(readonly x0: number) {
    const g = rbox(1, 1, 1, 0.1, 2), p = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) { const k = 1 + 0.07 * Math.sin(p.getX(i) * 9 + p.getY(i) * 7) * Math.cos(p.getZ(i) * 8); p.setXYZ(i, p.getX(i) * k, p.getY(i), p.getZ(i) * k); } g.computeVertexNormals();
    const C: { r: number; l: number; i: number }[] = []; for (let l = 0; l < NL; l++) for (let i = 0; i < NB; i++) { const o = i <= NB / 2 ? i : i - NB; C.push({ r: Math.abs(o) + l * 7 + 2 * rnd(i * 3 + l), l, i: o }); } C.sort((a, b) => a.r - b.r);
    this.mesh = new THREE.InstancedMesh(g, new THREE.MeshStandardMaterial({ roughness: 0.82, envMapIntensity: 0.4 }), this.n); this.mesh.frustumCulled = false; this.mesh.castShadow = this.mesh.receiveShadow = true; const c = new THREE.Color();
    C.forEach(({ l, i }, k) => { const a = WALL_A + ((i + (l % 2) * 0.5) / NB) * 6.2832, x = Math.cos(a) * WALL_R, z = Math.sin(a) * WALL_R, y = Math.max(heightAt(x, z), heightAt(Math.cos(a) * (WALL_R - 1.4), Math.sin(a) * (WALL_R - 1.4))) - 0.35; this.cells.push({ p: [x0 + x, y + (l + 0.5) * BH, z], yaw: Math.PI / 2 - a + (rnd(k) - 0.5) * 0.07, tilt: (rnd(k * 3) - 0.5) * 0.05, s: [3.02 + 0.24 * rnd(k * 5), BH * (0.98 + 0.06 * rnd(k * 7)), 2.5 - l * 0.28 + 0.25 * rnd(k * 9)] }); this.mesh.setColorAt(k, c.set(["#8E7CE8", "#7A68D8", "#A08CF0", "#6C5CC8", "#B49CF4"][Math.floor(rnd(k * 11) * 5)]).multiplyScalar(0.82)); if (l === NL - 1) this.tops.set(i, y + NL * BH); });
  }
  top(s: number, d = 0): V3 { const a = WALL_A + s / WALL_R, i = Math.round(s / ((6.2832 * WALL_R) / NB)); return [this.x0 + Math.cos(a) * (WALL_R + d), this.tops.get(i) ?? 10, Math.sin(a) * (WALL_R + d)]; }
  /** how many stones lie (fractions fall) */
  update(n: number) { this.mesh.visible = n > 0; if (n === this.last || n <= 0) return; this.last = n; for (let k = 0; k < this.n; k++) { const t = clamp01((n - k) / 26), c = this.cells[k]; if (t <= 0) { this.m.makeScale(0, 0, 0); this.mesh.setMatrixAt(k, this.m); continue; } this.m.compose(this.v.set(c.p[0], c.p[1] + 9 * (1 - t * t), c.p[2]), this.q.setFromEuler(this.e.set(c.tilt + (1 - t) * 1.2, c.yaw, (1 - t) * 0.9)), this.s.set(...c.s)); this.mesh.setMatrixAt(k, this.m); } this.mesh.instanceMatrix.needsUpdate = true; }
}

/** Cinder's quarry machine: four fat wheels, two arms, one eye, a block over its head */
export class Loader {
  root = new THREE.Group(); private wheels: THREE.Mesh[] = []; private arms = new THREE.Group(); private eye = glow(PAL.pink, 3); block: THREE.Mesh;
  constructor() { const sh = paint("#8A0090", { roughness: 0.3 }), dk = metal("#22105E"), hz = paint(PAL.magenta, { roughness: 0.3 }); this.root.add(mesh(rbox(2.3, 0.95, 1.5, 0.22), sh, [0, 1.0, 0]), mesh(rbox(1.0, 0.8, 1.1, 0.2), hz, [-0.5, 1.75, 0]), mesh(rbox(0.1, 0.2, 0.7, 0.05), this.eye, [0.03, 1.82, 0]), mesh(rbox(2.36, 0.12, 1.56, 0.05), dk, [0, 0.72, 0])); for (const x of [-0.75, 0.75]) for (const z of [-0.86, 0.86]) { const w = mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.42, 26), dk, [x, 0.52, z], [Math.PI / 2, 0, 0]); w.add(mesh(new THREE.TorusGeometry(0.3, 0.05, 8, 20), hz, [0, z > 0 ? 0.2 : -0.2, 0], [Math.PI / 2, 0, 0])); for (let i = 0; i < 5; i++) w.add(mesh(unitBox(), hz, [Math.cos(i * 1.257) * 0.3, z > 0 ? 0.21 : -0.21, Math.sin(i * 1.257) * 0.3], [0, 0, 0], [0.09, 0.03, 0.09])); this.wheels.push(w); this.root.add(w); }
    for (const z of [-0.66, 0.66]) this.arms.add(mesh(rbox(1.9, 0.2, 0.2, 0.06), hz, [0.85, 0, z]), mesh(rbox(0.5, 0.14, 0.34, 0.05), dk, [1.8, 0.06, z])); this.arms.position.set(0.3, 1.5, 0); this.block = mesh(rbox(1.5, 1.2, 2.1, 0.14), new THREE.MeshStandardMaterial({ color: "#9A88EC", roughness: 0.82 }), [1.62, 0.72, 0]); this.arms.add(this.block); this.root.add(this.arms); const h = halo(PAL.magenta, 1.8, 0.35); h.position.set(0.3, 1.85, 0); this.root.add(h); shadows(this.root); }
  /** +x is forward · roll = metres driven · lift 0–1 · full = carrying */
  update(p: V3, yaw: number, roll: number, lift: number, full: boolean) { this.root.position.set(...p); this.root.rotation.y = yaw; this.wheels.forEach((w) => (w.rotation.y = 0)); this.wheels.forEach((w) => { w.rotation.set(Math.PI / 2, 0, 0); w.rotateY(roll / 0.52); }); this.arms.rotation.z = 0.12 + 0.85 * lift; this.block.visible = full; setGlow(this.eye, PAL.pink, 3); }
}

/** the ferry: hull 30 m long along x, keel at y = 0 */
export class Ferry {
  root = new THREE.Group(); private win = glow("#FFC860", 1.4);
  constructor() {
    const b = new Bag(), h = new THREE.BoxGeometry(26, 4.6, 7, 22, 4, 6), p = h.attributes.position as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) { const x = p.getX(i) / 13, y = p.getY(i), n = Math.max(0, x - 0.5) / 0.5, s = Math.max(0, -x - 0.7) / 0.3; p.setZ(i, p.getZ(i) * (1 - n * n * 0.85) * (1 - 0.3 * s * s) * (y < -1 ? 0.8 : 1)); p.setY(i, y + 0.9 * n * n * (y > 0 ? 1 : 0.3)); } h.computeVertexNormals();
    b.add(h, "#0E7A4E", { p: [0, 2.3, 0] }).add(unitBox(), "#F4F8FF", { p: [-0.8, 3.9, 0], s: [23.4, 0.42, 7.12] }).add(unitBox(), "#D81E7A", { p: [-0.8, 0.5, 0], s: [22, 0.5, 5.8] }).add(rbox(17, 2.5, 5.8, 0.2), "#F4F8FF", { p: [-1.8, 5.9, 0] }).add(rbox(17.6, 0.2, 6.4, 0.08), "#0E7A4E", { p: [-1.8, 7.2, 0] }).add(rbox(5, 2.1, 5, 0.2), "#F4F8FF", { p: [3.6, 8.3, 0] }).add(rbox(5.5, 0.2, 5.5, 0.08), "#0E7A4E", { p: [3.6, 9.42, 0] }).add(cyl(0.85, 1.0, 3.4, 22), "#FDC43B", { p: [-5.2, 8.9, 0] }).add(cyl(0.88, 0.88, 0.7, 22), "#0E7A4E", { p: [-5.2, 10.1, 0] }).add(cyl(0.08, 0.1, 5, 8), "#E8A828", { p: [2.4, 11.6, 0] });
    for (let i = 0; i < 22; i++) for (const z of [-1, 1]) b.add(cyl(0.04, 0.04, 0.9, 6), "#F4F8FF", { p: [-11 + i * 0.95, 4.55, z * 3.3] }); for (const z of [-1, 1]) { b.add(unitBox(), "#F4F8FF", { p: [-1, 5.0, z * 3.3], s: [20.5, 0.07, 0.07] }); for (let i = 0; i < 3; i++) b.add(new THREE.TorusGeometry(0.4, 0.12, 8, 20), i % 2 ? "#FFFFFF" : PAL.orange, { p: [-7 + i * 5, 5.9, z * 3.0] }); }
    const w = new Bag(); for (let i = 0; i < 9; i++) for (const z of [-1, 1]) w.add(rbox(1.1, 1.0, 0.1, 0.08), "#fff", { p: [-9.2 + i * 1.85, 6.1, z * 2.92] }); for (let i = 0; i < 3; i++) for (const z of [-1, 1]) w.add(rbox(1.2, 0.95, 0.1, 0.08), "#fff", { p: [2.1 + i * 1.5, 8.5, z * 2.52] }); for (let i = 0; i < 8; i++) for (const z of [-1, 1]) w.add(cyl(0.26, 0.26, 0.1, 16), "#fff", { p: [-9 + i * 2.2, 2.5, z * 3.5], r: [Math.PI / 2, 0, 0] });
    const m = new THREE.Mesh(b.geo(), new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, clearcoat: 0.4, envMapIntensity: 0.6 })); m.castShadow = m.receiveShadow = true; this.root.add(m, new THREE.Mesh(w.geo(), this.win));
  }
}
/** logs the ferry is rolled on */
export class Logs {
  mesh: THREE.InstancedMesh; private m = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private v = new THREE.Vector3(); private s = new THREE.Vector3(1, 1, 1);
  constructor(readonly n = 14) { this.mesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.34, 0.36, 20, 14).rotateZ(Math.PI / 2), new THREE.MeshStandardMaterial({ color: "#B87A4A", roughness: 0.85 }), n); this.mesh.frustumCulled = false; this.mesh.castShadow = true; }
  update(at: (i: number) => V3, yaw: number, roll: number) { for (let i = 0; i < this.n; i++) { this.m.compose(this.v.set(...at(i)), this.q.setFromEuler(this.e.set(roll + i, yaw, 0, "YXZ")), this.s); this.mesh.setMatrixAt(i, this.m); } this.mesh.instanceMatrix.needsUpdate = true; }
}
