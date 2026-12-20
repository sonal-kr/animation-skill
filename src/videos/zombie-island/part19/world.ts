/**
 * Part 19 (45230 to 47670): day 120, three questions, test one.
 *   The humans' wall at sunrise → (cloud) the carrier's helicopters hang over the end of a pier and the dead follow their lights off it → (rotor mist) all four islands from above, four rings of light: held
 *   → (green mist) Juniper's council: the real lamp turns on for boats on the horizon; the dice ring stands round the OFF lever: 5
 *   → (orange mist) Ledger's scale again, coins against an island: 92 → (cape) Cinder holds up every tag like a balloon: 73, and they all come down again
 *   → (cloud) the map table, TEST 1: four model walls, three of them break; Cinder's stands; the cold store outside it has two red doors.
 */
import * as THREE from "three";
import { clamp01, lerp, pulse, rnd, sp, ss, type Key } from "../../mars-air/three/anim";
import { makeCoin } from "../../mars-air/three/company";
import { col, label, matte, paint, setGlow } from "../../mars-air/three/mats";
import { blendPose } from "../../mars-air/three/robot";
import { text3 } from "../../mars-air/three/text3d";
import { W19 as W } from "../cues";
import { LANES, PAL } from "../palette";
import { createPart18, KEYS as KEYS18 } from "../part18/world";
import { Crowd, LIVE_COATS } from "../three/figures";
import { LEVER, ROOM } from "../three/lamproom";
import { OddsDial } from "../three/oddsdial";
import { PAWN, PIVOT } from "../three/pawn";
import { Heli, WallModels } from "../three/report";
import { LightLine } from "../three/ring";
import { idle, key as k, type V3 } from "../three/stage";
import { ANG, LAB, pol, R_ISLE } from "../three/table";
import { heightAt, ISLE_X, LH } from "../three/terrain";

export const CUTS = [45242, 45610, 45728, 46016, 46272, 46518, 46884];
const JX = ISLE_X.juniper, CX = ISLE_X.cinder, HX = ISLE_X.humans, LAST = KEYS18[KEYS18.length - 1], SQ: V3 = [CX, 7.05, -8], at0 = (o: V3) => (f: number, p: V3, l: V3, fov: number) => k(f, [o[0] + p[0], o[1] + p[1], o[2] + p[2]], [o[0] + l[0], o[1] + l[1], o[2] + l[2]], fov), dk = at0([HX, 0, 0]), w = at0([0, 0, 0]), rm = at0(ROOM), pw = at0(PAWN), sq = at0(SQ), lb = at0(LAB);
export const KEYS: Key[] = [
  ...KEYS18.filter((q) => q.f >= 45082), { f: 45241, v: LAST.v },
  dk(45242, [452, 26, 190], [318, 22, 78], 48),
  dk(45320, [420, 24, 172], [306, 20, 70], 47),
  dk(45410, [330, 17, 118], [238, 9, 42], 47),
  dk(45520, [291, 9.5, 84], [246, 5.5, 42], 48),
  dk(45609, [296, 11, 80], [250, 7.5, 42], 48),
  w(45610, [60, 560, 1060], [0, 0, 10], 62),
  w(45727, [-20, 540, 1030], [0, 0, 0], 61),
  // the station
  rm(45728, [2.6, 2.7, 8.6], [0, 1.8, 0], 46),
  rm(45830, [1.4, 2.4, 5.8], [0, 2.2, -1.2], 47),
  rm(45930, [0.5, 2.7, 4.2], [0.1, 3.2, -3.4], 48),
  rm(46015, [0.4, 2.6, 3.0], [0.1, 2.6, -3.4], 48),
  rm(46016, [1.15, 2.0, 0.3], [0.05, 1.2, 3.1], 46),
  rm(46066, [0.95, 1.95, 0.5], [0.05, 1.2, 3.1], 46),
  rm(46130, [0.62, 1.75, 0.95], [0.02, 1.2, 3.05], 46),
  rm(46271, [0.5, 1.75, 0.7], [0.02, 1.25, 3.05], 46),
  // the scale
  pw(46272, [-3.6, 5.2, 16.6], [-0.4, 5.4, 0], 48),
  pw(46380, [0.8, 5.0, 16.0], [0.5, 5.3, 0], 48),
  pw(46470, [0.4, 5.2, 15.4], [0.2, 5.5, 0], 47),
  pw(46517, [-1.2, 4.6, 14.8], [-0.8, 4.7, 0], 47),
  // the tags
  sq(46518, [-8.5, 5.6, 17.5], [0, 2.8, 2], 48),
  sq(46600, [-5.4, 4.4, 14.6], [0, 3.4, 1], 48),
  sq(46770, [-3.0, 4.0, 13.2], [0, 3.6, 1], 48),
  sq(46883, [-1.2, 5.6, 15.8], [0, 2.8, 2], 48),
  // test one
  lb(46884, [1.6, 3.4, 10.2], [0, 1.7, 0.4], 46),
  lb(47020, [0.4, 2.9, 8.2], [0, 1.8, 0.6], 44),
  lb(47092, [0.2, 8.2, 8.8], [0, 0.2, -0.3], 47),
  lb(47330, [0.0, 8.8, 7.4], [0, 0.0, -0.4], 47),
  lb(47436, [2.3, 3.4, 0.6], [4.1, 0.25, -4.0], 44),
  lb(47540, [4.2, 1.75, -1.5], [5.0, 0.3, -4.5], 42),
  lb(47670, [4.6, 1.45, -1.9], [5.3, 0.34, -4.6], 40),
];

