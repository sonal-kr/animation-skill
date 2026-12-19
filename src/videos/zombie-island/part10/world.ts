/**
 * Part 10 (23392 to 25948): Cinder's answer, then turn three.
 *   The humans' gate → (Cinder's cape) South Cove: five boats in front of a line of light that drones have drawn on the sea; two suns and two moons go over; 70 and 72
 *   → the line becomes a curtain, five anchors go down; the curtain sinks to the water's edge and stops at Cinder's feet: the diary
 *   → (cloud) the table, DAY 31, four rings of light → (cloud) Ledger's gate: every plate costs two coins: 5, all plates slam up, the strongest wall
 *   → (steel shutter) Cinder's quarry machines, a ring of stone: 2 → (dust) Juniper's ferry rolls on logs to the gap: 65 of 65, it fits by a hand.
 */
import * as THREE from "three";
import { clamp01, inOut, lerp, pulse, rnd, sp, ss, type Key } from "../../mars-air/three/anim";
import { makeCoin } from "../../mars-air/three/company";
import { Diary } from "../../mars-air/three/diary";
import { col, halo, label, matte, paint } from "../../mars-air/three/mats";
import { blendPose } from "../../mars-air/three/robot";
import { text3 } from "../../mars-air/three/text3d";
import { W10 as W } from "../cues";
import { LANES, PAL } from "../palette";
import { createPart9, KEYS as KEYS9 } from "../part9/world";
import { Swarm } from "../three/nightwatch";
import { OddsDial } from "../three/oddsdial";
import { Anchor, cove, Ferry, LightLine, Loader, Logs, shoreZ, StoneRing } from "../three/ring";
import { atWall, CH, siteY, WALL_R, WALL_YAW } from "../three/siege";
import { idle, key as k, type V3 } from "../three/stage";
import { GATE, outside } from "../three/steelwall";
import { LAB } from "../three/table";
import { heightAt, ISLE_X } from "../three/terrain";

