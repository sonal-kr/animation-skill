/**
 * Part 7 (15510 to 18240): the rest of night two, then turn two.
 *   Ledger's street → (cloud) the humans' town from above: the dice ring lies round the whole town, 87, one lime light becomes seventy-five
 *   → (dark) Juniper stands between the man and its town: 45, 99, the ring bursts; forty-four windows turn lime, twenty-two go out; sunrise
 *   → Juniper's diary, the page folds into a light it keeps in its chest → (cloud) the table, turn plate 2, DAY 16
 *   → (cloud) Cinder's causeway: six barrels, 70 and 73, three ticks short → twelve barrels, 65 → the road is gone; the dead stop at the edge and look across.
 */
import * as THREE from "three";
import { clamp01, inOut, lerp, pulse, rnd, sp, ss, type Key } from "../../mars-air/three/anim";
import { Diary } from "../../mars-air/three/diary";
import { col, glow, halo, label, matte, mesh, paint, setGlow } from "../../mars-air/three/mats";
import { ShatterWord } from "../../mars-air/three/reactor";
import { blendPose } from "../../mars-air/three/robot";
import { text3 } from "../../mars-air/three/text3d";
import { W7 as W } from "../cues";
import { PAL } from "../palette";
import { createPart6, KEYS as KEYS6 } from "../part6/world";
import { Crowd, DEAD_COATS } from "../three/figures";
import { Gap, GAP_W, onRoad, ROAD_YAW } from "../three/gap";
import { OddsDial } from "../three/oddsdial";
import { Contagion, Shards, TownWindows } from "../three/outbreak";
import { idle, key as k, Stage, stride, type V3 } from "../three/stage";
import { LAB } from "../three/table";
import { ISLE_X } from "../three/terrain";

