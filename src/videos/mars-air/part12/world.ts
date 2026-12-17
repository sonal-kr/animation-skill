/**
 * Part 12 (global frames 30212–32540):
 *   the dust settles → JUNIPER 0, CINDER 0, LEDGER 44, HUMANS 103 → Cinder takes the dish: DON'T SEND PEOPLE, SEND MACHINES (70 %, roll 95, one point from disaster)
 *   → up the beam (Warp) to Earth, which reads it and launches a ship: a hundred seats, twenty cases, one button
 *   → the button's magenta becomes a strike sign: FREE AIR (40 %, roll 56, the strike fails).
 */
import * as THREE from "three";
import { AI, PAL } from "../palette";
import type { World } from "../three/engine";
import { clamp01, inOut, lerp, pulse, sp, ss, track, wob, type Key } from "../three/anim";
import { col, fresnel, glow, halo, label, matte, mesh, mixc, paint, rbox } from "../three/mats";
import { blendPose, type Pose } from "../three/robot";
import { heightAt } from "../three/exterior";
import { makeSpace } from "../three/arena";
import { RollKit, type Roll } from "../three/rollkit";
import { earthBall } from "../three/turn2";
import { Dish, Strike, Toll, Transit, Warp } from "../three/signal";
import { text3 } from "../three/text3d";
import { lightBudget } from "../three/lights";
import { createPart11 } from "../part11/world";
import { W12 as W } from "../cues";

type V3 = [number, number, number];
const gy = (x: number, z: number) => heightAt(x, z);
const UP = 31524, DOWN = 32038, DX = -4;
const k = (f: number, p: V3, l: V3, fov: number): Key => ({ f, v: [...p, ...l, fov] });
const KV: Key[] = [
  k(30212, [111, 10.4, -53.5], [111, 14.5, -101], 50), k(30232, [109, 11.2, -52], [107, 14.5, -102], 50), k(30318, [33, 19, -8], [29.5, 14, -84], 56), k(30560, [30, 17, -13], [29.5, 13.6, -84], 55), k(30716, [29.5, 16, -16], [29.5, 13.6, -84], 55),
  k(30786, [-12.5, 3.4, -82.5], [-5.4, 5.0, -101], 50), k(30930, [-9.2, 3.0, -84.4], [-3.6, 5.8, -101], 50), k(31010, [-4.6, 3.4, -80.4], [0.6, 7.2, -101], 52), k(31176, [-3.2, 3.4, -81.4], [1.0, 7.2, -101], 51), k(31226, [-0.6, 5.5, -78.8], [-0.6, 2.8, -92], 49), k(31372, [-0.2, 5.3, -79.6], [0.0, 2.6, -92], 48), k(31420, [1.2, 4.2, -82.6], [1.3, 1.5, -91], 47), k(31492, [1.3, 4.1, -83.0], [1.4, 1.45, -91], 47), k(31530, [-2.0, 9.0, -86], [-8.5, 44, -122], 54),
];
const KS: Key[] = [
  k(31520, [0, 0.4, 17], [0, 0, -30], 46), k(31600, [0.2, 0.5, 15.6], [0.4, 0.1, -30], 46), k(31668, [0.6, 0.9, 14.6], [0.2, 0.2, -8], 46), k(31752, [0.8, 1.2, 14.8], [0.2, 0.5, 0], 46), k(31856, [0.5, 0.9, 12.6], [0.3, 0.45, 0], 46), k(31926, [1.2, 0.35, 5.6], [1.2, -0.75, 1.6], 42), k(31990, [1.2, 0.2, 3.95], [1.2, -0.72, 2.3], 38), k(32014, [1.2, 0.1, 3.65], [1.2, -0.72, 2.32], 36), k(32040, [1.2, -0.52, 2.42], [1.2, -0.68, 2.345], 36),
];
const SX = 57.2, SZ = -95.4;
const KD: Key[] = [
  k(32036, [56.72, 3.32, -94.65], [56.72, 3.3, -95.2], 44), k(32052, [56.74, 3.3, -93.7], [56.74, 3.28, -95.2], 45), k(32116, [56.2, 3.1, -83.4], [57.0, 3.3, -98], 48), k(32240, [57.8, 2.7, -85.2], [57.4, 3.2, -98], 47), k(32286, [57.2, 5.4, -78.6], [57.2, 2.9, -92], 49), k(32412, [56.9, 5.2, -79.6], [57.0, 2.7, -92], 48), k(32540, [57.1, 5.0, -80.2], [57.1, 2.75, -92.4], 49),
];

