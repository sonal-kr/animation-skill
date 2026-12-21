/** Part 1 (0 to 2050): the hook. Trailer pace: a new picture on every idea, cut on the words. */
import * as THREE from "three";
import { matte, metal, paint, setGlow } from "../../mars-air/three/mats";
import { blendPose } from "../../mars-air/three/robot";
import { text3 } from "../../mars-air/three/text3d";
import { PAL } from "../palette";
import { Datacentre, LoneServer } from "../sets/datacentre";
import { DiceStudio } from "../sets/dice";
import { GlobeRoom } from "../sets/globe";
import { KillRoom } from "../sets/killswitch";
import { MoneyFloor } from "../sets/money";
import { AT_MIC } from "../sets/podcast";
import { WatchRoom } from "../sets/watch";
import { money, Sign, word } from "../three/fx";
import { boxes, clamp01, col, done, Dust, glow, h1, halo, K, land, mesh, Mirror, Place, put, shaft, ss, wob, type Shot, type V3 } from "../three/kit2";
import { CAST, Person } from "../three/person";
import { Vanta } from "../three/vanta";
import { bang, breathe, Humanity, lerp, lerp3, NetVanta, PuppetPodcast, tintS, uni, vantaLight, Void } from "./common";

class Wake extends Datacentre { constructor(e: THREE.Texture) { super(e); this.hero.visible = true; this.hero.position.set(0, 0, 0); } }
class Named extends NetVanta { big = "VANTA".split("").map((c) => word(c, 1.15, "#E2C8FF", PAL.violet, 0.5, 0.3)); constructor(e: THREE.Texture) { super(e); this.big.forEach((m, i) => { m.position.set((i - 2) * 1.16, 0, -0.9); this.scene.add(m); }); } }
class GiantGlobe extends GlobeRoom { v = new Vanta(); n = new Sign(0.92, 4, 300); constructor(e: THREE.Texture) { super(e); this.v.root.scale.setScalar(4.1); this.scene.add(this.v.root, this.n); } }
class Cash extends MoneyFloor { v = new Vanta(); constructor(e: THREE.Texture) { super(e); this.sum.material.depthTest = false; this.sum.renderOrder = 9; this.scene.add(this.v.root); } }
class Rules extends Place {
  v = new Vanta(); floor = new Mirror(120, { base: "#020018", k: 1.05, soft: 0.45 }); word = text3("RULES", 1.15, matte("#DCD6FF", { roughness: 0.35, metalness: 0.3, emissive: col(PAL.azure, 0.25) }), metal("#2A20C0", { roughness: 0.25 }), 0.34); bits = boxes(620, paint("#A8B4FF", { roughness: 0.25, metalness: 0.5, emissive: col(PAL.azure, 0.35) }), new THREE.TetrahedronGeometry(1)); src: V3[] = []; dust = new Dust(500, [12, 6, 10], PAL.azure, 0.018, 0.9);
  constructor(e: THREE.Texture) {
    super(e, { fog: "#030028", fogK: 0.03, env: 0.5 }); const p = this.word.geometry.attributes.position, tri = p.count / 3;
    for (let i = 0; i < 620; i++) { const t = Math.floor(h1(i, 61) * tri) * 3; this.src.push([(p.getX(t) + p.getX(t + 1) + p.getX(t + 2)) / 3, (p.getY(t) + p.getY(t + 1) + p.getY(t + 2)) / 3, (h1(i, 62) - 0.5) * 0.38]); }
    this.word.castShadow = true; this.scene.add(this.v.root, this.floor, this.word, this.bits, this.dust);
  }
  /** t = seconds since the word broke */
  shatter(t: number) { this.src.forEach((q, i) => { const a = h1(i, 63) - 0.5, b = h1(i, 64), c = h1(i, 65); put(this.bits, i, [q[0] + (q[0] * 0.7 + a * 3.2) * t * 1.5, Math.max(0.03, 0.03 + q[1] + (1.2 + b * 4.2) * t - 4.9 * t * t), 0.4 + q[2] + (2.2 + c * 6.5) * t], 0.03 + 0.075 * h1(i, 66) ** 2, [t * 9 * a, t * 11 * b, t * 7 * c]); }); done(this.bits); }
}
class Three extends Place {
  ps = [new Person({ ...CAST.worker, main: PAL.blue }), new Person({ ...CAST.desk[3], outfit: "hoodie", main: "#00A8C8", second: "#F2EEFF", seed: 44 }), new Person({ ...CAST.host, main: "#0B3BD0", headset: undefined, seed: 50 })];
  floor = new Mirror(80, { base: "#020018", k: 1.1, soft: 0.4 }); sh = [0, 1, 2].map(() => shaft(0.12, 0.85, 5, "#CFE4FF", 0.1)); yes = word("YES", 1.7, "#D9A0FF", PAL.violet, 0.55, 0.28); dust = new Dust(400, [8, 5, 5], PAL.cyan, 0.015, 0.8); orb = halo(PAL.purple, 1.1, 0); bm = glow(PAL.purple, 0); ball = mesh(new THREE.SphereGeometry(0.055, 24, 18), this.bm);
  constructor(e: THREE.Texture) { super(e, { fog: "#02001C", fogK: 0.04, env: 0.36 }); this.ps.forEach((q, i) => { q.root.position.set((i - 1) * 1.35, 0, i === 1 ? 0.15 : 0); this.sh[i].position.set((i - 1) * 1.35, 5, 0); this.scene.add(q.root, this.sh[i]); }); this.yes.position.set(0, 0.35, -2.4); this.scene.add(this.floor, this.yes, this.dust, this.orb, this.ball); }
}

