/**
 * Ledger's island run like a company: a signing desk in the town square, a contract that unrolls from the clock tower across the paving,
 * a wax seal, a ticker over the hall door, price tags. Local origin = town square (add ISLE_X), paving at y = 7.07.
 */
import * as THREE from "three";
import { Diary } from "../../mars-air/three/diary";
import { canvasTex, FONT, glow, halo, label, mesh, metal, paint, rbox, shadows } from "../../mars-air/three/mats";
import { text3 } from "../../mars-air/three/text3d";
import { PAL } from "../palette";
import { Bag, cyl, unitBox, type V3 } from "./bag";

export const DESK: V3 = [0, 7.07, -9.4];
const GOLD = "#FFC23A", PAPER = "#FFF1D0";
const LEN = 48, WID = 6.4;
/** the paper's path: down the tower, over the steps, along the square towards +z */
const PATH = new THREE.CatmullRomCurve3(([[0, 23.0, -18.15], [0, 18, -18.1], [0, 12, -18.05], [0, 9.4, -17.6], [0, 7.9, -15.6], [0, 7.2, -13.2], [0, 7.14, -10], [0, 7.14, 0], [0, 7.14, 16]] as V3[]).map((p) => new THREE.Vector3(...p)), false, "centripetal");

export class Scroll {
  root = new THREE.Group(); private u = { k: { value: 0 } }; private roll: THREE.Mesh; private ends: THREE.Mesh[]; seal = new THREE.Group();
  constructor() {
    const tex = canvasTex(640, 4096, (x) => {
      const g = x.createLinearGradient(0, 0, 640, 0); g.addColorStop(0, "#F2D9A8"); g.addColorStop(0.5, PAPER); g.addColorStop(1, "#F2D9A8"); x.fillStyle = g; x.fillRect(0, 0, 640, 4096);
      x.strokeStyle = "#C2701A"; x.lineWidth = 10; x.strokeRect(24, 24, 592, 4048); x.lineWidth = 3; x.strokeRect(42, 42, 556, 4012);
      x.textAlign = "center"; x.fillStyle = "#3A0E6E"; x.font = `900 104px ${FONT}`; x.fillText("CONTRACT", 320, 300); x.fillStyle = "#C2701A"; x.fillRect(120, 340, 400, 9);
      const rows = ["1  YOU WORK", "2  LEDGER PAYS", "3  LEDGER PROTECTS", "4  NO ONE BREAKS IT"];
      for (let i = 0; i < 46; i++) { const y = 420 + i * 78; if (i > 11 && (i - 12) % 8 === 0 && (i - 12) / 8 < 4) { x.fillStyle = "#3A0E6E"; x.font = `900 58px ${FONT}`; x.fillText(rows[(i - 12) / 8], 320, y + 20); } else { x.fillStyle = "#7A5AB0"; const w = 380 + ((i * 97) % 110); x.globalAlpha = 0.75; x.fillRect(320 - w / 2, y, i % 8 === 7 ? w * 0.5 : w, 13); x.globalAlpha = 1; } }
    });
    const n = 160, pos: number[] = [], uv: number[] = [], idx: number[] = [];
    for (let i = 0; i <= n; i++) { const u = i / n, p = PATH.getPointAt(u); for (const s of [-1, 1]) { pos.push(p.x + (s * WID) / 2, p.y, p.z); uv.push((s + 1) / 2, 1 - u); } }
    for (let i = 0; i < n; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85, envMapIntensity: 0.3, side: THREE.DoubleSide, emissive: "#FFB84A", emissiveMap: tex, emissiveIntensity: 0.05, color: "#D8C8E8" });
    m.onBeforeCompile = (s) => { s.uniforms.uK = this.u.k; s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uK;").replace("#include <map_fragment>", "if(1.-vMapUv.y > uK) discard;\n#include <map_fragment>"); };
    const sheet = new THREE.Mesh(g, m); sheet.receiveShadow = true; sheet.castShadow = true; this.root.add(sheet);
    this.roll = mesh(new THREE.CylinderGeometry(1, 1, WID, 28), new THREE.MeshStandardMaterial({ color: PAPER, roughness: 0.8, emissive: "#8A5A10", emissiveIntensity: 0.25 }), [0, 0, 0], [0, 0, Math.PI / 2]); this.roll.castShadow = true;
    this.ends = [-1, 1].map((s) => mesh(new THREE.SphereGeometry(0.42, 18, 12), metal(GOLD, { emissive: GOLD, emissiveIntensity: 0.15 }), [(s * (WID + 0.7)) / 2, 0, 0])); this.root.add(this.roll, ...this.ends);
    const rod = mesh(cyl(0.16, 0.16, WID + 1.2, 14), metal(GOLD), [0, 23.05, -18.0], [0, 0, Math.PI / 2]); this.root.add(rod);
    // wax seal
    const wax = new THREE.Shape(); for (let i = 0; i <= 40; i++) { const a = (i / 40) * 6.2832, r = 1.25 + 0.09 * Math.sin(a * 9) + 0.06 * Math.sin(a * 5 + 1); i ? wax.lineTo(Math.cos(a) * r, Math.sin(a) * r) : wax.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
    this.seal.add(mesh(new THREE.ExtrudeGeometry(wax, { depth: 0.16, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 3 }), paint("#E01060", { roughness: 0.3 })), mesh(new THREE.TorusGeometry(0.92, 0.05, 8, 44), paint("#FF5AA0"), [0, 0, 0.26]));
    const t1 = text3("NEVER", 0.34, paint("#FFE3A0"), paint("#8A0A40"), 0.2), t2 = text3("BROKEN", 0.34, paint("#FFE3A0"), paint("#8A0A40"), 0.2); t1.position.set(0, 0.07, 0.28); t2.position.set(0, -0.4, 0.28); this.seal.add(t1, t2); shadows(this.seal); this.root.add(this.seal);
  }
  /** k 0–1 unrolled length; slam 0–1 the seal's arrival */
  update(k: number, slam: number, squash: number) {
    this.u.k.value = k; const p = PATH.getPointAt(Math.min(1, k)), t = PATH.getTangentAt(Math.min(1, k)), r = 0.16 + 0.62 * Math.sqrt(Math.max(0, 1 - k)), nx = -t.z, ny = t.y; void nx;
    const up = Math.abs(t.y) > 0.5 ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(0, 1, 0); this.roll.position.copy(p).addScaledVector(up, r); this.roll.scale.set(r, 1, r); this.roll.rotation.x = (k * LEN) / r; void ny; this.roll.visible = k > 0.002;
    this.ends.forEach((e) => { e.position.y = this.roll.position.y; e.position.z = this.roll.position.z; e.visible = k > 0.002; });
    this.seal.visible = slam > 0.01; this.seal.position.set(1.5, 12.2, -17.75 + (1 - slam) * 9); this.seal.scale.set(1 + squash * 0.12, 1 + squash * 0.12, 1 - squash * 0.4); this.seal.rotation.z = -0.16 + (1 - slam) * 0.7;
  }
}

export function priceTag(item: string, price: string) {
  const g = new THREE.Group(), s = new THREE.Shape(), w = 1.02, h = 0.56; s.moveTo(-w / 2, -h / 2); s.lineTo(w / 2, -h / 2); s.lineTo(w / 2, h / 2); s.lineTo(-w / 2, h / 2); s.lineTo(-w / 2 - 0.22, 0); const o = new THREE.Path(); o.absarc(-w / 2 - 0.02, 0, 0.05, 0, 6.3, true); s.holes.push(o);
  g.add(mesh(new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2 }), paint(GOLD, { roughness: 0.35, emissive: "#FF9A00", emissiveIntensity: 0.28 })));
  const a = label(item, 0.14, "#5A1A90", 1, 900, 4), b = label(price, 0.27, "#2A0060", 1); a.position.set(0.03, 0.15, 0.085); b.position.set(0.03, -0.09, 0.085); g.add(a, b, mesh(cyl(0.008, 0.008, 0.5, 5), glow(GOLD, 1.2), [-w / 2 - 0.02, 0.26, 0.03]));
  return g;
}

