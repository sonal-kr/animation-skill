/**
 * Night two: how it spreads. Contagion = the town from above, one light per person, lime lines from who bit whom.
 * Shards = a dice dial that breaks on a disaster. TownWindows = real house windows whose light turns lime or goes out, one per person.
 */
import * as THREE from "three";
import { clamp01, rnd, ss } from "../../mars-air/three/anim";
import { PAL } from "../palette";
import type { V3 } from "./stage";
import { RAYS } from "./terrain";
import { town, WINDOWS } from "./town";

const dotMat = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, uniforms: { px: { value: 1 } }, vertexShader: `attribute float size; attribute vec3 tint; varying vec3 c; uniform float px; void main(){ c = tint; vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv; gl_PointSize = size*px*projectionMatrix[1][1]/-mv.z; }`, fragmentShader: `varying vec3 c; void main(){ float d = length(gl_PointCoord-.5)*2.; float core = smoothstep(.30,.20,d), h = pow(max(0.,1.-d),2.4)*.5; if(d>1.) discard; gl_FragColor = vec4(c*(core*1.6+h), 1.); }` });

export class Contagion {
  root = new THREE.Group(); private pts: THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>; private links: THREE.InstancedMesh; readonly P: THREE.Vector3[] = []; private parent: number[] = []; readonly at: number[] = []; private kind: number[] = []; private m = new THREE.Matrix4(); private q = new THREE.Quaternion(); private x = new THREE.Vector3(1, 0, 0); private v = new THREE.Vector3(); private s = new THREE.Vector3(); private c = new THREE.Color();
  /** turned people get a line and a lime light; killed people go dark. a..b = frames of the spread */
  constructor(readonly turned: number, readonly killed: number, a: number, b: number, seed = 1, y = 9.4) {
    const n = turned + killed, R = (k: number) => rnd(k * 1.37 + seed * 91.7), raw: THREE.Vector3[] = []; let i = 0;
    while (raw.length < n + 40) { i++; const t = R(i), u = R(i * 2.3), j = (R(i * 3.1) - 0.5) * 3.4; let p: V3; if (t < 0.62) { const r = [40.2, 56.3, 73.5][Math.floor(u * 3)] + j, g = R(i * 5.7) * 6.283; p = [Math.cos(g) * r, y, Math.sin(g) * r]; } else if (t < 0.88) { const g = RAYS[Math.floor(u * 5)], r = 20 + 66 * R(i * 7.1); p = [Math.cos(g) * r - Math.sin(g) * j, y, Math.sin(g) * r + Math.cos(g) * j]; } else { const g = u * 6.283, r = 17 * Math.sqrt(R(i * 4.3)); p = [Math.cos(g) * r, y, Math.sin(g) * r]; } const q = new THREE.Vector3(...p); if (raw.every((o) => o.distanceTo(q) > 3.6)) raw.push(q); if (i > 9000) break; }
    // who bites whom: the nearest person who is still there, with some luck
    const left = new Set(raw.map((_, k) => k)); let first = 0, best = 1e9; raw.forEach((p, k) => { const d = Math.hypot(p.x + 30, p.z - 26); if (d < best) { best = d; first = k; } }); const order = [first], par = [-1]; left.delete(first);
    while (order.length < n && left.size) { let bd = 1e9, bk = 0, bp = 0; for (const k of left) for (let o = Math.max(0, order.length - 46); o < order.length; o++) { const d = raw[k].distanceTo(raw[order[o]]) * (0.55 + 0.9 * R(k * 13 + o)); if (d < bd) { bd = d; bk = k; bp = o; } } left.delete(bk); order.push(bk); par.push(bp); }
    let t = 0; order.forEach((k, o) => { const kill = o > 5 && t < killed && (o % 3 === 2 || n - o <= killed - t) ? 1 : 0; t += kill; this.P.push(raw[k]); this.parent.push(par[o]); this.kind.push(kill); this.at.push(a + (b - a) * (Math.log(1 + o * 0.6) / Math.log(1 + (n - 1) * 0.6))); });
    const g = new THREE.BufferGeometry(), N = this.P.length; g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(N * 3), 3)); g.setAttribute("tint", new THREE.BufferAttribute(new Float32Array(N * 3), 3)); g.setAttribute("size", new THREE.BufferAttribute(new Float32Array(N), 1)); this.P.forEach((p, k) => (g.attributes.position as THREE.BufferAttribute).setXYZ(k, p.x, p.y, p.z)); this.pts = new THREE.Points(g, dotMat()); this.pts.frustumCulled = false; this.pts.renderOrder = 12;
    this.links = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.1, 0.5).translate(0.5, 0, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(PAL.yellow).multiplyScalar(1.3), transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, toneMapped: false }), N); this.links.frustumCulled = false; this.links.renderOrder = 11; this.root.add(this.links, this.pts);
  }
  /** how many have turned by now (for a counter) */
  count(f: number) { let n = 0; this.at.forEach((a, i) => { if (!this.kind[i] && f >= a) n++; }); return n; }
  /** on 0–1: the lights appear; px = picture height / 2 */
  update(f: number, on: number, px: number) {
    const z = this.pts.geometry.attributes.size as THREE.BufferAttribute, T = this.pts.geometry.attributes.tint as THREE.BufferAttribute; this.pts.material.uniforms.px.value = px;
    this.P.forEach((p, i) => { const a = this.at[i], t = f - a, hit = t >= 0, k = this.kind[i], show = clamp01(on * 3 - 2 * rnd(i * 3.9)), pop = hit ? Math.exp(-t / 10) : 0; this.c.set(hit ? (k ? PAL.pink : PAL.yellow) : PAL.sun); const d = k && hit ? 1 - ss(f, a, a + 26) : 1; z.setX(i, show * (hit ? 6.8 + 6 * pop : 5.0) * Math.max(0.001, d)); this.c.multiplyScalar((hit ? 1.0 + 0.9 * pop : 0.85 + 0.15 * Math.sin(f * 0.1 + i)) * show * d); T.setXYZ(i, this.c.r, this.c.g, this.c.b);
      const q = this.parent[i], g = q < 0 ? 0 : ss(f, a - 12, a); if (g < 0.01) { this.m.makeScale(0, 0, 0); this.links.setMatrixAt(i, this.m); return; } const o = this.P[q]; this.v.subVectors(p, o); const L = this.v.length(); this.q.setFromUnitVectors(this.x, this.v.normalize()); this.m.compose(o, this.q, this.s.set(L * g, 1, (k && hit ? 0.35 + 0.65 * d : 1) * on)); this.links.setMatrixAt(i, this.m); });
    z.needsUpdate = T.needsUpdate = true; this.links.instanceMatrix.needsUpdate = true;
  }
}

