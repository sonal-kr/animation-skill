/**
 * Part 11 (25948 to 28798): the boats come back.
 *   Juniper's ferry → (a wave) South Cove in a squall: anchor chains snap, five boats are thrown on the sand; six pairs of eyes in the dark, then forty
 *   → backwards over Cinder's stone ring as they walk: the wall holds, two lanterns go out, a third guard is bitten and the drones lift him off the wall
 *   → (cold mist) pods 1 and 2: the diary → (cloud) six hundred on the causeway → (shutter) the ferry holds, 4 → (shutter) Ledger holds → (shutter) the humans hold, 70 of 70
 *   → (curtain) Ledger's food store: five guards, two plates each, one crate is one day; the fish that gets away: 52; twenty crates left.
 */
import * as THREE from "three";
import { clamp01, inOut, lerp, pulse, rnd, sp, ss, type Key } from "../../mars-air/three/anim";
import { EXTRAS } from "../../mars-air/three/colonist";
import { Diary } from "../../mars-air/three/diary";
import { col, halo, label, matte, paint } from "../../mars-air/three/mats";
import { blendPose } from "../../mars-air/three/robot";
import { text3 } from "../../mars-air/three/text3d";
import { W11 as W } from "../cues";
import { PAL } from "../palette";
import { createPart10, KEYS as KEYS10 } from "../part10/world";
import { COLD, GLASS_Z, podX, POD_Z } from "../three/coldstore";
import { courtY } from "../three/dayone";
import { Crowd, DEAD_COATS, LIVE_COATS } from "../three/figures";
import { islander } from "../three/lamproom";
import { Swarm } from "../three/nightwatch";
import { OddsDial } from "../three/oddsdial";
import { Turning } from "../three/paused";
import { cove, COVE_Z } from "../three/ring";
import { atWall, siteY, WALL_A, WALL_R, WALL_YAW } from "../three/siege";
import { Bolt, FishDeal, lightning, Pantry, Rain } from "../three/squall";
import { idle, key as k, type V3 } from "../three/stage";
import { GATE, outside } from "../three/steelwall";
import { heightAt, ISLE_X, roadAt, roadY } from "../three/terrain";

