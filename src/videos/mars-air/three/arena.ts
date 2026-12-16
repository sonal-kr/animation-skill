/**
 * The game arena: a round machine floating in space where every turn of the simulation is played.
 *   floor = a clock of eight turn tiles · three Mars globes · three AI lifts · the referee · the 1–100 track with a true d100.
 * Local origin = floor centre, y up, audience at +z. Reused by every later "roll" in the video.
 */
import * as THREE from "three";
import { AI, PAL, type AiId } from "../palette";
import { canvasTex, col, FONT, fresnel, glow, group, halo, label, matte, mesh, metal, mixc, paint, rbox, setGlow, shadows, tube } from "./mats";
import { crowd } from "./colonist";
import { text3 } from "./text3d";
import { rnd } from "./anim";

type V3 = [number, number, number];
const IDS: AiId[] = ["juniper", "cinder", "ledger"];
export const LIFT: Record<AiId, V3> = { juniper: [-6.2, 0, -2.4], cinder: [0, 0, -4.4], ledger: [6.2, 0, -2.4] };

// ── space ───────────────────────────────────────────────────────────────────
export const NOISE = `float h3(vec3 p){ return fract(sin(dot(p, vec3(12.9898,78.233,37.719)))*43758.5453); }
  float n3(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
  float fb(vec3 p){ float a=.5,s=0.; for(int i=0;i<5;i++){ s+=a*n3(p); p=p*2.03+7.1; a*=.5; } return s; }`;
/** nebula baked once into a texture, crisp stars on top */
export function makeSpace(r: THREE.WebGLRenderer) {
  const rt = new THREE.WebGLRenderTarget(2048, 1024, { type: THREE.HalfFloatType }), sc = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ depthTest: false, vertexShader: `varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy,0.,1.); }`, fragmentShader: `varying vec2 u; ${NOISE}
    void main(){ float a = (u.x-.5)*6.28318, e = (u.y-.5)*3.14159; vec3 d = vec3(sin(a)*cos(e), sin(e), -cos(a)*cos(e)); float w = fb(d*2.1+3.); float n = fb(d*2.6+w*2.2); float m = fb(d*4.4-w*1.6+9.);
      vec3 c = vec3(.012,.0,.07); float band = exp(-pow((e-.28*sin(a*1.)-.12)*1.7, 2.));
      c += vec3(.20,.0,.62)*smoothstep(.36,.78,n)*(.35+band); c += vec3(1.,.0,.42)*pow(smoothstep(.42,.86,m),1.6)*band*.62; c += vec3(.0,.34,1.)*pow(smoothstep(.46,.9,fb(d*3.1+21.)),1.5)*(.35+.6*band)*.6; c += vec3(1.,.4,.0)*pow(smoothstep(.56,.92,m*n*1.9),2.)*band*.5;
      gl_FragColor = vec4(c,1.); }` }));
  sc.add(q); r.setRenderTarget(rt); r.render(sc, cam); r.setRenderTarget(null);
  const sky = new THREE.Mesh(new THREE.SphereGeometry(600, 48, 32), new THREE.MeshBasicMaterial({ map: rt.texture, side: THREE.BackSide, fog: false, toneMapped: false, depthWrite: false })); sky.scale.x = -1; sky.renderOrder = -10;
  const g = new THREE.BufferGeometry(), N = 2600, p = new Float32Array(N * 3), c = new Float32Array(N * 3); for (let i = 0; i < N; i++) { const z = rnd(i) * 2 - 1, a = rnd(i + 9000) * 6.283, s = Math.sqrt(1 - z * z); p.set([Math.cos(a) * s * 560, z * 560, Math.sin(a) * s * 560], i * 3); const o = new THREE.Color([PAL.white, PAL.cyan, PAL.white, "#FF9AE0"][i % 4]).multiplyScalar(0.35 + 2.2 * rnd(i + 5) ** 6); c.set([o.r, o.g, o.b], i * 3); }
  g.setAttribute("position", new THREE.BufferAttribute(p, 3)); g.setAttribute("color", new THREE.BufferAttribute(c, 3));
  const st = new THREE.Points(g, new THREE.PointsMaterial({ size: 2.1, sizeAttenuation: false, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false, map: (halo(PAL.white, 1).material as THREE.SpriteMaterial).map }));
  const g0 = group(sky, st); g0.userData.sky = sky.material; return g0;
}

