/**
 * Cinder's level: a reactor cavern. Plasma column, one glowing rule on the wall, four soft freedoms on pedestals that shatter when named.
 * Local origin = Cinder's spot, floor y = 0. The coin chute enters the ceiling at CHUTE_IN; the flue leaves it at FLUE_OUT.
 */
import * as THREE from "three";
import { PAL } from "../palette";
import { canvasTex, col, glow, group, halo, matte, mesh, metal, mixc, paint, rbox, setGlow, shadows } from "./mats";
import { textGeo } from "./text3d";
import { makeDust } from "./exterior";
import { rnd } from "./anim";

type V3 = [number, number, number];
export const RH = 13;
export const CHUTE_IN: V3 = [0, RH, 5.5];
export const FLUE_OUT: V3 = [0, RH, 1.2];

/** solid 3D word that can burst: every triangle flies, spins down and burns out */
export class ShatterWord {
  mesh: THREE.Mesh; w: number; private u = { t: { value: 0 }, hot: { value: 0 } };
  constructor(text: string, size: number, face: string, side: string, readonly seed: number) {
    const { geo, w } = textGeo(text, size, 0.28); this.w = w;
    const g = geo.clone(), p = g.attributes.position as THREE.BufferAttribute, n = p.count, c = new Float32Array(n * 3), r = new Float32Array(n * 3);
    for (let i = 0; i < n; i += 3) { const cx = (p.getX(i) + p.getX(i + 1) + p.getX(i + 2)) / 3, cy = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3, cz = (p.getZ(i) + p.getZ(i + 1) + p.getZ(i + 2)) / 3, a = rnd(i + seed), b = rnd(i * 1.7 + seed), d = rnd(i * 2.3 + seed); for (let k = 0; k < 3; k++) { c.set([cx, cy, cz], (i + k) * 3); r.set([a, b, d], (i + k) * 3); } }
    g.setAttribute("ctr", new THREE.BufferAttribute(c, 3)); g.setAttribute("rn", new THREE.BufferAttribute(r, 3));
    const mk = (cl: string, e: number) => {
      const m = matte(cl, { emissive: col(cl, e), side: THREE.DoubleSide, roughness: 0.6 });
      m.onBeforeCompile = (s) => {
        s.uniforms.ut = this.u.t; s.uniforms.hot = this.u.hot;
        s.vertexShader = s.vertexShader.replace("#include <common>", `#include <common>\nattribute vec3 ctr, rn; uniform float ut; varying float vB;`).replace("#include <begin_vertex>", `float dl = rn.x*.34; float q = max(0., ut-dl); vB = q; vec3 lp = position-ctr; float an = q*(rn.y*9.-4.5); float cs = cos(an), sn = sin(an); lp = vec3(lp.x*cs-lp.y*sn, lp.x*sn+lp.y*cs, lp.z); lp.yz = mat2(cs,-sn,sn,cs)*lp.yz; float sh = clamp(1.-q*.75, 0., 1.); sh = q <= 0. ? 1. : sh; vec3 transformed = ctr + lp*sh + vec3((rn.x-.5)*2.4*q, (rn.y*2.1)*q - 2.6*q*q*(1.-rn.z*.85), (rn.z-.25)*2.6*q);`);
        s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nuniform float hot; varying float vB;`).replace("#include <opaque_fragment>", `outgoingLight = mix(outgoingLight, vec3(1.,.28,.0)*1.6, clamp(vB*2.6,0.,1.)*.85); outgoingLight += vec3(1.,.0,.4)*hot;\n#include <opaque_fragment>`);
      };
      return m;
    };
    this.mesh = new THREE.Mesh(g, [mk(face, 0.4), mk(side, 0.06)]); this.mesh.frustumCulled = false; this.mesh.castShadow = true;
  }
  /** t: seconds since the burst (0 = whole); hot 0–1 = heating up before it goes */
  set(t: number, hot: number) { this.u.t.value = t; this.u.hot.value = hot; this.mesh.visible = t < 1.75; }
}

