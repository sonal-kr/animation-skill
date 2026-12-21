/** Shared story objects: dice studio parts, screens, numbers, big words. */
import * as THREE from "three";
import { canvasTex, FONT, label, matte, paint } from "../../mars-air/three/mats";
import { text3 } from "../../mars-air/three/text3d";
import { PAL } from "../palette";
import { col, h1, type V3 } from "./kit";

/** solid 3D word: bright bevelled face, deep side. */
export const word = (t: string, size: number, c: string = PAL.white, side: string = PAL.violet, em = 0.5, depth = 0.22) => { const m = text3(t, size, matte(c, { roughness: 0.4, emissive: col(c, em), envMapIntensity: 0.25 }), paint(side, { roughness: 0.3, emissive: col(side, 0.25) }), depth); m.castShadow = true; return m; };
/** a flat sign that is redrawn when its text changes (a pure function of the text) */
export class Sign extends THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial> {
  private x: CanvasRenderingContext2D; private last = "\0"; private t: THREE.CanvasTexture;
  constructor(readonly h: number, readonly chars = 12, readonly px = 128, readonly align: "left" | "center" | "right" = "center") {
    const c = document.createElement("canvas"); c.width = Math.round(px * chars * 0.62) + 40; c.height = Math.round(px * 1.35); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
    const H = h * 1.35 / 0.705, W = (H * c.width) / c.height; super(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: true, alphaTest: 0.3, toneMapped: false, side: THREE.DoubleSide, fog: false })); this.x = c.getContext("2d")!; this.t = t;
  }
  set(text: string, c: string, k = 1.4) { this.material.color.copy(col(c, k)); if (text === this.last) return this; this.last = text; const { x, px, align } = this, w = x.canvas.width; x.clearRect(0, 0, w, x.canvas.height); x.font = `900 ${px}px ${FONT}`; x.fillStyle = "#fff"; x.textBaseline = "middle"; x.textAlign = align; x.fillText(text, align === "center" ? w / 2 : align === "left" ? 20 : w - 20, x.canvas.height * 0.53); this.t.needsUpdate = true; return this; }
}
export const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
/** a screen drawn on canvas each time its key changes */
export class Screen extends THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial> {
  private x: CanvasRenderingContext2D; private last = "\0"; private t: THREE.CanvasTexture;
  constructor(w: number, h: number, readonly pw: number, private drawFn: (x: CanvasRenderingContext2D, W: number, H: number, s: any) => void, k = 1.1) { const c = document.createElement("canvas"); c.width = pw; c.height = Math.round((pw * h) / w); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; super(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, toneMapped: false, color: new THREE.Color(k, k, k), fog: false })); this.x = c.getContext("2d")!; this.t = t; }
  set(s: unknown) { const q = JSON.stringify(s); if (q === this.last) return this; this.last = q; const { width: W, height: H } = this.x.canvas; this.x.save(); this.x.clearRect(0, 0, W, H); this.drawFn(this.x, W, H, s); this.x.restore(); this.t.needsUpdate = true; return this; }
  dim(k: number) { this.material.color.setScalar(k); }
}
export const rr = (x: CanvasRenderingContext2D, a: number, b: number, w: number, h: number, r: number, fill?: string, stroke?: string, lw = 4) => { x.beginPath(); x.roundRect(a, b, w, h, r); if (fill) { x.fillStyle = fill; x.fill(); } if (stroke) { x.strokeStyle = stroke; x.lineWidth = lw; x.stroke(); } };
export const tx = (x: CanvasRenderingContext2D, t: string, a: number, b: number, px: number, c: string, al: CanvasTextAlign = "left") => { x.font = `900 ${px}px ${FONT}`; x.fillStyle = c; x.textAlign = al; x.textBaseline = "middle"; x.fillText(t, a, b); };

/** a banknote bundle: green paper, sun-yellow band */
const noteTex = () => canvasTex(512, 220, (x) => { x.fillStyle = "#0C8A3C"; x.fillRect(0, 0, 512, 220); x.fillStyle = PAL.sun; x.fillRect(338, 0, 64, 220); x.fillStyle = "#D8961E"; x.fillRect(338, 0, 5, 220); x.fillRect(397, 0, 5, 220); x.strokeStyle = "#7BFFA6"; x.lineWidth = 8; x.strokeRect(14, 14, 484, 192); x.fillStyle = "#0A6E34"; x.beginPath(); x.ellipse(256, 110, 74, 80, 0, 0, 7); x.fill(); x.strokeStyle = "#7BFFA6"; x.lineWidth = 5; x.stroke(); tx(x, "$", 256, 116, 118, "#C8FFD8", "center"); for (const a of [62, 450]) tx(x, "100", a, 52, 44, "#C8FFD8", "center"); for (let i = 0; i < 26; i++) { x.fillStyle = `rgba(170,255,200,${0.08 + 0.1 * h1(i)})`; x.fillRect(30 + h1(i, 2) * 440, 26 + h1(i, 3) * 160, 50, 3); } });
let nt: THREE.Texture | null = null;
export const bundles = (n: number) => { nt ??= noteTex(); const side = matte("#FFFFFF", { map: canvasTex(512, 96, (x) => { x.fillStyle = "#1FA85A"; x.fillRect(0, 0, 512, 96); for (let j = 0; j < 24; j++) { x.fillStyle = j % 2 ? "#0F7A3E" : "#4AD488"; x.fillRect(0, j * 4, 512, 1.6); } x.fillStyle = PAL.sun; x.fillRect(338, 0, 64, 96); }), roughness: 0.9, emissive: col(PAL.green, 0.02) }), top = matte("#FFFFFF", { map: nt, roughness: 0.62, emissive: col("#0C8A3C", 0.25), envMapIntensity: 0.7 }); const g = new THREE.BoxGeometry(0.33, 0.055, 0.145), o = new THREE.InstancedMesh(g, [side, side, top, top, side, side], n); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; return o; };
export const flatLabel = label;
export type { V3 };
