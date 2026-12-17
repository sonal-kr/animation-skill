/**
 * Part 15 (global frames 37716–40100):
 *   the humans give the order on DAY 1: nobody dies → Cinder's thousand lie down in one wave, its tank stays almost full → the sun comes back
 *   → the ship home, 300 free seats: 122 leave the humans, 72 Juniper, 72 Cinder, and the twenty cases ride the belt → twelve tickets refused through the glass
 *   → Ledger's gate: three people leave; the rest are IN DEBT or PAID TOO WELL.
 */
import * as THREE from "three";
import { AI, PAL } from "../palette";
import type { World } from "../three/engine";
import { clamp01, inOut, lerp, pulse, sp, ss, track, wob, type Key } from "../three/anim";
import { col, label, matte, mixc, paint } from "../three/mats";
import { blendPose, type Pose } from "../three/robot";
import { heightAt } from "../three/exterior";
import { Transit } from "../three/signal";
import { LandingKit } from "../three/arrival";
import { Belt, LastGate, Stream, Tickets } from "../three/goodbye";
import { text3 } from "../three/text3d";
import { lightBudget } from "../three/lights";
import { createPart14 } from "../part14/world";
import { W15 as W } from "../cues";

type V3 = [number, number, number];
const gy = (x: number, z: number) => heightAt(x, z);
const HAND = 37772, PX = 111, SHIP: V3 = [29, 0, -84], SH = 4.6, BELT: V3 = [20.4, 0, -78.4], SUN = 38482;
const k = (f: number, p: V3, l: V3, fov: number): Key => ({ f, v: [...p, ...l, fov] });
const KEYS: Key[] = [
  k(37716, [42.6, 5.6, -79.4], [38.8, 4.8, -108], 51), k(37726, [44.6, 6.0, -78.6], [44, 4.8, -107], 51), k(37794, [108.6, 4.0, -84.6], [PX, 4.4, -104], 49), k(37930, [110.2, 3.7, -86.4], [PX, 4.6, -104], 48), k(38030, [110.8, 3.6, -87.2], [PX, 4.8, -104], 48),
  k(38098, [2, 11.4, -56], [0, 4.6, -93], 51), k(38236, [0, 9.4, -60.5], [0, 3.8, -92], 49), k(38300, [20.6, 4.8, -82], [28.6, 6.0, -106], 54), k(38452, [21.4, 4.4, -84], [29.0, 6.2, -106], 53),
  k(38508, [22, 6.2, -74], [18, 30, -130], 55), k(38546, [25, 12, -52], [22, 19, -118], 55), k(38606, [29, 19.5, -34], [29, 8.2, -90], 55), k(38780, [29, 17.6, -37], [29, 8.6, -92], 54), k(39170, [29, 15.6, -39.6], [29, 8.8, -94], 54),
  k(39212, [19.4, 4.0, -68.2], [20.4, 2.0, -78.4], 47), k(39330, [20.4, 3.5, -69.2], [20.8, 2.0, -78.4], 46), k(39456, [21.6, 3.3, -69.8], [21.8, 2.1, -78.6], 46),
  k(39484, [37.4, 6.4, -67.5], [39.6, 3.0, -92], 48), k(39516, [42.8, 4.2, -82.8], [43, 2.7, -99], 48), k(39690, [43.2, 3.4, -85.4], [43, 2.5, -99], 47), k(39746, [56.6, 5.0, -78.6], [57, 3.7, -97], 51), k(39860, [57.0, 4.5, -80.0], [57, 3.7, -97], 50), k(40100, [57.2, 4.2, -80.8], [57, 3.7, -97], 50),
];

