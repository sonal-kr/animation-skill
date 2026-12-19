/**
 * Inside Juniper's lantern room (same real position as the lighthouse seen from outside): seven council chairs with vote lamps,
 * one big OFF lever the humans hold, the great lamp above, and windows on the burning mainland. Open to the south, where the camera flies in.
 * Local origin = centre of the floor, +z = south (the council), −z = north (the mainland).
 */
import * as THREE from "three";
import { Colonist, COUNCIL, type Look } from "../../mars-air/three/colonist";
import { Diary } from "../../mars-air/three/diary";
import { body, plateOn } from "../../mars-air/three/loft";
import { canvasTex, glow, label, lathe, mesh, metal, paint, rbox, setGlow, shadows } from "../../mars-air/three/mats";
import { text3 } from "../../mars-air/three/text3d";
import type { Robot } from "../../mars-air/three/robot";
import { AI, PAL, type LaneId } from "../palette";
import { Bag, cyl, unitBox, type V3 } from "./bag";
import { ISLE_X, LH } from "./terrain";

export const ROOM: V3 = [ISLE_X.juniper + LH.x, LH.ground + LH.floor, LH.z];
const SEAT_R = 3.95;
export const seatA = (i: number) => (3 - i) * 0.37; // seat 0 on the right of the picture … 6 on the left
export const LEVER: V3 = [0, 0, 3.02];

/** an islander: the colonist rig without any space kit, in a coat and scarf */
export function islander(look: Look, seed: number, coat: string, scarf: string, hat = false) {
  const c = new Colonist({ ...look, suit: coat, trim: scarf }, seed), kill: THREE.Object3D[] = [];
  c.root.traverse((o) => { const m = o as THREE.Mesh; if (!m.isMesh) return; if (m.material === c.lamp) kill.push(m); });
  const spine = c.head.parent!; spine.children.forEach((o) => { if ((o as THREE.Mesh).isMesh && o.position.z < -0.12) kill.push(o); });
  kill.forEach((o) => o.removeFromParent());
  const wool = new THREE.MeshStandardMaterial({ color: scarf, roughness: 0.95, envMapIntensity: 0.3 }), cloth = new THREE.MeshStandardMaterial({ color: coat, roughness: 0.8, envMapIntensity: 0.4, side: THREE.DoubleSide });
  spine.add(mesh(new THREE.TorusGeometry(0.093, 0.04, 10, 24), wool, [0, 0.485, 0.005], [Math.PI / 2 - 0.12, 0, 0]), mesh(rbox(0.07, 0.24, 0.03, 0.012), wool, [0.05, 0.36, 0.125], [-0.12, 0, 0.1]));
  const B = look.build ?? 1, sk = body([{ y: -0.2, w: 0.46 * B, d: 0.36 }, { y: -0.06, w: 0.4 * B, d: 0.29 }, { y: 0.1, w: 0.31 * B, d: 0.225 }]); spine.add(mesh(plateOn(sk, { v: [0, 1], l: 0.5, r: 2 * Math.PI - 0.5, t: 0.012, nu: 36 }), cloth));
  for (let i = 0; i < 3; i++) spine.add(mesh(new THREE.SphereGeometry(0.014, 10, 8), metal("#FDD43B"), [0, 0.1 + i * 0.1, 0.112 + i * 0.006]));
  if (hat) c.head.add(mesh(new THREE.SphereGeometry(0.128, 22, 12, 0, 6.3, 0, 1.5), wool, [0, 0.15, -0.008], [-0.16, 0, 0], [1, 1.05, 1.1]), mesh(new THREE.TorusGeometry(0.122, 0.024, 8, 26), wool, [0, 0.158, -0.006], [Math.PI / 2 - 0.16, 0, 0], [1, 1.1, 1]));
  shadows(c.root, true, true);
  return c;
}