export const CUTS = [25979, 26868, 27319, 27489, 27727, 27803, 27997];
const JX = ISLE_X.juniper, LX = ISLE_X.ledger, CX = ISLE_X.cinder, HX = ISLE_X.humans, STORE: V3 = [0, -2600, 0];
const cv = (f: number, p: V3, l: V3, fov: number) => k(f, cove(CX, ...p), cove(CX, ...l), fov), cd = (f: number, p: V3, l: V3, fov: number) => k(f, [COLD[0] + p[0], COLD[1] + p[1], COLD[2] + p[2]], [COLD[0] + l[0], COLD[1] + l[1], COLD[2] + l[2]], fov), wj = (f: number, p: V3, l: V3, fov: number) => k(f, atWall(JX, ...p), atWall(JX, ...l), fov), gt = (x0: number) => (f: number, d: number, y: number, s: number, ld: number, ly: number, ls: number, fov: number) => k(f, outside(x0, d, y, s), outside(x0, ld, ly, ls), fov), gl = gt(LX), gh = gt(HX), pn = (f: number, p: V3, l: V3, fov: number) => k(f, [STORE[0] + p[0], STORE[1] + p[1], STORE[2] + p[2]], [STORE[0] + l[0], STORE[1] + l[1], STORE[2] + l[2]], fov), LAST = KEYS10[KEYS10.length - 1];
/** along Juniper's causeway: u, height over the stones, metres to the side */
const jr = (u: number, y: number, s: number): V3 => { const p = roadAt(u), t = roadAt(Math.min(1, u + 0.002)).sub(roadAt(Math.max(0, u - 0.002))).normalize(); return [JX + p.x - t.z * s, roadY(u) + y, p.z + t.x * s]; };
/** the south side of Cinder's ring, above the cove: s along the wall, d outwards */
const S0 = (Math.PI / 2 - 2 * Math.PI - WALL_A) * WALL_R + 8, sy = (x: number, z: number) => heightAt(x, z);
export const KEYS: Key[] = [
  ...KEYS10.filter((q) => q.f >= 25866), { f: 25950, v: LAST.v }, { f: 25978, v: [...LAST.v.slice(0, 2), LAST.v[2] - 0.6, ...LAST.v.slice(3)] },
  cv(25979, [-13, 3.4, -11], [3, 1.2, 24], 48),
  cv(26060, [-11.5, 3.2, -9], [3, 1.2, 22], 47),
  cv(26150, [-13, 3.6, -12], [2, 1.0, 10], 48),
  cv(26220, [-13.5, 3.7, -13], [1.6, 1.0, 4], 48),
  cv(26300, [-8, 2.5, -10.5], [1.4, 1.5, 0.6], 44),
  cv(26400, [-6.5, 2.4, -10.2], [1.6, 1.5, 0.4], 43),
  cv(26462, [-8.4, 6.6, -17], [0.8, 1.0, 0], 47),
  cv(26502, [-6.6, 14.2, -38], [0, 1.8, -5], 48),
  cv(26540, [-3.8, 16.0, -62], [-2, 4.5, -26], 48),
  cv(26600, [-3.6, 17.6, 97 - COVE_Z - 8], [-4, 8.2, 96 - COVE_Z + 12], 48),
  cv(26690, [-4.6, 17.2, 97 - COVE_Z - 7.4], [-4, 8.6, 96 - COVE_Z + 12], 48),
  cv(26766, [-6.8, 15.6, 95.4 - COVE_Z - 4.4], [-3.8, 14.9, 95.4 - COVE_Z + 1.6], 44),
  cv(26822, [-6.6, 15.6, 95.4 - COVE_Z - 4.4], [-3.6, 15.8, 95.4 - COVE_Z + 1.6], 45),
  cv(26867, [-5.6, 17, 95.4 - COVE_Z - 5], [0, 20, 95.4 - COVE_Z + 3], 46),
  // two in the cold
  cd(26868, [podX(0) + 1.4, 1.8, 3.1], [podX(0) + 0.9, 1.6, -2], 47),
  cd(26940, [podX(0) + 1.7, 1.74, 2.7], [podX(0) + 1.5, 1.6, -2], 46),
  cd(27040, [podX(0) + 1.7, 1.72, 2.6], [podX(0) + 1.5, 1.6, -2], 46),
  cd(27090, [podX(0) + 1.35, 1.72, 4.05], [podX(0) + 1.28, 1.6, -2], 47),
  cd(27318, [podX(0) + 1.35, 1.7, 3.9], [podX(0) + 1.28, 1.6, -2], 47),
  // six hundred
  k(27319, jr(0.36, 15, -17), jr(0.5, 0, 0), 48),
  k(27420, jr(0.348, 7.5, -9), jr(0.45, 0.5, 0), 47),
  k(27488, jr(0.338, 3.8, -4.6), jr(0.4, 1.2, 0), 46),
  wj(27489, [-13, 4.2, 27], [-1, 4.4, 2], 47),
  wj(27600, [-9, 4.6, 24.5], [-0.8, 5.0, 2], 46),
  wj(27726, [-7.4, 4.8, 23.5], [-0.8, 5.2, 2], 46),
  gl(27727, 20.5, 6.2, -9, 0, 7.4, -1, 48),
  gl(27802, 18, 5.9, -7.4, 0, 7.6, -1, 48),
  gh(27803, 18, 5.8, 9, 0, 5.6, 0, 48),
  gh(27880, 19.5, 6.2, 5, 0, 7.4, 0, 47),
  gh(27960, 18.6, 6.2, 4, 0.5, 7.6, 0, 46),
  gh(27996, 18.2, 6.2, 3.6, 0.5, 7.6, 0, 46),
  // Ledger's food store
  pn(27997, [-3.4, 2.0, 5.0], [0.6, 1.3, -1], 47),
  pn(28100, [-2.2, 2.0, 4.3], [0.8, 1.35, -1], 46),
  pn(28210, [-0.8, 2.6, 6.2], [0.4, 2.0, -2], 48),
  pn(28330, [0, 3.1, 8.6], [0, 2.7, -2], 50),
  pn(28380, [0.2, 3.5, 9.2], [0.2, 3.8, -1], 48),
  pn(28580, [0.3, 3.5, 8.8], [0.2, 3.8, -1], 47),
  pn(28660, [0.4, 3.0, 8.4], [1.4, 3.0, -3], 50),
  pn(28798, [0.4, 3.1, 7.6], [1.5, 3.2, -3], 50),
];

