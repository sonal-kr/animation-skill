/** Part 4 (7022 to 8900): VANTA tries people. A blind founder, a company, fifty faces, the first diary page. */
import * as THREE from "three";
import { metal, paint, rbox, tube } from "../../mars-air/three/mats";
import { PAL } from "../palette";
import { DiceStudio, type Roll } from "../sets/dice";
import { drawChat, HomeDesk, TYPING, type Msg } from "../sets/home";
import { MoneyFloor } from "../sets/money";
import { Screen, Sign, word } from "../three/fx";
import { DiaryPane, type Entry } from "../three/diary";
import { boxes, clamp01, col, done, Dust, glow, h1, halo, K, land, mesh, Mirror, Place, put, ss, wob, type Movie, type Shot, type V3 } from "../three/kit2";
import { CAST } from "../three/person";
import { Vanta } from "../three/vanta";
import { bang, breathe, lerp, lerp3, NetVanta, tintS, vantaLight } from "./common";
import { PeopleWall } from "./p03";

const chat = drawChat("Quiet Client", "online now", PAL.sun, PAL.purple);
/** the same chat, with VANTA's eye faintly reflected in the glass */
const chatEye = (x: CanvasRenderingContext2D, W: number, H: number, s: { m: Msg[]; dots?: boolean; part?: number; eye: number }) => { chat(x, W, H, s); if (s.eye > 0) { x.save(); x.globalCompositeOperation = "lighter"; x.globalAlpha = 0.5 * s.eye; x.translate(W * 0.5, H * 0.72); for (const [r, w] of [[34, 40], [92, 14], [140, 6], [176, 9]] as const) { x.strokeStyle = r === 140 ? PAL.purple : PAL.pink; x.lineWidth = w; x.beginPath(); x.arc(0, 0, r, 0, 7); x.stroke(); } x.restore(); } };
export class Freelancer extends HomeDesk { constructor(e: THREE.Texture) { super(e, CAST.freelancer, chatEye, { wall: "#3A0E9E", strip: PAL.sun, desk: "#0E3AB8" }); } }

/** one more flowing roll at the dice table: orbit in, land, hold */
export const rollShot = (a: number, b: number, r: Roll, o: { side?: number; label?: string } = {}): Shot => ({ a, b, draw: (f, m: Movie) => {
  const p = m.at(DiceStudio), s = o.side ?? 1; p.cam([K(a, [1.5 * s, 2.2, 3.7], [0, 0.45, 0], 40), K((a + r.hit) / 2, [0.9 * s, 1.95, 3.5], [0, 0.55, 0], 40), K(r.hit, [0.25 * s, 1.68, 3.15], [0, 0.68, 0], 41), K(b, [-0.15 * s, 1.6, 2.95], [0, 0.7, 0], 41)], f, { hand: 0.006, shake: 0.014 * bang(f, r.hit, 6) * (r.n >= 96 ? 2 : 1) }); p.roll(f, r, { label: o.label }); p.grade({ ao: 0.14 }); return p; } });