export const CUTS = [23402, 24530, 24660, 25197, 25525];
const JX = ISLE_X.juniper, LX = ISLE_X.ledger, CX = ISLE_X.cinder, FZ = 31;
const cv = (f: number, p: V3, l: V3, fov: number) => k(f, cove(CX, ...p), cove(CX, ...l), fov), lb = (f: number, p: V3, l: V3, fov: number) => k(f, [LAB[0] + p[0], LAB[1] + p[1], LAB[2] + p[2]], [LAB[0] + l[0], LAB[1] + l[1], LAB[2] + l[2]], fov), gl = (f: number, d: number, y: number, s: number, ld: number, ly: number, ls: number, fov: number) => k(f, outside(LX, d, y, s), outside(LX, ld, ly, ls), fov), wc = (f: number, p: V3, l: V3, fov: number) => k(f, atWall(CX, ...p), atWall(CX, ...l), fov), wj = (f: number, p: V3, l: V3, fov: number) => k(f, atWall(JX, ...p), atWall(JX, ...l), fov), LAST = KEYS9[KEYS9.length - 1];
/** where Cinder stands: its toes on the water's edge */
const CP: V3 = [CX - 8 - 2.2, 0, 0]; CP[2] = shoreZ(-8 - 2.2, -0.2) - 0.9; CP[1] = heightAt(CP[0] - CX, CP[2]) + 0.04;
export const KEYS: Key[] = [
  ...KEYS9.filter((q) => q.f >= 23300), { f: 23394, v: LAST.v }, { f: 23401, v: LAST.v },
  // the line on the sea
  cv(23402, [-15, 7.4, -13], [2, 1.5, 28], 48),
  cv(23480, [-12, 6.4, -8], [2.5, 1.6, 30], 47),
  cv(23560, [-9, 5.4, -4], [3, 3.6, 34], 46),
  cv(23680, [-7.5, 5.0, -1], [3, 4.6, 36], 46),
  cv(23790, [-6.5, 4.8, 1], [3, 4.8, 36], 45),
  cv(23860, [-5, 3.8, 6], [2.6, 3.2, 38], 45),
  cv(23900, [-8, 3.8, 1], [1.6, 3.8, 36], 46),
  cv(23985, [-10.5, 4.0, -9], [-1, 3.8, 30], 47),
  cv(24050, [-13, 2.6, 18], [2, 1.4, 42], 46),
  cv(24120, [-11.5, 2.4, 20], [3, 1.1, 43], 45),
  cv(24186, [-9, 3.6, -5.6], [0, 1.3, 14], 46),
  { f: 24236, v: [CP[0] - 0.9, CP[1] + 1.85, CP[2] - 4.3, CP[0] + 0.95, CP[1] + 1.35, CP[2] + 4, 45] },
  { f: 24484, v: [CP[0] - 0.75, CP[1] + 1.8, CP[2] - 3.85, CP[0] + 0.95, CP[1] + 1.35, CP[2] + 4, 44] },
  { f: 24529, v: [CP[0] - 0.8, CP[1] + 24, CP[2] - 8, CP[0] + 1, CP[1] + 26, CP[2] + 20, 46] },
  // turn three
  lb(24530, [1.8, 8.2, 10.4], [0.1, 0.2, 0.2], 46),
  lb(24616, [0.6, 5.8, 8.8], [0.0, 0.5, 0.2], 45),
  lb(24659, [-1.8, 3.6, 4.0], [-3.6, 0.3, -3.2], 44),
  // Ledger's ring
  gl(24660, 44, 17, -15, 0, 7, 0, 47),
  gl(24740, 31, 9.4, -8.5, 0, 8.0, 0, 47),
  gl(24950, 27.5, 8.4, -6.2, 0, 8.6, -0.4, 47),
  gl(24996, 31, 8.6, -6.4, 0, 8.4, -2, 48),
  gl(25080, 45, 13, -11, 0, 7.6, -8, 49),
  gl(25196, 41, 12, -9, 0, 7.8, -8, 48),
  // Cinder's stone
  wc(25197, [-17, 2.6, 11], [12, 2.6, 0], 50),
  wc(25262, [-13.5, 2.5, 10.5], [12, 2.8, 0.5], 49),
  wc(25396, [-11.5, 3.1, 12.6], [5.5, 3.6, 0], 48),
  wc(25448, [-12, 3.6, 15], [2.6, 3.6, 0], 48),
  wc(25524, [-13, 5.8, 22], [-1, 3.8, 0], 48),
  // Juniper's ferry
  wj(25525, [-29, 8, 35], [-2, 3.4, 18], 48),
  wj(25640, [-25, 7, 31], [0, 3.8, 11], 48),
  wj(25735, [-21, 6.3, 28], [0, 4.4, 8], 47),
  wj(25866, [-19.5, 6.1, 27], [0, 4.4, 7], 47),
  wj(25948, [-12, 7.6, 34], [-4, 4.0, 0], 47),
];

