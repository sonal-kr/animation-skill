/**
 * Part 6 (global frames 13758–16640), same valley, same shot:
 *   Cinder at the window → Juniper leaves its rocket alone → through the round window into the council house (cooler, sleep shifts, less air: yes)
 *   → the spare-parts machine (45 %, roll 85: falls apart) → MONTH 2: a giant die rolls across the desert (20 %, roll 10) and every bank stops in the same frame
 *   → Cinder's spiders: 20 days; everyone else: six weeks → Juniper's tank, DAY 127, EMPTY → back to the council for the rocket (75 %, roll 44) → yes, just in time.
 */
import * as THREE from "three";
import { AI, PAL } from "../palette";
import type { World } from "../three/engine";
import { clamp01, inOut, lerp, pulse, rnd, sp, ss, track, wob, type Key } from "../three/anim";
import { col, label, matte, mesh, paint } from "../three/mats";
import { blendPose, type Pose } from "../three/robot";
import { Colonist, EXTRAS, type CPose } from "../three/colonist";
import { Colony, heightAt, Tank } from "../three/exterior";
import { Council } from "../three/inside";
import { Hose } from "../three/valley";
import { Bank, card, councilShell, SpareMachine, Spider } from "../three/works";
import { outcome, RollKit, type Roll } from "../three/rollkit";
import { text3, textGeo } from "../three/text3d";
import { createPart5 } from "../part5/world";
import { beam } from "../three/inside";
import { lightBudget } from "../three/lights";
import { halo } from "../three/mats";
import { W6 as W } from "../cues";

type V3 = [number, number, number];
const gy = (x: number, z: number) => heightAt(x, z);
const C0: V3 = [-66, 0.45, -98], HAND = 13850, BREAK = 15188;
const k = (f: number, p: V3, l: V3, fov: number): Key => ({ f, v: [...p, ...l, fov] });
const KEYS: Key[] = [
  k(13758, [0.35, 2.5, -109.8], [-4.9, 2.2, -113.7], 41), k(13772, [0.4, 2.5, -109.7], [-4.9, 2.2, -113.7], 41), k(13806, [-2.5, 3.9, -101.5], [-20, 3.8, -114], 48), k(13842, [-25, 4.0, -99.5], [-42, 4.4, -116], 48), k(13878, [-37.4, 3.0, -104.6], [-43.4, 2.9, -113.6], 44),
  k(13912, [-41.5, 3.7, -98.6], [-58, 3.9, -98.4], 48), k(13954, [-55.6, 3.8, -97.2], [-70, 2.8, -97.8], 52), k(13992, [-60.6, 3.2, -94.4], [-70.5, 2.5, -97.6], 50), k(14120, [-60.9, 3.1, -94.9], [-70.5, 2.5, -97.7], 49), k(14250, [-61.4, 2.9, -95.6], [-70.5, 2.35, -97.9], 48),
  k(14296, [-54.8, 3.9, -96.6], [-62, 3.2, -99.4], 52), k(14336, [-48.4, 3.3, -90.6], [-49.2, 2.2, -103.4], 48), k(14420, [-47.2, 2.8, -92.2], [-48.7, 2.0, -103.4], 46), k(14486, [-48.3, 2.75, -90.4], [-48.6, 1.95, -101], 46), k(14560, [-47.8, 2.6, -91.4], [-47.9, 1.9, -100], 45), k(14600, [-47.4, 2.5, -92.0], [-47.4, 1.95, -101], 44), k(14650, [-47.8, 2.9, -91.0], [-48.4, 2.2, -103], 46),
  k(14712, [-18, 20, -54], [0, 12, -125], 52), k(14782, [29, 29, -14], [29, 10, -118], 54), k(14970, [28, 26, -20], [28, 9, -112], 53), k(15052, [14, 22, -22], [12, 12, -102], 53), k(15110, [-11, 19, -25], [-15, 18, -98], 53), k(15158, [26, 24, -18], [28, 8, -124], 55), k(15236, [24, 20, -28], [26, 7, -124], 54),
  k(15318, [-9.5, 5.2, -102.5], [-13.2, 3.0, -121], 48), k(15400, [-11, 4.4, -105], [-14, 2.9, -121], 47), k(15570, [-15.6, 4.3, -105.4], [-13.8, 3.5, -121], 47), k(15632, [32, 6.2, -101], [43, 3.6, -121], 49), k(15716, [42.6, 4.5, -104.8], [44.4, 3.6, -121], 47),
  k(15790, [-16, 7.4, -90], [-19.5, 6.4, -114], 47), k(15840, [-22.6, 5.9, -90.6], [-20.2, 6.3, -114], 46), k(16070, [-21.4, 5.6, -92.0], [-20, 6.1, -114], 46),
  k(16118, [-36, 5.0, -93], [-58, 4.2, -98], 49), k(16170, [-55.2, 3.9, -97.6], [-70, 2.9, -98], 52), k(16226, [-60.6, 3.5, -94.7], [-69.6, 2.1, -98.3], 49), k(16370, [-61.4, 3.3, -95.0], [-69.4, 2.0, -98.3], 47), k(16440, [-62.4, 3.0, -95.8], [-69.3, 2.0, -98.2], 45), k(16530, [-61.6, 3.1, -95.4], [-70.4, 2.3, -98.1], 47),
  k(16566, [-55.4, 3.9, -97.2], [-66, 3.4, -98.4], 52), k(16606, [-45.4, 5.0, -94.4], [-37, 5.2, -115], 49), k(16640, [-42.6, 5.3, -95.2], [-34.6, 5.6, -115.4], 48),
];