// ── a whole Mars you could hold ─────────────────────────────────────────────
export class Globe {
  root = new THREE.Group(); ball: THREE.Mesh; private u; private air: THREE.ShaderMaterial; private ring = glow(PAL.cyan, 2); private base = new THREE.Group(); private city: THREE.Points; readonly R = 2.1;
  constructor(readonly tint: string, seed: number) {
    const R = this.R; this.u = { l: { value: new THREE.Vector3(-0.55, 0.5, 0.67).normalize() }, storm: { value: 0 }, t: { value: 0 }, k: { value: 1 }, sd: { value: 4 } };
    this.ball = new THREE.Mesh(new THREE.SphereGeometry(R, 72, 48), new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: `varying vec3 p; varying vec3 n; varying vec3 v; void main(){ p = normalize(position); n = normalize(mat3(modelMatrix)*normal); vec4 w = modelMatrix*vec4(position,1.); v = normalize(cameraPosition-w.xyz); gl_Position = projectionMatrix*viewMatrix*w; }`, fragmentShader: `varying vec3 p; varying vec3 n; varying vec3 v; uniform vec3 l; uniform float storm, t, k, sd; ${NOISE}
      void main(){ vec3 q = p*2.2+sd; float a = fb(q), b = fb(q*2.7+a*1.5), ht = a*.6+b*.4; vec3 c = mix(vec3(.42,.0,.36), vec3(1.,.30,.02), smoothstep(.34,.60,ht)); c = mix(c, vec3(1.,.52,.10), smoothstep(.56,.74,b)); c = mix(c, vec3(.28,.0,.50), smoothstep(.47,.36,a)*.65);
        float cr = abs(p.y*.9+.12*sin(p.x*5.)+.06*fb(q*5.)-.03); c = mix(c, vec3(.22,.0,.34), smoothstep(.05,.0,cr)*smoothstep(-.1,.5,p.x)*.8); c = mix(c, vec3(.75,1.,1.), smoothstep(.86,.91,p.y+.06*b)); c = mix(c, vec3(.75,1.,1.), smoothstep(.91,.95,-p.y+.05*b));
        float g = fb(q*5.3+2.) - fb((q+l*.06)*5.3+2.); float d = clamp(dot(n,l)+g*1.1, 0., 1.); vec3 o = c*(d*1.25+.07) + c*vec3(.25,.05,.6)*.28; float f = pow(1.-max(dot(n,v),0.), 3.); o += vec3(.1,.35,1.)*f*.5;
        if (storm > .001) { float s = fb(p*3.4+vec3(t*.12,0.,t*.05)+fb(p*6.+t*.1)); float m = smoothstep(1.-storm*1.05, 1.15-storm*.9, s+.35*storm); vec3 dc = mix(vec3(.34,.05,.16), vec3(1.,.55,.10), smoothstep(.3,.72,fb(p*vec3(3.,9.,3.)+vec3(t*.5,s*2.,t*.2)))); o = mix(o, dc*(d*1.1+.22), m); } gl_FragColor = vec4(o*k,1.); }` }));
    this.air = fresnel(tint, 1.5, 3.1, 0); const sh = new THREE.Mesh(new THREE.SphereGeometry(R * 1.07, 48, 32), this.air);
    // one tiny colony on the near side
    const N = 60, g = new THREE.BufferGeometry(), p = new Float32Array(N * 3); for (let i = 0; i < N; i++) { const a = 1.35 + (rnd(i + seed) - 0.5) * 0.16, e = 0.12 + (rnd(i + seed + 50) - 0.5) * 0.14; p.set([Math.cos(a) * Math.cos(e) * R * 1.004, Math.sin(e) * R * 1.004, Math.sin(a) * Math.cos(e) * R * 1.004], i * 3); } g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    this.city = new THREE.Points(g, new THREE.PointsMaterial({ color: col(PAL.cyan, 2.6), size: 0.07, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, map: (halo(PAL.cyan, 1).material as THREE.SpriteMaterial).map })); this.ball.add(this.city, mesh(new THREE.SphereGeometry(0.13, 18, 10), fresnel(PAL.cyan, 2.4, 1.4, 0.2), [Math.cos(1.35) * Math.cos(0.12) * R, Math.sin(0.12) * R, Math.sin(1.35) * Math.cos(0.12) * R]));
    const lav = metal("#5A30C8", { roughness: 0.25 }); this.base.add(mesh(new THREE.TorusGeometry(R * 1.28, 0.06, 10, 80), lav, [0, 0, 0], [Math.PI / 2 - 0.2, 0, 0]), mesh(new THREE.TorusGeometry(R * 1.28, 0.025, 8, 80), this.ring, [0, 0.07, 0], [Math.PI / 2 - 0.2, 0, 0]));
    this.root.add(this.ball, sh, this.base);
  }
  update(f: number, k = 1, storm = 0, ringK = 1) { this.ball.rotation.set(0.12, f * 0.0032, 0.08); this.u.t.value = f / 60; this.u.storm.value = storm; this.u.k.value = k; this.base.rotation.y = -f * 0.006; setGlow(this.ring, this.tint, 2.2 * ringK); this.air.uniforms.k.value = 1.5 * k; }
}

