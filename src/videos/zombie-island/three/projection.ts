/** Light projections: a lighthouse lamp throws its AI into the sky (a colossal figure of light), and the navy carrier as a promise drawn in light. */
import * as THREE from "three";
import { halo } from "../../mars-air/three/mats";
import { Robot, type Pose } from "../../mars-air/three/robot";
import { AI, PAL } from "../palette";
import { Bag, ball, cyl, unitBox } from "./bag";

const holoMat = (c: string, lite: string) => new THREE.ShaderMaterial({
  transparent: true, depthWrite: true, uniforms: { c: { value: new THREE.Color(c) }, l: { value: new THREE.Color(lite) }, k: { value: 0 }, t: { value: 0 }, rise: { value: 0 }, h: { value: 2.2 }, gain: { value: 1.45 } },
  vertexShader: `attribute vec4 aX; varying vec3 n, v; varying float y, g; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); n = normalize(normalMatrix*normal); v = normalize(-mv.xyz); y = position.y; g = aX.z; gl_Position = projectionMatrix*mv; }`,
  fragmentShader: `varying vec3 n, v; varying float y, g; uniform vec3 c, l; uniform float k, t, rise, h, gain; void main(){ float u = y/h; float edge = smoothstep(rise, rise-.05, u); if(edge*k < .01) discard;
    float f = pow(1.-abs(dot(normalize(n),normalize(v))), 1.7); float key = max(dot(normalize(n), normalize(vec3(-.4,.6,.7))), 0.); float scan = .80+.20*sin(y*150.-t*.22); float tear = step(.985, fract(sin(floor(y*26.)+floor(t*.09)*13.)*437.5));
    vec3 col = (c*(.10+.34*key) + mix(c,l,.5)*f*1.5)*scan + l*g*2.6 + l*smoothstep(.06,.0,abs(u-rise))*3.*step(rise,1.02); col += c*tear*.6; float a = clamp(.34+.5*f+.25*key+g, 0., .96)*smoothstep(-.02,.16,u);
    gl_FragColor = vec4(col*gain, a*edge*k); }`,
});

/** one baked AI figure of light; height 1 unit ≈ 1 robot metre, scaled up by the caller */
export class Giant {
  root = new THREE.Group(); mat: THREE.ShaderMaterial; private cone: THREE.ShaderMaterial; private hal: THREE.Sprite;
  constructor(id: "juniper" | "ledger" | "cinder", pose: Pose, scale: number) {
    const bot = new Robot(id); bot.pose(pose); bot.root.updateMatrixWorld(true);
    const b = new Bag(), C = new THREE.Color();
    bot.root.traverse((o) => { const m = o as THREE.Mesh; if (!m.isMesh || (o as unknown as THREE.Sprite).isSprite) return; const mm = m.material as THREE.MeshBasicMaterial; b.add(m.geometry, C.set("#fff"), { m: m.matrixWorld, glow: mm.isMeshBasicMaterial ? 1 : 0 }); });
    this.mat = holoMat(AI[id].main, AI[id].lite); const geo = b.geo(), pre = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ colorWrite: false })), fig = new THREE.Mesh(geo, this.mat); pre.renderOrder = 10; fig.renderOrder = 11; pre.frustumCulled = fig.frustumCulled = false; pre.name = "pre";
    const g = new THREE.Group(); g.scale.setScalar(scale); g.add(pre, fig); g.position.y = 12; this.root.add(g);
    this.cone = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { c: { value: new THREE.Color(AI[id].main) }, k: { value: 0 } }, vertexShader: `varying vec3 n, v; varying float y; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); n = normalize(normalMatrix*normal); v = normalize(-mv.xyz); y = uv.y; gl_Position = projectionMatrix*mv; }`, fragmentShader: `varying vec3 n, v; varying float y; uniform vec3 c; uniform float k; void main(){ float f = clamp(abs(dot(normalize(n),normalize(v))),0.,1.); gl_FragColor = vec4(c*k*f*f*pow(clamp(1.-y,0.,1.),1.6)*.55, 1.); }` });
    const H = scale * 2.1; const cn = new THREE.Mesh(new THREE.CylinderGeometry(scale * 0.62, 1.2, H, 40, 1, true), this.cone); cn.position.y = H / 2; cn.renderOrder = 9; cn.frustumCulled = false; this.root.add(cn);
    this.hal = halo(AI[id].main, scale * 3.6, 0); this.hal.position.y = 12 + scale * 1.1; this.hal.renderOrder = 8; this.root.add(this.hal);
  }
  /** k = brightness, rise 0–1.05 = how much of the figure is drawn, from the feet up */
  update(f: number, k: number, rise: number) {
    this.root.visible = k > 0.01 && rise > 0.01; const u = this.mat.uniforms; u.k.value = k; u.t.value = f; u.rise.value = rise; this.cone.uniforms.k.value = k * Math.min(1, rise * 2); this.hal.material.color.set(this.mat.uniforms.c.value as THREE.Color).multiplyScalar(0.16 * k * rise);
  }
}

