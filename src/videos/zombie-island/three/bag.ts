/** Geometry bag: many small coloured parts become one mesh (one draw call). Extra per-vertex channels: part id, joint, glow, seed. */
import * as THREE from "three";

export type V3 = [number, number, number];
export interface PartOpts { p?: V3; r?: V3; s?: V3 | number; m?: THREE.Matrix4; /** rig limb id */ limb?: number; /** 1 = takes the instance colour */ tint?: number; glow?: number; seed?: number }
const _m = new THREE.Matrix4(), _n = new THREE.Matrix3(), _v = new THREE.Vector3(), _e = new THREE.Euler(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _t = new THREE.Vector3();

export class Bag {
  private pos: number[] = []; private nor: number[] = []; private colr: number[] = []; private idx: number[] = []; private x: number[] = [];
  add(g: THREE.BufferGeometry, c: THREE.Color | string, o: PartOpts = {}) {
    const col = typeof c === "string" ? new THREE.Color(c) : c, base = this.pos.length / 3;
    const s = o.s ?? 1; _m.compose(_t.set(...(o.p ?? [0, 0, 0])), _q.setFromEuler(_e.set(...(o.r ?? [0, 0, 0]))), typeof s === "number" ? _s.set(s, s, s) : _s.set(...s));
    if (o.m) _m.premultiply(o.m);
    _n.getNormalMatrix(_m);
    const P = g.attributes.position, N = g.attributes.normal;
    for (let i = 0; i < P.count; i++) {
      _v.fromBufferAttribute(P as THREE.BufferAttribute, i).applyMatrix4(_m); this.pos.push(_v.x, _v.y, _v.z);
      _v.fromBufferAttribute(N as THREE.BufferAttribute, i).applyMatrix3(_n).normalize(); this.nor.push(_v.x, _v.y, _v.z);
      this.colr.push(col.r, col.g, col.b); this.x.push(o.limb ?? 0, o.tint ?? 0, o.glow ?? 0, o.seed ?? 0);
    }
    if (g.index) for (let i = 0; i < g.index.count; i++) this.idx.push(base + g.index.getX(i)); else for (let i = 0; i < P.count; i++) this.idx.push(base + i);
    return this;
  }
  geo() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(this.nor, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.colr, 3)); g.setAttribute("aX", new THREE.Float32BufferAttribute(this.x, 4)); g.setIndex(this.idx);
    return g;
  }
  get empty() { return this.pos.length === 0; }
}
const cache = new Map<string, THREE.BufferGeometry>();
const memo = (k: string, f: () => THREE.BufferGeometry) => { let g = cache.get(k); if (!g) { g = f(); cache.set(k, g); } return g; };
export const unitBox = () => memo("box", () => new THREE.BoxGeometry(1, 1, 1));
export const cyl = (a: number, b: number, h: number, n = 12) => memo(`c${a}|${b}|${h}|${n}`, () => new THREE.CylinderGeometry(a, b, h, n));
export const ball = (r: number, n = 12) => memo(`s${r}|${n}`, () => new THREE.SphereGeometry(r, n, Math.round(n * 0.7)));
/** gable roof prism: width x (eaves), depth z (ridge runs along z), height y, centred, sits on y = 0 */
export const gable = () => memo("gable", () => {
  const g = new THREE.BufferGeometry(), v: number[] = [], a: V3 = [-0.5, 0, 0.5], b: V3 = [0.5, 0, 0.5], c: V3 = [0, 1, 0.5], d: V3 = [-0.5, 0, -0.5], e: V3 = [0.5, 0, -0.5], f: V3 = [0, 1, -0.5];
  const t = (...p: V3[]) => p.forEach((q) => v.push(...q));
  t(a, b, c); t(e, d, f); t(a, c, f, a, f, d); t(b, e, f, b, f, c); t(a, d, e, a, e, b);
  g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return g;
});