// ── the die: one hundred flat faces, numbered ───────────────────────────────
const GA = Math.PI * (3 - Math.sqrt(5));
const facet = (n: number) => { const i = n - 1, y = 1 - (2 * (i + 0.5)) / 100, r = Math.sqrt(1 - y * y); return new THREE.Vector3(Math.cos(GA * i) * r, y, Math.sin(GA * i) * r); };
/** scatter 1–100 so neighbours never count up in order */
const PERM = Array.from({ length: 100 }, (_, i) => i + 1).sort((a, b) => rnd(a * 3.3) - rnd(b * 3.3));
const slot = (n: number) => facet(PERM.indexOf(n) + 1);
let dieTex: THREE.Texture | null = null;
export class Die {
  root = new THREE.Group(); private ball: THREE.Mesh; private glowM = halo(PAL.cyan, 3, 0.2); readonly r: number;
  constructor(r = 0.55) {
    this.r = r; const g = new THREE.SphereGeometry(1, 160, 120), p = g.attributes.position as THREE.BufferAttribute, v = new THREE.Vector3(), F = Array.from({ length: 100 }, (_, i) => facet(i + 1)), ct = Math.cos(0.19);
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); let b = 0; for (const q of F) b = Math.max(b, v.dot(q)); const k = b > ct ? ct / b : 1; p.setXYZ(i, v.x * k * r, v.y * k * r, v.z * k * r); } g.computeVertexNormals();
    const t = dieTex ??= canvasTex(4096, 2048, (x) => {
      x.fillStyle = "#EDE6FF"; x.fillRect(0, 0, 4096, 2048); x.textAlign = "center"; x.textBaseline = "middle";
      F.forEach((q, i) => { const n = PERM[i], la = Math.asin(q.y), u = (Math.atan2(q.z, -q.x) / 6.28318 + 1) % 1, w = 1 - (la / Math.PI + 0.5), sx = Math.min(6, 1 / Math.max(0.14, Math.cos(la))); for (const o of [-1, 0, 1]) { x.save(); x.translate((u + o) * 4096, w * 2048); x.scale(sx, 1); x.fillStyle = n >= 96 ? PAL.magenta : "#FFFFFF"; x.beginPath(); x.arc(0, 0, 112, 0, 7); x.fill(); x.lineWidth = 7; x.strokeStyle = n >= 96 ? PAL.purple : "#8A50FF"; x.stroke(); x.fillStyle = n >= 96 ? "#FFFFFF" : "#2A0A6E"; x.font = `900 ${n === 100 ? 92 : 116}px ${FONT}`; x.fillText(String(n), 0, 8); x.restore(); } });
    });
    this.ball = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.26, clearcoat: 1, clearcoatRoughness: 0.06, color: "#B4A9DC", envMapIntensity: 0.5 })); this.ball.castShadow = true; this.root.add(this.ball, this.glowM); this.glowM.position.z = -0.3;
  }
  /** orientation that shows face n upright towards direction v */
  face(n: number, v: THREE.Vector3) { const basis = (d: THREE.Vector3) => { const z = d.clone().normalize(), up = new THREE.Vector3(0, 1, 0), y = up.sub(z.clone().multiplyScalar(up.dot(z))).normalize(), x = y.clone().cross(z); return new THREE.Matrix4().makeBasis(x, y, z); }; return new THREE.Quaternion().setFromRotationMatrix(basis(v).multiply(basis(slot(n)).transpose())); }
  orient(q: THREE.Quaternion) { this.ball.quaternion.copy(q); }
  light(c: string, k: number) { (this.glowM.material as THREE.SpriteMaterial).color.copy(col(c, k)); }
}

