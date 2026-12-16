/**
 * Part 9 (global frames 21772–24680):
 *   your council seat: 2 DAYS OF AIR, stop work, 14 hours of sleep, do you vote yes? (55 %, roll 42) → you stand up and fly out of the window
 *   → every spare pair of hands pulls the derrick upright (40 %, roll 7): water → Juniper's diary: eleven times the same answer
 *   → four colonies, everyone alive … yet → MONTH 12, DUST SEASON: the wall of dust rolls over the camera → Mars from space, 2018 → down through the dust to the rover that went to sleep.
 */
import * as THREE from "three";
import { AI, PAL } from "../palette";
import type { World } from "../three/engine";
import { clamp01, inOut, lerp, pulse, rnd, sp, ss, track, wob, type Key } from "../three/anim";
import { col, glow, group, label, matte, mesh, paint, rbox } from "../three/mats";
import { blendPose, type Pose } from "../three/robot";
import { Colonist, EXTRAS, type CPose } from "../three/colonist";
import { heightAt } from "../three/exterior";
import { Diary } from "../three/diary";
import { outcome, RollKit, type Roll } from "../three/rollkit";
import { Globe, makeSpace } from "../three/arena";
import { Geyser, IceMine } from "../three/turn2";
import { card } from "../three/works";
import { DustWall, StormFlat, Veil } from "../three/storm";
import { text3 } from "../three/text3d";
import { lightBudget } from "../three/lights";
import { createPart8 } from "../part8/world";
import { W9 as W } from "../cues";

type V3 = [number, number, number];
const gy = (x: number, z: number) => heightAt(x, z);
const C0: V3 = [-66, 0.45, -98], MINE: V3 = [-42, 0, -98], SPACE = 24032, FLAT = 24338, WIN = W.n7 + 8;
const k = (f: number, p: V3, l: V3, fov: number): Key => ({ f, v: [...p, ...l, fov] });
const KV: Key[] = [
  k(21772, [-71.39, 1.92, -98], [-66.2, 1.84, -98.1], 57), k(21900, [-71.4, 1.93, -97.97], [-66.2, 1.9, -97.9], 56), k(22090, [-71.38, 1.94, -97.94], [-66.2, 1.96, -97.7], 56), k(22236, [-71.3, 1.9, -97.98], [-66.4, 1.72, -97.95], 53), k(22330, [-71.32, 1.95, -98], [-66.6, 1.62, -97.95], 52), k(22470, [-71.2, 2.02, -98], [-66.4, 1.85, -98], 52),
  k(22502, [-70.4, 2.6, -97.9], [-62, 3.0, -97.8], 55), k(22530, [-64.5, 3.75, -97.6], [-54, 3.7, -97.4], 56), k(22556, [-55, 3.9, -96.6], [-45, 3.6, -97], 54), k(22596, [-48.0, 4.4, -80.0], [-46.6, 3.4, -96], 52), k(22668, [-46.2, 3.4, -78.6], [-46.4, 3.4, -96.6], 52), k(22780, [-43.4, 3.0, -79.6], [-43.4, 3.3, -96.8], 49),
  k(22838, [-34.6, 5.0, -80.4], [-34.6, 2.4, -92.4], 49), k(22934, [-33.8, 4.9, -80.8], [-34.0, 2.3, -92.4], 48), k(22990, [-36.0, 4.2, -77.6], [-38, 4.4, -95], 51), k(23054, [-36.0, 3.9, -80.0], [-38, 4.3, -96], 50),
  k(23116, [-33.4, 2.75, -100.8], [-32.6, 2.42, -106.8], 45), k(23260, [-32.8, 2.6, -101.1], [-32.4, 2.45, -106.8], 45), k(23480, [-32.6, 2.55, -101.5], [-32.35, 2.45, -106.8], 44),
  k(23584, [27, 27, -18], [29, 10.5, -118], 54), k(23660, [29, 28.5, -15], [29, 11, -118], 54), k(23830, [29, 27, -18], [29, 13.5, -118], 54), k(23880, [29, 25.5, -21], [29, 20, -118], 55), k(24010, [29, 23, -27], [29, 23, -118], 55), k(24040, [29, 23, -29], [29, 23, -118], 55),
];
const KS: Key[] = [k(24028, [-1.3, 0.9, 8.6], [-0.6, 0.1, 0], 42), k(24150, [-0.5, 0.6, 7.6], [-0.55, 0.05, 0], 42), k(24284, [0.2, 0.35, 7.3], [-0.45, 0.0, 0], 42), k(24340, [1.9, 0.1, 2.5], [2.0, -0.02, 0], 46)];
const KF: Key[] = [k(24336, [4.6, 2.9, 6.8], [0.3, 1.2, 0], 44), k(24430, [3.9, 1.75, 5.5], [0.25, 1.2, 0], 41), k(24540, [2.6, 1.5, 4.6], [0.15, 1.3, 0.1], 38), k(24680, [1.5, 1.45, 3.75], [0.05, 1.42, 0.2], 36)];

