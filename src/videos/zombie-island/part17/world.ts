/**
 * Part 17 (40780 to 42790): day 100, and one point.
 *   The chart table → (cloud) the sea between the islands drains: DAY 100 stands in it up to the waist and then to its feet; two thousand lights come over four roads and out of the water
 *   → (cloud) the council: 15 DAYS turns over into PERMANENT; the ring stands round the great lamp: 70, and 71; what they are afraid of plays over the floor, a lamp that pulls eyes out of black water
 *   → (night) the ferry wall shakes under the dark lighthouse → (dark) Juniper's hand on the switch, seven empty chairs with red lamps, and then only the switch, and you.
 */
import * as THREE from "three";
import { clamp01, lerp, pulse, rnd, sp, ss, type Key } from "../../mars-air/three/anim";
import { col, label, matte, paint, setGlow } from "../../mars-air/three/mats";
import { blendPose } from "../../mars-air/three/robot";
import { text3 } from "../../mars-air/three/text3d";
import { W17 as W } from "../cues";
import { PAL } from "../palette";
import { createPart16, KEYS as KEYS16 } from "../part16/world";
import { Crowd, DEAD_COATS, LIVE_COATS } from "../three/figures";
import { LampSwitch, PowersPlate, TwoThousand, Vision } from "../three/greattide";
import { ROOM } from "../three/lamproom";
import { OddsDial } from "../three/oddsdial";
import { atWall, siteY, WALL_YAW } from "../three/siege";
import { idle, key as k, type V3 } from "../three/stage";
import { ISLE_X } from "../three/terrain";

export const CUTS = [40792, 41298, 42186, 42426];
const JX = ISLE_X.juniper, LAST = KEYS16[KEYS16.length - 1], w = (f: number, p: V3, l: V3, fov: number) => k(f, p, l, fov), rm = (f: number, p: V3, l: V3, fov: number) => k(f, [ROOM[0] + p[0], ROOM[1] + p[1], ROOM[2] + p[2]], [ROOM[0] + l[0], ROOM[1] + l[1], ROOM[2] + l[2]], fov), wj = (f: number, p: V3, l: V3, fov: number) => k(f, atWall(JX, ...p), atWall(JX, ...l), fov);
export const KEYS: Key[] = [
  ...KEYS16.filter((q) => q.f >= 40600), { f: 40791, v: LAST.v },
  // the lowest water
  w(40792, [-26, 16, 250], [0, 17, -20], 46),
  w(40880, [-12, 18, 232], [0, 17, -20], 46),
  w(40985, [30, 60, 300], [0, 4, -80], 48),
  w(41090, [60, 400, 720], [0, -10, -250], 58),
  w(41150, [20, 400, 690], [0, -10, -270], 57),
  w(41236, [-190, 130, -330], [-345, 0, -300], 50),
  w(41297, [-250, 74, -420], [-352, -2, -270], 48),
  // the council
  rm(41298, [2.8, 2.9, 10.0], [0, 1.7, 0], 46),
  rm(41420, [1.7, 2.1, 5.2], [0.65, 1.75, -0.3], 45),
  rm(41520, [1.5, 2.05, 4.5], [0.75, 1.75, -0.3], 44),
  rm(41600, [0.9, 2.3, 5.6], [0.1, 2.0, -0.2], 47),
  rm(41690, [0.5, 2.1, 6.1], [0, 4.62, 0.4], 51),
  rm(41856, [0.4, 2.2, 5.8], [0, 4.75, 0.6], 50),
  rm(41930, [0.95, 3.9, 4.7], [0.62, 5.0, 1.3], 40),
  rm(41975, [0.95, 3.9, 4.6], [0.62, 4.95, 1.3], 40),
  rm(42030, [0.6, 3.9, 6.6], [0, 1.5, 0.4], 48),
  rm(42185, [0.2, 3.5, 6.0], [0, 1.5, 0.3], 47),
  // the wall
  wj(42186, [-20, 5.6, 33], [-1, 5.0, 2], 49),
  wj(42300, [-13, 4.2, 25], [-1.5, 6.0, 2], 48),
  wj(42425, [-10, 3.6, 21], [-5, 9.0, 0], 49),
  // the switch
  rm(42426, [2.6, 2.0, 1.5], [0.0, 1.35, -1.5], 45),
  rm(42560, [1.75, 1.75, 0.5], [-0.05, 1.35, -1.6], 43),
  rm(42598, [1.75, 1.95, -0.2], [-0.2, 1.45, -1.5], 46),
  rm(42704, [-1.2, 2.1, -4.4], [0.1, 1.15, 0.8], 50),
  rm(42732, [-1.1, 2.0, -4.2], [0.1, 1.15, 0.4], 50),
  rm(42790, [-0.1, 1.95, -3.35], [0.0, 1.36, -1.6], 44),
];