export const CUTS = [15536, 15881, 17084, 17176];
const JX = ISLE_X.juniper, CX = ISLE_X.cinder, HX = ISLE_X.humans, MAN: V3 = [JX - 9, 7.07, 14], JU: V3 = [JX - 4.2, 7.07, 9.6], Y0 = 7.07;
const hm = (f: number, p: V3, l: V3, fov: number) => k(f, [HX + p[0], p[1], p[2]], [HX + l[0], l[1], l[2]], fov), jn = (f: number, p: V3, l: V3, fov: number) => k(f, [JX + p[0], Y0 + p[1], p[2]], [JX + l[0], Y0 + l[1], l[2]], fov), lb = (f: number, p: V3, l: V3, fov: number) => k(f, [LAB[0] + p[0], LAB[1] + p[1], LAB[2] + p[2]], [LAB[0] + l[0], LAB[1] + l[1], LAB[2] + l[2]], fov), rd = (f: number, p: V3, l: V3, fov: number) => k(f, onRoad(CX, ...p), onRoad(CX, ...l), fov);
const LAST = KEYS6[KEYS6.length - 1];
export const KEYS: Key[] = [
  ...KEYS6.filter((q) => q.f >= 15396), { f: 15513, v: LAST.v },
  { f: 15535, v: [LAST.v[0] + 6, LAST.v[1] + 26, LAST.v[2] + 4, LAST.v[3], LAST.v[4] + 22, LAST.v[5], 48] },
  // the humans' town from above
  hm(15536, [-30, 290, 150], [20, 0, -6], 46),
  hm(15596, [14, 196, 140], [32, 4, 17], 46),
  hm(15700, [12, 188, 136], [32, 4, 16], 46),
  hm(15850, [6, 158, 112], [28, 4, 8], 46),
  hm(15880, [4, 140, 100], [26, 4, 8], 46),
  // Juniper in its square
  jn(15881, [-1.2, 1.5, 1.6], [-7.0, 2.9, 13], 47),
  jn(15960, [-2.2, 1.8, 3.3], [-7.2, 2.7, 13], 47),
  jn(16168, [-2.5, 1.8, 3.9], [-7.3, 2.7, 13], 46),
  jn(16198, [-2.0, 2.1, 3.2], [-7.5, 3.0, 13], 47),
  jn(16290, [6.4, 6.4, -4.2], [-10, 4.8, 24], 49),
  jn(16540, [5.6, 6.2, -3.0], [-10, 4.6, 24], 49),
  jn(16600, [3.2, 2.6, 3.8], [-5.4, 1.75, 10.2], 45),
  jn(16650, [-0.7, 1.72, 6.9], [-4.35, 1.6, 9.2], 43),
  jn(16980, [-0.95, 1.7, 7.1], [-4.35, 1.6, 9.2], 42),
  jn(17052, [-1.1, 1.7, 7.2], [-4.4, 1.6, 9.3], 42),
  jn(17083, [-1.0, 24, 6.6], [-5.6, 30, 12.0], 46),
  // the table, turn two
  lb(17084, [-2.6, 7.4, 9.6], [0.2, 0.3, 0.4], 46),
  lb(17122, [-0.6, 5.0, 8.0], [0.5, 0.5, 0.2], 45),
  lb(17152, [3.6, 3.2, 3.2], [2.4, 0.3, -2.4], 44),
  lb(17175, [3.6, 1.25, -0.9], [3.0, 0.05, -3.2], 43),
  // Cinder's causeway
  rd(17176, [-46, 24, -20], [2, 0, 2], 48),
  rd(17236, [-19, 4.6, -3.0], [0, 1.5, 0.4], 47),
  rd(17330, [-13.8, 3.1, -3.6], [0.4, 2.7, 0.2], 46),
  rd(17480, [-12.8, 3.0, -3.5], [0.4, 2.8, 0.2], 46),
  rd(17540, [-10.8, 3.2, -3.2], [0.2, 2.6, 0.5], 43),
  rd(17628, [-10.0, 3.1, -3.0], [0.2, 2.5, 0.6], 42),
  rd(17694, [-16.5, 3.9, -3.2], [0, 2.9, 0.3], 46),
  rd(17836, [-17.2, 4.1, -3.3], [0, 4.2, 0.3], 46),
  rd(17862, [-25.5, 5.2, -4.6], [0, 5.0, 0.2], 48),
  rd(17926, [-28, 12, -12], [1, 1.5, 0], 48),
  rd(18004, [-9, 18, -29], [1.5, -2, 1], 49),
  rd(18062, [-32, 10, -15], [8, 0, 1], 44),
  rd(18124, [-43, 3.6, -3.1], [17, 1.3, 0.2], 27),
  rd(18239, [-40.5, 3.3, -2.9], [17, 1.35, 0.2], 26),
];

