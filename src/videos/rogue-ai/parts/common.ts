/** Helpers and combined sets that more than one part uses. */
import * as THREE from "three";
import { paint, setGlow } from "../../mars-air/three/mats";
import type { Pose } from "../../mars-air/three/robot";
import { PAL } from "../palette";
import { Online } from "../sets/online";
import { Podcast } from "../sets/podcast";
import { Crowd } from "../three/crowd";
import { boxes, col, done, Dust, glow, h1, mesh, Mirror, Place, put, shaft, wob, type V3 } from "../three/kit2";
import { Vanta } from "../three/vanta";

export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const lerp3 = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
/** a hit at frame h that fades over n frames */
export const bang = (f: number, h: number, n = 8) => (f >= h ? Math.exp(-(f - h) / n) : 0);
export const uni = (m: THREE.Object3D) => ((m as THREE.Mesh).material as THREE.ShaderMaterial).uniforms;
export const tintS = (s: THREE.Sprite, c: string, k: number) => { (s.material as THREE.SpriteMaterial).color.copy(col(c, k)); };

export const breathe = (f: number): Pose => ({ spine: [0.012 * Math.sin(f / 38), 0.02 * wob(f, 3, 340), 0], chest: [0.014 * Math.sin(f / 38 + 0.6), 0, 0], head: [0.03 + 0.02 * wob(f, 5, 260), 0.05 * wob(f, 8, 380), 0], hips: [0, -0.004 * (1 + Math.sin(f / 38)), 0], shL: [0.08, 0, 0.2], shR: [0.08, 0, -0.2], elL: 0.3, elR: 0.3, curlL: 0.25, curlR: 0.25 });
/** standard light on VANTA in the open network */
export const vantaLight = (p: Place, k = 1, at: V3 = [0, 1.4, 0]) => { p.spot([at[0] - 3, 5, at[2] + 4.5], at, 24 * k, "#E8E4FF", 0.5); p.rim(p.rimA, [0.8, 0.5, -1], 2.6 * k, PAL.cyan); p.rim(p.rimB, [-1, 0.35, -0.8], 1.5 * k, PAL.pink); p.point(p.pA, [at[0] + 1.6, 1.2, at[2] + 2.4], 3 * k, PAL.azure); p.point(p.pB, [at[0], 0.4, at[2] + 1.2], 2 * k, PAL.purple); p.hemi.intensity = 0.35; };

/** nothing but VANTA in the dark */
export class Void extends Place {
  v = new Vanta(); floor = new Mirror(120, { base: "#010010", k: 1.1, soft: 0.4 }); dust = new Dust(700, [10, 6, 10], PAL.purple, 0.018, 1);
  constructor(e: THREE.Texture) { super(e, { fog: "#020014", fogK: 0.04, env: 0.42 }); this.scene.add(this.v.root, this.floor, this.dust); }
}
export class NetVanta extends Online { v = new Vanta(); constructor(e: THREE.Texture) { super(e); this.scene.add(this.v.root); } }

