/**
 * Part 10 (global frames 24680–27560): the storm.
 *   the sleeping rover → through the dust → a desert-sized die before the wall of dust (25 %, roll 13): it swallows everything → 100 DAYS, the sun goes out
 *   → solar field −90 %, four columns of air below half → Cinder's wall of batteries → Juniper's batteries (50 %, roll 59, remember that), a warm room, nobody lost
 *   → Ledger lends air against wages (60 %, roll 8): more machines → and its batteries (50 %, roll 77) go dark.
 */
import * as THREE from "three";
import { AI, PAL } from "../palette";
import type { World } from "../three/engine";
import { clamp01, inOut, lerp, pulse, rnd, sp, ss, track, wob, type Key } from "../three/anim";
import { col, glow, group, label, matte, mesh, mixc, paint, rbox } from "../three/mats";
import { blendPose, type Pose } from "../three/robot";
import { Colonist, EXTRAS } from "../three/colonist";
import { heightAt } from "../three/exterior";
import { outcome, RollKit, type Roll } from "../three/rollkit";
import { Bank, Spider } from "../three/works";
import { AirColumn, BatteryWall, LoanDesk, Shelter, SolarField } from "../three/power";
import { StormValley } from "../three/storm";
import { text3, textGeo } from "../three/text3d";
import { lightBudget } from "../three/lights";
import { createPart9 } from "../part9/world";
import { W10 as W } from "../cues";

type V3 = [number, number, number];
const gy = (x: number, z: number) => heightAt(x, z);
const IN = 24704, HIT = 25036, JF = W.n59 + 10, LF = W.n77 + 10;
const k = (f: number, p: V3, l: V3, fov: number): Key => ({ f, v: [...p, ...l, fov] });
const KF: Key[] = [k(24540, [2.6, 1.5, 4.6], [0.15, 1.3, 0.1], 38), k(24680, [1.5, 1.45, 3.75], [0.05, 1.42, 0.2], 36), k(24706, [1.1, 1.5, 3.2], [0.0, 1.5, 0.3], 36)];
const KV: Key[] = [
  k(24700, [29, 17, -22], [29, 14, -118], 55), k(24800, [28, 13.5, -30], [28, 10.5, -100], 53), k(24914, [26, 12.5, -32], [25, 10, -98], 53), k(24990, [16, 11, -36], [11, 9.6, -92], 52), k(25036, [14, 9.5, -42], [8, 11, -96], 53),
  k(25064, [5, 4.6, -62], [-6, 29, -150], 52), k(25214, [3, 4.0, -65], [-5.6, 28, -150], 51),
  k(25272, [-13.2, 5.0, -78.6], [-14, 3.0, -98], 50), k(25378, [-15, 4.6, -80.4], [-14, 3.5, -98], 49), k(25428, [27, 17, -10], [27.5, 18, -118], 56), k(25556, [27.5, 15.5, -15], [27.5, 17.5, -118], 55),
  k(25624, [3.4, 5.4, -80], [6.4, 3.8, -102], 49), k(25716, [2.0, 3.0, -86.5], [7.0, 4.2, -102], 49), k(25850, [6.6, 3.0, -86.8], [8.0, 4.4, -102], 48), k(25986, [9.6, 4.2, -85.4], [8.4, 4.2, -102], 47),
  k(26056, [-43.4, 4.0, -82.4], [-45, 2.5, -97], 48), k(26150, [-42.6, 4.5, -80.8], [-43.2, 2.3, -93], 48), k(26300, [-42.2, 4.3, -81.6], [-42.8, 2.2, -93], 47), k(26346, [-43.4, 3.7, -84.6], [-45.4, 2.9, -97], 46), k(26398, [-43.2, 3.6, -85.2], [-45.6, 3.1, -97], 45),
  k(26462, [-27.4, 4.0, -84.6], [-27, 2.6, -99], 47), k(26600, [-26.6, 3.4, -88.4], [-27, 2.4, -99.4], 47), k(26696, [-26.4, 3.5, -89.0], [-27, 3.0, -99.6], 48),
  k(26772, [52, 5.0, -82], [57, 2.8, -101], 48), k(26870, [55.2, 3.4, -87.4], [57.4, 2.2, -101], 47), k(27010, [57.4, 3.2, -88.2], [57.8, 2.1, -101], 46), k(27064, [57.6, 4.0, -84.6], [57.8, 4.0, -104], 48), k(27150, [57.8, 4.4, -82.8], [57.8, 3.9, -104], 48), k(27206, [57.2, 5.6, -79.6], [57.0, 2.5, -92], 49), k(27296, [56.8, 5.4, -80.2], [56.6, 2.4, -92], 48),
  k(27384, [41.8, 5.4, -79.8], [41.4, 2.6, -93], 49), k(27496, [41.6, 5.2, -80.6], [41.2, 2.7, -93], 48), k(27560, [40.6, 3.9, -85.8], [39.9, 3.0, -97], 47),
];

