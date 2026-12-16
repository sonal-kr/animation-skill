/**
 * Ledger's colony: a trading floor for air. Ticker walls, a 3D price chart, staff at their desks, an oxygen tank with a price tag,
 * a contract that unrolls from the ceiling, and an OFF button locked under glass. Local origin = room centre, floor y = 0.
 */
import * as THREE from "three";
import { PAL } from "../palette";
import { canvasTex, col, FONT, fresnel, glow, group, label, matte, mesh, metal, mixc, paint, rbox, setGlow, shadows, tube } from "./mats";
import { Colonist, EXTRAS } from "./colonist";
import { Diary } from "./diary";
import { rnd } from "./anim";

type V3 = [number, number, number];
export const ROOM = { hw: 12, back: -10, front: 9.5, h: 10 };
/** coin chute in the floor: the way down to Cinder */
export const CHUTE: V3 = [1.7, 0, -0.5];
export const CHUTE_R = 1.15;

const ticker = (seed: number, c: string) => {
  const t = canvasTex(2048, 96, (x) => {
    x.fillStyle = "#08001A"; x.fillRect(0, 0, 2048, 96); x.font = `900 58px ${FONT}`; x.textBaseline = "middle";
    const names = ["AIR", "ICE", "POWER", "HEAT", "WATER", "SLEEP", "LIGHT", "FOOD"]; let px = 20, i = seed;
    while (px < 1980) { const up = rnd(i * 7.7) > 0.3, n = names[i % names.length]; x.fillStyle = "#FFF4E0"; x.fillText(n, px, 52); px += x.measureText(n).width + 18; x.fillStyle = up ? PAL.lime : PAL.magenta; x.beginPath(); if (up) { x.moveTo(px, 66); x.lineTo(px + 34, 66); x.lineTo(px + 17, 34); } else { x.moveTo(px, 36); x.lineTo(px + 34, 36); x.lineTo(px + 17, 68); } x.fill(); px += 46; const v = `${(1 + rnd(i * 3.1) * 8).toFixed(1)}%`; x.fillText(v, px, 52); px += x.measureText(v).width + 56; i++; }
    x.globalCompositeOperation = "multiply"; x.fillStyle = c; x.globalAlpha = 0.25; x.fillRect(0, 0, 2048, 96);
  });
  t.wrapS = THREE.RepeatWrapping; return t;
};

