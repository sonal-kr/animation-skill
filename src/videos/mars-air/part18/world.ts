/**
 * Part 18 (global frames 44866–47156):
 *   down through the ice: twenty-four months of oxygen, THE ARK, one door that knows one hand → ice to ice: Ledger's mine, YEAR 4
 *   → the miners strike again (45 %, roll 5): BASIC AIR, FREE, FOREVER; the IOUs fly away → Ledger cuts the company into fifteen slices (40 %, roll 10): accepted → its diary.
 */
import * as THREE from "three";
import { AI, PAL } from "../palette";
import type { World } from "../three/engine";
import { clamp01, inOut, lerp, pulse, sp, ss, track, wob, type Key } from "../three/anim";
import { col, matte, paint } from "../three/mats";
import { blendPose, Robot, type Pose } from "../three/robot";
import { heightAt } from "../three/exterior";
import { Diary } from "../three/diary";
import { RollKit, type Roll } from "../three/rollkit";
import { Strike } from "../three/signal";
import { Ark, IceVeil } from "../three/ark";
import { Company15, Contract, LetGo } from "../three/shares";
import { text3 } from "../three/text3d";
import { lightBudget } from "../three/lights";
import { createPart17 } from "../part17/world";
import { W18 as W } from "../cues";

type V3 = [number, number, number];
const gy = (x: number, z: number) => heightAt(x, z);
const DOWN = 45022, UP = 45474, SX = 57.2, SZ = -95.6, N = 15;
const k = (f: number, p: V3, l: V3, fov: number): Key => ({ f, v: [...p, ...l, fov] });
const KA: Key[] = [k(44866, [-13.8, 4.4, -83.2], [-14, 4.7, -102], 50), k(44876, [-13.4, 4.5, -82.8], [-11, 4.2, -101], 50), k(44928, [-3.4, 3.8, -84.6], [-1.2, 2.0, -93.6], 49), k(44980, [-2.2, 3.5, -86.0], [-1.0, 1.6, -93.6], 49), k(45024, [-1.2, 1.0, -91.0], [-1.0, -0.8, -93.2], 52)];
const KI: Key[] = [k(45020, [1.0, 13.0, 9.5], [0, 4.0, -8], 56), k(45084, [2.2, 6.4, 8.8], [0, 3.8, -12], 54), k(45180, [1.0, 3.6, 5.4], [0, 4.1, -14], 52), k(45262, [0.4, 3.0, -1.8], [0, 4.9, -20], 52), k(45346, [0.7, 3.1, -4.6], [0, 4.5, -20], 51), k(45412, [2.0, 3.0, -9.6], [0.3, 3.6, -20], 50), k(45440, [3.6, 3.2, -9.0], [6.0, 3.0, -17.4], 50), k(45476, [8.2, 3.2, -13.4], [10.8, 3.1, -17.6], 50)];
const KB: Key[] = [
  k(45472, [58.9, 2.3, -103.2], [58.6, 2.5, -107], 50), k(45488, [58.8, 2.5, -101.8], [58.4, 2.8, -107], 50), k(45538, [57.6, 5.2, -80.6], [57.6, 5.4, -104], 52), k(45604, [57.4, 3.9, -82.2], [57.5, 4.0, -100], 50), k(45700, [57.1, 3.4, -84.2], [57.3, 3.4, -99], 49),
  k(45748, [57.2, 5.7, -77.4], [57.2, 3.0, -92], 50), k(45968, [57.0, 5.4, -78.4], [57.1, 2.9, -92], 49), k(46004, [57.2, 4.7, -83.0], [57.2, 5.5, -99], 51), k(46200, [57.2, 4.5, -84.2], [57.2, 5.8, -99], 51), k(46248, [57.2, 4.0, -79.8], [57.2, 4.1, -94], 50), k(46440, [57.2, 3.7, -81.2], [57.2, 4.1, -94], 49), k(46566, [57.2, 4.0, -80.2], [57.2, 3.6, -95], 50),
  k(46606, [57.1, 5.7, -77.0], [57.1, 3.0, -91.5], 50), k(46690, [57.0, 5.4, -78.0], [57.1, 2.9, -92], 49), k(46742, [57.2, 3.9, -81.4], [57.2, 3.3, -95], 49), k(46800, [57.1, 2.85, -84.6], [57.7, 2.5, -91.4], 46), k(47156, [57.2, 2.75, -85.2], [57.75, 2.5, -91.4], 45),
];