/** weather capes: what the three AIs wear on the islands. Cloth moves with the wind on the GPU. */
export function cape(bot: Robot, wind: { value: number }) {
  const id = bot.id as LaneId, k = id === "juniper" ? 1 : id === "ledger" ? 1.42 : 1.55, long = id === "juniper" ? 0.86 : id === "ledger" ? 0.98 : 1.22;
  const shape = body([{ y: -long, w: 0.66 * k, d: 0.5 * k, z: -0.12, n: 2 }, { y: -long * 0.6, w: 0.56 * k, d: 0.44 * k, z: -0.08, n: 2.1 }, { y: -0.12, w: 0.5 * k, d: 0.33 * k, z: -0.03, n: 2.3 }, { y: 0.12, w: 0.46 * k, d: 0.29 * k, z: -0.01, n: 2.4 }, { y: 0.24, w: 0.3 * k, d: 0.22 * k, n: 2.2 }, { y: 0.3, w: 0.2 * k, d: 0.19 * k, n: 2 }]);
  const flutter = (m: THREE.MeshStandardMaterial) => { m.onBeforeCompile = (s) => { s.uniforms.uW = wind; s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nuniform float uW;").replace("#include <begin_vertex>", `vec3 transformed = position; { float h = clamp((.1-position.y)/${long.toFixed(2)},0.,1.); h *= h; float a = atan(position.x, position.z); transformed += normal*h*(.05*sin(uW*.085+a*5.+position.y*6.)+.035*sin(uW*.053+a*9.)); transformed.x += h*(.10+.05*sin(uW*.041)); transformed.z -= h*.05*sin(uW*.033+1.); }`); }; m.customProgramCacheKey = () => `cape${long}`; return m; };
  const c = AI[id], cloth = flutter(new THREE.MeshStandardMaterial({ color: c.deep, roughness: 0.62, metalness: 0.05, envMapIntensity: 0.7, side: THREE.DoubleSide })), trim = flutter(new THREE.MeshStandardMaterial({ color: c.main, roughness: 0.4, metalness: 0.3, emissive: new THREE.Color(c.main).multiplyScalar(0.12), side: THREE.DoubleSide }));
  const open = id === "cinder" ? 1.15 : 0.95, g = new THREE.Group(), hem = (u: number) => (id === "cinder" ? 0.07 * Math.abs(((u * 4.5 + 40.5) % 1) - 0.5) * 2 : 0);
  g.add(mesh(plateOn(shape, { v: [0.015, 0.985], l: open, r: 2 * Math.PI - open, t: 0.012, nu: 60, nv: 34, edge: 0.02, lo: hem }), cloth));
  g.add(mesh(plateOn(shape, { v: [0.005, 0.06], l: open, r: 2 * Math.PI - open, t: 0.018, nu: 60, nv: 8, lo: hem, hi: hem }), trim));
  for (const s of [-1, 1]) g.add(mesh(plateOn(shape, { v: [0.02, 0.95], l: s > 0 ? open - 0.02 : -open - 0.07, r: s > 0 ? open + 0.07 : -open + 0.02, t: 0.018, nu: 8, nv: 30 }), trim));
  if (id === "ledger") for (const s of [-1, 1]) { g.add(mesh(rbox(0.17, 0.035, 0.15, 0.015), metal("#FDD43B"), [s * 0.31, 0.245, 0], [0, 0, -s * 0.22])); for (let i = 0; i < 6; i++) g.add(mesh(cyl(0.006, 0.006, 0.075, 6), metal("#FDD43B"), [s * 0.395, 0.185, -0.055 + i * 0.022])); }
  bot.joint("chest").add(g); shadows(g, true, true);
  return g;
}

export class LampRoom {
  root = new THREE.Group();
  folk: Colonist[]; votes: THREE.MeshBasicMaterial[] = []; diary: Diary; lever = new THREE.Group(); offGlow: THREE.MeshBasicMaterial; offText: THREE.Mesh; onGlow: THREE.MeshBasicMaterial; key: THREE.SpotLight; warm: THREE.PointLight; rim: THREE.PointLight;
  private strip: THREE.MeshBasicMaterial; private lampL: THREE.PointLight; voteTag: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;
  constructor() {
    const { root } = this; root.position.set(...ROOM);
    const deck = canvasTex(1024, 1024, (x) => {
      x.fillStyle = "#24117A"; x.fillRect(0, 0, 1024, 1024); x.translate(512, 512);
      for (let r = 0; r < 5; r++) for (let i = 0, n = 14 + r * 12; i < n; i++) { const a = (i / n) * 6.2832, b = ((i + 1) / n) * 6.2832, r0 = 130 + r * 78, r1 = r0 + 78; x.fillStyle = ["#3A22A8", "#4630BE", "#2F1C96", "#5238CC"][(i * 7 + r * 3) % 4]; x.beginPath(); x.arc(0, 0, r1 - 2, a + 0.006, b - 0.006); x.arc(0, 0, r0 + 2, b - 0.006, a + 0.006, true); x.fill(); }
      for (let i = 0; i < 16; i++) { x.save(); x.rotate((i * Math.PI) / 8); const L = i % 4 === 0 ? 300 : i % 2 === 0 ? 220 : 150; for (const s of [-1, 1]) { x.fillStyle = s > 0 ? "#B98A1E" : "#8A4A12"; x.beginPath(); x.moveTo(0, 0); x.lineTo(s * L * 0.11, -L * 0.22); x.lineTo(0, -L); x.fill(); } x.restore(); }
      x.strokeStyle = "#A87E1C"; x.lineWidth = 6; for (const r of [126, 316, 492]) { x.beginPath(); x.arc(0, 0, r, 0, 7); x.stroke(); }
    });
    const floor = new THREE.Mesh(new THREE.CircleGeometry(7, 72), new THREE.MeshPhysicalMaterial({ map: deck, roughness: 0.6, clearcoat: 0.18, clearcoatRoughness: 0.4, envMapIntensity: 0.3 })); floor.rotation.x = -Math.PI / 2; floor.position.y = 0.03; floor.receiveShadow = true; root.add(floor);
    const b = new Bag(), wood = "#7A2A78", wood2 = "#5A1E88", brass = "#E8A828", iron = "#1A1270";
    // low wall with panelling under the windows, gap at the south door
    for (let i = 0; i < 30; i++) { const a = 0.5 + ((i + 0.5) / 30) * (6.2832 - 1.0), m = new THREE.Matrix4().makeRotationY(a); b.add(unitBox(), i % 2 ? wood : wood2, { m, p: [0, 0.5, 6.72], s: [1.36, 1, 0.22] }).add(unitBox(), i % 2 ? wood2 : wood, { m, p: [0, 0.5, 6.58], s: [1.0, 0.62, 0.08] }).add(unitBox(), brass, { m, p: [0, 1.02, 6.64], s: [1.4, 0.06, 0.42] }); }
    // ceiling ribs and lamp gantry
    for (let i = 0; i < 16; i++) { const m = new THREE.Matrix4().makeRotationY((i / 16) * 6.2832 + 0.196); b.add(unitBox(), iron, { m, p: [0, 6.95, 3.9], r: [0.36, 0, 0], s: [0.16, 0.26, 6.4] }); }
    for (const [r, y] of [[2.1, 6.75], [4.6, 6.85]]) b.add(new THREE.TorusGeometry(r, 0.07, 8, 60), brass, { p: [0, y, 0], r: [Math.PI / 2, 0, 0] });
    // dais
    b.add(cyl(1.02, 1.16, 0.16, 48), wood2, { p: [0, 0.1, -0.35] }).add(new THREE.TorusGeometry(1.04, 0.025, 8, 60), brass, { p: [0, 0.18, -0.35], r: [Math.PI / 2, 0, 0] });
    // seven chairs
    for (let i = 0; i < 7; i++) {
      const a = seatA(i), m = new THREE.Matrix4().makeRotationY(a + Math.PI).setPosition(Math.sin(a) * SEAT_R, 0.03, Math.cos(a) * SEAT_R), cush = [PAL.blue, PAL.violet][i % 2];
      b.add(unitBox(), wood, { m, p: [0, 0.4, -0.02], s: [0.62, 0.09, 0.58] }).add(rbox(0.54, 0.09, 0.5, 0.04), cush, { m, p: [0, 0.46, 0] }).add(rbox(0.6, 0.56, 0.08, 0.04), wood, { m, p: [0, 0.74, -0.3], r: [-0.08, 0, 0] }).add(rbox(0.46, 0.4, 0.05, 0.02), cush, { m, p: [0, 0.74, -0.256], r: [-0.08, 0, 0] });
      for (const s of [-1, 1]) { b.add(unitBox(), wood2, { m, p: [s * 0.33, 0.66, 0.0], s: [0.07, 0.05, 0.54] }); for (const z of [-0.26, 0.24]) b.add(cyl(0.028, 0.036, 0.66, 8), wood2, { m, p: [s * 0.3, 0.33, z] }); }
      // vote lamp on its own brass stand, outside the circle's shoulder
      const px = Math.sin(a + 0.17) * (SEAT_R - 0.5), pz = Math.cos(a + 0.17) * (SEAT_R - 0.5); b.add(cyl(0.02, 0.028, 1.0, 8), brass, { p: [px, 0.52, pz] }).add(cyl(0.09, 0.12, 0.05, 16), brass, { p: [px, 0.05, pz] }).add(cyl(0.07, 0.05, 0.07, 16), brass, { p: [px, 1.03, pz] });
      const v = glow(PAL.green, 0); this.votes.push(v); root.add(mesh(new THREE.SphereGeometry(0.085, 20, 14), v, [px, 1.13, pz]));
    }
    // the OFF lever: a heavy knife switch on a pedestal in front of the middle chair
    const L = LEVER; b.add(rbox(0.42, 0.86, 0.34, 0.04), iron, { p: [L[0], 0.44, L[2]] }).add(rbox(0.5, 0.07, 0.42, 0.03), brass, { p: [L[0], 0.89, L[2]] }).add(rbox(0.06, 0.16, 0.12, 0.02), brass, { p: [L[0] - 0.1, 0.99, L[2]] }).add(rbox(0.06, 0.16, 0.12, 0.02), brass, { p: [L[0] + 0.1, 0.99, L[2]] });
    const shell = new THREE.Mesh(b.geo(), new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.3, envMapIntensity: 0.7 })); shell.castShadow = shell.receiveShadow = true; root.add(shell);
    this.lever.position.set(L[0], 1.0, L[2]); this.lever.add(mesh(cyl(0.024, 0.03, 0.5, 12), metal("#5A50B0", { roughness: 0.4 }), [0, 0.25, 0]), mesh(cyl(0.05, 0.05, 0.26, 18), paint(PAL.pink), [0, 0.52, 0], [0, 0, Math.PI / 2]), mesh(cyl(0.045, 0.045, 0.14, 14), metal("#E8A828"), [0, 0, 0], [0, 0, Math.PI / 2])); shadows(this.lever); root.add(this.lever);
    this.offGlow = glow(PAL.pink, 0.2); this.offText = text3("OFF", 0.2, this.offGlow, paint("#5E0070"), 0.2); this.offText.position.set(L[0], 0.5, L[2] + 0.2); root.add(this.offText);
    this.onGlow = glow(PAL.pink, 0.2); const t2 = text3("OFF", 0.2, this.onGlow, paint("#5E0070"), 0.2); t2.position.set(L[0], 0.5, L[2] - 0.2); t2.rotation.y = Math.PI; root.add(t2);
    // light strip under the sill
    this.strip = glow(PAL.green, 1); root.add(mesh(new THREE.TorusGeometry(6.44, 0.022, 6, 90, 5.28).rotateZ(Math.PI / 2 + 0.5).rotateX(-Math.PI / 2).rotateY(Math.PI), this.strip, [0, 0.92, 0]), mesh(new THREE.TorusGeometry(1.1, 0.02, 6, 60), this.strip, [0, 0.07, -0.35], [Math.PI / 2, 0, 0]));
    // the council of seven
    const coats = [PAL.blue, "#E8ECFF", PAL.orange, PAL.pink, PAL.sun, PAL.violet, PAL.azure], sc = [PAL.sun, PAL.violet, PAL.blue, PAL.sun, PAL.violet, PAL.pink, PAL.orange];
    this.folk = COUNCIL.map((l, i) => { const c = islander(l, i + 11, coats[i], sc[i], i === 2 || i === 5), a = seatA(i); c.root.position.set(Math.sin(a) * (SEAT_R - 0.04), 0.03, Math.cos(a) * (SEAT_R - 0.04)); c.root.rotation.y = a + Math.PI; root.add(c.root); return c; });
    this.diary = new Diary({ title: "JUNIPER · PRIVATE DIARY", day: "DAY 1", main: PAL.green, lite: PAL.lime, paper: [0.0, 0.05, 0.2], rows: [["I", "would", "rather"], ["be", "slow", "than"], ["be", "wrong."]], hot: ["slow", "wrong."] }); root.add(this.diary.root);
    this.voteTag = label("7 VOTES", 0.36, PAL.lime, 1.6, 900, 6); root.add(this.voteTag);
    this.lampL = new THREE.PointLight(PAL.green, 0, 16, 1.5); this.lampL.position.set(0, 4.6, 0.2);
    this.key = new THREE.SpotLight("#FFF0DA", 0, 20, 0.62, 0.9, 1.3); this.key.position.set(2.6, 5.6, 4.4); this.key.castShadow = true; this.key.shadow.mapSize.set(1024, 1024); this.key.shadow.bias = -0.0006; this.key.shadow.normalBias = 0.02; this.key.target.position.set(0, 0.9, 0.2);
    this.warm = new THREE.PointLight(PAL.orange, 0, 11, 1.4); this.warm.position.set(-3.6, 3.4, 4.6); this.rim = new THREE.PointLight(PAL.azure, 0, 9, 1.4); this.rim.position.set(-2.2, 2.9, -2.8);
    root.add(this.lampL, this.key, this.key.target, this.warm, this.rim);
    root.add(mesh(lathe([[7.0, 6.6], [6.4, 7.6], [4.4, 8.7], [1.2, 9.4], [0.01, 9.5]], 40), new THREE.MeshStandardMaterial({ color: "#1C0E70", roughness: 0.8, side: THREE.BackSide, envMapIntensity: 0.3 })));
  }
  /** power 0–1 = Juniper's lamp and room lights; votes = 7 × 0–1; pull 0 (on) – 1 (off) */
  update(f: number, o: { power: number; votes: number[]; pull: number; alarm: number; tag: number; diary: number; written: number[]; night: number }) {
    const p = o.power; this.lampL.intensity = 3.2 * p; setGlow(this.strip, PAL.green, 0.03 + 0.95 * p);
    this.votes.forEach((m, i) => setGlow(m, PAL.lime, 0.05 + 3.4 * o.votes[i] * (0.3 + 0.7 * p)));
    this.lever.rotation.x = -0.75 + 1.75 * o.pull; const a = 0.3 + 1.25 * o.alarm; setGlow(this.offGlow, PAL.pink, a); setGlow(this.onGlow, PAL.pink, a);
    this.voteTag.visible = o.tag > 0.01; this.voteTag.scale.setScalar(Math.max(0.001, o.tag)); this.voteTag.position.set(0, 3.05, -0.9);
    this.diary.update(o.diary, o.written); this.diary.root.position.set(1.28, 1.86 + Math.sin(f / 46) * 0.012, 0.5); this.diary.root.rotation.set(0, -0.2 + Math.sin(f / 70) * 0.02, 0);
    this.key.intensity = 74 * (0.12 + 0.88 * p) * (1 - 0.35 * o.night); this.warm.intensity = 11 * (0.3 + 0.7 * p); this.rim.intensity = 26 * (0.35 + 0.65 * p);
  }
}