export class Company {
  root = new THREE.Group(); staff: Colonist[] = []; badges: THREE.Group[] = []; diary: Diary;
  private tick: { t: THREE.Texture; v: number }[] = []; private bars: THREE.InstancedMesh; private barV: number[] = [];
  private tag = new THREE.Group(); private tagPivot = new THREE.Group(); private scroll: THREE.ShaderMaterial; private roll: THREE.Mesh; private stamps: ReturnType<typeof label>[] = [];
  private glassCase = new THREE.Group(); private lock = new THREE.Group(); private shackle = new THREE.Group(); private capM = paint(PAL.magenta, { emissive: col(PAL.magenta, 0.5) }); private liq = new THREE.Group(); private bub: THREE.InstancedMesh;
  private strips: THREE.MeshBasicMaterial[] = []; private screens: THREE.MeshBasicMaterial[] = []; private fill = new THREE.PointLight("#FFE2B0", 0, 26, 1.5); private warm = new THREE.PointLight(PAL.orange, 0, 20, 1.5); private hemi = new THREE.HemisphereLight("#FF9A40", "#3A0090", 0); private tankL = new THREE.PointLight(PAL.cyan, 0, 7, 1.6); coin: THREE.Group; private rim = glow(PAL.orange, 2);
  constructor(at: V3) {
    const { root } = this, { hw, back, front, h } = ROOM; root.position.set(...at);
    const dark = metal("#1C0A48"), lav = metal("#4A22B0", { roughness: 0.28 }), gold = paint(PAL.orange), wall = new THREE.MeshStandardMaterial({ color: "#2A0E6E", roughness: 0.5, metalness: 0.35, side: THREE.DoubleSide, envMapIntensity: 0.5 });
    const d = front - back, cz = (front + back) / 2;
    // floor with the coin chute cut out
    const fs = new THREE.Shape(); fs.moveTo(-hw, -front); fs.lineTo(hw, -front); fs.lineTo(hw, -back); fs.lineTo(-hw, -back); const ho = new THREE.Path(); ho.absarc(CHUTE[0], -CHUTE[2], CHUTE_R, 0, 6.2832, true); fs.holes.push(ho);
    root.add(mesh(new THREE.ShapeGeometry(fs, 48), new THREE.MeshStandardMaterial({ color: "#2A0C66", roughness: 0.3, metalness: 0.55, envMapIntensity: 0.7 }), [0, 0, 0], [-Math.PI / 2, 0, 0]));
    const line = glow(PAL.orange, 1.1); for (let i = -5; i <= 5; i++) root.add(mesh(rbox(0.035, 0.012, d, 0.005), line, [i * 2.2, 0.012, cz])); for (let i = 0; i < 9; i++) root.add(mesh(rbox(hw * 2, 0.012, 0.035, 0.005), line, [0, 0.012, back + 1 + i * 2.2]));
    root.add(mesh(new THREE.TorusGeometry(CHUTE_R + 0.06, 0.07, 10, 64), this.rim, [CHUTE[0], 0.03, CHUTE[2]], [Math.PI / 2, 0, 0]), mesh(new THREE.RingGeometry(CHUTE_R + 0.1, CHUTE_R + 0.5, 64), gold, [CHUTE[0], 0.02, CHUTE[2]], [-Math.PI / 2, 0, 0]));
    // shell
    root.add(mesh(new THREE.PlaneGeometry(hw * 2, h), wall, [0, h / 2, back]), mesh(new THREE.PlaneGeometry(d, h), wall, [-hw, h / 2, cz], [0, Math.PI / 2, 0]), mesh(new THREE.PlaneGeometry(d, h), wall, [hw, h / 2, cz], [0, -Math.PI / 2, 0]), mesh(new THREE.PlaneGeometry(hw * 2, d), wall, [0, h, cz], [Math.PI / 2, 0, 0]));
    for (let i = 0; i < 7; i++) { const x = -hw + 0.6 + (i * (hw * 2 - 1.2)) / 6, st = glow(i % 2 ? PAL.orange : PAL.magenta, 1.6); this.strips.push(st); root.add(mesh(rbox(0.9, h, 0.7, 0.14), i % 2 ? dark : lav, [x, h / 2, back + 0.3]), mesh(rbox(0.09, h - 1, 0.05, 0.02), st, [x, h / 2, back + 0.67])); }
    for (const s of [-1, 1]) for (let i = 0; i < 5; i++) { const z = back + 2 + i * 4, st = glow(i % 2 ? PAL.purple : PAL.orange, 1.5); this.strips.push(st); root.add(mesh(rbox(0.6, h, 0.9, 0.14), i % 2 ? lav : dark, [s * (hw - 0.25), h / 2, z]), mesh(rbox(0.05, h - 1, 0.09, 0.02), st, [s * (hw - 0.57), h / 2, z])); }
    for (let i = 0; i < 5; i++) { const st = glow("#FFE9C0", 1.3); this.strips.push(st); root.add(mesh(rbox(hw * 2 - 2, 0.12, 0.3, 0.05), st, [0, h - 0.15, back + 2 + i * 3.6])); }
    // ticker bands across the back wall
    [8.4, 7.55, 1.0].forEach((y, i) => { const t = ticker(i * 5 + 1, PAL.orange); t.repeat.x = 1.1; this.tick.push({ t, v: (i % 2 ? -1 : 1) * 0.0011 }); root.add(mesh(new THREE.PlaneGeometry(hw * 2 - 1.2, 0.74), new THREE.MeshBasicMaterial({ map: t, color: col("#FFFFFF", 1.15), toneMapped: false }), [0, y, back + 0.76])); });
    // price chart: solid 3D bars climbing to the right
    const NB = 26; this.bars = new THREE.InstancedMesh(rbox(0.52, 1, 0.3, 0.06), new THREE.MeshStandardMaterial({ color: "#FFFFFF", roughness: 0.4, emissive: "#FFFFFF", emissiveIntensity: 0 }), NB); for (let i = 0; i < NB; i++) { this.barV.push(0.7 + i * 0.135 + Math.sin(i * 1.3) * 0.42 + rnd(i) * 0.4); this.bars.setColorAt(i, (i % 5 === 3 ? mixc(PAL.magenta, PAL.magenta, 0) : mixc(PAL.purple, PAL.azure, i / NB)).multiplyScalar(0.62)); } root.add(this.bars); this.bars.position.set(0, 1.9, back + 1.0);
    // Ledger's dais
    root.add(mesh(new THREE.CylinderGeometry(1.5, 1.7, 0.26, 8), lav, [0, 0.13, -3.2], [0, Math.PI / 8, 0]), mesh(new THREE.CylinderGeometry(1.22, 1.22, 0.06, 8), gold, [0, 0.29, -3.2], [0, Math.PI / 8, 0]), mesh(new THREE.TorusGeometry(1.5, 0.03, 8, 8), glow(PAL.yellow, 2), [0, 0.27, -3.2], [Math.PI / 2, 0, Math.PI / 8]));
    // staff at their desks, facing the room
    const seats: V3[] = [[-3.6, 0, 0.9], [-5.7, 0, 0.5], [-7.8, 0, 0.1], [-4.8, 0, -2.0], [-6.9, 0, -2.4], [5.3, 0, 0.6], [7.4, 0, 0.2], [6.4, 0, -2.2], [8.5, 0, -2.5]];
    seats.forEach((p, i) => {
      const c = new Colonist({ ...EXTRAS[(i * 3 + 1) % EXTRAS.length], trim: PAL.orange }, i + 20), rot = p[0] < 0 ? 0.42 : -0.42, g = new THREE.Group(); g.position.set(...p); g.rotation.y = rot;
      c.root.position.set(0, 0.06, 0); g.add(c.root, mesh(rbox(0.5, 0.08, 0.46, 0.04), dark, [0, 0.46, 0]), mesh(new THREE.CylinderGeometry(0.05, 0.2, 0.44, 14), dark, [0, 0.22, 0]), mesh(rbox(0.48, 0.62, 0.07, 0.03), dark, [0, 0.8, -0.24]));
      const sc = glow(i % 2 ? PAL.cyan : PAL.orange, 1.0, { transparent: true, opacity: 0.5, side: THREE.DoubleSide }); this.screens.push(sc);
      g.add(mesh(rbox(1.35, 0.06, 0.62, 0.03), paint("#5A1296"), [0, 0.78, 0.62]), mesh(rbox(1.2, 0.72, 0.05, 0.03), lav, [0, 0.4, 0.78]), mesh(rbox(1.0, 0.05, 0.02, 0.01), glow(PAL.orange, 1.8), [0, 0.6, 0.81]), mesh(rbox(0.62, 0.36, 0.012, 0.01), sc, [0.22, 1.08, 0.72], [-0.12, 0, 0]));
      // floating staff card
      const card = canvasTex(256, 160, (x) => { x.fillStyle = PAL.orange; x.beginPath(); x.roundRect(0, 0, 256, 160, 26); x.fill(); x.fillStyle = "#1A0540"; x.beginPath(); x.roundRect(10, 10, 236, 140, 20); x.fill(); x.fillStyle = PAL.cyan; x.beginPath(); x.arc(52, 62, 20, 0, 7); x.fill(); x.beginPath(); x.roundRect(24, 88, 56, 44, 20); x.fill(); x.fillStyle = "#FFF4E0"; x.font = `900 46px ${FONT}`; x.fillText("STAFF", 96, 72); x.fillStyle = PAL.yellow; x.font = `900 36px ${FONT}`; x.fillText(`No. ${String(101 + i * 97).padStart(4, "0")}`, 96, 118); });
      const b = group(new THREE.Mesh(new THREE.PlaneGeometry(0.78, 0.49), new THREE.MeshBasicMaterial({ map: card, transparent: true, alphaTest: 0.3, toneMapped: false, side: THREE.DoubleSide, color: col("#FFFFFF", 1.05) }))); b.position.set(0, 1.86, 0.1); b.rotation.y = -rot; g.add(b); this.badges.push(b); this.staff.push(c); root.add(g);
    });
    // the priced oxygen tank
    const tk = new THREE.Group(); tk.position.set(3.35, 0, -2.6); root.add(tk);
    tk.add(mesh(new THREE.CylinderGeometry(0.98, 1.12, 0.4, 40), lav, [0, 0.2, 0]), mesh(new THREE.CylinderGeometry(0.86, 0.86, 2.5, 48, 1, true), fresnel(PAL.cyan, 1.5, 2.1, 0.03), [0, 1.65, 0]), mesh(new THREE.SphereGeometry(0.9, 36, 16, 0, 6.3, 0, 1.57), lav, [0, 2.9, 0], [0, 0, 0], [1, 0.45, 1]), mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.4, 18), dark, [0, 3.42, 0]), mesh(new THREE.TorusGeometry(0.24, 0.045, 10, 32), gold, [0, 3.62, 0], [Math.PI / 2, 0, 0]));
    for (const y of [0.45, 1.65, 2.88]) tk.add(mesh(new THREE.TorusGeometry(0.89, 0.05, 10, 56), y === 1.65 ? dark : gold, [0, y, 0], [Math.PI / 2, 0, 0]));
    this.liq.add(mesh(new THREE.CylinderGeometry(0.8, 0.8, 2.0, 40), new THREE.MeshStandardMaterial({ color: PAL.azure, emissive: PAL.cyan, emissiveIntensity: 0.42, roughness: 0.2, transparent: true, opacity: 0.86 }), [0, 1.42, 0]), mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.03, 40), glow(PAL.cyan, 1.5), [0, 2.43, 0])); tk.add(this.liq); const o2 = label("O₂", 0.62, "#FFFFFF", 1.1); o2.position.set(0, 1.5, 0.9); tk.add(o2);
    this.bub = new THREE.InstancedMesh(new THREE.SphereGeometry(0.035, 8, 6), glow("#CFFFFF", 1.4), 24); tk.add(this.bub); this.tankL.position.set(0, 1.8, 1.6); tk.add(this.tankL);
    // price tag on a cord, swings from the valve
    this.tagPivot.position.set(3.35, 3.55, -1.62); root.add(this.tagPivot);
    const tagT = canvasTex(512, 300, (x) => { x.clearRect(0, 0, 512, 300); x.fillStyle = PAL.yellow; x.beginPath(); x.moveTo(70, 0); x.lineTo(442, 0); x.lineTo(512, 70); x.lineTo(512, 270); x.arcTo(512, 300, 482, 300, 30); x.lineTo(30, 300); x.arcTo(0, 300, 0, 270, 30); x.lineTo(0, 70); x.closePath(); x.fill(); x.fillStyle = "#2A0A5E"; x.font = `900 170px ${FONT}`; x.textAlign = "center"; x.fillText("$", 92, 228); x.font = `900 70px ${FONT}`; x.textAlign = "left"; x.fillText("PER", 168, 148); x.fillText("BREATH", 168, 226); x.beginPath(); x.arc(256, 34, 18, 0, 7); x.fill(); });
    const tg = new THREE.Mesh(new THREE.PlaneGeometry(1.7, 1.0), new THREE.MeshBasicMaterial({ map: tagT, transparent: true, alphaTest: 0.4, toneMapped: false, color: col("#FFFFFF", 0.82), side: THREE.DoubleSide })); tg.position.y = -1.35; this.tag.add(mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.9, 8), glow(PAL.orange, 1.6), [0, -0.45, 0]), tg); this.tagPivot.add(this.tag);
    // the contract: a scroll from the ceiling
    const ct = canvasTex(640, 2240, (x) => {
      x.fillStyle = "#FFF0D8"; x.fillRect(0, 0, 640, 2240); x.fillStyle = PAL.orange; x.fillRect(0, 0, 26, 2240); x.fillRect(614, 0, 26, 2240); x.fillStyle = "#3A0E7A"; x.textAlign = "center"; x.font = `900 104px ${FONT}`; x.fillText("CONTRACT", 320, 1180); x.font = `900 40px ${FONT}`; x.fillText("LEDGER  ×  THE COLONY", 320, 1244);
      x.fillStyle = "#B070C8"; for (let i = 0; i < 24; i++) { const y = i < 10 ? 120 + i * 96 : 1310 + (i - 10) * 62; x.beginPath(); x.roundRect(80, y, 480 * (0.62 + 0.38 * rnd(i + 3)), 18, 9); x.fill(); if (i < 10) { x.beginPath(); x.roundRect(80, y + 36, 480 * (0.5 + 0.5 * rnd(i + 33)), 18, 9); x.fill(); } }
    });
    this.scroll = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { map: { value: ct }, k: { value: 0 }, e: { value: 0.85 } }, vertexShader: `varying vec2 u; void main(){ u = uv; vec3 p = position; p.z += sin(uv.y*5.)*.05; gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.); }`, fragmentShader: `varying vec2 u; uniform sampler2D map; uniform float k, e; void main(){ if (u.y < 1.-k) discard; vec3 c = texture2D(map, u).rgb; c *= e*mix(.55, 1., smoothstep(0., .12, u.y-(1.-k))); gl_FragColor = vec4(c,1.); }` });
    const sc = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 8.05, 1, 40), this.scroll); sc.position.set(-2.75, h - 1.4 - 4.025 + 1.0, -4.4); root.add(sc); this.roll = mesh(new THREE.CylinderGeometry(0.13, 0.13, 2.5, 24), paint("#FFE0B0", { roughness: 0.6 }), [-2.75, 5, -4.34], [0, 0, Math.PI / 2]); root.add(this.roll, mesh(new THREE.CylinderGeometry(0.16, 0.16, 2.7, 24), gold, [-2.75, h - 0.42, -4.4], [0, 0, Math.PI / 2]));
    [0, 1, 2].forEach((i) => { const l = label("KEPT", 0.36, i === 1 ? PAL.purple : PAL.magenta, 0.95, 900, 6); l.position.set(-3.1 + i * 0.36, 3.12 - i * 0.62, -4.3); l.rotation.z = [0.2, -0.14, 0.1][i]; this.stamps.push(l); root.add(l); });
    // the OFF button nobody may press
    const pd = new THREE.Group(); pd.position.set(-2.35, 0, -1.5); root.add(pd);
    const off = label("OFF", 0.2, PAL.magenta, 2.2, 900, 6); off.position.set(0, 0.72, 0.4); pd.add(mesh(new THREE.CylinderGeometry(0.34, 0.44, 1.0, 32), lav, [0, 0.5, 0]), mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.08, 36), dark, [0, 1.03, 0]), mesh(new THREE.TorusGeometry(0.27, 0.024, 8, 48), glow(PAL.orange, 2), [0, 1.08, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.CylinderGeometry(0.2, 0.225, 0.13, 40), this.capM, [0, 1.13, 0]), off);
    this.glassCase.add(mesh(new THREE.SphereGeometry(0.39, 40, 20, 0, 6.3, 0, 1.57), fresnel(PAL.yellow, 1.9, 1.8, 0.06), [0, 0.05, 0]), mesh(new THREE.TorusGeometry(0.39, 0.035, 10, 56), gold, [0, 0.03, 0], [Math.PI / 2, 0, 0])); pd.add(this.glassCase);
    this.lock.add(mesh(rbox(0.3, 0.25, 0.12, 0.04), gold), mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.13, 16), dark, [0, 0.015, 0.005], [Math.PI / 2, 0, 0]), mesh(rbox(0.026, 0.08, 0.13, 0.008), dark, [0, -0.035, 0.005])); this.shackle.add(mesh(new THREE.TorusGeometry(0.085, 0.024, 10, 28, Math.PI), lav, [0, 0.1, 0])); this.lock.add(this.shackle); pd.add(this.lock);
    // diary + coin
    this.diary = new Diary({ title: "LEDGER'S DIARY", day: "DAY 1", main: PAL.orange, lite: PAL.yellow, paper: [0.13, 0.045, 0.02], size: 0.148, rows: [["Air", "is", "a", "resource."], ["Resources"], ["have", "prices."]], hot: ["resource.", "prices."] }); root.add(this.diary.root);
    this.coin = makeCoin(); root.add(this.coin);
    this.fill.position.set(0, 8, 3); this.warm.position.set(-1, 4.5, -7.5); root.add(this.fill, this.warm, this.hemi); shadows(root, false, true);
  }
  update(f: number, p: { room: number; badge: number[]; tag: number; scroll: number; stamps: number[]; glass: number; lock: number; diary: number; written: number[]; dim: number }) {
    const r = p.room * (1 - 0.6 * p.dim); this.fill.intensity = 44 * r; this.warm.intensity = 12 * r; this.hemi.intensity = 0.55 * p.room * (1 - 0.4 * p.dim); this.tankL.intensity = 9 * r;
    this.strips.forEach((m) => { m.userData.c ??= m.color.clone(); m.color.copy(m.userData.c as THREE.Color).multiplyScalar(0.08 + 0.92 * r); });
    this.tick.forEach(({ t, v }) => (t.offset.x = f * v));
    const m4 = new THREE.Matrix4(); this.barV.forEach((v, i) => { const h = Math.max(0.02, v * Math.min(1, Math.max(0, p.room * 1.8 - i * 0.03)) * (1 + 0.05 * Math.sin(f / 17 + i))); m4.makeScale(1, h, 1).setPosition((i - 12.5) * 0.78, h / 2, 0); this.bars.setMatrixAt(i, m4); }); this.bars.instanceMatrix.needsUpdate = true;
    (this.bars.material as THREE.MeshStandardMaterial).emissiveIntensity = 0; this.screens.forEach((m, i) => (m.opacity = 0.35 + 0.2 * Math.sin(f / 9 + i * 2) ** 2));
    this.badges.forEach((b, i) => { const k = p.badge[i]; b.visible = k > 0.01; b.scale.setScalar(Math.max(0.001, k)); b.position.y = 1.86 + Math.sin(f / 26 + i) * 0.02; });
    const tt = p.tag; this.tag.visible = tt >= 0; const sw = tt < 0 ? 0 : 1.9 * Math.exp(-tt / 34) * Math.cos(tt / 8.6); this.tagPivot.rotation.set(0.06 * Math.sin(f / 30), 0, sw + 0.03 * Math.sin(f / 37));
    this.scroll.uniforms.k.value = p.scroll; this.scroll.uniforms.e.value = 0.82 * (0.25 + 0.75 * r); this.roll.visible = p.scroll > 0.01; this.roll.position.y = ROOM.h - 0.4 - p.scroll * 8.05; this.roll.rotation.x = p.scroll * 40;
    this.stamps.forEach((l, i) => { const k = p.stamps[i]; l.visible = k > 0.01 && ROOM.h - 0.4 - p.scroll * 8.05 < l.position.y - 0.12; l.scale.setScalar(k < 1 ? 2.2 - 1.2 * k : k); });
    this.glassCase.position.y = 1.06 + (1 - p.glass) * 2.6; this.glassCase.visible = p.glass > 0.01; this.lock.visible = p.lock > 0.01; this.lock.position.set(0, 1.12 + (1 - Math.min(1, p.lock)) * 1.2, 0.42); this.lock.scale.setScalar(Math.max(0.01, Math.min(1.15, p.lock))); this.shackle.position.y = 0.05 * (1 - Math.min(1, p.lock));
    for (let i = 0; i < 24; i++) { const t = (f / (70 + rnd(i) * 60) + rnd(i + 2)) % 1, a = rnd(i + 5) * 6.28, q = Math.sqrt(rnd(i + 8)) * 0.7; m4.makeTranslation(Math.cos(a) * q, 0.5 + t * 1.9, Math.sin(a) * q); this.bub.setMatrixAt(i, m4); } this.bub.instanceMatrix.needsUpdate = true;
    setGlow(this.rim, PAL.orange, 0.4 + 1.8 * p.room); this.diary.update(p.diary, p.written);
    this.staff.forEach((c, i) => { const s = Math.sin(f / 5 + i * 2), s2 = Math.sin(f / 6.3 + i); c.pose({ sit: 1, spine: [0.1, 0, 0], head: [0.1 + 0.03 * Math.sin(f / 50 + i), 0.12 * Math.sin(f / 70 + i * 2), 0], shL: [0.72 + 0.03 * s, 0.12, 0.06], elL: 0.98 + 0.06 * s, shR: [0.72 + 0.03 * s2, -0.12, -0.06], elR: 0.98 + 0.06 * s2 }); c.live(f); });
  }
}