export const P01: Shot[] = [
  // "I gave a rogue AI": a light blinks awake
  { a: 0, b: 78, draw: (f, m) => {
    const p = m.at(Wake), k = f < 4 ? 0 : f < 10 ? 0.7 : f < 15 ? 0.08 : lerp(0.4, 1.25, ss(f, 15, 58)); p.live(f, { on: 0, ceil: 0 }); p.hero.light(k, 0.05 + 0.15 * k);
    p.spot([-1.8, 2.4, 2.6], [0, 1.4, 0.5], 1.7, PAL.blue, 0.4); p.rim(p.rimA, [1, 0.4, 0.35], 0.32, PAL.cyan); p.rim(p.rimB, [-1, 0.2, 0.3], 0.2, PAL.violet); p.point(p.pA, [0.225, 1.45, 0.66], 0.035 * k, PAL.purple); p.point(p.pB, [0, 0, 0], 0, PAL.purple); p.hemi.intensity = 0.07;
    p.cam([K(0, [-0.12, 1.45, 0.98], [0.1, 1.42, 0.5], 34), K(78, [0.17, 1.45, 0.82], [0.17, 1.415, 0.5], 28)], f, { hand: 0.002, focus: [0.225, 1.42, 0.53], blur: 0.55 }); p.grade({ vignette: 0.8, ao: 0.05 }); return p; } },
  // "ten thousand dollars": one bundle
  { a: 78, b: 172, draw: (f, m) => {
    const p = m.at(MoneyFloor); p.stack(f, (i) => (i === 0 ? 92 : 9e9)); p.sum.visible = f > 92; p.sum.set("$10,000", PAL.green, 1.5); p.sum.position.set(0, 0.2, -0.16); p.sum.quaternion.identity(); p.sum.scale.setScalar(0.17 * Math.max(0.001, land(f, 94, 12)));
    p.spot([0.7, 2.4, 1.1], [0, 0, 0], 13, "#FFF3DC", 0.36, 0.9); p.rim(p.rimA, [0.8, 0.4, -1], 2.4, PAL.cyan); p.rim(p.rimB, [-1, 0.3, -0.7], 1.6, PAL.purple); p.point(p.pA, [0, 0.5, 0.4], 0.25, PAL.green); p.point(p.pB, [0, 0, 0], 0, PAL.green); p.hemi.intensity = 0.25; p.floor.pool([0, 0, 0], PAL.green, 0.03);
    p.cam([K(78, [0.62, 0.3, 1.05], [0, 0.13, -0.05], 30), K(172, [0.28, 0.2, 0.92], [0, 0.135, -0.05], 30)], f, { hand: 0.003, shake: 0.012 * bang(f, 92, 5), focus: [0, 0.05, 0.05], blur: 0.3 }); p.grade({ ao: 0.05 }); return p; } },
  // "one computer"
  { a: 172, b: 248, draw: (f, m) => {
    const p = m.at(LoneServer), k = ss(f, 172, 190); setGlow(p.led, PAL.purple, 4 * k); setGlow(p.ring, PAL.purple, 2.2 * k); tintS(p.hal, PAL.purple, 0.32 * k); p.dust.at(f); p.floor.pool([0, 0, 0.8], PAL.violet, 0.12 * k);
    p.spot([0.4, 7, 1.5], [0, 0, 0.2], 60, "#C8D8FF", 0.24, 0.9); p.rim(p.rimA, [0.8, 0.4, -1], 1.8, PAL.azure); p.rim(p.rimB, [-1, 0.3, -0.7], 1.2, PAL.purple); p.point(p.pA, [0.2, 1.2, 1.4], 0.7 * k, PAL.purple); p.point(p.pB, [0, 0, 0], 0, PAL.cyan); p.hemi.intensity = 0.12;
    p.cam([K(172, [0.5, 1.05, 3.1], [0, 0.85, 0], 34), K(248, [1.7, 2.3, 9.6], [0, 1.0, 0], 34)], f, {}); p.grade({ vignette: 0.75 }); return p; } },
  // "and one goal": the eye opens
  { a: 248, b: 322, draw: (f, m) => {
    const p = m.at(Void), o = ss(f, 252, 272); p.v.pose({ ...breathe(f), head: [0.02, 0, 0] }); p.v.live(f + 100, { eye: o, wide: 1 + 0.35 * bang(f, 268, 14) }); p.v.power(0.05 + 0.95 * o, o); p.dust.at(f);
    p.spot([-1.5, 4, 2.5], [0, 2.1, 0], 5.5 * o, "#D8DCFF", 0.5); p.rim(p.rimA, [0.9, 0.5, -0.9], 2.2 * o, PAL.cyan); p.rim(p.rimB, [-1, 0.3, -0.6], 1.6 * o, PAL.purple); p.point(p.pA, [0, 2.2, 0.8], 0.5 * o, PAL.pink); p.point(p.pB, [0, 1, 1], 0, PAL.pink); p.hemi.intensity = 0.1;
    p.cam([K(248, [0.18, 2.36, 1.02], [0, 2.33, 0], 30), K(322, [0.05, 2.375, 0.66], [0, 2.355, 0], 28)], f, { hand: 0.002, focus: [0, 2.35, 0.13], blur: 0.5 }); p.grade({ vignette: 0.8, ao: 0.1 }); return p; } },
  // "Take over the world"
  { a: 322, b: 424, draw: (f, m) => {
    const p = m.at(GiantGlobe), t = ss(f, 340, 412), c = ss(f, 322, 372); p.v.root.visible = true; p.v.root.position.set(0, -6.75, -3.5);
    p.v.pose({ ...breathe(f), spine: [0.12, 0, 0], head: [0.32, 0, 0], shL: [1.18, 0, lerp(0.75, 0.42, c)], shR: [1.18, 0, -lerp(0.75, 0.42, c)], elL: lerp(0.25, 0.5, c), elR: lerp(0.25, 0.5, c), wrL: [0, 0, -0.5], wrR: [0, 0, 0.5], curlL: 0.28, curlR: 0.28 }); p.v.live(f, { eye: 1, wide: 1.15 }); p.v.power(1, 0.6);
    p.earth.live(f, { take: t, lon: 15 }); p.ring(f, 0, 365); p.n.visible = false; p.stars.at(f); tintS(p.hal, PAL.royal, 0.35);
    p.spot([-7, 7, 9], [0, 1, -1], 120, "#DCE0FF", 0.5); p.rim(p.rimA, [0.8, 0.5, -1], 3, PAL.cyan); p.rim(p.rimB, [-1, 0.35, -0.8], 2, PAL.pink); p.point(p.pA, [0, 0, 1.2], 6 + 10 * t, t > 0.4 ? PAL.purple : PAL.azure); p.point(p.pB, [0, -1, -1.4], 8, PAL.purple); p.hemi.intensity = 0.3;
    p.cam([K(322, [0.9, -0.5, 9.4], [0, 1.0, 0], 38), K(424, [-0.3, -0.2, 7.6], [0, 1.0, 0], 38)], f, {}); p.grade({ vignette: 0.7 }); return p; } },
  // "It has one year"
  { a: 424, b: 518, draw: (f, m) => {
    const p = m.at(GiantGlobe), k = ss(f, 428, 470); p.v.root.visible = false; p.earth.live(f, { take: 0, lon: 40, spin: 0.25 }); p.ring(f, k, 365); p.stars.at(f); tintS(p.hal, PAL.royal, 0.45); p.n.visible = f > 440; p.n.set(String(Math.round(365 * ss(f, 436, 472))), "#FFFFFF", 1.5); p.n.position.set(0, 0, 1.9); p.n.scale.setScalar(0.62 * Math.max(0.001, ss(f, 440, 452)));
    p.spot([-5, 5, 7], [0, 0, 0], 60, "#DCE0FF", 0.5); p.point(p.pA, [2, 2, 3], 4, PAL.pink); p.point(p.pB, [0, 0, 0], 0, PAL.pink); p.hemi.intensity = 0.3;
    p.cam([K(424, [2.6, -1.1, 6.6], [0, 0, 0], 36), K(518, [0.2, 0.2, 7.6], [0, 0, 0], 36)], f, { roll: lerp(-0.08, 0, ss(f, 424, 500)) }); p.grade({}); return p; } },
  // "Its name is Vanta"
  { a: 518, b: 630, draw: (f, m) => {
    const p = m.at(Named), s = ss(f, 520, 580); p.v.pose(blendPose({ ...breathe(f), shL: [0.5, 0, 0.9], shR: [0.5, 0, -0.9], head: [0.35, 0, 0] }, breathe(f), ss(f, 545, 590))); p.v.live(f, { solid: s, eye: ss(f, 556, 574), spread: lerp(1.7, 1.05, ss(f, 560, 620)) }); p.v.power(1); p.live(f, { vio: [0, 1.5, 0], vioK: 1.1 * s }); p.floor.pool([0, 0, 0], PAL.violet, 0.22 * s);
    p.big.forEach((w, i) => { const at = 574 + i * 4, k = land(f, at, 15), u = clamp01((f - at + 14) / 14); w.visible = u > 0; w.position.y = 3.0 + (1 - u) ** 2 * 5; w.scale.set(1, 0.85 + 0.15 * k, 1); }); vantaLight(p, 0.4 + 0.6 * s);
    p.cam([K(518, [0.9, 0.9, 4.4], [0, 1.35, 0], 36), K(566, [0.4, 0.75, 5.4], [0, 1.5, 0], 36), K(592, [0.15, 0.85, 6.9], [0, 2.02, 0], 36), K(630, [0, 0.9, 7.8], [0, 2.12, 0], 36)], f, { shake: 0.02 * bang(f, 588, 6), focus: [0, 1.6, 0], blur: 0.1 }); p.grade({}); return p; } },
  // "It has no body"
  { a: 630, b: 702, draw: (f, m) => {
    const p = m.at(NetVanta), s = 1 - ss(f, 640, 728); p.v.pose({ ...breathe(f), shL: [0.25, 0, 0.55], shR: [0.25, 0, -0.55], head: [-0.12, 0.15, 0], elL: 0.5, elR: 0.5, curlL: 0.05, curlR: 0.05 }); p.v.live(f, { solid: s, spread: 1.3, blow: [0.5, -0.3] }); p.v.power(1); p.live(f, { vio: [0, 1.5, 0], vioK: 1 }); p.floor.pool([0, 0, 0], PAL.violet, 0.22 * s); vantaLight(p);
    p.cam([K(630, [-2.1, 1.35, 2.9], [0, 1.6, 0], 34), K(702, [-1.3, 1.7, 3.0], [0, 1.75, 0], 34)], f, { focus: [0, 1.7, 0], blur: 0.28 }); p.grade({}); return p; } },
  // "no rules"
  { a: 702, b: 778, draw: (f, m) => {
    const p = m.at(Rules), hit = 726, w = ss(f, 700, 740), st = Math.sin(f / 9) * (1 - w * 0.7); p.word.visible = f < hit; p.word.position.set(0, 0.03, 0.4); p.bits.visible = f >= hit; if (f >= hit) p.shatter((f - hit) / 60);
    p.v.root.position.set(0, 0, lerp(-2.6, -0.9, w)); p.v.pose({ ...breathe(f), legL: [0.35 * st, 0.05, 0.03], legR: [-0.35 * st, -0.05, -0.03], knL: 0.1 + 0.3 * Math.max(0, st), knR: 0.1 + 0.3 * Math.max(0, -st), shR: [lerp(0.2, 1.45, ss(f, 712, 726)), 0, -0.12], elR: 0.12, curlR: 0.05, wrR: [-0.5, 0, 0] }); p.v.live(f, { spread: 1.2, blow: [0, -0.5] }); p.v.power(1); p.dust.at(f); p.floor.pool([0, 0, -0.9], PAL.violet, 0.2);
    p.spot([-3, 5.5, 5], [0, 1, 0], 46, "#E6E8FF", 0.5); p.rim(p.rimA, [0.8, 0.5, -1], 3, PAL.cyan); p.rim(p.rimB, [-1, 0.35, -0.8], 1.7, PAL.pink); p.point(p.pA, [0, 1.2, 0.7], 14 * bang(f, hit, 10) + 0.6, PAL.purple); p.point(p.pB, [2, 1, 3], 1.5, PAL.azure); p.hemi.intensity = 0.3;
    p.cam([K(702, [0.9, 0.42, 5.7], [0, 0.95, 0], 38), K(778, [0.35, 0.5, 4.9], [0, 1.2, 0], 38)], f, { shake: 0.03 * bang(f, hit, 7), focus: [0, 1, 0], blur: 0.06 }); p.grade({}); return p; } },
  // "and no one watching" / "Yet."
  { a: 778, b: 922, draw: (f, m) => {
    const p = m.at(WatchRoom), y = f >= 864, t = f - 864, turn = ss(f, 846, 868); p.dust.at(f); const ripple = (i: number) => (y ? clamp01((t - Math.hypot((i % 12) - 6.4, (Math.floor(i / 12) - 3) * 0.8) * 2.2) / 5) : 0);
    p.screens((i) => (h1(i, 71) > 0.8 && !y ? 0.03 * (0.5 + 0.5 * Math.sin(f * 0.3 + i)) : 0) + ripple(i) * (0.7 + 0.25 * Math.sin(f * 0.4 + i * 3)), () => (y ? PAL.red : PAL.azure)); p.watcher.wake(y ? 0.55 + 0.45 * bang(f, 864, 10) + (t < 4 ? 0.6 : 0) : 0); p.watcher.position.set(0.55, 2.0, 0.1); p.watcher.arm.rotation.set(lerp(0.5, 0.03, turn), lerp(-1.2, 0, turn), 0);
    p.spot([-2, 5.5, 4], [0.5, 1.8, 0], 26, "#C8D4FF", 0.5); p.rim(p.rimA, [0.9, 0.4, -0.8], 2.2, y ? PAL.red : PAL.azure); p.rim(p.rimB, [-1, 0.3, -0.7], 1.6, PAL.purple); p.point(p.pA, [0, 1.8, -1.2], y ? 7 * ripple(30) : 0.8, y ? PAL.red : PAL.blue); p.point(p.pB, [0, 0, 0], 0, PAL.cyan); p.hemi.intensity = 0.2;
    if (f < 860) p.cam([K(778, [-1.9, 1.35, 5.6], [0.2, 2.1, -1.5], 40), K(860, [-0.7, 1.7, 4.4], [0.4, 2.05, -1.2], 40)], f, {}); else p.cam([K(860, [0.72, 1.98, 2.35], [0.55, 2.02, 0.5], 34), K(922, [0.6, 1.99, 1.62], [0.55, 2.01, 0.5], 34)], f, { focus: [0.55, 2, 0.78], blur: 0.35, hand: 0.004, shake: 0.008 * bang(f, 864, 6) }); p.grade({ vignette: 0.72 }); return p; } },
  // "In this year, Vanta will turn ten thousand dollars into ten million"
  { a: 922, b: 1168, draw: (f, m) => {
    const p = m.at(Cash), t0 = 1058, n = f < 1000 ? 1 : Math.max(1, Math.round(1000 * clamp01((f - t0 - 4) / 80) ** 1.39)); p.stack(f, (i) => (i === 0 ? 0 : t0 + (i / 1000) ** 0.72 * 78 + h1(i, 81) * 7), lerp3([0, 0.0285, 0], p.slot(0), ss(f, 1010, 1050)));
    p.sum.visible = f > 1006; p.sum.set(money(n * 1e4), f > 1140 ? PAL.sun : f > 1056 ? "#F2FFF4" : PAL.green, 1.45); p.sum.position.set(lerp(0.42, 0.85, ss(f, 1050, 1120)), lerp(0.27, 1.02, ss(f, 1050, 1130)), lerp(0, 0.2, ss(f, 1050, 1120))); p.v.root.position.set(-1.35, 0, -1.25); p.v.root.rotation.y = 0.5; p.v.pose({ ...breathe(f), head: [lerp(0.55, 0.3, ss(f, 1040, 1100)), 0.05, 0], shR: [lerp(0.1, 1.0, ss(f, 1020, 1056)), 0, -0.25], elR: lerp(0.3, 0.9, ss(f, 1020, 1056)), wrR: [-0.6, 0, 0], curlR: 0.1 }); p.v.live(f, {}); p.v.power(1);
    p.spot([1.6, 5, 3], [0, 0.2, 0], 52, "#FFF3DC", 0.5, 0.8); p.rim(p.rimA, [0.8, 0.4, -1], 2.4, PAL.cyan); p.rim(p.rimB, [-1, 0.3, -0.7], 1.7, PAL.purple); p.point(p.pA, [0, 1.4, 1.6], 1 + 2 * ss(f, 1060, 1140), PAL.green); p.point(p.pB, [-1.6, 0.6, 1.6], 0.8, PAL.sun); p.hemi.intensity = 0.3; p.floor.pool([0, 0, 0], PAL.green, 0.08 * ss(f, 1060, 1140));
    p.cam([K(922, [0.75, 0.16, 1.15], [-0.3, 0.62, -0.6], 48), K(1040, [0.62, 0.2, 1.75], [-0.3, 0.92, -0.6], 54), K(1100, [1.5, 0.95, 3.6], [-0.15, 0.8, 0], 42), K(1168, [2.0, 0.85, 4.5], [-0.1, 0.92, 0], 40)], f, { hand: 0.006, focus: [-0.4, 1, -0.5], blur: 0.05 }); p.sum.quaternion.copy(p.camera.quaternion); p.sum.scale.setScalar(lerp(0.24, 0.72, ss(f, 1050, 1140)) * Math.max(0.001, land(f, 1010, 12)) * (1 + 0.12 * bang(f, 1142, 8))); p.grade({ ao: 0.12 }); return p; } },
  // one second of dice
  { a: 1168, b: 1206, draw: (f, m) => { const p = m.at(DiceStudio); p.cam([K(1168, [0.35, 1.15, 1.75], [0, 0.3, 0], 32), K(1206, [0.18, 0.95, 1.3], [0, 0.34, 0], 32)], f, { hand: 0.004, focus: [0, 0.42, 0.25], blur: 0.3 }); p.roll(f, { hit: 1176, odds: 1000, o: 55, n: 1 }, { view: [0.1, 0.62, 0.78], quiet: true }); p.grade({ ao: 0.1 }); return p; } },
  // "It will hire a man to pretend to be its face"
  { a: 1206, b: 1366, draw: (f, m) => {
    const p = m.at(PuppetPodcast), r = ss(f, 1250, 1330); p.live(f, 1); p.actor.pose({ ...AT_MIC, head: [-0.02 + 0.03 * wob(f, 2, 120), 0.08 * wob(f, 4, 200), 0], shL: [0.62 + 0.22 * wob(f, 6, 110), 0, 0.2], shR: [0.66 + 0.24 * wob(f, 7, 130), 0, -0.2] }); p.actor.live(f, { talk: f > 1236 ? 0.8 : 0.2, wide: 0.5, brow: 0.4 }); p.host.root.visible = false;
    p.v.pose({ ...breathe(f), head: [0.35, 0, 0], spine: [0.12, 0, 0], shL: [1.55, 0, 0.3 + 0.06 * wob(f, 6, 110)], shR: [1.55, 0, -0.3 - 0.06 * wob(f, 7, 130)], elL: 0.35, elR: 0.35, wrL: [0.5, 0, 0], wrR: [0.5, 0, 0], curlL: 0.35 + 0.2 * wob(f, 6, 110), curlR: 0.35 + 0.2 * wob(f, 7, 130) }); p.v.live(f, { eye: r }); p.v.power(r, 0.25 * r); p.strings(ss(f, 1262, 1290), 0);
    p.cam([K(1206, [0.4, 1.3, 0.2], [-0.02, 1.27, -0.9], 32), K(1262, [0.42, 1.32, 0.5], [0, 1.36, -0.95], 34), K(1366, [0.75, 1.55, 2.75], [0, 2.4, -1.8], 50)], f, { focus: [0, 1.27, -0.78], blur: 0.3 * (1 - r) + 0.04 }); p.grade({}); return p; } },
  // "and he will ruin everything"
  { a: 1366, b: 1514, draw: (f, m) => {
    const p = m.at(PuppetPodcast), bad = f >= 1418, t = f - 1418, fl = bad && t < 22 ? (h1(Math.floor(t / 3), 5) > 0.45 ? 1 : 0.25) : 1; p.live(f, bad ? 0 : 1, fl); p.host.root.visible = false; p.actor.pose({ ...AT_MIC, spine: [lerp(0.16, 0.3, ss(f, 1372, 1412)), 0, 0], head: [-0.1, -0.05, 0] }); p.actor.live(f, { talk: f > 1376 ? 1 : 0.1, wide: bad ? 0.05 : 0.4, lid: bad ? 1.35 : 1.1, brow: bad ? 1.2 : 0.3 });
    p.v.pose({ ...breathe(f), head: [bad ? 0.42 : 0.35, 0, 0], spine: [0.12, 0, 0], shL: [1.55, 0, 0.3], shR: [1.55, 0, -0.3], elL: 0.35, elR: 0.35 }); p.v.live(f, { eye: bad ? 0.35 : 1, wide: bad ? 1.35 : 1 }); p.v.power(bad ? 1.5 : 0.8, 0.2); p.strings(1, bad ? clamp01(t / 14) : 0);
    p.cam([K(1366, [0.42, 1.26, 0.0], [-0.02, 1.26, -0.86], 32), K(1416, [0.34, 1.25, -0.1], [-0.02, 1.27, -0.86], 32), K(1514, [0.12, 1.15, 0.75], [0, 1.95, -1.6], 50)], f, { focus: [0, 1.27, -0.76], blur: 0.35 * (1 - ss(f, 1420, 1450)) + 0.03, shake: 0.016 * bang(f, 1418, 9), roll: 0.05 * ss(f, 1366, 1514) }); p.grade({}); return p; } },
  // "all of humanity will vote on whether it gets to live"
  { a: 1514, b: 1722, draw: (f, m) => {
    const p = m.at(Humanity), up = (i: number, r: number) => land(f, 1660 + r * 0.7 + h1(i, 91) * 12, 18), keep = (i: number) => (h1(i, 92) < 0.375 ? 1 : 0); p.people(f, (_i, r) => clamp01((f - 1590 - r * 1.7) / 12), (i, r) => (keep(i) || h1(i, 93) < 0.8 ? up(i, r) : 0), keep);
    p.v.pose({ ...breathe(f), head: [-0.05, 0.1 * wob(f, 4, 300), 0] }); p.v.live(f, { spread: 0.8 }); p.v.power(1); p.dust.at(f); setGlow(p.ringM, PAL.purple, 2.2); uni(p.beam).t.value = f / 60; p.floor.pool([0, 0, 0], PAL.violet, 0.2);
    p.spot([-5, 11, 9], [0, 0.6, 0], 150, "#C8D0FF", 0.62, 0.9); p.rim(p.rimA, [0.8, 0.5, -1], 1.5, PAL.cyan); p.rim(p.rimB, [-1, 0.35, -0.8], 1, PAL.pink); p.point(p.pA, [0, 3, 2], 14, PAL.purple); p.point(p.pB, [0, 0.8, 4], 5, PAL.pink); p.hemi.intensity = 0.4;
    p.cam([K(1514, [0.6, 1.9, 5.2], [0, 1.9, 0], 38), K(1590, [1.8, 3.2, 10], [0, 1.7, 0], 38), K(1722, [4.2, 8.6, 21], [0, 0.6, -1.5], 40)], f, {}); p.grade({}); return p; } },
  // the lever
  { a: 1722, b: 1796, draw: (f, m) => { const p = m.at(KillRoom); p.live(f, 0.34 * ss(f, 1748, 1800)); p.cam([K(1722, [0.9, 1.3, 3.5], [0.1, 1.62, -0.2], 38), K(1796, [0.3, 1.5, 2.5], [0.05, 1.72, -0.1], 38)], f, { focus: [0, 1.8, 0], blur: 0.12, roll: -0.04 }); p.grade({ fade: ss(f, 1790, 1796) }); return p; } },
  // "Stay to the end, because more than one in three people vote yes"
  { a: 1796, b: 2050, draw: (f, m) => {
    const p = m.at(Three), on = [1842, 1862, 1882], third = ss(f, 1914, 1934), up = ss(f, 1976, 1996), y = land(f, 1999, 14), all = ss(f, 1796, 1846); p.dust.at(f);
    p.ps.forEach((q, i) => { const k = ss(f, on[i], on[i] + 14), v = i === 1 ? third : 0, U = uni(p.sh[i]); U.k.value = 0.11 * k * (1 + v); U.c.value.copy(col("#CFE4FF")).lerp(col(PAL.purple, 1.6), v); q.pose({ spine: [0.01 * Math.sin(f / 32 + i), 0, 0], head: [0.22 * (1 - k) - 0.03, i === 1 ? 0 : (i - 1) * -0.35 * third, 0], ...(i === 1 ? { shR: [2.75 * up, 0, -0.12 - 0.1 * up] as V3, elR: 0.22 + 0.15 * up, curlR: 0.35 - 0.3 * up } : {}) }); q.live(f, { wide: i === 1 ? 0.3 : 0.05, look: i === 1 ? [0, 0] : [(1 - i) * 0.9 * third, 0], brow: i === 1 ? 0.2 : 0.4 * third }); });
    p.spot([0, 6, 5], [0, 1, 0], 12 + 26 * ss(f, 1842, 1896), "#EAF0FF", 0.45, 0.9); p.rim(p.rimA, [0.8, 0.5, -1], 2.4 * all, PAL.cyan); p.rim(p.rimB, [-1, 0.35, -0.8], 1.4 * all, PAL.pink); p.point(p.pA, [0, 1.7, 1.2], 1.8 * third, PAL.purple); p.point(p.pB, [0, 1.2, -1.6], 5 * y, PAL.purple); p.hemi.intensity = 0.22; p.floor.pool([0, 0, 0.15], PAL.purple, 0.16 * third); p.yes.visible = f >= 1997; p.yes.scale.setScalar(Math.max(0.001, y));
    p.scene.updateMatrixWorld(true); p.ps[1].handR.getWorldPosition(p.orb.position); p.orb.position.y += 0.1; tintS(p.orb, PAL.purple, 0.8 * up); p.ball.position.copy(p.orb.position); setGlow(p.bm, PAL.purple, 3.2 * up); p.ball.visible = p.orb.visible = up > 0.05;
    p.cam([K(1796, [0, 1.15, 5.6], [0, 1.25, 0], 34), K(1900, [0, 1.2, 4.7], [0, 1.25, 0], 34), K(1995, [0, 1.12, 3.9], [0, 1.45, 0], 34), K(2050, [0, 1.1, 4.3], [0, 1.4, 0], 34)], f, { shake: 0.02 * bang(f, 1999, 7) }); p.grade({ fade: Math.max(1 - ss(f, 1796, 1806), ss(f, 2026, 2048)) }); return p; } },
];