export function createPart12(renderer: THREE.WebGLRenderer, env: THREE.Texture) {
  const p11 = createPart11(renderer, env), { p10, p9, p8, p7, p6, p5, reg, storm } = p11, { racks } = p10, { V, bots, idle, put } = p5, scene = p5.valleyScene, camera = p5.cam5, lens = p5.lens5, world: World = { scene, camera, lens, update: () => undefined };
  const tolls = [new Toll(0, "JUNIPER", AI.juniper.main), new Toll(0, "CINDER", AI.cinder.main), new Toll(44, "LEDGER", AI.ledger.main), new Toll(103, "HUMANS", PAL.cyan)], TX = [-16.5, 14, 44.5, 75.5]; tolls.forEach((t, i) => { t.root.position.set(TX[i], 10.6, -84); scene.add(t.root); });
  const dish = new Dish(); dish.root.position.set(DX, gy(DX, -101), -101); scene.add(dish.root); const big = (t: string, size: number, c: string, e = 0.36) => { const m = text3(t, size, matte(c, { emissive: col(c, e), roughness: 0.8 }), paint("#3A0E9E", { roughness: 0.35 })); scene.add(m); return m; }; const l1 = big("DON'T SEND PEOPLE", 1.25, PAL.white), l2 = big("SEND MACHINES", 1.5, PAL.yellow, 0.45);
  const R = (at: V3, scale: number, odds: number, n: number, verdict: string, t: [number, number, number, number, number]): Roll => ({ at, scale, odds, n, verdict, color: PAL.white, show: t[0], oddsAt: t[1], rollAt: t[2], land: t[3], hide: t[4] });
  const K1: V3 = [-0.4, gy(-0.4, -89.6), -89.6], kit = new RollKit([R(K1, 0.62, 70, 95, "IT FAILS", [31196, W.o70 - 4, W.roll1 - 28, W.n95 + 4, 31506]), R([57.0, gy(57, -88.8), -88.8], 0.62, 40, 56, "STRIKE FAILS", [32254, W.o40 - 4, W.roll2 - 28, W.n56 + 4, 32700])], [70, 40]); scene.add(kit.root);
  const one = new THREE.Group(), oneL = label("1 POINT FROM DISASTER", 0.5, PAL.white, 1.15, 900, 4), pip = mesh(rbox(0.09, 0.34, 0.07, 0.02), glow(PAL.yellow, 2.6)); one.add(pip, mesh(rbox(5.7, 0.74, 0.05, 0.14), glow("#7A0060", 1), [-2.35, -0.72, -0.02]), oneL); oneL.position.set(-2.35, -0.72, 0.05); one.scale.setScalar(0.62); scene.add(one);
  const strike = new Strike([SX, 0, SZ], gy); scene.add(strike.root); const box = mesh(rbox(2.4, 0.9, 1.9, 0.14), paint("#5A1AC8"), [64.2, gy(64, -98) + 0.45, -98.4]); scene.add(box);
  // between the worlds
  const deep = new THREE.Scene(); deep.environment = env; deep.environmentIntensity = 0.55; deep.add(makeSpace(renderer)); const earth = new THREE.Group(), ball = earthBall(8); earth.add(ball, mesh(new THREE.SphereGeometry(8.5, 56, 36), fresnel(PAL.cyan, 1.7, 2.7, 0)), halo(PAL.azure, 30, 0.4)); earth.position.set(0, 0, -30); deep.add(earth); const mail = [text3("DON'T SEND PEOPLE", 0.8, matte(PAL.white, { emissive: col(PAL.white, 0.4) }), paint("#5A1AD0")), text3("SEND MACHINES", 0.96, matte(PAL.yellow, { emissive: col(PAL.yellow, 0.45) }), paint("#5A1AD0"))], ship = new Transit(), n20 = text3("20", 1.75, matte(PAL.magenta, { emissive: col(PAL.magenta, 0.6) }), paint("#3A0E9E")), any = label("PEOPLE ANYWAY", 1.25, PAL.white, 1.15, 900, 8), sunS = new THREE.DirectionalLight("#FFE2C8", 2.6), fillS = new THREE.DirectionalLight(PAL.purple, 0.8); sunS.position.set(-8, 9, 10); fillS.position.set(10, -4, 6); deep.add(...mail, ship.root, n20, any, sunS, fillS, new THREE.HemisphereLight("#9A70FF", "#30007A", 0.7)); const ping = halo(PAL.white, 10, 0); deep.add(ping);
  const warp = new Warp(); [scene, deep].forEach((s) => warp.add(s)); const spot = new THREE.SpotLight("#FFE9DC", 0, 40, 0.75, 0.85, 1.2); scene.add(spot, spot.target); const look = new THREE.Vector3(), budget = lightBudget(scene), aim = (p: V3, t: V3, i: number) => { spot.position.set(...p); spot.target.position.set(...t); spot.intensity = i; };

  world.update = (f: number) => {
    const where = f < UP ? 0 : f < DOWN ? 1 : 2, v = track(where === 0 ? KV : where === 1 ? KS : KD, f), h = where === 1 ? 0.02 * (1 - ss(f, 31900, 32010)) : f < 30740 ? 0.07 : f > 32030 && f < 32070 ? 0.002 : 0.024;
    const shake = (pulse(f, W.n44 + 4, 9) + pulse(f, W.n103 + 4, 9)) * 0.22 + pulse(f, W.dont + 4, 8) * 0.04 + pulse(f, W.send2 + 4, 8) * 0.05 + pulse(f, W.n56 + 8, 9) * 0.04;
    camera.position.set(v[0] + wob(f, 1, 260) * h, v[1] + wob(f, 2, 310) * h + Math.sin(f * 1.9) * shake, v[2]); look.set(v[3] + wob(f, 3, 280) * h, v[4] + wob(f, 4, 330) * h, v[5]); camera.up.set(0, 1, 0); camera.lookAt(look); camera.rotateZ(where ? 0 : -0.05 * inOut(f, 30236, 30296, 26) + 0.05 * inOut(f, 30722, 30772, 26)); camera.fov = v[6]; camera.updateProjectionMatrix();
    warp.update(f, ss(f, 31502, UP - 2) * (1 - ss(f, UP + 2, 31552))); world.camera = camera; world.lens = lens; lens.exposure = 1.07;
    const F = track(where === 0 ? [{ f: 30212, v: [44, 0.03] }, { f: 30318, v: [76, 0.02] }, { f: 30716, v: [68, 0.02] }, { f: 30786, v: [20, 0.05] }, { f: 30930, v: [17.5, 0.06] }, { f: 31176, v: [20, 0.05] }, { f: 31226, v: [11.4, 0.06] }, { f: 31372, v: [10.6, 0.06] }, { f: 31492, v: [7, 0.08] }, { f: 31530, v: [60, 0.02] }] : where === 1 ? [{ f: 31520, v: [38, 0.02] }, { f: 31640, v: [34, 0.02] }, { f: 31720, v: [13, 0.04] }, { f: 31856, v: [10.6, 0.05] }, { f: 31926, v: [3.8, 0.09] }, { f: 32014, v: [1.5, 0.09] }, { f: 32040, v: [0.3, 0.02] }] : [{ f: 32036, v: [1, 0.02] }, { f: 32116, v: [12.4, 0.06] }, { f: 32240, v: [10.8, 0.07] }, { f: 32286, v: [11, 0.06] }, { f: 32540, v: [12, 0.06] }], f); lens.focus = F[0]; lens.aperture = F[1];

    if (where === 1) {
      world.scene = deep; ball.rotation.y = 0.4 + f * 0.0016; const read = 31552; mail.forEach((m, i) => { const t = ss(f, 31528 + i * 7, read + 18 + i * 7); m.visible = t < 0.995; m.position.set(0, lerp(i ? -0.75 : 0.75, 0, t * t), lerp(9, -21.5, t)); m.scale.setScalar(1 - 0.55 * t); }); ping.position.set(0, 0, -21); (ping.material as THREE.SpriteMaterial).color.copy(col(PAL.cyan, 1.5 * pulse(f, read + 20, 16))); earth.position.x = lerp(0, -9, ss(f, 31600, 31720)); earth.position.y = lerp(0, 2.4, ss(f, 31600, 31720));
      const go = ss(f, W.sends2 - 6, 31712); ship.root.visible = f > W.sends2 - 8; ship.root.position.set(lerp(-3.5, 0, go), lerp(1.5, 0, go) + Math.sin(go * Math.PI) * 1.5, lerp(-24, 0, go)); ship.root.scale.setScalar(lerp(0.12, 1, go)); ship.root.rotation.set(0.03 * Math.sin(f / 70) * go, lerp(-1.1, -0.05, go), 0.02 * Math.sin(f / 90)); if (f > 31880) ship.root.rotation.set(lerp(0.03 * Math.sin(f / 70), 0, ss(f, 31880, 31920)), lerp(-0.05, 0, ss(f, 31880, 31920)), lerp(0.02 * Math.sin(f / 90), 0, ss(f, 31880, 31920))); ship.update(f, go, W.hidden - 4, ss(f, W.oneJob + 14, W.job + 34));
      const a = sp(f, W.n20 - 4, "HEAVY_SLAM"), o = ss(f, 31864, 31890); n20.visible = f > W.n20 - 6 && o < 1; n20.position.set(0.4, 4.15 + (1 - a) * 5 + o * 4, 0.4); const q = clamp01(sp(f, W.people2 - 4, "SNAPPY_POP")) * (1 - ss(f, 31692, 31704)); any.visible = q > 0.01; any.position.set(1.6, -4.4, -1); any.scale.setScalar(Math.max(0.001, q)); return;
    }

    world.scene = scene; p6.hideAll6(); p7.hideAll7(); p8.hideAll8(); p9.hideAll9(); p10.hideAll10(); p11.hideAll11(); p6.council.root.visible = false; reg.root.visible = p7.mine.root.visible = false; p6.shell.visible = true; Object.values(bots).forEach((b) => (b.root.visible = false)); spot.intensity = 0;
    const s = 1 - ss(f, 30236, 30336), night = f < 30740 ? lerp(0.22, 0.72, s) : f < DOWN ? lerp(0.22, 0.7, ss(f, 30726, 30800)) : 0.12, at: V3 = f < 30296 ? [105, 0, -86] : f < 30740 ? [29, 0, -88] : f < DOWN ? [-1, 0, -97] : [58, 0, -95]; V.light(f, night, camera.position, look, at, f < 30740 ? 78 : 18); V.fog.density = lerp(0.0032, 0.0078, s); if (s > 0) { V.fog.color.lerp(mixc(PAL.magenta, PAL.purple, 0.55).multiplyScalar(0.15), s); V.sun.intensity *= lerp(1, 0.2, s); } V.sky.mesh.visible = s < 0.999; storm.update(f, s, lerp(0.8, 0.24, s), lerp(1, 0.1, s), [-0.13, 0.43, -0.9], camera.position, look, 0.25);
    V.colonies.forEach((c, i) => c.life(lerp(1, [0.5, 0.5, 0.14][i], s), f, [AI.juniper.main, AI.cinder.main, AI.ledger.main][i])); p6.humans.root.visible = f < 30760; if (p6.humans.root.visible) p6.humans.life(lerp(1, 0.14, s), f, PAL.cyan); kit.update(f);
    if (f < 30300) { p11.podium.root.visible = p11.crowdH.root.visible = true; p11.podium.update(f, { lit: 0.55, speak: 0, order: 0, short: 1, grief: 1 }); p11.crowdH.update(f, 1 - ss(f, 30262, 30298), 1); p11.l103.update(f, 30104, 96, ss(f, 30230, 30270)); const up = ss(f, 30218, 30266); p11.t103.visible = up < 1; p11.t103.position.set(111, 21.3 + 13 * up, -112); p11.t103.scale.setScalar(Math.max(0.001, 1 - 0.5 * up)); }

    // ── the toll ──
    const tv = f > 30290 && f < 30770; tolls.forEach((t, i) => { t.update(f, [W.zero1, W.zero2, W.n44, W.n103][i]); if (!tv) t.root.visible = false; const o = ss(f, 30726, 30760); t.root.position.y = 10.6 - o * 34; });

    // ── the dish ──
    const dv = f > 30700 && where === 0; dish.root.visible = dv; if (dv) { const took = ss(f, W.takes - 4, W.radio + 24); dish.update(f, 1, took, ss(f, W.radio + 10, W.message + 16), ss(f, W.sends, W.message + 20)); const C = bots.cinder; put(C, 0.2, -97.6, 2.5 - 1.9 * ss(f, 30990, 31040), 1.25); let p: Pose = idle(f, 2, 0.6); p = blendPose(p, { ...p, shR: [1.35, 0.25, -0.1], elR: 0.45, curlR: 0.2, head: [0.12, 0.1, 0] }, inOut(f, 30770, 30986, 20)); p = blendPose(p, { ...p, shL: [2.5, 0, 0.35], elL: 0.3, curlL: 0.1, head: [-0.28, 0.2, 0] }, inOut(f, W.dont - 12, 31200, 18)); p = blendPose(p, { ...p, shL: [-0.3, 0, 0.26], elL: 0.55, shR: [-0.3, 0, -0.26], elR: 0.55, head: [0.06, 0.1, 0] }, ss(f, 31206, 31226)); C.pose(p); C.power(1); C.live(f, { blink: false }); aim([-9, 9, -84], [0.5, 2, -98], 36); }
    { const go = ss(f, 31184, 31216), D: V3 = [-9, 30, -10]; [[l1, W.dont, 9.4], [l2, W.send2, 7.1]].forEach(([m, t, y]) => { const o = m as THREE.Mesh, a = sp(f, (t as number) - 5, "HEAVY_SLAM"); o.visible = dv && f > (t as number) - 7 && go < 1; o.position.set(5.6 + D[0] * go, (y as number) + (1 - a) * 5 + D[1] * go, -99.6 + D[2] * go); o.scale.setScalar(1 - 0.8 * go); }); }
    { const a = clamp01(sp(f, W.one - 5, "SNAPPY_POP")) * (1 - ss(f, 31496, 31506)); one.visible = a > 0.01; one.position.set(K1[0] + 0.62 * 4.5, K1[1] + 0.62 * 0.97, K1[2] + 0.62 * 0.82); one.scale.setScalar(0.62 * Math.max(0.001, a)); }

    // ── the strike ──
    const kv = where === 2; strike.root.visible = box.visible = kv; racks.forEach((b, i) => { b.root.visible = kv; if (!kv) return; b.root.position.y = gy(58, -114) + i * 3.7; const back = ss(f, W.fails, W.fails + 20); b.update(f, 0.12 + 0.88 * back, -1, back * (f - W.fails) * 0.16); }); if (kv) { strike.update(f, 1, ss(f, W.n56 + 12, W.strike2 + 20), clamp01(sp(f, 32046, "SNAPPY_POP"))); const L = bots.ledger; put(L, 64.2, -98.3, -0.5, 1.15); L.root.position.y = gy(64, -98) + 0.92; let p: Pose = idle(f, 1); p = blendPose(p, { ...p, shL: [0.65, -0.7, 0.1], elL: 1.7, shR: [0.65, 0.7, -0.1], elR: 1.7, head: [0.14, 0, 0] }, 1 - ss(f, W.n56 + 10, W.n56 + 34)); p = blendPose(p, { ...p, spine: [0.08, 0, 0], head: [0.26, 0.05, 0], shL: [0.1, 0, 0.1], elL: 0.25, shR: [0.1, 0, -0.1], elR: 0.25 }, ss(f, W.n56 + 10, W.n56 + 34)); L.pose(p); L.power(1); L.live(f); aim([50, 10, -82], [58, 1.5, -97], 26); }
    budget();
  };
  return Object.assign(world, { p11, p10, p9, p8, p7, p6, p5, reg, storm, racks, strike, dish, hideAll12: () => { tolls.forEach((t) => (t.root.visible = false)); [dish.root, l1, l2, kit.root, one, strike.root, box].forEach((o) => (o.visible = false)); racks.forEach((b) => (b.root.visible = false)); spot.intensity = 0; } });
}