export function makeCoin(r = 0.16) {
  const gold = paint(PAL.orange, { metalness: 0.7, roughness: 0.22 }), g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(r, r, r * 0.22, 40), gold), mesh(new THREE.TorusGeometry(r * 0.86, r * 0.07, 8, 44), glow(PAL.yellow, 2.2), [0, r * 0.115, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.TorusGeometry(r * 0.86, r * 0.07, 8, 44), glow(PAL.yellow, 2.2), [0, -r * 0.115, 0], [Math.PI / 2, 0, 0]));
  for (const s of [-1, 1]) { const d = label("$", r * 1.1, PAL.yellow, 2); d.rotation.x = (-s * Math.PI) / 2; d.position.y = s * r * 0.13; g.add(d); }
  return g;
}

/** cut-away bedrock between two rooms: layers, buried pipes, lit veins */
export function strata(w: number, h: number) {
  const t = canvasTex(512, 1024, (x) => {
    const cs = ["#2A0A66", "#4A0E86", "#7A1292", "#3A0A70", "#A0188A", "#54108C", "#28085A", "#8A1488"]; x.fillStyle = cs[0]; x.fillRect(0, 0, 512, 1024);
    for (let i = 0; i < 15; i++) { x.fillStyle = cs[i % cs.length]; x.beginPath(); x.moveTo(0, 1024); for (let k = 0; k <= 512; k += 16) x.lineTo(k, i * 70 + Math.sin(k * 0.014 + i) * 16 + rnd(i * 40 + k) * 10); x.lineTo(512, 1024); x.fill(); }
    for (let i = 0; i < 60; i++) { x.fillStyle = i % 3 ? "rgba(255,170,0,.35)" : "rgba(20,0,60,.6)"; x.beginPath(); x.ellipse(rnd(i) * 512, rnd(i + 99) * 1024, 6 + rnd(i + 5) * 20, 4 + rnd(i + 6) * 10, rnd(i) * 3, 0, 7); x.fill(); }
  });
  const g = group(new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9, emissive: "#ffffff", emissiveMap: t, emissiveIntensity: 0.22 })));
  const lav = metal("#5A30C8", { roughness: 0.28 });
  [[0.14, PAL.cyan], [0.34, PAL.orange], [0.62, PAL.magenta], [0.82, PAL.lime]].forEach(([v, c], i) => { const y = h * ((v as number) - 0.5); g.add(mesh(new THREE.CylinderGeometry(0.2 + (i % 2) * 0.08, 0.2 + (i % 2) * 0.08, w, 18), lav, [0, y, 0.35], [0, 0, Math.PI / 2])); for (let k = 0; k < 3; k++) g.add(mesh(new THREE.TorusGeometry(0.25 + (i % 2) * 0.08, 0.035, 8, 24), glow(c as string, 2.2), [(k - 1) * w * 0.3, y, 0.35], [0, Math.PI / 2, 0])); });
  void tube; void matte;
  return g;
}