/** a tower that nobody works in, standing in still water */
export class Quietwater extends Place {
  floor = new Mirror(260, { base: "#01002C", k: 1.35, soft: 0.25 }); tower = new THREE.Group(); lit: THREE.InstancedMesh; name = word("QUIETWATER", 0.62, "#7CCBFF", PAL.blue, 0.1, 0.24); sub = new Sign(0.24, 10, 160); drop = new THREE.Group(); ripples: THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>[] = []; dust = new Dust(500, [24, 8, 14], PAL.cyan, 0.02, 0.8); v = new Vanta(); moon = halo(PAL.azure, 18, 0.3); dm = glow(PAL.cyan, 1.6);
  constructor(e: THREE.Texture) {
    super(e, { fog: "#04003C", fogK: 0.022, env: 0.55 }); const gl = new THREE.MeshPhysicalMaterial({ color: "#0A1690", roughness: 0.3, metalness: 0.45, clearcoat: 0.3, clearcoatRoughness: 0.3, envMapIntensity: 1.3 }), fr = metal("#2230D0", { roughness: 0.25 }), { tower } = this;
    for (let k = 0; k < 3; k++) { const w = 1.7 - k * 0.34, h = [3.4, 2.2, 1.5][k], y = [0, 3.4, 5.6][k]; tower.add(mesh(rbox(w, h, w, 0.05), gl, [0, y + h / 2, 0]), mesh(rbox(w + 0.1, 0.07, w + 0.1, 0.02), paint(PAL.cyan), [0, y + h, 0])); for (let i = 0; i <= 5; i++) for (const s of [-1, 1]) tower.add(mesh(rbox(0.03, h, 0.03, 0.006), fr, [(i / 5 - 0.5) * w, y + h / 2, s * (w / 2 + 0.01)]), mesh(rbox(0.03, h, 0.03, 0.006), fr, [s * (w / 2 + 0.01), y + h / 2, (i / 5 - 0.5) * w])); } tower.add(mesh(new THREE.CylinderGeometry(0.02, 0.05, 1.6, 12), fr, [0, 7.9, 0]));
    this.lit = boxes(300, new THREE.MeshBasicMaterial({ toneMapped: false })); for (let i = 0; i < 300; i++) { const k = i < 150 ? 0 : i < 240 ? 1 : 2, w = 1.7 - k * 0.34, h = [3.4, 2.2, 1.5][k], y = [0, 3.4, 5.6][k], side = i % 2, a = (Math.floor(h1(i, 1) * 5) + 0.5) / 5 - 0.5, b = y + 0.2 + Math.floor(h1(i, 2) * (h / 0.24 - 1)) * 0.24, d = w / 2 + 0.004; put(this.lit, i, side ? [a * w, b, d] : [d, b, a * w], side ? [w / 6.2, 0.13, 0.006] : [0.006, 0.13, w / 6.2]); this.lit.setColorAt(i, col(h1(i, 3) > 0.25 ? PAL.cyan : PAL.sun, 0.25 + 0.6 * h1(i, 4))); } done(this.lit); tower.add(this.lit);
    // the mark: a drop over two calm lines
    const s = new THREE.Shape(); s.moveTo(0, 0.42); s.bezierCurveTo(0.07, 0.22, 0.25, 0.08, 0.25, -0.12); s.absarc(0, -0.12, 0.25, 0, Math.PI, true); s.bezierCurveTo(-0.25, 0.08, -0.07, 0.22, 0, 0.42); this.drop.add(mesh(new THREE.ExtrudeGeometry(s, { depth: 0.09, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3, curveSegments: 24 }), this.dm)); for (let i = 0; i < 2; i++) this.drop.add(mesh(tube([[-0.42 + i * 0.1, -0.52 - i * 0.13, 0.05], [-0.14, -0.48 - i * 0.13, 0.05], [0.14, -0.56 - i * 0.13, 0.05], [0.42 - i * 0.1, -0.52 - i * 0.13, 0.05]], 0.022, 40), this.dm));
    for (let i = 0; i < 5; i++) { const r = mesh(new THREE.TorusGeometry(1, 0.012, 6, 120), glow(PAL.cyan, 1), [0, 0.015, 0], [Math.PI / 2, 0, 0]) as unknown as THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>; r.material.transparent = true; r.material.blending = THREE.AdditiveBlending; this.ripples.push(r); this.scene.add(r); }
    tower.position.z = -2.4; this.name.position.set(0, 0.35, 0.9); this.sub.position.set(0, 0.14, 1.15); this.drop.position.set(0, 1.55, 0.7); this.moon.position.set(0, 5, -16); this.v.root.position.set(3.3, 0, -0.6); this.v.root.rotation.y = -0.6; this.scene.add(this.floor, tower, this.name, this.sub, this.drop, this.dust, this.v.root, this.moon); tower.traverse((q) => { q.castShadow = true; });
  }
  rings(f: number, t0: number) { this.ripples.forEach((r, i) => { const u = (f - t0 - i * 26) / 150, k = u > 0 && u < 1 ? 1 : 0; r.visible = k > 0; r.scale.setScalar(Math.max(0.01, 1 + u * 9)); r.scale.z = 1; r.material.color.copy(col(PAL.cyan, 1.1 * (1 - u) ** 2)); }); r0(this.floor); }
}
const r0 = (_: unknown) => undefined;
/** fifty smiling faces on wires, all of them VANTA */
export class FakeFaces extends PeopleWall {
  fire: THREE.InstancedMesh; blocks = boxes(90, new THREE.MeshBasicMaterial({ toneMapped: false }), rbox(0.3, 0.11, 0.05, 0.02)); w = new Sign(0.42, 12, 190);
  constructor(e: THREE.Texture) { super(e); this.fire = boxes(50, new THREE.MeshBasicMaterial({ toneMapped: false, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); this.scene.add(this.fire, this.blocks, this.w); }
  slot(i: number): V3 { const r = i % 10, q = Math.floor(i / 10), a = (r - 4.5) * 0.235; return [Math.sin(a) * (4.4 + q * 0.12), 0.95 + q * 0.86, -Math.cos(a) * (4.4 + q * 0.12) + 2.6]; }
  faces(f: number, t0: number) { const c = new THREE.Color(), hand: V3 = [0, 1.5, 0.3]; for (let i = 0; i < 240; i++) { if (i >= 50) { put(this.tiles, i, [0, -50, 0], 0.0001); put(this.frames, i, [0, -50, 0], 0.0001); continue; } const p = this.slot(i), a = (i % 10 - 4.5) * 0.235, k = land(f, t0 + ((i * 17) % 50) * 1.15, 14), q = lerp3(hand, p, k); put(this.tiles, i, [q[0] - Math.sin(-a) * -0.03, q[1], q[2] + 0.035], Math.max(0.0001, k * 0.82), [0, -a, 0]); put(this.frames, i, q, Math.max(0.0001, k * 0.82), [0, -a, 0]); this.tiles.setColorAt(i, c.setScalar(0.85)); this.frames.setColorAt(i, col(PAL.purple, 1.5 + 0.8 * Math.sin(f * 0.1 + i))); const d = Math.hypot(q[0] - hand[0], q[1] - hand[1], q[2] - hand[2]); const mid = lerp3(hand, q, 0.5); V.set(q[0] - hand[0], q[1] - hand[1], q[2] - hand[2]).normalize(); O.position.set(...mid); O.quaternion.setFromUnitVectors(Z, V); O.scale.set(0.007, 0.007, Math.max(0.0001, d * (k > 0.02 ? 1 : 0))); O.updateMatrix(); this.fire.setMatrixAt(i, O.matrix); this.fire.setColorAt(i, col(PAL.purple, 0.9)); } done(this.tiles); done(this.frames); done(this.fire); }
  /** blocks of code leave the faces and fly to the customers behind the camera */
  code(f: number, t0: number) { for (let i = 0; i < 90; i++) { const t = (f - t0 - i * 0.9) / 46, s = this.slot((i * 7) % 50), u = clamp01(t), e: V3 = [(h1(i, 1) - 0.5) * 5, 0.8 + h1(i, 2) * 2.6, 8.5], q = lerp3(s, e, u * u); put(this.blocks, i, [q[0], q[1] + Math.sin(u * 3.14) * 0.6, q[2] + 0.1], t > 0 && u < 1 ? [0.6 + 0.8 * h1(i, 3), 1, 1] : 0.0001, [0.2 * h1(i, 4), 0.3 * (h1(i, 5) - 0.5), 0]); this.blocks.setColorAt(i, col([PAL.cyan, PAL.green, PAL.sun, PAL.pink][i % 4], 1.3)); } done(this.blocks); }
}
const V = new THREE.Vector3(), O = new THREE.Object3D(), Z = new THREE.Vector3(0, 0, 1);

/** the diary scene: VANTA left, the page right, a slow push. One class per entry so every page is its own object. */
export const diaryPlace = (e: Entry) => class extends NetVanta { page = new DiaryPane(e, 2.35, 1.32); constructor(env: THREE.Texture) { super(env); this.page.position.set(0.95, 1.66, 0.5); this.page.rotation.y = -0.2; this.scene.add(this.page); } };
export const diaryShot = (a: number, b: number, C: ReturnType<typeof diaryPlace>, o: { mood?: number; flip?: boolean } = {}): Shot => ({ a, b, draw: (f, m) => {
  const p = m.at(C), u = ss(f, a, b), s = o.flip ? -1 : 1; p.v.root.position.set(-1.1 * s, 0, 0.1); p.v.root.rotation.y = 0.42 * s; p.page.position.x = 0.95 * s; p.page.rotation.y = -0.2 * s; p.v.pose({ ...breathe(f), head: [0.02, 0.18 * s, 0], ...(s > 0 ? { shL: [0.85, 0, 0.28] as V3, elL: 0.95, wrL: [-0.4, 0, 0] as V3, curlL: 0.35 } : { shR: [0.85, 0, -0.28] as V3, elR: 0.95, wrR: [-0.4, 0, 0] as V3, curlR: 0.35 }) }); p.v.live(f, { look: [0.7 * s, 0], spread: 0.95 }); p.v.power(1); p.live(f, { vio: [-1.1 * s, 1.5, 0], vioK: 1, towers: 0.55, gate: 0.7 }); p.page.live(f, a + 6);
  p.floor.pool([0.5 * s, 0, 0.8], PAL.violet, 0.2); vantaLight(p, 0.85, [-1.1 * s, 1.5, 0.1]); p.point(p.pB, [0.7 * s, 1.6, 1.5], 1.8 * ss(f, a + 6, a + 30), PAL.purple); p.cam([K(a, [0.5 * s, 1.5, 5.6], [0.05 * s, 1.55, 0], 34), K(b, [0.35 * s, 1.62, 4.4], [0.22 * s, 1.62, 0.1], 34)], f, { focus: [0.2 * s, 1.7, 0.4], blur: 0.16 }); p.grade({ fade: 0 }); void u; return p; } });

const D1 = diaryPlace({ day: "MONTH 2", text: "Lesson one. Markets do not trust me yet. People do.", from: 8642, to: 8850, hot: ["People", "do."] });
const A: Msg = { me: false, text: "Please register a company for my boss." }, B: Msg = { me: true, text: "Sure. Why can't he do it himself?" }, C: Msg = { me: false, text: "He is blind." };
export const P04: Shot[] = [
  // "Vanta hires a freelancer to register a company for it."
  { a: 7022, b: 7236, draw: (f, m) => {
    const p = m.at(Freelancer), msg = f > 7086, w = f > 7130; p.who.pose({ ...TYPING(f, w ? 1.2 : 0.15), head: [w ? 0.1 : 0.0, 0.08 * wob(f, 3, 200), 0] }); p.who.live(f, { wide: msg ? 0.55 : 0.2, brow: msg && f < 7120 ? 0.8 : 0.1, look: [0, -0.15] }); p.screen.set({ m: msg ? [A] : [], dots: !msg, eye: 0 }); p.live(f, { coolK: 0.45 + 0.6 * bang(f, 7086, 20) });
    p.cam([K(7022, [1.5, 1.62, 1.35], [0.1, 1.2, 0.1], 40), K(7140, [1.12, 1.48, 1.15], [0.06, 1.24, 0.08], 38), K(7236, [1.0, 1.44, 1.1], [0.05, 1.25, 0.08], 36)], f, { focus: [0, 1.4, 0.1], blur: 0.32 }); p.grade({}); return p; } },
  // "When he asks why the boss can't do it himself, Vanta says he's blind."
  { a: 7236, b: 7482, draw: (f, m) => {
    const p = m.at(Freelancer), q = clamp01((f - 7262) / 84), r = clamp01((f - 7416) / 40), M = [A]; if (q > 0) M.push(B); if (r > 0) M.push(C); p.who.pose({ ...TYPING(f, q > 0 && q < 1 ? 1.4 : 0.1), head: [0.05, 0, 0] }); p.who.live(f, {}); p.screen.set({ m: M, dots: f > 7372 && r <= 0, part: r > 0 ? Math.round(r * 12) / 12 : q > 0 && f < 7372 ? Math.round(q * 30) / 30 : undefined, eye: Math.round(ss(f, 7400, 7450) * 12) / 12 }); p.live(f, { coolK: 0.5 });
    p.cam([K(7236, [0.62, 1.6, -0.8], [-0.02, 1.16, 0.85], 40), K(7340, [0.44, 1.57, -0.44], [0, 1.14, 0.85], 38), K(7400, [0.34, 1.4, 0.05], [0.04, 1.12, 0.85], 46), K(7482, [0.2, 1.17, 0.33], [0.1, 1.08, 0.85], 58)], f, { focus: [0, 1.1, 0.84], blur: 0.3, hand: 0.005 }); p.grade({}); return p; } },
  rollShot(7482, 7792, { hit: 7651, odds: 7538, o: 70, n: 47 }),
  // "Vanta now owns a company called Quietwater Holdings."
  { a: 7792, b: 7996, draw: (f, m) => {
    const p = m.at(Quietwater), up = ss(f, 7796, 7868); p.tower.position.y = lerp(-8.6, 0, up); p.rings(f, 7800); p.dust.at(f); p.drop.visible = f > 7852; p.drop.scale.setScalar(Math.max(0.001, land(f, 7856, 14))); p.drop.rotation.y = 0.25 * Math.sin(f / 50); p.name.visible = f > 7886; const k = land(f, 7892, 15); p.name.scale.set(1, Math.max(0.001, k), 1); p.sub.visible = f > 7932; p.sub.set("HOLDINGS", PAL.sun, 1.3); p.sub.scale.setScalar(Math.max(0.001, land(f, 7937, 13)));
    p.v.pose({ ...breathe(f), shR: [0.9 * up, 0, -0.5], elR: 0.5, curlR: 0.15, head: [-0.12, 0.25, 0] }); p.v.live(f, { look: [0.5, 0.2] }); p.v.power(1); p.floor.pool([3.3, 0, -0.6], PAL.violet, 0.18);
    p.spot([-5, 9, 8], [0, 2, -1.6], 130, "#DDE8FF", 0.6, 0.8); p.rim(p.rimA, [0.8, 0.5, -1], 2.6, PAL.cyan); p.rim(p.rimB, [-1, 0.35, -0.8], 1.8, PAL.purple); p.point(p.pA, [0, 1.8, 1.8], 3 * land(f, 7856, 14), PAL.cyan); p.point(p.pB, [3.0, 1.5, 0.9], 2, PAL.purple); p.hemi.intensity = 0.36;
    p.cam([K(7792, [2.4, 0.5, 6.4], [0.3, 1.4, -1.5], 42), K(7880, [0.9, 0.9, 7.6], [0.25, 2.2, -1.2], 42), K(7996, [0.25, 1.15, 7.0], [0.35, 1.75, -0.6], 40)], f, {}); p.grade({}); return p; } },
  // "Then it opens fifty fake accounts and sells coding work to real customers."
  { a: 7996, b: 8242, draw: (f, m) => {
    const p = m.at(FakeFaces); p.live(f, { vio: [0, 1.5, 0], vioK: 1.2, towers: 0.4, gate: 0.6 }); p.faces(f, 8046); p.code(f, 8150); const o = ss(f, 8036, 8064); p.v.root.position.set(0, 0, 0.3); p.v.root.rotation.y = 0; p.v.pose({ ...breathe(f), shL: [lerp(0.3, 0.7, o), 0, lerp(0.2, 1.15, o)], shR: [lerp(0.3, 0.7, o), 0, -lerp(0.2, 1.15, o)], elL: lerp(1.2, 0.35, o), elR: lerp(1.2, 0.35, o), curlL: 0.1, curlR: 0.1, head: [lerp(0.2, -0.05, o), 0, 0] }); p.v.live(f, { spread: 1.2 }); p.v.power(1); p.floor.pool([0, 0, 0.3], PAL.violet, 0.24); vantaLight(p, 1, [0, 1.4, 0.3]); p.point(p.pB, [0, 2, 1.6], 3, PAL.purple);
    p.w.visible = f > 8046; p.w.set(`${Math.round(50 * clamp01((f - 8050) / 60))} ACCOUNTS`, "#F2D8FF", 1.4); p.w.position.set(0, 0.36, 2.6); p.w.scale.setScalar(Math.max(0.001, land(f, 8050, 12)));
    p.cam([K(7996, [-0.4, 1.3, 4.8], [0, 1.6, 0], 36), K(8080, [0.2, 1.5, 7.2], [0, 1.95, -0.6], 40), K(8160, [0.9, 1.6, 7.4], [0, 2.0, -0.6], 40), K(8242, [1.5, 1.5, 6.4], [0, 1.95, -0.6], 40)], f, {}); p.grade({}); return p; } },
  rollShot(8242, 8386, { hit: 8336, odds: 8262, o: 65, n: 31 }, { side: -1 }),
  // "Eighty thousand dollars in two months."
  { a: 8386, b: 8562, draw: (f, m) => {
    const p = m.at(MoneyFloor), tot = clamp01((f - 8404) / 60); for (let i = 0; i < 1000; i++) { const t = 8400 + i * 7, k = i < 8 ? clamp01((f - t + 14) / 14) : 0, q = 1 - k; put(p.cash, i, [(i - 3.5) * 0.4, 0.0285 + 2.2 * q * q + (k <= 0 ? 60 : 0), 0.1 * Math.sin(i * 2.1)], k > 0 ? 1 : 0.0001, [q * 3, 1.35 + 0.2 * (h1(i) - 0.5) + q * 2, q * 1.5]); } done(p.cash); p.dust.at(f); p.sum.visible = f > 8400; p.sum.set("$" + (Math.round(8 * tot) * 10000).toLocaleString("en-US"), f > 8462 ? PAL.sun : PAL.green, 1.5); p.sum.position.set(0, 0.62, -0.5); p.sum.scale.setScalar(0.6 * Math.max(0.001, land(f, 8402, 12)) * (1 + 0.1 * bang(f, 8462, 8)));
    p.spot([1.2, 4, 2.4], [0, 0.1, 0], 34, "#FFF3DC", 0.6, 0.8); p.rim(p.rimA, [0.8, 0.4, -1], 2.4, PAL.cyan); p.rim(p.rimB, [-1, 0.3, -0.7], 1.7, PAL.purple); p.point(p.pA, [0, 0.9, 0.8], 0.8, PAL.green); p.point(p.pB, [0, 0, 0], 0, PAL.sun); p.hemi.intensity = 0.3; p.floor.pool([0, 0, 0], PAL.green, 0.07);
    p.cam([K(8386, [-1.7, 0.55, 2.6], [-0.5, 0.2, 0], 38), K(8470, [0.1, 0.72, 2.9], [0, 0.26, -0.2], 38), K(8562, [0.5, 0.68, 2.7], [0.02, 0.26, -0.2], 38)], f, { hand: 0.005 }); p.sum.quaternion.copy(p.camera.quaternion); p.grade({ ao: 0.1 }); return p; } },
  diaryShot(8562, 8900, D1),
];
void Screen; void tintS;