export function createPart10(renderer: THREE.WebGLRenderer, env: THREE.Texture) {
  const p9 = createPart9(renderer, env), { p8, p7, p6, p5, wall, veil, flat } = p9, { reg } = p8, { V, bots, idle, put } = p5, scene = p5.valleyScene, camera = p5.cam5, lens = p5.lens5, world: World = { scene, camera, lens, update: () => undefined };
  const storm = new StormValley(), solar = new SolarField(), cols = [AI.juniper.main, AI.cinder.main, AI.ledger.main, PAL.cyan].map((c) => new AirColumn(c)), CX = [-58, 0, 58, 112], halves = CX.map(() => label("HALF", 3.4, PAL.white, 1.1, 900, 8)); solar.root.position.set(-14, gy(-14, -98), -98); cols.forEach((c, i) => { c.root.position.set(CX[i], 0.4, -121); scene.add(c.root, halves[i]); }); scene.add(storm.root, solar.root);
  const cw = new BatteryWall(12, 6, PAL.pink), jw = new BatteryWall(4, 3, PAL.green), lw = new BatteryWall(7, 4, PAL.orange), shelter = new Shelter(), desk = new LoanDesk(); cw.root.position.set(8, gy(8, -102), -102); jw.root.position.set(-46.4, gy(-46, -98), -98.4); jw.root.rotation.y = 0.1; lw.root.position.set(39.6, gy(39, -100), -100); shelter.root.position.set(-27, gy(-27, -99), -99); desk.root.position.set(57.5, gy(57, -101), -101); scene.add(cw.root, jw.root, lw.root, shelter.root, desk.root);
  const spiders = Array.from({ length: 7 }, () => { const s = new Spider(); s.root.scale.setScalar(1.15); scene.add(s.root); return s; }), racks = [0, 1, 2].map((i) => { const b = new Bank(PAL.orange); b.root.position.set(57.8, gy(58, -114) + i * 3.7, -114 - i * 0.6); scene.add(b.root); return b; });
  const crew = [2, 8, 4, 1, 9, 6].map((e, i) => { const c = new Colonist({ ...EXTRAS[e], hair: "helmet", trim: i < 3 ? PAL.lime : PAL.orange }, i + 280); c.root.scale.setScalar(1.12); scene.add(c.root); return c; });
  const R = (at: V3, scale: number, odds: number, n: number, verdict: string, color: string, t: [number, number, number, number, number], aside = 0): Roll => ({ aside, at, scale, odds, n, verdict, color, show: t[0], oddsAt: t[1], rollAt: t[2], land: t[3], hide: t[4] });
  const kit = new RollKit([
    R([29, gy(29, -82) - 0.3, -82], 6.6, 25, 13, "STORM", PAL.white, [24722, W.o25 - 4, W.roll1 - 26, W.n13 + 4, 25050], 1.4),
    R([-39.6, gy(-39.6, -91.3), -91.3], 0.62, 50, 59, "IT FAILS", PAL.orange, [26140, W.o50 - 4, W.roll2 - 28, W.n59 + 4, 26346], -1.5),
    R([57.0, gy(57, -89.8), -89.8], 0.62, 60, 8, "HUGE WIN", outcome(60, 8), [27166, 27182, W.roll3 - 26, W.n8 + 2, 27330]),
    R([41.6, gy(41.6, -90.2), -90.2], 0.62, 50, 77, "IT FAILS", PAL.orange, [27376, 27392, W.roll4 - 28, W.n77 + 4, 27534]),
  ], [25, 50, 60]); scene.add(kit.root);
  const big = (t: string, size: number, c: string, e = 0.32) => { const m = text3(t, size, matte(c, { emissive: col(c, e), roughness: 0.8 }), paint("#3A0E9E", { roughness: 0.35 })); scene.add(m); return m; };
  const daysT = big("DAYS", 6, PAL.white, 0.5), m90 = big("-90%", 3.6, PAL.magenta, 0.5), dF = matte(PAL.yellow, { emissive: col(PAL.yellow, 0.5), roughness: 0.8 }), dS = paint("#3A0E9E"), digits = [0, 1, 2].map(() => { const g = new THREE.Group(); for (let d = 0; d < 10; d++) g.add(new THREE.Mesh(textGeo(String(d), 6, 0.24).geo, [dF, dS])); scene.add(g); return g; });
  // a pin in the story: remember this one
  const pin = group(mesh(new THREE.SphereGeometry(0.42, 30, 22), glow(PAL.magenta, 1.5)), mesh(new THREE.ConeGeometry(0.3, 0.9, 26), glow(PAL.magenta, 1.2), [0, -0.62, 0], [Math.PI, 0, 0]), mesh(new THREE.SphereGeometry(0.17, 20, 14), glow(PAL.white, 1.4), [0, 0.02, 0.32])), pinL = label("REMEMBER THIS", 0.52, PAL.white, 1.15, 900, 5), pinB = mesh(rbox(5.0, 0.86, 0.08, 0.16), glow("#5A0070", 1)); scene.add(pin, pinL, pinB);
  const spot = new THREE.SpotLight("#FFE9DC", 0, 40, 0.75, 0.85, 1.2); scene.add(spot, spot.target); const look = new THREE.Vector3(), budget = lightBudget(scene);
  const aim = (p: V3, t: V3, i: number) => { spot.position.set(...p); spot.target.position.set(...t); spot.intensity = i; };

  world.update = (f: number) => {
    const rover = f < IN, v = track(rover ? KF : KV, f), h = rover ? 0.012 : f < 25050 || (f > 25400 && f < 25580) ? 0.1 : 0.024, gust = f > HIT ? 0.012 : 0;
    const shake = pulse(f, W.n13 + 6, 10) * 0.35 + 0.25 * inOut(f, 25004, 25040, 14) + pulse(f, W.n90 + 2, 9) * 0.07 + pulse(f, JF, 9) * 0.06 + pulse(f, LF, 10) * 0.08;
    camera.position.set(v[0] + wob(f, 1, 260) * h + gust * Math.sin(f * 0.9), v[1] + wob(f, 2, 310) * h + Math.sin(f * 1.9) * (shake + gust), v[2]); look.set(v[3] + wob(f, 3, 280) * h, v[4] + wob(f, 4, 330) * h, v[5]); camera.up.set(0, 1, 0); camera.lookAt(look); camera.rotateZ(0.04 * inOut(f, 25030, 25080, 20) - 0.05 * inOut(f, 25390, 25420, 22) + 0.05 * inOut(f, 25990, 26040, 24) - 0.05 * inOut(f, 26704, 26756, 24)); camera.fov = v[6]; camera.updateProjectionMatrix();
    veil.update(f, Math.max(ss(f, 24682, 24702) * (1 - ss(f, 24708, 24750)), ss(f, 25006, HIT - 2) * (1 - ss(f, HIT + 6, 25092))), f < 24704 ? lerp(0.45, 0.8, ss(f, 24682, 24702)) : f < 25000 ? 0.8 : lerp(1, 0.7, ss(f, HIT, 25080)));
    lens.exposure = 1.07; world.camera = camera; world.lens = lens;
    const F = track(rover ? [{ f: 24540, v: [5, 0.1] }, { f: 24680, v: [3.7, 0.13] }] : [{ f: 24700, v: [70, 0.02] }, { f: 24914, v: [54, 0.03] }, { f: 25036, v: [46, 0.03] }, { f: 25064, v: [70, 0.03] }, { f: 25214, v: [70, 0.03] }, { f: 25272, v: [18, 0.06] }, { f: 25378, v: [16, 0.06] }, { f: 25428, v: [96, 0.02] }, { f: 25556, v: [94, 0.02] }, { f: 25624, v: [20, 0.05] }, { f: 25716, v: [13, 0.07] }, { f: 25986, v: [16, 0.06] }, { f: 26056, v: [15, 0.06] }, { f: 26150, v: [11, 0.06] }, { f: 26300, v: [10.4, 0.07] }, { f: 26346, v: [13, 0.06] }, { f: 26462, v: [14, 0.06] }, { f: 26696, v: [10.6, 0.08] }, { f: 26772, v: [18, 0.05] }, { f: 26870, v: [12.6, 0.07] }, { f: 27010, v: [11.4, 0.07] }, { f: 27064, v: [18, 0.05] }, { f: 27206, v: [11.6, 0.06] }, { f: 27296, v: [10.8, 0.06] }, { f: 27384, v: [11.4, 0.06] }, { f: 27490, v: [10.6, 0.06] }, { f: 27560, v: [12.4, 0.06] }], f); lens.focus = F[0]; lens.aperture = F[1];
    if (rover) { world.scene = flat.scene; flat.update(f, { day: 0.03, wind: 0.45 + 0.4 * ss(f, 24680, 24700), dust: 1, awake: 0, led: 0 }); return; }

    world.scene = scene; p6.hideAll6(); p7.hideAll7(); p8.hideAll8(); p9.hideAll9(); p6.council.root.visible = false; reg.root.visible = p7.mine.root.visible = false; p6.shell.visible = true; Object.values(bots).forEach((b) => (b.root.visible = false));
    const s = ss(f, HIT - 8, HIT + 6), gone = ss(f, 25082, 25200), wide = f > 25384 && f < 25590, lum = s ? lerp(0.95, 0.34, gone) + 0.1 * ss(f, 25380, 25440) : 1, night = f < HIT ? 0.45 : lerp(0.3, 0.72, gone);
    const at: V3 = f < HIT ? [20, 0, -88] : f < 25240 ? [0, 0, -100] : f < 25400 ? [-14, 0, -97] : f < 25590 ? [29, 0, -112] : f < 26000 ? [7, 0, -99] : f < 26424 ? [-43, 0, -95] : f < 26730 ? [-27, 0, -98] : f < 27345 ? [57, 0, -98] : [42, 0, -96]; V.light(f, night, camera.position, look, at, f < HIT || wide ? 70 : 17);
    if (s > 0) { V.fog.density = lerp(0.0032, wide ? 0.0062 : f < 25240 ? 0.0085 : 0.0125, s); V.fog.color.copy(mixc(PAL.magenta, PAL.purple, lerp(0.25, 0.55, gone)).multiplyScalar(lerp(0.5, 0.15, gone))); V.sun.intensity *= lerp(1, lerp(0.75, 0.16, gone), s); V.sky.mesh.visible = f < HIT + 6; } else V.sky.mesh.visible = true;
    storm.update(f, s, lum, lerp(1.15, 0.1, gone), [-0.13, 0.43, -0.9], camera.position, look, f < 25240 ? 0.8 : lerp(0.62, 0.16, inOut(f, 26400, 26730, 20))); const lf = s ? lerp(1, 0.5, gone) : 1; V.colonies.forEach((c, i) => c.life(lf * (i === 2 && f > 26780 ? 0.9 : 1), f, [AI.juniper.main, AI.cinder.main, AI.ledger.main][i])); p6.humans.root.visible = f < HIT + 20 || wide; if (p6.humans.root.visible) p6.humans.life(lf, f, PAL.cyan);
    wall.update(f, f < HIT + 8 ? 1 : 0, lerp(-175, -36, ss(f, W.n13 + 22, HIT))); kit.update(f); spot.intensity = 0;

    // ── one hundred days ──
    { const n = Math.max(1, Math.round(lerp(1, 100, ss(f, 25052, 25104)))), str = String(n).padStart(3, " "), o = ss(f, 25206, 25232), vis = f > 25040 && o < 1; digits.forEach((g, i) => { const ch = str[i]; g.visible = vis && ch !== " "; g.children.forEach((d, j) => (d.visible = ch === String(j))); g.position.set(-23.6 + i * 5.0, 13.2 - o * 22, -114); g.rotation.x = 0.1; }); const a = sp(f, W.days - 4, "HEAVY_SLAM"); daysT.visible = vis && f > W.days - 6; daysT.position.set(1.4, 13.2 + (1 - a) * 26 - o * 22, -114); daysT.rotation.x = 0.1; }
    solar.root.visible = f > 25206 && f < 25440; if (solar.root.visible) { solar.update(f, ss(f, W.drops - 14, W.n90 + 14)); aim([-8, 11, -84], [-14, 0, -98], 46 * (1 - 0.55 * ss(f, W.drops, W.n90))); }
    { const a = sp(f, W.n90 - 4, "HEAVY_SLAM"), o = ss(f, 25384, 25404), q = pulse(f, W.n90 + 5, 8) * Math.sin((f - W.n90) * 0.6); m90.visible = f > W.n90 - 6 && o < 1; m90.position.set(-14, 7.3 + (1 - a) * 8 + o * 10, -103); m90.scale.set(1 + q * 0.1, 1 - q * 0.15, 1); }
    cols.forEach((c, i) => { const q = clamp01(sp(f, 25404 + i * 6, "HEAVY_SLAM")) * (1 - ss(f, 25566 + i * 3, 25586 + i * 3)), lv = lerp(0.96, [0.43, 0.46, 0.41, 0.44][i], ss(f, W.less - 22 + i * 4, W.half + 6 + i * 4)); c.update(q * 1.75, lv + 0.006 * Math.sin(f / 9 + i), 0); const l = clamp01(sp(f, W.half - 8 + i * 3, "SNAPPY_POP")) * (q > 0.6 ? 1 : 0); halves[i].visible = l > 0.01; halves[i].position.set(CX[i] + 9.6, 0.4 + 15 * 0.5 * 1.75, -113); halves[i].scale.setScalar(Math.max(0.001, l)); });

    // ── Cinder: a wall of batteries ──
    const cv = f > 25568 && f < 26050; cw.root.visible = cv; spiders.forEach((q) => (q.root.visible = cv)); if (cv) { cw.update(f, lerp(0.3, 1, ss(f, W.robots, W.batteries + 6)), lerp(0.97, 0.8, ss(f, W.never, 26010))); spiders.forEach((q, i) => { const n = i < 4, t = f / 60 + i * 2.1, x = n ? 2.6 + i * 3.4 + 0.7 * Math.sin(t) : 3.4 + (i - 4) * 4.4 + 0.8 * Math.sin(t * 0.8), y = n ? gy(x, -99.6) : gy(8, -102) + cw.h + 0.5; q.root.position.set(x, y, n ? -99.7 + 0.2 * Math.cos(t) : -102); q.root.rotation.y = n ? Math.PI : 0.4 * Math.sin(t); q.update(f, 0.5, f > W.robots - 20 && f < W.batteries + 10 && i % 2 === 0 ? 1 : 0, i); }); const C = bots.cinder; put(C, 1.0, -95.6, 0.5 + 0.12 * Math.sin(f / 90), 1.3); let p: Pose = idle(f, 2, 0.6); p = blendPose(p, { ...p, shL: [-0.3, 0, 0.26], elL: 0.55, shR: [-0.3, 0, -0.26], elR: 0.55, head: [-0.05, 0.1, 0] }, 1 - ss(f, W.robots - 14, W.robots + 6)); p = blendPose(p, { ...p, shL: [1.2, 0, 1.0], elL: 0.3, wrL: [0, 1.2, 0], curlL: 0.05, shR: [0.2, 0, -0.3], elR: 0.5, head: [-0.12, 0.5, 0] }, inOut(f, W.robots - 8, 25884, 20)); C.pose(p); C.power(1); C.live(f, { blink: false }); aim([-4, 9, -86], [4, 2, -99], 34); }

    // ── Juniper: fifty-nine ──
    const jv = f > 26000 && f < 26470; jw.root.visible = jv; if (jv) jw.update(f, ss(f, W.build - 22, W.batteries2 + 20), 0.5 * ss(f, W.batteries2, W.batteries2 + 60), f >= JF ? f - JF : -1);
    crew.forEach((c, i) => { const mine = i < 3, on = mine ? jv : f > 27300; c.root.visible = on; if (!on) return; const P: V3[] = [[-43.2, 0, -96.4], [-49.8, 0, -96.6], [-44.6, 0, -95.2], [35.0, 0, -97.2], [43.9, 0, -97.4], [45.0, 0, -96.0]], bad = ss(f, (mine ? JF : LF) + i * 2, (mine ? JF : LF) + 14 + i * 2), st = Math.sin(f / 8 + i * 2), [x, , z] = P[i]; c.root.position.set(x, gy(x, z), z + 0.5 * bad); c.root.rotation.y = Math.atan2((mine ? -46.4 : 39.6) - x, (mine ? -98.4 : -100) - z); c.pose(bad > 0.5 ? (f < (mine ? JF : LF) + 46 ? { spine: [-0.14, 0, 0], head: [-0.1, 0, 0], shL: [2.2, 0, 0.3], elL: 1.8, shR: [2.2, 0, -0.3], elR: 1.8 } : { spine: [0.16, 0, 0], head: [0.34, 0, 0] }) : { spine: [0.1, 0, 0], shL: [1.1 + 0.3 * st, 0, 0.1], elL: 0.8, shR: [1.1 - 0.3 * st, 0, -0.1], elR: 0.8 }); c.live(f); });
    { const a = sp(f, W.remember - 6, "SNAPPY_POP"), o = ss(f, 26404, 26422), on = f > W.remember - 8 && o < 1, y = gy(-46, -98) + jw.h + 1.75; pin.visible = pinL.visible = pinB.visible = on; pin.position.set(-46.4, y + (1 - a) * 5 + 0.07 * Math.sin(f / 10), -98.2); pin.scale.setScalar((1 - o) * 0.95 + 0.001); const l = clamp01(sp(f, W.that - 8, "SNAPPY_POP")) * (1 - o); pinL.position.set(-46.4, y + 1.35, -98.1); pinB.position.set(-46.4, y + 1.35, -98.2); pinL.scale.setScalar(Math.max(0.001, l)); pinB.scale.setScalar(Math.max(0.001, l)); }
    const J = bots.juniper; if (f > 26000 && f < 26424) { put(J, -50.6, -94.8, 0.75, 1.15); let p: Pose = idle(f, 0); p = blendPose(p, { ...p, shR: [1.4, 0.3, -0.1], elR: 0.35, curlR: 0.1 }, inOut(f, 26040, 26150, 16)); p = blendPose(p, { ...p, shL: [0.65, -0.7, 0.1], elL: 1.7, shR: [0.65, 0.7, -0.1], elR: 1.7 }, inOut(f, 26170, JF, 16)); p = blendPose(p, { ...p, spine: [0.18, 0, 0], head: [0.36, 0, 0], shL: [0.1, 0, 0.1], elL: 0.2, shR: [0.1, 0, -0.1], elR: 0.2 }, ss(f, JF + 6, JF + 30)); J.pose(p); J.power(1); J.live(f); aim([-40, 9, -85], [-45.5, 1.5, -97], 44); }
    const sv = f > 26390 && f < 26760; shelter.root.visible = sv; if (sv) shelter.update(f, 1, clamp01(sp(f, W.losing - 6, "SNAPPY_POP"))); if (f >= 26424 && f < 26760) { put(J, -27, -102.4, 0, 1.12); J.root.position.y = gy(-27, -99) + 0.32; J.pose(blendPose(idle(f, 0), { ...idle(f, 0), shL: [0.75, 0, 0.6], elL: 0.8, wrL: [0, 1.3, 0], curlL: 0.1, shR: [0.75, 0, -0.6], elR: 0.8, wrR: [0, -1.3, 0], curlR: 0.1, head: [0.24, 0.1 * Math.sin(f / 60), 0.03] }, 1)); J.power(1); J.live(f); }

    // ── Ledger: air now, wages later ──
    const dv = f > 26690 && f < 27420; desk.root.visible = dv; if (dv) desk.update(f, 1, (i) => clamp01((f - (W.borrow - 14 + i * 17)) / 84), 0.1 + 0.9 * ss(f, W.borrow + 30, W.wages + 50), ss(f, W.wages - 10, W.wages + 24)); racks.forEach((b, i) => { const a0 = W.build2 - 2 + i * 15, a = sp(f, a0, "HEAVY_SLAM"); b.root.visible = dv && f > a0 - 2; if (!b.root.visible) return; b.root.position.y = gy(58, -114) + i * 3.7 + (1 - a) * 12; b.update(f, ss(f, a0 + 14, a0 + 30), -1, f * 0.22); });
    if (f > 26690 && f < 27400) { const L = bots.ledger; put(L, 63.4, -98.2, -0.62, 1.18); let p: Pose = idle(f, 1); p = blendPose(p, { ...p, shL: [0.55, 0, 0.75], elL: 1.2, wrL: [0, 1.4, 0], curlL: 0.05, shR: [0.55, 0, -0.75], elR: 1.2, wrR: [0, -1.4, 0], curlR: 0.05, head: [0.02, 0, 0.1] }, inOut(f, W.ledger, W.lucky + 24, 16)); p = blendPose(p, { ...p, shR: [1.25, 0.2, -0.1], elR: 0.5, curlR: 0.1, shL: [0.6, -0.6, 0.1], elL: 1.5, head: [0.1, 0.05, 0] }, inOut(f, W.borrow - 16, W.wages + 24, 18)); p = blendPose(p, { ...p, spine: [-0.08, 0, 0], shL: [2.5, 0, 0.45], elL: 0.5, shR: [2.5, 0, -0.45], elR: 0.5, curlL: 1, curlR: 1, head: [-0.16, 0, 0] }, inOut(f, W.build2, 27140, 14) + inOut(f, W.n8 + 6, 27400, 14)); L.pose(p); L.power(1); L.live(f); aim([50, 10, -84], [59, 1.5, -99], 40); }
    const bv = f > 27296; lw.root.visible = bv; if (bv) { lw.update(f, 1, 0.12 + 0.78 * ss(f, 27300, 27440), f >= LF ? f - LF : -1); if (f > 27345) aim([46, 9, -85], [41, 1.5, -97], 40 * (1 - 0.55 * ss(f, LF, LF + 40))); }
    void rnd; budget();
  };
  return Object.assign(world, { p9, p8, p7, p6, p5, reg, storm, desk, shelter, lw, racks, crew, hideAll10: () => { [solar.root, cw.root, jw.root, lw.root, shelter.root, desk.root, kit.root, daysT, m90, pin, pinL, pinB, ...digits, ...halves].forEach((o) => (o.visible = false)); cols.forEach((c) => (c.root.visible = false)); spiders.forEach((c) => (c.root.visible = false)); racks.forEach((c) => (c.root.visible = false)); crew.forEach((c) => (c.root.visible = false)); wall.root.visible = false; spot.intensity = 0; } });
}