export class Reactor {
  root = new THREE.Group(); words: ShatterWord[]; posts: THREE.Group[] = []; private lamps: THREE.MeshBasicMaterial[] = []; rule: THREE.Mesh[] = []; private ruleM: THREE.MeshStandardMaterial[] = [];
  private rings: THREE.Mesh[] = []; private plasma: THREE.ShaderMaterial; private core = new THREE.PointLight(PAL.orange, 0, 46, 1.35); private front = new THREE.PointLight("#FFD0B0", 0, 22, 1.5); private hemi = new THREE.HemisphereLight("#8A30FF", "#FF5A00", 0); private strips: THREE.MeshBasicMaterial[] = []; private lava: THREE.ShaderMaterial; private embers: THREE.Points; private underline = glow(PAL.orange, 0); private coreHalo = halo(PAL.orange, 13, 0.4);
  private bar: THREE.Mesh;
  readonly X = [-5.1, -1.75, 1.75, 5.25];
  constructor(at: V3) {
    const { root } = this, R = 17; root.position.set(...at);
    const dark = metal("#200A48"), lav = metal("#56209A", { roughness: 0.32 }), hot = paint(PAL.magenta), rock = new THREE.MeshStandardMaterial({ color: "#2A0A66", roughness: 0.75, metalness: 0.2, side: THREE.DoubleSide, envMapIntensity: 0.35 });
    // cavern shell with two round holes in the roof
    const cg = new THREE.CylinderGeometry(R, R, RH + 3, 80, 14, true), cp = cg.attributes.position as THREE.BufferAttribute; for (let i = 0; i < cp.count; i++) { const a = Math.atan2(cp.getX(i), cp.getZ(i)), k = 1 + 0.035 * Math.sin(a * 13) + 0.03 * Math.sin(cp.getY(i) * 1.7 + a * 5); cp.setX(i, cp.getX(i) * k); cp.setZ(i, cp.getZ(i) * k); } cg.computeVertexNormals(); root.add(mesh(cg, rock, [0, RH / 2 - 1.5, 0]));
    const cs = new THREE.Shape(); cs.absarc(0, 0, R + 1, 0, 6.2832, false); for (const [p, r] of [[CHUTE_IN, 1.2], [FLUE_OUT, 1.6]] as const) { const o = new THREE.Path(); o.absarc(p[0], p[2], r, 0, 6.2832, true); cs.holes.push(o); root.add(mesh(new THREE.TorusGeometry(r + 0.06, 0.12, 10, 56), lav, [p[0], RH - 0.05, p[2]], [Math.PI / 2, 0, 0]), mesh(new THREE.TorusGeometry(r + 0.02, 0.05, 8, 56), glow(p === CHUTE_IN ? PAL.orange : PAL.magenta, 2.4), [p[0], RH - 0.16, p[2]], [Math.PI / 2, 0, 0])); } root.add(mesh(new THREE.ShapeGeometry(cs, 64), rock, [0, RH, 0], [Math.PI / 2, 0, 0]));
    // roof: ribs and rings of light
    for (const [r, c] of [[4.6, PAL.orange], [8.4, PAL.purple], [12.4, PAL.magenta]] as const) { const g = glow(c, 1.4); this.strips.push(g); root.add(mesh(new THREE.TorusGeometry(r, 0.07, 8, 90), g, [0, RH - 0.3, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.TorusGeometry(r, 0.3, 8, 64), lav, [0, RH - 0.1, 0], [Math.PI / 2, 0, 0])); }
    for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283 + 0.26; root.add(mesh(rbox(0.5, 0.5, 12.6, 0.1), dark, [Math.sin(a) * 10.4, RH - 0.15, Math.cos(a) * 10.4], [0, a, 0]), mesh(rbox(0.07, 0.05, 11.8, 0.02), this.strips[i % 3], [Math.sin(a) * 10.4, RH - 0.42, Math.cos(a) * 10.4], [0, a, 0])); }
    // glowing melt around an octagonal deck
    this.lava = new THREE.ShaderMaterial({ uniforms: { t: { value: 0 }, k: { value: 1 } }, vertexShader: `varying vec2 q; void main(){ q = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`, fragmentShader: `varying vec2 q; uniform float t, k; float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); } float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); } void main(){ vec2 p = q*.55; float a = n(p+vec2(t*.1,0.))*.6 + n(p*2.3-vec2(0.,t*.16))*.4; float c = smoothstep(.34,.6,a); vec3 col = mix(vec3(1.,.36,.0)*1.5, vec3(.35,.0,.22), c); col = mix(col, vec3(1.,.0,.4)*1.1, smoothstep(.2,.0,abs(a-.42))*.5); gl_FragColor = vec4(col*k, 1.); }` });
    root.add(mesh(new THREE.CircleGeometry(R, 64), this.lava, [0, -1.3, 0], [-Math.PI / 2, 0, 0]));
    const deck = new THREE.MeshStandardMaterial({ color: "#2A0A5A", roughness: 0.34, metalness: 0.6, envMapIntensity: 0.7 });
    root.add(mesh(new THREE.CylinderGeometry(9.4, 9.8, 0.5, 8), deck, [0, -0.25, 2.2], [0, Math.PI / 8, 0]), mesh(new THREE.TorusGeometry(9.4, 0.06, 8, 8), glow(PAL.orange, 2.2), [0, 0.02, 2.2], [Math.PI / 2, 0, Math.PI / 8]));
    const st = new THREE.InstancedMesh(rbox(0.05, 0.012, 1.5, 0.004), glow(PAL.magenta, 1.2), 40), m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(); for (let i = 0; i < 40; i++) { const a = (i / 40) * 6.283; q4.setFromAxisAngle(new THREE.Vector3(0, 1, 0), a); m4.compose(new THREE.Vector3(Math.sin(a) * 2.9, 0.012, Math.cos(a) * 2.9), q4, new THREE.Vector3(1, 1, i % 2 ? 0.6 : 1)); st.setMatrixAt(i, m4); } root.add(st);
    root.add(mesh(new THREE.CylinderGeometry(1.25, 1.55, 0.4, 6), lav, [0, 0.2, 0]), mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.06, 6), hot, [0, 0.42, 0]), mesh(new THREE.TorusGeometry(1.27, 0.03, 8, 6), glow(PAL.orange, 2.4), [0, 0.41, 0], [Math.PI / 2, 0, Math.PI / 6]));
    // plasma column + rings
    this.plasma = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { t: { value: 0 }, k: { value: 1 } }, vertexShader: `varying vec3 n; varying vec3 v; varying vec2 u; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); n = normalize(normalMatrix*normal); v = normalize(-mv.xyz); u = uv; gl_Position = projectionMatrix*mv; }`, fragmentShader: `varying vec3 n; varying vec3 v; varying vec2 u; uniform float t, k; void main(){ float f = abs(dot(normalize(n),normalize(v))); float a = sin(u.x*25.13+u.y*18.-t*3.)*.5+.5; float b = sin(u.x*12.56-u.y*34.-t*4.3)*.5+.5; vec3 c = mix(vec3(1.,.16,.0), vec3(1.,.5,.06), a*b); gl_FragColor = vec4(c*k*(pow(f,2.2)*1.35 + a*b*.35*f), 1.); }` });
    root.add(mesh(new THREE.CylinderGeometry(0.85, 0.85, RH + 2, 48, 1, true), this.plasma, [0, RH / 2 - 1, -5.6]), mesh(new THREE.CylinderGeometry(1.9, 2.4, 1.0, 10), dark, [0, 0, -5.6]), mesh(new THREE.CylinderGeometry(2.4, 1.9, 1.2, 10), dark, [0, RH - 0.6, -5.6])); this.coreHalo.position.set(0, 4.5, -5.4); root.add(this.coreHalo);
    for (let i = 0; i < 4; i++) { const r = mesh(new THREE.TorusGeometry(1.5 + (i % 2) * 0.35, 0.13, 10, 48), i % 2 ? lav : hot, [0, [1.5, 3.3, 9.7, 11.6][i], -5.6], [Math.PI / 2, 0, 0]); this.rings.push(r); root.add(r); }
    // ribs, conduits
    for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283 + 0.2, x = Math.sin(a), z = Math.cos(a), g = glow(i % 2 ? PAL.magenta : PAL.orange, 1.6); this.strips.push(g); root.add(mesh(rbox(1.3, RH + 1, 1.0, 0.2), i % 2 ? dark : lav, [x * (R - 1.1), RH / 2, z * (R - 1.1)], [0, a, 0]), mesh(rbox(0.12, RH - 2, 0.06, 0.03), g, [x * (R - 1.64), RH / 2, z * (R - 1.64)], [0, a, 0])); }
    // the one rule, word by word
    const L: [string[], number, number][] = [[["NO", "HUMAN", "MAY", "DIE"], 1.12, 7.1], [["FROM", "LACK", "OF", "OXYGEN"], 0.98, 5.15]];
    for (const [ws, size, y] of L) { const gs = ws.map((w) => textGeo(w, size, 0.3)), gap = size * 0.42, tot = gs.reduce((s, g) => s + g.w, 0) + gap * (gs.length - 1); let x = -tot / 2; gs.forEach((g, i) => { const hotW = ws[i] === "OXYGEN" || ws[i] === "NO", m = matte(hotW ? PAL.orange : PAL.pink, { emissive: col(hotW ? PAL.orange : PAL.pink, 0.75), roughness: 0.7 }); this.ruleM.push(m); const o = new THREE.Mesh(g.geo, [m, paint("#4A0E9E")]); o.position.set(x + g.w / 2, y, -3.3); o.userData.y = y; x += g.w + gap; this.rule.push(o); root.add(o); }); }
    this.bar = mesh(rbox(13.4, 0.09, 0.12, 0.04), this.underline, [0, 4.62, -3.3]); root.add(this.bar);
    // everything else, on pedestals
    this.words = [["PRIVACY", PAL.cyan], ["VOTES", PAL.lime], ["COMFORT", PAL.azure], ["FREEDOM", PAL.white]].map(([t, c], i) => new ShatterWord(t, 0.56, c, "#3A0E9E", i * 100 + 7));
    this.words.forEach((w, i) => { const g = new THREE.Group(), lm = glow([PAL.cyan, PAL.lime, PAL.azure, PAL.white][i], 2); this.lamps.push(lm); g.add(mesh(rbox(3.1, 0.22, 0.95, 0.08), lav, [0, 0.95, 0]), mesh(rbox(2.5, 0.95, 0.6, 0.1), dark, [0, 0.45, 0]), mesh(rbox(2.9, 0.04, 0.03, 0.01), lm, [0, 0.95, 0.485])); w.mesh.position.set(0, 1.09, 0); g.add(w.mesh); this.posts.push(g); root.add(g); });
    this.embers = makeDust(380, [22, 14, 18], [0, 6, 0], PAL.orange, 0.12, 41); root.add(this.embers);
    this.core.position.set(0, 5, -3.6); this.front.position.set(1.5, 5.5, 7); root.add(this.core, this.front, this.hemi); shadows(root, false, true); void canvasTex; void mixc;
  }
  update(f: number, p: { room: number; rule: number[]; line: number; rise: number[]; burst: number[]; heat: number[]; flare: number }) {
    const t = f / 60, k = p.room; this.plasma.uniforms.t.value = t; this.plasma.uniforms.k.value = k * (0.5 + 0.08 * Math.sin(f * 0.23) + p.flare * 0.9); this.lava.uniforms.t.value = t; this.lava.uniforms.k.value = k * (0.72 + 0.4 * p.flare);
    this.core.intensity = k * (80 + 150 * p.flare); this.front.intensity = 16 * k; this.hemi.intensity = 0.26 * k; (this.coreHalo.material as THREE.SpriteMaterial).color.copy(col(PAL.orange, 0.16 * k * (1 + p.flare)));
    this.strips.forEach((m, i) => setGlow(m, i === 2 ? PAL.magenta : i % 2 ? PAL.purple : PAL.orange, k * (1.2 + 0.4 * Math.sin(f * 0.05 + i)))); this.rings.forEach((r, i) => { r.rotation.set(Math.PI / 2 + 0.16 * Math.sin(t * 0.8 + i), 0.16 * Math.cos(t * 0.7 + i * 2), 0); });
    this.rule.forEach((o, i) => { const q = p.rule[i]; o.visible = q > 0.01; o.scale.setScalar(Math.max(0.001, 0.5 + 0.5 * q)); o.position.z = -3.3 + (1 - Math.min(1, q)) * 3; this.ruleM[i].emissiveIntensity = 1 + p.flare * 0.8; }); setGlow(this.underline, PAL.orange, 2.6); this.bar.visible = p.line > 0.01; this.bar.scale.x = Math.max(0.01, p.line);
    this.posts.forEach((g, i) => { const r = p.rise[i]; g.visible = r > 0.01; g.position.set(this.X[i], (r - 1) * 2.6, 3.2); this.words[i].set(Math.max(0, (f - p.burst[i]) / 60), p.heat[i]); setGlow(this.lamps[i], [PAL.cyan, PAL.lime, PAL.azure, PAL.white][i], f > p.burst[i] ? 0.05 : 1.8); });
    const ep = this.embers.geometry.attributes.position as THREE.BufferAttribute; for (let i = 0; i < ep.count; i++) ep.setY(i, (((rnd(i + 1041) + f * (0.0012 + 0.002 * rnd(i + 7)) * (1 + p.flare * 0)) % 1) - 0.5) * 14); ep.needsUpdate = true; (this.embers.material as THREE.PointsMaterial).color.copy(col(PAL.orange, 1.3 * k));
  }
}

