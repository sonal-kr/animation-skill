/**
 * Part 13 (global frames 32540–34940):
 *   the arc of months fills to MONTH 26 → the cut-open ship lands with a hundred people → Ledger's 400 machines
 *   → Cinder's ring looks at every passenger (75 %, roll 48): ALL 20, the case shuts for good
 *   → the desert-sized die: 10 % storm, roll 1; 20 % breakdown, roll 3 → dust closes → THE LONG DARK, 150 days, two banks of machines stop at once.
 */
import * as THREE from "three";
import { AI, PAL } from "../palette";
import type { World } from "../three/engine";
import { clamp01, inOut, lerp, pulse, sp, ss, track, wob, type Key } from "../three/anim";
import { col, label, matte, mixc, paint } from "../three/mats";
import { blendPose, type Pose } from "../three/robot";
import { heightAt } from "../three/exterior";
import { RollKit, type Roll } from "../three/rollkit";
import { Crates, MonthArc } from "../three/turn2";
import { Bank, Spider } from "../three/works";
import { Transit } from "../three/signal";
import { LandingKit, ScanRing } from "../three/arrival";
import { Odometer } from "../three/loss";
import { text3 } from "../three/text3d";
import { lightBudget } from "../three/lights";
import { createPart12 } from "../part12/world";
import { W13 as W } from "../cues";

type V3 = [number, number, number];
const gy = (x: number, z: number) => heightAt(x, z);
const HAND = 32584, SH = 4.6, S0: V3 = [24, 0, -98], HIT = 34452, AX = 50;
const k = (f: number, p: V3, l: V3, fov: number): Key => ({ f, v: [...p, ...l, fov] });
const KEYS: Key[] = [
  k(32540, [57.1, 5.0, -80.2], [57.1, 2.75, -92.4], 49), k(32548, [56.8, 5.1, -80], [56.6, 3.3, -93], 49), k(32586, [50.8, 6.8, -77.4], [50.2, 11.2, -104.5], 53), k(32644, [50.2, 7.0, -78.4], [50, 11.4, -104.5], 52),
  k(32686, [32, 5.4, -72], [26.5, 17, -98], 53), k(32742, [28.4, 4.4, -77], [25, 5.4, -98], 50), k(32900, [26.2, 4.3, -78.6], [24.6, 5.0, -98], 48), k(32958, [49.6, 4.6, -79], [52.6, 3.7, -97], 50), k(33062, [51.8, 4.3, -80.4], [52.8, 3.8, -97], 48),
  k(33112, [22.4, 5.0, -80.6], [23.6, 4.6, -98], 50), k(33262, [24.8, 4.6, -82], [24.2, 4.5, -98], 49), k(33318, [23.8, 7.2, -75.6], [23.8, 3.1, -92], 49), k(33468, [23.9, 6.9, -76.6], [23.9, 3.2, -92], 48), k(33512, [24.4, 5.4, -80.4], [24.0, 5.7, -98], 51), k(33574, [24.8, 5.2, -81.4], [24.2, 5.7, -98], 50),
  k(33624, [25.3, 4.15, -91.4], [25.2, 3.75, -95.7], 40), k(33738, [25.2, 4.05, -92.1], [25.2, 3.78, -95.7], 38),
  k(33806, [29, 17, -22], [29, 13, -118], 55), k(33960, [28, 13.4, -31], [28, 10.4, -100], 53), k(34100, [24, 12.4, -33], [21, 10, -98], 53), k(34162, [9, 11.2, -36], [5, 10.0, -92], 52), k(34196, [9.6, 11.2, -36], [6, 10, -92], 52), k(34232, [19, 12.2, -33], [17, 10, -96], 53), k(34330, [20, 12.0, -33.6], [18, 10, -96], 53), k(34404, [9.6, 11, -36.4], [5.6, 10, -92], 52), k(34448, [12, 10.4, -40], [9, 11, -96], 53),
  k(34496, [29, 8.8, -58], [29, 14, -118], 53), k(34680, [29, 8.0, -61], [29, 13, -118], 52), k(34762, [22.4, 5.2, -71], [21.6, 3.7, -100], 50), k(34940, [21.4, 4.3, -75.4], [21.6, 3.5, -100], 49),
];