// ── the referee: a calm white instrument, no side, no face ──────────────────
export class Referee {
  root = new THREE.Group(); private rings: THREE.Group[] = []; private eye = glow(PAL.cyan, 3); private core: THREE.Mesh; private wings: THREE.Group[] = []; private hal = halo(PAL.white, 6, 0.2); private lit = new THREE.PointLight("#EAF4FF", 0, 12, 1.5);
  constructor() {
    const pearl = paint("#B9ACE8", { roughness: 0.22, metalness: 0.25, side: THREE.DoubleSide, envMapIntensity: 0.6 }), vio = metal("#6A40E0", { roughness: 0.22 });
    this.core = mesh(new THREE.IcosahedronGeometry(0.62, 1), paint("#C4B8EE", { flatShading: true, roughness: 0.2, envMapIntensity: 0.6 })); this.root.add(this.core, mesh(rbox(0.08, 0.5, 0.06, 0.03), this.eye, [0, 0, 0.62]), mesh(new THREE.TorusGeometry(0.2, 0.02, 8, 40), this.eye, [0, 0, 0.6]));
    [[0.98, 0.055], [1.24, 0.042], [1.5, 0.034]].forEach(([r, w], i) => { const g = new THREE.Group(); g.add(mesh(new THREE.TorusGeometry(r, w, 12, 90), i === 1 ? vio : pearl)); for (let k = 0; k < (i === 2 ? 20 : 4); k++) { const a = (k / (i === 2 ? 20 : 4)) * 6.283; g.add(mesh(i === 2 ? rbox(0.03, 0.13, 0.03, 0.01) : new THREE.SphereGeometry(0.08, 16, 12), i === 2 ? glow(PAL.cyan, 1.8) : pearl, [Math.cos(a) * r, Math.sin(a) * r, 0], [0, 0, a])); } this.rings.push(g); this.root.add(g); });
    // two balanced pans: the scales
    for (const s of [-1, 1]) { const g = new THREE.Group(); g.add(mesh(tube([[0, 0, 0], [s * 0.8, 0.28, 0], [s * 1.75, 0.1, 0]], 0.045, 24), pearl), mesh(tube([[s * 1.75, 0.1, 0], [s * 1.75, -0.5, 0]], 0.015, 6), vio), mesh(new THREE.SphereGeometry(0.42, 32, 12, 0, 6.3, Math.PI * 0.62, Math.PI * 0.38), pearl, [s * 1.75, -0.36, 0]), mesh(new THREE.TorusGeometry(0.39, 0.02, 8, 40), this.eye, [s * 1.75, -0.5, 0], [Math.PI / 2, 0, 0])); this.wings.push(g); this.root.add(g); }
    this.root.add(mesh(new THREE.ConeGeometry(0.34, 1.5, 6, 1, true), pearl, [0, -1.25, 0], [Math.PI, 0, 0]), mesh(new THREE.OctahedronGeometry(0.11), this.eye, [0, -2.15, 0], [0, 0, 0], [1, 1.8, 1]), this.hal, this.lit); this.hal.position.z = -0.8; this.lit.position.set(0, 0.4, 2.2); shadows(this.root, true, false);
  }
  update(f: number, o: { k: number; tilt: number; c?: string }) { const t = f / 60; this.core.rotation.set(t * 0.3, t * 0.42, 0); this.rings[0].rotation.set(t * 0.8, t * 0.5, 0); this.rings[1].rotation.set(1.2 + t * 0.4, -t * 0.7, 0.3); this.rings[2].rotation.set(0.08 * Math.sin(t), 0.1 * Math.cos(t * 0.8), t * 0.22); this.wings.forEach((w) => (w.rotation.z = o.tilt)); setGlow(this.eye, o.c ?? PAL.cyan, 3 * o.k); this.lit.intensity = 1.6 * o.k; (this.hal.material as THREE.SpriteMaterial).color.copy(col(PAL.purple, 0.5 * o.k)); }
}

