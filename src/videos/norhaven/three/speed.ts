/** Draws less, shows the same: only what the camera or a shadow can see is sent to the picture. Every picture must stay identical (check: job "cmp" in scripts/norhaven/main.ts). */
import * as THREE from "three";
export const SPEED = { on: true };
const _s = new THREE.Sphere(), _m = new THREE.Matrix4(), _v = new THREE.Vector3(), _c = new THREE.Color();
/** nearest things first, so that hidden walls are never coloured */
export const nearFirst = (a: Any, b: Any) => a.groupOrder - b.groupOrder || a.renderOrder - b.renderOrder || (SPEED.on ? a.z - b.z : a.material.id - b.material.id || a.z - b.z) || a.id - b.id;
type Any = any;
const chunks: THREE.Mesh[] = [];
/** cuts one big mesh into tiles of `size` metres that share its points */
export function tiles(root: THREE.Object3D, size = 60) {
  for (const m of [...root.children] as THREE.Mesh[]) {
    const g = m.geometry, ix = g.index!, p = g.attributes.position; if ((m.material as THREE.Material).transparent || ix.count < 600) continue; const by = new Map<number, number[]>();
    for (let i = 0; i < ix.count; i += 3) { const a = ix.getX(i), b = ix.getX(i + 1), c = ix.getX(i + 2), x = (p.getX(a) + p.getX(b) + p.getX(c)) / 3, z = (p.getZ(a) + p.getZ(b) + p.getZ(c)) / 3, k = Math.floor((x + 3000) / size) * 1000 + Math.floor((z + 3000) / size); let l = by.get(k); if (!l) by.set(k, (l = [])); l.push(a, b, c); }
    const box = new THREE.Box3(); for (const l of by.values()) { const e = new THREE.BufferGeometry(); for (const n in g.attributes) e.setAttribute(n, g.attributes[n]); e.setIndex(new THREE.BufferAttribute(new Uint32Array(l), 1)); box.makeEmpty(); for (const i of l) box.expandByPoint(_v.fromBufferAttribute(p, i)); e.boundingBox = box.clone(); e.boundingSphere = box.getBoundingSphere(new THREE.Sphere()); e.boundingSphere.radius += 0.05; const q = new THREE.Mesh(e, m.material); q.receiveShadow = m.receiveShadow; q.castShadow = m.castShadow; q.name = m.name; root.add(q); chunks.push(q); }
    root.remove(m);
  }
}
/** many copies of one thing: only the copies in view are drawn */
export class Crowd {
  private M: Float32Array; private C: Float32Array | null; private B: { p: THREE.Vector3; r: number }[] = []; private n: number; private o: { i: number; d: number }[] = [];
  constructor(readonly mesh: THREE.InstancedMesh) { const g = mesh.geometry; g.computeBoundingSphere(); this.n = mesh.count; this.M = (mesh.instanceMatrix.array as Float32Array).slice(); this.C = mesh.instanceColor ? (mesh.instanceColor.array as Float32Array).slice() : null; for (let i = 0; i < this.n; i++) { mesh.getMatrixAt(i, _m); _s.copy(g.boundingSphere!).applyMatrix4(_m); this.B.push({ p: _s.center.clone(), r: _s.radius + 0.05 }); } mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 5000); mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); }
  pick(F: THREE.Frustum[], eye: THREE.Vector3) {
    const { o, B, M, C, mesh } = this, m = mesh.instanceMatrix.array as Float32Array, c = mesh.instanceColor?.array as Float32Array | undefined; o.length = 0;
    for (let i = 0; i < this.n; i++) { const b = B[i]; if (!SPEED.on || F.some((f) => f.planes.every((q) => q.distanceToPoint(b.p) >= -b.r))) o.push({ i, d: SPEED.on ? b.p.distanceToSquared(eye) : 0 }); } if (SPEED.on) o.sort((a, b) => a.d - b.d || a.i - b.i);
    o.forEach(({ i }, k) => { for (let j = 0; j < 16; j++) m[k * 16 + j] = M[i * 16 + j]; if (c && C) for (let j = 0; j < 3; j++) c[k * 3 + j] = C[i * 3 + j]; }); mesh.count = o.length; mesh.visible = o.length > 0; mesh.instanceMatrix.needsUpdate = true; if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true; if (o.length) mesh.boundingSphere!.center.copy(B[o[0].i].p);
  }
}
const fru = (c: THREE.Camera) => new THREE.Frustum().setFromProjectionMatrix(_m.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse));
/** once per frame, after the camera and the lights are set */
export function thin(cam: THREE.PerspectiveCamera, sun: THREE.DirectionalLight, lamp: THREE.SpotLight, crowds: Crowd[]) {
  for (const l of [sun, lamp]) { l.shadow.autoUpdate = !SPEED.on || l.intensity > 0; if (!l.shadow.map) l.shadow.needsUpdate = true; }
  for (const q of chunks) q.frustumCulled = SPEED.on; if (!crowds.length) return;
  cam.updateProjectionMatrix(); cam.updateMatrixWorld(true); const F = [fru(cam)];
  for (const l of [sun, lamp]) if (l.intensity > 0) { const c = l.shadow.camera; l.updateMatrixWorld(true); l.target.updateMatrixWorld(true); l.shadow.updateMatrices(l as never); c.updateMatrixWorld(true); F.push(fru(c)); }
  const eye = cam.getWorldPosition(new THREE.Vector3()); for (const k of crowds) k.pick(F, eye);
}
void _c;