export function createPart19(env: THREE.Texture) {
  const p18 = createPart18(env), { scene, camera, lens, set } = p18, { stage, J, C, L, mist, cloth, room, isles, ship, cont, horde17, refugees, pawn, table: T, day1, badges, sw, gap } = set, all = [...scene.children], keep = stage.keep(); [J, C, L].forEach((b) => keep.add(b.root)); const navy = paint("#1A0E80", { roughness: 0.35 });
  const day = text3("DAY 120", 15, matte(PAL.sun, { emissive: col(PAL.sun, 0.6), roughness: 0.5 }), navy, 0.24); day.position.set(HX + 345, 22, 108); day.rotation.y = 0.82; scene.add(day); const helis = Array.from({ length: 5 }, () => { const h = new Heli(); scene.add(h.root); return h; });
  const ringL = LANES.map((id, n) => { const x0 = ISLE_X[id]; const l = new LightLine(Array.from({ length: 97 }, (_, i) => { const a = (i / 96) * 6.2832; return [x0 + Math.cos(a) * 236, -1, Math.sin(a) * 236] as V3; }), [PAL.green, PAL.orange, PAL.magenta, PAL.cyan][n]); scene.add(l.mesh); return l; });
  const off = new OddsDial([{ on: 46096, odds: 55, oddsAt: 46112, spin: 46140, land: W.n5, n: 5, off: 46262, color: PAL.cyan }], 0.5); off.root.position.set(ROOM[0] + LEVER[0], ROOM[1] + 1.22, ROOM[2] + LEVER[2] - 0.42); off.root.scale.setScalar(0.56); scene.add(off.root); const plan = label("LIGHTHOUSE STATION", 0.3, PAL.lime, 1.6, 900, 3); scene.add(plan);
  const coins = Array.from({ length: 70 }, () => { const c = makeCoin(); c.scale.setScalar(1.5); scene.add(c); return c; }), buy = new OddsDial([{ on: 46378, odds: 35, oddsAt: 46394, spin: 46392, land: W.n92, n: 92, off: 46510, color: PAL.pink }], 0.5); buy.root.position.set(PAWN[0], PAWN[1] + PIVOT, 0.9); buy.root.scale.setScalar(1.75); scene.add(buy.root);
  const folk = [0, 1, 2].map((q) => new Crowd(46, false, q, [...LIVE_COATS.slice(0, 5), "#B0149A"])); folk.forEach((q) => scene.add(q.mesh)); const tags = new THREE.InstancedMesh(new THREE.SphereGeometry(0.085, 16, 12), new THREE.MeshBasicMaterial({ toneMapped: false }), 138), strings = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.012, 0.012, 1, 5), new THREE.MeshBasicMaterial({ color: new THREE.Color(PAL.pink).multiplyScalar(0.8), toneMapped: false }), 138); for (const o of [tags, strings]) { o.frustumCulled = false; scene.add(o); } const deal = new OddsDial([{ on: 46672, odds: 60, oddsAt: 46688, spin: 46686, land: W.n73, n: 73, off: 46826, color: PAL.pink }], 0.5); deal.root.position.set(SQ[0], SQ[1] + 4.9, SQ[2] + 0.6); deal.root.scale.setScalar(1.6); scene.add(deal.root);
  const models = new WallModels(); models.root.position.set(...LAB); scene.add(models.root); const wall = text3("THE WALL", 0.62, matte(PAL.pink, { emissive: col(PAL.pink, 0.5), roughness: 0.5 }), navy, 0.24); scene.add(wall); const note = [label("COLD STORE", 0.2, "#FFFFFF", 1.5, 900, 3), label("OUTSIDE THE WALL", 0.15, PAL.cyan, 1.5, 900, 3)]; note.forEach((n) => scene.add(n));
  const mine = scene.children.filter((o) => !all.includes(o)), mk = mist.material.uniforms, v = new THREE.Vector3(), m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), s3 = new THREE.Vector3(), c3 = new THREE.Color();

  const update = (f: number) => {
    const [c0, c1, c2, cL, c3x, c4, c5] = CUTS, wal = f < c0, dock = f >= c0 && f < c1, high = f >= c1 && f < c2, cou = f >= c2 && f < c3x, led = f >= c3x && f < c4, cin = f >= c4 && f < c5, lab = f >= c5;
    if (wal) p18.update(f); else { all.forEach((o) => (o.visible = keep.has(o))); if (lab) { set.lab(10417 + (f - c5) * 0.02); day1.visible = false; T.turnsTo(8); } } mine.forEach((o) => (o.visible = false)); isles[0].site.visible = isles[2].site.visible = lab; if (!wal) { J.root.visible = C.root.visible = L.root.visible = false; [J, C, L].forEach((b) => b.root.scale.setScalar(1)); }
    stage.cam(KEYS, f, CUTS, { hand: dock ? 0.1 : high ? 0.4 : cou || lab ? 0.013 : 0.05, shake: dock ? 0.03 * ss(f, 45430, 45500) : led ? pulse(f, W.n92, 10) * 0.07 : 0, near: high ? 4 : dock ? 0.5 : 0.1 }); const px = camera.position;
    const mi = (a: number, c: number, b: number) => (f > a && f < b ? (f < c ? ss(f, a, c - 1) : 1 - ss(f, c + 3, b)) : 0), M: [number, string, string][] = [[mi(45226, c0, 45276), "#FFE0C0", "#6A5AE0"], [mi(45594, c1, 45640), "#F4F8FF", "#6A8AF0"], [mi(45712, c2, 45760), "#B8FFB0", "#0A4A5A"], [mi(45998, cL, 46046), "#D8FFC0", "#0E6A5A"], [mi(46254, c3x, 46306), "#FFC070", "#7A2AB0"], [mi(46866, c5, 46916), "#FFB070", "#5A1A8A"]], top = M.reduce((a, b) => (b[0] > a[0] ? b : a)); mist.visible = top[0] > 0.004; mk.k.value = top[0]; mk.t.value = f; mk.z.value = 0.9; (mk.a.value as THREE.Color).set(top[1]); (mk.b.value as THREE.Color).set(top[2]);
    const cur = f > c4 - 20 && f < c4 + 26 ? (f < c4 ? ss(f, c4 - 18, c4 - 2) : 1 - ss(f, c4 + 3, c4 + 25)) : 0; cloth.set(cur, f, false, "#8A0E6A", "#1A0440", "#FF6AC8"); const cover = Math.max(top[0], cur); if (wal) { lens.aoK = 0.85 * (1 - cover); return; }

    // ── over the end of the pier ──
    if (dock) {
      stage.world(f, { open: true, night: 0.16, tide: -0.6, lit: 0.1, show: (i) => i >= 2, lamps: [0, 0, 0, 0.1], beam: 0, stars: 0, time: 130000 }); ship.root.visible = true; ship.root.position.set(HX + 640, -3.2, 330); ship.root.rotation.y = 0.5; ship.update(f); ship.root.position.x = HX + 640; ship.root.position.z = 330;
      const s = sp(f, W.day - 2, "HEAVY_SLAM"); day.visible = f > W.day - 2 && f < 45392; day.position.y = 24 + (1 - s) * 60 - 50 * ss(f, 45340, 45386);
      helis.forEach((h, i) => { if (i > 2) { h.root.visible = false; return; } h.root.visible = true; const u = ss(f, 45290 + i * 24, 45440 + i * 20), to: V3 = [[272, 24, 42], [262, 31, 64], [283, 34, 20]][i] as V3, from: V3 = [[520, 70, 250], [560, 84, 290], [600, 76, 200]][i] as V3; h.root.position.set(HX + lerp(from[0], to[0], u) + 1.2 * Math.sin(f * 0.02 + i), lerp(from[1], to[1], u) + 0.8 * Math.sin(f * 0.03 + i * 2), lerp(from[2], to[2], u)); h.root.rotation.set(0, lerp(2.5, [2.9, 2.2, 3.6][i], u) + 0.06 * Math.sin(f * 0.02 + i), 0.14 * (1 - u)); h.update(f, ss(u, 0.75, 1), i * 2); });
      horde17.forEach((q, n) => { q.mesh.visible = true; for (let i = 0; i < 120; i++) { const g = i * 2 + n, row = Math.floor(g / 4), x0 = 253 - row * 1.15 - rnd(g * 3) * 0.7 + Math.max(0, f - 45396) * 0.075, over = x0 - 257.5, z = 42 + ((g % 4) - 1.5) * 1.7 + (rnd(g * 5) - 0.5) * 0.7; if (x0 < 196) { const hy = heightAt(x0, z); q.put(i, HX + x0, Math.max(hy, 2.9) + 0.05, z, Math.PI / 2 + (rnd(g * 9) - 0.5) * 0.4, 1, 0.8, 0.06); continue; } if (over < 0) { q.put(i, HX + x0, 2.18, z, Math.PI / 2 + (rnd(g * 9) - 0.5) * 0.3, 1, 1.0, 0.05); continue; } const t = over / 0.075, y = 2.18 - 0.0046 * t * t; if (y < -2.6) { q.hide(i); continue; } q.put(i, HX + 257.5 + t * 0.09, y, z, Math.PI / 2, 1, 1.1, 0.1 + t * 0.008); } q.u.uGlow.value = 8; q.done(f * 1.3); });
      stage.key([HX + 250, 4, 44], 52, 2.2, "#FFD8B0", { dir: [0.5, 0.45, 0.6], moon: 0.4, hemi: 0.85 }); stage.rig([[HX + 272, 14, 46], 60 * ss(f, 45430, 45480), "#DCE8FF"], null, null); stage.film({ ao: 0.85, cover, exposure: 1.05 }); return;
    }

    // ── every island holds ──
    if (high) {
      stage.world(f, { open: true, night: 0.2, tide: -0.6, lit: 0.1, lamps: [0.2, 0.2, 0.2, 0.2], beam: 0, stars: 0, time: 131000, glint: [0, 0, 0, 0] }); cont.root.visible = true; cont.update(f, { built: cont.total, br: 99, cleared: true }); gap.root.visible = true; gap.final(f, -0.6, px); ship.root.visible = true; ship.update(f); ship.root.position.set(30, -3.2, 360); ship.root.rotation.y = 0.12; helis.forEach((h, i) => { if (i > 3) { h.root.visible = false; return; } h.root.visible = true; h.root.scale.setScalar(4); const a = f * 0.012 + i; h.root.position.set(ISLE_X[LANES[i]] + 262 + 10 * Math.cos(a), 62, 46 + 10 * Math.sin(a)); h.root.rotation.set(0, 2.8, 0); h.update(f, 0.7, i); }); ringL.forEach((l, i) => l.update(f, 2.2 * ss(f, W.every - 6 + i * 12, W.every + 12 + i * 12), ss(f, W.every - 6 + i * 12, W.every + 18 + i * 12), 16));
      stage.key([0, 0, 0], 300, 1.9, "#FFD8B0", { dir: [0.5, 0.5, 0.5], moon: 0.4, hemi: 0.8 }); stage.rig(null, null, null); stage.film({ ao: 0.6, cover, exposure: 1.05 }); return;
    }
    helis.forEach((h) => h.root.scale.setScalar(1));

    // ── a lighthouse station ──
    if (cou) {
      const lamp = ss(f, W.light1 - 8, W.light1 + 14), look = ss(f, 45850, 45890) * (1 - ss(f, 46000, 46030)), vote = clamp01(sp(f, W.n5 + 4, "SNAPPY_POP")); stage.world(f, { open: true, night: 0.44, tide: -0.6, lit: 0.3, show: (i) => i < 2, lamps: [lamp, 0.2, 0, 0], beam: 1.2, stars: 0.1, time: 133000, glint: [lamp, 0.2, 0, 0] }); isles[0].update(f, { lamp: lamp, lit: 0.3, spin: 1.1 + 0.5 * Math.sin((f - 45900) * 0.012), tide: -0.6, beam: 1.3, near: 1 }); refugees.root.visible = true; refugees.update(f, (i) => { const u = (f - 45728) * 0.11; return { p: [JX + LH.x - 60 + i * 34 + 6 * rnd(i), -0.2 + 0.4 * Math.sin(f * 0.05 + i), LH.z - 250 - i * 22 + u], yaw: -Math.PI / 2 + 0.2 * (rnd(i * 3) - 0.5), roll: 0.06 * Math.sin(f * 0.06 + i) }; }, () => 0.4);
      room.root.visible = true; const pull = 0.06 * ss(f, 46056, 46076) * Math.sin(f * 0.2) * (1 - ss(f, 46090, 46110)); room.update(f, { power: 0.85, votes: [0, 1, 2, 3, 4, 5, 6].map((i) => clamp01(vote * 1.6 - i * 0.08)), pull, alarm: ss(f, 46040, 46070) * (0.7 + 0.3 * Math.sin(f * 0.12)), tag: 0, diary: 0, written: [], night: 0.3 }); room.folk.forEach((p, i) => { const r = i === 3 ? ss(f, 46046, 46074) : 0, up = vote * (i === 3 ? 0 : 1); p.root.visible = true; p.pose({ sit: 1, spine: [0.05 + 0.02 * Math.sin(f / 22 + i) + 0.42 * r, 0, 0], head: [0.02 - 0.2 * look - 0.2 * r, 0.12 * Math.sin(f * 0.02 + i * 2), 0], shL: [0.75, 0, 0.08], elL: 0.85, shR: [lerp(lerp(0.75, 2.9, up), 1.6, r), 0, lerp(-0.08, 0.2, Math.max(up, r))], elR: lerp(lerp(0.85, 0.15, up), 0.25, r) }); p.live(f + i * 20); });
      const id = idle(f, 0); J.root.visible = f < cL; J.root.position.set(ROOM[0] + 0.9 * look, ROOM[1] + 0.19 - 0.16 * look, ROOM[2] - 0.35 - 1.5 * look); J.root.rotation.set(0, lerp(0.05, Math.PI - 0.5, look), 0); J.pose(blendPose(id, { ...id, shR: [1.55, 0, -0.35], elR: 0.25, curlR: 0.1, head: [-0.06, 0, 0] }, look)); J.power(1); J.live(f); const pk = clamp01(sp(f, W.light1 + 4, "SNAPPY_POP")) * (1 - ss(f, 45990, 46008)); plan.visible = pk > 0.01; plan.position.set(ROOM[0] + 0.1, ROOM[1] + 3.5, ROOM[2] - 3.2); plan.scale.setScalar(Math.max(0.001, pk)); plan.lookAt(px); off.update(f); off.root.lookAt(px); sw.root.visible = false;
      stage.key([ROOM[0], ROOM[1] + 1, ROOM[2]], 9, 0.9, "#FFC8A0", { dir: [-0.55, 0.5, 0.5], moon: 0.3, hemi: 0.42, env: 0.45 }); stage.rig([[ROOM[0] + 0.8, ROOM[1] + 2.2, ROOM[2] + 1.0], f > 46020 ? 2.4 : 1.2, "#FFF0DC"], [[ROOM[0], ROOM[1] + 4.2, ROOM[2] + 0.2], 10 * lamp, PAL.green], [[ROOM[0] - 1, ROOM[1] + 4.6, ROOM[2] - 1.0], [ROOM[0], ROOM[1] + 1, ROOM[2] + 3], 12 * ss(f, 46010, 46050), "#FFF4E4"]); stage.film({ ao: 0.4, cover }); return;
    }

    // ── buying an island back ──
    if (led) {
      stage.world(f, { open: false, night: 0.8, tide: 0, sky: true, time: 134000, stars: 0.5 }); pawn.root.visible = true; const n = clamp01((f - 46306) / 90), fail = ss(f, W.n92, W.n92 + 8), wob = f > W.n92 ? 0.06 * Math.exp(-(f - W.n92) / 22) * Math.sin((f - W.n92) * 0.22) : 0, tilt = lerp(lerp(0.26, 0.07, n), 0.27, fail) + wob; pawn.update(f, { tilt, isleIn: 0, isleLand: 1, drop: () => 1e9, navy: 0, tonnes: 0, tag: 1, flip: 1 }); pawn.navy.visible = pawn.tonnes.visible = false; const P = pawn.pan(1, tilt); coins.forEach((c, i) => { const t0 = 46300 + i * 1.3, t = f - t0, ly = Math.floor(i / 14), a = (i % 14) * 2.39996, r = 1.5 * Math.sqrt(((i % 14) + 0.5) / 14) * (1 - ly * 0.12), y0 = 0.2 + ly * 0.2, h = Math.max(0, -t + 26) * 0.2, sl = fail * (f - W.n92) * 0.03 * (0.5 + rnd(i)); c.visible = t > 0; c.position.set(PAWN[0] + P[0] + Math.cos(a) * r + sl * 1.2 * (rnd(i * 3) > 0.45 ? 1 : 0), PAWN[1] + P[1] + y0 + h - (rnd(i * 3) > 0.45 ? 0.05 * Math.pow(Math.max(0, f - W.n92 - 8 - 20 * rnd(i)), 1.6) : 0), PAWN[2] + Math.sin(a) * r); c.rotation.set(h > 0 ? f * 0.2 + i : Math.PI / 2 + 0.2 * (rnd(i) - 0.5), i, 0); });
      const id = idle(f, 1), sad = ss(f, W.n92 + 2, W.n92 + 26); L.root.visible = true; L.root.scale.setScalar(1.15); L.root.position.set(PAWN[0] + 1.6, PAWN[1] + 0.02, PAWN[2] + 3.5); L.root.rotation.set(0, lerp(0.45, 0.1, sad), 0); let p = blendPose(id, { ...id, shL: [2.1 + 0.2 * Math.sin(f * 0.3), 0, 0.4], elL: 0.5, curlL: 0.3, shR: [2.0 - 0.2 * Math.sin(f * 0.3), 0, -0.4], elR: 0.5, curlR: 0.3, head: [-0.2, 0.2, 0] }, n < 1 && f > 46296 ? 1 : 0.4); p = blendPose(p, { ...id, head: [0.34, 0, 0], spine: [0.14, 0, 0], shL: [0.1, 0, 0.1], shR: [0.1, 0, -0.1] }, sad); L.pose(p); L.power(1 - 0.3 * sad); L.live(f); buy.update(f); buy.root.lookAt(px);
      stage.key([PAWN[0], PAWN[1] + 3, PAWN[2]], 12, 1.15, "#FFD8B0", { open: false, dir: [-0.3, 0.7, 0.65], moon: 0.3, hemi: 0.5, env: 0.6 }); stage.rig([[PAWN[0] - 7, PAWN[1] + 5, PAWN[2] - 4], 22, PAL.pink], [[PAWN[0] + 7, PAWN[1] + 5, PAWN[2] - 4], 22, PAL.azure], [[PAWN[0] + 3, PAWN[1] + 9, PAWN[2] + 11], [PAWN[0] + 1, PAWN[1] + 2, PAWN[2]], 40, "#FFE8CC"]); stage.film({ ao: 0.5, cover }); return;
    }

    // ── the tags stay ──
    if (cin) {
      stage.world(f, { open: true, night: 0.5, tide: -0.6, lit: 0.6, show: (i) => i === 2, lamps: [0, 0, 0.9, 0], beam: 0.6, stars: 0.2, time: 135000 }); const up = ss(f, W.offers + 4, W.remove + 22), down = ss(f, W.tags2 - 6, W.stay2 + 4), k0 = up * (1 - down); folk.forEach((q, n) => { q.mesh.visible = true; for (let i = 0; i < 46; i++) { const g = i * 3 + n, r = 4.4 + Math.sqrt(g / 138) * 11, a = ((g * 2.39996) % 2.6) - 1.3, x = Math.sin(a) * r, z = Math.cos(a) * r * 0.95 + 1.2, y = heightAt(x, SQ[2] + z) + 0.05, hope = k0 * (0.8 + 0.2 * Math.sin(f * 0.08 + g)); q.put(i, SQ[0] + x, y, SQ[2] + z, Math.atan2(-x, -z) + (rnd(g * 3) - 0.5) * 0.3, 0, 0.15 + 1.5 * hope * (rnd(g * 5) > 0.5 ? 1 : 0.3), 0.02); const rise = k0 * (1.7 + 1.5 * rnd(g * 7)), tx = SQ[0] + x * (1 - 0.14 * k0) + 0.1 * Math.sin(f * 0.04 + g) * k0, ty = y + 1.42 + rise, tz = SQ[2] + z * (1 - 0.14 * k0) + (1 - k0) * -0.2; const far = clamp01((Math.hypot(tx - px.x, ty - px.y, tz - px.z) - 5) / 4); m4.makeScale(far, far, far); m4.setPosition(tx, ty, tz); tags.setMatrixAt(g, m4); tags.setColorAt(g, c3.set(PAL.pink).multiplyScalar(1.2 + 1.2 * k0 + 1.6 * pulse(f, W.stay2 + 2, 12))); v.set(SQ[0] + x, y + 1.42, SQ[2] + z); s3.set(tx, ty, tz).sub(v); const len = s3.length(); q4.setFromUnitVectors(new THREE.Vector3(0, 1, 0), s3.clone().normalize()); m4.compose(v.addScaledVector(s3, 0.5), q4, new THREE.Vector3(k0 > 0.03 ? far : 0, Math.max(0.001, len), k0 > 0.03 ? far : 0)); strings.setMatrixAt(g, m4); } q.done(f); }); tags.visible = strings.visible = true; tags.instanceMatrix.needsUpdate = strings.instanceMatrix.needsUpdate = true; tags.instanceColor!.needsUpdate = true;
      const id = idle(f, 2); C.root.visible = true; C.root.scale.setScalar(1.15); C.root.position.set(SQ[0], SQ[1] + 0.05, SQ[2] + 0.2); C.root.rotation.set(0, 0.04 * Math.sin(f * 0.02), 0); let p = blendPose(id, { ...id, shL: [2.3, 0, 0.7], elL: 0.35, curlL: 0.1, shR: [2.3, 0, -0.7], elR: 0.35, curlR: 0.1, head: [-0.16, 0, 0] }, k0); p = blendPose(p, { ...id, shL: [0.2, 0, 0.2], elL: 0.4, curlL: 0.9, shR: [0.2, 0, -0.2], elR: 0.4, curlR: 0.9, head: [0.1, 0, 0] }, down); C.pose(p); C.power(1); C.live(f, { blink: false }); deal.update(f); deal.root.lookAt(px);
      stage.key([SQ[0], SQ[1] + 1, SQ[2] + 6], 20, 1.1, "#FFB8C8", { dir: [-0.5, 0.5, 0.5], moon: 0.5, hemi: 0.5 }); stage.rig([[SQ[0], SQ[1] + 3.8, SQ[2] + 3.5], 16 * (0.3 + 0.7 * k0), PAL.pink], [[SQ[0] - 5, SQ[1] + 5, SQ[2] - 2], 18, PAL.magenta], [[SQ[0] - 1, SQ[1] + 10, SQ[2] + 13], [SQ[0], SQ[1] + 2, SQ[2] + 1], 60, "#FFE8F0"]); stage.film({ ao: 0.8, cover }); return;
    }

    // ── test one ──
    if (lab) {
      const b = badges[0], s = sp(f, W.test - 4, "HEAVY_SLAM"), away = ss(f, 47056, 47088); b.g.visible = f > W.test - 4 && away < 0.99; b.g.position.set(-0.2 - 5 * away, 1.95 + (s - 1) * 2.6 + 0.03 * Math.sin(f / 28), 1.3); b.g.rotation.set(0, (1 - Math.min(1, s)) * 5 + 0.08 * Math.sin(f / 46), 0); b.g.scale.setScalar(1.15); setGlow(b.rim, PAL.pink, 1.4); const wk = clamp01(sp(f, W.wall - 3, "HEAVY_SLAM")) * (1 - ss(f, 47050, 47074)); wall.visible = wk > 0.01; wall.position.set(LAB[0] + 0.1, LAB[1] + 3.55, LAB[2] + 0.9); wall.scale.setScalar(Math.max(0.001, wk));
      const order = [0, 1, 3], T0 = [W.dead - 4, W.inside - 2, W.least - 2]; models.root.visible = f > 47040; models.update(f, (i) => ss(f, 47050 + i * 6, 47110 + i * 6), (i) => { const q = order.indexOf(i); return q < 0 ? 0 : ss(f, T0[q], T0[q] + 40); }, ss(f, 47440, 47470), ss(f, W.two - 4, W.two + 12), px); const nk = clamp01(sp(f, W.freezer - 4, "SNAPPY_POP")), ok = clamp01(sp(f, W.outside - 4, "SNAPPY_POP")), A = models.boxAt; note.forEach((n, i) => { const q = i ? ok : nk; n.visible = q > 0.01; n.scale.setScalar(Math.max(0.001, q)); n.position.set(LAB[0] + A[0], LAB[1] + A[1] + (i ? 0.68 : 0.9), LAB[2] + A[2]); n.lookAt(px); });
      const p = pol(ANG.cinder, R_ISLE, 0.6); stage.rig([[LAB[0] + p[0], LAB[1] + 1.4, LAB[2] + p[2] + 0.8], 3 * ss(f, 47380, 47430), PAL.pink], [[LAB[0] + A[0], LAB[1] + 0.9, LAB[2] + A[2] + 0.9], 1.2 * ss(f, 47450, 47480), "#E8F0FF"], null); lens.aoK = 0.85 * (1 - cover); lens.aperture = 0; lens.focus = 0; lens.fade = 0; return;
    }
  };
  return { scene, camera, lens, update, late: () => {}, set: { ...set, helis, models, tags19: tags } };
}