// ── the arena ───────────────────────────────────────────────────────────────
export const TRACK = { z: 3, y: 1.02, len: 10 };
/** x on the track for a roll 1–100 */
export const trackX = (n: number) => -TRACK.len / 2 + ((n - 0.5) / 100) * TRACK.len;
export class Arena {
  root = new THREE.Group(); globes: Globe[] = []; die = new Die(); ref = new Referee(); trays: { g: THREE.Group; items: THREE.Object3D[] }[] = []; track = new THREE.Group(); private tiles: { m: THREE.MeshStandardMaterial; n: THREE.MeshBasicMaterial; g: THREE.Group }[] = []; private hand = new THREE.Group(); private handM = glow(PAL.yellow, 2.4); words: Record<string, ReturnType<typeof label>> = {};
  private zone: THREE.Mesh; private fifth: THREE.Mesh; private bad: THREE.Mesh; private zM = glow(PAL.green, 1.5); private fM = glow(PAL.cyan, 2); private bM = glow(PAL.magenta, 2); private pin = new THREE.Group(); private pcts: ReturnType<typeof label>[] = []; private rimM = glow(PAL.purple, 2); private rim2 = glow(PAL.azure, 1.6); tokens: THREE.Group[] = []; lifts: THREE.Group[] = []; private liftM: THREE.MeshBasicMaterial[] = [];
  private keyL = new THREE.DirectionalLight("#FFEFE0", 1.75); private rimL = new THREE.DirectionalLight(PAL.magenta, 1.1); private rimR = new THREE.DirectionalLight(PAL.azure, 1.8); private hemi = new THREE.HemisphereLight("#8A60FF", "#FF2A90", 0.45); stageL = new THREE.PointLight("#FFE8D0", 60, 22, 1.5);
  constructor() {
    const { root } = this, dark = metal("#180848", { roughness: 0.32 }), lav = metal("#5A30C8", { roughness: 0.26 }), deck = new THREE.MeshStandardMaterial({ color: "#1E0A5E", roughness: 0.62, metalness: 0.35, envMapIntensity: 0.6 });
    // hull: disc + keel you can see from below
    root.add(mesh(new THREE.CylinderGeometry(14.2, 14.2, 0.7, 96), deck, [0, -0.36, 0]), mesh(new THREE.CylinderGeometry(14, 6.5, 2.6, 64), dark, [0, -2.0, 0]), mesh(new THREE.CylinderGeometry(6.5, 1.4, 4.4, 48), lav, [0, -5.5, 0]), mesh(new THREE.SphereGeometry(1.2, 32, 20), glow(PAL.cyan, 2.6), [0, -8.2, 0]));
    for (const [r, y, m] of [[14.25, -0.1, this.rimM], [14.25, -0.6, this.rim2], [10.4, -2.0, this.rim2], [6.6, -3.35, this.rimM], [3.6, -6.2, this.rim2]] as const) root.add(mesh(new THREE.TorusGeometry(r, 0.09, 8, 110), m, [0, y, 0], [Math.PI / 2, 0, 0]));
    for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283; root.add(mesh(rbox(0.5, 0.4, 7.6, 0.1), lav, [Math.sin(a) * 10.2, -1.95, Math.cos(a) * 10.2], [0.33, a, 0])); }
    const kh = halo(PAL.cyan, 12, 0.6); kh.position.y = -8.2; root.add(kh);
    // eight turn tiles round the rim
    for (let i = 0; i < 8; i++) { const a0 = Math.PI / 2 - (i + 1) * (Math.PI / 4) + 0.035, a1 = Math.PI / 2 - i * (Math.PI / 4) - 0.035, sh = new THREE.Shape(); sh.absarc(0, 0, 13.5, a0, a1, false); sh.absarc(0, 0, 10.5, a1, a0, true); const m = new THREE.MeshStandardMaterial({ color: "#3A1690", roughness: 0.68, metalness: 0.25, emissive: PAL.orange, emissiveIntensity: 0 }), g = new THREE.Group(); const ge = new THREE.ExtrudeGeometry(sh, { depth: 0.1, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2, curveSegments: 18 }); g.add(mesh(ge, m, [0, 0.0, 0], [-Math.PI / 2, 0, 0])); const am = (a0 + a1) / 2, l = label(String(i + 1), 1.75, PAL.white, 1); l.rotation.set(-Math.PI / 2, 0, am - Math.PI / 2); l.position.set(Math.cos(am) * 12, 0.2, -Math.sin(am) * 12); g.add(l); this.tiles.push({ m, n: l.material, g }); root.add(g); }
    this.hand.add(mesh(rbox(0.2, 0.06, 4.4, 0.03), this.handM, [0, 0.14, -8.0]), mesh(new THREE.ConeGeometry(0.42, 0.9, 3), this.handM, [0, 0.14, -10.2], [-Math.PI / 2, 0, 0])); root.add(this.hand);
    for (const r of [5.6, 9.9]) root.add(mesh(new THREE.TorusGeometry(r, 0.035, 8, 110), this.rim2, [0, 0.02, 0], [Math.PI / 2, 0, 0]));
    const flat = (k: string, t: string, h: number, c: string, z: number) => { const l = label(t, h, c, 1.25, 900, 8); l.rotation.x = -Math.PI / 2; l.position.set(0, 0.06, z); this.words[k] = l; root.add(l); }; flat("eight", "8 TURNS", 2.5, PAL.yellow, -1.3); flat("six", "6 MONTHS EACH", 1.15, PAL.cyan, 1.5);
    // globes + what each copy contains
    IDS.forEach((id, i) => { const g = new Globe(AI[id].main, i * 7); this.globes.push(g); root.add(g.root);
      const t = new THREE.Group(), items: THREE.Object3D[] = []; t.add(mesh(rbox(5.6, 0.16, 1.7, 0.07), lav), mesh(rbox(5.65, 0.04, 1.75, 0.02), glow(AI[id].main, 1.7), [0, -0.07, 0]));
      const pts: V3[] = Array.from({ length: 30 }, (_, k) => { const r = Math.sqrt(k / 30) * 2.5, a = k * 2.4; return [Math.cos(a) * r, 0, Math.sin(a) * r]; }), pg = crowd(pts, [PAL.cyan, PAL.azure, PAL.white, PAL.orange, PAL.magenta]), P = group(pg); pg.scale.setScalar(0.3); P.position.set(-1.8, 0.08, 0);
      const M = group(mesh(rbox(0.95, 0.95, 0.8, 0.1), paint("#3A14B0"), [0, 0.52, 0]), mesh(rbox(1.0, 0.1, 0.85, 0.03), paint(PAL.orange), [0, 0.86, 0]), mesh(new THREE.TorusGeometry(0.28, 0.04, 8, 32), glow(PAL.cyan, 2), [0, 0.46, 0.42]), mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.3, 14), dark, [-0.22, 1.12, -0.1]), mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.3, 14), dark, [0.22, 1.12, -0.1])); for (let k = 0; k < 6; k++) M.add(mesh(rbox(0.07, 0.22, 0.02, 0.01), lav, [Math.sin(k * 1.047) * 0.13, 0.46 + Math.cos(k * 1.047) * 0.13, 0.42], [0, 0, -k * 1.047])); M.position.y = 0.06;
      const D = text3("125", 0.72, matte(PAL.orange, { emissive: col(PAL.orange, 0.4), roughness: 0.8 }), paint("#3A0E9E")), dl = label("DAYS", 0.26, PAL.white, 1.1, 900, 8); D.position.set(0, 0.42, 0); dl.position.set(0, 0.24, 0.16); const DD = group(D, dl); DD.position.set(1.8, 0.02, 0); items.push(P, M, DD); t.add(P, M, DD); this.trays.push({ g: t, items }); root.add(t);
      // lift pad + move token
      const lm = glow(AI[id].main, 2), lf = group(mesh(new THREE.CylinderGeometry(1.45, 1.55, 0.3, 56), lav, [0, 0.12, 0]), mesh(new THREE.TorusGeometry(1.4, 0.05, 8, 64), lm, [0, 0.29, 0], [Math.PI / 2, 0, 0])); lf.position.set(...LIFT[id]); this.lifts.push(lf); this.liftM.push(lm); root.add(lf);
      const tk = new THREE.Group(), pm = paint(AI[id].main), gm = glow(AI[id].lite, 2); if (id === "juniper") tk.add(mesh(new THREE.SphereGeometry(0.34, 30, 20), pm, [0, 0.46, 0], [0, 0, 0], [1, 1.2, 1]), mesh(new THREE.TorusGeometry(0.36, 0.03, 8, 40), gm, [0, 0.46, 0], [Math.PI / 2, 0, 0])); else if (id === "ledger") tk.add(mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.16, 6), pm, [0, 0.5, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.TorusGeometry(0.3, 0.03, 8, 6), gm, [0, 0.5, 0.09])); else tk.add(mesh(new THREE.OctahedronGeometry(0.4), paint(AI[id].main, { flatShading: true }), [0, 0.54, 0], [0, 0, 0], [0.8, 1.25, 0.8]), mesh(new THREE.TorusGeometry(0.34, 0.025, 6, 4), gm, [0, 0.54, 0], [Math.PI / 2, 0, 0])); tk.add(mesh(new THREE.CylinderGeometry(0.4, 0.48, 0.12, 40), lav, [0, 0.06, 0]), mesh(new THREE.TorusGeometry(0.43, 0.02, 8, 40), gm, [0, 0.12, 0], [Math.PI / 2, 0, 0])); this.tokens.push(tk); root.add(tk); });
    // the 1–100 track
    const T = this.track, L = TRACK.len; T.position.set(0, 0, TRACK.z); root.add(T); T.add(mesh(rbox(L + 1.5, 0.5, 1.5, 0.14), lav, [0, 0.25, 0]), mesh(rbox(L + 1.3, 0.14, 1.32, 0.05), dark, [0, 0.53, 0])); for (const s of [-1, 1]) T.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, L + 1.2, 16), paint("#F0E8FF"), [0, 0.8, s * 0.5], [0, 0, Math.PI / 2]), mesh(new THREE.SphereGeometry(0.16, 20, 14), paint(PAL.orange), [-L / 2 - 0.62, 0.8, s * 0.5]), mesh(new THREE.SphereGeometry(0.16, 20, 14), paint(PAL.orange), [L / 2 + 0.62, 0.8, s * 0.5]));
    const strip = (m: THREE.Material, h = 0.05) => { const g = new THREE.BoxGeometry(1, h, 0.74); g.translate(0.5, 0, 0); return mesh(g, m, [-L / 2, 0.61, 0]); }; T.add(mesh(rbox(L, 0.03, 0.78, 0.01), matte("#34107A", { roughness: 0.5 }), [0, 0.6, 0])); this.zone = strip(this.zM); this.fifth = strip(this.fM, 0.065); this.bad = strip(this.bM, 0.06); this.bad.position.x = -L / 2 + 0.95 * L; T.add(this.zone, this.fifth, this.bad);
    const tick = new THREE.InstancedMesh(new THREE.BoxGeometry(0.014, 0.02, 1), matte("#E8DEFF", { emissive: col(PAL.white, 0.5) }), 101), m4 = new THREE.Matrix4(); for (let i = 0; i <= 100; i++) { const l = i % 10 === 0 ? 0.3 : i % 5 === 0 ? 0.2 : 0.12; m4.makeScale(i % 10 ? 1 : 2, 1, l).setPosition(-L / 2 + (i / 100) * L, 0.61, 0.6 - l / 2 + 0.06); tick.setMatrixAt(i, m4); } T.add(tick);
    [1, 25, 50, 75, 100].forEach((n) => { const l = label(String(n), 0.3, PAL.white, 1.05); l.position.set(n === 1 ? -L / 2 : -L / 2 + (n / 100) * L, 0.27, 0.77); T.add(l); });
    this.pin.add(mesh(new THREE.ConeGeometry(0.13, 0.28, 4), glow(PAL.green, 2.2), [0, 1.16, -0.62], [Math.PI, 0, 0]), mesh(rbox(0.035, 0.5, 0.035, 0.01), glow(PAL.green, 2.2), [0, 0.85, -0.62])); T.add(this.pin); for (let i = 0; i <= 18; i++) { const l = label(`ODDS ${i * 5}%`, 0.44, PAL.yellow, 1.05, 900, 4); l.position.set(0, 1.62, -0.62); l.visible = false; this.pcts.push(l); this.pin.add(l); }
    root.add(this.ref.root, this.die.root); this.keyL.position.set(-7, 13, 12); this.keyL.castShadow = true; this.keyL.shadow.mapSize.set(2048, 2048); Object.assign(this.keyL.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 2, far: 45 }); this.keyL.shadow.normalBias = 0.03; this.rimL.position.set(-9, 5, -12); this.rimR.position.set(10, 6, -10); this.stageL.position.set(0, 7, 6); root.add(this.keyL, this.keyL.target, this.rimL, this.rimR, this.hemi, this.stageL); shadows(root, true, true); void mixc;
  }
  /** turn: 0–8 tiles lit · odds 0–100 · fifth / bad 0–1 zone glow · alarm = disaster light */
  update(f: number, p: { turns: number; handK: number; eight: number; six: number; lift: number[]; trackUp: number; odds: number; oddsK: number; fifth: number; bad: number; alarm: number }) {
    this.tiles.forEach((t, i) => { const k = Math.min(1, Math.max(0, p.turns - i)); t.m.emissiveIntensity = 0.3 * k; t.m.color.copy(mixc("#3A1690", PAL.orange, k)); t.g.position.y = 0.16 * Math.sin(Math.min(1, k) * Math.PI) ; t.n.color.set(k > 0.5 ? "#2A0A5E" : PAL.white).multiplyScalar(k > 0.5 ? 1 : 0.7); });
    this.hand.rotation.y = -(p.turns / 8) * Math.PI * 2; this.hand.visible = p.handK > 0.01; this.hand.scale.setScalar(Math.max(0.001, p.handK)); for (const [k, v] of [["eight", p.eight], ["six", p.six]] as const) { const l = this.words[k]; l.visible = v > 0.01; l.scale.setScalar(Math.max(0.001, v)); }
    const a = p.alarm, pul = 0.75 + 0.25 * Math.sin(f * 0.07); this.rimM.color.copy(mixc(PAL.purple, PAL.magenta, a)).multiplyScalar(2 * pul + a * 2); this.rim2.color.copy(mixc(PAL.azure, PAL.magenta, a)).multiplyScalar(1.6);
    this.lifts.forEach((l, i) => { l.visible = p.lift[i] > 0.01; setGlow(this.liftM[i], AI[IDS[i]].main, 2.2 * p.lift[i]); });
    this.track.visible = p.trackUp > 0.01; this.track.position.y = (p.trackUp - 1) * 1.6; this.zone.scale.x = Math.max(0.0001, (p.odds / 100) * TRACK.len); setGlow(this.zM, PAL.green, 0.95 + 0.25 * Math.sin(f * 0.09)); this.fifth.visible = p.fifth > 0.01; this.fifth.scale.x = Math.max(0.0001, (p.odds / 500) * TRACK.len * p.fifth); setGlow(this.fM, PAL.cyan, 1.9 + 0.5 * Math.sin(f * 0.25)); this.bad.scale.x = 0.05 * TRACK.len; setGlow(this.bM, PAL.magenta, 0.35 + 2.4 * p.bad * (0.8 + 0.2 * Math.sin(f * 0.3)));
    this.pin.visible = p.oddsK > 0.01; this.pin.position.x = -TRACK.len / 2 + (p.odds / 100) * TRACK.len; this.pin.scale.setScalar(Math.max(0.001, p.oddsK)); const ix = Math.round(p.odds / 5); this.pcts.forEach((l, i) => (l.visible = i === ix));
    this.stageL.intensity = 26 * (1 - 0.6 * a); this.stageL.color.copy(mixc("#FFE8D0", PAL.magenta, a)); this.hemi.intensity = 0.45 + a * 0.2;
  }
}

