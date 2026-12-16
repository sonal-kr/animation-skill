/**
 * Part 2: the same shot goes on (global frames 2529–5197).
 *   Juniper's window → sideways through the bedrock → Ledger's trading floor (staff, a price on air, the contract, diary, coin)
 *   → after the coin, down the chute → Cinder's reactor (one rule; privacy, votes, comfort, freedom burst) → up the vent with the embers
 *   → night over three colonies ("?" and 2 DAYS) → the ship home lands → into the cabin, behind the one free seat, three colonies to choose from.
 */
import * as THREE from "three";
import { AI, PAL } from "../palette";
import type { World } from "../three/engine";
import { clamp01, inOut, lerp, pulse, rnd, sp, ss, track, wob, type Key } from "../three/anim";
import { col, glow, halo, label, matte, mesh, metal, mixc, paint } from "../three/mats";
import { blendPose, type Pose, type Robot } from "../three/robot";
import { heightAt } from "../three/exterior";
import { CHUTE, CHUTE_R, Company, strata } from "../three/company";
import { Flue, FLUE_OUT, Reactor, RH } from "../three/reactor";
import { FLOOR, Ship } from "../three/ship";
import { beam, DROP, HALL, PAD } from "../three/inside";
import { text3 } from "../three/text3d";
import { createPart1 } from "../part1/world";
import { W2 as W } from "../cues";

type V3 = [number, number, number];
const CW: V3 = [HALL[0] + PAD.juniper[0], HALL[1] - DROP, HALL[2] + PAD.juniper[2]]; // council
const LW: V3 = [CW[0] + 28.5, CW[1], CW[2]]; // Ledger's floor
const KW: V3 = [LW[0] + CHUTE[0], LW[1] - 27, LW[2] + CHUTE[2] - 5.5]; // Cinder
const add3 = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const SEAM = 2604; // Part 1's world is still running until the wall has passed
const DA = new THREE.Vector3(0, 0.972, -0.235).normalize(), BA = new THREE.Vector3(...add3(KW, FLUE_OUT));
const DB = new THREE.Vector3(0, 0.55, -0.835).normalize(), EXIT = new THREE.Vector3(0, 11, -33), BB = EXIT.clone().sub(DB.clone().multiplyScalar(Flue.LEN));
const F0 = 4287, F1 = 4352, FS = 4326; // vent: in, out, and the hidden hand-over between its two ends
const ride = (f: number) => Flue.LEN * Math.pow(Math.max(0, (f - F0) / (F1 - F0)), 1.45);
const SHIP: V3 = [0, 0, -64];
const HERO_Z = -80, HERO_X = [-9.4, 0, 9.4];

