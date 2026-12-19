/**
 * Part 8 (18240 to 21096): the first horde, the boats, 1918.
 *   Cinder's broken road → (cloud) four islands from behind the mainland: three roads crawl with eyes, the fourth is dark; the low moon is the dial: 57
 *   → (moonlight) seven votes, seven containers: Juniper's ring goes up; two hours on the clock, 83, two containers fall, the dead are in the town; two chalk tallies of seventy-three
 *   → (dark) Ledger's gate holds → (shutter) the wall the humans nailed together holds → (the tide comes back) morning at the ferry dock, five boats, sixty people with their arms up
 *   → (steam) Samoa 1918: one harbour closes its chain, one lets a single ship in; ten of fifty lights leave.
 */
import * as THREE from "three";
import { clamp01, inOut, lerp, pulse, rnd, sp, ss, type Key } from "../../mars-air/three/anim";
import { col, label, matte, paint } from "../../mars-air/three/mats";
import { blendPose } from "../../mars-air/three/robot";
import { text3 } from "../../mars-air/three/text3d";
import { W8 as W } from "../cues";
import { PAL } from "../palette";
import { createPart7, KEYS as KEYS7 } from "../part7/world";
import { courtY, deckY, QUAY } from "../three/dayone";
import { Crowd, DEAD_COATS, LIVE_COATS } from "../three/figures";
import { onRoad } from "../three/gap";
import { WaterVeil } from "../three/holyisland";
import { OddsDial } from "../three/oddsdial";
import { Refugees, Samoa, SAMOA } from "../three/samoa";
import { atWall, ContainerWall, Eyes, Moon, ScrapWall, siteY, WALL_YAW } from "../three/siege";
import { idle, key as k, type V3 } from "../three/stage";
import { GATE, outside } from "../three/steelwall";
import { ISLE_X } from "../three/terrain";

