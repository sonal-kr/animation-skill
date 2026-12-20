/**
 * Part 12 (28798 to 30966): the dead can't swim, so they walk.
 *   Ledger's food store → (cloud) the table, DAY 46 → into the table's sea: a body breaks the surface, sinks like a stone, lands on its feet and walks; the blue behind it is full of eyes
 *   → a diver's gauge reads no air and becomes the dice ring: 38 → (a wave) the same beach four times: they come out of the water on every North Sands; Cinder stands beside the hole it blew in its own road
 *   → (cloud) Ledger's way: a giant balance, the whole island in one pan, thirty crates under parachutes in the other; the ring hangs on the pivot: 48; the tag under the island turns over.
 */
import * as THREE from "three";
import { clamp01, lerp, pulse, rnd, sp, ss, type Key } from "../../mars-air/three/anim";
import { EXTRAS } from "../../mars-air/three/colonist";
import { col, glow, halo, matte, mesh, metal, paint, setGlow } from "../../mars-air/three/mats";
import { blendPose } from "../../mars-air/three/robot";
import { text3 } from "../../mars-air/three/text3d";
import { W12 as W } from "../cues";
import { PAL } from "../palette";
import { createPart11, KEYS as KEYS11 } from "../part11/world";
import { cyl } from "../three/bag";
import { Crowd, DEAD_COATS } from "../three/figures";
import { islander } from "../three/lamproom";
import { OddsDial } from "../three/oddsdial";
import { Turning } from "../three/paused";
import { PAWN, Pawn, PIVOT } from "../three/pawn";
import { AirGauge, BED, bedY, Seabed, TOP } from "../three/seabed";
import { idle, key as k, type V3 } from "../three/stage";
import { LAB } from "../three/table";
import { heightAt, ISLE_X, roadAt } from "../three/terrain";
import { GAP_U } from "../three/gap";