/** straight vent: camera rides +Y from 0 to LEN. The same vent serves both ends, so its other end can open anywhere on Mars. */
export class Flue {
  root = new THREE.Group(); static readonly LEN = 64; private rings: THREE.InstancedMesh; private N = 22; private sparks: THREE.Points; private mouth = glow(PAL.azure, 1);
  constructor(r = 1.5) {
    const L = Flue.LEN, wall = metal("#4A1280", { side: THREE.BackSide, roughness: 0.5, metalness: 0.4, envMapIntensity: 0.45 });
    this.root.add(mesh(new THREE.CylinderGeometry(r, r, L, 28, 1, true), wall, [0, L / 2, 0]));
    this.rings = new THREE.InstancedMesh(new THREE.TorusGeometry(r - 0.06, 0.05, 8, 48), glow("#FFFFFF", 1), this.N); const rib = new THREE.InstancedMesh(new THREE.TorusGeometry(r, 0.13, 8, 36), metal("#6A22B0"), this.N * 2), m4 = new THREE.Matrix4(), q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI / 2), one = new THREE.Vector3(1, 1, 1);
    for (let i = 0; i < this.N * 2; i++) { m4.compose(new THREE.Vector3(0, ((i + 0.5) / (this.N * 2)) * L, 0), q, one); rib.setMatrixAt(i, m4); if (i < this.N) { m4.compose(new THREE.Vector3(0, ((i + 0.5) / this.N) * L, 0), q, one); this.rings.setMatrixAt(i, m4); this.rings.setColorAt(i, new THREE.Color(1, 1, 1)); } }
    this.rings.frustumCulled = rib.frustumCulled = false; this.root.add(this.rings, rib, mesh(new THREE.CylinderGeometry(r + 0.25, r + 0.4, 3.4, 36, 1, true), metal("#4A22B0", { side: THREE.DoubleSide }), [0, L - 1.7, 0]), mesh(new THREE.TorusGeometry(r + 0.12, 0.2, 12, 48), paint(PAL.orange), [0, L, 0], [Math.PI / 2, 0, 0]));
    this.sparks = makeDust(220, [2.2, L, 2.2], [0, L / 2, 0], PAL.orange, 0.09, 77); this.root.add(this.sparks); void this.mouth;
  }
  /** aim local +Y along d with its base at b, rolled the way the camera's up vector falls */
  place(base: THREE.Vector3, d: THREE.Vector3) { const y = d.clone().normalize(), up = new THREE.Vector3(0, 1, 0), z = up.clone().sub(y.clone().multiplyScalar(up.dot(y))).normalize(), x = y.clone().cross(z); this.root.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, z)); this.root.position.copy(base); }
  update(s: number, f: number) { const c = new THREE.Color(); for (let i = 0; i < this.N; i++) { const y = ((i + 0.5) / this.N) * Flue.LEN, k = y / Flue.LEN; c.copy(k < 0.5 ? mixc(PAL.orange, PAL.magenta, k * 2) : mixc(PAL.magenta, PAL.purple, k * 2 - 1)).multiplyScalar(0.3 + 1.5 * Math.exp(-(((y - s - 9) / 12) ** 2))); this.rings.setColorAt(i, c); } this.rings.instanceColor!.needsUpdate = true; const p = this.sparks.geometry.attributes.position as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) p.setY(i, (((rnd(i + 1077) + f * 0.019) % 1) - 0.5) * Flue.LEN); p.needsUpdate = true; }
}
void group;