export function createPart13(renderer: THREE.WebGLRenderer, env: THREE.Texture) {
  const p12 = createPart12(renderer, env), { p11, p10, p9, p8, p7, p6, p5, reg, storm } = p12, { wall, veil } = p9, { V, bots, idle, put } = p5, scene = p5.valleyScene, camera = p5.cam5, lens = p5.lens5, world: World = { scene, camera, lens, update: () => undefined };
  const arc = new MonthArc(), ship = new Transit(), kitL = new LandingKit(SH), ring = new ScanRing(), crates = new Crates(), spider = new Spider(); ship.root.add(kitL.root, ring.root); arc.root.position.set(AX, 8, -104.5); scene.add(arc.root, ship.root, crates.root, spider.root);
  const R = (at: V3, scale: number, odds: number, n: number, verdict: string, color: string, t: [number, number, number, number, number], aside = 0): Roll => ({ aside, at, scale, odds, n, verdict, color, show: t[0], oddsAt: t[1], rollAt: t[2], land: t[3], hide: t[4] }), G: V3 = [29, gy(29, -82) - 0.3, -82];
  const kit = new RollKit([R([23.8, gy(24, -88), -88.4], 0.62, 75, 48, "IT SEES THEM", PAL.white, [33284, W.o75 - 4, W.roll1 - 28, W.n48 + 4, 33492]), R(G, 6.6, 10, 1, "STORM", PAL.white, [33780, W.o10 - 4, W.roll2 - 34, W.n1 + 4, 34190], 1.5), R(G, 6.6, 20, 3, "BREAKDOWN", PAL.white, [34196, W.o20 - 2, W.roll3 - 34, W.n3 + 2, 34446], 1.2)], [75, 10, 20]); scene.add(kit.root);
  const big = (t: string, size: number, c: string, e = 0.36) => { const m = text3(t, size, matte(c, { emissive: col(c, e), roughness: 0.8 }), paint("#3A0E9E", { roughness: 0.35 })); m.castShadow = true; scene.add(m); return m; };
  const m26 = big("MONTH 26", 1.85, PAL.yellow, 0.45), hundred = big("100", 2.4, PAL.white), newL = label("NEW COLONISTS", 0.72, PAL.white, 1.2, 900, 6), t400 = big("400", 2.6, PAL.yellow), macL = label("LEDGER'S MACHINES", 0.7, PAL.white, 1.1, 900, 6), all20 = big("ALL 20", 2.0, PAL.magenta, 0.55), dark = big("THE LONG DARK", 6.1, PAL.white, 0.5), odo = new Odometer(3, 4.8, PAL.orange), daysT = big("DAYS", 4.8, PAL.white, 0.4), broke = [0, 1].map(() => label("BROKEN", 1.1, PAL.white, 1.2, 900, 8)); scene.add(newL, macL, odo.root, ...broke);
  const pair = [0, 1].map((i) => { const b = new Bank([PAL.cyan, PAL.lime][i]); b.root.position.set(12.4 + i * 18.6, gy(12 + i * 18, -100), -100); scene.add(b.root); return b; });
  const spot = new THREE.SpotLight("#FFE9DC", 0, 46, 0.75, 0.85, 1.2); scene.add(spot, spot.target); const look = new THREE.Vector3(), budget = lightBudget(scene), aim = (p: V3, t: V3, i: number) => { spot.position.set(...p); spot.target.position.set(...t); spot.intensity = i; };

  world.update = (f: number) => {
    if (f < HAND) p12.update(f); else { p6.hideAll6(); p7.hideAll7(); p8.hideAll8(); p9.hideAll9(); p10.hideAll10(); p11.hideAll11(); p12.hideAll12(); p6.council.root.visible = false; reg.root.visible = p7.mine.root.visible = false; p6.shell.visible = true; Object.values(bots).forEach((b) => (b.root.visible = false)); }
    world.scene = scene; world.camera = camera; world.lens = lens; lens.exposure = 1.07; const giant = f > 33750 && f < HIT + 8, wide = f > 33750 && f < 34740;
    const v = track(KEYS, f), h = giant ? 0.1 : f > 33600 && f < 33745 ? 0.008 : 0.026, shake = pulse(f, W.lands + 6, 11) * 0.16 + pulse(f, W.n400 + 4, 9) * 0.06 + pulse(f, 33652, 7) * 0.012 + pulse(f, W.n1 + 6, 10) * 0.4 + pulse(f, W.n3 + 6, 10) * 0.4 + pulse(f, W.long + 4, 11) * 0.3 + 0.25 * inOut(f, 34424, HIT, 12) + (pulse(f, W.two + 4, 9) + pulse(f, W.banks + 10, 9)) * 0.08, gust = f > HIT ? 0.012 : 0;
    camera.position.set(v[0] + wob(f, 1, 260) * h + gust * Math.sin(f * 0.9), v[1] + wob(f, 2, 310) * h + Math.sin(f * 1.9) * (shake + gust), v[2]); look.set(v[3] + wob(f, 3, 280) * h, v[4] + wob(f, 4, 330) * h, v[5]); camera.up.set(0, 1, 0); camera.lookAt(look); camera.rotateZ(0.05 * inOut(f, 32650, 32690, 22) - 0.05 * inOut(f, 32906, 32950, 22) + 0.05 * inOut(f, 33068, 33104, 20) + 0.04 * inOut(f, 33744, 33796, 24)); camera.fov = v[6]; camera.updateProjectionMatrix();
    const F = track([{ f: 32540, v: [12, 0.06] }, { f: 32586, v: [27, 0.04] }, { f: 32644, v: [26, 0.04] }, { f: 32686, v: [30, 0.04] }, { f: 32742, v: [20, 0.05] }, { f: 32900, v: [18, 0.05] }, { f: 33062, v: [16, 0.05] }, { f: 33112, v: [16, 0.05] }, { f: 33262, v: [14.6, 0.05] }, { f: 33318, v: [14, 0.05] }, { f: 33574, v: [13.6, 0.05] }, { f: 33624, v: [4.3, 0.09] }, { f: 33738, v: [3.6, 0.1] }, { f: 33806, v: [72, 0.02] }, { f: 34100, v: [52, 0.03] }, { f: 34448, v: [46, 0.03] }, { f: 34496, v: [54, 0.03] }, { f: 34680, v: [51, 0.03] }, { f: 34762, v: [29, 0.04] }, { f: 34940, v: [24.6, 0.05] }], f); lens.focus = F[0]; lens.aperture = F[1];
    const s = ss(f, HIT - 6, HIT + 8), gone = ss(f, HIT, 34690), night = f < 33750 ? 0.14 : f < HIT ? lerp(0.2, 0.5, ss(f, 33760, 33900)) : lerp(0.62, 0.86, gone), at: V3 = f < 32650 ? [50, 0, -98] : f < 32910 ? [24, 0, -96] : f < 33080 ? [52, 0, -94] : f < 33750 ? [24, 0, -95] : f < 34740 ? [20, 0, -90] : [21, 0, -97]; V.light(f, night, camera.position, look, at, wide ? 72 : 19);
    V.fog.density = lerp(0.0032, wide ? 0.0072 : 0.0108, s); if (s > 0) { V.fog.color.lerp(mixc(PAL.magenta, PAL.purple, 0.7).multiplyScalar(0.11), s); V.sun.intensity *= lerp(1, 0.09, s); V.hemi.intensity *= lerp(1, 0.75, s); } V.sky.mesh.visible = f < HIT + 8; storm.update(f, s, lerp(0.5, 0.17, gone), lerp(0.35, 0.015, gone), [0, 0.43, -0.9], camera.position, look, 0.7);
    veil.update(f, ss(f, 34422, HIT - 2) * (1 - ss(f, HIT + 6, 34506)), lerp(0.9, 0.5, ss(f, 34430, 34490))); wall.update(f, f > W.n1 + 8 && f < HIT + 8 ? lerp(0.25, 1, ss(f, W.n1 + 8, 34420)) : 0, lerp(lerp(-230, -172, ss(f, W.n1 + 8, 34400)), -36, ss(f, W.n3 + 22, HIT)));
    const life = s ? lerp(0.42, 0.13, ss(f, W.almost, 34800)) : 1; V.colonies.forEach((c, i) => c.life(life, f, [AI.juniper.main, AI.cinder.main, AI.ledger.main][i])); p6.humans.root.visible = wide; if (wide) p6.humans.life(life, f, PAL.cyan); spot.intensity = 0; kit.update(f);

    // ── month 26 ──
    const av = f > 32546 && f < 32690; arc.root.visible = av; if (av) { arc.update(f, 1 - ss(f, 32660, 32686), Math.round(lerp(7, 26, ss(f, 32552, W.n26 + 4)))); arc.ship.scale.multiplyScalar(1.5 * (1 - ss(f, 32634, 32660))); arc.root.scale.setScalar(clamp01(ss(f, 32546, 32572))); } { const a = sp(f, W.month - 4, "HEAVY_SLAM"), o = ss(f, 32650, 32676); m26.visible = f > W.month - 6 && o < 1; m26.position.set(AX, 12.0 + (1 - a) * 8 + o * 14, -103.4); }

    // ── a hundred people ──
    const sv = f > 32640 && f < 33772, down = ss(f, 32650, W.lands + 8), alt = 46 * (1 - down) ** 1.35; ship.root.visible = sv; if (sv) { const sag = -0.22 * pulse(f, W.lands + 8, 9); ship.root.position.set(S0[0], gy(S0[0], S0[2]) + SH + alt + sag, S0[2]); ship.root.rotation.set(0, 0.05 * (1 - down), 0.07 * (1 - down) * Math.sin(f / 13)); kitL.update(f, (1 - ss(f, W.lands + 6, W.lands + 26)), alt, f > W.lands + 8 ? f - W.lands - 8 : -1); const open = ss(f, 33578, 33604) * (1 - ss(f, 33646, 33654)); ship.update(f, 1, W.finds - 4, open); ship.engines(1 - ss(f, W.lands - 6, W.lands + 16)); ring.update(f, f < 33300 ? lerp(-8.6, 8.2, ss(f, W.scans - 4, W.offEnd)) : lerp(8.2, -8.6, ss(f, 33494, 33572)), clamp01(sp(f, W.cinder - 18, "SNAPPY_POP")) * (1 - ss(f, 33576, 33594)), f < 33300 ? inOut(f, W.cinder - 4, W.offEnd, 12) : inOut(f, 33490, 33566, 10)); }
    { const a = sp(f, W.hundred - 4, "HEAVY_SLAM"), o = ss(f, 32906, 32924), l = clamp01(sp(f, W.colonists - 4, "SNAPPY_POP")) * (1 - o), b = sp(f, W.all - 2, "HEAVY_SLAM"), o2 = ss(f, 33584, 33602); hundred.visible = f > W.hundred - 6 && o < 1; hundred.position.set(24, 9.9 + (1 - a) * 8 + o * 9, -98); newL.visible = l > 0.01; newL.position.set(24, 1.05, -94.2); newL.scale.setScalar(Math.max(0.001, l)); all20.visible = f > W.all - 4 && o2 < 1; all20.position.set(24, 9.4 + (1 - b) * 6 + o2 * 8, -98); }

    // ── four hundred machines ──
    const cv = f > 32900 && f < 33120; crates.root.visible = cv; if (cv) { crates.update(f, clamp01((f - 32942) / 84), 0); crates.root.position.set(53, gy(53, -97) + 0.85, -97); crates.root.scale.setScalar(1.9); const L = bots.ledger; put(L, 46.2, -95.2, 0.5, 1.2); let p: Pose = idle(f, 1); p = blendPose(p, { ...p, shL: [1.1, 0, 0.85], elL: 0.4, wrL: [0, 1.3, 0], curlL: 0.05, shR: [0.3, 0, -0.3], elR: 0.6, head: [-0.06, 0.45, 0] }, ss(f, 32940, 32966)); L.pose(p); L.power(1); L.live(f); aim([44, 10, -82], [51, 2, -97], 30); } { const a = sp(f, W.n400 - 4, "HEAVY_SLAM"), q = clamp01(sp(f, W.machines - 4, "SNAPPY_POP")); t400.visible = cv && f > W.n400 - 6; t400.position.set(53, 6.5 + (1 - a) * 8, -97); macL.visible = cv && q > 0.01; macL.position.set(53, 0.55, -91.4); macL.scale.setScalar(Math.max(0.001, q)); }

    // ── the scan ──
    if (f > 33060 && f < 33780) { const C = bots.cinder; put(C, 13.4, -92.6, 0.55, 1.35); let p: Pose = idle(f, 2, 0.6); p = blendPose(p, { ...p, shL: [-0.3, 0, 0.26], elL: 0.55, shR: [-0.3, 0, -0.26], elR: 0.55, head: [-0.1, 0.5, 0] }, 1); const reach = inOut(f, W.cinder - 8, 33290, 16) + inOut(f, 33484, 33590, 14); p = blendPose(p, { ...p, shL: [1.6, 0, 0.7], elL: 0.15, curlL: 0.05, head: [-0.12, 0.6, 0] }, reach); C.pose(p); C.power(1); C.live(f, { blink: false }); if (f > 33090) aim([14, 12, -80], [20, 2, -95], 30); }
    { const j = clamp01((f - 33626) / 26), bx = S0[0] + Transit.SEAT[0], by = gy(S0[0], S0[2]) + SH + Transit.SEAT[1] + 0.34, bz = S0[2] + Transit.SEAT[2] + 1.18; spider.root.visible = f > 33624 && f < 33772; spider.root.scale.setScalar(0.5); spider.root.position.set(lerp(bx + 1.5, bx, j), lerp(by - 0.5, by + 0.25, j) + Math.sin(j * Math.PI) * 0.7, lerp(bz + 2.2, bz, j)); spider.root.rotation.y = lerp(Math.PI, 0.15 * Math.sin(f / 22), ss(f, 33650, 33680)); spider.update(f, j < 1 ? 1 : 0.12, f > 33662 && f < 33706 ? 1 : 0, 3); }

    // ── the Long Dark ──
    { const a = sp(f, W.long - 5, "HEAVY_SLAM"), o = ss(f, 34706, 34734), q = ss(f, W.hundred2 - 6, W.days + 8), b = sp(f, W.days - 5, "HEAVY_SLAM"); dark.visible = f > W.long - 7 && o < 1; dark.position.set(29, 21 + (1 - a) * 26 + o * 30, -112); odo.root.visible = f > W.hundred2 - 8 && o < 1; odo.set(String(Math.max(1, Math.round(150 * q))).padStart(3, " ")); odo.root.position.set(19.0, 11.0 - o * 24, -111); daysT.visible = f > W.days - 7 && o < 1; daysT.position.set(37.6, 11.0 + (1 - b) * 16 - o * 24, -111); }
    const bv = f > 34690; pair.forEach((b, i) => { b.root.visible = broke[i].visible = bv; if (!bv) return; const die = [W.two + 2, W.banks + 8][i], dead = f - die, run = 1 - ss(f, die, die + 12), spin = 0.2 * Math.min(f, die) + 0.2 * 30 * (1 - Math.exp(-Math.max(0, dead) / 30)); b.update(f, run, dead >= 0 ? dead : -1, spin); const q = clamp01(sp(f, W.broken - 5 + i * 8, "SNAPPY_POP")); broke[i].scale.setScalar(Math.max(0.001, q)); broke[i].visible = q > 0.01; broke[i].position.set(12.4 + i * 18.6, 5.9, -99.4); }); if (bv) aim([14, 14, -78], [21, 1, -99], 70 * (1 - 0.6 * ss(f, W.banks, W.broken)));
    budget();
  };
  return Object.assign(world, { p12, p11, p10, p9, p8, p7, p6, p5, reg, storm, ship, pair, broke, hideAll13: () => { [arc.root, ship.root, crates.root, spider.root, kit.root, m26, hundred, newL, t400, macL, all20, dark, odo.root, daysT, ...broke].forEach((o) => (o.visible = false)); pair.forEach((b) => (b.root.visible = false)); spot.intensity = 0; } });
}
