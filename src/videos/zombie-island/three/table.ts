/**
 * THE MAP ROOM: the whole game on one round table, inside a vault of drawers where every roll is locked away.
 * Units = metres, origin = centre of the table top, floor at y = FLOOR. Angle a: position = (sin a · r, cos a · r), a = 0 faces the camera side (+z).
 *   rim      eight turn plates, fifteen days each          sea + four real island models (same geometry as the film's islands)
 *   centre   the dice pit with a 1–100 dial, ringed by the ruined mainland; four short roads run out to the islands
 */
import * as THREE from "three";
import { clamp01, rnd } from "../../mars-air/three/anim";
import { Die, Referee } from "../../mars-air/three/arena";
import { col, glow, halo, label, matte, mesh, metal, paint, rbox, setGlow, shadows } from "../../mars-air/three/mats";
import { text3 } from "../../mars-air/three/text3d";
import { AI, LANES, PAL, type LaneId } from "../palette";
import { Bag, ball, cyl, unitBox, type V3 } from "./bag";
import { Crowd, DEAD_COATS } from "./figures";
import { Island } from "./island";
import { cloudTex, waveTex } from "./sea";
import { PLACE } from "./terrain";

export const LAB: V3 = [0, -1500, 0];
export const FLOOR = -0.95, R_ISLE = 5.6, R_SEA = 7.6, R_RIM = 8.6, R_STAND = 9.45, K = 0.008, R_GATE = 4.18;
export const ANG: Record<LaneId, number> = { juniper: -Math.PI / 4, ledger: (-3 * Math.PI) / 4, cinder: (3 * Math.PI) / 4, humans: Math.PI / 4 };
export const pol = (a: number, r: number, y = 0): V3 => [Math.sin(a) * r, y, Math.cos(a) * r];
/** angle of roll n on the dial: a speedometer open towards the camera, 1 on the left, 100 on the right */
export const dial = (n: number) => -((30 + ((n - 0.5) / 100) * 300) * Math.PI) / 180;

export const cloudVeil = () => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false, uniforms: { tC: { value: cloudTex() }, k: { value: 0 }, t: { value: 0 }, z: { value: 1 }, a: { value: new THREE.Color("#FF6AC8") }, b: { value: new THREE.Color("#5A1AD0") } },
    vertexShader: `varying vec2 q; void main(){ q = (uv-.5)*vec2(1.78,1.); gl_Position = vec4(position.xy, 0., 1.); }`,
    fragmentShader: `varying vec2 q; uniform sampler2D tC; uniform float k, t, z; uniform vec3 a, b; void main(){ vec2 p = q*z; float n = texture2D(tC, p*.42+vec2(t*.0011,.1)).r*.55 + texture2D(tC, p*.95+vec2(-t*.0016,.5)).g*.3 + texture2D(tC, p*.2+vec2(.3,t*.0009)).b*.35; float d = smoothstep(1.06-k*1.25, 1.36-k*1.25, n+.12*length(q)); vec3 c = mix(b, a, smoothstep(.45,.85,n+q.y*.35)); c = mix(c, vec3(1.,.82,.72), smoothstep(.72,1.05,n+q.y*.3)*.7); gl_FragColor = vec4(c, clamp(d,0.,1.)); }`,
  }));
  m.frustumCulled = false; m.renderOrder = 97; return m;
};