export const CUTS = [18330, 18905, 19766, 19831, 19932, 20297];
const JX = ISLE_X.juniper, LX = ISLE_X.ledger, CX = ISLE_X.cinder, HX = ISLE_X.humans, Q: V3 = [JX + QUAY[0], QUAY[1], QUAY[2]], MO: V3 = [0, 520, 900];
const wl = (f: number, p: V3, l: V3, fov: number) => k(f, atWall(JX, ...p), atWall(JX, ...l), fov), gt = (x0: number) => (f: number, d: number, y: number, s: number, ld: number, ly: number, ls: number, fov: number) => k(f, outside(x0, d, y, s), outside(x0, ld, ly, ls), fov), gl = gt(LX), gh = gt(HX);
const dk = (f: number, p: V3, l: V3, fov: number) => k(f, [Q[0] + p[0], Q[1] + p[1], Q[2] + p[2]], [Q[0] + l[0], Q[1] + l[1], Q[2] + l[2]], fov), sm = (f: number, p: V3, l: V3, fov: number) => k(f, [SAMOA[0] + p[0], SAMOA[1] + p[1], SAMOA[2] + p[2]], [SAMOA[0] + l[0], SAMOA[1] + l[1], SAMOA[2] + l[2]], fov), LAST = KEYS7[KEYS7.length - 1];
export const KEYS: Key[] = [
  ...KEYS7.filter((q) => q.f >= 18062), { f: 18248, v: LAST.v },
  k(18329, onRoad(CX, -50, 34, -9), onRoad(CX, 20, 22, 0), 34),
  // four islands, three roads, one moon
  k(18330, [40, 262, -1180], [0, 80, -200], 56),
  k(18420, [-30, 318, -1440], [-40, 72, -330], 57),
  k(18660, [-40, 326, -1450], [-40, 120, -330], 57),
  k(18730, [-20, 322, -1430], [-20, 232, -330], 55),
  k(18868, [0, 318, -1400], [0, 244, -330], 53),
  k(18904, [0, 380, -1180], [0, 448, 0], 24),
  // Juniper's wall goes up
  wl(18905, [-8, 2.3, 25], [1, 5.6, 0], 47),
  wl(18960, [-6, 2.4, 22], [0.6, 4.6, 0], 46),
  wl(19084, [-3.6, 2.9, 21], [0.2, 4.4, 0], 46),
  wl(19150, [-5.5, 6.4, 33], [-1.5, 4.4, 0], 46),
  wl(19200, [-5, 6.0, 31], [-1.4, 4.8, 0], 46),
  wl(19396, [-3.4, 5.2, 26], [-1.6, 5.0, 0], 46),
  wl(19482, [-3, 5.0, 25], [-1.4, 4.6, 0], 46),
  wl(19528, [-3.6, 5.8, 32.5], [-3.4, 3.8, 0], 47),
  wl(19728, [-3.6, 5.6, 31.5], [-3.5, 3.8, 0], 47),
  wl(19765, [0.4, 1.9, 8], [0, 1.6, -12], 46),
  // the two that hold
  gl(19766, 15.5, 5.0, -6, 0, 7.4, 0.2, 48),
  gl(19830, 18.5, 5.4, -5, 0, 7.6, 0, 48),
  gh(19831, 13.5, 5.2, 6.5, 0, 5.6, -0.5, 49),
  gh(19931, 16, 5.6, 4.6, 0, 5.4, -0.2, 49),
  // the ferry dock, the boats
  dk(19932, [38, 0.4, 13], [78, 2.2, 16], 47),
  dk(19994, [47, 1.2, 10.5], [80, 1.2, 14], 47),
  dk(20066, [63.5, 3.0, 0.6], [78, 0.0, 10.5], 46),
  dk(20150, [61.6, 2.7, 0.2], [75, 0.2, 9.8], 46),
  dk(20296, [66.6, 1.75, 2.9], [73.6, 0.75, 9.4], 41),
  // Samoa
  sm(20297, [10, 52, 186], [0, 8, 4], 47),
  sm(20392, [-12, 40, 166], [-6, 9, 4], 47),
  sm(20470, [-60, 25, 126], [-72, 7, 18], 46),
  sm(20604, [-70, 19, 112], [-76, 9, 14], 46),
  sm(20664, [-68, 13, 84], [-75, 11, 4], 46),
  sm(20742, [-64, 13.5, 82], [-72, 11, 4], 46),
  sm(20830, [42, 22, 112], [66, 6, 16], 46),
  sm(20950, [52, 16, 90], [70, 8, 14], 46),
  sm(21010, [47, 13.5, 76], [69, 11, 4], 46),
  sm(21096, [48, 14.5, 75], [69, 12, 4], 46),
];
const way = (P: [number, number][]) => { const c = new THREE.CatmullRomCurve3(P.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, "centripetal"); return (t: number) => { const u = clamp01(t), p = c.getPointAt(u), d = c.getTangentAt(u); return { p: [p.x, p.z] as [number, number], yaw: Math.atan2(-d.z, d.x), on: true }; }; };
const shipA = way([[-8, 170], [-34, 108], [-58, 70], [-80, 60], [-102, 72], [-150, 130]]), shipB = way([[-240, 40], [-176, 56], [-128, 52], [-112, 66], [-130, 88], [-200, 130]]), shipC = way([[150, 200], [120, 130], [92, 78], [76, 50], [71, 27]]);

