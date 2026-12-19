/** The stone road under the sea, and what is left on the other side of the water. */
import * as THREE from "three";
import { rnd } from "../../mars-air/three/anim";
import { canvasTex, fbm, glow, halo, noise, setGlow, softTex } from "../../mars-air/three/mats";
import { PAL } from "../palette";
import { Bag, ball, cyl, gable, unitBox, type V3 } from "./bag";
import { groundBump, roadAt, roadY, st } from "./terrain";
import { place } from "./town";

// ── causeway ────────────────────────────────────────────────────────────────
export class Causeway {
  root = new THREE.Group();
  wet: THREE.MeshPhysicalMaterial;
  private lamps: THREE.MeshBasicMaterial;
  constructor(x: number) {
    this.root.position.x = x;
    const n = 260, W = [-13, -7.2, -4.7, -4.4, 0, 4.4, 4.7, 7.2, 13], Y = [-7, -2.4, 0.32, 0.02, 0.1, 0.02, 0.32, -2.4, -7], pos: number[] = [], uv: number[] = [], idx: number[] = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n, p = roadAt(u), t = roadAt(Math.min(1, u + 0.002)).sub(roadAt(Math.max(0, u - 0.002))).normalize(), y = roadY(u);
      W.forEach((w, k) => { const j = k < 2 || k > 6 ? (rnd(i * 7 + k) - 0.5) * 1.6 : 0; pos.push(p.x - t.z * (w + j), y + Y[k] + j * 0.35, p.z + t.x * (w + j)); uv.push(w / 9, (u * 640) / 9); });
    }
    for (let i = 0; i < n; i++) for (let k = 0; k < W.length - 1; k++) { const a = i * W.length + k, b = a + 1, c = a + W.length, d = c + 1; idx.push(a, c, b, b, c, d); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const cobble = (c: boolean) => {
      const t = canvasTex(512, 512, (x) => {
        x.fillStyle = c ? "#2A1A78" : "#000"; x.fillRect(0, 0, 512, 512);
        for (let r = 0; r < 12; r++) { let px = 0; while (px < 512) { const s = rnd(r * 7 + px * 3.3), w = Math.min(46 + rnd(r * 31 + px) * 44, 512 - px); x.fillStyle = c ? ["#6A58D8", "#7A4AC8", "#5448C0", "#8A60D0", "#4A3CB0"][Math.floor(s * 5)] : `rgb(${150 + s * 100},${150 + s * 100},${150 + s * 100})`; x.beginPath(); x.roundRect(px + 2, r * 42.67 + 2, Math.max(4, w - 5), 38, 11); x.fill(); px += w; } }
      }, c);
      t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
    };
    this.wet = new THREE.MeshPhysicalMaterial({ map: cobble(true), bumpMap: cobble(false), bumpScale: 3.2, roughness: 0.62, clearcoat: 0.35, clearcoatRoughness: 0.45, envMapIntensity: 0.55, side: THREE.DoubleSide });
    const m = new THREE.Mesh(g, this.wet); m.receiveShadow = true; this.root.add(m);
    const b = new Bag(), L = new Bag();
    for (let i = 2; i < 42; i++) {
      const u = i / 43, p = roadAt(u), q = roadAt(u + 0.002).sub(p).normalize(), y = roadY(u);
      for (const s of [-1, 1]) if (i % 2 === 0 || s > 0) {
        const x2 = p.x - q.z * 5.6 * s, z2 = p.z + q.x * 5.6 * s;
        b.add(cyl(0.13, 0.17, 7.4, 7), "#E8ECFF", { p: [x2, y + 1.2, z2], r: [0, 0, (rnd(i + s) - 0.5) * 0.12] }).add(cyl(0.15, 0.15, 0.7, 7), "#D81E7A", { p: [x2, y + 4.2, z2] });
        if (i % 4 === 0 && s > 0) L.add(ball(0.22, 8), "#fff", { p: [x2, y + 5.1, z2] });
      }
      for (let r = 0; r < 5; r++) { const s = rnd(i * 5 + r) > 0.5 ? 1 : -1, d = 7 + rnd(i * 9 + r) * 4, k = 0.5 + rnd(i * 3 + r) * 1.1, v = u + rnd(i + r * 7) / 43, pp = roadAt(v); b.add(new THREE.DodecahedronGeometry(1, 0), ["#4B2AA8", "#3A1E80", "#5A3AC0"][r % 3], { p: [pp.x - q.z * d * s, roadY(v) - 1.6 - (d - 7) * 0.5, pp.z + q.x * d * s], r: [i, r, i * r], s: [k * 1.3, k, k] }); }
    }
    { // refuge hut on stilts, halfway: tidal roads really have these
      const p = roadAt(0.52), q = roadAt(0.522).sub(p).normalize(), m4 = place([p.x - q.z * 9, -1.4, p.z + q.x * 9], Math.atan2(q.x, q.z)), wh = "#E8ECFF";
      for (const [x, z] of [[-1.6, -1.6], [1.6, -1.6], [-1.6, 1.6], [1.6, 1.6]]) b.add(cyl(0.16, 0.2, 8, 8), wh, { m: m4, p: [x, 2, z] });
      b.add(unitBox(), "#F4F6FF", { m: m4, p: [0, 7.2, 0], s: [4, 2.8, 4] }).add(gable(), "#D81E7A", { m: m4, p: [0, 8.5, 0], s: [5, 1.8, 5] }); for (let i = 0; i < 9; i++) b.add(unitBox(), wh, { m: m4, p: [-2.6 - i * 0.35, 5.6 - i * 0.65, 0], s: [0.5, 0.12, 1.4] });
      L.add(unitBox(), "#fff", { m: m4, p: [-2.03, 7.4, 0], s: [0.08, 0.9, 1] });
    }
    const s = new THREE.Mesh(b.geo(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.7, envMapIntensity: 0.5 })); s.castShadow = s.receiveShadow = true;
    this.lamps = glow(PAL.sun, 2.6); this.root.add(s, new THREE.Mesh(L.geo(), this.lamps));
  }
  update(f: number) { setGlow(this.lamps, PAL.sun, 2.2 + 0.4 * Math.sin(f * 0.11)); }
}