/** a dice ring bursting: same 100 ticks as OddsDial, thrown apart */
export class Shards {
  mesh: THREE.InstancedMesh; private m = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private p = new THREE.Vector3(); private s = new THREE.Vector3();
  constructor(readonly seed = 3) { this.mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(0.045, 0.15, 0.04), new THREE.MeshBasicMaterial({ toneMapped: false }), 100); this.mesh.frustumCulled = false; const c = new THREE.Color(); for (let i = 0; i < 100; i++) this.mesh.setColorAt(i, c.set(i % 3 ? PAL.magenta : PAL.pink).multiplyScalar(1.6)); }
  /** t = seconds since the burst, in dial units */
  set(t: number, g = 1.6) { this.mesh.visible = t > 0 && t < 2.2; if (!this.mesh.visible) return; for (let i = 0; i < 100; i++) { const a = ((-150 + ((i + 0.5) / 100) * 300) * Math.PI) / 180, v = 0.7 + 1.9 * rnd(i * 3 + this.seed), z = (rnd(i * 5 + this.seed) - 0.35) * 2.4, r = 1 + v * t; this.m.compose(this.p.set(Math.sin(a) * r, Math.cos(a) * r - g * t * t * 0.8 + 0.4 * t, z * t), this.q.setFromEuler(this.e.set(t * 7 * rnd(i), t * 9 * rnd(i + 5), -a + t * 8 * (rnd(i + 9) - 0.5))), this.s.setScalar(Math.max(0.001, 1.3 * (1 - t / 2.2)))); this.mesh.setMatrixAt(i, this.m); } this.mesh.instanceMatrix.needsUpdate = true; }
}