export function createPart7(env: THREE.Texture) {
  const p6 = createPart6(env), { scene, camera, lens, set } = p6, { roads, J, C, table: T, dock, turns, mist, day1 } = set, all = [...scene.children], stage = new Stage(set, scene, camera, lens), keep = stage.keep(); keep.add(J.root); keep.add(C.root); keep.add(dock.man.root);
  const navy = paint("#1A0E80", { roughness: 0.35 }), man = dock.man;
  // ── the humans' town as a dice ring ──
  const ring = new OddsDial([{ on: 15548, odds: 40, oddsAt: 15588, spin: 15578, land: W.n87, n: 87, off: 15700, color: PAL.pink }], 0.4); ring.root.position.set(HX, 25, 0); ring.root.rotation.x = -Math.PI / 2; ring.root.scale.setScalar(82); scene.add(ring.root);
  const spread = new Contagion(75, 38, 15644, 15834, 2); spread.root.position.x = HX; scene.add(spread.root); const tag75 = label("75 TURN", 1, PAL.yellow, 1.6, 900, 4); tag75.position.set(HX - 34, 34, 74); tag75.renderOrder = 14; tag75.material.depthTest = false; scene.add(tag75);
  // ── Juniper's square ──
  const stop = new OddsDial([{ on: 15990, odds: 45, oddsAt: W.pc45, spin: 16072, land: W.n99, n: 99, off: 99999, color: PAL.magenta }], 0.5); stop.root.position.set(MAN[0] + 0.45, MAN[1] + 2.45, MAN[2] - 0.85); stop.root.scale.setScalar(2.1); scene.add(stop.root); const shards = new Shards(); shards.mesh.scale.setScalar(2.1); shards.mesh.position.copy(stop.root.position); scene.add(shards.mesh);
  const wins = new TownWindows(66, JX, [JX + 5.8, Y0 + 6.2, -3.4], [JX - 10, Y0 + 5, 24], 0.72, 0.36); scene.add(wins.mesh); const dis = new ShatterWord("DISASTER", 3.4, PAL.magenta, "#3A0070", 21); dis.mesh.position.set(JX - 11.6, Y0 + 11.2, 27.2); dis.mesh.rotation.y = Math.atan2(20.4, -28.4); scene.add(dis.mesh);
  const tags = ([["44 TURN", PAL.yellow], ["22 KILLED", PAL.pink]] as const).map(([t, c]) => { const l = label(t, 1.7, c, 1.5, 900, 4); l.renderOrder = 12; scene.add(l); return l; });
  const diary = new Diary({ title: "JUNIPER · PRIVATE DIARY", day: "DAY 2", main: PAL.green, lite: PAL.lime, paper: [0.0, 0.07, 0.2], rows: [["I", "asked", "for", "the", "checks."], ["They", "said", "no."], ["I", "respected", "that."], ["I", "still", "wonder"], ["if", "I", "should", "have."]], hot: ["no.", "wonder"], size: 0.094 }); scene.add(diary.root);
  const keepLight = new THREE.Group(), kg = glow(PAL.lime, 3); keepLight.add(mesh(new THREE.OctahedronGeometry(0.055, 1), kg), halo(PAL.green, 0.7, 0.55)); scene.add(keepLight);
  // ── turn two ──
  const day16 = text3("DAY 16", 0.92, matte(PAL.sun, { emissive: col(PAL.sun, 0.5), roughness: 0.5 }), navy, 0.24); day16.castShadow = true; scene.add(day16);
  // ── the road ──
  const gap = new Gap(roads[2], CX); scene.add(gap.root); const D0: V3 = onRoad(CX, 0, 3.55, 0.2), near = new OddsDial([{ on: 17336, odds: 70, oddsAt: W.pc70, spin: 17402, land: W.n73, n: 73, off: 17634, color: PAL.pink }, { on: 17738, odds: 75, oddsAt: 17772, spin: 17764, land: W.n65, n: 65, off: 17856, color: PAL.green }], 0.5); near.root.position.set(...D0); scene.add(near.root);
  const edge = ([["70", 70, PAL.lime], ["73", 73, PAL.pink]] as const).map(([t, n, c], i) => { const l = label(t, 0.17, c, 1.7, 900, 1), a = ((-150 + (n - 0.5) * 3) * Math.PI) / 180; l.position.set(Math.sin(a) * 0.79, Math.cos(a) * 0.79 + (i ? -0.09 : 0.06), 0.03); near.root.add(l); return l; });
  const dead = [0, 1].map((q) => new Crowd(26, true, q, DEAD_COATS)); dead.forEach((q) => { q.u.uGlow.value = 20; scene.add(q.mesh); }); const eyes = halo(PAL.yellow, 26, 0); eyes.position.set(...onRoad(CX, GAP_W + 10, 1.5, 0)); eyes.renderOrder = 8; scene.add(eyes);
  const mine = scene.children.filter((o) => !all.includes(o)), mk = mist.material.uniforms;

  const v = new THREE.Vector3(), h3 = new THREE.Vector3();
  const update = (f: number) => {
    const [c0, c1, c2, c3] = CUTS, street = f < c0, humans = f >= c0 && f < c1, square = f >= c1 && f < c2, lab = f >= c2 && f < c3, road = f >= c3;
    if (street) p6.update(f); else if (lab) { all.forEach((o) => (o.visible = keep.has(o))); set.lab(10417 + (f - c2) * 0.03); day1.visible = false; } else all.forEach((o) => (o.visible = keep.has(o)));
    mine.forEach((o) => (o.visible = false)); if (!street) { J.root.visible = square; C.root.visible = road; man.root.visible = square && f < 16320; }

    // ── camera ──
    const shake = pulse(f, W.n99 + 2, 12) * 0.16 + pulse(f, W.disaster, 8) * 0.1 + pulse(f, 17498, 12) * 0.2 + pulse(f, 17854, 26) * 0.75; stage.cam(KEYS, f, CUTS, { hand: humans ? 0.3 : square ? (f > 16610 ? 0.012 : 0.04) : lab ? 0.014 : 0.05, shake, near: humans ? 2 : 0.2, roll: -0.05 * inOut(f, 17184, 17240, 24) + 0.06 * inOut(f, 17930, 18070, 40) });
    const px = camera.position;

    // ── cloud between places ──
    const cl = f < c0 ? ss(f, 15512, 15534) : f < 15600 ? 1 - ss(f, 15539, 15576) : f < c2 ? ss(f, 17056, 17082) : f < c3 - 20 ? 1 - ss(f, 17087, 17114) : f < c3 ? ss(f, 17156, 17174) : 1 - ss(f, 17179, 17212); const dawn = f > 16500 && f < 17150; mist.visible = cl > 0.005 && (f < 15600 || f > 17050); mk.k.value = cl; mk.t.value = f; mk.z.value = 0.9; (mk.a.value as THREE.Color).set(dawn ? "#FF8AB8" : "#7A4AE0"); (mk.b.value as THREE.Color).set(dawn ? "#5A2AD0" : "#12086A"); const cover = mist.visible ? cl : 0;
    if (street) { mk.k.value = cl; stage.set.sea.update(px, -1.2, set.lights); lens.aoK = 0.85 * (1 - cover); return; }

    // ── the humans' town ──
    if (humans) {
      stage.world(f, { open: true, night: 0.9, tide: -1.4, lit: lerp(0.5, 0.16, ss(f, 15660, 15840)), show: (i) => i > 1, stars: 0.6 }); stage.key([HX, 8, 0], 130, 0.75, "#8A7CFF", { moon: 0.55, hemi: 0.42 }); stage.rig(null, null, null);
      ring.update(f); spread.root.visible = true; spread.update(f, ss(f, 15560, 15620), 540); const s = clamp01(sp(f, W.seventy - 4, "HEAVY_SLAM")) * (1 - ss(f, 15846, 15860)); tag75.visible = s > 0.01; tag75.scale.setScalar(Math.max(0.001, 13 * s)); tag75.quaternion.copy(camera.quaternion);
      stage.film({ ao: 2.4, cover, fade: ss(f, 15860, 15880) });
    }

    // ── Juniper's square ──
    if (square) {
      const dawnK = ss(f, 16470, 16580), night = lerp(0.86, 0.06, dawnK), sad = ss(f, 16230, 16300), turnK = ss(f, 16556, 16616), talk = inOut(f, W.w[0], 16990, 8), hold = ss(f, 15900, 15950) * (1 - ss(f, W.n99 + 6, W.n99 + 30)), home = ss(f, 17033, 17049);
      stage.world(f, { open: true, night, tide: lerp(-1.4, -0.4, dawnK), lit: lerp(0.62, 0.0, ss(f, 16330, 16520)), show: (i) => i === 0, lamps: [0.85 * (1 - 0.5 * dawnK), 0, 0, 0] }); const warm = dawnK;
      stage.key([JX - 6, 8, 12], f < 16260 || f > 16596 ? 17 : 44, lerp(0.8, 2.6, warm), warm > 0.5 ? "#FF9A60" : "#8A7CFF", { dir: [lerp(-0.4, 0.5, warm), lerp(0.62, 0.34, warm), lerp(-0.4, -0.72, warm)], moon: lerp(0.6, 0.9, warm), hemi: lerp(0.42, 0.62, warm), env: lerp(0.42, 0.62, warm) });
      stage.rig([[MAN[0] + 1.4, MAN[1] + 1.7, MAN[2] - 1.6], 7 * (1 - sad), PAL.yellow], [[JU[0] + 1.5, JU[1] + 2.7, JU[2] - 2.0], 2.2, PAL.lime], [[JX + 2, Y0 + 6.5, 5], [JX - 6.5, Y0 + 1, 12], lerp(26, 4, warm), "#E0DCFF"]);
      // the man
      const ml = Math.sin(f * 0.09), step = ss(f, 15890, 16150); man.root.position.set(MAN[0] - 1.6 * (1 - step) - 0.4 * sad, Y0, MAN[2] + 2.4 * (1 - step)); man.root.quaternion.setFromAxisAngle(v.set(0, 1, 0), Math.atan2(4.8, -4.4)); man.pose({ spine: [0.2 + 0.03 * ml, 0.08 * ml, 0.05 * ml], head: [0.08, 0.14 * Math.sin(f * 0.05), 0.32], shL: [1.3 + 0.1 * ml, 0, 0.1], elL: 0.3, shR: [1.1 - 0.1 * ml, 0, -0.1], elR: 0.45, legL: 0.28 * ml * (1 - 0.6 * step), legR: -0.28 * ml * (1 - 0.6 * step), knL: 0.2, knR: 0.16 }); man.live(100); turns[0].set(1, 1 - ss(f, 16296, 16318));
      // Juniper holds its arms out, then lets them fall; at sunrise it turns round to us
      const id = idle(f, 0); let p = blendPose({ ...id, shL: [0.3, 0, 0.3], shR: [0.3, 0, -0.3], elL: 0.5, elR: 0.5 }, { ...id, chest: [-0.05, 0, 0], shL: [1.25, 0.2, 0.62], elL: 0.14, wrL: [-0.9, 0, 0], curlL: 0, shR: [1.25, -0.2, -0.62], elR: 0.14, wrR: [-0.9, 0, 0], curlR: 0, legL: [0.16, 0.1, 0.1], legR: [-0.16, -0.1, -0.1], knR: 0.2 }, hold); p = blendPose(p, { ...id, spine: [0.1, 0, 0], head: [0.34, 0, 0], shL: [0.04, 0, 0.12], shR: [0.04, 0, -0.12], elL: 0.12, elR: 0.12 }, sad * (1 - 0.6 * turnK)); p = blendPose(p, { ...id, head: [0.16 - 0.1 * ss(f, 16900, 16960) + 0.2 * inOut(f, 17030, 17080, 12), 0.18 + 0.05 * Math.sin(f / 60), 0], shL: [0.75, -0.25, 0.06], elL: 1.25, wrL: [0, -1.2, 0], curlL: 0.2, shR: [0.2, 0, -0.14], elR: 0.5 }, ss(f, 16600, 16660)); p = blendPose(p, { ...id, head: [0.2, 0.05, 0], shL: [1.05, -0.75, 0], elL: 1.5, curlL: 0.2 }, inOut(f, 17030, 17090, 14)); J.pose(p); J.power(0.75 + 0.25 * (1 - sad) + 0.9 * Math.exp(-Math.max(0, f - 17048) / 16) * (f > 17048 ? 1 : 0)); J.live(f, { talk: talk * (0.4 + 0.4 * Math.sin(f * 0.5)), eye: 1 - 0.35 * sad * (1 - turnK) }); J.root.position.set(...JU); J.root.rotation.set(0, lerp(Math.atan2(-4.8, 4.4), Math.atan2(4.9, -3.5), turnK), 0);
      // the dial, until it bursts
      const bt = f - (W.n99 + 9); if (bt < 0) { stop.update(f); stop.root.lookAt(px); shards.mesh.visible = false; } else { shards.mesh.quaternion.copy(stop.root.quaternion); shards.set(bt / 60); if (bt < 1) stop.root.lookAt(px); }
      // windows: forty-four lime, twenty-two dark
      wins.mesh.visible = true; wins.update(f, 44, (i) => (i === 0 ? 16236 : W.fortyFour - 40 + i * 2.6), (i) => W.twenty - 4 + i * 4.2, ss(f, 16490, 16560)); const dt = (f - 16342) / 60, ds = sp(f, W.disaster - 5, "HEAVY_SLAM"); dis.set(Math.max(0, dt), 0.15 * inOut(f, W.disaster, 16342, 6)); dis.mesh.visible = f > W.disaster - 5 && dt < 1.7; dis.mesh.scale.setScalar(Math.max(0.001, ds));
      tags.forEach((l, i) => { const a = [W.fortyFour + 34, W.twenty + 6][i], s = clamp01(sp(f, a, "SNAPPY_POP")) * (1 - ss(f, 16540, 16556)); l.visible = s > 0.01; l.scale.setScalar(Math.max(0.001, s)); l.position.set(JX - 14.6 + (i ? 0.4 : 12.2), Y0 + 11.6, 25 + (i ? 0.3 : 8.8)); l.lookAt(px); });
      // the diary; then the page becomes a light that Juniper keeps
      const open = clamp01(sp(f, W.writes - 6, "SNAPPY_POP")), fold = ss(f, 17016, 17034); diary.update(open * (fold < 1 ? 1 : 0), W.w.map((a) => clamp01(sp(f, a - 3, "SNAPPY_POP")))); const DP = h3.set(JX - 3.78, Y0 + 1.7 + 0.012 * Math.sin(f / 46), 7.62); diary.root.position.copy(DP); diary.root.rotation.set(0, Math.atan2(3.4, -2.1) + 0.06, 0); diary.root.scale.set(Math.max(0.001, 1 - fold), Math.max(0.001, 1 - fold * 0.97), 1);
      keepLight.visible = f > 17025 && f < 17050; if (keepLight.visible) { J.core.getWorldPosition(v); if (v.y < 1) v.set(JU[0], JU[1] + 1.35, JU[2]); v.x += 0.25; v.z -= 0.2; v.y = JU[1] + 1.34; keepLight.position.copy(DP).lerp(v, home); keepLight.position.y += 0.25 * Math.sin(Math.PI * home); keepLight.scale.setScalar(0.6 + 0.8 * ss(f, 17025, 17034)); setGlow(kg, PAL.lime, 4); }
      const near2 = f > 16620 && f < 17060; stage.film({ ao: near2 ? 0.34 : f < 16230 ? 0.6 : 1.2, cover, fade: 1 - ss(f, 15882, 15912), focus: near2 ? [JU[0], JU[1] + 1.6, JU[2] - 0.6] : null, blur: 0.24 * inOut(f, 16622, 17040, 24) });
    }

    // ── turn two on the table ──
    if (lab) { T.turnsTo(1 + ss(f, W.turnTwo, W.turnTwo + 18)); const s = sp(f, W.two - 2, "HEAVY_SLAM"), q = pulse(f, W.two + 8, 6) * Math.sin((f - W.two) * 0.62); day16.visible = f > W.two - 2; day16.position.set(LAB[0] + 0.15, LAB[1] + 0.86 + (1 - s) * 3.4, LAB[2] + 1.6); day16.rotation.y = -0.16; day16.scale.set(1 + q * 0.08, 1 - q * 0.12, 1); lens.aoK = 0.85 * (1 - cover); lens.aperture = 0; lens.focus = 0; lens.fade = 0; }

    // ── Cinder's road ──
    if (road) {
      const night = lerp(0.5, 0.72, ss(f, 17600, 18100)), tide = f < 17854 ? -2.5 : lerp(-2.5, -2.2, ss(f, 17860, 18060)); stage.world(f, { open: true, night, tide, lit: 0.6, show: (i) => i === 2 || (f > 17900 && i !== 1), stars: 0.7 * ss(night, 0.4, 0.7), glint: [1, 1, 0.8, 0.6] });
      gap.root.visible = true; gap.update(f, { first: 17206, boom1: 17497, second: 17672, boom2: 17854, two: W.twice - 4, tide, cam: px }); const fl = gap.light.intensity > 1;
      near.update(f); const sec = f > 17700; near.root.scale.setScalar(sec ? 2.5 : 2.0); near.root.position.set(D0[0], D0[1] + (sec ? 1.75 : 0), D0[2]); near.root.lookAt(px); const ek = ss(f, W.so - 18, W.so) * (1 - ss(f, 17622, 17634)); edge.forEach((l, i) => { l.visible = ek > 0.01; l.scale.setScalar(Math.max(0.001, ek * (i ? 1.15 : 1))); });
      // Cinder: at the barrels, points; after the first try it steps back; in the end it stands at the broken edge
      const b1 = ss(f, 17640, 17740), b2 = ss(f, 17866, 18060), walking = inOut(f, 17640, 17736, 14) + inOut(f, 17900, 18050, 20), d = lerp(lerp(-5.6, -17.5, b1), -20.6, b2), s = lerp(lerp(2.5, 2.9, b1), 1.0, b2), w = onRoad(CX, d, 0.02, s), id = idle(f, 2), arm = inOut(f, W.tried, 17330, 18), det = inOut(f, 17400, 17520, 14) + inOut(f, 17760, 17880, 14), press = ss(f, 17488, 17496) * (1 - ss(f, 17510, 17524)) + ss(f, 17846, 17853) * (1 - ss(f, 17872, 17886)), guard = inOut(f, 17854, 17900, 6), proud = ss(f, 18060, 18110);
      C.root.position.set(...w); C.root.rotation.set(0, ROAD_YAW + lerp(lerp(0.42, 0.14, b1), 0.02, b2), 0); let p = blendPose(id, stride((f - 17640) * 0.14, 1), clamp01(walking)); p = blendPose(p, { ...id, shR: [1.35, 0.1, -0.1], elR: 0.25, pointR: true, curlR: 0.9 }, arm); p = blendPose(p, { ...id, shL: [1.0, -0.2, 0.05], elL: 1.1 - 0.1 * press, curlL: 0.7 + 0.3 * press, wrL: [0, -1.2, 0], shR: [0.2, 0, -0.2], elR: 0.5 }, clamp01(det)); p = blendPose(p, { ...id, spine: [-0.1, 0, 0], head: [-0.12, 0, 0], shL: [1.5, -0.6, 0.1], elL: 1.3, shR: [1.2, 0.6, -0.1], elR: 1.3 }, guard * 0.7); p = blendPose(p, { ...id, chest: [-0.05, 0, 0], shL: [0.06, 0, 0.22], shR: [0.06, 0, -0.22], elL: 0.2, elR: 0.2 }, proud); C.pose(p); C.power(1); C.live(f, { blink: false });
      dead.forEach((q, n) => { q.mesh.visible = f > 17940; if (f <= 17940) return; for (let i = 0; i < q.n; i++) { const g = i * 2 + n, row = Math.floor(g / 5), stopAt = GAP_W + 3.6 + row * 1.5 + rnd(g * 3) * 0.8, far = stopAt + 30 + 8 * rnd(g * 7), t = clamp01((f - 17930 - row * 4) / 190), dd = lerp(far, stopAt, 1 - (1 - t) ** 1.25), p2 = onRoad(CX, dd, 0.02, (((g % 5) - 2) * 1.55 + (rnd(g * 5) - 0.5) * 0.9)); q.put(i, ...p2, ROAD_YAW + Math.PI + (rnd(g * 9) - 0.5) * 0.35, t < 1 ? 1 : 0.15, 0.35 + 0.55 * rnd(g * 11) * ss(f, 18090, 18140), 0.05); } q.done(f); }); eyes.visible = f > 17960; eyes.material.color.set(PAL.yellow).multiplyScalar(0.06 * ss(f, 18040, 18120));
      const blow = fl ? Math.min(1, gap.light.intensity / 300) : 0; stage.key(onRoad(CX, -4, 0, 0), f > 17836 ? 46 : 20, lerp(1.9, 1.2, ss(night, 0.5, 0.7)), "#C070FF", { dir: [0.5, 0.5, 0.62], moon: 0.8, hemi: 0.5 + 0.3 * blow });
      const cp = C.root.position; stage.rig([[cp.x - 1.2, cp.y + 2.6, cp.z + 1.6], 7, PAL.pink], f < 17900 ? [onRoad(CX, -2.2, 3.2, -2.2), 9, "#FFC890"] : [onRoad(CX, GAP_W + 5, 3, 0), 34 * ss(f, 18050, 18110), PAL.yellow], [onRoad(CX, -14, 8, -7), onRoad(CX, 0, 0.8, 0), f < 17854 ? 60 : 0, "#FFE2D0"]);
      stage.film({ ao: f < 17840 || f > 18090 ? 0.7 : 1.8, cover, exposure: 1.06 });
    }
  };
  return { scene, camera, lens, update, late: () => {}, set: { ...set, stage, gap, spread, wins, keepLight } };
}