const UP = new THREE.Vector3(0, 1, 0);
/** VANTA behind the actor, holding him on threads of light */
export class PuppetPodcast extends Podcast {
  v = new Vanta(); lines = [0, 1, 2, 3].map(() => mesh(new THREE.CylinderGeometry(0.0035, 0.0035, 1, 8), glow(PAL.purple, 3))); private a = new THREE.Vector3(); private b = new THREE.Vector3();
  constructor(e: THREE.Texture) { super(e); this.v.root.scale.setScalar(2.15); this.v.root.position.set(0, -0.2, -3.95); this.front.visible = false; this.scene.add(this.v.root, ...this.lines); }
  /** cut 0..1 lets the strings fall */
  strings(k: number, cut: number) {
    const T: [THREE.Object3D, THREE.Object3D, V3][] = [[this.v.handL, this.actor.handL, [0, 0, 0]], [this.v.handR, this.actor.handR, [0, 0, 0]], [this.v.handL, this.actor.head, [0.05, 0.13, 0]], [this.v.handR, this.actor.head, [-0.05, 0.13, 0]]]; this.scene.updateMatrixWorld(true);
    T.forEach(([h, t, o], i) => { h.getWorldPosition(this.a); t.localToWorld(this.b.set(...o)); this.a.lerp(this.b, cut * 0.9); const m = this.lines[i], d = this.a.distanceTo(this.b); m.visible = k > 0.01 && cut < 0.98; m.position.copy(this.a).lerp(this.b, 0.5); m.scale.set(1, d, 1); m.quaternion.setFromUnitVectors(UP, this.b.sub(this.a).normalize()); setGlow(m.material as THREE.MeshBasicMaterial, PAL.purple, 3 * k * (1 - cut)); });
  }
}
/** VANTA on a lit stage in the middle of 2,600 people; one figure stands for about three million */
export class Humanity extends Place {
  v = new Vanta(); near = new Crowd(260); far = new Crowd(2340, undefined, false, 260); lights = boxes(2600, new THREE.MeshBasicMaterial({ toneMapped: false }), new THREE.SphereGeometry(0.075, 8, 6)); floor = new Mirror(180, { base: "#03002A", k: 0.8, soft: 0.8 }); stage = new THREE.Group(); ringM = glow(PAL.purple, 2); beam = shaft(0.7, 2.6, 14, PAL.purple, 0.35); dust = new Dust(900, [30, 9, 30], PAL.pink, 0.03, 0.9); at: V3[] = []; big = 1;
  constructor(e: THREE.Texture) {
    super(e, { fog: "#05003A", fogK: 0.022, env: 0.45, shadow: 2048 }); const { stage } = this;
    stage.add(mesh(new THREE.CylinderGeometry(2.5, 2.8, 0.5, 80), paint("#1A0E80", { roughness: 0.25 }), [0, 0.25, 0]), mesh(new THREE.TorusGeometry(2.5, 0.035, 10, 120), this.ringM, [0, 0.5, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.TorusGeometry(2.8, 0.02, 10, 120), this.ringM, [0, 0.03, 0], [Math.PI / 2, 0, 0])); this.v.root.position.y = 0.5; this.beam.position.set(0, 14, 0);
    for (let i = 0; i < 2600; i++) { const r = 4.1 + Math.sqrt(i / 2600) * 29 + (h1(i, 41) - 0.5) * 0.35, a = i * 2.39996 + (h1(i, 42) - 0.5) * 0.2; this.at.push([Math.sin(a) * r, 0, Math.cos(a) * r]); } this.far.castShadow = false; this.scene.add(this.v.root, this.near, this.far, this.lights, this.floor, stage, this.beam, this.dust);
  }
  /** lit = is this person's light on, up = arm raised, keep = which way they lean (1 violet, 0 cyan) */
  people(f: number, lit: (i: number, r: number) => number, up: (i: number, r: number) => number, keep: (i: number) => number) {
    const c = new THREE.Color(), kc = col(PAL.purple, 2.6), oc = col(PAL.cyan, 1.7);
    this.at.forEach(([x, , z], i) => { const r = Math.hypot(x, z), yaw = Math.atan2(-x, -z), L = lit(i, r), U = up(i, r), b = 0.02 * Math.sin(f / 30 + i); (i < 260 ? this.near : this.far).set(i < 260 ? i : i - 260, x, b * 0.4, z, yaw + b * 2, 1, U, L); const h = lerp(1.18, 2.1, U), w = 0.24; put(this.lights, i, [x - Math.cos(yaw) * w + Math.sin(yaw) * 0.16, h, z + Math.sin(yaw) * w + Math.cos(yaw) * 0.16], L > 0.01 ? (0.7 + 0.5 * L) * this.big : 0.0001); this.lights.setColorAt(i, c.copy(oc).lerp(kc, keep(i)).multiplyScalar(L)); });
    this.near.commit(); this.far.commit(); done(this.lights);
  }
}
