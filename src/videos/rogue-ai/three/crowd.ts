/** Thousands of people in one draw call: simple tailored figures, one shared merged body, own clothes colour, raised arm on demand. */
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { body, skin } from "../../mars-air/three/loft";
import { PAL } from "../palette";
import { h1 } from "./kit";
const tint = (g: THREE.BufferGeometry, c: number, part = 0) => { const q = g.index ? g.toNonIndexed() : g, n = q.attributes.position.count, a = new Float32Array(n * 2); for (let i = 0; i < n; i++) { a[i * 2] = c; a[i * 2 + 1] = part; } q.setAttribute("k", new THREE.BufferAttribute(a, 2)); q.deleteAttribute("uv"); return q; };
/** k.x: 0 clothes, 1 skin, 2 hair, 3 trousers · k.y: 1 = right arm */
const figure = (hi: boolean) => { const a = hi ? 14 : 7, b = hi ? 9 : 5, c = hi ? 9 : 5; return mergeGeometries([
  tint(skin(body([{ y: 0.86, w: 0.32, d: 0.2, n: 2.3 }, { y: 1.0, w: 0.29, d: 0.2, n: 2.3 }, { y: 1.2, w: 0.4, d: 0.24, n: 2.4 }, { y: 1.36, w: 0.42, d: 0.21, n: 2.3 }, { y: 1.43, w: 0.2, d: 0.15 }, { y: 1.47, w: 0.1, d: 0.1 }]), hi ? 14 : 8, hi ? 9 : 5), 0),
  tint(new THREE.SphereGeometry(0.125, a, b).scale(0.86, 1.08, 0.98).translate(0, 1.6, 0.01), 1), tint(new THREE.SphereGeometry(0.135, a, b, 0, 6.3, 0, 1.45).scale(0.9, 1.1, 1.02).rotateX(-0.35).translate(0, 1.615, -0.008), 2),
  ...[-1, 1].flatMap((s) => [tint(new THREE.CapsuleGeometry(0.072, 0.7, hi ? 4 : 1, c).translate(s * 0.085, 0.43, 0), 3), tint(new THREE.SphereGeometry(0.07, c, 4).scale(0.85, 0.6, 1.7).translate(s * 0.085, 0.035, 0.05), 2)]),
  tint(new THREE.CapsuleGeometry(0.047, 0.5, hi ? 4 : 1, c).translate(0.24, 1.08, 0), 0), tint(new THREE.CapsuleGeometry(0.047, 0.5, hi ? 4 : 1, c).translate(-0.24, 1.08, 0), 0, 1), tint(new THREE.SphereGeometry(0.045, 6, 4).translate(0.24, 0.76, 0), 1), tint(new THREE.SphereGeometry(0.045, 6, 4).translate(-0.24, 0.76, 0), 1, 1),
])!; };
const fg: Record<string, THREE.BufferGeometry> = {}; const SK = ["#8A4B2A", "#F2BE97", "#C98655", "#5B2E1E", "#F5C9A6", "#D99A6C"].map((c) => new THREE.Color(c));
export const WEAR = [PAL.blue, PAL.royal, PAL.cyan, PAL.azure, "#0B3BD0", PAL.sun, PAL.orange, PAL.pink];
export class Crowd extends THREE.InstancedMesh<THREE.BufferGeometry, THREE.MeshStandardMaterial> {
  private arm: THREE.InstancedBufferAttribute; private o = new THREE.Object3D(); u = { glow: { value: 0 }, gc: { value: new THREE.Color(PAL.purple) } };
  constructor(n: number, wear: string[] = WEAR, hi = true, readonly i0 = 0) {
    const g = (fg[String(hi)] ??= figure(hi)).clone(), m = new THREE.MeshStandardMaterial({ roughness: 0.75, envMapIntensity: 0.35 }); super(g, m, n); this.frustumCulled = false; this.castShadow = true; this.receiveShadow = true;
    const sk = new Float32Array(n * 3), c = new THREE.Color(); for (let i = 0; i < n; i++) { SK[Math.floor(h1(i + i0, 51) * 6)].toArray(sk, i * 3); this.setColorAt(i, c.set(wear[Math.floor(h1(i + i0, 52) * wear.length)]).multiplyScalar(0.55 + 0.45 * h1(i + i0, 53))); } g.setAttribute("skn", new THREE.InstancedBufferAttribute(sk, 3)); this.arm = new THREE.InstancedBufferAttribute(new Float32Array(n * 2), 2); g.setAttribute("arm", this.arm);
    m.onBeforeCompile = (s) => { Object.assign(s.uniforms, this.u); s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec2 k; attribute vec3 skn; attribute vec2 arm; varying vec3 cc; varying float gl;").replace("#include <begin_vertex>", `vec3 transformed = position; if (k.y > .5) { float a = arm.x*2.85; vec2 q = transformed.yz - vec2(1.36,0.); transformed.yz = vec2(1.36,0.) + mat2(cos(a),-sin(a),sin(a),cos(a))*q; } gl = arm.y;`).replace("#include <color_vertex>", "#include <color_vertex>\ncc = k.x < .5 ? instanceColor.xyz : k.x < 1.5 ? skn : k.x < 2.5 ? vec3(.03,.012,.07) : vec3(.035,.02,.2);"); s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 cc; varying float gl; uniform float glow; uniform vec3 gc;").replace("#include <color_fragment>", "diffuseColor.rgb = cc;").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += gc*glow*gl*(.25+.75*pow(1.-abs(normalize(vNormal).z), 2.));"); };
  }
  /** arm 0..1 raised · lit 0..1 rim in the glow colour */
  set(i: number, x: number, y: number, z: number, yaw: number, s = 1, arm = 0, lit = 0) { const { o } = this; o.position.set(x, y, z); o.rotation.set(0, yaw, 0); o.scale.set(s, s * (0.93 + 0.14 * h1(i, 54)), s); o.updateMatrix(); this.setMatrixAt(i, o.matrix); this.arm.setXY(i, arm, lit); }
  commit() { this.instanceMatrix.needsUpdate = true; this.arm.needsUpdate = true; }
}