export const CUTS = [28810, 28906, 29705, 29775, 29840, 29905, 30200];
const ISL = [ISLE_X.juniper, ISLE_X.ledger, ISLE_X.humans, ISLE_X.cinder], CX = ISLE_X.cinder, LOWT = -2.6, LAST = KEYS11[KEYS11.length - 1];
/** North Sands: x across, y above the sand or the water, d inland from the water's edge (negative = in the sea) */
const memo = new Map<string, number>(), edge = (x: number, lv: number) => { const id = `${x.toFixed(1)}|${lv}`; let z = memo.get(id); if (z === undefined) { z = -150; while (z > -262 && heightAt(x, z) > lv) z -= 0.25; memo.set(id, z); } return z; };
/** Cinder's beach is seen at the lowest water, so that its broken road stands clear */
const lev = (x0: number) => (x0 === CX ? LOWT : -0.6), off = (x0: number) => (x0 === CX ? -26 : 8);
const gx = (x0: number, x: number, d: number): [number, number] => [off(x0) + x, edge(off(x0), lev(x0)) + d];
const ns = (x0: number, x: number, y: number, d: number): V3 => { const [a, b] = gx(x0, x, d); return [x0 + a, Math.max(heightAt(a, b), lev(x0)) + y, b]; };
const nk = (f: number, x0: number, p: V3, l: V3, fov: number) => k(f, ns(x0, ...p), ns(x0, ...l), fov), lb = (f: number, p: V3, l: V3, fov: number) => k(f, [LAB[0] + p[0], LAB[1] + p[1], LAB[2] + p[2]], [LAB[0] + l[0], LAB[1] + l[1], LAB[2] + l[2]], fov), bd = (f: number, p: V3, l: V3, fov: number) => k(f, [BED[0] + p[0], BED[1] + p[1], BED[2] + p[2]], [BED[0] + l[0], BED[1] + l[1], BED[2] + l[2]], fov), pw = (f: number, p: V3, l: V3, fov: number) => k(f, [PAWN[0] + p[0], PAWN[1] + p[1], PAWN[2] + p[2]], [PAWN[0] + l[0], PAWN[1] + l[1], PAWN[2] + l[2]], fov);
/** the body: breaks the surface at 28938, lands on its feet at 29072, starts to walk at 29190 */
const FALL = 28938, LAND = 29072, GO = 29186;
const hz = (f: number) => Math.max(0, f - GO) * 0.0135, fallY = (f: number) => { const t = clamp01((f - FALL) / (LAND - FALL)); return lerp(TOP + 0.4, bedY(0, 0), t < 0.12 ? t * 1.9 : 0.228 + ((t - 0.12) / 0.88) * 0.772); };
/** the same camera move on all four beaches */
const beach = (a: number, b: number, x0: number, i: number): Key[] => [nk(a, x0, [-5.5 + i * 0.8, 1.35, 8.5], [0.8, 1.1, -10], 46), nk(b, x0, [-4.7 + i * 0.8, 1.3, 7.8], [1.0, 1.1, -10], 46)];
const GAPP = roadAt(GAP_U).toArray().map((q, i) => (i ? q : q + CX)) as V3, GV = ns(CX, 1, 4.2, 11), GD = new THREE.Vector3(GAPP[0] - GV[0], 0, GAPP[2] - GV[2]).normalize();
/** Cinder stands between us and the hole in its road */
const CS: V3 = [GV[0] + GD.x * 11.5 + GD.z * 2.2, 0, GV[2] + GD.z * 11.5 - GD.x * 2.2]; CS[1] = heightAt(CS[0] - CX, CS[2]) + 0.03;
export const KEYS: Key[] = [
  ...KEYS11.filter((q) => q.f >= 28640 && q.f < 28798), { f: 28800, v: LAST.v }, { f: 28809, v: LAST.v },
  lb(28810, [2.6, 8.4, 10.6], [0.3, 0.1, 0.2], 46),
  lb(28860, [0.9, 5.6, 8.6], [0.1, 0.4, 0.2], 45),
  lb(28905, [-1.9, 1.5, 6.1], [-2.4, -0.3, 2.6], 42),
  // under water
  bd(28906, [2.2, 4.2, 9.5], [0.4, 12.6, -2.0], 52),
  bd(28965, [2.0, 4.0, 9.2], [0.2, 10.2, -1.0], 50),
  bd(29072, [1.5, 1.9, 6.6], [0.1, 1.45, 0], 45),
  bd(29170, [1.2, 1.7, 5.4], [0.1, 1.5, 0], 43),
  bd(29215, [1.8, 2.0, 7.6], [0.0, 1.6, 0], 46),
  bd(29300, [4.2, 3.4, 13.4], [-0.4, 1.7, -3], 48),
  bd(29345, [3.2, 2.2, 9.0], [1.2, 1.9, 1.8], 44),
  bd(29420, [2.6, 2.1, 8.9], [1.5, 1.95, 2.9], 43),
  bd(29560, [2.3, 2.2, 12.6], [1.4, 2.2, 5], 45),
  bd(29655, [2.1, 2.2, 13.4], [1.4, 2.25, 6], 45),
  bd(29704, [2.0, 4.0, 14.2], [1.2, 6.0, 6], 48),
  // four beaches
  ...beach(29705, 29774, ISL[0], 0), ...beach(29775, 29839, ISL[1], 1), ...beach(29840, 29904, ISL[2], 2),
  nk(29905, CX, [-3.1, 1.35, 8.5], [0.8, 1.1, -10], 46),
  nk(29964, CX, [-2.4, 1.6, 9], [0.4, 1.1, -10], 46),
  { f: 30056, v: [...GV, GAPP[0], -20, GAPP[2], 38] },
  
  { f: 30199, v: [GV[0] - 2.2, GV[1] + 0.7, GV[2] - 1, GAPP[0], -19, GAPP[2], 36] },
  // the pawn scale
  pw(30200, [-4.5, 6.4, 19], [-0.6, 6.2, 0], 48),
  pw(30330, [-5.4, 3.4, 14.2], [-1.8, 4.0, 0], 47),
  pw(30400, [-3.2, 4.4, 15.4], [-1.0, 5.4, 0], 48),
  pw(30500, [-0.8, 4.8, 16.4], [0.3, 5.2, 0], 48),
  pw(30600, [1.4, 4.2, 16.4], [1.2, 5.6, 0], 49),
  pw(30700, [0.6, 5.0, 16.4], [0.3, 5.3, 0], 48),
  pw(30806, [0.2, 5.0, 16.0], [0.1, 5.4, 0], 48),
  pw(30868, [-2.0, 4.0, 14.0], [-1.0, 4.2, 0], 46),
  pw(30930, [-3.2, 3.0, 11.2], [-2.6, 3.0, 0], 44),
  pw(30966, [-3.3, 3.0, 10.9], [-2.7, 3.0, 0], 44),
];

