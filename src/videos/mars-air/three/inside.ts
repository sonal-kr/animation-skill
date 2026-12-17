/**
 * Under the colony: the AI hall (a round server-cathedral with the breathing orb and three lift pads) and, one floor
 * below Juniper's pad, the council chamber (seven seats, seven vote lamps, one big OFF button, a window on night Mars).
 */
import * as THREE from "three";
import { AI, PAL } from "../palette";
import { canvasTex, col, FONT, fresnel, glow, group, halo, label, matte, mesh, metal, mixc, paint, rbox, setGlow, shadows, softTex, tube } from "./mats";
import { COUNCIL, Colonist, crowd } from "./colonist";
import { fbm } from "./mats";
import { rnd } from "./anim";

type V3 = [number, number, number];
export const HALL: V3 = [0, -100, -250];
export const HALL_R = 16;
export const PAD = { juniper: [-4.2, 0, -0.6] as V3, cinder: [0, 0, -3.9] as V3, ledger: [4.2, 0, -0.6] as V3 };
export const DROP = 15; // hall floor → council floor

/** soft vertical beam of light */
export function beam(c: string, r0: number, r1: number, h: number, k = 0.5) {
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { c: { value: col(c) }, k: { value: k } },
    vertexShader: `varying vec3 n; varying vec3 v; varying float y; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); n = normalize(normalMatrix*normal); v = normalize(-mv.xyz); y = uv.y; gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `varying vec3 n; varying vec3 v; varying float y; uniform vec3 c; uniform float k; void main(){ float f = abs(dot(normalize(n),normalize(v))); gl_FragColor = vec4(c*k*f*f*smoothstep(0.,.35,y)*(.25+.75*y), 1.); }`,
  });
  const o = new THREE.Mesh(new THREE.CylinderGeometry(r0, r1, h, 40, 1, true), m);
  return o as THREE.Mesh<THREE.CylinderGeometry, THREE.ShaderMaterial>;
}
const ringFloor = (r: number, w: number, m: THREE.Material, y = 0.02) => mesh(new THREE.RingGeometry(r - w / 2, r + w / 2, 96), m, [0, y, 0], [-Math.PI / 2, 0, 0]);
const panelTex = () => canvasTex(512, 512, (x) => {
  x.fillStyle = "#808080"; x.fillRect(0, 0, 512, 512); x.strokeStyle = "#202020"; x.lineWidth = 5;
  for (let i = 0; i < 26; i++) { const w = 60 + rnd(i) * 150, h = 40 + rnd(i + 30) * 120; x.globalAlpha = 0.8; x.strokeRect(Math.floor(rnd(i + 60) * 6) * 85, Math.floor(rnd(i + 90) * 8) * 64, w, h); }
  x.fillStyle = "#303030"; for (let i = 0; i < 60; i++) { x.beginPath(); x.arc(rnd(i + 7) * 512, rnd(i + 17) * 512, 3, 0, 7); x.fill(); }
}, false);

export class Hall {
  root = new THREE.Group();
  private orb = new THREE.Group(); private orbGlass = fresnel(PAL.cyan, 1.9, 2.0, 0.012); private orbLight = new THREE.PointLight(PAL.cyan, 0, 30, 1.5); private orbHalo = halo(PAL.cyan, 9, 0);
  private years: THREE.MeshBasicMaterial[] = []; private yl: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>[] = [];
  private strips: THREE.MeshBasicMaterial[] = [];
  beams: Record<"juniper" | "ledger" | "cinder", ReturnType<typeof beam>>; private rims = {} as Record<"juniper" | "ledger" | "cinder", THREE.MeshBasicMaterial>;
  spots = {} as Record<"juniper" | "ledger" | "cinder", THREE.PointLight>;
  emblems = {} as Record<"juniper" | "ledger" | "cinder", THREE.Group>; private em: { m: THREE.MeshBasicMaterial; c: string; k: number; id: string }[] = [];
  private orbBeam = beam(PAL.cyan, 1.1, 0.85, 1.2, 0.5);
  lift = new THREE.Group(); private motes: THREE.Mesh[] = []; private people: THREE.Group;
  readonly light = new THREE.HemisphereLight("#6A40FF", "#1A0060", 0.35);
  constructor() {
    const { root } = this, R = HALL_R; root.position.set(...HALL);
    const bump = panelTex(); bump.wrapS = bump.wrapT = THREE.RepeatWrapping; const fb = bump.clone(); fb.repeat.set(3, 3); bump.repeat.set(10, 3);
    const floor = new THREE.MeshStandardMaterial({ color: "#1C0A58", roughness: 0.24, metalness: 0.65, bumpMap: fb, bumpScale: 0.16, envMapIntensity: 0.7 });
    const wall = new THREE.MeshStandardMaterial({ color: "#2A1078", roughness: 0.5, metalness: 0.45, bumpMap: bump, bumpScale: 0.7, side: THREE.DoubleSide, envMapIntensity: 0.5 }), dark = metal("#1C0C50"), lav = metal("#5A30C8", { roughness: 0.28 });
    // floor with a hole for Juniper's lift
    const fs = new THREE.Shape(); fs.absarc(0, 0, R, 0, Math.PI * 2, false); const hole = new THREE.Path(); hole.absarc(PAD.juniper[0], -PAD.juniper[2], 1.42, 0, Math.PI * 2, true); fs.holes.push(hole);
    const fg = new THREE.ShapeGeometry(fs, 80), uv = fg.attributes.uv as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / R, uv.getY(i) / R);
    const fl = mesh(fg, floor, [0, 0, 0], [-Math.PI / 2, 0, 0]); fl.receiveShadow = true; root.add(fl);
    // wall, open at the front where the drain arrives
    root.add(mesh(new THREE.CylinderGeometry(R, R, 15, 72, 1, true, 0.14, Math.PI * 2 - 0.28), wall, [0, 7.5, 0]));
    root.add(mesh(rbox(5.2, 11, 0.5, 0.1), dark, [0, 10.6, R - 0.15]), mesh(rbox(5.2, 1.3, 0.5, 0.1), dark, [0, 0.4, R - 0.15]));
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * 6.283 + 0.131, x = Math.sin(a), z = Math.cos(a); if (z > 0.97) continue;
      const st = glow(i % 3 === 0 ? PAL.magenta : i % 3 === 1 ? PAL.purple : PAL.azure, 1.7); this.strips.push(st);
      root.add(mesh(rbox(1.1, 15, 0.9, 0.16), i % 2 ? dark : lav, [x * (R - 0.35), 7.5, z * (R - 0.35)], [0, a, 0]), mesh(rbox(0.1, 12.4, 0.06, 0.03), st, [x * (R - 0.86), 7.2, z * (R - 0.86)], [0, a, 0]));
      // server racks between the columns
      const b = a + 0.131, bx = Math.sin(b), bz = Math.cos(b), rk = canvasTex(64, 256, (c2) => { c2.fillStyle = "#000"; c2.fillRect(0, 0, 64, 256); for (let k = 0; k < 64; k++) { if (rnd(k + i * 70) < 0.45) continue; c2.globalAlpha = 0.3 + rnd(k * 3 + i) * 0.7; c2.fillStyle = [PAL.cyan, PAL.azure, PAL.magenta, PAL.lime][Math.floor(rnd(k + i) * 4)]; c2.fillRect(6 + (k % 4) * 14, 4 + Math.floor(k / 4) * 16, 9, 4); } });
      if (bz < 0.95) root.add(mesh(rbox(2.2, 6.4, 0.7, 0.1), new THREE.MeshStandardMaterial({ color: "#140640", roughness: 0.4, metalness: 0.5, emissive: "#fff", emissiveMap: rk, emissiveIntensity: 1.1 }), [bx * (R - 0.6), 3.2, bz * (R - 0.6)], [0, b + Math.PI, 0]));
    }
    root.add(mesh(new THREE.TorusGeometry(R - 0.4, 0.3, 10, 90), lav, [0, 12.6, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.SphereGeometry(R, 64, 20, 0, 6.3, 0, 1.57), wall, [0, 15, 0], [0, 0, 0], [1, 0.42, 1]));
    for (let i = 0; i < 3; i++) root.add(mesh(new THREE.TorusGeometry(3.2 + i * 2.6, 0.07, 8, 90), glow([PAL.cyan, PAL.purple, PAL.magenta][i], 1.5), [0, 20.6 - i * 1.0, 0], [Math.PI / 2, 0, 0]));
    // orb: the colony's people inside one bubble of air
    this.orb.position.set(0, 2.15, 1.2); root.add(this.orb);
    this.orb.add(mesh(new THREE.SphereGeometry(1.35, 48, 32), this.orbGlass)); this.orb.add(this.orbHalo);
    const pts: V3[] = []; for (let i = 0; i < 90; i++) { const r = Math.sqrt(rnd(i + 4)) * 4.6, a = i * 2.39996; pts.push([Math.cos(a) * r, 0, Math.sin(a) * r]); }
    this.people = crowd(pts, [PAL.cyan, PAL.azure, "#FFFFFF", PAL.orange, PAL.magenta]); this.people.scale.setScalar(0.2); this.people.position.y = -0.62; this.orb.add(this.people, mesh(new THREE.CylinderGeometry(1.1, 0.75, 0.16, 48), lav, [0, -0.7, 0]), mesh(new THREE.TorusGeometry(1.08, 0.02, 8, 64), glow(PAL.cyan, 2.5), [0, -0.63, 0], [Math.PI / 2, 0, 0]));
    for (let i = 0; i < 26; i++) { const m = mesh(new THREE.SphereGeometry(0.022, 8, 6), glow(PAL.cyan, 2.4)); this.motes.push(m); this.orb.add(m); }
    root.add(mesh(new THREE.CylinderGeometry(0.9, 1.3, 0.5, 48), dark, [0, 0.25, 1.2]), mesh(new THREE.TorusGeometry(0.92, 0.04, 8, 60), glow(PAL.cyan, 2.4), [0, 0.5, 1.2], [Math.PI / 2, 0, 0]));
    this.orbLight.position.set(0, 2.4, 1.2); root.add(this.orbLight);
    this.orbBeam.position.set(0, 1.05, 1.2); root.add(this.orbBeam);
    // four years = four rings
    for (let i = 0; i < 4; i++) { const m = glow(PAL.cyan, 0.05); this.years.push(m); const r = 1.6 + i * 0.42; const g = ringFloor(r, 0.13, m, 0.03); g.position.z = 1.2; root.add(g); const l = label(`YEAR ${i + 1}`, 0.17, PAL.cyan, 1.8); l.rotation.x = -Math.PI / 2; l.position.set(0, 0.05, 1.2 + r + 0.2); this.yl.push(l); root.add(l); }
    // lift pads
    this.beams = {} as Hall["beams"];
    for (const id of ["juniper", "cinder", "ledger"] as const) {
      const p = PAD[id], rim = glow(AI[id].main, 1.4), g = new THREE.Group(); this.rims[id] = rim; g.position.set(...p);
      g.add(mesh(new THREE.CylinderGeometry(1.36, 1.3, 0.3, 64), metal("#3A1C98", { roughness: 0.25 }), [0, -0.13, 0]), mesh(new THREE.TorusGeometry(1.28, 0.035, 10, 72), rim, [0, 0.03, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.TorusGeometry(0.8, 0.014, 8, 64), rim, [0, 0.03, 0], [Math.PI / 2, 0, 0]));
      if (id === "juniper") { this.lift.add(g); root.add(this.lift); } else { g.position.y = 0.16; root.add(g); }
      const b = beam(AI[id].main, 0.5, 1.5, 11, 0); b.position.set(p[0], 5.5, p[2]); root.add(b); this.beams[id] = b;
      const s = new THREE.PointLight(mixc(AI[id].main, "#FFFFFF", 0.72), 0, 9, 1.6); s.position.set(p[0] * 0.82, 3.6, p[2] + 1.8); root.add(s); this.spots[id] = s;
      const e = this.emblem(id); e.position.set(p[0], 3.15, p[2]); root.add(e); this.emblems[id] = e;
    }
    root.add(mesh(new THREE.TorusGeometry(1.44, 0.06, 8, 64), this.rims.juniper, [PAD.juniper[0], 0.02, PAD.juniper[2]], [Math.PI / 2, 0, 0]));
    shadows(root, false, true); root.add(this.light);
  }
  private g(id: string, c: string, k: number) { const m = glow(c, k); this.em.push({ m, c, k, id }); return m; }
  /** floating rule emblems: seven votes / a price tag and contract / one single line */
  private emblem(id: "juniper" | "ledger" | "cinder") {
    const g = new THREE.Group(), c = AI[id];
    if (id === "juniper") for (let i = 0; i < 7; i++) { const a = (i - 3) * 0.36; g.add(mesh(new THREE.SphereGeometry(0.085, 18, 12), this.g(id, i % 2 ? c.main : c.lite, 2.4), [Math.sin(a) * 0.95, Math.cos(a) * 0.95 - 0.75, 0]), mesh(new THREE.TorusGeometry(0.13, 0.012, 8, 28), this.g(id, c.main, 1.6), [Math.sin(a) * 0.95, Math.cos(a) * 0.95 - 0.75, 0])); }
    if (id === "ledger") { g.add(mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.07, 48), paint(PAL.orange), [-0.32, 0.05, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.TorusGeometry(0.3, 0.02, 8, 48), this.g(id, PAL.yellow, 2.4), [-0.32, 0.05, 0.04])); const d = label("$", 0.36, PAL.yellow, 2.4); d.position.set(-0.32, 0.05, 0.06); g.add(d); this.em.push({ m: d.material, c: PAL.yellow, k: 2.4, id }); g.add(mesh(rbox(0.5, 0.7, 0.02, 0.02), this.g(id, "#FFE9B0", 0.75), [0.36, 0.05, 0], [0, -0.2, 0.05])); for (let i = 0; i < 5; i++) g.add(mesh(rbox(0.34 - (i === 4 ? 0.14 : 0), 0.03, 0.01, 0.004), matte("#8A2A00"), [0.36 - (i === 4 ? 0.07 : 0), 0.25 - i * 0.1, 0.02], [0, -0.2, 0.05])); }
    if (id === "cinder") { g.add(mesh(rbox(1.3, 0.07, 0.07, 0.03), this.g(id, c.main, 3.2), [0, 0.1, 0])); const t = label("ONE RULE", 0.26, PAL.orange, 1.8, 900, 8); t.position.set(0, 0.4, 0); g.add(t); this.em.push({ m: t.material, c: PAL.orange, k: 1.8, id }); }
    return g;
  }
  update(f: number, p: { orb: number; years: number[]; spot: Record<"juniper" | "ledger" | "cinder", number>; room: number; liftY: number }) {
    const br = 1 + 0.07 * Math.sin((f / 96) * Math.PI * 2);
    this.orb.scale.setScalar(Math.max(0.001, 0.84 * p.orb) * br); this.orb.rotation.y = f * 0.006; this.orb.visible = p.orb > 0.02; this.orbBeam.material.uniforms.k.value = 0.5 * p.orb; this.orb.position.y = 2.15 + Math.sin(f / 37) * 0.05;
    this.orbGlass.uniforms.k.value = 2.1 * p.orb; this.orbLight.intensity = 62 * p.orb * br; (this.orbHalo.material as THREE.SpriteMaterial).color.copy(col(PAL.cyan, 0.15 * p.orb));
    this.motes.forEach((m, i) => { const t = (f / 96 + i / 26) % 1, a = i * 2.4, e = Math.acos(1 - 2 * rnd(i + 3)); const r = 1.2 + 1.7 * Math.abs(((t * 2) % 2) - 1); m.position.set(Math.sin(e) * Math.cos(a) * r, Math.cos(e) * r * 0.7, Math.sin(e) * Math.sin(a) * r); m.scale.setScalar(p.orb); });
    this.years.forEach((m, i) => setGlow(m, PAL.cyan, 0.06 + 2.4 * p.years[i])); this.yl.forEach((l, i) => { l.material.opacity = p.years[i]; });
    this.strips.forEach((m, i) => setGlow(m, [PAL.magenta, PAL.purple, PAL.azure][i % 3], 0.05 + 1.6 * p.room * (0.8 + 0.2 * Math.sin(f * 0.06 + i))));
    for (const id of ["juniper", "ledger", "cinder"] as const) { const k = p.spot[id]; this.beams[id].material.uniforms.k.value = 0.55 * k; this.spots[id].intensity = 30 * k; setGlow(this.rims[id], AI[id].main, 0.5 + 2.2 * k); const e = this.emblems[id]; e.visible = k > 0.01; e.scale.setScalar(Math.max(0.001, k * 1.35)); e.position.y = (id === "cinder" ? 3.35 : 3.15) + Math.sin(f / 31 + PAD[id][0]) * 0.05; e.rotation.y = Math.sin(f / 55) * 0.16; }
    this.em.forEach((e) => setGlow(e.m, e.c, e.k * Math.min(1, p.spot[e.id as "juniper"])));
    this.light.intensity = 0.12 + 0.4 * p.room; this.lift.position.y = p.liftY;
  }
}

/** painted night panorama for the council window */
function nightView() {
  return canvasTex(2048, 1024, (x) => {
    const g = x.createLinearGradient(0, 0, 0, 1024); g.addColorStop(0, "#06001E"); g.addColorStop(0.38, "#2A0078"); g.addColorStop(0.62, "#AA00FF"); g.addColorStop(0.74, "#FF00AA"); g.addColorStop(0.8, "#FFAA00"); g.addColorStop(1, "#FFAA00");
    x.fillStyle = g; x.fillRect(0, 0, 2048, 1024);
    for (let i = 0; i < 520; i++) { const y = rnd(i + 2) ** 1.4 * 620; x.globalAlpha = 0.25 + 0.75 * rnd(i + 8); x.fillStyle = i % 5 ? "#DDEBFF" : PAL.cyan; x.beginPath(); x.arc(rnd(i) * 2048, y, 0.8 + rnd(i + 5) ** 5 * 4, 0, 7); x.fill(); }
    x.globalAlpha = 1;
    const eg = x.createRadialGradient(1330, 250, 0, 1330, 250, 60); eg.addColorStop(0, "#FFFFFF"); eg.addColorStop(0.12, "#BFF6FF"); eg.addColorStop(0.3, "rgba(0,170,255,.55)"); eg.addColorStop(1, "rgba(0,170,255,0)"); x.fillStyle = eg; x.fillRect(1270, 190, 120, 120); // Earth
    const hills = (b: number, a: number, c: string, s: number) => { x.fillStyle = c; x.beginPath(); x.moveTo(0, 1024); for (let i = 0; i <= 2048; i += 8) { const n = fbm(i * 0.0045 * s + s * 10, s, 5), t = Math.min(1, Math.max(0, (n - 0.42) * 7)); x.lineTo(i, b - a * (t * 0.75 + n * 0.25)); } x.lineTo(2048, 1024); x.fill(); };
    hills(820, 120, "#B4108C", 1); hills(860, 110, "#6E00A8", 1.7); hills(910, 70, "#38007C", 2.6);
    for (const [cx, r] of [[520, 92], [980, 128], [1560, 84]]) { const dg = x.createRadialGradient(cx, 906, 0, cx, 906, r); dg.addColorStop(0, "rgba(0,255,242,.55)"); dg.addColorStop(0.75, "rgba(0,170,255,.28)"); dg.addColorStop(0.97, "rgba(0,255,242,.95)"); dg.addColorStop(1, "rgba(0,255,242,0)"); x.fillStyle = dg; x.beginPath(); x.arc(cx, 906, r, Math.PI, 0); x.fill(); for (let i = 0; i < 46; i++) { x.fillStyle = i % 3 ? PAL.orange : PAL.yellow; x.fillRect(cx + (rnd(i + cx) - 0.5) * r * 1.4, 900 - rnd(i * 2 + cx) * r * 0.55, 4, 5); } }
    hills(985, 60, "#14003E", 3.4);
  });
}

export class Council {
  root = new THREE.Group(); folk: Colonist[] = []; private vote: THREE.MeshBasicMaterial[] = []; private fill = new THREE.PointLight("#FFD9A8", 0, 22, 1.5); private green = new THREE.PointLight("#C8FFE0", 0, 12, 1.5);
  private big: THREE.MeshBasicMaterial[] = []; private tally: ReturnType<typeof label>[] = [];
  private strips: THREE.MeshBasicMaterial[] = []; private cap: THREE.Mesh; private capM = paint(PAL.magenta, { emissive: col(PAL.magenta, 0.5) }); offHide = false; private offLab: ReturnType<typeof label>; private cable: THREE.MeshBasicMaterial; private view: THREE.MeshBasicMaterial; private rim = glow(PAL.green, 1.5); private moon = new THREE.DirectionalLight(PAL.purple, 0);
  holo = new THREE.Group(); private holoM: THREE.MeshBasicMaterial[] = []; private tick = new THREE.Group(); private hemi = new THREE.HemisphereLight("#8A60FF", "#30007A", 0);
  diary = new THREE.Group(); words: ReturnType<typeof label>[] = []; private page: THREE.ShaderMaterial; private diaryBits: { m: THREE.MeshBasicMaterial; k: number; c: string }[] = [];
  /** painted panorama; hide it when the chamber stands in the real valley */
  viewMesh: THREE.Mesh;
  static readonly SEAT_R = 5.6;
  constructor(readonly at: V3) {
    const { root } = this, R = 11.5, H = 8.2; root.position.set(...at);
    const bump = panelTex(); bump.wrapS = bump.wrapT = THREE.RepeatWrapping; bump.repeat.set(9, 2); const fb = bump.clone(); fb.repeat.set(4, 4);
    const wall = new THREE.MeshStandardMaterial({ color: "#1E1478", roughness: 0.48, metalness: 0.4, bumpMap: bump, bumpScale: 0.6, side: THREE.DoubleSide, envMapIntensity: 0.5 }), floor = new THREE.MeshStandardMaterial({ color: "#180C5C", roughness: 0.4, metalness: 0.5, bumpMap: fb, bumpScale: 0.16, envMapIntensity: 0.62 });
    const dark = metal("#1C0C50"), lav = metal("#5A30C8", { roughness: 0.28 }), wood = paint("#5A1296", { roughness: 0.35 });
    const fl = mesh(new THREE.CircleGeometry(R, 72), floor, [0, 0, 0], [-Math.PI / 2, 0, 0]); root.add(fl);
    // wall with a window gap at the back (−z)
    const gap = 0.52; root.add(mesh(new THREE.CylinderGeometry(R, R, H, 72, 1, true, Math.PI + gap, Math.PI * 2 - gap * 2), wall, [0, H / 2, 0]));
    root.add(mesh(new THREE.RingGeometry(4.4, 9, 64), new THREE.MeshStandardMaterial({ color: "#1E1478", roughness: 0.5, metalness: 0.4, side: THREE.DoubleSide }), [0, 3.9, -R + 1.42]), mesh(new THREE.TorusGeometry(4.45, 0.26, 16, 80), lav, [0, 3.9, -R + 1.5]), mesh(new THREE.TorusGeometry(4.2, 0.045, 8, 80), glow(PAL.azure, 2), [0, 3.9, -R + 1.7]));
    for (const a of [0, Math.PI / 2]) root.add(mesh(rbox(0.12, 8.7, 0.14, 0.05), lav, [0, 3.9, -R + 1.45], [0, 0, a]));
    this.view = new THREE.MeshBasicMaterial({ map: nightView(), toneMapped: false, fog: false }); this.viewMesh = mesh(new THREE.PlaneGeometry(52, 26), this.view, [2, 9.6, -R - 13]); root.add(this.viewMesh);
    // ceiling with Juniper's shaft
    const cs = new THREE.Shape(); cs.absarc(0, 0, R, 0, 6.2832, false); const ho = new THREE.Path(); ho.absarc(0, 0, 1.6, 0, 6.2832, true); cs.holes.push(ho);
    root.add(mesh(new THREE.ShapeGeometry(cs, 64), wall, [0, H, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.TorusGeometry(1.66, 0.09, 10, 64), this.rim, [0, H - 0.04, 0], [Math.PI / 2, 0, 0]), mesh(new THREE.CylinderGeometry(1.6, 1.6, DROP - H, 48, 1, true), new THREE.MeshStandardMaterial({ color: "#2A1078", roughness: 0.45, metalness: 0.5, side: THREE.BackSide }), [0, H + (DROP - H) / 2, 0]));
    for (let i = 0; i < 5; i++) root.add(mesh(new THREE.TorusGeometry(1.56, 0.03, 8, 56), this.rim, [0, H + 0.7 + i * 1.35, 0], [Math.PI / 2, 0, 0]));
    // the machine storey between the two floors (seen while the lift passes)
    root.add(mesh(new THREE.CylinderGeometry(R, R, DROP - H, 60, 1, true), new THREE.MeshStandardMaterial({ color: "#1A0A50", roughness: 0.6, metalness: 0.3, side: THREE.BackSide }), [0, H + (DROP - H) / 2, 0]));
    for (let i = 0; i < 46; i++) { const a = rnd(i + 4) * 6.283, r = 4.2 + rnd(i + 70) * 6.6, w = 0.1 + rnd(i + 9) * 0.3, hh = DROP - H; if (Math.cos(a) > -0.1 && r < 6.5) continue; root.add(mesh(new THREE.CylinderGeometry(w, w, hh, 16), i % 3 ? lav : dark, [Math.sin(a) * r, H + hh / 2, Math.cos(a) * r])); for (let k = 0; k < 2; k++) root.add(mesh(new THREE.TorusGeometry(w + 0.03, 0.03, 8, 22), glow([PAL.cyan, PAL.magenta, PAL.lime, PAL.azure][i % 4], 1.9), [Math.sin(a) * r, H + 0.9 + rnd(i + k * 31) * (hh - 1.6), Math.cos(a) * r], [Math.PI / 2, 0, 0])); }
    for (let i = 0; i < 18; i++) { const a = -2.55 + (i / 17) * 5.1, st = glow(i % 2 ? PAL.azure : PAL.purple, 1.5); this.strips.push(st); root.add(mesh(rbox(0.8, H, 0.5, 0.12), i % 2 ? dark : lav, [Math.sin(a) * (R - 0.2), H / 2, Math.cos(a) * (R - 0.2)], [0, a, 0]), mesh(rbox(0.07, H - 1.6, 0.05, 0.02), st, [Math.sin(a) * (R - 0.48), H / 2, Math.cos(a) * (R - 0.48)], [0, a, 0])); }
    root.add(ringFloor(1.55, 0.06, this.rim), ringFloor(3.2, 0.03, this.rim));
    // plants, because Juniper
    for (const [x, z] of [[-6.6, -5.6], [6.6, -5.6], [-8.6, -1.6], [8.6, -1.6]] as const) { const g = group(mesh(new THREE.CylinderGeometry(0.5, 0.36, 0.8, 28), lav, [0, 0.4, 0])); for (let i = 0; i < 9; i++) { const a = i * 2.4, h = 0.9 + rnd(i + x) * 1.1; g.add(mesh(tube([[0, 0.7, 0], [Math.cos(a) * 0.25, 0.7 + h * 0.6, Math.sin(a) * 0.25], [Math.cos(a) * (0.6 + rnd(i) * 0.3), 0.7 + h, Math.sin(a) * 0.6]], 0.025, 12), matte("#0C7A3C")), mesh(new THREE.SphereGeometry(0.24, 14, 10), matte(i % 2 ? PAL.leaf : "#10C050", { roughness: 0.6 }), [Math.cos(a) * 0.62, 0.72 + h, Math.sin(a) * 0.6], [0.5, a, 0.4], [0.5, 0.1, 1.15])); } g.position.set(x, 0, z); root.add(g); }
    // curved council desk (opens towards Juniper at the origin)
    const S = Council.SEAT_R, arc = (r0: number, r1: number, y0: number, y1: number, m: THREE.Material, w = 1.22) => { const sh = new THREE.Shape(); sh.absarc(0, 0, r1, Math.PI / 2 - w, Math.PI / 2 + w, false); sh.absarc(0, 0, r0, Math.PI / 2 + w, Math.PI / 2 - w, true); const g = new THREE.ExtrudeGeometry(sh, { depth: y1 - y0, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 2, curveSegments: 56 }); const o = mesh(g, m, [0, y1, 0], [Math.PI / 2, 0, 0]); root.add(o); return o; };
    arc(S - 1.15, S - 0.5, 0.94, 1.0, wood); arc(S - 1.02, S - 0.92, 0, 0.94, lav, 1.18); arc(S - 1.05, S - 1.03, 0.84, 0.87, this.rim, 1.18); arc(S - 0.5, S + 1.6, 0, 0.2, dark, 1.3);
    COUNCIL.forEach((l, i) => {
      const a = (i - 3) * 0.345, x = Math.sin(a), z = Math.cos(a), c = new Colonist(l, i);
      c.root.position.set(x * S, 0.2 + 0.1, z * S); c.root.rotation.y = a + Math.PI; root.add(c.root); this.folk.push(c);
      root.add(mesh(rbox(0.62, 0.1, 0.56, 0.05), wood, [x * (S + 0.04), 0.69, z * (S + 0.04)], [0, a, 0]), mesh(rbox(0.66, 1.0, 0.12, 0.06), wood, [x * (S + 0.34), 1.15, z * (S + 0.34)], [0, a, 0]), mesh(new THREE.CylinderGeometry(0.07, 0.2, 0.5, 18), dark, [x * S, 0.44, z * S]));
      const vm = glow(PAL.purple, 0.6); this.vote.push(vm);
      const p = S - 0.98; root.add(mesh(new THREE.CylinderGeometry(0.1, 0.13, 0.05, 28), dark, [x * p, 1.06, z * p]), mesh(new THREE.SphereGeometry(0.088, 22, 14), vm, [x * p, 1.11, z * p]));
    });
    // vote board on the wall behind the council: seven lamps and the running count
    for (let i = 0; i < 7; i++) { const a = (i - 3) * 0.15, r = 9.9, m = glow(PAL.purple, 0.5); this.big.push(m); const g = group(mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.14, 40), dark, [0, 0, 0.06], [Math.PI / 2, 0, 0]), mesh(new THREE.TorusGeometry(0.44, 0.045, 10, 44), lav, [0, 0, -0.03]), mesh(new THREE.CircleGeometry(0.34, 36), m, [0, 0, -0.04], [0, Math.PI, 0])); g.position.set(Math.sin(a) * r, 3.55, Math.cos(a) * r); g.rotation.y = a; root.add(g); }
    for (let i = 0; i <= 7; i++) { const l = label(`${i} OF 7`, 0.62, i === 7 ? PAL.lime : PAL.white, i === 7 ? 1.7 : 1.1, 900, 8); l.position.set(0, 4.75, 9.7); l.rotation.y = Math.PI; l.visible = false; this.tally.push(l); root.add(l); }
    // the OFF button, wired to Juniper's pad
    const bz = S - 0.64, bx = 0.36; root.add(mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.09, 40), metal("#3A1C98"), [bx, 1.07, bz]), mesh(new THREE.TorusGeometry(0.175, 0.018, 8, 44), glow(PAL.orange, 2), [bx, 1.12, bz], [Math.PI / 2, 0, 0]));
    this.cap = mesh(new THREE.CylinderGeometry(0.135, 0.15, 0.1, 40), this.capM, [bx, 1.17, bz]); root.add(this.cap);
    this.offLab = label("OFF", 0.17, PAL.magenta, 2.4, 900, 6); this.offLab.position.set(bx, 1.52, bz); root.add(this.offLab);
    this.cable = glow(PAL.magenta, 1.2); root.add(mesh(tube([[bx, 0.82, bz - 0.5], [bx, 0.45, bz - 0.56], [bx * 0.9, 0.05, bz - 1.0], [0.45, 0.04, 2.9], [0.12, 0.04, 2.0], [0, 0.04, 1.3]], 0.03, 60), this.cable));
    // proposal hologram: a big thing Juniper wants to build
    const hm = (c: string, k: number) => { const m = glow(c, k, { transparent: true, opacity: 0.9 }); this.holoM.push(m); return m; }, hb = hm(PAL.azure, 1.6);
    const wire = (g: THREE.BufferGeometry, p: V3) => { const l = new THREE.LineSegments(new THREE.EdgesGeometry(g), new THREE.LineBasicMaterial({ color: col(PAL.azure, 2), toneMapped: false })); l.position.set(...p); this.holo.add(l); };
    wire(new THREE.BoxGeometry(0.5, 0.5, 0.45), [0, 0.25, 0]); wire(new THREE.CylinderGeometry(0.09, 0.09, 0.22, 8), [-0.12, 0.61, 0]); wire(new THREE.CylinderGeometry(0.09, 0.09, 0.22, 8), [0.12, 0.61, 0]); this.holo.add(mesh(new THREE.TorusGeometry(0.14, 0.012, 8, 32), hb, [0, 0.25, 0.23]), mesh(new THREE.TorusGeometry(0.14, 0.012, 8, 32), hb, [0, 0.25, -0.23]), mesh(new THREE.TorusGeometry(0.42, 0.008, 8, 48), hb, [0, 0, 0], [Math.PI / 2, 0, 0]));
    this.tick.add(mesh(tube([[-0.16, 0.02, 0], [-0.04, -0.12, 0], [0.2, 0.18, 0]], 0.032, 20), glow(PAL.lime, 3))); this.tick.position.set(0, 0.95, 0); this.holo.add(this.tick); root.add(this.holo);
    // diary: a pane of light with the entry written on it
    this.page = new THREE.ShaderMaterial({ transparent: true, depthWrite: true, side: THREE.DoubleSide, uniforms: { k: { value: 0 }, c: { value: col(PAL.green) } }, vertexShader: `varying vec2 u; void main(){ u = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }`, fragmentShader: `varying vec2 u; uniform float k; uniform vec3 c; void main(){ vec2 q = abs(u-.5)*vec2(1.5,1.); vec2 d = q-vec2(.75,.5)+.05; float r = length(max(d,0.))-.05; float e = smoothstep(.0,-.008,r); float l = smoothstep(-.016,-.004,r)*e; float g = smoothstep(.1,.0,abs(fract(u.y*7.)-.5)-.49)*.0; vec3 col = mix(vec3(.004,.02,.05), vec3(.0,.10,.06), u.y) + c*(l*1.5 + g); gl_FragColor = vec4(col, e*(.78+.22*l)*k); if (e*k < .02) discard; }` });
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.0), this.page); pane.renderOrder = 4; this.diary.add(pane);
    const bit = (o: ReturnType<typeof label>, p: V3, c: string, k: number) => { o.position.set(...p); o.renderOrder = 6; this.diaryBits.push({ m: o.material, k, c }); this.diary.add(o); return o; };
    const left = (t: string, h: number, c: string, k: number, x: number, y: number) => { const l = label(t, h, c, k, 900, 4), w = (l.geometry.parameters.width as number) - h * 1.375 * (60 / 220); return bit(l, [x + w / 2, y, 0.012], c, k); };
    left("JUNIPER'S DIARY", 0.062, PAL.lime, 1.2, -0.66, 0.4); left("DAY 1", 0.062, PAL.cyan, 1.1, 0.42, 0.4);
    const ln = mesh(rbox(1.34, 0.006, 0.004, 0.002), glow(PAL.green, 1.2)); ln.position.set(0, 0.33, 0.01); ln.renderOrder = 5; this.diary.add(ln); this.diaryBits.push({ m: ln.material as THREE.MeshBasicMaterial, k: 1.2, c: PAL.green });
    const L: [string, number][][] = [[["I", 0], ["would", 0], ["rather", 0]], [["be", 1], ["slow", 1]], [["than", 2], ["be", 2], ["wrong.", 2]]], big = 0.165;
    const mc = document.createElement("canvas").getContext("2d")!; mc.font = `900 160px ${FONT}`;
    L.forEach((row, r) => { let x = -0.66; row.forEach(([t]) => { const hot = t === "slow" || t === "wrong."; const l = label(t, big, hot ? PAL.lime : "#E8FFF2", hot ? 1.5 : 0.92); const w = (mc.measureText(t).width / 220) * big * 1.375; l.position.set(x + w / 2, 0.17 - r * 0.24, 0.014); x += w + 0.055; l.renderOrder = 6; this.diary.add(l); this.words.push(l); }); });
    root.add(this.diary);
    this.fill.position.set(0, 6.4, 2.4); this.green.position.set(0, 4.2, 1.4); this.moon.position.set(4, 6, -10); this.moon.target.position.set(0, 1, 0); root.add(this.fill, this.green, this.moon, this.moon.target, this.hemi);
    shadows(root, false, true); softTex();
  }
  update(f: number, p: { room: number; power: number; votes: number[]; press: number; holo: number; ok: number; night: number; diary: number; written: number[]; tickY?: number }) {
    const vc = (v: number) => (v > 0.02 ? PAL.lime : v < -0.02 ? PAL.magenta : PAL.purple); this.vote.forEach((m, i) => setGlow(m, vc(p.votes[i]), 0.5 + 3 * Math.abs(p.votes[i])));
    this.big.forEach((m, i) => setGlow(m, vc(p.votes[i]), 0.45 + 1.7 * Math.abs(p.votes[i]))); const nv = p.votes.filter((v) => v > 0.3).length; this.tally.forEach((l, i) => (l.visible = i === nv && p.room > 0.6 && f < 2120));
    const r = p.room * (1 - 0.82 * p.night); this.fill.intensity = 62 * r * (0.35 + 0.65 * p.power); this.green.intensity = 4 * p.room * p.power; this.hemi.intensity = 0.5 * p.room * (1 - 0.45 * p.night) ; this.moon.intensity = 0.9 * p.night * p.room;
    this.strips.forEach((m, i) => setGlow(m, i % 2 ? PAL.azure : PAL.purple, 0.06 + 1.4 * r * (0.25 + 0.75 * p.power)));
    setGlow(this.rim, PAL.green, 0.08 + 2 * p.room * p.power); this.cap.position.y = 1.17 - 0.05 * p.press; setGlow(this.cable, PAL.magenta, 0.35 + 4 * p.press); setGlow(this.offLab.material, PAL.magenta, 1.6 + 3 * p.press); this.offLab.visible = p.night < 0.5 && !this.offHide;
    this.view.color.setScalar(p.room * 1.05);
    this.holo.visible = p.holo > 0.01; this.holo.scale.setScalar(Math.max(0.001, p.holo)); this.holo.rotation.y = f * 0.025; this.tick.visible = p.ok > 0.01; this.tick.scale.setScalar(Math.max(0.001, p.ok)); this.tick.rotation.y = -f * 0.025 + (p.tickY ?? 0);
    const hc = mixc(PAL.azure, PAL.lime, p.ok); this.holoM.forEach((m) => m.color.copy(hc).multiplyScalar(1.8)); this.holo.children.forEach((c) => { const l = c as THREE.LineSegments; if (l.isLineSegments) (l.material as THREE.LineBasicMaterial).color.copy(hc).multiplyScalar(2.2); });
    this.diary.visible = p.diary > 0.01; this.page.uniforms.k.value = Math.min(1, p.diary); this.diaryBits.forEach((b) => { b.m.transparent = true; b.m.opacity = p.diary; });
    this.words.forEach((w, i) => { const k = p.written[i] ?? 0; w.visible = k > 0.01; w.scale.setScalar(0.7 + 0.3 * k); w.material.opacity = Math.min(1, k); });
    this.folk.forEach((c) => c.live(f));
  }
}
