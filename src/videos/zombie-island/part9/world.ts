/**
 * Part 9 (21096 to 23392): the same choice on every island.
 *   Samoa → (the ship's smoke) the table: a little boat at every dock, a sign over every island that cannot stop turning over
 *   → (cloud) YOUR chair in Juniper's council: two buttons, sixty people in light, one lime; it reaches all sixty; YES or NO
 *   → seven lamps say yes → (doors) the school: sixty people go in, chain, padlock → (curtain) inside: six sleeves glow → (dark) the padlock in the dial: 9
 *   → thirteen panes, thirteen pairs of eyes, nobody comes out → (paper) Ledger's gangway is a contract: sixty signatures, nobody looks at the sleeves, twelve are struck through
 *   → (cloud) the humans' gate: every arm up, a lantern goes down the line: 65, all six.
 */
import * as THREE from "three";
import { clamp01, inOut, lerp, pulse, rnd, sp, ss, type Key } from "../../mars-air/three/anim";
import { EXTRAS } from "../../mars-air/three/colonist";
import { glow, halo, label, matte, mesh, setGlow } from "../../mars-air/three/mats";
import { blendPose } from "../../mars-air/three/robot";
import { W9 as W } from "../cues";
import { LANES, PAL } from "../palette";
import { createPart8, KEYS as KEYS8 } from "../part8/world";
import { atSchool, Cargo, CLASS, Classroom, Console, ContractRoad, SchoolLock, SCHOOL_YAW, Undecided } from "../three/choice";
import { courtY, QUAY } from "../three/dayone";
import { Crowd, LIVE_COATS } from "../three/figures";
import { islander, ROOM } from "../three/lamproom";
import { OddsDial } from "../three/oddsdial";
import { SAMOA } from "../three/samoa";
import { idle, key as k, type V3 } from "../three/stage";
import { GATE, outside } from "../three/steelwall";
import { LAB, pol, R_ISLE, ANG } from "../three/table";
import { ISLE_X } from "../three/terrain";
import { boat } from "../three/town";

export const CUTS = [21118, 21270, 21827, 22001, 22128, 22547, 23022];
const JX = ISLE_X.juniper, LX = ISLE_X.ledger, HX = ISLE_X.humans;
const at = (o: V3) => (f: number, p: V3, l: V3, fov: number) => k(f, [p[0] + o[0], p[1] + o[1], p[2] + o[2]], [l[0] + o[0], l[1] + o[1], l[2] + o[2]], fov), lb = at(LAB), rm = at(ROOM), cl = at(CLASS), sm = at(SAMOA), lp = at([LX + QUAY[0], QUAY[1], QUAY[2]]), sc = (f: number, p: V3, l: V3, fov: number) => k(f, atSchool(JX, ...p), atSchool(JX, ...l), fov), gh = (f: number, d: number, y: number, s: number, ld: number, ly: number, ls: number, fov: number) => k(f, outside(HX, d, y, s), outside(HX, ld, ly, ls), fov), LAST = KEYS8[KEYS8.length - 1];
export const KEYS: Key[] = [
  ...KEYS8.filter((q) => q.f >= 20950), { f: 21099, v: LAST.v }, sm(21117, [56, 19, 58], [68, 15, 6], 46),
  // four models, four signs
  lb(21118, [0.4, 8.6, 11.2], [0, 0.2, 0.2], 47),
  lb(21200, [-0.6, 7.0, 10.0], [-0.4, 0.6, 0.4], 46),
  lb(21236, [-1.4, 5.8, 9.2], [-1.4, 0.7, 1.0], 45),
  lb(21269, [-3.0, 2.6, 7.6], [-3.9, 0.5, 4.0], 44),
  // your chair
  rm(21270, [0.4, 3.3, 6.6], [0, 1.1, 0.4], 50),
  rm(21322, [0.04, 1.78, 4.42], [0.12, 1.3, 0.6], 52),
  rm(21600, [0.0, 1.74, 4.3], [0.1, 1.32, 0.6], 51),
  rm(21734, [0.0, 1.76, 4.2], [0.06, 1.26, 0.9], 50),
  rm(21800, [0.0, 2.9, 6.7], [0.0, 1.35, 0.9], 50),
  rm(21826, [0.0, 3.1, 7.4], [0.0, 1.4, 0.8], 50),
  // the school
  sc(21827, [5.4, 2.6, 13.5], [0.2, 2.4, 0], 47),
  sc(21886, [2.6, 2.1, 8.4], [0.1, 2.1, 0], 45),
  sc(21930, [1.1, 1.8, 5.4], [0.0, 1.75, 0], 43),
  sc(21968, [0.9, 1.8, 5.0], [0.0, 1.75, 0], 43),
  sc(22000, [-4.3, 2.3, 2.0], [-4.9, 2.25, -2.4], 44),
  cl(22001, [0.0, 2.1, 5.2], [0, 1.35, -3], 47),
  cl(22127, [0.15, 1.75, 3.3], [0, 1.2, -3], 46),
  sc(22128, [1.0, 1.9, 6.2], [0.0, 1.8, 0.4], 44),
  sc(22330, [0.5, 1.85, 5.7], [0.0, 1.8, 0.4], 44),
  sc(22414, [4.6, 3.3, 17.5], [3.0, 3.2, 0], 47),
  sc(22546, [3.8, 3.3, 16.0], [2.9, 3.3, 0], 47),
  // Ledger's contract
  lp(22547, [74, 5.2, -7.6], [44, -0.5, 1.5], 47),
  lp(22622, [60, 10.5, -13.5], [49, -0.7, 0.8], 47),
  lp(22740, [52, 10.0, -12.5], [43.5, -0.7, 0.8], 46),
  lp(22834, [43.4, 21.5, -12.5], [41, -0.7, 0.2], 46),
  lp(23021, [42.8, 20.5, -11.8], [40.6, -0.7, 0.2], 46),
  // the humans check every arm
  gh(23022, 19, 9.5, 11, 3.5, 5.0, 0, 48),
  gh(23100, 14.0, 5.9, 5.2, 3.6, 5.2, 0.2, 46),
  gh(23240, 13.2, 5.8, 4.2, 3.4, 5.3, 0.1, 46),
  gh(23306, 13.0, 7.4, 3.4, 3.6, 5.0, -1.6, 47),
  gh(23392, 12.4, 7.4, 2.8, 3.6, 5.0, -1.8, 47),
];

