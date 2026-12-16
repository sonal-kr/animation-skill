/**
 * The ship home. Round cabin (radius R, floor FLOOR) with a hatch on +z and a panoramic window on −z; one lit seat that turns to look out.
 * Local origin = centre of the landing pad, ground y = 0.
 */
import * as THREE from "three";
import { PAL } from "../palette";
import { col, fresnel, glow, group, halo, label, lathe, matte, mesh, metal, paint, rbox, setGlow, shadows, tube } from "./mats";
import { rnd } from "./anim";

export const SHIP_R = 5; export const FLOOR = 3.1; export const CEIL = 7.4;
const HATCH = 0.3, WIN = 1.12;

export class Ship {
  root = new THREE.Group(); body = new THREE.Group(); private ramp = new THREE.Group(); private doors: THREE.Mesh[] = []; seat = new THREE.Group(); private sign: ReturnType<typeof label>[] = []; private seatM = glow(PAL.cyan, 2); private cabin = new THREE.PointLight("#FFE4C0", 0, 13, 1.3); private seatL = new THREE.PointLight(PAL.cyan, 0, 6, 1.5);
  private flames: THREE.Mesh[] = []; private flameM: THREE.ShaderMaterial; private eng = new THREE.PointLight(PAL.orange, 0, 70, 1.3); private engHalo = halo(PAL.orange, 30, 0); private puffs: THREE.Sprite[] = []; private padM = glow(PAL.orange, 1.5); private trimM = glow(PAL.cyan, 2); private cabinM: THREE.MeshBasicMaterial[] = [];
  constructor(at: [number, number, number]) {
    const { root, body, ramp } = this, R = SHIP_R; root.position.set(...at);
    const hull = paint("#E9E2FF", { roughness: 0.3, metalness: 0.3, side: THREE.DoubleSide }), vio = paint("#5A1AC8", { side: THREE.DoubleSide }), dark = metal("#1C0C50"), ora = paint(PAL.orange), inner = new THREE.MeshStandardMaterial({ color: "#3A1690", roughness: 0.5, metalness: 0.25, side: THREE.DoubleSide, envMapIntensity: 0.5 });
    // pad
    root.add(mesh(new THREE.CylinderGeometry(9, 9.6, 0.35, 64), metal("#2A1270", { roughness: 0.45 }), [0, 0.1, 0]), mesh(new THREE.TorusGeometry(8.5, 0.09, 8, 90), this.padM, [0, 0.31, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.TorusGeometry(6.2, 0.05, 8, 80), this.padM, [0, 0.31, 0], [Math.PI / 2, 0, 0]));
    root.add(body);
    // engine skirt, cabin band with openings, nose
    body.add(mesh(lathe([[0.01, 1.5], [2.9, 1.5], [3.9, 1.75], [R - 0.05, 2.55], [R, FLOOR]], 72), vio), mesh(new THREE.TorusGeometry(R + 0.01, 0.1, 10, 90), ora, [0, FLOOR, 0], [Math.PI / 2, 0, 0]));
    const band = (r: number, a: number, len: number, m: THREE.Material) => body.add(mesh(new THREE.CylinderGeometry(r, r, CEIL - FLOOR, 48, 1, true, a, len), m, [0, (FLOOR + CEIL) / 2, 0]));
    for (const s of [0, 1]) { const a = s ? Math.PI + WIN : HATCH, len = Math.PI - WIN - HATCH; band(R, a, len, hull); band(R - 0.3, a, len, inner); }
    body.add(mesh(new THREE.CylinderGeometry(R - 0.1, R - 0.1, CEIL - FLOOR - 1.1, 56, 1, true, Math.PI - WIN, WIN * 2), fresnel(PAL.cyan, 0.5, 3, 0.008, { side: THREE.DoubleSide }), [0, (FLOOR + CEIL) / 2 + 0.1, 0]));
    for (const y of [FLOOR + 0.35, CEIL - 0.2]) body.add(mesh(new THREE.CylinderGeometry(R, R, y < 5 ? 0.7 : 0.4, 56, 1, true, Math.PI - WIN, WIN * 2), hull, [0, y, 0]), mesh(new THREE.CylinderGeometry(R - 0.28, R - 0.28, y < 5 ? 0.7 : 0.4, 56, 1, true, Math.PI - WIN, WIN * 2), inner, [0, y, 0]));
    for (const a of [-0.4, 0.4]) body.add(mesh(rbox(0.09, CEIL - FLOOR - 1, 0.12, 0.03), metal("#5A30C8"), [Math.sin(Math.PI + a) * (R - 0.15), (FLOOR + CEIL) / 2 + 0.1, Math.cos(Math.PI + a) * (R - 0.15)], [0, a, 0]));
    body.add(mesh(lathe([[R, CEIL], [R - 0.02, 8.6], [R - 0.4, 11], [3.6, 14.4], [2.2, 17.4], [0.9, 19.6], [0.02, 20.8]], 72), hull), mesh(new THREE.TorusGeometry(R + 0.01, 0.1, 10, 90), ora, [0, CEIL + 0.05, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.TorusGeometry(R - 0.1, 0.06, 8, 90), this.trimM, [0, 9.0, 0], [Math.PI / 2, 0, 0]), mesh(lathe([[2.25, 17.35], [0.95, 19.6], [0.03, 20.86]], 60), ora));
    for (let i = 0; i < 10; i++) { const a = (i / 10) * 6.283, r = 4.42; body.add(mesh(new THREE.SphereGeometry(0.42, 22, 14), glow(PAL.cyan, 1.1), [Math.sin(a) * r, 11.2, Math.cos(a) * r], [0, 0, 0], [1, 1, 0.4]), mesh(new THREE.TorusGeometry(0.46, 0.09, 8, 28), vio, [Math.sin(a) * (r + 0.08), 11.2, Math.cos(a) * (r + 0.08)], [0, a, 0])); }
    const nm = label("HOME", 1.5, PAL.magenta, 0.9, 900, 14); nm.position.set(0, 13.4, 4.12); nm.rotation.x = -0.3; body.add(nm);
    // legs + engines
    for (let i = 0; i < 4; i++) { const a = i * 1.5708 + 0.785, x = Math.sin(a), z = Math.cos(a); body.add(mesh(tube([[x * 3.9, 2.6, z * 3.9], [x * 5.6, 1.7, z * 5.6], [x * 6.6, 0.45, z * 6.6]], 0.24, 20), vio), mesh(new THREE.CylinderGeometry(0.85, 1.0, 0.22, 28), dark, [x * 6.6, 0.4, z * 6.6]), mesh(tube([[x * 3.2, 1.7, z * 3.2], [x * 6.4, 0.7, z * 6.4]], 0.12, 8), dark)); }
    this.flameM = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { t: { value: 0 }, k: { value: 0 } }, vertexShader: `varying vec2 u; varying vec3 n; varying vec3 v; void main(){ u = uv; vec4 mv = modelViewMatrix*vec4(position,1.); n = normalize(normalMatrix*normal); v = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`, fragmentShader: `varying vec2 u; varying vec3 n; varying vec3 v; uniform float t, k; void main(){ float f = abs(dot(normalize(n),normalize(v))); float s = .8+.2*sin(u.y*40.-t*60.); vec3 c = mix(vec3(1.,.05,.4), vec3(1.,.6,.1), u.y); c = mix(c, vec3(1.), smoothstep(.75,1.,u.y)*.7); gl_FragColor = vec4(c*k*s*f*smoothstep(0.,.5,u.y)*2.2, 1.); }` });
    for (const [x, z] of [[0, 0], [1.9, 0], [-1.9, 0], [0, 1.9], [0, -1.9]]) { body.add(mesh(lathe([[0.4, 1.6], [0.5, 1.2], [0.82, 0.75]], 28), dark, [x, 0, z])); const fl = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.1, 1, 24, 1, true), this.flameM); fl.position.set(x, 0.75, z); this.flames.push(fl); body.add(fl); }
    this.eng.position.set(0, -2, 0); this.engHalo.position.set(0, -0.5, 0); body.add(this.eng, this.engHalo);
    // hatch doors, ramp
    for (const s of [-1, 1]) { const d = mesh(new THREE.CylinderGeometry(R + 0.04, R + 0.04, CEIL - FLOOR - 0.1, 16, 1, true, s < 0 ? -HATCH - 0.01 : 0, HATCH + 0.01), vio, [0, (FLOOR + CEIL) / 2, 0]); this.doors.push(d); body.add(d); body.add(mesh(rbox(0.16, CEIL - FLOOR, 0.5, 0.05), ora, [Math.sin(s * (HATCH + 0.015)) * (R - 0.12), (FLOOR + CEIL) / 2, Math.cos(HATCH) * (R - 0.12)], [0, s * HATCH, 0])); }
    ramp.position.set(0, FLOOR - 0.05, R - 0.1); const rl = 5.4; ramp.add(mesh(rbox(2.5, 0.16, rl, 0.06), dark, [0, 0, rl / 2])); for (let i = 0; i < 9; i++) ramp.add(mesh(rbox(2.2, 0.04, 0.07, 0.02), glow(PAL.cyan, 1.7), [0, 0.1, 0.5 + i * 0.58])); for (const s of [-1, 1]) ramp.add(mesh(rbox(0.1, 0.2, rl, 0.04), ora, [s * 1.25, 0.06, rl / 2])); body.add(ramp);
    // cabin
    body.add(mesh(new THREE.CircleGeometry(R - 0.12, 64), new THREE.MeshStandardMaterial({ color: "#22106A", roughness: 0.35, metalness: 0.5 }), [0, FLOOR + 0.02, 0], [-Math.PI / 2, 0, 0]), mesh(new THREE.CircleGeometry(R - 0.12, 64), inner, [0, CEIL - 0.02, 0], [Math.PI / 2, 0, 0]));
    const cm = (c: string, k: number) => { const m = glow(c, k); m.userData.k = k; m.userData.c = c; this.cabinM.push(m); return m; };
    for (const r of [1.6, 3.4]) body.add(mesh(new THREE.TorusGeometry(r, 0.05, 8, 64), cm("#FFE9C8", 1.5), [0, CEIL - 0.06, 0], [Math.PI / 2, 0, 0])); body.add(mesh(new THREE.TorusGeometry(1.15, 0.035, 8, 64), cm(PAL.cyan, 2), [0, FLOOR + 0.05, -0.9], [Math.PI / 2, 0, 0]), mesh(rbox(0.12, 0.02, 4.4, 0.01), cm(PAL.cyan, 1.4), [-1.1, FLOOR + 0.05, 2.3]), mesh(rbox(0.12, 0.02, 4.4, 0.01), cm(PAL.cyan, 1.4), [1.1, FLOOR + 0.05, 2.3]));
    const plain = (x: number, z: number, ry: number) => { const g = this.chair(false); g.position.set(x, FLOOR, z); g.rotation.y = ry; body.add(g); };
    for (const s of [-1, 1]) { plain(s * 2.75, -1.5, Math.PI - s * 0.35); plain(s * 3.3, 0.3, Math.PI - s * 0.5); plain(s * 3.1, 2.1, Math.PI - s * 0.6); }
    this.seat = this.chair(true); this.seat.position.set(0, FLOOR, -0.9); this.seat.scale.setScalar(0.9); body.add(this.seat);
    // words over the hatch: FREE · SEAT · HOME
    body.add(mesh(rbox(5.0, 1.0, 0.16, 0.1), dark, [0, CEIL + 0.85, R + 0.22]), mesh(rbox(5.1, 0.05, 0.18, 0.02), glow(PAL.orange, 2), [0, CEIL + 0.34, R + 0.22]));
    [["FREE", -1.62, PAL.yellow], ["SEAT", 0.0, PAL.cyan], ["HOME", 1.64, PAL.magenta]].forEach(([t, x, c]) => { const l = label(t as string, 0.58, c as string, 1.5, 900, 4); l.position.set(x as number, CEIL + 0.88, R + 0.33); this.sign.push(l); body.add(l); });
    this.cabin.position.set(0, CEIL - 0.8, 0.8); this.seatL.position.set(0, FLOOR + 2.6, -0.2); body.add(this.cabin, this.seatL);
    for (let i = 0; i < 42; i++) { const s = halo(i % 3 ? PAL.orange : PAL.magenta, 4, 0); this.puffs.push(s); root.add(s); }
    shadows(body, true, true); void group; void matte;
  }
  /** one padded flight seat, facing +z */
  private chair(hero: boolean) {
    const g = new THREE.Group(), pad = paint(hero ? PAL.azure : "#4A1AA8", { roughness: 0.5, clearcoat: 0.3 }), fr = metal(hero ? "#7A50E8" : "#2A1270", { roughness: 0.3 }), lit = hero ? this.seatM : glow(PAL.purple, 0.7);
    g.add(mesh(new THREE.CylinderGeometry(0.1, 0.36, 0.42, 24), fr, [0, 0.21, 0]), mesh(rbox(0.82, 0.18, 0.78, 0.08), pad, [0, 0.52, 0.04]), mesh(rbox(0.8, 1.12, 0.17, 0.08), pad, [0, 1.1, -0.36], [-0.12, 0, 0]), mesh(rbox(0.9, 1.2, 0.08, 0.04), fr, [0, 1.1, -0.45], [-0.12, 0, 0]), mesh(rbox(0.5, 0.28, 0.16, 0.07), pad, [0, 1.76, -0.43], [-0.12, 0, 0]));
    for (const s of [-1, 1]) g.add(mesh(rbox(0.13, 0.08, 0.6, 0.03), fr, [s * 0.47, 0.82, 0.05]), mesh(rbox(0.05, 0.3, 0.08, 0.02), fr, [s * 0.47, 0.66, -0.1]), mesh(rbox(0.06, 0.95, 0.03, 0.01), hero ? paint(PAL.orange) : fr, [s * 0.2, 1.1, -0.262], [-0.12, 0, 0]), mesh(rbox(0.025, 1.1, 0.03, 0.01), lit, [s * 0.455, 1.1, -0.43], [-0.12, 0, 0]));
    g.add(mesh(rbox(0.86, 0.03, 0.03, 0.01), lit, [0, 0.43, 0.43]), mesh(rbox(0.6, 0.03, 0.02, 0.01), lit, [0, 1.35, -0.515], [-0.12, 0, 0]));
    return g;
  }
  /** y = height above the pad; burn 0–1; dust = frames since touchdown (<0 none); open 0–1; lit 0–1; turn = seat yaw */
  update(f: number, p: { y: number; burn: number; dust: number; open: number; lit: number; turn: number; sign: number[]; squash: number }) {
    this.body.position.y = p.y; this.body.scale.set(1 + p.squash * 0.02, 1 - p.squash * 0.035, 1 + p.squash * 0.02);
    this.flameM.uniforms.t.value = f / 60; this.flameM.uniforms.k.value = p.burn; this.flames.forEach((m, i) => { const l = (4.4 + 0.8 * Math.sin(f * 1.3 + i * 2)) * Math.max(0.01, p.burn) * (i ? 0.75 : 1); const len = Math.max(0.05, Math.min(l, p.y + 0.6)); m.scale.set(1, len, 1); m.position.y = 0.75 - len / 2; m.visible = p.burn > 0.02; });
    this.eng.intensity = 1500 * p.burn * (0.9 + 0.1 * Math.sin(f * 1.7)); (this.engHalo.material as THREE.SpriteMaterial).color.copy(col(PAL.orange, 0.75 * p.burn));
    this.puffs.forEach((s, i) => { const t = (p.dust - rnd(i) * 14) / (60 + rnd(i + 3) * 50), a = (i / 42) * 6.283 + rnd(i + 9) * 0.3; s.visible = t > 0 && t < 1; if (!s.visible) return; const e = 1 - (1 - t) ** 2.4, d = 4 + e * (11 + rnd(i + 20) * 9); s.position.set(Math.cos(a) * d, 0.6 + e * (1.2 + rnd(i + 30) * 2.6), Math.sin(a) * d); s.scale.setScalar(3 + e * 8); (s.material as THREE.SpriteMaterial).color.copy(col(i % 3 ? PAL.orange : PAL.magenta, 0.62 * (1 - t) * Math.min(1, t * 8))); });
    this.doors.forEach((d, i) => (d.rotation.y = (i ? 1 : -1) * 0.33 * p.open)); this.ramp.rotation.x = -1.45 + p.open * (1.45 + 0.56); this.ramp.visible = p.open > 0.02;
    this.cabin.intensity = 34 * p.lit; this.seatL.intensity = 9 * p.lit; this.cabinM.forEach((m) => setGlow(m, m.userData.c as string, (m.userData.k as number) * (0.05 + 0.95 * p.lit))); setGlow(this.seatM, PAL.cyan, 0.1 + 2.4 * p.lit * (0.85 + 0.15 * Math.sin(f * 0.1)));
    this.seat.rotation.y = p.turn; this.sign.forEach((l, i) => { l.visible = p.sign[i] > 0.01; l.scale.setScalar(Math.max(0.001, p.sign[i])); }); setGlow(this.padM, PAL.orange, 1 + 0.8 * Math.sin(f * 0.12));
  }
}