export function createPart9(renderer: THREE.WebGLRenderer, env: THREE.Texture) {
  const p8 = createPart8(renderer, env), { p7, p6, p5, reg, seatL } = p8, { V, bots, idle, put } = p5, scene = p5.valleyScene, camera = p5.cam5, lens = p5.lens5, world: World = { scene, camera, lens, update: () => undefined };
  // the vote
  const cards = (["air2", "stop", "rest"] as const).map((c) => { const m = card(c); m.rotation.y = -Math.PI / 2; scene.add(m); return m; }), ask = label("VOTE YES?", 0.125, PAL.white, 1.15, 900, 4), yes = label("YES", 1.15, PAL.lime, 1.3, 900, 10); [ask, yes].forEach((l) => { l.rotation.y = -Math.PI / 2; scene.add(l); });
  // the mine, and everyone who can pull
  const mine = new IceMine([MINE[0], gy(MINE[0], MINE[2]), MINE[2]]), water = new Geyser([MINE[0] + 0.6, gy(-41, -97) + 0.4, MINE[2] + 1.2]), rope = mesh(new THREE.CylinderGeometry(0.05, 0.05, 1, 12), paint(PAL.yellow)), ropeB = mesh(new THREE.CylinderGeometry(0.05, 0.05, 1, 12), paint(PAL.yellow)); scene.add(mine.root, water.mesh, rope, ropeB);
  const hands = Array.from({ length: 18 }, (_, i) => { const c = new Colonist({ ...EXTRAS[(i * 5 + 2) % 11], hair: "helmet", trim: [PAL.lime, PAL.cyan, PAL.green][i % 3] }, i + 210); c.root.scale.setScalar(1.12); scene.add(c.root); return c; });
  const R = (at: V3, scale: number, odds: number, n: number, verdict: string, color: string, t: [number, number, number, number, number], yaw = 0, aside = 0): Roll => ({ aside, at, scale, odds, n, verdict, color, yaw, show: t[0], oddsAt: t[1], rollAt: t[2], land: t[3], hide: t[4] });
  const kit = new RollKit([R([-67.7, C0[1], -97.95], 0.43, 55, 42, "YES", outcome(55, 42), [22286, W.o55 - 4, W.roll1 - 28, W.n42 + 4, 22482], -Math.PI / 2, 1.5), R([-32.4, gy(-32.4, -90.8), -90.8], 0.64, 40, 7, "HUGE WIN", outcome(40, 7), [22796, W.o40 - 4, W.roll2 - 28, W.n7 + 4, 23052])], [55, 40]); scene.add(kit.root);
  // eleven answers
  const diary = new Diary({ title: "JUNIPER'S DIARY", day: "TURN 2", main: PAL.green, lite: PAL.lime, paper: [0.0, 0.07, 0.07], size: 0.118, rows: [["Two", "days."], ["I", "recalculated", "it"], ["eleven", "times."], ["It", "was", "still", "two", "days."]], hot: ["eleven", "two", "days."] }); diary.root.scale.setScalar(1.22); scene.add(diary.root);
  const answers = Array.from({ length: 11 }, () => { const l = label("2 DAYS", 0.15, PAL.white, 1.1, 900, 4), g = group(mesh(rbox(0.82, 0.3, 0.03, 0.06), glow(PAL.green, 1.2), [0, 0, -0.03]), mesh(rbox(0.78, 0.26, 0.03, 0.05), matte("#02201C"), [0, 0, -0.018])); l.position.z = 0.008; g.add(l); scene.add(g); return g; });
  // everyone, yet
  const big = (t: string, size: number, c: string, e = 0.3) => { const m = text3(t, size, matte(c, { emissive: col(c, e), roughness: 0.8 }), paint("#3A0E9E", { roughness: 0.35 })); scene.add(m); return m; };
  const CX = [-58, 0, 58, 116], count = CX.map(() => big("1,000", 6, PAL.white, 0.5)), alive = CX.map(() => { const l = label("ALIVE", 3.1, PAL.yellow, 1.15, 900, 10); scene.add(l); return l; }), m12 = big("MONTH 12", 10.5, PAL.yellow, 0.5), dust = big("DUST SEASON", 7.4, PAL.white, 0.42), wall = new DustWall(); scene.add(wall.root);
  // orbit
  const space = new THREE.Scene(); space.environment = env; space.environmentIntensity = 0.5; space.add(makeSpace(renderer)); const globe = new Globe(PAL.orange, 7); globe.root.position.set(1.75, 0, 0); space.add(globe.root); const y18 = text3("2018", 1.12, matte(PAL.yellow, { emissive: col(PAL.yellow, 0.4), roughness: 0.8 }), paint("#5A1AD0")), real = label("A REAL STORM", 0.34, PAL.white, 1.15, 900, 6), sunS = new THREE.DirectionalLight("#FFD8B0", 2.4); sunS.position.set(-5, 5, 7); space.add(y18, real, sunS, new THREE.HemisphereLight("#8A60FF", "#30007A", 0.6));
  const flat = new StormFlat(env), veil = new Veil(); [scene, space, flat.scene].forEach((s) => veil.add(s));
  const spot = new THREE.SpotLight("#E8FFF0", 0, 34, 0.7, 0.8, 1.2); scene.add(spot, spot.target); const look = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), a3 = new THREE.Vector3(), b3 = new THREE.Vector3(), d3 = new THREE.Vector3(), budget = lightBudget(scene);
  const string = (m: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3, on: boolean) => { m.visible = on; if (!on) return; d3.copy(b).sub(a); const L = d3.length(); m.position.copy(a).addScaledVector(d3, 0.5); m.quaternion.setFromUnitVectors(up, d3.divideScalar(L)); m.scale.set(1, L, 1); };

  world.update = (f: number) => {
    const where = f < SPACE ? 0 : f < FLAT ? 1 : 2, v = track(where === 0 ? KV : where === 1 ? KS : KF, f), h = where ? 0.012 : f < 22500 ? 0.008 : 0.022;
    const shake = pulse(f, W.n42 + 6, 9) * 0.012 + pulse(f, WIN, 12) * 0.1 + pulse(f, W.month + 2, 10) * 0.35 + (where === 2 ? 0.006 * (1 - ss(f, 24590, 24660)) : 0) + 0.05 * inOut(f, 23960, 24030, 20);
    camera.position.set(v[0] + wob(f, 1, 260) * h, v[1] + wob(f, 2, 310) * h + Math.sin(f * 1.9) * shake, v[2]); look.set(v[3] + wob(f, 3, 280) * h, v[4] + wob(f, 4, 330) * h, v[5]); camera.up.set(0, 1, 0); camera.lookAt(look); camera.rotateZ(-0.05 * inOut(f, 22556, 22620, 24) + 0.05 * inOut(f, 23490, 23560, 30) + (where === 2 ? 0.035 * (1 - ss(f, 24336, 24440)) : 0)); camera.fov = v[6]; camera.updateProjectionMatrix();
    veil.update(f, Math.max(ss(f, 23984, SPACE - 4) * (1 - ss(f, SPACE + 4, 24078)), ss(f, 24300, FLAT - 4) * (1 - ss(f, FLAT + 2, 24396)), 0.0), where === 2 ? 1 - 0.25 * ss(f, FLAT, 24400) : 1);
    lens.exposure = 1.07; world.camera = camera; world.lens = lens;
    const F = track(where === 0 ? [{ f: 21772, v: [5.2, 0.07] }, { f: 22090, v: [4.7, 0.07] }, { f: 22236, v: [2.2, 0.06] }, { f: 22330, v: [3.6, 0.07] }, { f: 22470, v: [4.2, 0.07] }, { f: 22530, v: [16, 0.04] }, { f: 22596, v: [15, 0.06] }, { f: 22780, v: [16.4, 0.06] }, { f: 22838, v: [10.4, 0.06] }, { f: 22934, v: [10, 0.07] }, { f: 23054, v: [17, 0.05] }, { f: 23116, v: [6, 0.1] }, { f: 23480, v: [5.2, 0.1] }, { f: 23584, v: [110, 0.02] }, { f: 24040, v: [110, 0.02] }] : where === 1 ? [{ f: 24028, v: [8.4, 0.03] }, { f: 24284, v: [6, 0.03] }, { f: 24340, v: [1.2, 0.02] }] : [{ f: 24336, v: [8, 0.05] }, { f: 24430, v: [6.6, 0.07] }, { f: 24540, v: [5, 0.1] }, { f: 24680, v: [3.7, 0.13] }], f); lens.focus = F[0]; lens.aperture = F[1];

    if (where === 1) { world.scene = space; globe.update(f, 1, 0.97 * ss(f, 24150, 24282), 1); const a = sp(f, 24058, "HEAVY_SLAM"), o = ss(f, 24286, 24312); y18.visible = f > 24054; y18.position.set(-3.1, 0.5 + (1 - a) * 3, 0.6); y18.scale.setScalar(1 - o); const r2 = clamp01(sp(f, W.real - 4, "SNAPPY_POP")) * (1 - o); real.visible = r2 > 0.01; real.position.set(-3.1, -0.42, 0.7); real.scale.setScalar(Math.max(0.001, r2)); return; }
    if (where === 2) { world.scene = flat.scene; const gone = ss(f, 24350, 24440); flat.update(f, { day: 1 - 0.9 * gone - 0.07 * ss(f, 24560, 24650), wind: 1 - 0.55 * ss(f, 24560, 24680), dust: 0.15 + 0.85 * ss(f, 24360, 24600), awake: 1 - ss(f, W.sleep2 - 22, W.sleep2 + 30), led: (1 - ss(f, W.woke, W.upEnd)) * (f > 24570 ? 0.35 + 0.65 * (Math.sin(f * 0.16) > 0 ? 1 : 0) : 1) }); return; }

    world.scene = scene; p6.hideAll6(); p7.hideAll7(); p8.hideAll8(); reg.root.visible = p7.mine.root.visible = false; p6.shell.visible = true; Object.values(bots).forEach((b) => (b.root.visible = false)); const J = bots.juniper;
    const night = f < 22500 ? 0.58 : f < 23060 ? lerp(0.58, 0.04, ss(f, 22500, 22590)) : lerp(0.04, 0.72, ss(f, 23050, 23110)) - 0.45 * ss(f, 23490, 23580) + 0.4 * ss(f, 23790, 23860), at: V3 = f < 22520 ? [-50, 0, -98] : f < 22800 ? [-44, 0, -95] : f < 23070 ? [-37, 0, -94] : f < 23500 ? [-30, 0, -108] : [29, 0, -112]; V.light(f, night, camera.position, look, at, f > 23500 ? 78 : 18);

    // ── your vote ──
    const cv = f < 22640, co = p6.council; co.root.visible = p8.you.visible = cv; co.offHide = true; seatL.intensity = cv ? 10 : 0; if (cv) {
      const own = clamp01(sp(f, W.yes - 6, "SNAPPY_POP")), ready = inOut(f, W.doYou, W.yes - 8, 12) * (0.12 + 0.3 * Math.abs(Math.sin(f / 9)));
      co.update(f, { room: 1, power: 1, votes: [0, 1, 2, 3, 4, 5, 6].map((i) => (i === 3 ? Math.max(own, ready) : clamp01(sp(f, W.yes - 2 + Math.abs(i - 3) * 5, "SNAPPY_POP")))), press: 0, holo: 0, ok: 0, night: 0, diary: 0, written: [] }); co.viewMesh.visible = false;
      co.folk.forEach((c, i) => { const b = Math.sin(f / 22 + i), me = i === 3, u = clamp01(sp(f, W.yes - 2 + Math.abs(i - 3) * 5, "SNAPPY_POP")); c.head.visible = !me; c.pose({ sit: 1, spine: [0.07 + 0.02 * b, 0, 0], head: [0.06, me ? 0 : Math.sign(3 - i) * 0.7 * (1 - ss(f, 22250, 22290)), 0], shL: [0.75, 0, 0.08], elL: 0.85, shR: [me ? 0.75 : lerp(0.75, 2.95, u), 0, me ? -0.08 : lerp(-0.08, -0.3, u)], elR: me ? 0.85 : lerp(0.85, 0.12, u) } as CPose); c.puff(-1); });
      const back = ss(f, 22270, 22310); put(J, lerp(-66.1, -64.3, back), lerp(-98.1, -100.3, back), -Math.PI / 2 + 0.1 * back, 1); J.root.position.y = C0[1] + 0.03; let p: Pose = idle(f, 0, 0.7); p = blendPose(p, { ...p, shL: [0.6, 0, 0.5], elL: 1.0, wrL: [0, 1.4, 0], curlL: 0.1, shR: [0.6, 0, -0.5], elR: 1.0, wrR: [0, -1.4, 0], curlR: 0.1, head: [0.08, 0, 0.04] }, 1 - ss(f, 21900, 21930)); p = blendPose(p, { ...p, shL: [1.3, 0, 0.75], elL: 0.35, wrL: [0, 1.2, 0], curlL: 0.1, shR: [0.3, 0, -0.2], elR: 0.7, head: [0.02, 0.3, 0] }, inOut(f, 21960, 22180, 20)); p = blendPose(p, { ...p, shL: [0.7, -0.6, 0.1], elL: 1.75, shR: [0.7, 0.6, -0.1], elR: 1.75, head: [0.14, 0, 0.06] }, inOut(f, 22196, W.yes - 10, 20)); p = blendPose(p, { spine: [0.3, 0, 0], chest: [0.14, 0, 0], head: [0.16, 0, 0], shR: [0.75, 0.95, -0.12], elR: 1.75, shL: [-0.2, 0, 0.22], elL: 0.3 }, ss(f, W.yes + 4, W.yes + 24)); J.pose(p); J.power(1); J.live(f);
    }
    cards.forEach((c, i) => { const q = clamp01(sp(f, [W.two - 8, W.stop - 6, W.sleep - 4][i], "SNAPPY_POP")) * (1 - ss(f, 22262 + i * 4, 22282 + i * 4)); c.visible = q > 0.01; c.position.set(-66.9, C0[1] + 2.05 + 0.03 * Math.sin(f / 28 + i), [-100.25, -96.2, -94.75][i]); c.rotation.y = -Math.PI / 2 + [0.38, -0.3, -0.55][i]; c.scale.setScalar(Math.max(0.001, q * 1.08)); });
    { const a = clamp01(sp(f, W.vote - 6, "SNAPPY_POP")) * (1 - ss(f, 22284, 22298)); ask.visible = a > 0.01; ask.position.set(-70.2, C0[1] + 1.2, -98); ask.scale.setScalar(Math.max(0.001, a * (1 + 0.05 * Math.sin(f / 7)))); const y = clamp01(sp(f, W.yes - 3, "SNAPPY_POP")) * (1 - ss(f, 22506, 22520)); yes.visible = y > 0.01; yes.position.set(-60, 5.0, -97.9); yes.scale.setScalar(Math.max(0.001, y * 1.3)); }

    // ── every spare pair of hands ──
    const mv = f > 22500 && f < 23600, raise = ss(f, 22588, 22662) + 0.03 * Math.sin(f / 5) * inOut(f, 22588, 22650, 8), run = ss(f, W.once, W.time); mine.root.visible = mv; if (mv) { mine.update(f, 0.06 + 0.94 * run + 0.7 * ss(f, WIN, WIN + 14) * (1 - ss(f, 23060, 23110))); mine.lean(1 - raise); } water.mesh.visible = false; if (f > WIN && f < 23120) water.update(f, WIN, ss(f, WIN, WIN + 24) * (1 - ss(f, 23070, 23120)));
    mine.topAt(a3); const pull = ss(f, 22588, 22662), rp = mv && f < 22790; string(rope, a3, b3.set(-51.4 - 1.6 * pull, gy(-52, -88) + 1.15, -89.2 + 0.5 * pull), rp && f < 22740); mine.topAt(a3); string(ropeB, a3, b3.set(-52.4 - 1.6 * pull, gy(-52, -94) + 1.15, -94.6), rp && f < 22740);
    hands.forEach((c, i) => { c.root.visible = f > 22500 && f < 23110; if (!c.root.visible) return; const team = i < 5 ? 0 : i < 10 ? 1 : 2, j = team === 2 ? i - 10 : i % 5, heave = Math.sin(f / 5 + i * 0.3), w2 = ss(f, 22700 + j * 5, 22780 + j * 5), win = ss(f, WIN + 4 + (i % 6) * 2, WIN + 14 + (i % 6) * 2); const base: V3 = team === 0 ? [-50.4 - j * 0.95 - 1.6 * pull, 0, -89.6 + j * 0.24 + 0.5 * pull] : team === 1 ? [-51.4 - j * 0.85 - 1.2 * pull, 0, -94.7 + j * 0.05] : [-38.2 + (j % 4) * 1.0 - 0.7 * pull, 0, -94.3 + Math.floor(j / 4) * 1.5 - (j % 2) * 0.3]; const goal: V3 = [-48.6 + (i % 9) * 1.25 + (i > 8 ? 0.6 : 0), 0, -92.6 + Math.floor(i / 9) * 1.5]; const x = lerp(base[0], goal[0], w2), z = lerp(base[2], goal[2], w2), hop = win * Math.abs(Math.sin(f / 7 + i * 1.3)) * 0.35; c.root.position.set(x, gy(x, z) + hop, z); const moving = w2 > 0.02 && w2 < 0.98; c.root.rotation.y = moving ? Math.atan2(goal[0] - base[0], goal[2] - base[2]) : w2 >= 0.98 ? (win > 0.5 ? (i % 3 - 1) * 0.6 : Math.PI + (i - 9) * 0.06) : team < 2 ? Math.atan2(-42 - x, -97 - z) : -1.75; const st = Math.sin(f * 0.4 + i);
      c.pose(win > 0.02 ? { spine: [-0.08, 0, 0], head: [-0.2, 0, 0], shL: [2.7 + 0.2 * st, 0, 0.3], elL: 0.3, shR: [2.7 - 0.2 * st, 0, -0.3], elR: 0.3 } : moving ? { spine: [0.15, 0, 0], shL: [0.7 * st, 0, 0.1], elL: 1.1, shR: [-0.7 * st, 0, -0.1], elR: 1.1, legL: -0.6 * st, knL: 0.4 + 0.4 * st, legR: 0.6 * st, knR: 0.4 - 0.4 * st } : w2 >= 0.98 ? { spine: [0.04, 0, 0], head: [-0.15, 0, 0], shL: [0.5, -0.5, 0.1], elL: 1.6, shR: [0.5, 0.5, -0.1], elR: 1.6 } : team < 2 ? { spine: [-0.34 - 0.08 * heave, 0, 0], head: [0.2, 0, 0], shL: [1.35, -0.1, 0], elL: 0.35 + 0.15 * heave, shR: [1.35, 0.1, 0], elR: 0.35 + 0.15 * heave, legL: 0.35, knL: 0.1, legR: -0.1, knR: 0.3 } : { spine: [0.34 + 0.05 * heave, 0, 0], head: [-0.15, 0, 0], shL: [1.75, 0, 0.05], elL: 0.35, shR: [1.75, 0, -0.05], elR: 0.35, legL: 0.3, knL: 0.3, legR: -0.4, knR: 0.1 }); c.live(f); });
    if (f > 22520 && f < 23076) { put(J, -37.0, -91.6, f < 22800 ? -1.0 : lerp(-1.0, 0.6, ss(f, 22800, 22830)), 1.15); let p: Pose = idle(f, 0); const call = inOut(f, 22560, 22670, 16), b = Math.sin(f / 9); p = blendPose(p, { ...p, shL: [2.3 + 0.3 * b, 0, 0.3], elL: 0.4, shR: [2.3 + 0.3 * b, 0, -0.3], elR: 0.4, spine: [-0.05, 0, 0] }, call); p = blendPose(p, { ...p, shL: [0.65, -0.7, 0.1], elL: 1.7, shR: [0.65, 0.7, -0.1], elR: 1.7 }, inOut(f, 22790, W.n7, 18)); p = blendPose(p, { ...p, spine: [-0.1, 0, 0], shL: [2.6, 0, 0.5], elL: 0.4, shR: [2.6, 0, -0.5], elR: 0.4, head: [-0.2, 0, 0] }, ss(f, WIN + 2, WIN + 18)); J.pose(p); J.power(1); J.live(f); spot.position.set(-38, 8, -83); spot.target.position.set(-38, 1.5, -93); }
    kit.update(f);
    const tv = f > 22530; p6.tank.root.visible = tv; if (tv) p6.tank.update(f, 0.07 + 0.42 * ss(f, WIN + 10, 23330), 1 - ss(f, WIN + 30, 23160), f > WIN ? 0.8 : 0.15);

    // ── eleven times ──
    if (f >= 23076 && f < 23580) { put(J, -33.5, -106.9, 0.12, 1.12); let p: Pose = idle(f, 0); p = blendPose(p, { ...p, shL: [0.95, -0.1, 0.2], elL: 1.35, wrL: [0, 1.2, 0], curlL: 0.15, head: [0.12, 0.34, 0.03] }, inOut(f, 23090, W.w[2] - 4, 16)); p = blendPose(p, { ...p, shR: [1.15, 0.3, -0.1], elR: 1.5, pointR: true, curlR: 0.8, shL: [0.95, -0.1, 0.2], elL: 1.35, head: [-0.12, 0.25 * Math.sin(f / 9), 0] }, inOut(f, W.w[2], W.w[6] + 14, 12)); p = blendPose(p, { ...p, spine: [0.1, 0, 0], head: [0.34, 0.1, 0.04], shL: [0.1, 0, 0.1], elL: 0.25, shR: [0.1, 0, -0.1], elR: 0.25 }, ss(f, W.w[7] - 6, W.w[7] + 22)); J.pose(p); J.power(1, 1 - 0.25 * ss(f, 23400, 23440)); J.live(f); spot.position.set(-30, 7, -99); spot.target.position.set(-33, 1.6, -106.9); }
    const dk = clamp01(sp(f, W.diary - 4, "SNAPPY_POP")) * (1 - ss(f, 23492, 23510)); diary.update(dk, W.w.map((x) => clamp01(sp(f, x - 3, "SNAPPY_POP")))); diary.root.position.set(-31.6, gy(-29, -106) + 2.12 + 0.012 * Math.sin(f / 46), -106.3); diary.root.rotation.y = -0.2 + 0.02 * Math.sin(f / 70);
    answers.forEach((g, i) => { const q = clamp01(sp(f, W.w[2] + 4 + i * 7.4, "SNAPPY_POP")) * (1 - ss(f, 23488 + i, 23504 + i)), an = Math.PI * (0.98 - (0.96 * i) / 10), red = pulse(f, W.w[9], 20); g.visible = q > 0.01; g.position.set(-32.6 + Math.cos(an) * 2.75, gy(-30, -106) + 2.32 + Math.sin(an) * 1.62 + 0.02 * Math.sin(f / 24 + i), -107.0); g.scale.setScalar(Math.max(0.001, q * (1 + 0.12 * red))); g.rotation.y = -0.1; });
    spot.intensity = f > 22520 && f < 23076 ? 30 : f >= 23076 && f < 23540 ? 30 : 0;

    // ── everyone, yet ──
    const wv = f > 23470; p6.humans.root.visible = wv; if (wv) { const near = 1 - 0.86 * inOut(f, W.closest - 6, W.everyoneEnd + 6, 22) * (0.8 + 0.2 * Math.sin(f * 0.5)); V.colonies[0].life(near, f, AI.juniper.main); p6.humans.life(1, f, PAL.cyan); }
    CX.forEach((x, i) => { const a = sp(f, W.nobody - 6 + i * 5, "HEAVY_SLAM"), o = ss(f, 23838 + i * 2, 23858 + i * 2), on = f > W.nobody - 8 + i * 5 && o < 1; count[i].visible = on; count[i].position.set(x * 0.93 + 2, 30 + (1 - a) * 22 + o * 34, -132); const l = clamp01(sp(f, W.died - 4 + i * 4, "SNAPPY_POP")) * (1 - o); alive[i].visible = l > 0.01; alive[i].position.set(x * 0.93 + 2, 25.2, -131.4); alive[i].scale.setScalar(Math.max(0.001, l)); });
    const wk = ss(f, W.yet - 10, 23990); wall.update(f, 0.18 * ss(f, W.yet - 12, W.yet + 24) + 0.82 * wk, lerp(lerp(-250, -165, ss(f, W.yet, 23990)), -44, ss(f, 23976, 24030)));
    { const a = sp(f, W.month - 4, "HEAVY_SLAM"), b = sp(f, W.dust - 4, "HEAVY_SLAM"), o = ss(f, 24012, 24030); m12.visible = f > W.month - 6 && o < 1; m12.position.set(29, 38.5 + (1 - a) * 34, -106); dust.visible = f > W.dust - 6 && o < 1; dust.position.set(29, 25.4 + (1 - b) * 40, -104); const q = pulse(f, W.month + 8, 9) * Math.sin((f - W.month) * 0.6); m12.scale.set(1 + q * 0.08, 1 - q * 0.12, 1); }
    void rnd; budget();
  };
  return Object.assign(world, { p8, p7, p6, p5, mine, wall, veil, flat, hideAll9: () => { [ask, yes, mine.root, water.mesh, rope, ropeB, kit.root, diary.root, m12, dust, wall.root, ...cards, ...answers, ...count, ...alive].forEach((o) => (o.visible = false)); hands.forEach((c) => (c.root.visible = false)); spot.intensity = 0; } });
}