export function createPart12(env: THREE.Texture) {
  const p11 = createPart11(env), { scene, camera, lens, set } = p11, { stage, J, C, L, mist, tideV, stone, gap, table: T, day1 } = set, all = [...scene.children], keep = stage.keep(); [J, C, L].forEach((b) => keep.add(b.root)); const navy = paint("#1A0E80", { roughness: 0.35 });
  const day46 = text3("DAY 46", 0.92, matte(PAL.sun, { emissive: col(PAL.sun, 0.5), roughness: 0.5 }), navy, 0.24); day46.castShadow = true; scene.add(day46);
  const bed = new Seabed(); scene.add(bed.root); const deep = [0, 1].map((q) => new Crowd(95, true, q, DEAD_COATS)); deep.forEach((q) => { q.u.uGlow.value = 22; scene.add(q.mesh); }); const body = islander(EXTRAS[3], 290, "#1A3AB0", "#0E1E70", false), dead = new Turning(body); scene.add(body.root); const gauge = new AirGauge(); scene.add(gauge.root);
  const find = new OddsDial([{ on: 29408, odds: 40, oddsAt: W.forty + 8, spin: 29556, land: W.n38, n: 38, off: 29690, color: PAL.yellow }], 0.5); scene.add(find.root);
  const waders = [0, 1].map((q) => new Crowd(56, true, q + 1, DEAD_COATS)); waders.forEach((q) => { q.u.uGlow.value = 18; scene.add(q.mesh); }); const rings = Array.from({ length: 26 }, () => { const s = halo("#A8B8FF", 1, 0); s.renderOrder = 8; scene.add(s); return s; });
  // a pole with a pennant in the island's colour
  const pole = new THREE.Group(), flagM = matte("#FFFFFF", { emissive: "#FFFFFF", emissiveIntensity: 0.45, side: THREE.DoubleSide }), cloth = new THREE.PlaneGeometry(1.9, 0.95, 18, 4), base = (cloth.attributes.position.array as Float32Array).slice(), lampM = glow("#FFFFFF", 2); const flag = mesh(cloth, flagM, [0.98, 3.25, 0]); flag.castShadow = true; pole.add(mesh(cyl(0.05, 0.07, 3.9, 14), metal("#D8E0FF"), [0, 1.9, 0]), mesh(new THREE.SphereGeometry(0.12, 20, 14), lampM, [0, 3.9, 0]), flag); scene.add(pole);
  const pawn = new Pawn(); scene.add(pawn.root); const deal = new OddsDial([{ on: 30696, odds: 50, oddsAt: 30716, spin: 30716, land: W.n48, n: 48, off: 30858, color: PAL.orange }], 0.5); deal.root.position.set(PAWN[0], PAWN[1] + PIVOT, 0.9); deal.root.scale.setScalar(1.75); scene.add(deal.root);
  const mine = scene.children.filter((o) => !all.includes(o)), mk = mist.material.uniforms, TINT = [PAL.green, PAL.orange, PAL.cyan, PAL.magenta], fogC = new THREE.Color("#0A2AA0");

  const update = (f: number) => {
    const [c0, c1, c2, c3, c4, c5, c6] = CUTS, food = f < c0, lab = f >= c0 && f < c1, sea = f >= c1 && f < c2, shore = f >= c2 && f < c6, bal = f >= c6, isl = f < c3 ? 0 : f < c4 ? 1 : f < c5 ? 2 : 3;
    if (food) p11.update(f); else { all.forEach((o) => (o.visible = keep.has(o))); if (lab) { set.lab(10417 + (f - c0) * 0.02); day1.visible = false; T.turnsTo(3 + ss(f, W.day - 4, W.day + 12)); } } mine.forEach((o) => (o.visible = false)); set.isles[0].site.visible = false; set.isles[2].site.visible = lab; if (!food) J.root.visible = C.root.visible = L.root.visible = false;
    stage.cam(KEYS, f, CUTS, { hand: food || lab ? 0.013 : sea ? 0.06 : shore ? 0.04 : 0.05, shake: sea ? pulse(f, LAND, 7) * 0.05 + pulse(f, W.n38, 12) * 0.05 : bal ? pulse(f, W.island2, 10) * 0.1 + pulse(f, W.n48, 10) * 0.06 : 0, near: 0.12, roll: sea ? 0.02 * Math.sin(f * 0.017) : 0 }); const px = camera.position;

    // ── covers ──
    const mi = (a: number, c: number, b: number) => (f > a && f < b ? (f < c ? ss(f, a, c - 1) : 1 - ss(f, c + 3, b)) : 0), on = Math.max(mi(28792, c0, 28840), mi(30176, c6, 30236)); mist.visible = on > 0.004; mk.k.value = on; mk.t.value = f; mk.z.value = 0.9; (mk.a.value as THREE.Color).set(f < 29000 ? "#FFB070" : "#FFC070"); (mk.b.value as THREE.Color).set(f < 29000 ? "#5A1A8A" : "#7A2AB0");
    let wv = -0.2; if (f > 28880 && f < 28944) wv = f < c1 ? lerp(-0.2, 1.25, ss(f, 28882, 28904)) : lerp(1.25, 2.6, ss(f, 28908, 28912)); else for (const [c, a, b] of [[c2, 18, 26], [c3, 13, 19], [c4, 13, 19], [c5, 13, 22]] as const) if (f > c - a && f < c + b) wv = f < c ? lerp(-0.2, 1.25, ss(f, c - a, c - 1)) : lerp(1.25, -0.2, ss(f, c + 1, c + b)); const wet = f >= c1 && f < 28944; tideV.set(wet ? -0.2 : wv, f, 0.75); if (wet) { const b = 1 - ss(f, c1, 28936); lens.fade = 0; (mk.a.value as THREE.Color).set("#2A7AFF"); (mk.b.value as THREE.Color).set("#04127A"); mist.visible = b > 0.004; mk.k.value = b; }
    const cover = Math.max(on, wet ? 1 - ss(f, c1, 28936) : clamp01(wv)); if (food) { lens.aoK = 0.85 * (1 - cover); return; }

    if (lab) { const s = sp(f, W.day - 2, "HEAVY_SLAM"), q = pulse(f, W.day + 8, 6) * Math.sin((f - W.day) * 0.62); day46.visible = f > W.day - 2 && f < 28900; day46.position.set(LAB[0] + 0.1, LAB[1] + 0.86 + (1 - s) * 3.4 - 1.5 * Math.pow(ss(f, 28866, 28890), 2), LAB[2] + 1.6); day46.rotation.y = 0.1; day46.scale.set(1 + q * 0.08, 1 - q * 0.12, 1); lens.aoK = 0.85 * (1 - cover); lens.aperture = 0; lens.focus = 0; lens.fade = 0; return; }

    // ── the sea floor ──
    if (sea) {
      stage.world(f, { open: false, night: 0.9, tide: 0 }); set.fog.color.copy(fogC); set.fog.density = 0.026; bed.root.visible = true; const z0 = hz(f), bp = (g: number): V3 => [0, fallY(g), 0], land = f >= LAND, y = land ? bedY(0, z0) : fallY(f), head: V3 = [0.02, bedY(0, 2.2) + 1.62, hz(29340) + 0.2];
      bed.update(f, { body: bp, fall0: FALL, land: LAND, last: 29336, scare: LAND + 6, mouth: head });
      const ph = f * 0.075, g = ss(f, GO - 6, GO + 26), sink = land ? 0 : 1, kick = sink * ss(f, FALL, FALL + 16) * (1 - ss(f, LAND - 40, LAND - 4)), sq = land ? Math.exp(-(f - LAND) / 9) : 0, s1 = Math.sin(ph), wild = Math.sin(f * 0.42) * kick; body.root.visible = f > FALL - 12; body.root.position.set(BED[0], BED[1] + y - 0.22 * sq + (land ? 0.03 * Math.abs(Math.cos(ph)) * g : 0), BED[2] + z0); body.root.rotation.set(0.5 * kick * Math.sin(f * 0.05), 0.25 * Math.sin(f * 0.017) * sink, 0.28 * kick); const up = ss(f, 29098, 29150);
      body.pose({ spine: [0.2 + 0.3 * sq, 0.06 * s1 * g, 0.05], head: [lerp(0.6, -0.04, up), 0.12 * Math.sin(f * 0.03), 0.16 * up], shL: [lerp(0.3 + 2.3 * kick + 0.5 * wild, 1.05, g), 0, 0.2 + 0.5 * kick], elL: 0.35 + 0.3 * kick, shR: [lerp(0.25 + 2.1 * kick - 0.5 * wild, 0.85, g), 0, -0.2 - 0.5 * kick], elR: 0.5, legL: 0.5 * s1 * g + 0.7 * wild + 0.4 * sq, legR: -0.5 * s1 * g - 0.7 * wild + 0.4 * sq, knL: 0.15 + 0.5 * Math.max(0, Math.cos(ph)) * g + 0.5 * kick + 0.7 * sq, knR: 0.15 + 0.5 * Math.max(0, -Math.cos(ph)) * g + 0.5 * kick + 0.7 * sq }); body.live(154); dead.set(ss(f, 28990, 29100), ss(f, 29104, 29134));
      deep.forEach((q, n) => { q.mesh.visible = f > 29080; if (!q.mesh.visible) return; for (let i = 0; i < 95; i++) { const id = i * 2 + n, row = Math.floor(id / 11), x = ((id % 11) - 5) * 2.1 + (rnd(id * 3) - 0.5) * 1.5, zz = -6 - row * 2.2 - rnd(id * 5) * 1.6 + Math.max(0, f - 29120) * 0.0155; if (Math.abs(x) < 1.1 && zz > hz(f) - 2.2) { q.hide(i); continue; } q.put(i, BED[0] + x, BED[1] + bedY(x, zz), BED[2] + zz, (rnd(id * 9) - 0.5) * 0.25, 1, 0.35 + 0.5 * rnd(id * 11), 0.07); } q.done(f * 0.62); });
      // no air in the gauge → the ring
      const at: V3 = [BED[0] + 2.35, BED[1] + 2.15 + 0.03 * Math.sin(f * 0.04), BED[2] + z0 + 0.9]; gauge.set(f, clamp01(sp(f, 29296, "SNAPPY_POP")) * 0.86 * (1 - ss(f, 29396, 29414)), 1 - Math.pow(ss(f, 29322, W.breathe), 0.8)); gauge.root.position.set(...at); gauge.root.lookAt(px); find.update(f); find.root.position.set(...at); find.root.position.x -= 0.35 * ss(f, 29420, 29480); find.root.scale.setScalar(lerp(0.95, 1.5, ss(f, 29412, 29470))); find.root.lookAt(px);
      stage.key([BED[0], BED[1] + 1, BED[2] + z0], 20, 1.5, "#7AB8FF", { open: false, dir: [0.25, 0.9, 0.12], moon: 0.25, hemi: 0.55, env: 0.3 }); stage.rig([[BED[0] - 2.6, BED[1] + 3.4, BED[2] + z0 - 2.4], 11, "#3A9AFF"], [[BED[0] + 2.2, BED[1] + 2.6, BED[2] + z0 + 3.2], 4.5, "#B8D8FF"], null); stage.film({ ao: 0.6, cover, focus: [BED[0], Math.max(BED[1] + 1.4, BED[1] + y), BED[2] + z0], blur: f > 29230 ? 0.04 : 0.12, vignette: 0.7 });
      return;
    }

    // ── the same beach four times ──
    if (shore) {
      const x0 = ISL[isl], li = [0, 1, 3, 2][isl], t0 = [c2, c3, c4, c5][isl], t = f - t0, tide = lev(x0); stage.world(f, { open: true, night: 0.86, tide, lit: 0.5, show: (i) => i === li, lamps: [0.7, 0.7, 0.7, 0.3], stars: 0.8, time: 66000, glint: [0, 1, 2, 3].map((i) => (i === li ? 1 : 0)) }); if (isl === 3) { gap.root.visible = true; gap.final(f, tide, px); stone.mesh.visible = true; stone.update(stone.n + 30); }
      waders.forEach((q, n) => { q.mesh.visible = true; for (let i = 0; i < 56; i++) { const id = i * 2 + n, row = Math.floor(id / 12), x = ((id % 12) - 5.5) * (isl === 3 ? 3.4 : 2.5) - (isl === 3 ? 11 : 0) + (rnd(id * 3 + isl) - 0.5) * 1.8, d = (isl === 3 ? -3.4 : -2.2) - row * 2.1 - rnd(id * 5 + isl) * 2.2 + t * (isl === 3 ? 0.034 : 0.05), [lx, Z] = gx(x0, x, d), X = x0 + lx, hy = heightAt(lx, Z); q.put(i, X, hy, Z, (rnd(id * 9) - 0.5) * 0.3, 1, 0.4 + 0.5 * rnd(id * 11), 0.08); if (id < 26) { const r = rings[id], wet2 = hy < tide - 0.15 && hy > tide - 1.7; r.visible = wet2; r.position.set(X, tide + 0.1, Z); r.scale.set(1.5 + 0.3 * Math.sin(f * 0.2 + id), 0.34, 1); (r.material as THREE.SpriteMaterial).color.set("#A8B8FF").multiplyScalar(0.28); } } q.done(f * 1.1); });
      const cc = TINT[isl]; pole.visible = true; pole.position.set(...ns(x0, 2.9, -0.1, 1.6)); flagM.color.set(cc); flagM.emissive.set(cc); setGlow(lampM, cc, 2.4); const P = cloth.attributes.position as THREE.BufferAttribute; for (let i = 0; i < P.count; i++) { const u = base[i * 3] / 1.9 + 0.5; P.setXYZ(i, base[i * 3] - 0.1 * u, base[i * 3 + 1] * (1 - 0.8 * u) - 0.1 * u, 0.2 * u * Math.sin(u * 7 - f * 0.17)); } P.needsUpdate = true; cloth.computeVertexNormals();
      if (isl === 3) { const id = idle(f, 2), look = ss(f, 30110, 30160); C.root.visible = f > 29990; C.root.position.set(...CS); C.root.rotation.set(0, Math.atan2(GD.x, GD.z) + 0.18, 0); C.pose(blendPose(id, { ...id, head: [0.3, 0.1, 0], spine: [0.1, 0, 0], shL: [0.5, 0, 0.2], elL: 0.9, shR: [0.25, 0, -0.24], elR: 0.5 }, look)); C.power(1); C.live(f); }
      const c = ns(x0, 0, 1, 1); stage.key(c, isl === 3 ? 40 : 26, 0.9, "#8A9CFF", { dir: [0.5, 0.55, 0.35], moon: 0.6, hemi: 0.45 }); stage.rig([ns(x0, 2.9, 3.6, 2.8), 9, cc], [ns(x0, -2, 2.4, -6), 12, PAL.yellow], isl === 3 ? [[CS[0] + 6, CS[1] + 8, CS[2] + 9], [CS[0], CS[1] + 1, CS[2]], 26 * ss(f, 29980, 30040), "#FFD8F0"] : null); stage.film({ ao: 0.85, cover, exposure: 1.08 });
      return;
    }

    // ── Ledger's way ──
    if (bal) {
      stage.world(f, { open: false, night: 0.86, tide: 0, sky: true, time: 70000, stars: 0.7 }); pawn.root.visible = true; const drop = (i: number) => 30574 + i * 4.1, inPan = clamp01((f - 30574) / (30 * 4.1 + 8)), hitI = f > W.island2 ? Math.exp(-(f - W.island2) / 26) * Math.cos((f - W.island2) * 0.13) : 0, base2 = 0.26 * ss(f, W.island2 - 1, W.island2 + 7), bob = f > W.n48 ? 0.05 * Math.exp(-(f - W.n48) / 20) * Math.sin((f - W.n48) * 0.2) : 0, tilt = base2 - 0.05 * hitI * 1.4 - (base2 - 0.045) * inPan * (f > 30574 ? 1 : 0) - 0.045 * ss(f, W.n48 - 3, W.n48 + 4) + bob;
      pawn.update(f, { tilt, isleIn: W.mortgages + 4, isleLand: W.island2, drop, navy: clamp01(sp(f, W.navy - 6, "SNAPPY_POP")), tonnes: clamp01(sp(f, W.thirty - 4, "SNAPPY_POP")), tag: clamp01(sp(f, 30476, "SNAPPY_POP")), flip: ss(f, W.owns - 4, W.island3) }); deal.update(f); deal.root.lookAt(px);
      const id = idle(f, 1), show = ss(f, 30236, 30270), up = ss(f, W.mortgages - 14, W.mortgages + 10) * (1 - ss(f, W.island2 - 4, W.island2 + 6)), sad = ss(f, W.remember2, W.who); L.root.visible = true; L.root.position.set(PAWN[0] - 0.95, PAWN[1] + 0.02, PAWN[2] + 3.3); L.root.scale.setScalar(1.15); L.root.rotation.set(0, lerp(0.1, -0.75, Math.max(up, sad, 0.35 * show)), 0); let p = blendPose(id, { ...id, shR: [0.95, 0, -0.45], elR: 0.55, curlR: 0.1, shL: [0.3, 0, 0.3], elL: 0.9 }, show); p = blendPose(p, { ...id, head: [-0.34, -0.1, 0], shR: [2.5, 0, -0.35], elR: 0.25, curlR: 0.1, shL: [2.2, 0, 0.4], elL: 0.35, curlL: 0.1 }, up); p = blendPose(p, { ...id, head: [-0.12, 0.18, 0], spine: [-0.03, 0, 0], shL: [0.4, 0, 0.25], elL: 0.6, shR: [0.35, 0, -0.2], elR: 0.6 }, sad); L.pose(p); L.power(1); L.live(f);
      stage.key([PAWN[0], PAWN[1] + 3, PAWN[2]], 12, 1.15, "#FFD8B0", { open: false, dir: [-0.3, 0.7, 0.65], moon: 0.3, hemi: 0.5, env: 0.6 }); stage.rig([[PAWN[0] - 7, PAWN[1] + 5, PAWN[2] - 4], 22, PAL.pink], [[PAWN[0] + 7, PAWN[1] + 5, PAWN[2] - 4], 22, PAL.azure], [[PAWN[0] - 3, PAWN[1] + 9, PAWN[2] + 11], [PAWN[0] - 2, PAWN[1] + 2, PAWN[2]], 38, "#FFE8CC"]); stage.film({ ao: 0.5, cover });
    }
  };

  return { scene, camera, lens, update, late: () => {}, set: { ...set, bed, waders, pole, pawn } };
}