let _ship: THREE.BufferGeometry | null = null;
/** the navy carrier, 330 m long, waterline at y = 0, bow towards +x */
export function carrierGeo() {
  if (_ship) return _ship;
    const b = new Bag(), w = "#ffffff", g = new THREE.BoxGeometry(330, 20, 42, 26, 3, 6), p = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i) / 165, y = p.getY(i), bow = Math.max(0, x - 0.45) / 0.55, low = y < 0 ? 0.5 : 1; p.setZ(i, p.getZ(i) * (1 - bow * bow * (y > 9 ? 0.45 : 0.97)) * (y < -9 ? 0.62 : low + (1 - low) * 0.5)); p.setX(i, p.getX(i) + bow * bow * (y > 0 ? 8 : -14)); } g.computeVertexNormals();
    b.add(g, w, { p: [0, 10, 0] }).add(unitBox(), w, { p: [-8, 20.6, 4], s: [318, 1.4, 62] }).add(unitBox(), w, { p: [96, 20.6, -2], s: [128, 1.4, 48] });
    b.add(unitBox(), w, { p: [-22, 29, 27], s: [44, 16, 11] }).add(unitBox(), w, { p: [-14, 40, 27], s: [26, 8, 9.5] }).add(unitBox(), w, { p: [-14, 45, 27], s: [32, 1.4, 13] }).add(cyl(0.9, 1.6, 26, 10), w, { p: [-20, 56, 27] }).add(unitBox(), w, { p: [-20, 58, 27], s: [2, 1, 16] }).add(unitBox(), w, { p: [-20, 63, 27], s: [2, 1, 11] }).add(ball(3, 12), w, { p: [-4, 48, 27] });
    for (let i = 0; i < 11; i++) { const x = -140 + i * 17 + (i > 6 ? 40 : 0), z = i % 2 ? -20 : -12; b.add(new THREE.ConeGeometry(1.7, 15, 8), w, { p: [x, 23.4, z], r: [0, 0, -Math.PI / 2] }).add(unitBox(), w, { p: [x - 2, 23.2, z], s: [4.6, 0.35, 12] }).add(unitBox(), w, { p: [x - 6.6, 25, z], r: [0, 0, 0.3], s: [2.6, 3, 0.4] }); }
    for (let i = 0; i < 24; i++) b.add(ball(0.55, 6), w, { p: [-160 + i * 14, 21.8, i % 2 ? -26 : 34], glow: 1 });
    return (_ship = b.geo());
}
/** the carrier drawn in light on the open sea: it will only be real on day 120 */
export class Carrier {
  root = new THREE.Group(); mat: THREE.ShaderMaterial; private lines: THREE.LineBasicMaterial;
  constructor() {
    const geo = carrierGeo(); this.mat = holoMat(PAL.cyan, "#B8F6FF"); this.mat.uniforms.h.value = 60; const pre = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ colorWrite: false })), m = new THREE.Mesh(geo, this.mat); pre.renderOrder = 10; m.renderOrder = 11; m.frustumCulled = pre.frustumCulled = false;
    this.lines = new THREE.LineBasicMaterial({ color: PAL.cyan, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }); const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 34), this.lines); e.renderOrder = 12; e.frustumCulled = false; this.root.add(pre, m, e);
  }
  update(f: number, k: number, rise: number) { this.root.visible = k > 0.01; this.mat.uniforms.k.value = k; this.mat.uniforms.t.value = f * 0.4; this.mat.uniforms.rise.value = rise; this.lines.opacity = 0.75 * k * Math.min(1, rise); this.root.position.y = 0.6 * Math.sin(f * 0.02); }
}