/** real windows of one island town, seen from `eye` towards `to`: the nearest n that face us */
export class TownWindows {
  mesh: THREE.InstancedMesh; readonly n: number; private at: THREE.Matrix4[] = []; private c = new THREE.Color(); private s = new THREE.Vector3(); private m = new THREE.Matrix4();
  constructor(n: number, x0: number, eye: V3, to: V3, half: number, tall: number, near = 12) {
    town(); const E = new THREE.Vector3(...eye), D = new THREE.Vector3(...to).sub(E).normalize(), U = new THREE.Vector3(0, 1, 0), S = D.clone().cross(U).normalize(), V = S.clone().cross(D), L: { p: THREE.Vector3; ry: number; w: number; h: number; d: number }[] = [];
    WINDOWS.forEach((w) => { const p = new THREE.Vector3(x0 + w.p[0], w.p[1], w.p[2]), o = p.clone().sub(E), z = o.dot(D); if (z < near || Math.abs(o.dot(S) / z) > half || Math.abs(o.dot(V) / z) > tall) return; const nn = new THREE.Vector3(Math.sin(w.ry), 0, Math.cos(w.ry)); if (nn.dot(o.clone().normalize()) > -0.42) return; L.push({ p: p.add(nn.multiplyScalar(0.07)), ry: w.ry, w: w.w, h: w.h, d: z }); });
    L.sort((a, b) => a.d - b.d); this.n = Math.min(n, L.length); const pick = L.slice(0, this.n); pick.sort((a, b) => rnd(a.p.x * 3.1 + a.p.z) - rnd(b.p.x * 3.1 + b.p.z));
    this.mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2 }), Math.max(1, this.n)); this.mesh.frustumCulled = false; const q = new THREE.Quaternion(); pick.forEach((w, i) => { this.at.push(new THREE.Matrix4().compose(w.p, q.setFromAxisAngle(U, w.ry), new THREE.Vector3(w.w, w.h, 1))); this.mesh.setMatrixAt(i, this.at[i]); this.mesh.setColorAt(i, this.c.set(0, 0, 0)); });
  }
  /** i < turned: warm → lime at a(i) · the rest: warm → dark at b(i) */
  update(f: number, turned: number, a: (i: number) => number, b: (i: number) => number, off: number) { for (let i = 0; i < this.n; i++) { const t = i < turned ? a(i) : b(i - turned), hit = f >= t, pop = hit ? Math.exp(-(f - t) / 9) : 0, fl = f > t - 14 && !hit ? 0.4 + 0.6 * (Math.sin(f * 2.1 + i) > 0 ? 1 : 0) : 1; if (!hit) this.c.set("#FFB040").multiplyScalar(1.35 * fl); else if (i < turned) this.c.set(PAL.yellow).multiplyScalar((1.5 + 3 * pop) * (1 - off) + 0.02); else this.c.set(PAL.pink).multiplyScalar(3 * pop).add(new THREE.Color("#05052A")); this.mesh.setColorAt(i, this.c); const k = 1 + 0.25 * pop; this.m.copy(this.at[i]).scale(this.s.set(k, k, 1)); this.mesh.setMatrixAt(i, this.m); } if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true; this.mesh.instanceMatrix.needsUpdate = true; }
}