export interface Throw { at: number; land: number; n: number; color: string }
export class GameTable {
  root = new THREE.Group(); isles: Island[]; holders: THREE.Group[] = []; die = new Die(0.6); ref = new Referee(); hordes: Crowd[];
  private turns: { m: THREE.MeshPhysicalMaterial; l: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial> }[] = []; private dialM: THREE.InstancedMesh; private water: THREE.MeshPhysicalMaterial; private ringLamp: THREE.MeshBasicMaterial; private leds!: THREE.InstancedMesh; private nLed = 0;
  key: THREE.SpotLight; rimA: THREE.PointLight; rimB: THREE.PointLight; hemi: THREE.HemisphereLight; private pit: THREE.PointLight; private vaultL = new THREE.SpotLight("#CFD8FF", 0, 30, 0.75, 0.9, 1.1); private flashes: { r: THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>; h: THREE.Sprite }[] = []; private wave: THREE.Mesh<THREE.RingGeometry, THREE.ShaderMaterial>;
  num: ReturnType<typeof label>[] = []; pin = new THREE.Group(); pct: ReturnType<typeof label>; drawers: { g: THREE.Group; led: THREE.MeshBasicMaterial; card: THREE.Group; bolt: THREE.Mesh }[] = []; days15: THREE.Group; walls: THREE.Mesh<THREE.CylinderGeometry, THREE.ShaderMaterial>[] = []; crates: THREE.Group[] = []; oddsTags: THREE.Group[] = []; private fires: THREE.MeshBasicMaterial;
  private q0 = new THREE.Quaternion(); private q1 = new THREE.Quaternion(); private e = new THREE.Euler();
  constructor() {
    const { root } = this; root.position.set(...LAB);
    const b = new Bag(), W = "#3A1C9C", W2 = "#4A28B8", dk = "#140A50", br = "#E8A828";
    // table body
    const ring = (r0: number, r1: number, y0: number, y1: number, c: string) => { const p: [number, number][] = [[r0, y0], [r1, y0], [r1, y1], [r0, y1], [r0, y0]]; b.add(new THREE.LatheGeometry(p.map(([x, y]) => new THREE.Vector2(x, y)), 96), c); };
    ring(R_SEA, R_RIM + 0.06, -0.34, 0.05, W); ring(R_RIM, R_RIM + 0.14, -0.3, 0.02, br); ring(R_SEA - 0.06, R_SEA + 0.02, -0.2, 0.075, br); b.add(cyl(R_RIM - 0.2, 7.4, 0.5, 72), dk, { p: [0, -0.58, 0] }).add(cyl(3.4, 4.6, 0.4, 60), W, { p: [0, -0.8, 0] });
    for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.2832; b.add(rbox(0.34, 0.62, 0.5, 0.08), W2, { p: pol(a, 8.0, -0.64), r: [0, a, 0] }).add(ball(0.12, 12), br, { p: pol(a, 8.3, -0.64) }); }
    // the dice pit
    ring(2.1, 2.5, -0.05, 0.085, W2); ring(2.46, 2.56, -0.02, 0.11, br); ring(1.6, 1.7, -0.05, 0.1, br); b.add(cyl(1.62, 1.62, 0.04, 72), "#1A0C6E", { p: [0, 0.0, 0] }).add(cyl(2.12, 2.12, 0.04, 72), dk, { p: [0, 0.02, 0] });
    // roads and the ruined mainland round the pit
    LANES.forEach((id) => { const a = ANG[id]; b.add(unitBox(), "#7A5AD8", { p: pol(a, 3.45, 0.018), r: [0, a, 0], s: [0.62, 0.05, 1.75] }); for (const s of [-1, 1]) for (let i = 0; i < 7; i++) { const p = pol(a, 2.72 + i * 0.23, 0.075); b.add(cyl(0.008, 0.01, 0.13, 6), "#F4F6FF", { p: [p[0] + Math.cos(a) * 0.33 * s, p[1], p[2] - Math.sin(a) * 0.33 * s] }); } });
    b.add(new THREE.LatheGeometry([[2.5, -0.1], [2.56, 0.05], [2.9, 0.045], [3.06, -0.06]].map(([x, y]) => new THREE.Vector2(x, y)), 96), "#4A2A90"); const fire = new Bag();
    for (let i = 0; i < 190; i++) { const a = (i / 190) * 6.2832 + rnd(i) * 0.02, near = Math.min(...LANES.map((id) => Math.abs(Math.atan2(Math.sin(a - ANG[id]), Math.cos(a - ANG[id]))))), front = Math.max(0, Math.cos(a)); if (near < 0.15) continue; const h = (0.07 + Math.pow(rnd(i * 3.1), 2) * 0.42) * (1 - 0.62 * front), r = 2.64 + rnd(i * 5.3) * 0.26, w = 0.05 + rnd(i * 7.7) * 0.05; b.add(unitBox(), i % 2 ? "#2A1272" : "#3E1A8E", { p: pol(a, r, 0.04 + h / 2), r: [(rnd(i * 9) - 0.5) * 0.12, a, (rnd(i * 11) - 0.5) * 0.14], s: [w, h, w] }); if (rnd(i * 2.7) > 0.45) fire.add(unitBox(), "#fff", { p: pol(a, r - w * 0.52, 0.05 + h * (0.2 + 0.6 * rnd(i * 4))), r: [0, a, 0], s: [0.014, 0.018, 0.006] }); }
    this.fires = glow("#FF7A18", 3); root.add(new THREE.Mesh(fire.geo(), this.fires));
    const top = new THREE.Mesh(b.geo(), new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.36, metalness: 0.15, clearcoat: 0.7, clearcoatRoughness: 0.2, envMapIntensity: 0.6 })); top.castShadow = top.receiveShadow = true; root.add(top);
    // sea
    const nm = waveTex().clone(); nm.repeat.set(2.2, 2.2); nm.needsUpdate = true; this.water = new THREE.MeshPhysicalMaterial({ color: "#0A26A8", roughness: 0.42, metalness: 0, clearcoat: 0.55, clearcoatRoughness: 0.3, envMapIntensity: 0.5, bumpMap: nm, bumpScale: 0.5 }); const sea = new THREE.Mesh(new THREE.RingGeometry(2.9, R_SEA, 96, 1), this.water); sea.rotation.x = -Math.PI / 2; sea.receiveShadow = true; root.add(sea);
    // four models, tide gates towards the pit
    this.isles = LANES.map((id) => { const s = new Island(id), h = new THREE.Group(), a = ANG[id], gate = Math.atan2(PLACE.tideGate[0], PLACE.tideGate[1]); s.root.position.set(0, 0, 0); h.position.set(...pol(a, R_ISLE, 0)); h.scale.setScalar(K); h.rotation.y = a + Math.PI - gate; h.add(s.root); root.add(h); this.holders.push(h); s.light.distance = 0.5; return s; });
    // rim: eight turns
    for (let i = 0; i < 8; i++) {
      const a0 = Math.PI / 2 + 0.03 + ((i * Math.PI) / 4), a1 = a0 + Math.PI / 4 - 0.06, sh = new THREE.Shape(); sh.absarc(0, 0, R_RIM - 0.06, -a1 + Math.PI, -a0 + Math.PI, false); sh.absarc(0, 0, R_SEA + 0.1, -a0 + Math.PI, -a1 + Math.PI, true);
      const m = new THREE.MeshPhysicalMaterial({ color: "#4A2CC0", roughness: 0.4, clearcoat: 0.5, emissive: PAL.blue, emissiveIntensity: 0, envMapIntensity: 0.5 }), g = mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.03, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 2, curveSegments: 22 }), m, [0, 0.055, 0], [-Math.PI / 2, 0, 0]); g.receiveShadow = true; root.add(g);
      const am = -(a0 + a1) / 2 + Math.PI, l = label(String(i + 1), 0.62, "#FFFFFF", 1); l.position.set(Math.cos(am) * 8.12, 0.12, -Math.sin(am) * 8.12); l.rotation.set(-Math.PI / 2, 0, 0); root.add(l); this.turns.push({ m, l });
    }
    this.days15 = new THREE.Group(); const t15 = text3("15 DAYS", 0.95, matte(PAL.sun, { emissive: col(PAL.sun, 0.5), roughness: 0.5 }), paint("#1A0E80", { roughness: 0.35 }), 0.24); t15.castShadow = true; this.days15.add(t15); root.add(this.days15);
    // dial
    this.dialM = new THREE.InstancedMesh(new THREE.BoxGeometry(0.083, 0.07, 0.3), new THREE.MeshBasicMaterial({ toneMapped: false }), 100); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0); for (let n = 1; n <= 100; n++) { const a = dial(n); m4.compose(new THREE.Vector3(...pol(a, 1.88, 0.075)), q.setFromAxisAngle(up, a), new THREE.Vector3(1, 1, 1)); this.dialM.setMatrixAt(n - 1, m4); this.dialM.setColorAt(n - 1, new THREE.Color(0, 0, 0)); } this.dialM.frustumCulled = false; root.add(this.dialM);
    for (const n of [1, 25, 50, 75, 100]) { const l = label(String(n), 0.2, "#FFFFFF", 1.1); l.position.set(...pol(dial(n), 2.3, 0.1)); l.rotation.x = -Math.PI / 2; root.add(l); }
    this.pin.add(mesh(new THREE.ConeGeometry(0.07, 0.18, 4), glow(PAL.green, 1.8), [0, 0.28, 0], [Math.PI, 0, 0])); this.pct = label("ODDS 60%", 0.3, PAL.lime, 1.4, 900, 4); this.pct.position.set(0.98, 0.62, 0.15); this.pin.add(this.pct); this.pin.position.set(...pol(dial(60), 1.88, 0)); root.add(this.pin);
    for (let i = 1; i <= 100; i++) { const l = label(String(i), 0.5, "#FFFFFF", 1.1); l.visible = false; root.add(l); this.num.push(l); }
    root.add(this.die.root, this.ref.root);
    // hordes, one per road
    this.hordes = LANES.map((_, i) => { const c = new Crowd(27, true, i % 3, DEAD_COATS); root.add(c.mesh); return c; });
    for (const id of LANES) { const a = ANG[id], m = glow("#FFFFFF", 0), r = mesh(new THREE.TorusGeometry(0.42, 0.025, 8, 40), m, pol(a, R_GATE, 0.1), [0, a, 0]) as THREE.Mesh<THREE.TorusGeometry, THREE.MeshBasicMaterial>, h = halo(PAL.yellow, 1.9, 0); h.position.set(...pol(a, R_GATE, 0.2)); root.add(r, h); this.flashes.push({ r, h }); }
    this.wave = new THREE.Mesh(new THREE.RingGeometry(0.1, R_SEA, 96, 1), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { r: { value: 0 }, k: { value: 0 } }, vertexShader: `varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`, fragmentShader: `varying vec2 p; uniform float r, k; void main(){ float d = length(p)-r; float a = smoothstep(-.9,0.,d)*step(d,0.)*.5 + smoothstep(.06,.0,abs(d))*1.6; gl_FragColor = vec4(vec3(.8,1.,.05)*a*k, 1.); }` })); this.wave.rotation.x = -Math.PI / 2; this.wave.position.y = 0.16; this.wave.renderOrder = 6; root.add(this.wave);
    // previews: a wall of light and crates of food over every model
    LANES.forEach((id) => { const p = pol(ANG[id], R_ISLE), w = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.86, 0.42, 64, 1, true), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { k: { value: 0 }, u: { value: 0 } }, vertexShader: `varying vec2 q; void main(){ q = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`, fragmentShader: `varying vec2 q; uniform float k, u; void main(){ if(q.y>u) discard; vec2 c = fract(q*vec2(40.,4.)); float l = max(smoothstep(.9,1.,c.x), smoothstep(.86,1.,c.y)); float top = smoothstep(.1,.0,u-q.y); gl_FragColor = vec4(vec3(.75,.9,1.)*(l*1.1+top*2.+.22)*k, 1.); }` })); w.position.set(p[0], 0.24, p[2]); w.renderOrder = 7; root.add(w); this.walls.push(w);
      const g = new THREE.Group(); for (let i = 0; i < 8; i++) { const c = mesh(rbox(0.17, 0.15, 0.17, 0.02), matte("#FFB82E", { emissive: "#FF8A00", emissiveIntensity: 0.35 }), [((i % 4) - 1.5) * 0.2, 0.08 + Math.floor(i / 4) * 0.16, 0]); c.add(mesh(unitBox(), matte("#8A3A10"), [0, 0, 0], [0, 0, 0], [0.175, 0.03, 0.175])); g.add(c); } shadows(g); g.position.set(p[0], 0.62, p[2]); root.add(g); this.crates.push(g); });
    // odds the referee writes for each AI's move (first-turn odds from the script)
    ([["juniper", "55%"], ["ledger", "60%"], ["cinder", "85%"]] as const).forEach(([id, t]) => { const g = new THREE.Group(), p = pol(ANG[id], R_ISLE - 0.2, 1.35); g.add(mesh(rbox(1.5, 0.82, 0.07, 0.08), paint("#1A0E80", { roughness: 0.35 })), mesh(rbox(1.58, 0.9, 0.04, 0.09), glow(AI[id].main, 1.1), [0, 0, -0.03])); const a = label("ODDS", 0.16, AI[id].lite, 1.3, 900, 6), c = label(t, 0.36, "#FFFFFF", 1.3); a.position.set(0, 0.22, 0.05); c.position.set(0, -0.11, 0.05); g.add(a, c); g.position.set(...p); root.add(g); this.oddsTags.push(g); });
    this.vault();
    // light
    this.ringLamp = glow("#FFD9A0", 2.4); root.add(mesh(new THREE.TorusGeometry(3.1, 0.13, 12, 90), this.ringLamp, [0, 8.4, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.TorusGeometry(3.1, 0.22, 10, 90), metal(br), [0, 8.62, 0], [Math.PI / 2, 0, 0])); for (let i = 0; i < 4; i++) { const a = (i / 4) * 6.28 + 0.4; root.add(mesh(cyl(0.03, 0.03, 4, 8), metal(br), pol(a, 3.1, 10.6))); }
    this.key = new THREE.SpotLight("#FFE4C4", 0, 40, 0.86, 0.7, 1.0); this.key.position.set(1.5, 11, 3.5); this.key.target.position.set(0, 0, 0); this.key.castShadow = true; this.key.shadow.mapSize.set(2048, 2048); this.key.shadow.bias = -0.0004; this.key.shadow.normalBias = 0.02; this.rimA = new THREE.PointLight(PAL.azure, 0, 26, 1.2); this.rimA.position.set(-11, 4.2, -7); this.rimB = new THREE.PointLight(PAL.pink, 0, 26, 1.2); this.rimB.position.set(11, 3.6, -6); this.hemi = new THREE.HemisphereLight("#5A6CFF", "#5A0A90", 0); this.pit = new THREE.PointLight("#FFF0E0", 0, 5, 1.4); this.pit.position.set(0.5, 2.6, 1.4); this.vaultL.position.set(-3.5, 1.2, -7.5); this.vaultL.target.position.set(0, 3.6, -16.8); root.add(this.vaultL, this.vaultL.target); root.add(this.key, this.key.target, this.rimA, this.rimB, this.hemi, this.pit);
  }
  private vault() {
    const { root } = this, R = 17, rows = 14, cols = 92, hh = 0.74, n = rows * cols, w = (2 * Math.PI * R) / cols, box = rbox(w - 0.07, hh - 0.07, 0.3, 0.04), fr = new THREE.InstancedMesh(box, new THREE.MeshPhysicalMaterial({ color: "#ffffff", roughness: 0.68, metalness: 0.15, envMapIntensity: 0.5 }), n), hd = new THREE.InstancedMesh(new THREE.TorusGeometry(0.11, 0.022, 6, 14, Math.PI), metal("#E8A828"), n); this.leds = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.035, 0.02), new THREE.MeshBasicMaterial({ toneMapped: false }), n); this.nLed = n;
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), c = new THREE.Color(), one = new THREE.Vector3(1, 1, 1), nul = new THREE.Vector3(0.0001, 0.0001, 0.0001);
    for (let i = 0; i < n; i++) { const r = Math.floor(i / cols), k = i % cols, a = (k / cols) * 6.28319, y = FLOOR + 0.5 + r * hh, hero = Math.abs(Math.atan2(Math.sin(a - Math.PI), Math.cos(a - Math.PI))) * R < 4.6 && y > 2.35 && y < 5.2; q.setFromAxisAngle(up, a + Math.PI); const s = hero ? nul : one; m.compose(new THREE.Vector3(...pol(a, R, y)), q, s); fr.setMatrixAt(i, m); fr.setColorAt(i, c.set(["#3A2CB0", "#4A32C4", "#3424A0", "#5A36C0"][Math.floor(rnd(i * 3.7) * 4)]).multiplyScalar(0.75 + 0.4 * rnd(i))); const p = pol(a, R - 0.17, y - 0.06); m.compose(new THREE.Vector3(...p), q.clone().multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.PI)), s); hd.setMatrixAt(i, m); m.compose(new THREE.Vector3(...pol(a, R - 0.16, y + 0.2)), q, s); this.leds.setMatrixAt(i, m); this.leds.setColorAt(i, c.set(0, 0, 0)); }
    fr.frustumCulled = hd.frustumCulled = this.leds.frustumCulled = false; root.add(fr, hd, this.leds);
    const b = new Bag(), br = "#E8A828"; for (let i = 0; i < 12; i++) { const a = ((i + 0.5) / 12) * 6.2832; b.add(rbox(0.7, 11, 0.7, 0.1), "#22128A", { p: pol(a, 16.7, FLOOR + 5.2), r: [0, a, 0] }).add(rbox(0.86, 0.3, 0.86, 0.06), br, { p: pol(a, 16.7, FLOOR + 0.2), r: [0, a, 0] }).add(rbox(0.86, 0.24, 0.86, 0.06), br, { p: pol(a, 16.7, FLOOR + 10.5), r: [0, a, 0] }); }
    b.add(new THREE.CylinderGeometry(17.3, 17.3, 14, 72, 1, true), "#12083E", { p: [0, 5, 0] }); b.add(new THREE.TorusGeometry(16.6, 0.2, 8, 96), br, { p: [0, FLOOR + 10.9, 0], r: [Math.PI / 2, 0, 0] });
    const shell = new THREE.Mesh(b.geo(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0.2, envMapIntensity: 0.45, side: THREE.DoubleSide })); root.add(shell);
    const fl = new THREE.Mesh(new THREE.CircleGeometry(17.2, 80), new THREE.MeshPhysicalMaterial({ color: "#1A0C68", roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.15, envMapIntensity: 0.5 })); fl.rotation.x = -Math.PI / 2; fl.position.y = FLOOR; fl.receiveShadow = true; root.add(fl); for (const r of [9.0, 10.6, 15.6]) root.add(mesh(new THREE.TorusGeometry(r, 0.025, 6, 120), glow(r === 15.6 ? PAL.pink : PAL.blue, 1.1), [0, FLOOR + 0.02, 0], [Math.PI / 2, 0, 0]));
    // three big drawers for the three rolls we just watched
    ([[42, PAL.green, "IT WORKS"], [9, PAL.cyan, "HUGE WIN"], [98, PAL.magenta, "DISASTER"]] as const).forEach(([v, c2, t], i) => {
      const g = new THREE.Group(); g.position.set((i - 1) * 2.75, 3.75, -16.75); const hull = new THREE.Group(); hull.add(mesh(rbox(2.5, 2.1, 0.34, 0.07), paint("#4A34C8", { roughness: 0.35 })), mesh(rbox(2.2, 1.8, 0.06, 0.05), paint("#2A1A98", { roughness: 0.4 }), [0, 0, 0.17])); for (const s of [-1, 1]) for (const z of [-1, 1]) hull.add(mesh(ball(0.07, 12), metal("#E8A828"), [s * 1.1, z * 0.9, 0.19])); g.add(hull);
      const card = new THREE.Group(), tl = label(t, 0.2, c2, 1.5, 900, 4), nl = label(String(v), 0.72, "#FFFFFF", 1.25); tl.position.set(0, -0.36, 0.06); nl.position.set(0, 0.16, 0.06); card.add(mesh(rbox(1.7, 1.15, 0.08, 0.07), paint("#14085A", { roughness: 0.4 })), mesh(rbox(1.78, 1.23, 0.05, 0.08), glow(c2, 1.2), [0, 0, -0.03]), tl, nl); root.add(card);
      const led = glow(PAL.pink, 0.2), bolt = mesh(rbox(1.2, 0.2, 0.16, 0.05), metal("#E8A828"), [0, -0.98, 0.3]); g.add(mesh(rbox(1.5, 0.08, 0.04, 0.02), led, [0, 0.84, 0.21]), bolt, mesh(rbox(0.2, 0.34, 0.2, 0.05), metal("#FFD070"), [-0.75, -0.98, 0.28]), mesh(rbox(0.2, 0.34, 0.2, 0.05), metal("#FFD070"), [0.75, -0.98, 0.28])); root.add(g); this.drawers.push({ g, led, card, bolt });
    });
  }
  /** one day of the table: lights, water, dial, die */
  update(f: number, o: { room: number; turns: number; odds: number; fifth: number; bad: number; throws: Throw[]; refY: number; refK: number; tilt: number; lamps: number[]; vault: number; led: (i: number) => number; pin: number }) {
    const c = new THREE.Color(); this.key.intensity = 46 * o.room; this.rimA.intensity = 26 * o.room; this.rimB.intensity = 22 * o.room; this.hemi.intensity = 0.36 * o.room; this.vaultL.intensity = 38 * o.vault; setGlow(this.ringLamp, "#FFD9A0", 0.3 + 2.4 * o.room); setGlow(this.fires, "#FF7A18", 2.6 + 0.8 * Math.sin(f * 0.17)); this.water.bumpMap!.offset.set(f * 0.0004, f * 0.00026);
    this.isles.forEach((s, i) => s.update(f, { lamp: o.lamps[i], lit: 0.84, spin: 2 + i * 1.7 + f * 0.016, tide: 0.4, beam: 0.8, near: 0.75 }));
    this.turns.forEach((t, i) => { const k = clamp01(o.turns - i); t.m.emissiveIntensity = 0.85 * k; t.l.material.color.set("#FFFFFF").multiplyScalar(0.5 + 1.0 * k); });
    // the throw in progress (or the last one)
    const T = [...o.throws].reverse().find((q) => f >= q.at) ?? null, d = this.die; d.root.visible = !!T; let cur = 0, rest = false; this.num.forEach((l) => (l.visible = false));
    if (T) {
      const t = clamp01((f - T.at) / (T.land - T.at)), e = 1 - Math.pow(1 - t, 2.4), r = 1.02 * (1 - e), ph = (1 - e) * 9.5, fall = clamp01((f - T.at) / 16), hop = t < 1 ? Math.abs(Math.sin(t * Math.PI * 3.2)) * 0.9 * Math.pow(1 - t, 1.6) : 0; rest = f >= T.land; const from = T === o.throws[0] ? 3.2 : 1.5;
      d.root.position.set(Math.sin(ph) * r, 0.6 + (1 - fall * fall) * from + hop, Math.cos(ph) * r * 0.8); this.q1.copy(d.face(T.n, new THREE.Vector3(0, 0.55, 0.83))); if (t < 1) { const z = Math.pow(1 - t, 1.5) * 9; this.q0.setFromEuler(this.e.set(z * 1.3, z * 2.1, z * 0.7)); this.q1.multiply(this.q0); } d.orient(this.q1); d.light(rest ? T.color : "#FFFFFF", rest ? 0.4 : 0.15);
      const sw = T.n + (1 - e) * 46 * Math.sin((f - T.at) * 0.21); cur = Math.max(1, Math.min(100, Math.round(rest ? T.n : Math.abs(sw) > 100 ? 100 - (Math.abs(sw) - 100) : Math.abs(sw)))); const l = this.num[cur - 1], pop = rest ? 1 + 0.35 * Math.exp(-(f - T.land) / 8) : 0.82; l.visible = fall >= 1 && f < T.land + 400; l.position.set(d.root.position.x, d.root.position.y + 0.94, d.root.position.z); l.scale.setScalar(pop); l.material.color.copy(col(rest ? T.color : "#FFFFFF", 1.15));
    }
    this.pit.intensity = 2.6 * o.room;
    for (let n = 1; n <= 100; n++) { const on = n <= o.odds, fi = n <= (o.odds / 5) * 1 && o.fifth > 0, ba = n >= 96; c.set(ba ? PAL.magenta : fi ? PAL.cyan : on ? PAL.green : "#3A22B0").multiplyScalar(ba ? 0.35 + 1.5 * o.bad : fi ? 0.5 + 1.5 * o.fifth : on ? 0.95 : 0.55); if (n === cur) c.set("#FFFFFF").multiplyScalar(rest ? 3 : 2.2); this.dialM.setColorAt(n - 1, c); } this.dialM.instanceColor!.needsUpdate = true;
    this.pin.visible = o.pin > 0.01; this.pin.scale.setScalar(Math.max(0.001, o.pin)); this.ref.root.position.set(0, o.refY, 0); this.ref.root.visible = o.refY < 8; this.ref.root.scale.setScalar(0.82); this.ref.update(f, { k: o.refK, tilt: o.tilt });
    for (let i = 0; i < this.nLed; i++) { const k = o.led(i); this.leds.setColorAt(i, c.set(k > 1 ? PAL.pink : PAL.blue).multiplyScalar(0.25 + 1.4 * Math.min(1, k))); } this.leds.instanceColor!.needsUpdate = true;
  }
  /** walk 0–1 = how far the hordes have come; hit = flash strength at the gates */
  horde(f: number, walk: number, show: number, hit: number) {
    this.hordes.forEach((h, n) => { const a = ANG[LANES[n]]; h.mesh.visible = show > 0.01; for (let i = 0; i < h.n; i++) { const row = Math.floor(i / 3), lane = (i % 3) - 1 + (rnd(i * 3.3) - 0.5) * 0.4, r = Math.min(R_GATE - 0.12 - row * 0.02, 2.75 + 1.45 * walk * 1.28 - row * 0.15 * (0.4 + 0.6 * Math.min(1, walk * 3)) - rnd(i) * 0.04), p = pol(a, Math.max(2.62, r), 0.045); h.put(i, p[0] + Math.cos(a) * lane * 0.17, p[1], p[2] - Math.sin(a) * lane * 0.17, a + (rnd(i * 7) - 0.5) * 0.4, walk > 0.01 && walk < 1 ? 1 : 0.2, 0.3 + 0.7 * rnd(i * 5), 0.08, 0.2 * show * (r > 2.62 ? 1 : 0.001)); } h.done(f * 1.4); });
    this.flashes.forEach(({ r, h }) => { r.material.color.set(PAL.yellow).multiplyScalar(4 * hit); r.visible = hit > 0.01; r.scale.setScalar(0.5 + 1.1 * (1 - hit)); h.material.color.set(PAL.yellow).multiplyScalar(1.1 * hit); });
  }
  /** light k of the eight turn plates */
  turnsTo(k: number) { this.turns.forEach((t, i) => { const q = clamp01(k - i); t.m.emissiveIntensity = 0.85 * q; t.l.material.color.set("#FFFFFF").multiplyScalar(0.5 + q); }); }
  shock(r: number, k: number) { this.wave.visible = k > 0.01; this.wave.material.uniforms.r.value = r; this.wave.material.uniforms.k.value = k; }
}