export function createPart8(env: THREE.Texture) {
  const p7 = createPart7(env), { scene, camera, lens, set } = p7, { stage, J, C, L, dock, mist, wall, shutter, gap } = set, all = [...scene.children], keep = stage.keep(); [J, C, L].forEach((b) => keep.add(b.root)); const navy = paint("#1A0E80", { roughness: 0.35 });
  const eyes = [JX, LX, HX].map((x) => { const e = new Eyes(x); scene.add(e.pts); return e; }), moon = new Moon(); moon.root.position.set(...MO); moon.root.scale.setScalar(315); scene.add(moon.root);
  const horde = new OddsDial([{ on: 18690, odds: 70, oddsAt: W.pc70, spin: 18766, land: W.n57, n: 57, off: 18884, color: PAL.yellow }], 0.42); horde.root.position.set(MO[0], MO[1], MO[2] - 20); horde.root.scale.setScalar(330); horde.root.traverse((o) => { const m = (o as THREE.Mesh).material as THREE.Material & { fog?: boolean } | undefined; if (m && "fog" in m) { m.fog = false; m.needsUpdate = true; } }); scene.add(horde.root); const four = label("400", 1, PAL.yellow, 1.6, 900, 6); four.renderOrder = 14; scene.add(four);
  const cont = new ContainerWall(JX); scene.add(cont.root); const brk = new OddsDial([{ on: 19252, odds: 60, oddsAt: W.pc60, spin: 19316, land: W.n83, n: 83, off: 19446, color: PAL.pink }], 0.5); brk.root.position.set(...atWall(JX, 0, 6.6, 5.2)); brk.root.scale.setScalar(3.5); scene.add(brk.root);
  const dead = [0, 1].map((q) => new Crowd(26, true, q, DEAD_COATS)); dead.forEach((q) => { q.u.uGlow.value = 14; scene.add(q.mesh); }); const guards8 = new Crowd(8, false, 0, LIVE_COATS); scene.add(guards8.mesh);
  const scrap = new ScrapWall(HX); scene.add(scrap.root); const yaw = Math.atan2(GATE.out.x, GATE.out.z), holds = [LX, HX].map((x, i) => { const t = text3("HOLDS", 1.7, matte(i ? PAL.cyan : PAL.orange, { emissive: col(i ? PAL.cyan : PAL.orange, 0.5), roughness: 0.45 }), navy, 0.5); t.castShadow = true; t.position.set(...outside(x, i ? 1.6 : 2.6, i ? 8.6 : 10.0, 0)); t.rotation.y = yaw; scene.add(t); return t; });
  const tideV = new WaterVeil(); scene.add(tideV.mesh); const ref = new Refugees(); scene.add(ref.root); const sixty = text3("60", 2.1, matte(PAL.sun, { emissive: col(PAL.sun, 0.5), roughness: 0.5 }), navy, 0.5); sixty.castShadow = true; scene.add(sixty);
  const samoa = new Samoa(); scene.add(samoa.root); const mine = scene.children.filter((o) => !all.includes(o)), mk = mist.material.uniforms, hemi0 = [set.hemi.color.clone(), set.hemi.groundColor.clone()], hemi1 = [new THREE.Color("#BFE6FF"), new THREE.Color("#F0A860")];

  const v = new THREE.Vector3();
  const update = (f: number) => {
    const [c0, c1, c2, c3, c4, c5] = CUTS, road = f < c0, high = f >= c0 && f < c1, site = f >= c1 && f < c2, led = f >= c2 && f < c3, hum = f >= c3 && f < c4, pier = f >= c4 && f < c5, real = f >= c5;
    if (road) p7.update(f); else all.forEach((o) => (o.visible = keep.has(o))); mine.forEach((o) => (o.visible = false)); if (!road) { J.root.visible = site || pier; C.root.visible = false; L.root.visible = false; }
    const BR = W.breaks - 8, shake = site ? pulse(f, BR + 2, 16) * 0.26 + pulse(f, BR + 64, 12) * 0.2 + [0, 1, 2, 3, 4, 5, 6].reduce((s, i) => s + pulse(f, 18938 + i * 24, 5) * 0.06, 0) + 0.012 * inOut(f, 19226, BR, 30) : led ? pulse(f, 19790, 8) * 0.1 : hum ? pulse(f, 19858, 8) * 0.1 : 0;
    stage.cam(KEYS, f, CUTS, { hand: high ? 0.5 : real ? 0.12 : pier ? 0.035 : 0.04, shake, near: high || real ? 2 : 0.2, roll: -0.03 * inOut(f, 18250, 18320, 30) }); const px = camera.position;

    // ── what covers the picture between two places ──
    const a = f < c0 ? ss(f, 18300, 18327) : 1 - ss(f, 18334, 18376), b = f < c1 ? ss(f, 18884, 18903) : 1 - ss(f, 18908, 18934), s6 = f < c5 ? ss(f, 20268, 20294) : 1 - ss(f, 20301, 20340), on = f < 18400 ? a : f < 19000 && f > 18880 ? b : f > 20260 && f < 20345 ? s6 : 0; mist.visible = on > 0.004; mk.k.value = on; mk.t.value = f; mk.z.value = 0.9; const pale = f > 18800; (mk.a.value as THREE.Color).set(pale ? "#F4F6FF" : "#7A4AE0"); (mk.b.value as THREE.Color).set(f > 20000 ? "#B8D8FF" : pale ? "#8A9CF8" : "#12086A");
    const wv = f < c4 ? lerp(-0.2, 1.25, ss(f, 19892, 19929)) : lerp(1.25, -0.2, ss(f, 19936, 19978)); tideV.set(f > 19885 && f < 19985 ? wv : -0.2, f, f < c4 ? 0.6 : 0); shutter.set(f > 19810 && f < 19836 ? (f < c3 ? 1 - Math.pow(clamp01((f - 19812) / 17), 2) : 0) : f >= 19836 && f < 19862 ? -ss(f, 19836, 19860) : 1); const sh = shutter.mesh.visible ? 1 - Math.min(1, Math.abs(shutter.mesh.material.uniforms.y.value as number)) : 0, cover = Math.max(on, tideV.mesh.visible ? clamp01(wv) : 0, sh);
    set.hemi.color.copy(real ? hemi1[0] : hemi0[0]); set.hemi.groundColor.copy(real ? hemi1[1] : hemi0[1]);
    if (road) { set.sea.update(px, -2.2, set.lights); lens.aoK = 0.85 * (1 - cover); return; }

    // ── three roads, one moon ──
    if (high) {
      const dim = 1 - 0.45 * ss(f, 18690, 18740); stage.world(f, { open: true, night: 0.93, tide: -3.0, lit: 0.55, lamps: [0.5, 0.5, 0.5, 0.3], stars: 0.8, beam: 0.6 * dim }); gap.root.visible = true; gap.final(f, -3.0, px); stage.key([0, 8, 0], 160, 0.5, "#8A9CFF", { moon: 0.7, hemi: 0.5 }); stage.rig(null, null, null);
      eyes.forEach((e, i) => e.update(f, 0.25 + 0.72 * ss(f, 18380 + i * 14, 18900), ss(f, 18360 + i * 12, 18420 + i * 12))); moon.set(ss(f, 18340, 18400)); moon.root.lookAt(px); horde.update(f); horde.root.lookAt(px); const s = clamp01(sp(f, W.four - 4, "HEAVY_SLAM")) * (1 - ss(f, 18676, 18690)); four.visible = s > 0.01; four.position.set(-120, 150, -560); four.quaternion.copy(camera.quaternion); four.scale.setScalar(Math.max(0.001, 78 * s));
      stage.film({ ao: 2.4, cover });
    }

    // ── Juniper's containers ──
    set.isles[0].site.visible = false;
    if (site) {
      const br = (f - BR) / 60, fast = ss(f, 19100, 19168), built = f < 19100 ? [0, 1, 2, 3, 4, 5, 6].reduce((s, i) => s + clamp01((f - 18920 - i * 24) / 18), 0) : 7 + (cont.total - 7) * fast, race = ss(f, W.holds, W.n83), pound = inOut(f, 19236, BR, 24); stage.world(f, { open: true, night: 0.88, tide: -2.6, lit: 0.5, beam: 0.4, lamps: [0.8, 0, 0, 0], show: (i) => i === 0, stars: 0.8, time: 12600 + 5200 * race });
      cont.update(f, { built, yes: clamp01(sp(f, 18926, "SNAPPY_POP")) * (1 - ss(f, 19172, 19190)), shake: pound * (0.4 + 0.6 * Math.max(0, Math.sin(f * 0.21)) ** 6), br, clock: (f - W.holds) / (W.n83 - 6 - W.holds), board: clamp01(sp(f, W.holds - 4, "SNAPPY_POP")) * (1 - ss(f, BR - 16, BR - 6)), tally: [73 * clamp01((f - W.die0) / (W.die - W.die0 + 10)), 73 * clamp01((f - W.more0) / (W.turn - W.more0 + 14))] });
      brk.update(f); brk.root.lookAt(px);
      dead.forEach((q, n) => { q.mesh.visible = f > 19120; if (!q.mesh.visible) return; for (let i = 0; i < q.n; i++) { const g = i * 2 + n, row = Math.floor(g / 9), s0 = ((g % 9) - 4) * 1.35 + (rnd(g * 3) - 0.5) * 0.8, d0 = 2.5 + row * 1.25 + rnd(g * 5) * 0.6, t = clamp01((f - 19112 - row * 6) / 150), far = d0 + 40 * (1 - t) ** 1.2, go = clamp01((f - BR - 34 - row * 15 - rnd(g * 7) * 24) / 130), e = go * go * (3 - 2 * go), d = lerp(far, -34 - rnd(g * 11) * 20, e), sx = lerp(s0, (rnd(g * 13) - 0.5) * 4.2, clamp01(e * 2.4)) + (rnd(g * 17) - 0.5) * 22 * clamp01(e * 2 - 1); q.put(i, ...atWall(JX, sx, Math.max(siteY(sx, d), br > 1.1 && Math.abs(sx) < 6.4 ? 2.5 * clamp01((6.2 - d) / 1.4) * clamp01((d + 0.4) / 1.2) : -9), d), WALL_YAW + Math.PI + (rnd(g * 9) - 0.5) * 0.3, t < 1 || e > 0 ? 1 : 0.15, t < 1 ? 0.4 : 0.95, 0.06); } q.done(f * (1 + 0.5 * pound)); });
      // people on the wall with their lanterns; Juniper stands among them
      guards8.mesh.visible = f > 19172; if (guards8.mesh.visible) { for (let i = 0; i < 8; i++) { const s = [8, 11.5, 15, 18.5, -8, -12, -16, -20][i], gone = f > BR + 60 + i * 10; guards8.put(i, ...cont.top(s), WALL_YAW + (rnd(i) - 0.5) * 0.6, 0, 0.3 + 0.2 * Math.sin(f * 0.05 + i), 0.05); if (gone) guards8.hide(i); } guards8.done(f); }
      const id = idle(f, 0), up = ss(f, 19176, 19200), call = inOut(f, 18916, 19130, 24), drop = Math.max(0, Math.sin((f - 18920) * 0.2618)); J.root.position.set(...(up < 0.5 ? atWall(JX, 7.4, siteY(7.4, 9.5), 9.5) : cont.top(7.4))); J.root.visible = f < 19136 || f > 19174; J.root.rotation.y = up < 0.5 ? WALL_YAW + Math.PI + 0.5 : WALL_YAW; let p = blendPose(id, { ...id, shL: [2.1 - 0.5 * drop, 0, 0.5], elL: 0.5, curlL: 0.1, shR: [1.7 - 0.5 * drop, 0, -0.5], elR: 0.6, curlR: 0.1, head: [-0.2, 0, 0] }, call); p = blendPose(p, { ...id, spine: [0.16, 0, 0], head: [0.24, 0, 0], shL: [0.9, 0, 0.4], elL: 0.5, shR: [0.9, 0, -0.4], elR: 0.5 }, up); J.pose(p); J.power(1); J.live(f);
      const cold = ss(f, BR, BR + 40); stage.key(atWall(JX, 0, 2, 3), 26, 0.95, "#8A9CFF", { dir: [-0.55, 0.62, -0.5], moon: 0.75, hemi: 0.5 }); stage.rig([atWall(JX, 8, 4, 12), 10 * (1 - up), PAL.lime], [atWall(JX, 0, 2.2, 9), 16 * ss(f, 19180, 19240), PAL.yellow], [atWall(JX, -9, 15, 26), atWall(JX, 0, 3, 0), lerp(120, 90, cold), "#E4DCFF"]);
      stage.film({ ao: 0.8, cover, fade: ss(f, 19750, 19764) });
    }

    // ── the two that hold ──
    if (led || hum) {
      const x0 = led ? LX : HX, t0 = led ? 19790 : 19858, hit = pulse(f, t0, 16); stage.world(f, { open: true, night: hum ? lerp(0.8, 0.5, ss(f, 19860, 19931)) : 0.86, tide: hum ? lerp(-2.6, -1.4, ss(f, 19870, 19931)) : -2.6, lit: 0.6, show: (i) => i === (led ? 1 : 3), stars: 0.8 });
      if (led) { wall.root.visible = true; set.court.visible = true; wall.update(f, { up0: 99999, bend: 0.1 * hit, lantern: () => 0, people: () => 0, flood: (i) => (i < 2 ? 0.7 : 0), rise: (q) => (q === 6 || q === 0 || q === 5 || q === 7 ? 1 : 0) }); } else { scrap.root.visible = true; scrap.root.rotation.x = 0.02 * hit * Math.sin(f * 1.3); guards8.mesh.visible = true; scrap.spots.forEach((s, i) => guards8.put(i, ...s, yaw, 0, 0.3 + 0.3 * Math.sin(f * 0.1 + i), 0.08)); guards8.hide(7); guards8.done(f); }
      const i = led ? 0 : 1, h = holds[i]; h.visible = f > t0 - 2; h.scale.setScalar(Math.max(0.001, sp(f, t0 - 2, "HEAVY_SLAM")));
      dead.forEach((q, n) => { q.mesh.visible = true; for (let m = 0; m < q.n; m++) { const g = m * 2 + n, row = Math.floor(g / 7), d = 1.6 + row * 1.2 + rnd(g * 5) * 0.5 + 1.1 * hit * Math.max(0, 1 - row / 4), s = ((g % 7) - 3) * 1.15 + (rnd(g * 3) - 0.5) * 0.7; q.put(m, ...outside(x0, d, led ? 4.15 : courtY(d) - 0.12, s), yaw + Math.PI + (rnd(g * 9) - 0.5) * 0.3, 0.6, 0.95, 0.08); } q.done(f * 1.3); });
      stage.key(outside(x0, 5, 3, 0), 22, 0.9, "#8A9CFF", { moon: 0.8, hemi: 0.5 }); stage.rig([outside(x0, 6, 8.6, 3), 16, PAL.yellow], [outside(x0, 5, 8.4, -5), 14, led ? PAL.orange : PAL.sun], [outside(x0, 17, 15, -6), outside(x0, 2, 4, 0), 34, "#FFE8D0"]); stage.film({ ao: 0.8, cover, fade: led ? 1 - ss(f, 19767, 19782) : 0 });
    }

    // ── sixty people on five boats ──
    if (pier) {
      stage.world(f, { open: true, night: 0.07, tide: -0.1, lit: 0.1, show: (i) => i < 2, lamps: [0.3, 0.3, 0, 0], time: 30000, stars: 0 }); dock.root.visible = true; dock.man.root.visible = false; dock.wrap.visible = false; dock.update(f, { on: 0, show: 0, cuff: 1 }); ref.root.visible = true;
      const END: [number, number, number][] = [[75.5, 8.6, 2.42], [83.5, 4.2, 2.9], [70.5, 15.8, 2.05], [84, 14.5, 2.62], [78.5, 22.5, 2.25]]; ref.update(f, (i) => { const [x, z, y] = END[i], t = ss(f, 19900 + i * 12, 20090 + i * 22), e = 1 - t; return { p: [Q[0] + x + 46 * e * Math.cos(y - Math.PI) * -1, -0.4 + 0.14 * Math.sin(f * 0.03 + i * 2), Q[2] + z + 40 * e * (0.6 + 0.15 * i)], yaw: y + 0.35 * e }; }, (id) => clamp01((f - W.begging + 34 - (id % 12) * 5) / 34) * (1.5 + 0.45 * rnd(id)));
      const s = sp(f, W.sixty - 5, "HEAVY_SLAM") * (1 - ss(f, 20206, 20222)); sixty.visible = f > W.sixty - 5 && s > 0.01; sixty.scale.setScalar(Math.max(0.001, s)); sixty.position.set(Q[0] + 82, Q[1] + 3.6, Q[2] + 12); sixty.lookAt(px.x, sixty.position.y, px.z);
      dock.extras.forEach((m, i) => { m.root.visible = i < 3; if (i > 2) return; m.root.position.set([66.5, 67.4, 68.6][i], deckY(60) + 0.06, [2.9, 1.3, 3.2][i] - 1.4 * (i === 1 ? 1.4 : 0)); m.root.rotation.y = 0.9 + 0.2 * i; m.pose({ spine: [0.02 * Math.sin(f / 30 + i), 0, 0], head: [0.1, 0.1 * Math.sin(f / 50 + i), 0], shL: [0.62, -0.85, 0.08], elL: 1.72, shR: [0.9, 0.72, -0.08], elR: 1.66 }); m.live(f); });
      const id = idle(f, 0), stop = inOut(f, 20060, 20400, 24); J.root.position.set(Q[0] + 69.4, Q[1] - 0.68, Q[2] + 1.0); J.root.rotation.y = 0.95; J.pose(blendPose(id, { ...id, shR: [1.5, 0, -0.1], elR: 0.16, wrR: [-1.2, 0, 0], curlR: 0, shL: [0.3, 0, 0.2], elL: 0.5, head: [0.12, 0, 0] }, stop)); J.power(1); J.live(f);
      stage.key([Q[0] + 72, 2, Q[2] + 6], 30, 2.7, "#FFB070", { dir: [0.45, 0.5, 0.5], moon: 0.9, hemi: 0.7, env: 0.66 }); stage.rig(null, null, null); stage.film({ ao: 0.6, cover });
    }

    // ── 1918 ──
    if (real) {
      stage.world(f, { open: false, night: 0, tide: 0 }); samoa.root.visible = true; const A = shipA(ss(f, 20380, 20770) * 0.98), B = shipB(ss(f, 20400, 20800) * 0.98), Cc = shipC(ss(f, 20770, 20952)); B.on = true; const c = ss(f, W.closed - 20, W.harbor + 20), one = (a: number, z: number) => clamp01(sp(f, a, "SNAPPY_POP")) * (1 - ss(f, z, z + 14));
      samoa.update(f, { ships: [A, B, { ...Cc, on: f > 20600 }], boom: c, sick: ss(f, W.infected - 12, W.infected + 14), lost: clamp01((f - W.lost2) / (21080 - W.lost2)) * 1.0 * 1.9, y: clamp01(sp(f, W.y1918 - 8, "HEAVY_SLAM")) * (1 - ss(f, 20424, 20440)), names: [one(W.american - 6, 20744), one(W.western - 6, 21200)], tags: [one(W.lostNo - 4, 20744), one(W.fifth - 10, 21200)], cam: px });
      stage.key([SAMOA[0] + (f < 20440 ? 0 : f < 20790 ? -74 : 74), SAMOA[1] + 4, SAMOA[2] + 14], f < 20440 ? 150 : f < 20470 || (f > 20742 && f < 20830) ? 130 : 62, 2.5, "#FFF0D0", { dir: [0.45, 0.62, 0.64], moon: 0, hemi: 0.95, env: 0.75 }); stage.rig(null, null, null); stage.film({ ao: 1.4, cover, vignette: 0.4, exposure: 0.98 });
    }
  };
  void v;
  return { scene, camera, lens, update, late: () => {}, set: { ...set, cont, refugees: ref, scrap, dead8: dead, guards8, samoa, tideV, moon8: moon } };
}