export function createPart15(renderer: THREE.WebGLRenderer, env: THREE.Texture) {
  const p14 = createPart14(renderer, env), { p13, p12, p11, p10, p9, p8, p7, p6, p5, reg, storm, nobody } = p14, { podium } = p11, { V, bots, idle, put } = p5, scene = p5.valleyScene, camera = p5.cam5, lens = p5.lens5, world: World = { scene, camera, lens, update: () => undefined };
  const ship = new Transit(), gear = new LandingKit(SH), belt = new Belt(), gate = new LastGate(); ship.root.add(gear.root); ship.agent.root.visible = false; ship.root.position.set(SHIP[0], gy(SHIP[0], SHIP[2]) + SH, SHIP[2]); belt.root.position.set(BELT[0], gy(BELT[0], BELT[2]), BELT[2]); gate.root.position.set(57, gy(57, -98), -98); scene.add(ship.root, belt.root, gate.root);
  const S = (n: number, x: number, tint: string, end: number) => new Stream(n, [[x, 0, -124], [x + (29 - x) * 0.3, 0, -113], [x + (29 - x) * 0.72, 0, -101], [end, 0, -87.5]], tint, gy), streams = [S(122, 110, PAL.cyan, 33), S(72, -52, PAL.green, 25), S(72, 2, PAL.pink, 27.5)]; streams.forEach((s) => scene.add(s.root));
  const big = (t: string, size: number, c: string, e = 0.42) => { const m = text3(t, size, matte(c, { emissive: col(c, e), roughness: 0.8 }), paint("#3A0E9E", { roughness: 0.35 })); m.castShadow = true; scene.add(m); return m; };
  const day1 = big("DAY 1", 1.9, PAL.white), full = big("ALMOST FULL", 1.45, PAL.white, 0.5), seats = big("300 FREE SEATS", 3.6, PAL.yellow), nums = [big("122", 6.2, PAL.white), big("72", 6.2, PAL.white), big("72", 6.2, PAL.white)], three = big("3", 2.5, PAL.white, 0.5), names = [["LEAVE THE HUMANS", PAL.white], ["LEAVE JUNIPER", PAL.white], ["LEAVE CINDER", PAL.white]].map(([t, c]) => { const l = label(t, 2.0, c, 1.2, 900, 8); scene.add(l); return l; }), NX = [65, -7, 29], asleep = label("ASLEEP", 1.5, PAL.white, 1.15, 900, 10); scene.add(asleep);
  [seats, ...nums].forEach((m) => (m.castShadow = false)); const tickets = new Tickets((i) => [43 - 4.55 + (i % 6) * 1.82, 1.75 + (i < 6 ? 1.06 : 0), -95.75]); scene.add(tickets.root);
  const spot = new THREE.SpotLight("#FFE9DC", 0, 46, 0.75, 0.85, 1.2); scene.add(spot, spot.target); const look = new THREE.Vector3(), budget = lightBudget(scene), aim = (p: V3, t: V3, i: number) => { spot.position.set(...p); spot.target.position.set(...t); spot.intensity = i; };

  world.update = (f: number) => {
    if (f < HAND) p14.update(f); else { p6.hideAll6(); p7.hideAll7(); p8.hideAll8(); p9.hideAll9(); p10.hideAll10(); p11.hideAll11(); p12.hideAll12(); p13.hideAll13(); p14.hideAll14(); p6.council.root.visible = false; p7.mine.root.visible = false; p6.shell.visible = true; Object.values(bots).forEach((b) => (b.root.visible = false)); }
    spot.intensity = 0; world.scene = scene; world.camera = camera; world.lens = lens; lens.exposure = 1.07 * (1 + 0.22 * pulse(f, 38512, 24)); const wide = f > 38524 && f < 39190, v = track(KEYS, f), h = wide ? 0.08 : 0.026, gust = 0.012 * (1 - ss(f, SUN, 38540)), shake = pulse(f, 38234, 10) * 0.04 + [W.n122, W.n72a, W.n72b].reduce((a, x) => a + pulse(f, x + 4, 9) * 0.16, 0) + pulse(f, W.three + 4, 9) * 0.05;
    camera.position.set(v[0] + wob(f, 1, 260) * h + gust * Math.sin(f * 0.9), v[1] + wob(f, 2, 310) * h + Math.sin(f * 1.9) * (shake + gust), v[2]); look.set(v[3] + wob(f, 3, 280) * h, v[4] + wob(f, 4, 330) * h, v[5]); camera.up.set(0, 1, 0); camera.lookAt(look); camera.rotateZ(-0.05 * inOut(f, 37728, 37780, 24) + 0.05 * inOut(f, 38036, 38086, 24) - 0.04 * inOut(f, 39176, 39206, 18) - 0.04 * inOut(f, 39462, 39500, 18)); camera.fov = v[6]; camera.updateProjectionMatrix();
    const F = track([{ f: 37716, v: [27, 0.04] }, { f: 37794, v: [20, 0.05] }, { f: 38030, v: [17, 0.06] }, { f: 38098, v: [34, 0.04] }, { f: 38236, v: [32, 0.04] }, { f: 38300, v: [22, 0.05] }, { f: 38452, v: [19, 0.05] }, { f: 38546, v: [80, 0.02] }, { f: 38606, v: [56, 0.03] }, { f: 39170, v: [52, 0.03] }, { f: 39212, v: [10, 0.07] }, { f: 39456, v: [8.6, 0.08] }, { f: 39484, v: [26, 0.04] }, { f: 39516, v: [13.4, 0.06] }, { f: 39690, v: [11, 0.07] }, { f: 39746, v: [15, 0.05] }, { f: 40100, v: [13.4, 0.06] }], f); lens.focus = F[0]; lens.aperture = F[1];
    const s = 1 - ss(f, SUN + 6, 38586), lift = ss(f, SUN - 10, 38536), night = lerp(0.1, 0.86, 1 - ss(f, SUN, 38570)), at: V3 = f < 37760 ? [40, 0, -105] : f < 38056 ? [PX, 0, -98] : f < 38266 ? [0, 0, -82] : f < 38530 ? [23, 0, -100] : f < 39192 ? [29, 0, -98] : f < 39480 ? [21, 0, -78] : f < 39712 ? [43, 0, -97] : [57, 0, -95]; V.light(f, night, camera.position, look, at, wide ? 66 : f > 38056 && f < 38266 ? 30 : 18);
    V.fog.density = lerp(0.0032, f > 38056 && f < 38266 ? 0.0078 : 0.0108, s); if (s > 0) { V.fog.color.lerp(mixc(PAL.magenta, PAL.purple, 0.7).multiplyScalar(0.11 + 0.3 * lift), s); V.sun.intensity *= lerp(1, 0.09 + 0.6 * lift, s); V.hemi.intensity *= lerp(1, 0.75, s); } V.sky.mesh.visible = s < 0.999; storm.update(f, s, lerp(0.17, 1.05, lift), lerp(0.015, 1.25, lift), [-0.08, 0.43, -0.9], camera.position, look, 0.62 * (1 - lift));
    const on = ss(f, 38500, 38580); V.colonies.forEach((c, i) => c.life(lerp([0.13, lerp(0.13, 0.05, ss(f, 38150, 38240)), 0.6][i], 1, on), f, [AI.juniper.main, AI.cinder.main, AI.ledger.main][i])); p6.humans.root.visible = f > 37740 && (f < 38090 || wide); if (p6.humans.root.visible) p6.humans.life(lerp(0.34, 1, on), f, PAL.cyan);

    // ── the humans: day one ──
    const hv = f > 37740 && f < 38090; if (hv) { podium.root.visible = true; podium.update(f, { lit: 1, speak: inOut(f, W.learned, W.early + 24, 16), order: clamp01(sp(f, W.ration - 12, "SNAPPY_POP")), short: 0, grief: 0 }); aim([104, 11, -88], [PX, 2, -102], 46); } { const a = sp(f, W.ration - 4, "HEAVY_SLAM"), o = ss(f, W.nobody - 16, W.nobody), b = sp(f, W.nobody - 2, "HEAVY_SLAM"); day1.visible = hv && f > W.ration - 6 && o < 1; day1.position.set(PX, 8.3 + (1 - a) * 6 + o * 8, -105.4); if (f >= HAND) { nobody.visible = hv && f > W.nobody - 4; nobody.position.set(PX, 8.3 + (1 - b) * 6, -105.4); } }

    // ── a thousand asleep ──
    const cv = f > 38040 && f < 38300; reg.root.visible = cv; if (cv) { const down = ss(f, W.wristbands - 4, W.sleep + 16); reg.update(f, { lit: lerp(0.8, 0.25, down), arms: 0, band: [1, 1, 1, 1, 1], beat: 1, gate: 1, lock: 1, pod: Array.from({ length: 9 }, () => 1), calm: 1 }); p7.throng.update(f, 1, 1, ss(f, W.wristbands + 2, W.sleep + 18)); p7.eye.visible = true; const C = bots.cinder; put(C, 0, -96.9, 0, 2.15); C.root.position.y = 0.12 + 6.5; let p: Pose = idle(f, 2, 0.6); p = blendPose(p, { ...p, shL: [1.3, 0, 0.9], elL: 0.35, wrL: [0, -1.2, 0], curlL: 0.05, shR: [1.3, 0, -0.9], elR: 0.35, wrR: [0, 1.2, 0], curlR: 0.05, head: [0.2, 0, 0] }, 1); p = blendPose(p, { ...p, shL: [0.55, 0, 0.6], shR: [0.55, 0, -0.6], head: [0.28, 0, 0] }, down); C.pose(p); C.power(1); C.live(f, { blink: false }); aim([0, 16, -70], [0, 4, -97], 60 * (1 - 0.5 * down)); } { const q = clamp01(sp(f, W.sleep - 6, "SNAPPY_POP")) * (1 - ss(f, 38258, 38274)); asleep.visible = q > 0.01; asleep.position.set(0, 15.0, -98); asleep.scale.setScalar(Math.max(0.001, q * 1.4)); }
    const tk = p6.tank, tv = f > 38230 && f < 38612, sink = ss(f, 38552, 38604); if (f >= HAND) { tk.root.visible = tv; tk.root.position.set(25, gy(25, -108) - 0.1 - 18 * sink, -108); if (tv) tk.update(f, 0.93, 0, 0.4); } { const a = sp(f, W.almost - 4, "HEAVY_SLAM"), o = ss(f, 38474, 38492); full.visible = f > W.almost - 6 && o < 1; full.position.set(38.4, 7.6 + (1 - a) * 7 + o * 8, -104); if (f > 38262 && f < 38500) aim([12, 10, -86], [24, 4, -106], 34 * (1 - lift)); }

    // ── three hundred free seats ──
    const sv = f > 38540 && f < 39500; ship.root.visible = sv; if (sv) { ship.update(f, 1, 1e6, 0); ship.engines(0); gear.update(f, 0, 0, 999); ship.seats(Math.round(lerp(0, 100, ss(f, 38990, 39300)))); ship.agent.root.visible = false; }
    { const a = sp(f, W.n300 - 5, "HEAVY_SLAM"), o = ss(f, 38788, 38808); seats.visible = f > W.n300 - 7 && o < 1; seats.position.set(29, 13.4 + (1 - a) * 12 + o * 22, -84); }
    streams.forEach((s2, i) => { const st = [38742, 38900, 39020][i], t = [W.n122, W.n72a, W.n72b][i], vis = wide && f > st; s2.root.visible = vis; if (vis) s2.update(f, (f - st) * 0.4, 2.1); const a = sp(f, t - 5, "HEAVY_SLAM"), q = clamp01(sp(f, [W.leave1, W.juniper - 12, W.cinder - 12][i] - 4, "SNAPPY_POP")); nums[i].visible = wide && f > t - 7; nums[i].position.set(NX[i], [10.4, 10.4, 17.4][i] + (1 - a) * 18, [-100, -100, -112][i]); names[i].visible = wide && q > 0.01; names[i].position.set(NX[i], [5.4, 5.4, 12.2][i], [-99, -99, -111][i]); names[i].scale.setScalar(Math.max(0.001, q)); });

    // ── luggage ──
    const bv = f > 38540 && f < 39500; belt.root.visible = bv; if (bv) belt.update(f, 39060); if (f > 39150 && f < 39480) { const C = bots.cinder; put(C, 15.6, -76.0, 0.6, 1.25); let p: Pose = idle(f, 2, 0.6); p = blendPose(p, { ...p, shL: [0.95, 0, 0.75], elL: 0.5, wrL: [0, 1.3, 0], curlL: 0.05, shR: [-0.3, 0, -0.26], elR: 0.55, head: [0.1, 0.45, 0] }, ss(f, 39180, 39210)); p = blendPose(p, { ...p, shR: [2.5 + 0.1 * Math.sin(f / 7), 0, -0.35 + 0.28 * Math.sin(f / 7)], elR: 0.35, curlR: 0.05, shL: [-0.3, 0, 0.26], elL: 0.55, head: [-0.06, 0.4, 0] }, inOut(f, W.sends + 10, 39460, 16)); C.pose(p); C.power(1); C.live(f, { blink: false }); }

    // ── twelve who stay ──
    const mv = f > 39440 && f < 39770; p8.mod.root.visible = mv; if (mv) { p8.mod.update(f, { slam: 38000, air: 1, gone: 1 }); p8.twelve.forEach((c, i) => { c.root.visible = true; const no = ss(f, W.refuse - 6 + (i % 5) * 3, W.refuse + 10 + (i % 5) * 3), up = ss(f, W.offered - 10 + i, W.offered + 14 + i), b = Math.sin(f / 21 + i * 1.7), sh = no * Math.sin(f / 5.5 + i) * (1 - ss(f, 39700, 39730)); c.root.position.set(43 - 4.55 + (i % 6) * 1.82, 0.49, -99 + (i < 6 ? -0.5 : 1.25)); c.root.rotation.y = (i % 3 - 1) * 0.12; c.pose({ spine: [0.3 * (1 - up) + 0.02 * b, 0, 0], head: [0.2 * (1 - up), 0.4 * sh, 0], shL: [lerp(1.03, 0.85, up), lerp(0.25, -0.62, up), 0.1], elL: lerp(1.05, 1.75, up), shR: [lerp(1.03, 0.85, up), lerp(-0.25, 0.62, up), -0.1], elR: lerp(1.05, 1.75, up), legL: 1.95 * (1 - up), knL: 1.75 * (1 - up), legR: 1.95 * (1 - up), knR: 1.75 * (1 - up), y: -0.66 * (1 - up) }); c.live(f); c.puff(-1); }); tickets.root.visible = true; tickets.update(f, W.offered - 6, W.refuse - 2); } else tickets.root.visible = false;

    // ── three ──
    const gv = f > 39690; gate.root.visible = gv; if (gv) { gate.update(f, { lit: 1, go: 39716, debt: ss(f, W.debt - 24, W.arent + 20), paid: W.everyone - 6 }); const L = bots.ledger; put(L, 59.0, -91.8, -0.2, 1.1); let p: Pose = idle(f, 1); p = blendPose(p, { ...p, shR: [0.3, 0, -0.2], elR: 0.5, shL: [1.2, 0, 0.5], elL: 0.35, wrL: [0, 1.2, 0], curlL: 0.1, head: [0, 0.3, 0] }, inOut(f, 39730, 39850, 16)); p = blendPose(p, { ...p, shR: [1.5, 0, -0.5], elR: 0.2, wrR: [0, -1.2, 0], curlR: 0.1, head: [0, -0.4, 0] }, inOut(f, W.workers, W.go + 14, 16)); p = blendPose(p, { ...p, shL: [0.6, 0, 0.65], elL: 1.1, wrL: [0, 1.4, 0], curlL: 0.05, shR: [0.6, 0, -0.65], elR: 1.1, wrR: [0, -1.4, 0], curlR: 0.05, head: [0.02, 0, 0.1] }, ss(f, W.paid - 10, W.paid + 10)); L.pose(p); L.power(1); L.live(f); const a = sp(f, W.three - 4, "HEAVY_SLAM"); three.visible = f > W.three - 6; three.position.set(57, 7.6 + (1 - a) * 7, -98); } else three.visible = false;
    budget();
  };
  return Object.assign(world, { p14, p13, p12, p11, p10, p9, p8, p7, p6, p5, reg, storm, ship, gate, hideAll15: () => { [ship.root, belt.root, gate.root, day1, full, seats, three, asleep, tickets.root, ...nums, ...names].forEach((o) => (o.visible = false)); streams.forEach((s) => (s.root.visible = false)); p8.mod.root.visible = false; p8.twelve.forEach((c) => (c.root.visible = false)); spot.intensity = 0; } });
}