export function createPart9(env: THREE.Texture) {
  const p8 = createPart8(env), { scene, camera, lens, set } = p8, { stage, J, C, L, dock, mist, cloth, cont, scrap, room, table: T, day1, guards } = set, all = [...scene.children], keep = stage.keep(); [J, C, L].forEach((b) => keep.add(b.root));
  const signs = LANES.map((id, i) => { const u = new Undecided(i), p = pol(ANG[id], R_ISLE); u.root.position.set(LAB[0] + p[0], LAB[1] + 1.62, LAB[2] + p[2]); scene.add(u.root); return u; }), minis = LANES.map((_, i) => { const g = boat(i + 1); g.scale.setScalar(6.5); T.holders[i].add(g); return g; });
  const cargo = new Cargo(); cargo.root.scale.setScalar(0.2); cargo.root.position.set(ROOM[0] - 0.72, ROOM[1] + 1.5, ROOM[2] + 0.5); scene.add(cargo.root); const desk = new Console(); desk.root.position.set(ROOM[0], ROOM[1] + 1.06, ROOM[2] + 3.38); desk.root.rotation.x = 0.16; scene.add(desk.root); const ask = label("LET THEM IN?", 0.3, "#FFFFFF", 1.5, 900, 5); ask.renderOrder = 12; scene.add(ask);
  const lock = new SchoolLock(JX); scene.add(lock.root); const klass = new Classroom(); scene.add(klass.root); const folk = [0, 1, 2, 3].map((q) => new Crowd(15, false, q, LIVE_COATS)); folk.forEach((q) => scene.add(q.mesh));
  const nine = new OddsDial([{ on: 22186, odds: 55, oddsAt: 22212, spin: 22222, land: W.n9, n: 9, off: 22336, color: PAL.cyan }], 0.5); nine.root.position.set(...atSchool(JX, 0, 1.72, 1.75)); nine.root.scale.setScalar(1.06); scene.add(nine.root);
  const deal = new ContractRoad([LX + QUAY[0] + 62, QUAY[1] - 0.6, QUAY[2] + 0.1], Math.PI); scene.add(deal.root); const bites = Array.from({ length: 6 }, () => { const h = halo(PAL.yellow, 1, 0); h.renderOrder = 9; h.material.depthTest = false; scene.add(h); return h; });
  const arm = new OddsDial([{ on: 23122, odds: 75, oddsAt: 23158, spin: 23172, land: W.n65, n: 65, off: 23300, color: PAL.green }], 0.5); arm.root.scale.setScalar(1.35); scene.add(arm.root); const lamp = new THREE.Group(), lg = glow(PAL.sun, 3), lh = halo(PAL.sun, 3.4, 0.6); lamp.add(mesh(new THREE.SphereGeometry(0.16, 18, 12), lg), lh); scene.add(lamp); const checker = islander(EXTRAS[3], 230, PAL.azure, PAL.sun, true); scene.add(checker.root); const rings = Array.from({ length: 6 }, () => { const g = mesh(new THREE.TorusGeometry(0.5, 0.05, 10, 40), glow(PAL.pink, 2)); g.renderOrder = 10; (g.material as THREE.Material).depthTest = false; (g.material as THREE.Material).transparent = true; scene.add(g); return g; }), allSix = label("ALL 6", 1.1, PAL.yellow, 1.6, 900, 6); scene.add(allSix); void matte;
  const mine = scene.children.filter((o) => !all.includes(o)), mk = mist.material.uniforms, yaw = Math.atan2(GATE.out.x, GATE.out.z), BIT = [4, 21, 37, 9, 55, 27];

  const v = new THREE.Vector3();
  const update = (f: number) => {
    const [c0, c1, c2, c3, c4, c5, c6] = CUTS, sea0 = f < c0, lab = f >= c0 && f < c1, you = f >= c1 && f < c2, sch = (f >= c2 && f < c3) || (f >= c4 && f < c5), cls = f >= c3 && f < c4, led = f >= c5 && f < c6, hum = f >= c6;
    if (sea0) p8.update(f); else if (lab) { all.forEach((o) => (o.visible = keep.has(o))); set.lab(10417 + (f - c0) * 0.02); day1.visible = false; T.turnsTo(2); [J, C, L].forEach((b) => (b.root.visible = b.root.visible)); } else all.forEach((o) => (o.visible = keep.has(o))); mine.forEach((o) => (o.visible = false)); minis.forEach((g) => (g.visible = lab)); set.isles[0].site.visible = false;
    if (!sea0 && !lab) { J.root.visible = you; C.root.visible = false; L.root.visible = led; }
    const bang = sch && f > c4 ? [22141, 22160, 22171, 22240, 22290, 22400, 22440, 22471, 22492].reduce((s, h) => s + pulse(f, h, 9), 0) : 0;
    stage.cam(KEYS, f, CUTS, { hand: sea0 ? 0.12 : lab || you || cls ? 0.014 : led ? 0.06 : 0.03, shake: (sch ? pulse(f, 21889, 8) * 0.06 + bang * 0.02 : 0) + (led ? pulse(f, 22852, 8) * 0.12 : 0), near: sea0 ? 2 : 0.1 }); const px = camera.position;

    // ── covers ──
    const on = f < c0 ? ss(f, 21101, 21116) : f < 21170 ? 1 - ss(f, 21121, 21148) : f < c1 ? ss(f, 21250, 21268) : f < 21320 ? 1 - ss(f, 21273, 21300) : f > 22990 && f < c6 ? ss(f, 23002, 23020) : f >= c6 && f < 23070 ? 1 - ss(f, 23025, 23054) : 0; mist.visible = on > 0.004; mk.k.value = on; mk.t.value = f; mk.z.value = 0.9; (mk.a.value as THREE.Color).set(f < 21170 ? "#F0EAFF" : f > 22900 ? "#FFB8A0" : "#7AE0B0"); (mk.b.value as THREE.Color).set(f < 21170 ? "#8A90E8" : f > 22900 ? "#7A48D8" : "#0A3A7A");
    const doors = f < c2 ? ss(f, 21812, 21825) : 1 - ss(f, 21830, 21850), cur = f < c3 ? ss(f, 21984, 21999) : 1 - ss(f, 22004, 22024), pap = f < c5 ? ss(f, 22528, 22545) : 1 + ss(f, 22549, 22574); if (f > 21805 && f < 21856) cloth.set(doors, f, false, "#C85A18", "#4A1438", "#FFC070"); else if (f > 21980 && f < 22030) cloth.set(cur, f, false, "#E8A040", "#6A2A5A", "#FFF0B0"); else if (f > 22525 && f < 22580) cloth.set(pap, f, true, "#FFF6DC", "#D8B878", "#FFFFFF"); else cloth.set(0, f, false, "#fff", "#fff", "#fff");
    const cover = Math.max(on, f > 21805 && f < 21856 ? doors : f > 21980 && f < 22030 ? cur : f > 22525 && f < 22580 ? 1 - Math.abs(pap - 1) : 0); if (sea0) { lens.aoK = 0.85 * (1 - cover); return; }

    // ── the same choice ──
    if (lab) { signs.forEach((s, i) => s.update(f, clamp01(sp(f, W.every - 2 + i * 9, "SNAPPY_POP")))); minis.forEach((g, i) => { const t = ss(f, 21112, 21190 + i * 10); g.position.set(lerp(400, 296, t), 9 + 1.5 * Math.sin(f * 0.06 + i), lerp(120, 60, t)); g.rotation.set(0.04 * Math.sin(f * 0.05 + i), Math.PI + 0.35, 0.05 * Math.sin(f * 0.04 + i)); }); lens.aoK = 0.85 * (1 - cover); lens.aperture = 0; lens.focus = 0; lens.fade = 0; }

    // ── your chair ──
    if (you) {
      stage.world(f, { open: true, night: 0.34, tide: -0.6, lit: 0.4, show: (i) => i === 0, lamps: [0.6, 0, 0, 0], beam: 0, stars: 0 }); set.isles[0].update(f, { lamp: 0.6, lit: 0.4, spin: 2, tide: -0.6, beam: 0, near: 1 }); cont.root.visible = true; cont.update(f, { built: cont.total, br: 99 });
      const yes = (i: number) => ss(f, W.says + i * 3.4, W.says + i * 3.4 + 5); room.root.visible = true; room.update(f, { power: 1, votes: [0, 1, 2, 3, 4, 5, 6].map(yes), pull: 0, alarm: 0.15, tag: 0, diary: 0, written: [], night: 0.3 }); room.votes.forEach((m, i) => { if (yes(i) < 0.02) setGlow(m, "#E8A828", 0.5); }); room.folk.forEach((m, i) => { m.root.visible = i !== 3; const up = yes(i); m.pose({ sit: 1, spine: [0.03 + 0.015 * Math.sin(f / 28 + i), 0, 0], head: [0.03 + 0.12 * up * Math.sin(Math.min(1, (f - W.says) / 30) * Math.PI * 2), 0.08 * Math.sin(f / 60 + i * 2), 0], shL: [0.55, 0, 0.08], elL: 0.8, shR: [lerp(0.55, 2.5, up), 0, -0.1], elR: lerp(0.8, 0.35, up) }); m.live(f); });
      const spread = 1 + 59 * ss(f, W.kill - 26, W.all + 10), bit = f < W.one - 4 ? 0 : f < W.kill - 26 ? ss(f, W.one - 4, W.bite) : spread; cargo.update(f, ss(f, W.sixty - 30, W.sixty + 24) * (1 - ss(f, 21800, 21818)), bit * (1 - ss(f, 21752, 21772))); cargo.root.rotation.set(0.06, -0.3 + 0.1 * Math.sin(f / 70), 0);
      desk.root.visible = true; desk.update(f, inOut(f, W.doYou - 20, W.says - 4, 20), ss(f, W.says - 8, W.says + 2)); const q = clamp01(sp(f, W.doYou - 4, "SNAPPY_POP")) * (1 - ss(f, 21752, 21768)); ask.visible = q > 0.01; ask.scale.setScalar(Math.max(0.001, q * (1 + 0.03 * Math.sin(f * 0.12)))); ask.position.set(ROOM[0], ROOM[1] + 2.42, ROOM[2] + 1.0); ask.quaternion.copy(camera.quaternion);
      const id = idle(f, 0), show = inOut(f, 21400, 21650, 26), wait = ss(f, 21650, 21690); let p = blendPose(id, { ...id, shR: [1.15, 0.35, -0.2], elR: 0.5, wrR: [0, 1.2, 0], curlR: 0.1, shL: [0.3, 0, 0.16], elL: 0.5, head: [0.08, 0.26, 0] }, show); p = blendPose(p, { ...id, head: [0.06, -0.04, 0], shL: [0.55, 0, 0.16], elL: 1.0, shR: [0.55, 0, -0.16], elR: 1.0, curlL: 0.4, curlR: 0.4 }, wait); J.pose(p); J.power(1); J.live(f, {}); J.root.position.set(ROOM[0] + 1.28, ROOM[1] + 0.04, ROOM[2] + 0.1); J.root.rotation.set(0, -0.24, 0);
      stage.key([ROOM[0], ROOM[1], ROOM[2]], 10, 0.5, "#B060FF", { dir: [-0.4, 0.42, -0.8], moon: 0.2, hemi: 0.34, env: 0.46 }); stage.rig([[ROOM[0] + 0.4, ROOM[1] + 2.6, ROOM[2] + 2.8], 1.4, "#FFE0D0"], [[ROOM[0] - 1.6, ROOM[1] + 1.6, ROOM[2] + 1.4], 1.1 * ss(f, W.sixty - 20, W.sixty + 20), bit > 30 ? PAL.yellow : PAL.green], [[ROOM[0] - 1.4, ROOM[1] + 4.2, ROOM[2] + 5.6], [ROOM[0], ROOM[1] + 1.0, ROOM[2] + 3.3], 7, "#FFF0E0"]); stage.film({ ao: 0.32, cover });
    }

    // ── the school, from outside ──
    if (sch) {
      const late = f > c4, night = late ? 0.86 : 0.5; stage.world(f, { open: true, night, tide: -1, lit: late ? 0.35 : 0.5, show: (i) => i === 0, lamps: [0.7, 0, 0, 0], beam: 0.5, stars: night }); cont.root.visible = true; cont.update(f, { built: cont.total, br: 99 }); lock.root.visible = true;
      lock.update(f, { open: late ? 0 : 1 - ss(f, 21850, 21868), chain: late ? 1 : ss(f, 21862, 21888), lock: late ? -999 : 21877, eyes: (i) => (late ? clamp01(sp(f, W.thirteen + [4, 9, 1, 7, 11, 2, 12, 5, 8, 3, 10, 0, 6][i] * 6.2, "SNAPPY_POP")) : 0), bang, warm: late ? lerp(0.8, 0.0, ss(f, W.thirteen - 8, W.thirteen + 30)) : 1 }); lock.light.intensity = late ? 3 : 4;
      if (!late) { folk.forEach((q, n) => { q.mesh.visible = true; for (let i = 0; i < 15; i++) { const g = i * 4 + n, u = 0.1 + (21852 - (59 - g) * 3.2 - f) * 0.085, z = Math.max(-2, u), side = (g % 2 ? 0.55 : -0.55) * (z > 3 ? 1 + 0.25 * rnd(g) : 1); if (z <= 0.2) { q.hide(i); continue; } q.put(i, ...atSchool(JX, side + (z > 4 ? 0.3 * Math.sin(g) : 0), z < 2.4 ? 0.1 : 0, z), SCHOOL_YAW + Math.PI, 1, 0.1, 0.04); } q.done(f * 1.4); }); }
      if (late) { nine.update(f); nine.root.lookAt(px); } const w = late ? ss(f, 22340, 22420) : 0;
      stage.key(atSchool(JX, 0, 2, 6), 17, late ? 0.8 : 1.1, late ? "#8A9CFF" : "#FF9A60", { dir: late ? [-0.6, 0.6, -0.45] : [-0.75, 0.4, -0.5], moon: 0.6, hemi: late ? 0.42 : 0.55 }); stage.rig([atSchool(JX, 2.4, 3.2, 3.4), late ? 4 : 2.4, late ? PAL.azure : "#FFD0A0"], [atSchool(JX, -5, 3.2, 5), 8 * w, PAL.yellow], [atSchool(JX, 3.5, 6.5, 12), atSchool(JX, 0, 1.6, 0), late ? lerp(17, 10, w) : 11, "#FFE8D0"]); stage.film({ ao: 0.6, cover, fade: late ? 1 - ss(f, 22130, 22146) : 0 });
    }

    // ── inside ──
    if (cls) { stage.world(f, { open: false, night: 0.6, tide: 0 }); klass.root.visible = true; const n = [0, 1, 2, 3, 4, 5].reduce((s, i) => s + ss(f, W.six - 2 + i * 9, W.six + 8 + i * 9), 0); klass.update(f, n); stage.key([CLASS[0], CLASS[1] + 1, CLASS[2] - 2], 10, 0.5, "#9AA8FF", { open: false, hemi: 0.3 }); stage.rig([[CLASS[0] - 3.2, CLASS[1] + 1.1, CLASS[2] - 2.6], 5, PAL.sun], [[CLASS[0] + 3.4, CLASS[1] + 1.1, CLASS[2] - 3.2], 5, PAL.orange], [[CLASS[0] - 1, CLASS[1] + 4.2, CLASS[2] + 4], [CLASS[0], CLASS[1] + 0.8, CLASS[2] - 1], 12, "#FFE0C0"]); stage.film({ ao: 0.35, cover, fade: ss(f, 22112, 22126), focus: [CLASS[0], CLASS[1] + 1.2, CLASS[2]], blur: 0.16 }); }

    // ── Ledger: sign here ──
    if (led) {
      stage.world(f, { open: true, night: 0.12, tide: -0.1, lit: 0.1, show: (i) => i === 1 || i === 2, lamps: [0, 0.4, 0.3, 0], beam: 0.4, time: 31000, stars: 0 }); const roll = ss(f, 22556, 22622); deal.root.visible = true; deal.update(f, { roll, signed: 60 * clamp01((f - 22622) / 190), struck: 12 * clamp01((f - W.twelve + 4) / (W.lost - W.twelve + 10)) + (f > W.twelve - 4 ? 0.2 : 0), k: 0.92 });
      const pos = (g: number): V3 => { const x = (f - 22604) * 0.07 * 1.0 - Math.floor(g / 2) * 1.0 + 6; return [LX + QUAY[0] + 62 - x, QUAY[1] - 0.56, QUAY[2] + 0.1 + 2.35 + (g % 2 ? 0.42 : -0.42) + 0.1 * Math.sin(g)]; }; folk.forEach((q, n) => { q.mesh.visible = true; for (let i = 0; i < 15; i++) { const g = i * 4 + n, p = pos(g), x = LX + QUAY[0] + 62 - p[0]; if (x < -9 || x > 46) q.hide(i); else q.put(i, ...p, -Math.PI / 2, 1, 0.15, 0.03); } q.done(f * 1.7); });
      const see = inOut(f, W.nobody - 8, 23000, 14); bites.forEach((h, i) => { const g = [4, 11, 19, 28, 37, 46][i], p = pos(g); h.visible = see > 0.01; h.position.set(p[0], p[1] + 1.02, p[2] - 0.3); h.scale.setScalar(1.5 + 0.3 * Math.sin(f * 0.2 + i)); (h.material as THREE.SpriteMaterial).color.set(PAL.yellow).multiplyScalar(1.1 * see); });
      const id = idle(f, 1), st = Math.max(0, Math.sin((f - 22620) * 0.21)) * inOut(f, 22622, 22830, 10); L.root.position.set(LX + QUAY[0] + 26.6, QUAY[1] - 0.68, QUAY[2] - 0.7); L.root.rotation.y = Math.PI / 2; L.pose(blendPose(id, { ...id, spine: [0.16, 0, 0], head: [0.3, 0, 0], shR: [lerp(1.9, 0.9, st), 0, -0.1], elR: 0.5, curlR: 1, shL: [0.6, 0, 0.2], elL: 1.1, curlL: 0.4 }, 0.95)); L.power(1); L.live(f);
      const stop = ss(f, W.guards - 40, W.stop + 4); guards.root.visible = stop > 0.01; if (stop > 0.01) { guards.root.position.set(0, 0, 0); guards.root.rotation.y = 0; guards.update(f, { y: () => 0, in0: 0, first: 99999, second: 99999, tag: 99999, x2: 99999, off: 99999 }); guards.men.forEach((m, i) => { m.root.position.set(LX + QUAY[0] + lerp(16, 30, stop), QUAY[1] - 0.64, QUAY[2] - 3 + i * 1.5); m.root.rotation.y = Math.PI / 2; const w = Math.sin(f * 0.24 + i) * (1 - stop); m.pose({ spine: [0.12, 0, 0], legL: 0.5 * w, legR: -0.5 * w, knL: 0.4 * Math.max(0, -w), knR: 0.4 * Math.max(0, w), shR: [0.9, 0, -0.1], elR: 0.5, shL: [0.8, -0.3, 0], elL: 0.8 }); m.live(f + i * 20); }); }
      stage.key([LX + QUAY[0] + 46, 2, QUAY[2]], 30, 2.6, "#FFC090", { dir: [0.4, 0.62, -0.35], moon: 0.9, hemi: 0.75, env: 0.66 }); stage.rig(null, null, null); stage.film({ ao: 0.7, cover });
    }

    // ── the humans: every arm ──
    if (hum) {
      stage.world(f, { open: true, night: 0.1, tide: -0.2, lit: 0.1, show: (i) => i === 3, lamps: [0, 0, 0, 0.3], beam: 0.3, time: 33000, stars: 0 }); scrap.root.visible = true; scrap.root.rotation.x = 0; const sweep = lerp(8.6, -8.6, clamp01((f - 23062) / (W.n65 + 8 - 23062))), P = (g: number) => { const r = Math.floor(g / 15), c = g % 15; return [(7.7 - c * 1.1) + (r % 2 ? 0.5 : 0) + 0.2 * (rnd(g) - 0.5), 2.4 + r * 1.15] as const; }, up = ss(f, 23040, 23112);
      folk.forEach((q, n) => { q.mesh.visible = true; for (let i = 0; i < 15; i++) { const g = i * 4 + n, [s, d] = P(g), o = outside(HX, d, courtY(d) - 0.1, s); q.put(i, ...o, yaw + 0.1 * Math.sin(g), 0, up * (1.75 + 0.3 * rnd(g * 3)) * (1 - 0.95 * ss(f, 23268, 23296)), 0); } q.done(f); });
      const found = (i: number) => { const [s] = P(BIT[i]); return ss(s - sweep, -0.2, 0.6); }; bites.forEach((h, i) => { const [s, d] = P(BIT[i]), o = outside(HX, d, courtY(d) + 1.74 - 0.75 * ss(f, 23268, 23296), s); h.visible = true; h.position.set(...o); h.scale.setScalar(1.25 + 0.2 * Math.sin(f * 0.2 + i)); (h.material as THREE.SpriteMaterial).color.set(PAL.yellow).multiplyScalar(1.1 * found(i)); const r = rings[i], a = sp(f, W.catch - 4 + i * 7, "SNAPPY_POP"); r.visible = f > W.catch - 4 + i * 7; r.position.set(...o); r.quaternion.copy(camera.quaternion); r.scale.setScalar(Math.max(0.001, 1.15 * a)); });
      const lo = outside(HX, 5.9, courtY(5.9) + 1.95 + 0.05 * Math.sin(f * 0.15), sweep); lamp.visible = f < 23300; lamp.position.set(...lo); setGlow(lg, PAL.sun, 3.4); const cp = outside(HX, 6.5, courtY(6.5) - 0.1, sweep + 0.45), wk = Math.sin(f * 0.16) * (f < W.n65 ? 1 : 0); checker.root.visible = f < 23420; checker.root.position.set(...cp); checker.root.rotation.y = yaw + Math.PI + 0.5; checker.pose({ spine: [0.06, 0, 0], head: [-0.1, 0.1, 0], legL: 0.4 * wk, legR: -0.4 * wk, knL: 0.4 * Math.max(0, -wk), knR: 0.4 * Math.max(0, wk), shR: [2.2, 0, -0.1], elR: 0.3, shL: [0.6, 0, 0.12], elL: 0.9 }); checker.live(f);
      arm.update(f); arm.root.position.set(...outside(HX, 8.2, courtY(8) + 1.95, 0.9)); arm.root.lookAt(px); const six = clamp01(sp(f, W.all2 - 6, "HEAVY_SLAM")); allSix.visible = f > W.all2 - 6; allSix.position.set(...outside(HX, 2.6, courtY(3) + 3.1, 1.2)); allSix.quaternion.copy(camera.quaternion); allSix.scale.setScalar(Math.max(0.001, six));
      stage.key(outside(HX, 5, 4, 0), 18, 2.5, "#FFC8A0", { dir: [-0.5, 0.55, -0.3], moon: 0.9, hemi: 0.75, env: 0.62 }); stage.rig([lo, f < 23300 ? 9 : 0, PAL.sun], null, [outside(HX, 15, 14, 8), outside(HX, 3, 4, 0), 30, "#FFF0E0"]); stage.film({ ao: 0.7, cover });
    }
  };
  void v; void dock;
  return { scene, camera, lens, update, late: () => {}, set: { ...set, lock, klass, cargo, desk, folk9: folk, deal, bites, checker } };
}