// ── the mainland ────────────────────────────────────────────────────────────
export const shoreY = (x: number, z: number) => {
  const k = st(-690, -728, z + 8 * (noise(x * 0.02, 4) - 0.5));
  return -4 + 7.4 * k + (fbm(x * 0.02, z * 0.03, 3) - 0.4) * 3 * k + 30 * st(-760, -1000, z) * fbm(x * 0.004 + 3, z * 0.004, 3);
};
export class Mainland {
  root = new THREE.Group();
  fires: V3[] = [];
  private f = { value: 0 }; private mist: THREE.Sprite[] = [];
  private fire: THREE.ShaderMaterial; private smoke: THREE.ShaderMaterial; private halos: THREE.Sprite[] = [];
  constructor() {
    const g = new THREE.PlaneGeometry(4200, 420, 300, 34); g.rotateX(-Math.PI / 2); g.translate(0, 0, -880);
    const p = g.attributes.position as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) p.setY(i, shoreY(p.getX(i), p.getZ(i))); g.computeVertexNormals();
    const land = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: "#3A1C86", roughness: 0.85, bumpMap: groundBump(), bumpScale: 2, envMapIntensity: 0.35 })); land.receiveShadow = true; this.root.add(land);
    const b = new Bag(), w = new Bag(), A = new THREE.Color("#1C0E62"), B = new THREE.Color("#4A1488");
    for (let i = 0; i < 560; i++) {
      const c = [-1050, -620, -330, 60, 420, 900, 1330][i % 7], x = c + (rnd(i * 1.1) + rnd(i * 2.3) - 1) * 270, z = -800 - rnd(i * 3.1) * 230, near = Math.exp(-(((x - c) / 150) ** 2)), h = (10 + Math.pow(rnd(i * 4.7), 2.2) * 92 * (0.3 + near)) * (z < -850 ? 1 : 0.5);
      if (Math.abs(((x + 170 + 2800) % 560) - 280) > 254 && z > -840) continue; // keep the roads open
      const wd = 9 + rnd(i * 5.9) * 15, m = place([x, shoreY(x, z), z], (rnd(i) - 0.5) * 0.5), tone = A.clone().lerp(B, rnd(i * 8.3)), lean = rnd(i * 7.7) > 0.86 ? (rnd(i * 2.1) - 0.5) * 0.5 : 0;
      b.add(unitBox(), tone, { m, p: [0, h / 2 - 2, 0], r: [0, 0, lean], s: [wd, h, wd * 0.8] });
      if (h > 24) for (let k = 0; k < 4; k++) b.add(unitBox(), tone, { m, p: [(k - 1.5) * wd * 0.25 - Math.sin(lean) * h * 0.5, h - 2 + rnd(i * 3 + k) * 5, (rnd(i + k) - 0.5) * wd * 0.4], r: [0, 0, lean], s: [wd * 0.2, 3 + rnd(i + k * 5) * 10, wd * 0.3] }); // broken crowns
      for (let k = 0; k < h / 9; k++) if (rnd(i * 17 + k) > 0.7) w.add(unitBox(), "#fff", { m, p: [(rnd(i + k * 3) - 0.5) * wd * 0.7, 4 + k * 8 * rnd(k + i), wd * 0.4 + 0.1], s: [1.3, 1.5, 0.3], seed: rnd(i * 5 + k) });
    }
    const ruin = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, envMapIntensity: 0.4 });
    // dead offices: rows of dark panes, torn floors, a few rooms still burning
    ruin.onBeforeCompile = (s) => {
      s.uniforms.uF = this.f; s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 wP; varying vec3 wN;").replace("#include <begin_vertex>", "vec3 transformed = position; wP = position; wN = normal;");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 wP; varying vec3 wN; uniform float uF; float hh(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }")
        .replace("#include <emissivemap_fragment>", `{ float side = step(abs(wN.y), .5); vec2 q = vec2(dot(wP.xz, normalize(vec2(-wN.z, wN.x)+1e-4)), wP.y); vec2 c = floor(q/vec2(2.1,3.3)), g = fract(q/vec2(2.1,3.3)); float aa = clamp(1.6 - length(fwidth(q))*.9, 0., 1.); float pane = smoothstep(.14,.2,g.x)*smoothstep(.86,.8,g.x)*smoothstep(.2,.27,g.y)*smoothstep(.86,.8,g.y)*side; float r = hh(c+floor(wP.xz/40.)); float gone = step(.80, hh(floor(c/vec2(3.,2.))+7.));
          diffuseColor.rgb *= mix(1., mix(.30,.12,gone), pane*aa); diffuseColor.rgb *= 1. - .35*side*step(.93, fract(wP.y/3.3)); float on = step(.972, r); float fl = .6+.4*sin(uF*(.07+.1*r*9.)+r*300.); totalEmissiveRadiance += mix(vec3(1.,.12,.10), vec3(1.,.46,.03), fract(r*91.))*pane*on*fl*2.2; totalEmissiveRadiance += vec3(.55,.06,.10)*exp(-max(wP.y-3.,0.)*.055)*.16; }`);
    };
    this.root.add(new THREE.Mesh(b.geo(), ruin));
    this.fire = new THREE.ShaderMaterial({
      uniforms: { t: { value: 0 }, k: { value: 1 } },
      vertexShader: `attribute vec4 aX; varying float s; void main(){ s = aX.w; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `varying float s; uniform float t, k; void main(){ float f = .55+.45*sin(t*(.09+.12*s)+s*80.)*sin(t*.041+s*33.); gl_FragColor = vec4(mix(vec3(1.,.10,.16), vec3(1.,.48,.02), fract(s*9.))*(1.1+2.2*f)*k, 1.); }`,
    });
    this.root.add(new THREE.Mesh(w.geo(), this.fire));
    const tex = canvasTex(128, 256, (x) => {
      const im = x.createImageData(128, 256);
      for (let j = 0; j < 256; j++) for (let i = 0; i < 128; i++) { const u = (i / 128 - 0.5) * 2, v = 1 - j / 256, c = (fbm(i * 0.03 + v * 2, j * 0.028, 4) - 0.5) * 1.1, a = Math.max(0, 1 - Math.abs(u + c * v) / (0.22 + v * 0.7)) * Math.min(1, v * 6) * Math.pow(1 - v, 0.7), k = (j * 128 + i) * 4; im.data[k] = im.data[k + 1] = im.data[k + 2] = 255; im.data[k + 3] = 255 * Math.min(1, a * 1.1 * (0.45 + fbm(i * 0.07, j * 0.06, 3))); }
      x.putImageData(im, 0, 0);
    }, false);
    this.smoke = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { m: { value: tex }, t: { value: 0 }, n: { value: 0 } },
      vertexShader: `varying vec2 q; varying float s; void main(){ q = uv; vec4 c = instanceMatrix*vec4(0.,0.,0.,1.); s = fract(c.x*.013); vec2 sc = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz)); vec4 mv = modelViewMatrix*c; mv.xy += position.xy*sc + vec2(0.,sc.y*.5); gl_Position = projectionMatrix*mv; }`,
      fragmentShader: `varying vec2 q; varying float s; uniform sampler2D m; uniform float t, n; void main(){ float w = .05*sin(q.y*7.-t*.016+s*9.)*q.y; float a = texture2D(m, vec2(clamp(q.x+w,0.,1.), q.y)).a; vec3 c = mix(vec3(1.,.20,.06)*1.3, mix(vec3(.13,.0,.30),vec3(.03,.01,.14),n), smoothstep(.0,.34,q.y)); gl_FragColor = vec4(c, a*.86); }`,
    });
    const sm = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), this.smoke, 15), m4 = new THREE.Matrix4(); sm.frustumCulled = false; sm.renderOrder = 2;
    for (let i = 0; i < 15; i++) {
      const x = [-1300, -1130, -1060, -800, -650, -600, -410, -300, 20, 90, 380, 470, 830, 960, 1340][i], z = -860 - rnd(i * 4) * 140, h = 170 + Math.pow(rnd(i * 5), 1.5) * 420; m4.makeScale(h * (0.55 + 0.35 * rnd(i * 8)), h, 1); m4.setPosition(x, 8, z); sm.setMatrixAt(i, m4);
      const q = halo(i % 3 ? "#FF5A10" : "#FF1060", 120, 0.55); q.position.set(x, 18, z + 26); this.root.add(q); this.halos.push(q); this.fires.push([x, 16, z + 40]);
    }
    this.root.add(sm);
    for (let i = 0; i < 46; i++) { // low mist along the shore and the road heads
      const at = i % 2 ? -1010 + (rnd(i * 3.3) - 0.5) * 190 : -900 + rnd(i * 2.2) * 900, m = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex(), color: i % 3 ? "#5A30C8" : "#B02A90", transparent: true, opacity: 0.2, depthWrite: false, fog: false })); m.position.set(at, 4.5 + rnd(i) * 3, -712 - rnd(i * 5.5) * 90); m.scale.set(46 + rnd(i * 7) * 60, 8 + rnd(i * 9) * 9, 1); m.renderOrder = 3; this.root.add(m); this.mist.push(m);
    }
  }
  update(f: number, k = 1, night = 0) {
    this.f.value = f; this.mist.forEach((m, i) => { m.center.set(0.5 + 0.12 * Math.sin(f * 0.004 + i * 1.7), 0.5); m.material.opacity = 0.17 + 0.07 * Math.sin(f * 0.011 + i * 2.3); });
    this.fire.uniforms.t.value = f; this.fire.uniforms.k.value = k; this.smoke.uniforms.t.value = f; this.smoke.uniforms.n.value = night;
    this.halos.forEach((h, i) => h.material.color.set(i % 3 ? "#FF5A10" : "#FF1060").multiplyScalar(k * (0.42 + 0.13 * Math.sin(f * 0.13 + i * 2.1) + 0.07 * Math.sin(f * 0.31 + i))));
  }
}