export function createPart6(renderer: THREE.WebGLRenderer, env: THREE.Texture) {
  const p5 = createPart5(renderer, env), { V, bots, idle, put } = p5, scene = p5.valleyScene, world: World = { scene, camera: p5.cam5, lens: p5.lens5, update: () => undefined }, camera = p5.cam5, lens = p5.lens5;
  const humans = new Colony(4, false); humans.root.position.set(116, 0, -150); humans.sats.visible = false; scene.add(humans.root);
  const BX = [-70, -14, 44, 102], banks = BX.map((x, i) => { const b = new Bank([PAL.green, PAL.pink, PAL.orange, PAL.cyan][i]); b.root.position.set(x, gy(x, -122), -122.5); scene.add(b.root); return b; });
  const council = new Council(C0); council.root.rotation.y = -Math.PI / 2; council.viewMesh.visible = false; scene.add(council.root); const shell = councilShell(); shell.position.set(C0[0], C0[1] - 0.3, C0[2]); shell.rotation.y = -Math.PI / 2; scene.add(shell);
  const cold = new THREE.PointLight(PAL.azure, 0, 18, 1.4); cold.position.set(-67, 5.4, -97); scene.add(cold);
  const cards = (["cool", "sleep", "less", "rocket"] as const).map((c) => { const m = card(c); scene.add(m); return m; }), yes = label("YES", 1.05, PAL.lime, 1.3, 900, 10); yes.rotation.y = Math.PI / 2; scene.add(yes);
  const mach = new SpareMachine(); mach.root.position.set(-49, gy(-49, -104.2), -104.2); mach.root.rotation.y = 0.12; scene.add(mach.root);
  const crew = [2, 8, 4].map((e, i) => { const c = new Colonist({ ...EXTRAS[e], hair: "helmet", trim: PAL.lime }, i + 110); scene.add(c.root); return c; }), fixers = [0, 5, 9, 3].map((e, i) => { const c = new Colonist({ ...EXTRAS[e], hair: "helmet", trim: PAL.orange }, i + 120); scene.add(c.root); return c; });
  const spiders = Array.from({ length: 8 }, () => { const s = new Spider(); scene.add(s.root); return s; });
  const R = (at: V3, scale: number, odds: number, n: number, verdict: string, color: string, t: [number, number, number, number, number], yaw = 0): Roll => ({ at, scale, odds, n, verdict, color, yaw, show: t[0], oddsAt: t[1], rollAt: t[2], land: t[3], hide: t[4] });
  const kit = new RollKit([R([-48.6, gy(-48.6, -97.6), -97.6], 0.6, 45, 85, "IT FAILS", PAL.orange, [14434, W.o45 - 4, W.roll1 - 28, W.n85 + 4, 14650]), R([29, gy(29, -86) - 0.6, -86], 12, 20, 10, "BREAKDOWN", PAL.magenta, [14756, W.o20 - 4, W.roll2 - 62, W.n10 + 2, 15126]), R([-68.6, C0[1], -98], 0.52, 75, 44, "YES", outcome(75, 44), [16262, W.o75 - 4, W.roll3 - 26, W.n44 + 4, 16492], Math.PI / 2)], [45, 20, 75]); scene.add(kit.root);
  const big = (t: string, size: number, c: string) => { const m = text3(t, size, matte(c, { emissive: col(c, 0.24), roughness: 0.8 }), paint("#3A0E9E", { roughness: 0.35 })); m.castShadow = true; scene.add(m); return m; };
  const month = (() => { const m = text3("MONTH 2", 9.5, matte(PAL.yellow, { emissive: col(PAL.yellow, 0.55), roughness: 0.8 }), paint("#3A0E9E")); scene.add(m); return m; })(), d20 = big("20 DAYS", 1.7, PAL.lime), w6 = big("6 WEEKS", 1.7, PAL.orange), dayT = big("DAY", 1.7, PAL.white), empty = big("EMPTY", 1.75, PAL.magenta), dF = matte(PAL.orange, { emissive: col(PAL.orange, 0.3), roughness: 0.8 }), dS = paint("#3A0E9E"), digits = [0, 1, 2].map(() => { const g = new THREE.Group(); for (let d = 0; d < 10; d++) { const t = new THREE.Mesh(textGeo(String(d), 3.4, 0.24).geo, [dF, dS]); t.castShadow = true; g.add(t); } scene.add(g); return g; });
  const shafts = BX.map((x) => { const b = beam(PAL.magenta, 5, 8.5, 60, 0); b.position.set(x, 29, -122); scene.add(b); return b; }), plumes = Array.from({ length: 28 }, (_, i) => { const s = halo(i % 3 ? PAL.purple : PAL.magenta, 10, 0); scene.add(s); return s; });
  const tank = new Tank(); tank.root.position.set(-27, gy(-27, -114) - 0.1, -114); scene.add(tank.root); const feed = new Hose([[-38.8, 2.7, -116.8], [-37.2, 0.9, -114.8], [-35, 0.5, -113.4], [-32.8, 1.2, -113.6], [-31.6, 2.2, -114]], 0.26, PAL.green); scene.add(feed.root);
  const flash = new THREE.PointLight(PAL.magenta, 0, 60, 1.2); scene.add(flash); const look = new THREE.Vector3(), budget = lightBudget(scene);

  world.update = (f: number) => {
    if (f < HAND) { p5.update(f); } else p5.hideAll();
    world.scene = scene; world.camera = camera; world.lens = lens;
    const v = track(KEYS, f), h = f > 14680 && f < 15280 ? 0.16 : lerp(0.012, 0.022, ss(f, 13758, 13830)), shake = pulse(f, W.n85 + 18, 9) * 0.05 + pulse(f, W.roll2 - 30, 10) * 0.5 + pulse(f, BREAK + 2, 12) * 0.7 + pulse(f, W.n127 + 2, 8) * 0.05 + pulse(f, W.empty + 2, 10) * 0.09;
    camera.position.set(v[0] + wob(f, 1, 260) * h, v[1] + wob(f, 2, 310) * h + Math.sin(f * 1.9) * shake, v[2]); look.set(v[3] + wob(f, 3, 280) * h, v[4] + wob(f, 4, 330) * h, v[5]); camera.up.set(0, 1, 0); camera.lookAt(look); camera.rotateZ(0.06 * inOut(f, 13790, 13850, 30) + 0.05 * inOut(f, 15580, 15640, 26) - 0.06 * inOut(f, 15726, 15790, 28)); camera.fov = v[6];
    const inC = ss(f, 13930, 13975) * (1 - ss(f, 14256, 14300)) + ss(f, 16146, 16200) * (1 - ss(f, 16540, 16580)), cyc = 0.5 - 0.5 * Math.cos(clamp01((f - 14672) / 112) * Math.PI * 6);
    const night = f < HAND ? 1 - ss(f, 13776, 13846) : f < 14672 ? 0 : f < 14790 ? cyc * 0.95 : 0.35 * ss(f, BREAK, BREAK + 12) * (1 - ss(f, 15560, 15640)) + 0.5 * ss(f, 15900, 16040) * (1 - ss(f, 16090, 16120));
    const at: V3 = f < 13900 ? [-42, 0, -114] : f < 14670 ? [-52, 0, -101] : f < 15280 ? [30, 0, -104] : f < 15596 ? [-13, 0, -119] : f < 15740 ? [44, 0, -119] : f < 16100 ? [-21, 0, -112] : [-46, 0, -108]; if (f >= 13776) V.light(f, night, camera.position, look, at, f > 14670 && f < 15280 ? 78 : 17);
    p5.spotL.intensity = f < 13800 ? p5.spotL.intensity : 0; p5.rimL.intensity = f < 13800 ? p5.rimL.intensity : 0; if (f >= HAND) Object.values(bots).forEach((b) => (b.root.visible = false)); flash.intensity = 0;
    const down = ss(f, BREAK, BREAK + 10), colL = 1 - 0.72 * down * (1 - ss(f, 15500, 15620)); if (f > 14660) { V.colonies.forEach((c, i) => c.life(i === 1 ? Math.max(colL, ss(f, 15540, 15570)) : colL, f, [AI.juniper.main, AI.cinder.main, AI.ledger.main][i])); } humans.root.visible = f > 14650 && f < 15330; if (humans.root.visible) humans.life(colL, f, PAL.cyan);
    const draw = ss(f, 16592, 16700); V.rockets.juniper.update(f, 0.92 - 0.5 * draw, ss(f, 16546, 16578)); V.rockets.ledger.update(f, 0.8, 0); V.rockets.cinder.update(f, 0, 0, 0);

    // ── Juniper ──
    const J = bots.juniper; let p: Pose = idle(f, 0);
    if (f > 13786 && f < 13960) { const turn = ss(f, W.rocket2 ? W.rocket - 4 : 0, W.aloneEnd - 4); put(J, lerp(-43.8, -45.4, ss(f, 13866, 13930)), lerp(-111.9, -109.6, ss(f, 13866, 13930)), lerp(2.75, 0.15, turn) - 1.2 * ss(f, 13880, 13920), 1.12); p = blendPose(p, { ...p, shR: [1.6, 0, -0.2], elR: 0.3, curlR: 0.1, head: [-0.3, 0, 0] }, 1 - ss(f, W.leaves - 4, W.leaves + 22)); p = blendPose(p, { ...p, shL: [0.6, 0.55, 0.1], elL: 1.5, shR: [0.6, -0.55, -0.1], elR: 1.5, head: [0.08, 0, 0.05] }, inOut(f, W.rocket, 13900, 18)); J.pose(p); J.power(1); J.live(f); }
    const first = f >= 13960 && f < 14282, second = f > 16130 && f < 16568;
    if (first || second) { J.root.visible = true; J.root.position.set(first ? -66.2 : -66.9, C0[1] + 0.03, first ? -98.9 : -101.1); J.root.rotation.y = -Math.PI / 2 + (second ? -0.12 : 0.1); J.root.scale.setScalar(1); const show = first ? inOut(f, W.cooler - 18, 14180, 20) : inOut(f, W.council2 - 6, 16300, 20), bow = inOut(f, first ? W.yes - 2 : W.yes2 + 6, first ? 14280 : 16560, 16), wait = second ? inOut(f, 16330, 16450, 20) : 0; p = blendPose(p, { ...p, shL: [1.0, 0, 0.35], elL: 0.75, wrL: [0, 1.4, 0], curlL: 0.1, shR: [0.95, 0, -0.35], elR: 0.8, wrR: [0, -1.4, 0], curlR: 0.1, head: [-0.06, 0, 0] }, show); p = blendPose(p, { ...p, shL: [0.7, -0.7, 0.1], elL: 1.7, shR: [0.7, 0.7, -0.1], elR: 1.7, head: [0.16, 0, 0] }, wait); p = blendPose(p, { spine: [0.3, 0, 0], chest: [0.14, 0, 0], head: [0.16, 0, 0], shR: [0.75, 0.95, -0.12], elR: 1.75, shL: [-0.2, 0, 0.22], elL: 0.3 }, bow); J.pose(p); J.power(1); J.live(f); }
    const yard = f >= 14282 && f < 14700; if (yard) { const fail = ss(f, W.n85 + 8, W.n85 + 22); put(J, -46.1, -102.2, lerp(-0.75, -0.35, ss(f, 14440, 14480)), 1.12); p = blendPose(p, { ...p, shL: [1.25 + 0.12 * Math.sin(f / 7), 0, 0.25], elL: 0.6, shR: [1.1 + 0.12 * Math.cos(f / 8), 0, -0.3], elR: 0.7, curlL: 0.4, curlR: 0.4 }, inOut(f, 14300, 14440, 18)); p = blendPose(p, { ...p, shL: [0.65, -0.7, 0.1], elL: 1.7, shR: [0.65, 0.7, -0.1], elR: 1.7 }, inOut(f, 14470, W.n85 + 6, 18)); p = blendPose(p, { ...p, spine: [-0.1, 0, 0], shL: [1.9, -0.2, 0.4], elL: 1.9, shR: [1.9, 0.2, -0.4], elR: 1.9, head: [0.12, 0.2, 0.1], curlL: 0.1, curlR: 0.1 }, fail); J.pose(p); J.power(1, 1 - 0.3 * fail); J.live(f); }

    // ── the council house ──
    shell.visible = f > 13760 && f < 16660; const cv = council.root.visible = f > 13760 && (f < 14460 || f > 16104); if (cv) {
      const y1 = first ? 1 : 0, votes = [0, 1, 2, 3, 4, 5, 6].map((i) => Math.max(clamp01(sp(f, W.they + 2 + (6 - i) * 4, "SNAPPY_POP")) * (1 - ss(f, 14290, 14310)), clamp01(sp(f, W.vote - 8 + (6 - i) * 4, "SNAPPY_POP")) * (f > 16400 ? 1 : 0))); void y1;
      council.update(f, { room: lerp(0.5, 1, inC), power: 1, votes, press: 0, holo: 0, ok: 0, night: 0, diary: 0, written: [] }); council.viewMesh.visible = false;
      council.folk.forEach((c, i) => { const vt = votes[i], br = Math.sin(f / 22 + i), talk = i % 2 ? 0.16 : -0.16, chill = inOut(f, W.rooms, 14200, 30) * (i % 3 === 0 ? 1 : 0.3); c.pose({ sit: 1, spine: [0.06 + 0.02 * br, 0, 0], head: [0.02, wob(f, i + 2, 260) * 0.2 + talk * inOut(f, 14060, 14200, 20), 0], shL: [0.75 + 0.1 * chill, -0.5 * chill, 0.08], elL: 0.85 + 0.8 * chill, shR: [lerp(0.75, 2.95, vt), 0.5 * chill * (1 - vt), lerp(-0.08, -0.3, vt)], elR: lerp(0.85 + 0.8 * chill, 0.12, vt) } as CPose); const u = ((f + i * 11) % 110) / 110; c.puff(inOut(f, W.cooler, 14240, 24) > 0.02 ? clamp01((u - 0.4) / 0.5) : -1, 2.2 * inOut(f, W.cooler, 14240, 24)); });
    }
    cold.intensity = 60 * inOut(f, W.cooler - 4, 14240, 26);
    cards.forEach((c, i) => { const a = [W.cooler - 6, W.sleep - 6, W.breathes - 8, W.rocket2 - 10][i], o = i < 3 ? 14206 + i * 4 : 16300, q = clamp01(sp(f, a, "SNAPPY_POP")) * (1 - ss(f, o, o + 18)); c.visible = q > 0.01; c.position.set(-69.1, C0[1] + 3.55 + 0.04 * Math.sin(f / 28 + i), i < 3 ? -94.9 - i * 1.75 : -97.6); c.rotation.y = Math.PI / 2 - 0.25; c.scale.setScalar(Math.max(0.001, q * (i === 3 ? 1.25 : 1.05))); });
    { const a = f < 15000 ? clamp01(sp(f, W.yes - 4, "SNAPPY_POP")) * (1 - ss(f, 14290, 14304)) : clamp01(sp(f, W.yes2 - 4, "SNAPPY_POP")) * (1 - ss(f, 16566, 16580)); yes.visible = a > 0.01; yes.position.set(-69.6, C0[1] + 3.75, -97.4); yes.scale.setScalar(Math.max(0.001, a * (1 + 0.14 * pulse(f, f < 15000 ? W.yes : W.yes2, 10)))); }

    // ── more machines: no ──
    const bust = (f - W.n85 - 14) / 60; mach.root.visible = yard; if (yard) mach.update(f, ss(f, W.tries - 24, W.machines + 34), bust > 0 ? bust : 0);
    crew.forEach((c, i) => { c.root.visible = yard; if (!yard) return; const P: V3[] = [[-51.7, 0, -102.0], [-51.9, 0, -104.8], [-47.0, 0, -106.8]], s = Math.sin(f / 6 + i * 2), sh = ss(f, W.n85 + 14, W.n85 + 26); c.root.position.set(P[i][0] - sh * (i < 2 ? 0.7 : -0.5), gy(P[i][0], P[i][2]), P[i][2]); c.root.rotation.y = [1.3, 1.5, -1.0][i]; c.pose(sh > 0.5 ? { spine: [-0.15, 0, 0], head: [0.1, 0, 0], shL: [2.2, 0, 0.3], elL: 1.7, shR: [2.2, 0, -0.3], elR: 1.7 } : { spine: [0.15, 0, 0], shR: [1.2 + 0.4 * s, 0, -0.1], elR: 0.8, shL: [1.0 - 0.2 * s, 0, 0.1], elL: 0.9 }); c.live(f); });
    kit.update(f);

    // ── month two: the die turns on everyone ──
    { const a = sp(f, W.two - 8, "HEAVY_SLAM"), o = ss(f, 14764, 14786); month.visible = f > W.two - 10 && o < 1; month.position.set(6, 34 + (1 - a) * 40 + o * 40, -134); month.scale.set(1, 1, 1); month.rotation.x = -0.12; month.lookAt(camera.position.x, month.position.y, camera.position.z); }
    const dead = f - BREAK, fixC = ss(f, 15536, 15562); banks.forEach((b, i) => { const vis = f > 14650 && f < 15760; b.root.visible = vis; if (!vis) return; const run = i === 1 ? Math.max(1 - down, fixC) : 1 - down, spin = 0.22 * Math.min(f, BREAK) + 0.22 * 30 * (1 - Math.exp(-Math.max(0, dead) / 30)) + (i === 1 ? 0.22 * Math.max(0, f - 15548) : 0); b.update(f, run, f >= BREAK && !(i === 1 && fixC > 0.5) ? dead : -1, spin); }); shafts.forEach((b) => { const e = dead < 0 ? 0 : Math.min(1, dead / 3) * Math.exp(-dead / 46); b.visible = e > 0.01; b.material.uniforms.k.value = 0.95 * e; }); plumes.forEach((s, i) => { const t = (dead - (i % 7) * 7) / 150; s.visible = t > 0 && t < 1; if (!s.visible) return; s.position.set(BX[i % 4] + (rnd(i) - 0.5) * 13, 5 + t * (20 + rnd(i + 2) * 10), -121 + rnd(i + 4) * 5); s.scale.setScalar(5 + t * 15); (s.material as THREE.SpriteMaterial).color.copy(col(i % 3 ? PAL.purple : PAL.magenta, 0.34 * Math.sin(Math.PI * t))); }); if (dead >= 0 && dead < 40) { flash.position.set(camera.position.x, 14, -108); flash.intensity = 5200 * Math.exp(-dead / 9); }
    // Cinder's spiders, twenty days
    const C = bots.cinder; spiders.forEach((s, i) => { const t = ss(f, 15416 + i * 4, 15478 + i * 5), tp = i > 5, gx = -14 + [-6, -2, 2, 6, -4, 4, -6, 2][i] + (tp ? 0.6 : -0.7), gz = tp ? -122.6 : -119.6 + (i > 3 ? 0.9 : 0); s.root.visible = f > 15300 && f < 15640; if (!s.root.visible) return; const hop = tp ? Math.sin(clamp01((t - 0.6) / 0.4) * Math.PI) * 1.4 : 0; s.root.position.set(lerp(1.5 + i * 1.5, gx, t), gy(gx, gz) + (tp ? 3.75 * ss(t, 0.6, 1) : 0) + hop + 0.04 * Math.abs(Math.sin(f * 0.5 + i)), lerp(-115.6 + (i % 3) * 1.1, gz, t)); s.root.rotation.y = lerp(-Math.PI / 2, Math.PI, ss(t, 0.75, 1)); s.root.scale.setScalar(1.25); s.update(f, 1 - ss(t, 0.9, 1) + 0.15, f > 15484 ? 1 - ss(f, 15540, 15552) : 0, i); });
    if (f > 15330 && f < 15600) { put(C, -3.6, -115.2, -0.95, 1.2); C.pose({ ...idle(f, 2, 0.6), shR: [1.3 * inOut(f, W.cinder - 10, 15520, 22) + 0.05, 0.2, -0.2], elR: 0.35, pointR: true, curlR: 0.9, shL: [0.05, 0, 0.2], curlL: 0.8 }); C.power(1); C.live(f, { blink: false }); p5.spotL.position.set(3, 7, -106); p5.spotL.target.position.set(-10, 2, -118); p5.spotL.intensity = 26; }
    const T3 = (o: THREE.Mesh, a0: number, out: number, x: number, y: number, z: number, d: number) => { const a = sp(f, a0 - 6, "HEAVY_SLAM"), o2 = ss(f, out, out + 18), q = pulse(f, a0 + 3, 8) * Math.sin((f - a0) * 0.6); o.visible = f > a0 - 8 && o2 < 1; o.position.set(x, y + (1 - a) * d + o2 * d, z); o.scale.set(1 + q * 0.1, 1 - q * 0.15, 1); }; T3(d20, W.twenty, 15610, -14, 5.9, -120.5, 8); T3(w6, W.six, 15752, 44, 5.9, -120.5, 8);
    fixers.forEach((c, i) => { c.root.visible = f > 15560 && f < 15780; if (!c.root.visible) return; const x = 44 + [-5.4, -1.2, 2.6, 6.4][i], z = -119.2, s = Math.sin(f / (9 + i) + i * 2); c.root.position.set(x, gy(x, z), z); c.root.rotation.y = Math.PI + [0.4, -0.5, 0.3, -0.35][i]; c.root.scale.setScalar(1.15); c.pose(i === 2 ? { spine: [0.1, 0, 0], head: [0.1, 0.5 * s, 0], shR: [2.2, 0.4, -0.2], elR: 2.0, shL: [-0.3, 0, 0.6], elL: 1.6 } : { spine: [0.2 + 0.06 * s, 0, 0], head: [0.1, 0, 0], shR: [1.5 + 0.45 * s, 0, -0.1], elR: 0.8 - 0.3 * s, shL: [1.2, 0, 0.2], elL: 0.7 }); c.live(f); });
    if (f > 15560 && f < 15780) { const L = bots.ledger; put(L, 53.6, -116.6, -0.7, 1.15); L.pose({ ...idle(f, 1), shR: [0.7, 0.85, -0.12], elR: 1.65, shL: [0.6, -0.85, 0.12], elL: 1.7, head: [0.1, 0.1 * Math.sin(f / 12), 0] }); L.power(1); L.live(f); }

    // ── day 127 ──
    const race = ss(f, 15810, W.n127 + 20), undo = ss(f, 16076, 16108), tv = f > 15700; tank.root.visible = tv; const lvl = f < 16080 ? lerp(0.44, 0.05, race) * (1 - ss(f, W.n127End, W.empty + 4)) : lerp(0.02, 0.07, undo) + 0.42 * ss(f, 16598, 16690); if (tv) tank.update(f, lvl, f < 16090 ? clamp01(race * 1.1) : 1 - ss(f, 16600, 16640), f < 16090 ? 0.8 * (1 - ss(f, W.n127End, W.empty)) : 0.5);
    const day = Math.round(lerp(91, 127, race)), dv = ss(f, 15780, 15800) * (1 - undo), str = String(day).padStart(3, " "), red = ss(f, W.n127 - 12, W.n127 + 6); dF.color.copy(new THREE.Color(PAL.orange).lerp(new THREE.Color(PAL.magenta), red)); dF.emissive.copy(dF.color).multiplyScalar(0.3); digits.forEach((g, i) => { const ch = str[i], q = pulse(f, W.n127 + 2, 9) * Math.sin((f - W.n127) * 0.58); g.visible = dv > 0.01 && ch !== " "; g.children.forEach((d, n) => (d.visible = ch === String(n))); g.position.set(-14 + (i - 1) * 2.62, 3.9 - (1 - dv) * 10, -111.5); g.scale.set(1 + q * 0.1, 1 - q * 0.15, 1); }); dayT.visible = dv > 0.01; dayT.position.set(-14, 8.0 - (1 - dv) * 14, -111.5); { const a = sp(f, W.empty - 6, "HEAVY_SLAM"); empty.visible = f > W.empty - 8 && undo < 1; empty.position.set(-14, 1.25 + (1 - a) * 7 - undo * 8, -110.9); }
    feed.update(f, f < 16000 ? 0 : ss(f, 16556, 16592), ss(f, 16592, 16604));

    const F = track([{ f: 13758, v: [4, 0.14] }, { f: 13806, v: [14, 0.06] }, { f: 13878, v: [8.6, 0.14] }, { f: 13912, v: [18, 0.05] }, { f: 13992, v: [8, 0.08] }, { f: 14250, v: [8, 0.08] }, { f: 14336, v: [12.4, 0.1] }, { f: 14486, v: [8.6, 0.1] }, { f: 14600, v: [6.4, 0.1] }, { f: 14712, v: [70, 0.03] }, { f: 15232, v: [110, 0.02] }, { f: 15318, v: [18, 0.07] }, { f: 15570, v: [14.6, 0.1] }, { f: 15716, v: [15, 0.1] }, { f: 15790, v: [23, 0.06] }, { f: 16070, v: [20.5, 0.07] }, { f: 16170, v: [13, 0.05] }, { f: 16370, v: [7.6, 0.08] }, { f: 16440, v: [6.4, 0.09] }, { f: 16530, v: [8.8, 0.07] }, { f: 16606, v: [20, 0.05] }, { f: 16640, v: [20, 0.05] }], f); lens.focus = F[0]; lens.aperture = F[1]; lens.exposure = 1.07 * (1 + 0.4 * pulse(f, BREAK + 1, 7)); void mesh; budget();
  };
  return Object.assign(world, { p5, tank, feed, council, shell, banks, humans, hideAll6: () => { p5.hideAll(); Object.values(bots).forEach((b) => (b.root.visible = false)); [council.root, yes, mach.root, kit.root, month, d20, w6, dayT, empty, tank.root, feed.root, ...cards, ...digits, ...shafts, ...plumes].forEach((o) => (o.visible = false)); [...crew, ...fixers].forEach((c) => (c.root.visible = false)); spiders.forEach((s) => (s.root.visible = false)); banks.forEach((b) => (b.root.visible = false)); cold.intensity = flash.intensity = 0; humans.root.visible = false; } });
}
