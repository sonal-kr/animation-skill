/** STUDIO: the dice table. Black glass, a ring of a hundred gold ticks, one real d100. Every roll in the film happens here. */
import * as THREE from "three";
import { Die } from "../../mars-air/three/arena";
import { label, matte, metal, paint, setGlow } from "../../mars-air/three/mats";
import { PAL } from "../palette";
import { Sign } from "../three/fx";
import { boxes, clamp01, col, done, Dust, glow, h1, land, mesh, Mirror, Place, put, shaft, ss, type V3 } from "../three/kit2";

const RR = 1.42, ang = (n: number) => Math.PI * 0.75 - (n / 100) * Math.PI * 1.5;
/** where number n sits on the ring (gap at the front, 0 at front left, clockwise from above) */
export const at = (n: number, r = RR): V3 => [Math.cos(ang(n) + Math.PI / 2) * r, 0, -Math.sin(ang(n) + Math.PI / 2) * r];
export interface Roll { /** frame the odds land */ odds?: number; /** frame the die stops */ hit: number; o: number; n: number }
export const verdict = (r: { o: number; n: number }) => (r.n >= 96 ? "DISASTER" : r.n <= r.o / 5 ? "HUGE WIN" : r.n <= r.o ? "IT WORKS" : "FAILED");
export const vColor = (r: { o: number; n: number }) => (r.n >= 96 ? PAL.red : r.n <= r.o / 5 ? PAL.sun : r.n <= r.o ? PAL.green : PAL.pink);
export class DiceStudio extends Place {
  table = new THREE.Group(); die = new Die(0.36); ticks = boxes(100, new THREE.MeshBasicMaterial({ toneMapped: false })); big = new Sign(0.62, 5, 220); odds = new Sign(0.26, 12, 150); says = new Sign(0.2, 12, 150); needle = new THREE.Group(); nm = glow(PAL.sun, 2); rimM = glow(PAL.sun, 1.8); dust = new Dust(400, [7, 4, 7], PAL.sun, 0.014, 0.8); beam = shaft(0.25, 1.7, 5.4, "#FFE7B0", 0.13); top = new Mirror(3.72, { round: true, base: "#0A0344", k: 0.8, soft: 0.25 }); private curtain: THREE.InstancedMesh; private q0 = new THREE.Quaternion(); private Q = new THREE.Quaternion(); private A = new THREE.Vector3();
  constructor(env: THREE.Texture) {
    super(env, { fog: "#06002E", fogK: 0.03, env: 0.5 }); const { scene, table } = this, lac = paint("#14086A", { roughness: 0.18, metalness: 0.4 }), gold = paint("#FFB81E", { roughness: 0.22, metalness: 0.85, envMapIntensity: 1.1 });
    table.add(mesh(new THREE.CylinderGeometry(1.9, 1.96, 0.16, 128), lac, [0, -0.09, 0]), mesh(new THREE.TorusGeometry(1.92, 0.05, 16, 160), gold, [0, -0.03, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.TorusGeometry(1.7, 0.008, 8, 160), this.rimM, [0, 0.0, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.TorusGeometry(1.12, 0.006, 8, 140), gold, [0, 0.0, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.CylinderGeometry(0.5, 0.9, 1.2, 64), metal("#1A0E78"), [0, -0.78, 0]));
    const { top } = this; top.position.y = 0.002; table.add(top); const fl = new Mirror(60, { base: "#04001E", k: 0.8, soft: 0.8 }); fl.position.y = -1.4; scene.add(fl);
    for (let n = 1; n <= 100; n++) { const a = at(n - 0.5, 1.42), big = n % 10 === 0; put(this.ticks, n - 1, [a[0], 0.02, a[2]], [big ? 0.024 : 0.013, 0.02, big ? 0.24 : 0.15], [0, Math.atan2(a[0], a[2]), 0]); this.ticks.setColorAt(n - 1, new THREE.Color("#fff")); } done(this.ticks); table.add(this.ticks);
    for (const n of [1, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]) { const l = label(String(n), 0.105, "#CFC8FF", 0.95), a = at(n - 0.5, 1.21); l.position.set(a[0], 0.014, a[2]); l.rotation.x = -Math.PI / 2; table.add(l); }
    this.needle.add(mesh(new THREE.ConeGeometry(0.055, 0.16, 4), this.nm, [0, 0.34, 0], [Math.PI, 0, 0]), mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.26, 8), this.nm, [0, 0.14, 0])); table.add(this.needle, this.odds, this.big, this.says); scene.add(table, this.die.root, this.dust, this.beam); this.beam.position.set(0, 4.9, 0);
    // velvet wall of light rods behind the table
    this.curtain = boxes(120, new THREE.MeshBasicMaterial({ toneMapped: false })); for (let i = 0; i < 120; i++) { const a = -2.5 + (i / 119) * 5, R = 8 + h1(i, 2) * 1.2; put(this.curtain, i, [Math.sin(a) * R, 2 + h1(i, 3) * 1.2, -Math.cos(a) * R], [0.045, 4 + h1(i, 4) * 3.4, 0.045]); this.curtain.setColorAt(i, col([PAL.royal, PAL.violet, PAL.royal, PAL.blue, PAL.violet, PAL.pink][i % 6], 0.35 + 0.75 * h1(i, 5) ** 2)); } done(this.curtain); scene.add(this.curtain); void matte; void clamp01;
  }
  /** a whole roll as a function of the frame: odds arc fills, the die flies in, bounces, stops on n */
  roll(f: number, r: Roll, o: { view?: V3; label?: string; quiet?: boolean; sayAt?: number } = {}) {
    const od = r.odds ?? r.hit - 90, k = ss(f, od - 14, od + 22), hit = r.hit, c = vColor(r), res = land(f, hit, 14), T = this.ticks, cc = new THREE.Color(); this.dust.at(f);
    for (let n = 1; n <= 100; n++) { const inO = n <= r.o * k, huge = n <= r.o / 5 && inO, bad = n >= 96; cc.set(bad ? PAL.red : huge ? PAL.sun : inO ? PAL.green : "#4A2CD8").multiplyScalar(bad ? 0.8 + 0.6 * k : huge ? 2 : inO ? 1.7 : 0.55); if (res > 0.5 && r.n > r.o && r.n < 96 && n > r.o && n <= r.n && r.n - r.o < 12) cc.set(PAL.pink).multiplyScalar(1.6); if (n === r.n && res > 0.5) cc.set(c).multiplyScalar(3.4); T.setColorAt(n - 1, cc); } done(T);
    // the throw: in from the back left, three bounces, a short spin on the spot
    const L = 74, u = clamp01((f - (hit - L)) / L), e = 1 - (1 - u) ** 2.1, inx = -2.7 * (1 - e), inz = -1.7 * (1 - e) ** 1.2, b = u < 0.42 ? 1.5 * (1 - (u / 0.42) ** 2) : u < 0.68 ? 0.62 * (1 - ((u - 0.55) / 0.13) ** 2) : u < 0.86 ? 0.2 * (1 - ((u - 0.77) / 0.09) ** 2) : 0; this.die.root.position.set(inx, this.die.r + Math.max(0, b), inz); this.die.root.visible = u > 0;
    const v = this.A.set(...(o.view ?? [0, 0.72, 0.7])).normalize(); this.q0.copy(this.die.face(r.n, v)); const w = (1 - e) * 15; this.Q.setFromAxisAngle(this.A.set(0.5, 0.25, -0.82).normalize(), -w); this.die.orient(this.Q.multiply(this.q0)); this.die.light(c, 0);
    const a = at(r.n - 0.5, 1.42); this.needle.position.set(a[0], 0.02, a[2]); this.needle.visible = res > 0.02; this.needle.scale.setScalar(Math.max(0.001, res)); setGlow(this.nm, c, 2.4); setGlow(this.rimM, res > 0.3 ? c : PAL.sun, res > 0.3 ? 2.2 : 1.1);
    this.odds.visible = k > 0.03; const p = at(Math.max(2, r.o * k), 1.66); this.odds.set(`${Math.round(r.o * k)}%`, PAL.green, 1.3); { const q = ss(f, hit + 6, hit + 24); this.odds.position.set(p[0] * (1.03 + 0.14 * q), 0.3 - 0.12 * q, p[2] * (1.03 + 0.14 * q)); this.odds.scale.setScalar(1 - 0.36 * q); } this.odds.quaternion.copy(this.camera.quaternion);
    this.big.visible = this.says.visible = res > 0.02 && !o.quiet; if (this.big.visible) { this.big.set(String(r.n), c, 1.7); this.big.position.set(0, 1.3, -0.45); this.big.quaternion.copy(this.camera.quaternion); this.big.scale.setScalar(Math.max(0.001, res)); const s = land(f, o.sayAt ?? hit + 14, 12); this.says.set(o.label ?? verdict(r), PAL.white, 1.25); this.says.position.set(0, 0.92, -0.4); this.says.quaternion.copy(this.camera.quaternion); this.says.scale.setScalar(Math.max(0.001, s)); }
this.top.pool([0, 0, 0], c, f >= hit ? 0.03 + 0.2 * Math.exp(-(f - hit) / 18) : 0);
    this.spot([0.6, 5, 1.6], [0, 0, 0], 26, "#FFE9C8", 0.42, 0.8); this.rim(this.rimA, [1, 0.4, -0.8], 1.6, PAL.cyan); this.rim(this.rimB, [-1, 0.3, -0.7], 1.8, PAL.purple); this.point(this.pA, [0.4, 1.3, -1.3], res > 0.2 ? 0.9 * res : 0, c); this.point(this.pB, [-2, 1.4, 2], 1.4, PAL.azure); this.hemi.intensity = 0.3;
  }
}