function keysFor(): { a: Key[]; b: Key[] } {
  const k = (f: number, p: V3, l: V3, fov: number): Key => ({ f, v: [...p, ...l, fov] });
  const at = (o: V3) => (f: number, p: V3, l: V3, fov: number) => k(f, add3(p, o), add3(l, o), fov);
  const c = at(CW), l = at(LW), r = at(KW);
  const a: Key[] = [
    c(2529, [0.72, 2.0, 3.0], [0.7, 1.82, 0], 36),
    c(2538, [0.62, 2.0, 3.02], [0.66, 1.82, 0], 36),
    c(2562, [12.5, 2.25, 3.3], [13.6, 2.05, -0.6], 44),
    l(2594, [-4.9, 2.6, 5.0], [-0.9, 2.5, -3], 47),
    l(2684, [-2.0, 2.2, 3.6], [-0.2, 2.45, -3.2], 43),
    l(2744, [-2.5, 2.15, 4.9], [-4.9, 1.5, 0], 43),
    l(2790, [-1.6, 2.1, 4.9], [-3.6, 1.6, -0.2], 43),
    l(2852, [1.7, 2.25, 2.7], [2.75, 2.15, -2.6], 42),
    l(2892, [1.6, 2.3, 2.5], [2.75, 2.2, -2.6], 41),
    l(2962, [-1.15, 2.05, 2.5], [-1.75, 1.6, -2.4], 43),
    l(3060, [-1.0, 2.35, 3.2], [-1.75, 2.65, -3.4], 46),
    l(3192, [-1.1, 2.25, 2.5], [-1.75, 2.25, -3.2], 44),
    l(3262, [-0.5, 2.4, 1.15], [-0.56, 2.22, -3], 38),
    l(3560, [-0.42, 2.36, 0.8], [-0.5, 2.22, -3], 38),
    l(3590, [0.1, 2.6, 1.2], [0.3, 2.2, -2.6], 42),
    l(3618, [1.62, 3.9, 1.25], [1.7, 0.2, -0.85], 48),
    l(3638, [1.7, -0.6, -0.2], [1.7, -8, -1.15], 56),
    l(3654, [1.7, -8, -0.25], [1.7, -16, -1.2], 58),
    r(3672, [0.1, 10.2, 5.7], [-0.1, 3.0, 1.6], 52),
    r(3692, [0.65, 4.8, 6.3], [-0.1, 3.0, 0.2], 46),
    r(3716, [0.75, 2.9, 5.3], [0, 3.1, 0], 43),
    r(3756, [0.6, 2.5, 5.7], [0, 3.35, 0], 44),
    r(3806, [0.3, 1.5, 8.7], [0, 4.35, -3], 51),
    r(3940, [-0.5, 1.45, 8.3], [0, 4.4, -3], 51),
    r(4004, [-3.9, 2.05, 9.6], [-3.3, 1.75, 1.6], 45),
    r(4056, [-4.1, 2.0, 9.3], [-3.5, 1.7, 1.6], 45),
    r(4186, [3.9, 2.0, 9.3], [3.2, 1.7, 1.6], 45),
    r(4206, [3.3, 2.05, 8.9], [2.2, 1.9, 1.0], 45),
    r(4246, [0.35, 2.7, 5.3], [0, 3.15, 0], 42),
    r(4264, [0.1, 3.9, 4.8], [0, 5.4, -0.2], 46),
    r(4278, [0, 8.2, 2.6], [0, 15.5, -0.3], 54),
  ];
  const P = (base: THREE.Vector3, d: THREE.Vector3, s: number): V3 => base.clone().add(d.clone().multiplyScalar(s)).toArray() as V3;
  for (let f = F0; f <= FS + 6; f += 4) a.push(k(f, P(BA, DA, ride(f)), P(BA, DA, ride(f) + 9), 56));
  const b: Key[] = [];
  for (let f = FS - 6; f <= F1; f += 4) b.push(k(f, P(BB, DB, ride(f)), P(BB, DB, ride(f) + 9 + 60 * ss(f, 4334, F1)), lerp(56, 50, ss(f, 4336, F1))));
  b.push(
    k(4376, [0, 17.6, -43.5], [0, 20, -150], 47),
    k(4406, [-0.6, 17.4, -43], [0, 18.5, -150], 46),
    k(4500, [-1.6, 15.8, -40.5], [0, 18, -150], 46),
    k(4618, [2.6, 14, -37.5], [0, 18.5, -150], 46),
    k(4692, [5.4, 9.2, -32.8], [0.3, 17.5, -64], 52),
    k(4764, [5.2, 7.0, -33.6], [0, 9.2, -64], 48),
    k(4810, [2.5, 6.5, -41], [0, 5.7, -62], 44),
    k(4866, [0.1, 5.5, -53.8], [0, 5.0, -64.9], 45),
    k(4940, [0, 5.75, -60.3], [0, 4.95, -69], 47),
    k(5197, [0, 5.85, -60.8], [0, 5.0, -70], 46),
  );
  return { a, b };
}

const idle = (f: number, i: number, amp = 1): Pose => ({ spine: [0.012 * Math.sin(f / 34 + i) * amp, 0.02 * wob(f, i, 340), 0], head: [0.02 * wob(f, i + 5, 260), 0.06 * wob(f, i + 8, 380), 0], hips: [0, -0.004 * (1 + Math.sin(f / 34 + i)), 0] });