/** the narrator, who is also not allowed to touch the die */
export function makeMic() {
  const g = new THREE.Group(), lav = metal("#5A30C8", { roughness: 0.25 }), w = paint("#F0E8FF"), dark = metal("#180848");
  g.add(mesh(new THREE.CapsuleGeometry(0.34, 0.42, 10, 30), new THREE.MeshStandardMaterial({ color: "#B8A8FF", roughness: 0.35, metalness: 0.8, wireframe: false, bumpMap: canvasTex(128, 128, (x) => { x.fillStyle = "#fff"; x.fillRect(0, 0, 128, 128); x.fillStyle = "#000"; for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) { x.beginPath(); x.arc(i * 8 + (j % 2) * 4, j * 8, 2.6, 0, 7); x.fill(); } }, false), bumpScale: 6 }), [0, 0.55, 0]), mesh(new THREE.CylinderGeometry(0.37, 0.37, 0.12, 36), w, [0, 0.32, 0]), mesh(new THREE.TorusGeometry(0.37, 0.025, 8, 44), glow(PAL.cyan, 2.6), [0, 0.39, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.CylinderGeometry(0.24, 0.15, 0.95, 30), lav, [0, -0.22, 0]), mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.08, 24), w, [0, -0.72, 0]), mesh(rbox(0.1, 0.2, 0.05, 0.02), glow(PAL.lime, 2), [0, -0.1, 0.21]));
  for (const s of [-1, 1]) g.add(mesh(new THREE.SphereGeometry(0.052, 14, 10), dark, [s * 0.12, 0.66, 0.33]), mesh(new THREE.SphereGeometry(0.018, 8, 6), glow("#FFFFFF", 1.6), [s * 0.12 + 0.015, 0.68, 0.378]));
  shadows(g, true, false); return g;
}
/** a saved roll: numbered steel tile */
export function rollTile(n: number, c: string) { const g = new THREE.Group(); g.add(mesh(rbox(1.02, 1.1, 0.16, 0.1, 4), metal("#3A1C98", { roughness: 0.25 })), mesh(rbox(0.88, 0.95, 0.04, 0.06), glow(c, 0.9), [0, 0, 0.075]), mesh(rbox(0.8, 0.87, 0.04, 0.05), matte("#14063A"), [0, 0, 0.085])); const l = label(String(n), 0.54, c, 1.5); l.position.set(0, 0.0, 0.115); g.add(l); shadows(g); return g; }