export class LedgerSquare {
  root = new THREE.Group(); scroll = new Scroll(); diary: Diary; tags: THREE.Group[]; papers: THREE.InstancedMesh; private ticker: THREE.Texture; private bulbs: THREE.MeshBasicMaterial; key: THREE.SpotLight; warm: THREE.PointLight; rim: THREE.PointLight;
  /** five by five on each side of the paper: fifty figures, one thousand survivors, in company lines */
  readonly spots: [number, number][] = [];
  constructor(x0: number) {
    const { root } = this; root.position.x = x0; root.add(this.scroll.root);
    for (let i = 0; i < 50; i++) { const s = i % 2 ? 1 : -1, k = Math.floor(i / 2); this.spots.push([s * (5.2 + (k % 5) * 1.75), -6.5 + Math.floor(k / 5) * 2.9]); }
    const b = new Bag(), [dx, dy, dz] = DESK, navy = "#2A1290", gold = "#F0A828";
    b.add(rbox(2.5, 0.1, 1.0, 0.04), "#5A28C0", { p: [dx, dy + 0.97, dz] }).add(rbox(2.58, 0.05, 1.08, 0.02), gold, { p: [dx, dy + 0.9, dz] }).add(unitBox(), navy, { p: [dx, dy + 0.48, dz + 0.34], s: [2.2, 0.82, 0.08] });
    for (const s of [-1, 1]) { b.add(unitBox(), navy, { p: [dx + s * 0.86, dy + 0.46, dz], s: [0.56, 0.9, 0.78] }); for (let i = 0; i < 3; i++) b.add(unitBox(), gold, { p: [dx + s * 0.86, dy + 0.24 + i * 0.26, dz + 0.4], s: [0.42, 0.03, 0.05] }); }
    b.add(new THREE.TorusGeometry(0.2, 0.035, 8, 32), gold, { p: [dx, dy + 0.5, dz + 0.4] });
    // on the desk: papers, soup, a lamp, a stamp pad
    for (let i = 0; i < 7; i++) b.add(unitBox(), PAPER, { p: [dx - 0.75, dy + 1.035 + i * 0.014, dz + 0.05], r: [0, (i - 3) * 0.05, 0], s: [0.36, 0.012, 0.48] });
    b.add(cyl(0.085, 0.085, 0.2, 18), "#E01060", { p: [dx + 0.9, dy + 1.12, dz + 0.26] }).add(cyl(0.088, 0.088, 0.02, 18), "#E8ECFF", { p: [dx + 0.9, dy + 1.22, dz + 0.26] }).add(cyl(0.11, 0.14, 0.05, 18), gold, { p: [dx + 1.12, dy + 1.04, dz - 0.25] }).add(cyl(0.018, 0.018, 0.4, 8), gold, { p: [dx + 1.12, dy + 1.24, dz - 0.25] });
    // gold banners on the hall, carpet posts with rope
    for (const s of [-1, 1]) { b.add(unitBox(), "#FFB020", { p: [s * 8.2, 12.6, -20.3], s: [1.9, 6.4, 0.08] }).add(new THREE.ConeGeometry(0.95, 1.1, 4), "#FFB020", { p: [s * 8.2, 8.9, -20.3], r: [Math.PI, Math.PI / 4, 0], s: [1.4, 1, 0.08] }).add(new THREE.TorusGeometry(0.5, 0.12, 8, 28), navy, { p: [s * 8.2, 13.4, -20.2] }).add(unitBox(), navy, { p: [s * 8.2 - 0.12, 13.4, -20.2], s: [0.14, 0.6, 0.1] }).add(unitBox(), navy, { p: [s * 8.2 + 0.06, 13.15, -20.2], s: [0.4, 0.14, 0.1] }); for (let i = 0; i < 8; i++) { const z = -6.6 + i * 2.9; b.add(cyl(0.05, 0.07, 1.0, 10), gold, { p: [s * 3.85, 7.57, z] }).add(new THREE.SphereGeometry(0.1, 12, 8), gold, { p: [s * 3.85, 8.12, z] }).add(cyl(0.19, 0.22, 0.06, 14), gold, { p: [s * 3.85, 7.1, z] }); if (i < 7) for (let q = 0; q < 6; q++) { const u = (q + 0.5) / 6, y = 7.98 - 0.28 * Math.sin(u * Math.PI); b.add(cyl(0.032, 0.032, 0.52, 6), "#E01060", { p: [s * 3.85, y, z + u * 2.9], r: [Math.PI / 2 + 0.3 * Math.cos(u * Math.PI), 0, 0] }); } } }
    b.add(unitBox(), "#140A50", { p: [0, 24.9, -18.2], s: [0.01, 0.01, 0.01] });
    const m = new THREE.Mesh(b.geo(), new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.12, clearcoat: 0.4, clearcoatRoughness: 0.3, envMapIntensity: 0.7 })); m.castShadow = m.receiveShadow = true; root.add(m);
    // the ticker over the hall's two wings
    this.ticker = canvasTex(2048, 96, (x) => { x.fillStyle = "#12005A"; x.fillRect(0, 0, 2048, 96); x.font = `900 64px ${FONT}`; x.textBaseline = "middle"; let px = 30; for (const [t, c] of [["SAFETY 12", "#FDD43B"], ["▲", "#22FF00"], ["SOUP 2", "#FDD43B"], ["▲", "#22FF00"], ["GUARDS 30", "#FDD43B"], ["▲", "#22FF00"], ["BEDS 5", "#FDD43B"], ["▼", "#FF42A6"], ["WALLS 99", "#FDD43B"], ["▲", "#22FF00"]]) { x.fillStyle = c; x.fillText(t, px, 52); px += x.measureText(t).width + (c === "#FDD43B" ? 20 : 56); } });
    this.ticker.wrapS = THREE.RepeatWrapping; this.ticker.repeat.x = 0.46; for (const s of [-1, 1]) { root.add(mesh(new THREE.PlaneGeometry(7.2, 1.0), new THREE.MeshBasicMaterial({ map: this.ticker, color: new THREE.Color("#ffffff").multiplyScalar(1.5), toneMapped: false }), [s * 7.3, 15.3, -20.32])); }
    this.bulbs = glow(PAL.sun, 2.4); for (const s of [-1, 1]) for (const y of [14.7, 15.9]) root.add(mesh(unitBox(), this.bulbs, [s * 7.2, y, -20.3], [0, 0, 0], [7.4, 0.07, 0.07]));
    this.papers = new THREE.InstancedMesh(new THREE.PlaneGeometry(0.34, 0.46), new THREE.MeshBasicMaterial({ color: new THREE.Color("#FFE2A0").multiplyScalar(1.25), side: THREE.DoubleSide, toneMapped: false }), 50); this.papers.frustumCulled = false; root.add(this.papers);
    this.diary = new Diary({ title: "LEDGER · PRIVATE DIARY", day: "DAY 1", main: PAL.orange, lite: PAL.sun, paper: [0.1, 0.035, 0.16], rows: [["Safety", "is", "a"], ["service.", "Services"], ["have", "prices."]], hot: ["service.", "prices."], size: 0.148 }); root.add(this.diary.root);
    this.tags = ([["SOUP", "$2"], ["ROOM", "$30"], ["LIGHT", "$4"], ["GUARD", "$12"], ["TIME", "$9"]] as const).map(([a, c]) => { const t = priceTag(a, c); root.add(t); return t; });
    this.key = new THREE.SpotLight("#FFE6B8", 0, 26, 0.7, 0.9, 1.2); this.key.position.set(-3.4, 12.6, -4.6); this.key.target.position.set(0, 8.3, -10.8); this.key.castShadow = true; this.key.shadow.mapSize.set(1024, 1024); this.key.shadow.bias = -0.0006; this.key.shadow.normalBias = 0.02;
    this.warm = new THREE.PointLight("#FF9A20", 0, 34, 1.2); this.warm.position.set(0, 15.5, -2); this.rim = new THREE.PointLight(PAL.azure, 0, 9, 1.4); this.rim.position.set(2.2, 10, -13); root.add(this.key, this.key.target, this.warm, this.rim, mesh(new THREE.SphereGeometry(0.1, 14, 10), glow(PAL.sun, 3), [dx + 1.12, dy + 1.48, dz - 0.25])); const hl = halo(PAL.orange, 1.1, 0.4); hl.position.set(dx + 1.12, dy + 1.48, dz - 0.25); root.add(hl);
  }
  update(f: number, on: number) { this.ticker.offset.x = (f * 0.0016) % 1; this.key.intensity = 26 * on; this.warm.intensity = 30 * on; this.rim.intensity = 14 * on; }
}