export function createPart11(env: THREE.Texture) {
  const p10 = createPart10(env), { scene, camera, lens, set } = p10, { stage, J, C, L, mist, cloth, shutter, cont, wall, scrap, refugees, stone, ferry, anchors, cold, dock, turns, tideV, guards8 } = set, all = [...scene.children], keep = stage.keep(); [J, C, L].forEach((b) => keep.add(b.root)); const navy = paint("#1A0E80", { roughness: 0.35 });
  const rain = new Rain(); scene.add(rain.mesh); const bolt = new Bolt(); bolt.root.position.set(...cove(CX, 46, 0, 260)); scene.add(bolt.root); const six = Array.from({ length: 12 }, () => { const h = halo(PAL.yellow, 0.34, 0); h.renderOrder = 10; scene.add(h); return h; });
  const ghosts = [0, 1].map((q) => new Crowd(20, true, q, DEAD_COATS)), horde = [0, 1].map((q) => new Crowd(30, true, q, DEAD_COATS)), mass = [0, 1].map((q) => new Crowd(96, true, q, DEAD_COATS)); [...ghosts, ...horde, ...mass].forEach((q) => { q.u.uGlow.value = 18; scene.add(q.mesh); });
  const watch = [0, 1, 2].map((i) => { const c = islander(EXTRAS[[6, 2, 8][i]], 260 + i, "#B0149A", "#2A0A6E", i === 0); scene.add(c.root); return c; }), tw = new Turning(watch[2]), lamps = [0, 1, 2].map(() => { const h = halo(PAL.sun, 1.5, 0); h.renderOrder = 9; scene.add(h); return h; }), bite = halo(PAL.yellow, 0.9, 0); bite.renderOrder = 10; scene.add(bite); const lift = new Swarm(4, (i, f, o) => { const g = LIFT(f); o.set(g[0] + [-0.55, 0.55, -0.55, 0.55][i], g[1] + 1.95 + 0.04 * Math.sin(f * 0.2 + i), g[2] + [-0.4, -0.4, 0.4, 0.4][i]); }, 1.2); scene.add(lift.root);
  const diary = new Diary({ title: "CINDER · PRIVATE DIARY", day: "DAY 31", main: PAL.magenta, lite: PAL.pink, paper: [0.16, 0.0, 0.12], rows: [["Two", "in", "the", "cold."], ["Zero", "turned."], ["The", "rule", "holds."]], hot: ["Two", "Zero", "holds."], size: 0.155 }); scene.add(diary.root);
  const four = new OddsDial([{ on: 27612, odds: 75, oddsAt: 27628, spin: 27628, land: W.n4, n: 4, off: 27716, color: PAL.cyan }], 0.5); four.root.position.set(...atWall(JX, 0, 8.2, 9)); four.root.scale.setScalar(3.0); scene.add(four.root); const seven = new OddsDial([{ on: 27852, odds: 70, oddsAt: 27866, spin: 27868, land: W.n70, n: 70, off: 27992, color: PAL.yellow }], 0.5); seven.root.position.set(...outside(HX, 5, courtY(5) + 5.0, 0.4)); seven.root.scale.setScalar(2.4); scene.add(seven.root); const edge = ([["70", 70, PAL.lime], ["71", 72.6, PAL.pink]] as const).map(([t, n, c], i) => { const l = label(t, 0.17, c, 1.7, 900, 1), a = ((-150 + (n - 0.5) * 3) * Math.PI) / 180; l.position.set(Math.sin(a) * 0.79, Math.cos(a) * 0.79 + (i ? -0.09 : 0.06), 0.03); seven.root.add(l); return l; });
  const yaw = Math.atan2(GATE.out.x, GATE.out.z), holds = ([[JX, PAL.green], [LX, PAL.orange], [HX, PAL.cyan]] as const).map(([x, c], i) => { const t = text3("HOLDS", i ? 1.7 : 1.9, matte(c, { emissive: col(c, 0.5), roughness: 0.45 }), navy, 0.5); t.castShadow = true; if (i) { t.position.set(...outside(x, i > 1 ? 1.6 : 2.6, i > 1 ? 7.9 : 10, 0)); t.rotation.y = yaw; } else { t.position.set(...atWall(x, 0.5, 10.2, 5)); t.rotation.y = WALL_YAW; } scene.add(t); return t; });
  const store = new Pantry(STORE); scene.add(store.root); const deal = new FishDeal(); deal.root.position.set(STORE[0] + 0.2, STORE[1] + 3.7, STORE[2] + 2.2); scene.add(deal.root); const navyD = new OddsDial([{ on: 28466, odds: 45, oddsAt: 28490, spin: 28488, land: W.n52, n: 52, off: 28640, color: PAL.pink }], 0.5); navyD.root.position.set(STORE[0] + 0.2, STORE[1] + 3.7, STORE[2] + 2.5); navyD.root.scale.setScalar(1.75); scene.add(navyD.root); const crew = [0, 1].map((q) => new Crowd(6, false, q * 2, LIVE_COATS)); crew.forEach((q) => scene.add(q.mesh));
  const mine = scene.children.filter((o) => !all.includes(o)), mk = mist.material.uniforms, FL = [26040, 26112, 26188, 26268, 26408, 26500, 26606, 26696];
  /** boats on the sand: x, z from the water's edge, heading, list */
  const SAND: [number, number, number, number][] = [[-11, -1.6, 1.9, 0.34], [-1.6, -3.4, 1.25, -0.3], [8.2, -2.2, 1.95, 0.42], [17.4, -0.6, 1.2, -0.36], [4.0, 5.5, 1.6, 0.2]], SEA: [number, number, number][] = [[-11, 43.4, 0.2], [-1.4, 40.6, -0.15], [8.4, 42.4, 0.1], [17.6, 45, -0.25], [4.2, 53.5, 0.3]];
  const post = (i: number): V3 => stone.top(S0 + [6.6, 1.2, 4][i], 0); function LIFT(f: number): V3 { const p = post(2), u = ss(f, 26806, 26868); return [p[0] + 6 * u, p[1] + 9 * u * u, p[2] + 3 * u]; }

  const v = new THREE.Vector3(), yAx = new THREE.Vector3(0, 1, 0);
  const update = (f: number) => {
    const [c0, c1, c2, c3, c4, c5, c6] = CUTS, fer = f < c0, storm = f >= c0 && f < c1, ice = f >= c1 && f < c2, road = f >= c2 && f < c3, jun = f >= c3 && f < c4, led = f >= c4 && f < c5, hum = f >= c5 && f < c6, food = f >= c6;
    if (fer) p10.update(f); else all.forEach((o) => (o.visible = keep.has(o))); mine.forEach((o) => (o.visible = false)); set.isles[0].site.visible = set.isles[2].site.visible = false; if (!fer) { J.root.visible = jun; C.root.visible = ice; L.root.visible = false; }
    const fl = storm ? lightning(f, FL) : 0, hit = jun ? pulse(f, 27584, 14) + pulse(f, 27692, 14) : led ? pulse(f, 27764, 12) : hum ? pulse(f, 27845, 12) + pulse(f, 27936, 12) : 0;
    stage.cam(KEYS, f, CUTS, { hand: fer ? 0.05 : storm ? 0.07 : ice || food ? 0.013 : 0.05, shake: storm ? 0.02 + 0.14 * [26172, 26184, 26192, 26204].reduce((s, h) => s + pulse(f, h, 8), 0) + fl * 0.05 : hit * 0.1, near: 0.12, roll: storm ? 0.02 * Math.sin(f * 0.04) : 0 }); const px = camera.position;

    // ── covers ──
    const wv = f < c0 ? lerp(-0.2, 1.25, ss(f, 25950, 25976)) : lerp(1.25, -0.2, ss(f, 25983, 26016)); tideV.set(f > 25948 && f < 26020 ? wv : -0.2, f, 0.9);
    const on = f > 26840 && f < 26910 ? (f < c1 ? ss(f, 26848, 26866) : 1 - ss(f, 26871, 26906)) : f > 27290 && f < 27360 ? (f < c2 ? ss(f, 27298, 27317) : 1 - ss(f, 27322, 27352)) : 0; mist.visible = on > 0.004; mk.k.value = on; mk.t.value = f; mk.z.value = 0.9; (mk.a.value as THREE.Color).set(f < 27000 ? "#9AE4FF" : "#7A4AE0"); (mk.b.value as THREE.Color).set(f < 27000 ? "#1448C8" : "#12086A");
    const wipe = [c3, c4, c5].map((c) => (f < c && f > c - 18 ? 1 - Math.pow(clamp01((f - c + 17) / 15), 2) : f >= c && f < c + 22 ? -ss(f, c + 2, c + 20) : 1)).find((q) => Math.abs(q) < 0.999) ?? 1; shutter.set(wipe); const cur = f < c6 ? ss(f, 27980, 27995) : 1 - ss(f, 28000, 28022); cloth.set(f > 27975 && f < 28024 ? cur : 0, f, false, "#E87A18", "#6A1E28", "#FFD890");
    const cover = Math.max(on, tideV.mesh.visible ? clamp01(wv) : 0, shutter.mesh.visible ? 1 - Math.min(1, Math.abs(wipe)) : 0, cloth.mesh.visible ? cur : 0); if (fer) { lens.aoK = 0.85 * (1 - cover); return; }

    // ── the squall ──
    if (storm) {
      const tide = -0.2 + 0.4 * inOut(f, 26090, 26230, 50) - 0.5 * ss(f, 26230, 26400), amp = 2.3 - 1.4 * ss(f, 26200, 26360); stage.world(f, { open: true, night: 0.92, tide, lit: 0.35, show: (i) => i === 2 || i === 3, lamps: [0, 0, 0.7, 0.3], beam: 0.6, stars: 0.1, time: 50000 + (f - c0) * 5 }); set.sea.update(px, tide, set.lights, amp);
      stone.mesh.visible = true; stone.update(stone.n + 30); rain.update(f, px, 1 - 0.5 * ss(f, 26700, 26850)); bolt.root.visible = false; const bi = FL.filter((a) => f >= a).length; if (fl > 0.05) { bolt.update(bi, Math.min(1, fl)); bolt.root.position.set(...cove(CX, -40 + 46 * (bi % 3), 0, 230)); bolt.root.lookAt(px.x, 0, px.z); }
      refugees.root.visible = true; const eyesOn = f > 26290; refugees.update(f, (i) => { const [x, z, y, r] = SAND[i], s = SEA[i], d = ss(f, 26122 + i * 7, 26176 + i * 9), zz = lerp(s[1], z, Math.pow(d, 0.85)), xx = lerp(s[0], x, d), p = cove(CX, xx, 0, zz), g = heightAt(p[0] - CX, p[2]), w = tide + 0.7 * Math.sin(f * 0.075 + i * 2) * (1 - 0.6 * d), bob = 0.16 * Math.sin(f * 0.11 + i) * (1 - d); p[1] = Math.max(g + 0.55, w) ; return { p, yaw: Math.PI / 2 + lerp(s[2], y - Math.PI / 2, d) + bob, roll: r * ss(f, 26180 + i * 6, 26206 + i * 6) + 0.12 * Math.sin(f * 0.09 + i) * (1 - d) }; }, () => 0, 0);
      anchors.forEach((a, i) => { const b = refugees.boats[i]; v.set(5.2, 1.7, 1.2).applyMatrix4(b.matrixWorld); a.update([v.x, v.y, v.z], 5.2, f < 26130 + i * 7); });
      // the forty: first only their eyes, then they climb out and walk
      ghosts.forEach((q, n) => { q.mesh.visible = eyesOn; if (!eyesOn) return; for (let i = 0; i < 20; i++) { const g = i * 2 + n, b = refugees.boats[g % 5], kk = Math.floor(g / 5), early = g < 6, show = early ? f > W.six - 2 + g * 5 : f > 26408 + (g - 6) * 1.6; v.set(0.4 + (kk % 4) * 1.1 + 0.2 * rnd(g), 1.35, kk < 4 ? 0.7 : -0.7).applyMatrix4(b.matrixWorld); const t0 = W.climb - 16 + (g % 8) * 9 + kk * 5, t = clamp01((f - t0) / 420), hop = clamp01((f - t0) / 40), z0 = v.z, x0 = v.x, gx = lerp(x0, CX - 8 + (rnd(g * 7) - 0.5) * 17, Math.min(1, t * 1.6)), gz = lerp(z0, WALL_R + 3.4 + rnd(g * 3) * 3, t), gy = heightAt(gx - CX, gz) + 0.05, y = hop < 1 ? lerp(v.y, gy, hop) + 1.0 * Math.sin(Math.PI * hop) * (1 - hop * 0.4) : gy; if (f > 26531) { const ez = 99.2 + rnd(g * 3) * 1.6 + (g % 3) * 0.8, zz = Math.max(ez, 101 + g * 0.5 - (f - 26531) * 0.045), xx = CX - 11.5 + (rnd(g * 7) - 0.5) * 17, at = zz <= ez + 0.01; q.put(i, xx, heightAt(xx - CX, zz) + 0.05, zz, Math.PI + (rnd(g) - 0.5) * 0.3, at ? 0.5 : 1, 0.95, 0.08); continue; } if (!show) { q.hide(i); continue; } q.put(i, gx, y, gz, f < t0 ? b.rotation.y - Math.PI / 2 : Math.PI + (rnd(g) - 0.5) * 0.3, f < t0 ? 0.1 : 1, 0.3 + 0.6 * ss(f, t0, t0 + 60), 0.06); } q.u.uGlow.value = 20; q.done(f * 1.3); });
      six.forEach((h) => (h.visible = false));
      // three guards on the wall
      const up = f > 26510; watch.forEach((c, i) => { const p = i < 2 ? post(i) : LIFT(f), out = i < 2 ? ss(f, W.guards - 6 + i * 22, W.guards + 6 + i * 22) : 0; c.root.visible = up && out < 0.98; c.root.position.set(p[0], p[1] - (i < 2 ? 2.6 * out : 0), p[2]); const limp = i === 2 ? ss(f, 26770, 26800) : 0, sw = Math.sin(f * 0.1) * limp; c.root.quaternion.setFromAxisAngle(yAx, i === 2 ? Math.PI * 0.86 * (1 - 0.2 * limp) * ss(f, 26740, 26764) : 0.1 * (i - 1)); c.pose({ spine: [0.14 - 0.2 * limp, 0, 0.05 * sw], head: [0.1 + 0.45 * limp, 0.2 * Math.sin(f * 0.04 + i), 0], shL: [i === 2 ? 0.9 : 0.5, i === 2 ? -0.6 * (1 - limp) : 0, 0.1], elL: i === 2 ? 1.5 - 1.1 * limp : 0.8, shR: [i === 2 ? lerp(0.9, 0.1, limp) : 1.2, 0, -0.1], elR: 0.7, legL: 0.1 * sw, legR: -0.1 * sw, knL: 0.25 * limp, knR: 0.35 * limp }); c.live(f + i * 50); lamps[i].visible = up && out < 0.98 && (i < 2 || f < 26770); lamps[i].position.set(p[0] + 0.3, p[1] + 1.0 - 2.6 * out, p[2] + 0.35); (lamps[i].material as THREE.SpriteMaterial).color.set(PAL.sun).multiplyScalar(0.85 * (1 - out)); });
      tw.set(0.25 * ss(f, W.third, W.bitten + 30), 0); watch[2].joint("elL").localToWorld(v.set(0, -0.1, 0)); bite.visible = f > W.third - 4 && f < c1; bite.position.copy(v); bite.material.color.set(PAL.yellow).multiplyScalar(1.1 * ss(f, W.third, W.bitten)); lift.root.visible = f > 26786; if (lift.root.visible) lift.update(f, () => ss(f, 26788, 26804));
      const wallS = f > 26480, pale = 1 - 0.55 * ss(f, 26430, 26470) * (1 - ss(f, 26525, 26545)); stage.key(wallS ? [CX - 8, 8, WALL_R + 12] : cove(CX, 2, 1, 4), wallS ? 34 : 30, (0.5 + 1.5 * Math.min(1, fl)) * pale, f > 26430 && f < 26545 ? "#8A86F4" : "#B0BCFF", { dir: [0.35, 0.55, 0.6], moon: (0.5 + 0.5 * Math.min(1, fl)) * pale, hemi: 0.36 * pale + 0.4 * Math.min(1, fl) }); const pt = post(2); stage.rig(wallS ? [[pt[0], pt[1] + 1.4, pt[2] - 1.4], 6, "#FFC890"] : [cove(CX, 2, 3, -6), 5, PAL.magenta], wallS ? [[pt[0], pt[1] - 3, pt[2] + 5], 9, PAL.yellow] : [cove(CX, 3, 1.6, -1), 7 * ss(f, 26300, 26440), PAL.yellow], [cove(CX, -14, 12, -16), cove(CX, 3, 0.5, 0), f < 26480 ? 30 : 0, "#C8D0FF"]); stage.film({ ao: 0.9, cover, exposure: 1.06 + 0.12 * Math.min(1, fl) });
    }

    // ── pod 2 ──
    if (ice) {
      stage.world(f, { open: false, night: 0.8, tide: 0 }); const P0 = podX(0), P1 = podX(1), shut = Math.pow(clamp01((f - 26884) / 16), 2), fz = ss(f, 26900, 26950); cold.root.visible = true; cold.folk.forEach((q) => (q.root.visible = false)); cold.update(f, 0, [1, ss(f, 26886, 26902), 0.05, 0.05, 0.05], 0, [0.56, lerp(0.02, 0.56, fz), 0.12, 0.12, 0.12]); cold.panes.forEach((g, i) => (g.position.y = i === 1 ? 1.42 + 2.5 * (1 - shut) : 1.42));
      const man = dock.man; man.root.visible = true; man.root.position.set(COLD[0] + P0, COLD[1] + 0.27, COLD[2] + POD_Z - 0.02); man.root.quaternion.setFromAxisAngle(yAx, 0.1); man.pose({ spine: [0.03, 0, 0], head: [0.14, 0.12, 0.06], shL: [0.62, -0.5, 0.1], elL: 1.05, shR: [0.16, 0, -0.1], elR: 0.5 }); man.live(154); turns[0].set(0.3, 0, 0.34); dock.wrap.visible = true; dock.update(f, { on: 0, show: 0.1, cuff: 0.05 });
      const g = watch[2]; g.root.visible = true; g.root.position.set(COLD[0] + P1, COLD[1] + 0.27, COLD[2] + POD_Z - 0.02); g.root.quaternion.setFromAxisAngle(yAx, -0.08); g.pose({ spine: [0.04, 0, 0], head: [0.2, -0.14, -0.05], shL: [0.5, -0.6, 0.1], elL: 1.2, shR: [0.2, 0, -0.1], elR: 0.45 }); const per = 170 + (262 % 5) * 23; g.live((((4 - 262 * 67) % per) + per) % per); tw.set(0.3, 0, 0.34 * fz); bite.visible = fz < 0.98; g.joint("elL").localToWorld(v.set(0, -0.1, 0)); bite.position.copy(v); bite.material.color.set(PAL.yellow).multiplyScalar(0.8 * (1 - fz));
      const id = idle(f, 2), press = 1 - ss(f, 26920, 26970), wr = ss(f, 27030, 27080), talk = inOut(f, W.w[0], W.wEnd, 8); C.root.position.set(COLD[0] + P0 - 1.5, COLD[1] + 0.02, COLD[2] - 0.7); C.root.rotation.set(0, lerp(1.5, 0.75, wr), 0); let p = blendPose(id, { ...id, shL: [1.35, 0, 0.25], elL: 0.35, curlL: 0.1 }, press); p = blendPose(p, { ...id, head: [0.04, 0.34 + 0.04 * Math.sin(f / 60), 0], shL: [0.7, 0, 0.15], elL: 1.15, wrL: [0, -1.2, 0], curlL: 0.25, shR: [0.15, 0, -0.16], elR: 0.4 }, wr); C.pose(p); C.power(1); C.live(f, { blink: false, talk: talk * (0.4 + 0.4 * Math.sin(f * 0.5)) });
      diary.update(clamp01(sp(f, W.writes - 4, "SNAPPY_POP")) * (1 - ss(f, 27292, 27308)), W.w.map((a) => clamp01(sp(f, a - 3, "SNAPPY_POP")))); diary.root.position.set(COLD[0] + podX(2) - 0.25, COLD[1] + 1.72 + 0.012 * Math.sin(f / 46), COLD[2] - 0.72); diary.root.rotation.set(0, -0.1, 0); diary.root.scale.setScalar(1.12);
      stage.key([COLD[0], COLD[1] + 1, COLD[2]], 8, 0, "#9AA8FF", { open: false, hemi: 0.3, env: 0.5 }); stage.rig([[COLD[0] + P0 - 1.2, COLD[1] + 2.9, COLD[2] + 0.9], 5, PAL.pink], [[COLD[0] + P0 - 2.2, COLD[1] + 3.6, COLD[2] + 0.4], 7, PAL.magenta], [[COLD[0] + P0 + 2, COLD[1] + 3.6, COLD[2] + 3.6], [COLD[0] + P0 + 0.6, COLD[1] + 1.3, COLD[2] - 1.6], 11, "#E0ECFF"]); stage.film({ ao: 0.3, cover, focus: [COLD[0] + P0 + 0.9, COLD[1] + 1.6, COLD[2] + GLASS_Z], blur: 0.14 });
    }

    // ── six hundred on the road ──
    if (road) { stage.world(f, { open: true, night: 0.85, tide: -2.6, lit: 0.5, show: (i) => i === 0 || i === 1, lamps: [0.7, 0.7, 0, 0], stars: 0.8, time: 60000 }); mass.forEach((q, n) => { q.mesh.visible = true; for (let i = 0; i < 96; i++) { const g = i * 2 + n, u = 0.4 + Math.floor(g / 5) * 0.0048 + 0.003 * rnd(g * 3) - (f - c2) * 0.00021, p = jr(u, 0.05, ((g % 5) - 2) * 1.6 + (rnd(g * 7) - 0.5) * 0.9), t = roadAt(u - 0.004).sub(roadAt(u)); q.put(i, ...p, Math.atan2(t.x, t.z) + (rnd(g * 9) - 0.5) * 0.3, 1, 0.35 + 0.5 * rnd(g * 11), 0.05); } q.done(f * 1.2); }); stage.key(jr(0.4, 0, 0), 36, 1.0, "#8A9CFF", { dir: [0.5, 0.55, 0.4], moon: 0.8, hemi: 0.45 }); stage.rig([jr(0.4, 4, 4), 16, PAL.yellow], null, null); stage.film({ ao: 0.9, cover }); }

    // ── three walls ──
    const press = (at: (s: number, d: number) => V3, yw: number, d0: number, w: number) => horde.forEach((q, n) => { q.mesh.visible = true; for (let i = 0; i < 30; i++) { const g = i * 2 + n, row = Math.floor(g / 10), d = d0 + row * 1.2 + rnd(g * 5) * 0.5 + 1.2 * hit * Math.max(0, 1 - row / 5), s = ((g % 10) - 4.5) * w + (rnd(g * 3) - 0.5) * 0.7; q.put(i, ...at(s, d), yw + Math.PI + (rnd(g * 9) - 0.5) * 0.3, 0.6, 0.95, 0.08); } q.done(f * 1.4); }); holds.forEach((h, i) => { const t0 = [27585, 27764, 27845][i], on2 = [jun, led, hum][i]; h.visible = on2 && f > t0 - 2 && !(i === 2 && f > 27852) && !(i === 0 && f > 27616); h.scale.setScalar(Math.max(0.001, sp(f, t0 - 2, "HEAVY_SLAM") * (i ? 1 : 1 - ss(f, 27606, 27616)))); });
    if (jun || led || hum) {
      stage.world(f, { open: true, night: 0.86, tide: -2.6, lit: 0.55, show: (i) => i === (jun ? 0 : led ? 1 : 3), lamps: [0.8, 0.8, 0, 0.3], beam: 0.5, stars: 0.8, time: 62000 }); const x0 = led ? LX : HX;
      if (jun) { cont.root.visible = ferry.root.visible = true; ferry.root.position.set(...atWall(JX, 0, Math.max(siteY(0, 1.1), siteY(6, 1.1), siteY(-6, 1.1)), 1.1)); ferry.root.rotation.set(0, WALL_YAW, 0); ferry.root.scale.setScalar(0.98); cont.update(f, { built: cont.total, br: 99, cleared: true, shake: 0 }); press((s, d) => atWall(JX, s, siteY(s, d), d), WALL_YAW, 5.4, 1.5); crew.forEach((q, n) => { q.mesh.visible = true; for (let i = 0; i < 6; i++) { const g = i * 2 + n; ferry.root.updateMatrixWorld(); if (g < 8) v.set(-9.6 + g * 1.35 + (g > 4 ? 1.1 : 0), 7.3, 2.5); else v.set(7.4 + (g - 8) * 0.95, 4.12, 2.3 - (g - 8) * 0.25); v.applyMatrix4(ferry.root.matrixWorld); q.put(i, v.x, v.y, v.z, WALL_YAW, 0, f > 27694 ? 1.6 + 0.3 * Math.sin(f * 0.2 + g) : 0.4, 0.1); } q.done(f); }); v.set(-2.6, 7.3, 2.5).applyMatrix4(ferry.root.matrixWorld); J.root.position.copy(v); J.root.rotation.y = WALL_YAW; const id = idle(f, 0); J.pose(blendPose(id, { ...id, spine: [0.14, 0, 0], head: [0.2, 0, 0], shL: [0.9, 0, 0.4], elL: 0.5, shR: [0.9, 0, -0.4], elR: 0.5 }, 1)); J.power(1); J.live(f); four.update(f); four.root.lookAt(px); }
      if (led) { wall.root.visible = set.court.visible = true; wall.update(f, { up0: 99999, bend: 0.06 * hit, lantern: () => 1, people: () => 1, flood: () => 0.75, rise: () => 1, ring: () => 1 }); press((s, d) => outside(LX, d, Math.max(4.15 - Math.max(0, d - 4) * 0.02, 0), s), yaw, 1.6, 1.05); }
      if (hum) { scrap.root.visible = true; scrap.root.rotation.x = 0.02 * hit * Math.sin(f * 1.3); press((s, d) => outside(HX, d, courtY(d) - 0.12, s), yaw, 1.6, 1.15); guards8.mesh.visible = true; scrap.spots.forEach((s, i) => guards8.put(i, ...s, yaw, 0, 0.3 + 0.3 * Math.sin(f * 0.1 + i), 0.08)); guards8.hide(7); guards8.done(f); seven.update(f); seven.root.lookAt(px); const ek = ss(f, W.exactly - 12, W.exactly) * (1 - ss(f, 27988, 27996)); edge.forEach((l, i) => { l.visible = ek > 0.01; l.scale.setScalar(Math.max(0.001, ek * (i ? 0.85 : 1.15))); }); }
      const c = jun ? atWall(JX, 0, 3, 5) : outside(x0, 5, 3, 0); stage.key(c, 26, 0.95, "#8A9CFF", { dir: jun ? [-0.55, 0.62, -0.5] : [-0.4, 0.62, -0.4], moon: 0.8, hemi: 0.5 }); if (jun) stage.rig([atWall(JX, 3, 5, 9), 14, PAL.yellow], [atWall(JX, -6, 6, 12), 10, "#FFD8A0"], [atWall(JX, -9, 15, 26), atWall(JX, 0, 3, 0), 100, "#E4DCFF"]); else stage.rig([outside(x0, 6, led ? 8.6 : 6, 3), 13, PAL.yellow], [outside(x0, 5, 8.4, -5), 12, led ? PAL.orange : PAL.sun], [outside(x0, 17, 15, -6), outside(x0, 2, 4, 0), 46, "#FFE8D0"]); stage.film({ ao: 0.8, cover });
    }

    // ── twenty days ──
    if (food) {
      stage.world(f, { open: false, night: 0.7, tide: 0 }); store.root.visible = true; const left = f < W.down - 10 ? lerp(80, 46, clamp01((f - 28060) / 560)) : lerp(46, 20, ss(f, W.down - 10, W.twenty + 8)); store.update(f, left, 1 - ss(f, 28640, 28680), clamp01(sp(f, W.twenty - 4, "HEAVY_SLAM")));
      const inn = ss(f, 28340, 28384), fail = clamp01(sp(f, W.n52 + 4, "HEAVY_SLAM")), gone = clamp01((f - W.n52 - 22) / 46); deal.update(f, f > 28338 && f < 28652 ? 1 : 0, f < 28636 ? fail * (1 - ss(f, 28628, 28638)) : 0, gone); deal.root.position.y = STORE[1] + 4.15 + 6 * (1 - inn) + 7 * ss(f, 28618, 28650); navyD.update(f); navyD.root.lookAt(px);
      store.light.intensity = 11; stage.key([STORE[0], STORE[1] + 1, STORE[2] - 2], 12, 0.5, "#FFB080", { open: false, hemi: 0.34, env: 0.42 }); stage.rig([[STORE[0] - 5, STORE[1] + 3.6, STORE[2] - 1.6], 8, PAL.orange], [[STORE[0] + 5, STORE[1] + 3.6, STORE[2] - 1.6], 8, PAL.pink], [[STORE[0] - 2, STORE[1] + 5.8, STORE[2] + 7], [STORE[0], STORE[1] + 1.6, STORE[2] - 2], 34, "#FFE8CC"]); stage.film({ ao: 0.4, cover });
    }
  };
  void sy;
  return { scene, camera, lens, update, late: () => {}, set: { ...set, rain, bolt, ghosts, horde11: horde, watch, guardTurn: tw, store, deal } };
}