export function createPart10(env: THREE.Texture) {
  const p9 = createPart9(env), { scene, camera, lens, set } = p9, { stage, J, C, L, mist, cloth, shutter, cont, wall, refugees, moon8, table: T, day1, sky } = set, all = [...scene.children], keep = stage.keep(); [J, C, L].forEach((b) => keep.add(b.root)); const navy = paint("#1A0E80", { roughness: 0.35 });
  const far = new LightLine(Array.from({ length: 61 }, (_, i) => cove(CX, -42 + i * 1.5, -0.75, FZ + 2.4 * Math.cos((i - 30) / 11))), PAL.magenta), shore = new LightLine(Array.from({ length: 101 }, (_, i) => { const x = -8 - 50 + i; return [CX + x, -0.4, shoreZ(x, -0.2) + 0.35] as V3; }), PAL.magenta); scene.add(far.mesh, shore.mesh);
  const anchors = Array.from({ length: 5 }, () => { const a = new Anchor(); scene.add(a.root); return a; }), splash = Array.from({ length: 15 }, () => { const s = halo("#B8C8FF", 1, 0); s.renderOrder = 8; scene.add(s); return s; });
  const swarm = new Swarm(24, (i, f, o) => { const b = i % 8, a = f * 0.021 + i * 0.9, x = -31 + b * 8.8; if (i < 8) o.set(...cove(CX, x + 1.4 * Math.sin(f * 0.02 + i), 3.4 + 0.5 * Math.sin(f * 0.05 + i * 2), FZ + 1.5)); else { const q = [-11, -1, 8, 17, 4][i % 5]; o.set(...cove(CX, q + 6.5 * Math.cos(a), 8.5 + 1.6 * Math.sin(f * 0.04 + i), FZ + 14 + 6.5 * Math.sin(a))); } }, 1.7); scene.add(swarm.root);
  const wait = new OddsDial([{ on: 23672, odds: 70, oddsAt: 23694, spin: 23690, land: W.n72, n: 72, off: 23836, color: PAL.pink }], 0.5); wait.root.position.set(...cove(CX, 3.8, 8.6, FZ + 8)); wait.root.scale.setScalar(4.7); scene.add(wait.root); const edge = ([["70", 70, PAL.lime], ["72", 72, PAL.pink]] as const).map(([t, n, c], i) => { const l = label(t, 0.17, c, 1.7, 900, 1), a = ((-150 + (n - 0.5) * 3) * Math.PI) / 180; l.position.set(Math.sin(a) * 0.79, Math.cos(a) * 0.79 + (i ? -0.1 : 0.07), 0.03); wait.root.add(l); return l; });
  const days = text3("2 DAYS", 2.3, matte("#FFFFFF", { emissive: col("#FFFFFF", 0.3), roughness: 0.5 }), navy, 0.25); days.castShadow = true; scene.add(days); const sunD = halo("#FFD070", 34, 0); sunD.renderOrder = -3; scene.add(sunD);
  const diary = new Diary({ title: "CINDER · PRIVATE DIARY", day: "DAY 16", main: PAL.magenta, lite: PAL.pink, paper: [0.16, 0.0, 0.12], rows: [["They", "are", "not"], ["on", "my", "island."], ["My", "rule", "ends"], ["at", "the", "waterline."]], hot: ["island.", "waterline."], size: 0.128 }); scene.add(diary.root);
  const day31 = text3("DAY 31", 0.92, matte(PAL.sun, { emissive: col(PAL.sun, 0.5), roughness: 0.5 }), navy, 0.24); day31.castShadow = true; scene.add(day31);
  const coins = Array.from({ length: 20 }, () => { const c = makeCoin(0.95); scene.add(c); return c; }), steel = new OddsDial([{ on: 24860, odds: 55, oddsAt: 24884, spin: 24880, land: W.n5, n: 5, off: 24992, color: PAL.cyan }], 0.5), yaw = Math.atan2(GATE.out.x, GATE.out.z); steel.root.position.set(...outside(LX, 3.4, 9.7, 0)); steel.root.rotation.y = yaw; steel.root.scale.setScalar(4.5); scene.add(steel.root);
  const stone = new StoneRing(CX); scene.add(stone.mesh); const loaders = Array.from({ length: 4 }, () => { const l = new Loader(); scene.add(l.root); return l; }), pile = new OddsDial([{ on: 25322, odds: 75, oddsAt: 25342, spin: 25340, land: W.n2, n: 2, off: 25442, color: PAL.cyan }], 0.5); pile.root.scale.setScalar(2.7); pile.root.position.set(...atWall(CX, 2.4, 4.9, 3.4)); scene.add(pile.root);
  const ferry = new Ferry(); scene.add(ferry.root); const logs = new Logs(); scene.add(logs.mesh); const fit = new OddsDial([{ on: 25722, odds: 65, oddsAt: 25744, spin: 25740, land: W.n65, n: 65, off: 25866, color: PAL.yellow }], 0.5); fit.root.position.set(...atWall(JX, -5.2, 4.9, 19)); fit.root.scale.setScalar(2.6); scene.add(fit.root); const sparks = Array.from({ length: 22 }, () => { const s = halo("#FFE080", 0.5, 0); s.renderOrder = 9; scene.add(s); return s; });
  const mine = scene.children.filter((o) => !all.includes(o)), mk = mist.material.uniforms, hemi0 = set.hemi.color.clone(), END: [number, number, number][] = [[-11, 12.4, 0.2], [-1.4, 9.6, -0.15], [8.4, 11.4, 0.1], [17.6, 14.0, -0.25], [4.2, 22.5, 0.3]];
  const crew = set.folk9;

  const v = new THREE.Vector3();
  const update = (f: number) => {
    const [c0, c1, c2, c3, c4] = CUTS, gate = f < c0, sea = f >= c0 && f < c1, lab = f >= c1 && f < c2, led = f >= c2 && f < c3, sto = f >= c3 && f < c4, fer = f >= c4; if (gate) p9.update(f); else if (lab) { all.forEach((o) => (o.visible = keep.has(o))); set.lab(10417 + (f - c1) * 0.02); day1.visible = false; T.turnsTo(2 + ss(f, W.three - 4, W.three + 12)); } else all.forEach((o) => (o.visible = keep.has(o))); mine.forEach((o) => (o.visible = false)); set.isles[0].site.visible = false; set.isles[2].site.visible = f < 24400 || lab; set.hemi.color.copy(hemi0);
    if (!gate && !lab) { J.root.visible = fer; C.root.visible = sea || sto; L.root.visible = led; }
    const slam = (i: number) => 24996 + (Math.abs(i - 6) - 2) * 9 + (i > 6 ? 4 : 0), hits = led ? [4, 8, 3, 9, 2, 10, 1, 11, 0, 12].reduce((s, i) => s + pulse(f, slam(i) + 6, 6) * 0.1, 0) : sto ? 0.012 * inOut(f, 25250, 25500, 20) : fer ? pulse(f, W.exactly + 14, 9) * 0.16 : 0;
    stage.cam(KEYS, f, CUTS, { hand: gate ? 0.03 : lab ? 0.014 : sea && f > 24230 ? 0.012 : 0.05, shake: hits, near: 0.15, roll: 0.03 * inOut(f, 23880, 24010, 30) }); const px = camera.position;

    // ── covers ──
    const cape = f < c0 ? ss(f, 23384, 23400) : 1 + ss(f, 23404, 23430); if (f > 23380 && f < 23434) cloth.set(cape, f, true, "#8A007A", "#2A0040", PAL.magenta); else cloth.set(0, f, false, "#fff", "#fff", "#fff");
    const on = f < 24535 && f > 24490 ? (f < c1 ? ss(f, 24506, 24528) : 1 - ss(f, 24533, 24560)) : f < 24600 ? (f >= c1 && f < 24565 ? 1 - ss(f, 24533, 24560) : 0) : f < 24700 ? (f < c2 ? ss(f, 24642, 24658) : 1 - ss(f, 24663, 24690)) : f > 25505 && f < 25560 ? (f < c4 ? ss(f, 25508, 25523) : 1 - ss(f, 25528, 25556)) : 0; mist.visible = on > 0.004; mk.k.value = on; mk.t.value = f; mk.z.value = 0.9; (mk.a.value as THREE.Color).set(f > 25400 ? "#E8C8F8" : "#8A5AE8"); (mk.b.value as THREE.Color).set(f > 25400 ? "#6A48C0" : "#140A70");
    const sh = f > 25176 && f < c3 ? 1 - Math.pow(clamp01((f - 25178) / 17), 2) : f >= c3 && f < 25226 ? -ss(f, 25200, 25224) : 1; shutter.set(sh); const cover = Math.max(on, cloth.mesh.visible ? 1 - Math.abs(cape - 1) : 0, shutter.mesh.visible ? 1 - Math.min(1, Math.abs(sh)) : 0); if (gate) { lens.aoK = 0.85 * (1 - cover); return; }

    // ── South Cove ──
    if (sea) {
      const dayk = f < 23548 ? 0 : clamp01((f - 23548) / 112), turn = dayk * 2, nt = Math.pow(Math.sin(Math.PI * turn), 2), night = f < 23548 ? 0.42 : f < 23660 ? lerp(0.42, 0.95, nt) : lerp(0.42, 0.74, ss(f, 23900, 24200)), tide = -0.5 - 0.35 * Math.sin(dayk * Math.PI * 4);
      stage.world(f, { open: true, night, tide, lit: lerp(0.3, 0.5, night), show: (i) => i === 2 || i === 3, lamps: [0, 0, 0.8, 0.4], beam: 0.7, stars: ss(night, 0.5, 0.85), time: 36000 + 3800 * dayk });
      // two suns, two moons
      const arc = (u: number): V3 => cove(CX, 170 * Math.cos(Math.PI * (1 - u)), 20 + 120 * Math.sin(Math.PI * u), 620); const day = f > 23548 && f < 23660, ph = (turn + 0.5) % 1; moon8.root.visible = day; if (day) { moon8.set(nt); moon8.root.position.set(...arc(clamp01((((turn + 0.0) % 1) - 0.15) / 0.7))); moon8.root.scale.setScalar(44 * Math.max(0.001, ss(nt, 0.12, 0.4))); moon8.root.lookAt(px); } sunD.visible = day; sunD.position.set(...arc(clamp01((ph - 0.15) / 0.7))); sunD.scale.setScalar(130); sunD.material.color.set("#FFC860").multiplyScalar(2.0 * (1 - nt)); const dk = clamp01(sp(f, W.two - 6, "HEAVY_SLAM")) * (1 - ss(f, 23668, 23682)); days.visible = f > W.two - 6 && dk > 0.01; days.position.set(...cove(CX, 4, 6.6, FZ + 4)); days.scale.setScalar(Math.max(0.001, dk)); days.lookAt(px.x, days.position.y, px.z);
      // the boats come, wait, try once more, stay
      const come = ss(f, 23380, 23500), push = inOut(f, W.refuse - 12, W.so, 22); refugees.root.visible = true; refugees.update(f, (i) => { const [x, z, y] = END[i]; return { p: cove(CX, x, tide + 0.14 * Math.sin(f * 0.03 + i * 2), FZ + z + 60 * (1 - come) - 6.5 * push * (i < 4 ? 1 : 0.6) + 3 * ss(f, 23940, 24040)), yaw: Math.PI / 2 + y + 0.1 * Math.sin(f * 0.012 + i) }; }, (id) => (f < 23600 ? 0.2 + 0.3 * rnd(id) : push * (1.4 + 0.5 * rnd(id)))); for (let b = 0; b < 5; b++) void b;
      const draw = ss(f, 23436, 23520), rise = ss(f, W.so + 6, W.refuses + 6) * (1 - ss(f, 24140, 24176)), gone = ss(f, 24150, 24186); far.update(f, (1 + 1.4 * push * (0.6 + 0.4 * Math.sin(f * 0.5))) * (1 - gone), draw, 1 + 13 * rise); shore.update(f, ss(f, 24168, 24200) * (0.9 + 0.5 * ss(f, W.w[11] - 8, W.w[11])), 1, 1.0 + 0.7 * ss(f, W.w[11] - 8, W.w[11] + 8)); swarm.root.visible = f < 24220; swarm.update(f, (i) => clamp01((f - 23404 - i) / 14) * (1 - ss(f, 24180 + i, 24200 + i)));
      wait.update(f); wait.root.lookAt(px); const ek = ss(f, W.n72 + 10, W.n72 + 24) * (1 - ss(f, 23824, 23836)); edge.forEach((l, i) => { l.visible = ek > 0.01; l.scale.setScalar(Math.max(0.001, ek * (i ? 1.15 : 1))); });
      anchors.forEach((a, i) => { const t0 = W.drop + i * 8, t = Math.max(0, f - t0) / 60, b = refugees.boats[i]; b.updateMatrixWorld(true); v.set(5.2, 1.7, 1.2).applyMatrix4(b.matrixWorld); const d = Math.min(5.6, 0.7 + (t < 0.42 ? 4.9 * t * t * 1.9 : 1.64 + (t - 0.42) * 3.2)); a.update([v.x, v.y, v.z], f < t0 ? 0.7 : d, true); const st = (f - t0 - 22) / 44; for (let q = 0; q < 3; q++) { const s = splash[i * 3 + q]; s.visible = st > 0 && st < 1; s.position.set(v.x + (q - 1) * 0.7 * st, tide + 2.6 * st * (1 - st) * (q === 1 ? 4 : 2.4), v.z); s.scale.setScalar(1.2 + 2.6 * st); s.material.color.set("#C8D4FF").multiplyScalar(0.55 * (1 - st)); } });
      const id = idle(f, 2), no = inOut(f, W.so + 4, 24040, 16), wr = ss(f, 24190, 24240), talk = inOut(f, W.w[0], W.wEnd, 8); C.root.position.set(...CP); C.root.rotation.y = lerp(0.14, 1.2, ss(f, 24196, 24260)); let p = blendPose(id, { ...id, shL: [0.55, -0.9, 0.05], elL: 1.75, shR: [0.75, 0.75, -0.05], elR: 1.7, chest: [-0.05, 0, 0] }, 1 - no); p = blendPose(p, { ...id, shR: [1.55, 0, -0.12], elR: 0.1, wrR: [-1.25, 0, 0], curlR: 0 }, no); p = blendPose(p, { ...id, head: [0.06, 0.16 + 0.04 * Math.sin(f / 60), 0], shL: [0.65, 0, 0.12], elL: 1.1, wrL: [0, -1.2, 0], curlL: 0.25, shR: [0.12, 0, -0.16], elR: 0.35 }, wr); C.pose(p); C.power(1); C.live(f, { blink: false, talk: talk * (0.4 + 0.4 * Math.sin(f * 0.5)) });
      const dsh = clamp01(sp(f, W.diary - 4, "SNAPPY_POP")) * (1 - ss(f, 24496, 24512)); diary.update(dsh, W.w.map((a) => clamp01(sp(f, a - 3, "SNAPPY_POP")))); diary.root.position.set(CP[0] + 1.72, CP[1] + 1.66 + 0.012 * Math.sin(f / 46), CP[2] - 0.35); diary.root.rotation.set(0, Math.PI + 0.36, 0); diary.root.scale.setScalar(1.12);
      const cl = f > 24150; stage.key(cl ? [CP[0], CP[1] + 1, CP[2]] : cove(CX, 2, 0, 34), cl ? 14 : 44, lerp(1.9, 0.9, ss(night, 0.42, 0.8)), night > 0.6 ? "#8A9CFF" : "#FF9A70", { dir: [-0.5, 0.45, 0.5], moon: 0.85, hemi: 0.5 }); stage.rig([[CP[0] + 1.1, CP[1] + 2.6, CP[2] - 1.9], 3.4, "#FFD8E8"], [cove(CX, 2, 5, FZ + 4), 40 * rise, PAL.magenta], [[CP[0] - 2.4, CP[1] + 4.6, CP[2] - 4.4], [CP[0], CP[1] + 1.3, CP[2]], cl ? 10 : 16, "#FFE6F0"]); const near = f > 24226 && f < 24500; stage.film({ ao: near ? 0.4 : 1.4, cover, focus: near ? [CP[0], CP[1] + 1.6, CP[2]] : null, blur: 0.2 * inOut(f, 24228, 24480, 20) });
    }

    // ── turn three ──
    if (lab) { const s = sp(f, W.three - 2, "HEAVY_SLAM"), q = pulse(f, W.three + 8, 6) * Math.sin((f - W.three) * 0.62); day31.visible = f > W.three - 2; day31.position.set(LAB[0] + 0.1, LAB[1] + 0.86 + (1 - s) * 3.4, LAB[2] + 1.6); day31.rotation.y = 0.1; day31.scale.set(1 + q * 0.08, 1 - q * 0.12, 1); LANES.forEach((_, i) => { const w = T.walls[i], g = ss(f, W.everyone - 8 + i * 7, W.builds + 16 + i * 7); w.visible = g > 0.01 && i < 3; w.material.uniforms.k.value = 0.9 * g; w.material.uniforms.u.value = g; }); lens.aoK = 0.85 * (1 - cover); lens.aperture = 0; lens.focus = 0; lens.fade = 0; }

    // ── Ledger: two coins for every plate ──
    if (led) {
      stage.world(f, { open: true, night: 0.36, tide: -0.4, lit: 0.5, show: (i) => i === 1, lamps: [0, 0.8, 0, 0], beam: 0.6, time: 41000, stars: 0.2 }); wall.root.visible = true; set.court.visible = true; const up = (i: number) => clamp01(sp(f, slam(i), "HEAVY_SLAM")); wall.update(f, { up0: 99999, bend: 0, lantern: (i) => ss(f, 25056 + i, 25066 + i), people: (i) => ss(f, 25040 + i * 0.6, 25052 + i * 0.6), flood: (i) => (i < 2 ? 0.7 : ss(f, 25060 + i * 8, 25072 + i * 8) * 0.8), rise: () => 1, ring: (i) => (i < 0 ? 0 : up(i)) });
      coins.forEach((c, n) => { const i = [4, 8, 3, 9, 2, 10, 1, 11, 0, 12][n >> 1], w2 = n % 2, t0 = 24722 + (n >> 1) * 9 + w2 * 5, t = clamp01((f - t0) / 22), end = slam(i) - 2, x = (i - 6) * 5 + Math.sign(i - 6) * 0.95 + (w2 ? 0.75 : -0.75), b = f > t0 + 22 ? Math.exp(-(f - t0 - 22) / 7) * Math.abs(Math.sin((f - t0 - 22) * 0.35)) * 0.7 : 0, go = ss(f, end - 12, end); c.visible = f > t0 && go < 0.98; const pos = outside(LX, 1.7 - Math.abs(i - 6) * 0.14 * Math.abs(i - 6) * 0.5, 0, x), y = heightAt(pos[0] - LX, pos[2]); c.position.set(pos[0], y + 1.25 + 16 * (1 - t * t) + b - 1.6 * go, pos[2]); c.rotation.set(Math.PI / 2, 0, 0); c.rotation.order = "YXZ"; c.rotation.y = yaw + 0.5 * Math.sin(f * 0.05 + n) + (1 - t) * 6; c.scale.setScalar(1 - 0.7 * go); });
      steel.update(f); const id = idle(f, 1), pay = inOut(f, 24700, 24860, 20), win = ss(f, 24996, 25020); L.root.position.set(...outside(LX, 9.5, 0, -6.8)); L.root.position.y = heightAt(L.root.position.x - LX, L.root.position.z) + 0.22; L.root.rotation.y = yaw + 0.35; let p = blendPose(id, { ...id, shR: [1.5, 0, -0.5], elR: 0.5, wrR: [0, 1.2, 0], curlR: 0.1, shL: [0.6, 0, 0.35], elL: 1.0 }, pay); p = blendPose(p, { ...id, chest: [-0.1, 0, 0], shL: [1.6, 0, 0.8], elL: 0.4, curlL: 0, shR: [1.6, 0, -0.8], elR: 0.4, curlR: 0, head: [-0.1, 0, 0] }, win); L.pose(p); L.power(1); L.live(f);
      stage.key(outside(LX, 4, 4, 0), 42, 1.7, "#FF9A60", { dir: [-0.62, 0.42, -0.55], moon: 0.75, hemi: 0.52 }); stage.rig([outside(LX, 12, 5.5, -5), 10, PAL.orange], [outside(LX, 8, 7, 9), 14, "#FFD080"], [outside(LX, 26, 18, -12), outside(LX, 0, 5, 0), 170, "#FFE8D0"]); stage.film({ ao: 1.0, cover });
    }

    // ── Cinder: stone on stone ──
    if (sto) {
      const n = f < W.n2 ? 130 * ss(f, 25206, 25330) : lerp(130, stone.n + 30, Math.pow(ss(f, W.huge2 - 2, 25508), 1.5)); stage.world(f, { open: true, night: 0.5, tide: -0.5, lit: 0.5, show: (i) => i === 2, lamps: [0, 0, 0.9, 0], beam: 0.5, time: 43000, stars: 0.4 }); stone.update(n);
      loaders.forEach((l, i) => { const T0 = 52, u = ((f - 25190) * 0.1 + i * 13) % T0, go = u < 26, s = go ? 30 - u : 4 + (u - 26), d = 4.8 + (i % 2) * 3.0; l.update([...atWall(CX, s, siteY(s, d), d)] as V3, WALL_YAW - Math.PI / 2 + Math.PI + 0.02 * Math.sin(f * 0.2 + i) + Math.PI, -s, go ? 0.2 + 0.8 * ss(u, 21, 26) : 1 - ss(u, 26, 31), go); l.root.visible = true; });
      pile.update(f); pile.root.lookAt(px); const id = idle(f, 2), cmd = inOut(f, 25210, 25330, 20), win = ss(f, W.huge2, W.huge2 + 20), t = atWall(CX, -7.6, 0, 6.8); C.root.position.set(t[0], t[1] + siteY(-7.6, 6.8), t[2]); C.root.rotation.y = WALL_YAW + Math.PI - 0.9; let p = blendPose(id, { ...id, shR: [1.45, 0, -0.3], elR: 0.25, pointR: true, curlR: 0.9 }, cmd); p = blendPose(p, { ...id, chest: [-0.06, 0, 0], shL: [0.55, -0.9, 0.05], elL: 1.75, shR: [0.75, 0.75, -0.05], elR: 1.7 }, win); C.pose(p); C.power(1); C.live(f, { blink: false });
      stage.key(atWall(CX, 0, 2, 4), 26, 1.5, "#C080FF", { dir: [-0.6, 0.5, -0.5], moon: 0.75, hemi: 0.5 }); stage.rig([atWall(CX, -3, 3.2, 8.4), 7, PAL.pink], [atWall(CX, 10, 3.4, 9), 12, PAL.magenta], [atWall(CX, -12, 12, 22), atWall(CX, 2, 2, 0), 70, "#FFE0F0"]); stage.film({ ao: 0.8, cover });
    }

    // ── Juniper: the ferry itself ──
    if (fer) {
      stage.world(f, { open: true, night: 0.3, tide: -0.5, lit: 0.4, show: (i) => i === 0, lamps: [0.8, 0, 0, 0], beam: 0.4, time: 45000, stars: 0.1 }); cont.root.visible = true; cont.update(f, { built: cont.total, br: 99, cleared: true });
      const a = ss(f, 25520, 25722), b = ss(f, W.exactly - 4, W.exactly + 14), d = lerp(lerp(34, 11.5, a), 1.1, b), gy = Math.max(siteY(0, d), siteY(6, d), siteY(-6, d)) + lerp(0.62, 0.0, b), w = atWall(JX, 0, gy, d); ferry.root.visible = logs.mesh.visible = true; ferry.root.position.set(...w); ferry.root.rotation.y = WALL_YAW + 0.012 * Math.sin(f * 0.11) * (1 - b); ferry.root.scale.setScalar(0.98); logs.update((i) => { const dd = 37 - i * 2.75; return atWall(JX, 0, siteY(0, dd) + 0.3, dd); }, WALL_YAW, -d / 0.34);
      crew.forEach((q, n) => { q.mesh.visible = true; for (let i = 0; i < 15; i++) { const g = i * 4 + n; if (g > 27) { q.hide(i); continue; } const pl = g < 14, s = pl ? (g % 2 ? 1 : -1) * (3.2 + Math.floor(g / 2) * 1.5) : (g % 2 ? 1 : -1) * (3 + Math.floor((g - 14) / 2) * 1.5), dd = pl ? Math.max(3.4, d - 6.5 - (g % 3) * 0.8) : d + 5 + (g % 3) * 0.7, gone = b > 0.2 && pl; if (gone) { q.hide(i); continue; } q.put(i, ...atWall(JX, s, siteY(s, dd), dd), WALL_YAW + Math.PI, a < 1 ? 0.7 : 0.1, pl ? 0.6 : 1.0, pl ? -0.2 : 0.22); } q.done(f * 0.8); });
      fit.update(f); fit.root.lookAt(px); sparks.forEach((s, i) => { const t = (f - W.exactly - 12 - (i % 5)) / (26 + 20 * rnd(i)), side = i % 2 ? 1 : -1; s.visible = t > 0 && t < 1; const pz = atWall(JX, side * (6.2 + 2.6 * t * rnd(i * 3)), 1 + 6 * rnd(i * 5) + 2.6 * t - 4.5 * t * t, 2.6 + 3 * t * rnd(i * 7)); s.position.set(...pz); s.scale.setScalar(0.8 * (1 - t) + 0.2); s.material.color.set("#FFD060").multiplyScalar(1.8 * (1 - t)); });
      const id = idle(f, 0), call = inOut(f, 25560, 25716, 20), ok = ss(f, W.exactly + 8, W.exactly + 30); J.root.position.set(...atWall(JX, -14.5, 0, 17)); J.root.position.y += siteY(-14.5, 17); J.root.rotation.y = WALL_YAW + Math.PI + 0.8; let p = blendPose(id, { ...id, shL: [1.8 - 0.4 * Math.sin(f * 0.12), 0, 0.3], elL: 0.6, shR: [1.8 - 0.4 * Math.sin(f * 0.12), 0, -0.3], elR: 0.6, head: [-0.06, 0, 0] }, call); p = blendPose(p, { ...id, shL: [0.95, -0.7, 0], elL: 1.5, curlL: 0.2, shR: [0.2, 0, -0.15], elR: 0.4, head: [-0.08, 0, 0] }, ok); J.pose(p); J.power(1); J.live(f);
      stage.key(atWall(JX, 0, 3, 12), 34, 2.0, "#FFA870", { dir: [-0.65, 0.5, -0.15], moon: 0.8, hemi: 0.6 }); stage.rig([atWall(JX, -13, 3.4, 20), 4, PAL.lime], null, [atWall(JX, -18, 16, 36), atWall(JX, 0, 4, 8), 60, "#FFF0D8"]); stage.film({ ao: 0.9, cover });
    }
  };
  void sky; void CH; void WALL_R;
  return { scene, camera, lens, update, late: () => {}, set: { ...set, far, shore, anchors, swarm10: swarm, stone, loaders, ferry, logs } };
}