export function createPart17(env: THREE.Texture) {
  const p16 = createPart16(env), { scene, camera, lens, set } = p16, { stage, J, C, L, mist, cont, ferry, room, isles } = set, all = [...scene.children], keep = stage.keep(); [J, C, L].forEach((b) => keep.add(b.root)); const navy = paint("#1A0E80", { roughness: 0.35 });
  const day = text3("DAY 100", 25, matte(PAL.sun, { emissive: col(PAL.sun, 0.6), roughness: 0.5 }), navy, 0.24); day.position.set(0, 12, -20); scene.add(day); const two = text3("2,000", 100, matte(PAL.yellow, { emissive: col(PAL.yellow, 0.55), roughness: 0.5 }), navy, 0.2); two.position.set(0, 150, -430); scene.add(two); const eyes = new TwoThousand(); scene.add(eyes.pts);
  const plate = new PowersPlate(); scene.add(plate.root); const lampD = new OddsDial([{ on: 41694, odds: 70, oddsAt: W.seventy + 4, spin: 41752, land: W.n71, n: 71, off: 41990, color: PAL.pink }], 0.5); lampD.root.position.set(ROOM[0], ROOM[1] + 4.7, ROOM[2] + 2.35); lampD.root.scale.setScalar(1.28); scene.add(lampD.root); const edge = ([["70", 70, PAL.lime], ["71", 72.4, PAL.pink]] as const).map(([t, n, c], i) => { const l = label(t, 0.13, c, 1.7, 900, 1), a = ((-150 + (n - 0.5) * 3) * Math.PI) / 180; l.position.set(Math.sin(a) * 0.8, Math.cos(a) * 0.8 + (i ? -0.05 : 0.05), 0.03); lampD.root.add(l); return l; });
  const vision = new Vision(); vision.root.position.set(ROOM[0], ROOM[1] + 1.3, ROOM[2] + 0.75); vision.root.scale.setScalar(0.4); scene.add(vision.root); const sw = new LampSwitch(); sw.root.position.set(ROOM[0], ROOM[1] + 0.03, ROOM[2] - 1.6); scene.add(sw.root);
  const horde = [0, 1].map((q) => new Crowd(120, true, q, DEAD_COATS)), crew = new Crowd(10, false, 0, LIVE_COATS); horde.forEach((q) => { q.u.uGlow.value = 20; scene.add(q.mesh); }); scene.add(crew.mesh);
  const mine = scene.children.filter((o) => !all.includes(o)), mk = mist.material.uniforms, v = new THREE.Vector3(), FY = Math.max(siteY(0, 1.1), siteY(6, 1.1), siteY(-6, 1.1));

  const update = (f: number) => {
    const [c0, c1, c2, c3] = CUTS, tab = f < c0, tide = f >= c0 && f < c1, cou = f >= c1 && f < c2, wal = f >= c2 && f < c3, swi = f >= c3; if (tab) p16.update(f); else all.forEach((o) => (o.visible = keep.has(o))); mine.forEach((o) => (o.visible = false)); if (!tab) { isles[0].site.visible = isles[2].site.visible = false; J.root.visible = C.root.visible = L.root.visible = false; }
    const thump = (a: number[]) => a.reduce((s, h) => s + pulse(f, h, 11), 0), hit = wal ? thump([42214, 42246, 42282, 42318, 42352, 42366, 42380, 42404]) : swi ? thump([42452, 42500, 42556, 42604, 42650, 42700, 42752]) * 0.35 : 0;
    stage.cam(KEYS, f, CUTS, { hand: tide ? 0.3 : wal ? 0.05 : 0.013, shake: hit * (wal ? 0.14 : 0.05), near: tide ? 2 : 0.1 }); const px = camera.position;
    const mi = (a: number, c: number, b: number) => (f > a && f < b ? (f < c ? ss(f, a, c - 1) : 1 - ss(f, c + 3, b)) : 0), M: [number, string, string][] = [[mi(40772, c0, 40826), "#FFB070", "#5A1A8A"], [mi(41278, c1, 41330), "#7AE8B0", "#0A2A7A"], [mi(42166, c2, 42222), "#5A4AC0", "#0A0440"], [mi(42408, c3, 42462), "#3A2A9A", "#05022A"]], top = M.reduce((a, b) => (b[0] > a[0] ? b : a)); mist.visible = top[0] > 0.004; mk.k.value = top[0]; mk.t.value = f; mk.z.value = 0.9; (mk.a.value as THREE.Color).set(top[1]); (mk.b.value as THREE.Color).set(top[2]); const cover = top[0]; if (tab) { lens.aoK = 0.85 * (1 - cover); return; }

    // ── the lowest water of the year ──
    if (tide) {
      const low = lerp(-0.6, -4.6, ss(f, W.lowest - 30, 41010)), n = f < 41100 ? 0.62 : lerp(0.62, 0.8, ss(f, 41100, 41250)); stage.world(f, { open: true, night: n, tide: low, lit: 0.6, lamps: [0, 0.5, 0.8, 0.3], beam: 0.6, stars: 0.5, time: 104000 + (f - c0) * 3, glint: [0.1, 0.5, 0.6, 0.3] }); set.gap.root.visible = true; set.gap.final(f, low, px);
      const s = sp(f, W.day - 2, "HEAVY_SLAM"); day.visible = f > W.day - 2 && f < 41080; day.position.y = 13 + (1 - s) * 80 - 60 * ss(f, 41020, 41076); day.scale.setScalar(1 - 0.2 * ss(f, 41030, 41076)); const t2 = clamp01(sp(f, W.n2000 - 2, "SNAPPY_POP")) * (1 - ss(f, 41158, 41184)); two.visible = t2 > 0.01; two.scale.setScalar(Math.max(0.001, t2)); two.lookAt(px.x, px.y * 0.5, px.z); eyes.update(f, ss(f, 41010, 41130), ss(f, 41030, 41150), clamp01((f - 41000) / 420), low);
      stage.key([px.x * 0.6, 0, px.z - 160], 120, 0.9, "#9AA8FF", { dir: [-0.4, 0.5, -0.5], moon: 0.6, hemi: 0.5 }); stage.rig(null, null, null); stage.film({ ao: 0.8, cover, exposure: 1.08 }); return;
    }

    // ── the lantern room (morning, then that night) ──
    const inRoom = (power: number, vote: number, color: string, night: number) => { room.root.visible = true; room.update(f, { power, votes: [0, 0, 0, 0, 0, 0, 0].map(() => vote), pull: 0, alarm: 0.15, tag: 0, diary: 0, written: [], night }); if (vote > 0.01) room.votes.forEach((m) => setGlow(m, color, 0.1 + 3.2 * vote)); };
    if (cou) {
      stage.world(f, { open: true, night: 0.28, tide: -2.4, lit: 0.1, show: (i) => i < 2, lamps: [0.0, 0.2, 0, 0], stars: 0.05, time: 106000 }); isles[0].update(f, { lamp: 0.02, lit: 0.1, spin: 0.6, tide: -2.4, beam: 0, near: 1 }); cont.root.visible = true; cont.update(f, { built: cont.total, br: 99, cleared: true });
      const yes = clamp01(sp(f, W.powers - 4, "SNAPPY_POP")) * (1 - ss(f, 41566, 41580)), no = clamp01(sp(f, W.against - 4, "SNAPPY_POP")) * (1 - 0.6 * ss(f, 41995, 42030)), fearK = ss(f, 42000, 42036) * (1 - ss(f, 42146, 42170)), up = Math.max(yes, no * (1 - ss(f, 41672, 41700))); inRoom(0.9 - 0.45 * fearK, Math.max(yes, no), yes > no ? PAL.lime : PAL.pink, 0);
      room.folk.forEach((p, i) => { p.root.visible = true; const br = Math.sin(f / 22 + i), look = ss(f, 41680, 41712) * (1 - ss(f, 41992, 42020)); p.pose({ sit: 1, spine: [0.05 + 0.02 * br - 0.1 * look + 0.2 * fearK, 0, 0], head: [0.02 - 0.5 * look + 0.14 * fearK, 0.12 * Math.sin(f * 0.02 + i * 2) * (1 - look), 0], shL: [lerp(0.75, 1.15, fearK), -0.35 * fearK, 0.08], elL: lerp(0.85, 1.9, fearK), shR: [lerp(0.75, 2.9, up), 0, lerp(-0.08, 0.22, up)], elR: lerp(0.85, 0.15, up) }); p.live(f + i * 20); });
      const id = idle(f, 0), listen = ss(f, 41560, 41600), dim = ss(f, 41852, 41880); J.root.visible = true; J.root.position.set(ROOM[0], ROOM[1] + 0.19, ROOM[2] - 0.35); J.root.rotation.set(0, 0.05 * Math.sin(f * 0.02), 0); let p = blendPose(id, { ...id, shR: [0.9, 0, -0.5], elR: 0.5, curlR: 0.1, head: [0, 0.35, 0] }, ss(f, 41380, 41410) * (1 - listen)); p = blendPose(p, { ...id, head: [-0.3 * (1 - dim) + 0.2 * dim, 0, 0], shL: [0.2, 0, 0.15], shR: [0.2, 0, -0.15] }, listen); p = blendPose(p, { ...id, head: [0.3, 0, 0], shL: [0.7, 0, 0.6], elL: 0.5, shR: [0.7, 0, -0.6], elR: 0.5 }, fearK); J.pose(p); J.power(1 - 0.25 * dim); J.live(f);
      plate.root.position.set(ROOM[0] + 1.5, ROOM[1] + 1.85 + 0.01 * Math.sin(f / 40), ROOM[2] + 0.0); plate.root.rotation.set(0, 0.02, 0); plate.update(f, clamp01(sp(f, W.makes - 6, "SNAPPY_POP")) * (1 - ss(f, 41560, 41582)), ss(f, W.permanent - 8, W.permanent + 6), clamp01(sp(f, W.permanent + 12, "HEAVY_SLAM"))); lampD.update(f); lampD.root.lookAt(px); const ek = ss(f, W.point - 14, W.point) * (1 - ss(f, 41970, 41988)); edge.forEach((l, i) => { l.visible = ek > 0.01; l.scale.setScalar(Math.max(0.001, ek * (i ? 1.25 : 0.95))); });
      vision.update(f, fearK, ss(f, W.pull - 14, W.sea + 8));
      stage.key([ROOM[0], ROOM[1] + 1, ROOM[2]], 9, 0.9 - 0.5 * fearK, "#FFD0A8", { dir: [0.6, 0.5, 0.5], moon: 0.3, hemi: 0.4 - 0.16 * fearK, env: 0.45 }); stage.rig([[ROOM[0] + 1.6, ROOM[1] + 2.7, ROOM[2] + 1.6], 3.2, "#FFF0DC"], [[ROOM[0], ROOM[1] + 4.2, ROOM[2] + 2.4], 5 * ss(f, 41660, 41700) * (1 - fearK), no > 0.5 ? PAL.pink : "#FFFFFF"], [[ROOM[0], ROOM[1] + 3.6, ROOM[2] - 1.4], [ROOM[0], ROOM[1] + 1.2, ROOM[2] + 2.6], 12 * fearK, "#7AFFC0"]); stage.film({ ao: 0.4, cover }); return;
    }

    // ── that night ──
    if (wal) {
      stage.world(f, { open: true, night: 0.96, tide: -4.6, lit: 0.4, show: (i) => i < 2, lamps: [0, 0.4, 0, 0], beam: 0.4, stars: 0.8, time: 108000, glint: [0, 0.5, 0, 0] }); isles[0].update(f, { lamp: 0.03, lit: 0.4, spin: 0.4, tide: -4.6, beam: 0, near: 0 }); cont.root.visible = ferry.root.visible = true; cont.update(f, { built: cont.total, br: 99, cleared: true }); const sh = hit * 0.05; ferry.root.position.set(...atWall(JX, 0, FY + sh * Math.sin(f * 1.7), 1.1 - sh * 2)); ferry.root.rotation.set(0.02 * hit * Math.sin(f * 1.1), WALL_YAW, 0.012 * hit * Math.sin(f * 1.5)); ferry.root.scale.setScalar(0.98); ferry.root.updateMatrixWorld(true);
      horde.forEach((q, n) => { q.mesh.visible = true; for (let i = 0; i < 120; i++) { const g = i * 2 + n, row = Math.floor(g / 24), d = 5.3 + row * 1.15 + rnd(g * 5) * 0.5 + 1.3 * Math.min(1, hit) * Math.max(0, 1 - row / 8), s = ((g % 24) - 11.5) * 1.22 + (rnd(g * 3) - 0.5) * 0.7; q.put(i, ...atWall(JX, s, siteY(s, d), d), WALL_YAW + Math.PI + (rnd(g * 9) - 0.5) * 0.3, 0.65, 0.95, 0.09); } q.done(f * 1.5); }); crew.mesh.visible = true; for (let i = 0; i < 10; i++) { v.set(i < 6 ? -9.6 + i * 0.75 + (i > 3 ? 2.2 : 0) : 7.2 + (i - 6) * 0.8, i < 6 ? 7.3 : 4.12, 2.2 - 0.3 * (i % 2)).applyMatrix4(ferry.root.matrixWorld); crew.put(i, v.x, v.y, v.z, WALL_YAW + 0.4 * Math.sin(i * 2), 0, 0.5 + 0.4 * hit, 0.1); } crew.done(f);
      stage.key(atWall(JX, 0, 3, 5), 28, 0.75, "#7A8CFF", { dir: [-0.55, 0.62, -0.5], moon: 0.65, hemi: 0.38 }); stage.rig([atWall(JX, -6, 5, 10), 12, PAL.yellow], [atWall(JX, 8, 8.6, 4), 10, "#FFC870"], [atWall(JX, -9, 15, 26), atWall(JX, 0, 3, 0), 70, "#B8C0FF"]); stage.film({ ao: 0.85, cover }); return;
    }

    // ── the switch ──
    if (swi) {
      stage.world(f, { open: true, night: 0.96, tide: -4.6, lit: 0.35, show: (i) => i < 2, lamps: [0, 0.4, 0, 0], beam: 0.5, stars: 0.9, time: 110000, glint: [0, 0.5, 0, 0] }); isles[0].update(f, { lamp: 0.015, lit: 0.35, spin: 0.4, tide: -4.6, beam: 0, near: 1 }); cont.root.visible = ferry.root.visible = true; cont.update(f, { built: cont.total, br: 99, cleared: true }); ferry.root.position.set(...atWall(JX, 0, FY, 1.1)); ferry.root.rotation.set(0, WALL_YAW, 0); ferry.root.scale.setScalar(0.98); eyes.update(f, 1, 1, 0.9, -4.6); inRoom(0.16, 0.75, PAL.pink, 1); room.folk.forEach((p) => (p.root.visible = false));
      const reach = ss(f, 42478, 42540) * (1 - ss(f, 42640, 42676)), tr = 0.012 * Math.sin(f * 0.9) * reach, id = idle(f, 0), away = ss(f, 42646, 42690), out = ss(f, 42722, 42756); J.root.visible = out < 0.98; J.root.position.set(ROOM[0] - 0.72 - 0.9 * out, ROOM[1] + 0.03, ROOM[2] - 1.45 + 0.5 * out); J.root.rotation.set(0, lerp(1.45, 0.5, away) - 0.8 * out, 0); let p = blendPose(id, { ...id, shL: [1.02 + tr, -0.12, 0], elL: 0.75, curlL: 0.35, head: [0.28, 0.1, 0], spine: [0.08, 0, 0] }, reach); p = blendPose(p, { ...id, head: [0.24, 0, 0], shL: [0.15, 0, 0.1], shR: [0.15, 0, -0.1] }, away); J.pose(p); J.power(0.9); J.live(f); sw.root.visible = true; sw.update(f, 0, 0.35 + 0.65 * ss(f, W.would - 10, W.youDo));
      stage.key([ROOM[0], ROOM[1] + 1, ROOM[2] - 1], 8, 0.35, "#7A8CFF", { dir: [-0.3, 0.6, -0.7], moon: 0.4, hemi: 0.24, env: 0.34 }); stage.rig([[ROOM[0] + 0.5, ROOM[1] + 1.9, ROOM[2] - 0.9], 1.6, "#B8FFD8"], [[ROOM[0] - 1.6, ROOM[1] + 2.4, ROOM[2] - 2.6], 3.2, PAL.green], [[ROOM[0] + 0.6, ROOM[1] + 4.2, ROOM[2] - 3.2], [ROOM[0], ROOM[1] + 1, ROOM[2] - 1.4], 6, "#A8B8FF"]); stage.film({ ao: 0.4, cover, focus: f > 42726 ? [ROOM[0], ROOM[1] + 1.5, ROOM[2] - 1.6] : null, blur: 0.14, vignette: 0.75 });
    }
  };
  return { scene, camera, lens, update, late: () => {}, set: { ...set, eyes2k: eyes, sw, horde17: horde, crew17: crew } };
}