export function createPart2(env: THREE.Texture): World {
  const p1 = createPart1(env), { scene, camera, lens, bots, fog } = p1;
  const rock = strata(5.9, 15); rock.position.set(...add3(CW, [13.95, 4.6, -0.9])); scene.add(rock); const rockL = new THREE.PointLight(PAL.orange, 0, 12, 1.4); rockL.position.set(...add3(CW, [14, 3.4, 2.2])); scene.add(rockL);
  const co = new Company(LW); scene.add(co.root);
  // coin chute
  const chute = new THREE.Group(); chute.position.set(KW[0], LW[1] - 7, LW[2] + CHUTE[2]); const chM = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => glow(i % 2 ? PAL.magenta : PAL.orange, 2)); chute.add(mesh(new THREE.CylinderGeometry(CHUTE_R, CHUTE_R, 14, 40, 1, true), metal("#4A1280", { side: THREE.BackSide, roughness: 0.5 }))); chM.forEach((m, i) => chute.add(mesh(new THREE.TorusGeometry(CHUTE_R - 0.04, 0.045, 8, 48), m, [0, 6.3 - i * 1.8, 0], [Math.PI / 2, 0, 0]))); scene.add(chute);
  const re = new Reactor(KW); scene.add(re.root);
  const flue = new Flue(); scene.add(flue.root);
  const ship = new Ship(SHIP); p1.out.add(ship.root);
  const big = (t: string, size: number, c: string, side: string) => { const m = text3(t, size, matte(c, { emissive: col(c, 0.34), roughness: 0.8 }), paint(side, { roughness: 0.35 })); scene.add(m); return m; };
  const nL = big("LEDGER", 0.98, AI.ledger.main, "#5E1A9E"), nC = big("CINDER", 0.95, AI.cinder.main, "#4A0E9E"), two = big("2 DAYS", 6.2, PAL.magenta, "#3A0E9E"); two.castShadow = true;
  const marks = [-58, 0, 58].map((x) => { const q = label("?", 15, PAL.orange, 1.5), a = label("AIR LEFT", 2.9, PAL.white, 1.1, 900, 12); p1.out.add(q, a); return { x, q, a }; });
  const sweep = beam(PAL.white, 2.5, 25, 130, 0); p1.out.add(sweep);
  const tags = (["juniper", "cinder", "ledger"] as const).map((id) => { const l = label(AI[id].name, 1.15, PAL.white, 1.25, 900, 10); p1.out.add(l); return l; });
  const heroL = (["juniper", "cinder", "ledger"] as const).map((id) => { const b = beam(AI[id].main, 1.2, 4.2, 24, 0); p1.out.add(b); return b; });
  const pads = (['juniper', 'cinder', 'ledger'] as const).map((id) => { const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(2.5, 2.5, 0.4, 56), metal('#2A1270', { roughness: 0.3 })), mesh(new THREE.TorusGeometry(2.4, 0.08, 10, 64), glow(AI[id].main, 2.2), [0, 0.22, 0], [Math.PI / 2, 0, 0])); p1.out.add(g); return g; });
  const earth = new THREE.Group(); earth.add(mesh(new THREE.SphereGeometry(7, 36, 24), new THREE.MeshBasicMaterial({ color: col(PAL.azure, 1.7), toneMapped: false, fog: false })), halo(PAL.azure, 70, 0.9), halo("#FFFFFF", 22, 0.7)); earth.position.set(-96, 190, -640); p1.out.add(earth);
  // sparks when the coin burns in Cinder's fist
  const sparks = Array.from({ length: 34 }, (_, i) => { const s = halo(i % 2 ? PAL.orange : PAL.yellow, 0.2, 0); scene.add(s); return s; });
  const { a: KA, b: KB } = keysFor(), look = new THREE.Vector3(), palm = new THREE.Vector3(), hand = new THREE.Vector3(), tmp = new THREE.Vector3(), v = new THREE.Vector3();
  const gy = HERO_X.map((x) => heightAt(x, HERO_Z));
  [...p1.colonies].forEach((c, i) => { c.sats.userData.keep = i === 1; });

  const setCam = (f: number) => {
    const c = track(f < FS ? KA : KB, f), h = 0.012 + 0.03 * inOut(f, 4380, 4800, 60);
    camera.position.set(c[0] + wob(f, 1, 260) * h, c[1] + wob(f, 2, 310) * h, c[2]); look.set(c[3] + wob(f, 3, 280) * h, c[4] + wob(f, 4, 330) * h, c[5]);
    const hit = pulse(f, W.ledger + 24, 7) * 0.03 + pulse(f, 3680, 7) * 0.03 + pulse(f, W.two + 6, 10) * 0.16 + pulse(f, 4764, 16) * 0.16 + [0, 1, 2, 3].reduce((s, i) => s + pulse(f, BURST[i], 6) * 0.035, 0);
    camera.position.y += Math.sin(f * 1.9) * hit; camera.up.set(0, 1, 0); camera.lookAt(look);
    camera.rotateZ(-0.06 * inOut(f, 2540, 2566, 22) + 0.12 * Math.sin(clamp01((f - 3618) / 70) * Math.PI) * 0.6 + 0.1 * Math.sin(clamp01((f - F0) / (F1 - F0 + 24)) * Math.PI * 2)); camera.fov = c[6];
  };
  const BURST = [W.privacy + 10, W.votes + 8, W.comfort + 12, W.freedom + 10];
  const robotAt = (b: Robot, p: V3, yaw: number, s = 1) => { b.root.visible = true; b.root.position.set(...p); b.root.rotation.y = yaw; b.root.scale.setScalar(s); };

  const update = (f: number) => {
    const L = bots.ledger, C = bots.cinder, J = bots.juniper, ext = f >= FS;
    if (f < SEAM) { p1.update(f); setCam(f); } else { setCam(f); p1.council.root.visible = p1.hall.root.visible = p1.drain.root.visible = false; J.root.visible = false; }
    const first = f < SEAM ? ss(f, 2545, SEAM) : 1;
    rock.visible = rockL.visible = f < 2620; rockL.intensity = 26;
    co.root.visible = f > 2538 && f < 3664; chute.visible = f > 3560 && f < 3700; re.root.visible = f > 3600 && f < 4312; flue.root.visible = f > 4230 && f < 4372;
    p1.out.visible = p1.sky.mesh.visible = f >= 4336; L.root.visible = C.root.visible = false; sparks.forEach((s) => (s.visible = false));
    if (f >= SEAM) { p1.heroRim.intensity = 0; p1.heroKey.intensity = 0; }
    fog.density = ext ? 0.003 : 0.012; fog.color.copy(ext ? mixc(PAL.magenta, PAL.purple, 0.6).multiplyScalar(0.3) : f > 3650 ? col("#5A0050", 0.5) : col("#1A0060", 0.8));
    scene.environmentIntensity = ext ? 0.5 : lerp(0.62 * 0.55, 0.62, first); lens.lift!.copy(ext ? col("#5A00C0", 0.02) : col("#2A0090", 0.02)); lens.exposure = 1.12 * (1 + 0.35 * pulse(f, F1 - 4, 14)); lens.fade = 0; lens.vignette = 0.6;

    // ── LEDGER ──
    if (co.root.visible) {
      const kn = sp(f, W.ledger + 14, "HEAVY_SLAM"), q = pulse(f, W.ledger + 24, 7) * Math.sin((f - W.ledger) * 0.6), off = ss(f, 2776, 2800);
      nL.visible = f > W.ledger + 12 && off < 1; nL.position.set(...add3(LW, [0.15, 3.15 + (1 - kn) * 5 + off * 7, -3.9])); nL.scale.set(1 + q * 0.08, 1 - q * 0.14, 1);
      const dia = clamp01(sp(f, W.diary - 14, "SNAPPY_POP")), dim = ss(f, 3200, 3270);
      co.update(f, { room: ss(f, 2540, 2586), badge: co.badges.map((_, i) => clamp01(sp(f, W.colonists + 6 + [1, 0, 2, 3, 4, 5, 6, 7, 8][i] * 7, "SNAPPY_POP")) * (1 - ss(f, 2830, 2850))), tag: f - (W.price - 22), scroll: ss(f, W.breaks - 8, W.contract + 34) * (1 - ss(f, 3188, 3226)), stamps: [W.breaks2, W.a2 - 2, W.contract2 + 8].map((x) => clamp01(sp(f, x, "HEAVY_SLAM"))), glass: clamp01(sp(f, W.unless - 4, "HEAVY_SLAM")), lock: sp(f, W.never - 4, "SNAPPY_POP"), diary: dia * (1 - ss(f, 3600, 3616)), written: W.w.map((x) => clamp01(sp(f, x - 3, "SNAPPY_POP"))), dim: dim * 0.75 });
      co.diary.root.position.set(-1.42, 2.28 + Math.sin(f / 46) * 0.012, -2.15); co.diary.root.rotation.set(0, 0.2 + Math.sin(f / 70) * 0.02, 0);
      robotAt(L, add3(LW, [0, 0.33, -3.2]), -0.32 * ss(f, 3210, 3270) + 0.22 * inOut(f, 2790, 2890, 30) - 0.3 * inOut(f, 2910, 3180, 34));
      const open = inOut(f, 2556, 2690, 24), toTank = inOut(f, W.oxygen - 12, 2896, 22), toOff = inOut(f, W.cant - 10, W.contract + 10, 24), fold = inOut(f, W.contract + 14, 3196, 24), wr = ss(f, 3216, 3276), n = W.w.filter((x) => f >= x).length;
      let p: Pose = idle(f, 1);
      p = blendPose(p, { ...idle(f, 1), shL: [0.45, 0, 0.95], elL: 0.75, wrL: [0, 1.2, 0], curlL: 0.1, shR: [0.45, 0, -0.95], elR: 0.75, wrR: [0, -1.2, 0], curlR: 0.1, chest: [-0.06, 0, 0] }, open);
      p = blendPose(p, { ...idle(f, 1), shL: [0.95, 0, 0.75], elL: 0.35, wrL: [0, 1.4, 0], curlL: 0.1, head: [0, 0.4, 0] }, toTank);
      p = blendPose(p, { ...idle(f, 1), shR: [0.85, 0, -0.5], elR: 0.35, curlR: 0.2, head: [0.12, -0.35, 0], shL: [-0.2, 0, 0.35], elL: 1.5, curlL: 0.6 }, toOff);
      p = blendPose(p, { ...idle(f, 1), shR: [0.7, 0.85, -0.12], elR: 1.65, shL: [0.6, -0.85, 0.12], elL: 1.7, curlL: 0.5, curlR: 0.5, head: [-0.05, -0.1, 0] }, fold);
      const toss = pulse(f, 3478, 7) + pulse(f, 3524, 7) + 1.6 * pulse(f, 3570, 9);
      p = blendPose(p, { ...idle(f, 1), spine: [0.03, -0.06, 0], head: [0.06, -0.12, -0.03], shR: [1.12 + 0.03 * Math.sin(f / 5), 0.1 + 0.05 * (n % 3), -0.16], elR: 0.95, pointR: true, curlR: 0.85, shL: [0.28 + 0.16 * toss, 0, 0.3], elL: 1.35 + 0.22 * toss, wrL: [0, 1.5, 0], curlL: 0.28 }, wr);
      L.pose(p); L.power(ss(f, 2548, 2572)); L.live(f, { talk: f > W.w[0] && f < W.pricesEnd ? 0.8 : 0 });
      L.root.updateMatrixWorld(true); L.handL.getWorldPosition(hand);
      p1.heroKey.visible = true; if (f >= SEAM) { p1.heroKey.position.set(...add3(LW, [2.6, 5.6, 1.6])); p1.heroKey.target.position.set(...add3(LW, [0, 1.5, -3.2])); p1.heroKey.intensity = 24; p1.heroRim.position.set(...add3(LW, [-2.2, 3.4, -5.2])); p1.heroRim.color.set(PAL.magenta); p1.heroRim.intensity = 26; }
      // coin: two idle flips, then the long throw into the chute
      const c = co.coin; c.visible = f > 3440 && f < 3664; const hop = (a: number, b: number, h: number) => (f > a && f < b ? 4 * h * ((f - a) / (b - a)) * (1 - (f - a) / (b - a)) : 0), up = hop(3478, 3508, 0.55) + hop(3524, 3554, 0.62);
      v.copy(hand).sub(tmp.set(...LW)); v.y += 0.05 + up; const T = clamp01((f - 3572) / 50); if (T > 0) { const e = T; v.lerp(tmp.set(CHUTE[0], 0.1, CHUTE[2] - 0.15), e); v.y += 4 * 1.35 * e * (1 - e); }
      if (f > 3622) v.set(CHUTE[0], coinY(f), CHUTE[2] - 0.35); c.position.copy(v); const sc = clamp01(sp(f, 3440, "SNAPPY_POP")); c.scale.setScalar(Math.max(0.01, sc)); c.rotation.set(up > 0 || T > 0 ? f * 0.46 : 0, f * 0.05, up > 0 || T > 0 ? f * 0.11 : 0);
    } else nL.visible = false;
    if (chute.visible) chM.forEach((m, i) => m.color.set(i % 2 ? PAL.magenta : PAL.orange).multiplyScalar(0.5 + 2.4 * Math.exp(-((6.3 - i * 1.8 - 7 - coinY(f)) ** 2) / 9)));

    // ── CINDER ──
    if (re.root.visible) {
      const sink = ss(f, 4196, 4226);
      re.update(f, { room: ss(f, 3600, 3660), rule: W.r.map((x) => clamp01(sp(f, x - 5, "HEAVY_SLAM")) * 1), line: ss(f, W.r[7], W.oxygenEnd + 10), rise: [0, 1, 2, 3].map((i) => sp(f, W.everything - 14 + i * 6, "HEAVY_SLAM") * (1 - sink)), burst: BURST, heat: BURST.map((b) => ss(f, b - 16, b) * (f < b ? 0.9 : 0)), flare: ss(f, W.is, W.negotiable + 10) * (1 - ss(f, 4330, 4350)) + 0.5 * pulse(f, 3700, 14) });
      const kn = sp(f, 3672, "HEAVY_SLAM"), q = pulse(f, 3682, 7) * Math.sin((f - 3672) * 0.6), gone = ss(f, 3752, 3776); nC.visible = f > 3670 && gone < 1; nC.position.set(...add3(KW, [0.1, 4.5 + (1 - kn) * 4 + gone * 9, -1.5])); nC.scale.set(1 + q * 0.08, 1 - q * 0.14, 1);
      robotAt(C, add3(KW, [0, 0.45, 0]), 0.05, 1.3);
      const reach = inOut(f, 3610, 3772, 20), fist = ss(f, 3694, 3703), one = inOut(f, W.one - 16, 3772, 16), power = inOut(f, 3784, 3944, 30), end = ss(f, 4206, 4244);
      let p: Pose = { ...idle(f, 2, 0.6), shL: [0.04, 0, 0.2], shR: [0.04, 0, -0.2], curlL: 0.75, curlR: 0.75, head: [0.06, 0, 0] };
      p = blendPose(p, { ...p, shR: [0.92, 0, -0.16], elR: 0.95, wrR: [0, -1.5, 0], curlR: lerp(0.12, 1, fist), head: [lerp(-0.35, 0.16, ss(f, 3670, 3700)), -0.12, 0] }, reach);
      p = blendPose(p, { ...p, shL: [0.95, 0, 0.3], elL: 1.95, pointL: true, curlL: 1, head: [0.02, 0, 0] }, one);
      p = blendPose(p, { ...idle(f, 2, 0.6), chest: [-0.12, 0, 0], head: [-0.1, 0, 0], shL: [0.3, 0, 0.62], elL: 0.7, wrL: [0, 1.5, 0], curlL: 0.15, shR: [0.3, 0, -0.62], elR: 0.7, wrR: [0, -1.5, 0], curlR: 0.15 }, power);
      // a flick of the hand for each thing it can live without
      BURST.forEach((b, i) => { const g = inOut(f, b - 20, b + 12, 12), s = i < 2 ? -1 : 1, far = i === 0 || i === 3; const arm = { forward: 1.35, out: far ? 0.85 : 0.35 }; p = blendPose(p, s < 0 ? { ...p, shR: [arm.forward, 0, -arm.out], elR: 0.12 + 0.5 * (1 - ss(f, b - 6, b)), curlR: 0.1 + 0.9 * ss(f, b, b + 5), head: [0.1, -arm.out * 0.7, 0] } : { ...p, shL: [arm.forward, 0, arm.out], elL: 0.12 + 0.5 * (1 - ss(f, b - 6, b)), curlL: 0.1 + 0.9 * ss(f, b, b + 5), head: [0.1, arm.out * 0.7, 0] }, g); });
      p = blendPose(p, { ...idle(f, 2, 0.6), chest: [-0.06, 0, 0], head: [0.08 - 0.3 * ss(f, 4250, 4274), 0, 0], shL: [0.75, -0.5, 0.2], elL: 1.6, curlL: 1, shR: [0.75, 0.5, -0.2], elR: 1.6, curlR: 1 }, end);
      C.pose(p); C.power(1, 1 + 0.5 * ss(f, W.is, W.negotiable + 10)); C.live(f, { blink: false }); C.root.updateMatrixWorld(true); C.handR.getWorldPosition(palm);
      p1.heroKey.position.set(...add3(KW, [3, 6.4, 5.4])); p1.heroKey.target.position.set(...add3(KW, [0, 2, 0])); p1.heroKey.intensity = 26; p1.heroRim.position.set(...add3(KW, [-3, 3.6, -2])); p1.heroRim.color.set(PAL.purple); p1.heroRim.intensity = 40;
      // the coin arrives, and burns
      if (f >= 3650 && f < 3704) { const c = co.coin; if (c.parent !== scene) scene.add(c); const e = ss(f, 3650, 3694); c.visible = true; c.position.set(lerp(LW[0] + CHUTE[0], palm.x, e), Math.max(palm.y + 0.06, LW[1] + coinY(f)), lerp(LW[2] + CHUTE[2] - 0.35, palm.z, e)); c.rotation.set(f < 3694 ? f * 0.46 : 0, f * 0.05, f < 3694 ? f * 0.11 : 0); c.scale.setScalar(f > 3698 ? Math.max(0.01, 1 - (f - 3698) / 6) : 1); } else if (co.coin.parent === scene) { co.root.add(co.coin); co.coin.visible = false; }
      sparks.forEach((s, i) => { const t = (f - 3699 - rnd(i) * 8) / 34; if (t <= 0 || t >= 1) return; s.visible = true; const a = rnd(i + 4) * 6.283, u = 0.5 + rnd(i + 8) * 1.4; s.position.set(palm.x + Math.cos(a) * u * t, palm.y + (1.1 + rnd(i + 2)) * t - 2.2 * t * t, palm.z + Math.sin(a) * u * t); s.scale.setScalar(0.26 * (1 - t)); (s.material as THREE.SpriteMaterial).color.copy(col(i % 2 ? PAL.orange : PAL.yellow, 2.4 * (1 - t))); });
    } else { nC.visible = false; }
    if (flue.root.visible) { if (ext) flue.place(BB, DB); else flue.place(BA, DA); flue.update(ride(Math.min(f, F1 + 10)), f); }

    // ── night over three colonies ──
    two.visible = false;
    if (f >= 4336) {
      const s = p1.sun, sk = p1.sky.u; sk.night.value = 0.5; sk.time.value = f; sk.stars.value = 1; const cabin = ss(f, 4830, 4900);
      s.target.position.set(0, 0, -78); s.position.set(34, 40, -150); const sh = s.shadow.camera; sh.left = sh.bottom = -40; sh.right = sh.top = 40; sh.near = 10; sh.far = 190; sh.updateProjectionMatrix(); s.intensity = 2.2; s.color.copy(mixc("#FFB45A", PAL.magenta, 0.35));
      p1.key.target.position.copy(look); p1.key.position.copy(camera.position).add(tmp.set(-8, 12, 8)); p1.key.intensity = lerp(0.5, 1.7, ss(f, 4950, 5010)); p1.hemi.intensity = 0.5; p1.sunGlow.material.color.copy(col(PAL.azure, 0.3)); p1.dust2.position.set(0, 12, -80);
      p1.bank.update(f, 1, 0); p1.tank.update(f, 0.1, 0.9, 1); p1.lone.root.visible = false; p1.loneL.intensity = 0; p1.crowdC.forEach((c) => (c.root.visible = false)); p1.plaza.intensity = 0; p1.numbers.forEach((o) => (o.visible = false)); p1.ridgeDust.visible = false;
      const lit = [W.keep + 4, W.colony - 10, W.mind + 4], cs = [AI.juniper.main, AI.cinder.main, AI.ledger.main];
      p1.colonies.forEach((c, i) => { c.root.position.x = [-58, 0, 58][i]; c.sats.visible = i === 1; c.life(1, f, f >= lit[i] ? cs[i] : undefined); });
      // the ring above each colony: air running out, and nobody says whose
      const run = ss(f, 4362, W.two + 4), lvl = lerp(1, 0.03, run), out = ss(f, 4626, 4650), alarm = run > 0.9 ? 0.6 + 0.4 * Math.sin(f * 0.4) : 1;
      const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), zz = new THREE.Vector3(0, 0, 1), cl = new THREE.Color(), cc = lvl > 0.5 ? mixc(PAL.orange, PAL.cyan, (lvl - 0.5) * 2) : mixc(PAL.magenta, PAL.orange, lvl * 2);
      p1.rings.forEach((r, i) => { const pop = clamp01(sp(f, 4350 + i * 5, "SNAPPY_POP")) * (1 - out); r.g.visible = pop > 0.01; r.n.visible = r.t.visible = r.o.visible = false; r.g.position.set([-58, 0, 58][i], 41, -150); r.g.lookAt(camera.position); for (let k = 0; k < p1.RN; k++) { const a = -(k / p1.RN) * Math.PI * 2, live = k / p1.RN < lvl; q.setFromAxisAngle(zz, a); m4.compose(tmp.set(-Math.sin(a) * 13, Math.cos(a) * 13, 0), q, v.set(pop, pop, pop)); r.m.setMatrixAt(k, m4); cl.copy(live ? cc : mixc(PAL.purple, PAL.magenta, 0.25)).multiplyScalar(live ? 2.3 * alarm : 0.3); r.m.setColorAt(k, cl); } r.m.instanceMatrix.needsUpdate = true; r.m.instanceColor!.needsUpdate = true; const mk = marks[i]; mk.q.visible = mk.a.visible = pop > 0.01; mk.q.position.set(mk.x, 41, -149); mk.a.position.set(mk.x, 24.5, -126); mk.a.visible = false; const wb = 1 + 0.06 * Math.sin(f / 9 + i * 2); mk.q.scale.setScalar(Math.max(0.001, pop * wb)); mk.q.lookAt(camera.position); });
      const kt = sp(f, W.two - 8, "HEAVY_SLAM"), tq = pulse(f, W.two + 3, 9) * Math.sin((f - W.two) * 0.5); two.visible = f > W.two - 8 && out < 1; two.position.set(0, 0.7 + (1 - kt) * 26 - out * 9, -86); two.scale.set(1 + tq * 0.08, 1 - tq * 0.14, 1);
      const sx = track([{ f: 4536, v: [-58] }, { f: 4556, v: [-50] }, { f: 4580, v: [4] }, { f: 4604, v: [54] }, { f: 4622, v: [60] }], f)[0], sk2 = inOut(f, 4534, 4606, 14); sweep.position.set(sx, 65, -150); sweep.material.uniforms.k.value = 0.5 * sk2; sweep.visible = sk2 > 0.01;
      // the ship home
      const fall = clamp01((4764 - f) / 118), y = 95 * Math.pow(fall, 1.75), td = f - 4764;
      ship.root.visible = f > 4640; ship.update(f, { y, burn: f < 4764 ? 1 : Math.max(0, 1 - td / 10), dust: f > 4738 ? f - 4738 : -1, open: ss(f, 4778, 4812), lit: ss(f, 4770, 4812), turn: lerp(0, Math.PI, ss(f, 4868, 4932)), sign: [W.free - 5, W.seat - 4, W.home - 4].map((x) => clamp01(sp(f, x, "SNAPPY_POP"))), squash: td > 0 ? Math.exp(-td / 12) * Math.sin(td * 0.4) * 2 : 0 });
      earth.visible = true;
      // three colonies, three faces
      (["juniper", "cinder", "ledger"] as const).forEach((id, i) => {
        const b = bots[id], x = HERO_X[i], g = lit[i], up = clamp01(sp(f, g + 8, "SNAPPY_POP")), rise = sp(f, g - 22, "TACTILE_WEIGHT"); pads[i].visible = f > g - 30; pads[i].position.set(x, gy[i] - 7.6 * (1 - rise) - 0.1, HERO_Z); tags[i].visible = heroL[i].visible = false; if (f < g - 22) return;
        robotAt(b, [x, gy[i] + 0.1 - 7.6 * (1 - rise), HERO_Z], [0.32, 0, -0.32][i], 2.7); b.power(0.25 + 0.75 * up, 1 + 1.2 * pulse(f, g + 4, 14)); tags[i].visible = up > 0.01; tags[i].position.set(x, gy[i] + [6.75, 7.65, 6.75][i], HERO_Z); tags[i].scale.setScalar(Math.max(0.001, up)); tags[i].lookAt(camera.position); heroL[i].position.set(x, 12, HERO_Z); heroL[i].material.uniforms.k.value = 0.32 * up; heroL[i].visible = up > 0.01;
        const c0 = inOut(f, W.because + i * 22, W.because + i * 22 + 50, 18);
        b.pose(id === "juniper" ? blendPose({ ...idle(f, 0), shL: [0.42, -0.75, 0.12], elL: 1.45, curlL: 0.35, shR: [0.42, 0.75, -0.12], elR: 1.5, curlR: 0.35 }, { spine: [0.28, 0, 0], chest: [0.12, 0, 0], head: [0.14, 0, 0], shR: [0.75, 0.95, -0.12], elR: 1.75, shL: [-0.2, 0, 0.25], elL: 0.3 }, c0) : id === "ledger" ? blendPose({ ...idle(f, 1), shR: [0.7, 0.85, -0.12], elR: 1.65, shL: [0.6, -0.85, 0.12], elL: 1.7 }, { ...idle(f, 1), shR: [1.05, 0, -0.35], elR: 0.45, wrR: [0, -1.4, 0], curlR: 0.08, shL: [-0.1, 0, 0.3], elL: 1.4 }, c0) : blendPose({ ...idle(f, 2, 0.6), shL: [0.05, 0, 0.22], shR: [0.05, 0, -0.22], curlL: 0.8, curlR: 0.8 }, { ...idle(f, 2, 0.6), shR: [0.95, 0, -0.3], elR: 1.95, pointR: true, curlR: 1, curlL: 0.8 }, c0)); b.live(f, { blink: id !== "cinder" });
      });
      lens.exposure *= lerp(1, 1.04, cabin);
    }

    const F = track([
      { f: 2529, v: [2.75, 0.3] }, { f: 2545, v: [3.4, 0.2] }, { f: 2562, v: [4.6, 0.06] }, { f: 2592, v: [10, 0.12] }, { f: 2684, v: [9.8, 0.14] }, { f: 2744, v: [5.4, 0.22] }, { f: 2790, v: [5.6, 0.22] }, { f: 2852, v: [4.9, 0.24] }, { f: 2892, v: [4.8, 0.24] }, { f: 2962, v: [4.2, 0.16] }, { f: 3060, v: [6.6, 0.08] }, { f: 3192, v: [5.6, 0.1] }, { f: 3262, v: [3.7, 0.24] }, { f: 3560, v: [3.3, 0.24] }, { f: 3600, v: [4.2, 0.1] }, { f: 3640, v: [4.5, 0.1] }, { f: 3692, v: [5.6, 0.2] }, { f: 3716, v: [4.5, 0.26] }, { f: 3756, v: [4.9, 0.2] }, { f: 3806, v: [11.5, 0.07] }, { f: 3940, v: [11, 0.07] }, { f: 4004, v: [6.2, 0.2] }, { f: 4186, v: [6.0, 0.2] }, { f: 4246, v: [4.6, 0.24] }, { f: 4270, v: [8, 0.1] }, { f: 4352, v: [40, 0.05] }, { f: 4400, v: [60, 0.04] }, { f: 4618, v: [60, 0.04] }, { f: 4692, v: [32, 0.06] }, { f: 4764, v: [31, 0.08] }, { f: 4810, v: [21, 0.14] }, { f: 4866, v: [11, 0.18] }, { f: 4940, v: [9, 0.06] }, { f: 5010, v: [27, 0.05] }, { f: 5197, v: [27, 0.05] },
    ], f);
    lens.focus = F[0]; lens.aperture = F[1]; lens.bloom = 0.78 + 0.25 * inOut(f, 4286, 4350, 20);
  };
  void FLOOR; void RH;
  return { scene, camera, lens, update };
}
/** coin height below Ledger's floor while it falls (camera stays just above it) */
const coinY = (f: number) => track([{ f: 3622, v: [0.1] }, { f: 3638, v: [-4.6] }, { f: 3654, v: [-12] }, { f: 3672, v: [-19.5] }, { f: 3694, v: [-25.6] }], f)[0];