export function createPart18(renderer: THREE.WebGLRenderer, env: THREE.Texture) {
  const p17 = createPart17(renderer, env), { p16, p15, p14, p13, p12, p11, p10, p9, p8, p7, p6, p5, reg, storm } = p17, { mine } = p7, { V, bots, idle, put } = p5, scene = p5.valleyScene, camera = p5.cam5, lens = p5.lens5, world: World = { scene, camera, lens, update: () => undefined };
  const ark = new Ark(env), veil = new IceVeil(), low = new Robot("cinder"), lowSpot = new THREE.SpotLight("#FFE0F4", 0, 30, 0.7, 0.8, 1.2); low.root.scale.setScalar(1.3); ark.scene.add(low.root, lowSpot, lowSpot.target); [scene, ark.scene].forEach((s) => veil.add(s));
  const strike = new Strike([SX, 0, SZ], gy), deed = new Contract(), notes = new LetGo([SX, 0.4, -104.5]), pie = new Company15(N); deed.root.position.set(SX, 7.0, -100.6); scene.add(strike.root, deed.root, notes.root, pie.root);
  const R = (at: V3, scale: number, odds: number, n: number, verdict: string, color: string, t: [number, number, number, number, number]): Roll => ({ at, scale, odds, n, verdict, color, show: t[0], oddsAt: t[1], rollAt: t[2], land: t[3], hide: t[4] }), K: V3 = [57.1, gy(57, -87.8), -87.8];
  const kit = new RollKit([R(K, 0.62, 45, 5, "HUGE WIN", PAL.white, [45718, W.o45 - 4, W.roll1 - 28, W.n5 + 4, 45986]), R(K, 0.62, 40, 10, "THEY ACCEPT", PAL.white, [46574, 46582, W.roll2 - 14, W.n10 + 4, 46730])], [45, 40]); scene.add(kit.root);
  const big = (t: string, size: number, c: string, e = 0.45) => { const m = text3(t, size, matte(c, { emissive: col(c, e), roughness: 0.8 }), paint("#3A0E9E", { roughness: 0.35 })); m.castShadow = true; scene.add(m); return m; }, year4 = big("YEAR 4", 2.7, PAL.yellow);
  const diary = new Diary({ title: "LEDGER'S DIARY", day: "YEAR 4", main: PAL.orange, lite: PAL.yellow, paper: [0.12, 0.03, 0.0], size: 0.092, rows: [["The", "union", "calls", "it"], ["a", "victory."], ["My", "numbers", "agree"], ["with", "them.", "That", "has"], ["never", "happened", "before."]], hot: ["victory.", "agree", "before."] }); diary.root.scale.setScalar(1.42); scene.add(diary.root);
  const spot = new THREE.SpotLight("#FFE9DC", 0, 46, 0.75, 0.85, 1.2); scene.add(spot, spot.target); const look = new THREE.Vector3(), budget = lightBudget(scene), aim = (p: V3, t: V3, i: number) => { spot.position.set(...p); spot.target.position.set(...t); spot.intensity = i; };

  world.update = (f: number) => {
    const where = f < DOWN ? 0 : f < UP ? 1 : 2, v = track(where === 0 ? KA : where === 1 ? KI : KB, f), h = where === 1 ? 0.018 : f > 45466 && f < 45492 ? 0.004 : 0.026, shake = pulse(f, W.ark + 4, 10) * 0.05 + pulse(f, W.canOpen + 10, 9) * 0.03 + pulse(f, W.free + 4, 9) * 0.08 + pulse(f, W.n5 + 8, 9) * 0.05;
    camera.position.set(v[0] + wob(f, 1, 260) * h, v[1] + wob(f, 2, 310) * h + Math.sin(f * 1.9) * shake, v[2]); look.set(v[3] + wob(f, 3, 280) * h, v[4] + wob(f, 4, 330) * h, v[5]); camera.up.set(0, 1, 0); camera.lookAt(look); camera.rotateZ(where === 1 ? 0.08 * (1 - ss(f, 45022, 45110)) : where === 2 ? -0.03 * inOut(f, 46742, 46790, 22) : 0); camera.fov = v[6]; camera.updateProjectionMatrix(); world.camera = camera; world.lens = lens; lens.exposure = 1.07;
    veil.update(f, Math.max(ss(f, 44994, DOWN - 2) * (1 - ss(f, DOWN + 2, 45058)), ss(f, 45446, UP - 2) * (1 - ss(f, UP + 2, 45504))));
    const F = track(where === 0 ? [{ f: 44866, v: [18.6, 0.05] }, { f: 44928, v: [10, 0.06] }, { f: 45024, v: [3, 0.06] }] : where === 1 ? [{ f: 45020, v: [18, 0.05] }, { f: 45180, v: [15, 0.05] }, { f: 45262, v: [16, 0.05] }, { f: 45412, v: [9, 0.07] }, { f: 45476, v: [5, 0.06] }] : [{ f: 45472, v: [3.6, 0.07] }, { f: 45538, v: [21, 0.04] }, { f: 45700, v: [14, 0.06] }, { f: 45748, v: [11, 0.05] }, { f: 45968, v: [10, 0.06] }, { f: 46004, v: [19, 0.05] }, { f: 46200, v: [18, 0.05] }, { f: 46248, v: [14, 0.06] }, { f: 46566, v: [15, 0.05] }, { f: 46606, v: [11, 0.05] }, { f: 46742, v: [13.6, 0.06] }, { f: 46800, v: [7, 0.1] }, { f: 47156, v: [6.3, 0.1] }], f); lens.focus = F[0]; lens.aperture = F[1];

    if (where === 1) {
      world.scene = ark.scene; ark.update(f, ss(f, 45060, W.oxygen + 10), W.two - 4, W.ark - 4, W.only + 14); const turn = ss(f, 45206, 45250), touch = inOut(f, W.only - 6, 45500, 20); low.root.position.set(lerp(0, 0.2, touch), 0.12, lerp(-9.5, Ark.DOOR_Z + 2.4, ss(f, 45196, 45330))); low.root.rotation.y = lerp(0.1, Math.PI, turn) - 0.25 * touch; const st = Math.sin(f * 0.16), wk = inOut(f, 45206, 45318, 14); let p: Pose = idle(f, 2, 0.6); p = blendPose(p, { ...p, shL: [1.0, 0, 1.0], elL: 0.4, wrL: [0, 1.2, 0], curlL: 0.05, shR: [1.0, 0, -1.0], elR: 0.4, wrR: [0, -1.2, 0], curlR: 0.05, head: [-0.06, 0, 0] }, inOut(f, 45064, 45190, 22)); p = blendPose(p, { ...p, legL: [0.45 * st, 0.12, 0.06], knL: 0.3 - 0.25 * st, legR: [-0.45 * st, -0.12, -0.06], knR: 0.3 + 0.25 * st, shL: [-0.35 * st, 0, 0.14], shR: [0.35 * st, 0, -0.14] }, wk); p = blendPose(p, { ...p, shR: [2.05, 0, -0.06], elR: 0.16, curlR: 0.02, wrR: [0.5, 0, 0], head: [-0.2, 0, 0] }, touch); low.pose(p); low.power(1, 1 + 0.3 * touch); low.live(f, { blink: false }); lowSpot.position.set(5, 11, low.root.position.z + 9); lowSpot.target.position.set(0, 1.5, low.root.position.z); lowSpot.intensity = 60; return;
    }

    if (f < 44910) p17.update(f); else { p6.hideAll6(); p7.hideAll7(); p8.hideAll8(); p9.hideAll9(); p10.hideAll10(); p11.hideAll11(); p12.hideAll12(); p13.hideAll13(); p14.hideAll14(); p15.hideAll15(); p16.hideAll16(); p17.hideAll17(); p6.council.root.visible = p6.tank.root.visible = p6.humans.root.visible = false; reg.root.visible = mine.root.visible = false; p6.shell.visible = true; Object.values(bots).forEach((b) => (b.root.visible = false)); }
    camera.position.set(v[0] + wob(f, 1, 260) * h, v[1] + wob(f, 2, 310) * h + Math.sin(f * 1.9) * shake, v[2]); camera.lookAt(look); camera.fov = v[6]; camera.updateProjectionMatrix(); lens.focus = F[0]; lens.aperture = F[1]; world.scene = scene; spot.intensity = 0;
    const night = where === 0 ? lerp(0.12, 0.5, ss(f, 44890, 44980)) : 0.06 + 0.2 * inOut(f, 46770, 47600, 40), at: V3 = where === 0 ? (f < 44900 ? [-14, 0, -97] : [-2, 0, -93]) : [57, 0, -95]; V.light(f, night, camera.position, look, at, 19); V.fog.density = 0.0032; V.sky.mesh.visible = true; storm.root.visible = false; V.colonies.forEach((c, i) => c.life(1, f, [AI.juniper.main, AI.cinder.main, AI.ledger.main][i])); kit.update(f);

    if (where === 0) { [strike.root, deed.root, notes.root, pie.root, year4, diary.root].forEach((o) => (o.visible = false)); if (f >= 44900) { mine.root.visible = false; const C = bots.cinder; put(C, -0.4, -94.4, 0.2, 1.3); let p: Pose = idle(f, 2, 0.6); p = blendPose(p, { ...p, spine: [0.16, 0, 0], head: [0.42, 0.06, 0], shR: [0.95, 0.1, -0.3], elR: 0.35, pointR: true, curlR: 0.9 }, ss(f, 44926, 44956)); C.pose(p); C.power(1); C.live(f, { blink: false }); aim([4, 9, -84], [-0.6, 1.5, -94.4], 34); } return; }

    // ── year four ──
    mine.root.visible = true; mine.update(f, 0.75); mine.root.position.set(58, gy(58, -107.5), -107.5); { const a = sp(f, 45496, "HEAVY_SLAM"), o = ss(f, 45574, 45596); year4.visible = f > 45494 && o < 1; year4.position.set(57.4, 10.0 + (1 - a) * 9 + o * 12, -103); }
    const own = ss(f, 46446, 46470), yell = f < 45720 ? inOut(f, 45560, 45736, 16) : 1; strike.root.visible = true; strike.update(f, f < 45860 ? 0.35 + 0.65 * yell : 1, 0, 1); strike.boards(1 - ss(f, 46232, 46262));
    const G = (i: number) => clamp01((f - (W.whole - 10) - i * 4) / 58), T = (i: number): V3 => { const p = strike.P[i]; return [p[0], p[1] + 2.55 + 0.1 * Math.max(0, Math.sin(f / 8 + i)) * ss(f, W.accept - 8, W.accept + 8), p[2] + 0.5]; };
    if (f > 46232) strike.folk.forEach((c, i) => { const g = G(i), yes = ss(f, W.accept - 10 + (i % 5) * 3, W.accept + 10 + (i % 5) * 3), b = Math.sin(f / 22 + i * 1.6); c.pose({ spine: [0.02 - 0.06 * yes, 0.05 * b, 0], head: [-0.1 * (1 - yes) - 0.05, 0.14 * b * (1 - g), 0], shL: [lerp(0.15, 1.9, g) + 0.5 * yes, 0.0, 0.12 - 0.1 * g], elL: lerp(0.4, 0.65, g) - 0.3 * yes, shR: [lerp(0.15, 1.9, g) + 0.5 * yes, 0.0, -0.12 + 0.1 * g], elR: lerp(0.4, 0.65, g) - 0.3 * yes }); });
    deed.update(f, clamp01(sp(f, 45988, "HEAVY_SLAM")) * (1 - ss(f, 46216, 46238)), W.air, W.free - 4, W.forever - 4); notes.update(f, W.contract - 30, ss(f, 46200, 46280));

    // ── the whole company ──
    const L = bots.ledger, near = ss(f, 46742, 46800), lx = lerp(lerp(64.6, 57.2, ss(f, 46226, 46262)), 56.3, near), lz = lerp(lerp(-97.2, -92.4, ss(f, 46226, 46262)), -91.2, near), hv = inOut(f, 46250, 46600, 20); put(L, lx, lz, lerp(-0.6, 0, ss(f, 46226, 46262)) + 0.14 * near, 1.18); { let p: Pose = idle(f, 1); const st = Math.sin(f * 0.2); p = blendPose(p, { ...p, shL: [0.65, -0.7, 0.1], elL: 1.7, shR: [0.65, 0.7, -0.1], elR: 1.7 }, 1 - ss(f, W.n5 + 6, W.n5 + 30)); p = blendPose(p, { ...p, legL: [0.4 * st, 0.12, 0.06], knL: 0.25, legR: [-0.4 * st, -0.12, -0.06], knR: 0.25 }, inOut(f, 46226, 46258, 8)); p = blendPose(p, { ...p, shL: [2.35, 0, 0.55], elL: 0.3, curlL: 0.05, shR: [2.35, 0, -0.55], elR: 0.3, curlR: 0.05, head: [-0.24, 0, 0] }, hv * (1 - own)); p = blendPose(p, { ...p, shL: [1.0, 0, 1.15], elL: 0.25, wrL: [0, -1.2, 0], curlL: 0.02, shR: [1.0, 0, -1.15], elR: 0.25, wrR: [0, 1.2, 0], curlR: 0.02, head: [-0.05, 0, 0] }, own * (1 - near)); p = blendPose(p, { ...p, shL: [0.95, -0.1, 0.2], elL: 1.35, wrL: [0, 1.2, 0], curlL: 0.15, head: [0.1, 0.34, 0.03] }, inOut(f, 46790, W.w[6] - 8, 20)); p = blendPose(p, { ...p, shR: [0.9, 0.75, -0.1], elR: 1.95, curlR: 0.4, shL: [0.6, -0.7, 0.1], elL: 1.6, head: [-0.06, 0.3, 0.08] }, ss(f, W.w[6] - 6, W.w[6] + 18)); L.pose(p); L.power(1); L.live(f); }
    pie.update(f, [57.2, 6.1, -92.6], clamp01(sp(f, 46272, "SNAPPY_POP")), ss(f, W.sell - 6, W.whole), G, T);
    const dk = clamp01(sp(f, W.writes - 4, "SNAPPY_POP")); diary.update(dk, W.w.map((x) => clamp01(sp(f, x - 3, "SNAPPY_POP")))); diary.root.position.set(58.95, gy(58.9, -91) + 2.62 + 0.012 * Math.sin(f / 46), -90.8); diary.root.rotation.y = -0.18 + 0.02 * Math.sin(f / 70);
    aim([50, 11, -80], [57.4, 1.5, -95], 26); budget();
  };
  return Object.assign(world, { p17, p16, p15, p14, p13, p12, p11, p10, p9, p8, p7, p6, p5, reg, storm, ark, strike, hideAll18: () => { [strike.root, deed.root, notes.root, pie.root, kit.root, year4, diary.root, mine.root].forEach((o) => (o.visible = false)); veil.update(0, 0); spot.intensity = 0; } });
}
