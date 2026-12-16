/** A diary entry written on a pane of light (shared by all three AIs). */
import * as THREE from "three";
import { PAL } from "../palette";
import { col, FONT, glow, label, mesh, rbox } from "./mats";

type Lbl = ReturnType<typeof label>;
export interface DiarySpec { title: string; day: string; main: string; lite: string; paper: [number, number, number]; rows: string[][]; hot: string[]; size?: number }

export class Diary {
  root = new THREE.Group(); words: Lbl[] = [];
  private page: THREE.ShaderMaterial; private bits: THREE.MeshBasicMaterial[] = [];
  constructor(d: DiarySpec) {
    this.page = new THREE.ShaderMaterial({
      transparent: true, depthWrite: true, side: THREE.DoubleSide, uniforms: { k: { value: 0 }, c: { value: col(d.main) }, p: { value: new THREE.Vector3(...d.paper) } },
      vertexShader: `varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `varying vec2 u; uniform float k; uniform vec3 c, p; void main(){ vec2 q = abs(u-.5)*vec2(1.5,1.); vec2 d = q-vec2(.75,.5)+.05; float r = length(max(d,0.))-.05; float e = smoothstep(.0,-.008,r); float l = smoothstep(-.016,-.004,r)*e; vec3 col = mix(vec3(.02,.004,.05), p, u.y) + c*l*1.5; gl_FragColor = vec4(col, e*(.9+.1*l)*k); if (e*k < .02) discard; }`,
    });
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1), this.page); pane.renderOrder = 4; this.root.add(pane);
    const mc = document.createElement("canvas").getContext("2d")!;
    const put = (t: string, h: number, c: string, k: number, x: number, y: number) => { const l = label(t, h, c, k, 900, 4); mc.font = `900 160px ${FONT}`; mc.letterSpacing = "4px"; const w = (mc.measureText(t).width / 220) * h * 1.375; l.position.set(x + w / 2, y, 0.012); l.renderOrder = 6; this.root.add(l); this.bits.push(l.material); return w; };
    put(d.title, 0.062, d.lite, 1.2, -0.66, 0.4); mc.font = `900 160px ${FONT}`; mc.letterSpacing = "4px"; put(d.day, 0.062, PAL.cyan, 1.1, Math.min(0.42, 0.67 - (mc.measureText(d.day).width / 220) * 0.062 * 1.375), 0.4);
    const ln = mesh(rbox(1.34, 0.006, 0.004, 0.002), glow(d.main, 1.2), [0, 0.33, 0.01]); ln.renderOrder = 5; this.root.add(ln); this.bits.push(ln.material as THREE.MeshBasicMaterial);
    const big = d.size ?? 0.165, gap = big * 1.45; mc.letterSpacing = "0px";
    d.rows.forEach((row, r) => { let x = -0.66; row.forEach((t) => { const hot = d.hot.includes(t), l = label(t, big, hot ? d.lite : "#FFF8F0", hot ? 1.5 : 0.92); mc.font = `900 160px ${FONT}`; mc.letterSpacing = "0px"; const w = (mc.measureText(t).width / 220) * big * 1.375; l.position.set(x + w / 2, 0.17 - r * gap, 0.014); x += w + big * 0.33; l.renderOrder = 6; this.root.add(l); this.words.push(l); }); });
  }
  update(k: number, written: number[]) {
    this.root.visible = k > 0.01; this.page.uniforms.k.value = Math.min(1, k); this.bits.forEach((m) => { m.transparent = true; m.opacity = k; });
    this.words.forEach((w, i) => { const q = written[i] ?? 0; w.visible = q > 0.01; w.scale.setScalar(0.7 + 0.3 * q); w.material.opacity = Math.min(1, q); });
  }
}
