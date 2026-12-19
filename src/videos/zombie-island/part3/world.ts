/**
 * Part 3 (4906 to 7634): how the game works, on one table.
 *   from the YOU seat straight up into the sunrise clouds → (clouds) → the same four islands are models on the table of the map room
 *   → eight turn plates light round the rim → at each AI: a move, a private diary → the referee comes down and writes the odds → the die
 *   → three throws on the 1–100 dial (works, huge win, disaster) → the three results are locked into the vault, nobody rolls again
 *   → one throw sends four hordes down four roads, every gate hit in the same frame → the fourth place at the table: no AI, people, a mayor, the same dice
 *   → wide, the scoreboard glides in and is explained row by row.
 * The throws 42 / 9 / 98 are demonstrations (odds 60); 57 is the real first horde roll; 55 / 60 / 85 are real first-turn odds.
 */
import * as THREE from "three";
import { clamp01, inOut, lerp, pulse, rnd, sp, ss, wob, type Key } from "../../mars-air/three/anim";
import { Die } from "../../mars-air/three/arena";
import { EXTRAS, type CPose } from "../../mars-air/three/colonist";
import { makeCoin } from "../../mars-air/three/company";
import { col, glow, label, matte, mesh, metal, paint, rbox, shadows } from "../../mars-air/three/mats";
import { blendPose, type Pose } from "../../mars-air/three/robot";
import { text3 } from "../../mars-air/three/text3d";
import { W3 as W } from "../cues";
import { AI, PAL } from "../palette";
import { createPart2, KEYS as KEYS2 } from "../part2/world";
import { ball, cyl } from "../three/bag";
import { glideCam } from "../three/cam";
import { islander } from "../three/lamproom";
import { skyU } from "../three/sea";
import { ANG, cloudVeil, FLOOR, GameTable, LAB, pol, R_ISLE, R_STAND, type Throw } from "../three/table";

type V3 = [number, number, number];
export const CUT = 4974;
const k = (f: number, p: V3, l: V3, fov: number): Key => ({ f, v: [...p, ...l, fov] });
const lb = (f: number, p: V3, l: V3, fov: number): Key => k(f, [p[0] + LAB[0], p[1] + LAB[1], p[2] + LAB[2]], [l[0] + LAB[0], l[1] + LAB[1], l[2] + LAB[2]], fov);
const LAST = KEYS2[KEYS2.length - 1];
export const KEYS: Key[] = [
  ...KEYS2.filter((q) => q.f >= 4700), { f: LAST.f + 1, v: LAST.v },
  k(4938, [-162, 34, 735], [-162, 26, 300], 50),
  k(4973, [-162, 250, 760], [-162, 30, 120], 52),
  // clouds → the table
  lb(4974, [0, 17, 2.4], [0, 0, 0], 50),
  lb(5012, [-0.6, 13.6, 7.4], [0, 0, 0.1], 49),
  lb(5082, [-2.4, 10.4, 12.2], [0, -0.3, 0.7], 46),
  // round the table from the inside: Juniper, Ledger, Cinder
  lb(5116, [-2.0, 6.4, 7.4], [-7.6, 0.0, 1.6], 43),
  lb(5145, [-1.7, 3.2, 3.3], [-8.6, 0.2, 4.2], 39),
  lb(5174, [-1.7, 1.8, 1.65], [-6.7, 0.5, 6.7], 36),
  lb(5195, [-2.35, 1.8, 0], [-9.45, 0.5, 0], 36),
  lb(5216, [-1.7, 1.8, -1.7], [-6.7, 0.5, -6.7], 36),
  lb(5237, [0, 1.8, -2.35], [0, 0.5, -9.45], 36),
  lb(5258, [1.7, 1.8, -1.7], [6.7, 0.5, -6.7], 36),
  lb(5348, [2.4, 1.75, -2.4], [6.8, 0.6, -6.8], 35),
  // the referee
  lb(5402, [0.9, 3.5, 7.6], [0.1, 2.3, 0], 43),
  lb(5478, [0, 3.0, 7.0], [0, 2.3, 0], 42),
  lb(5560, [-0.3, 3.5, 6.8], [0, 1.7, 0], 42),
  lb(5618, [0, 5.9, 11.8], [0, 0.6, 0], 43),
  lb(5668, [0, 5.6, 11.2], [0, 0.7, 0], 43),
  // the pit
  lb(5760, [0, 3.7, 5.6], [0, 1.1, 0], 41),
  lb(5900, [-0.35, 3.5, 5.15], [0, 0.98, 0], 41),
  lb(6000, [0.1, 3.5, 5.1], [0, 0.98, 0], 41),
  lb(6130, [0.4, 3.45, 5.05], [0, 0.98, 0], 41),
  lb(6292, [0, 3.55, 5.3], [0, 1.0, 0], 41),
  // the vault
  lb(6346, [0, 4.6, 1.0], [0, 3.7, -16.7], 43),
  lb(6404, [0, 4.0, -6.4], [0, 3.7, -16.7], 42),
  lb(6496, [0, 3.85, -7.8], [0, 3.7, -16.7], 41),
  // four hordes
  lb(6566, [0, 5.6, 9.0], [0, 0.0, 0.3], 47),
  lb(6724, [0, 5.0, 8.2], [0, 0.0, 0.5], 47),
  // the fourth place at the table
  lb(6770, [-1.8, 4.2, 4.4], [4.2, 0.6, -3.0], 44),
  lb(6806, [-0.6, 2.7, 0.4], [7.6, 0.4, 2.6], 41),
  lb(6846, [1.5, 1.85, 1.5], [6.7, 0.5, 6.7], 37),
  lb(6990, [2.5, 1.75, 2.5], [6.7, 0.5, 6.7], 35),
  lb(7122, [3.1, 1.7, 3.1], [6.8, 0.58, 6.8], 34),
  lb(7160, [1.6, 4.4, 4.4], [8.6, 0.2, 0.6], 42),
  lb(7204, [2.0, 8.6, 12.4], [3.0, -0.3, 0.9], 45),
  lb(7640, [1.2, 8.2, 12.7], [2.8, -0.3, 0.9], 45),
];
const THROWS: Throw[] = [
  { at: 5776, land: 5892, n: 42, color: PAL.green }, { at: 6022, land: 6094, n: 9, color: PAL.cyan }, { at: 6184, land: 6256, n: 98, color: PAL.magenta }, { at: 6548, land: 6606, n: 57, color: PAL.yellow },
];

export function createPart3(env: THREE.Texture) {
  const p2 = createPart2(env), { scene, camera, lens, set } = p2, { J, L, C, wind } = set, outer = scene.children.filter((o) => o !== J.root && o !== L.root && o !== C.root);
  const T = new GameTable(), root = T.root; scene.add(root); const veil = cloudVeil(); scene.add(veil);
  const bots = [J, L, C], ids = ["juniper", "ledger", "cinder"] as const;

  // ── what each AI puts on its island, and its diary seen from behind ──
  const moves = ids.map((id) => { const g = new THREE.Group(), p = pol(ANG[id], R_ISLE - 0.1, 0.1); g.position.set(...p); g.rotation.y = ANG[id] + Math.PI; root.add(g); return g; });
  for (let i = 0; i < 3; i++) moves[0].add(mesh(rbox(0.86, 0.15, 0.07, 0.03), matte(i % 2 ? PAL.lime : PAL.green, { emissive: col(PAL.green, 0.2) }), [0, 0.12 + i * 0.19, 0], [0, 0, (i - 1) * 0.05])); for (const s of [-1, 1]) moves[0].add(mesh(rbox(0.09, 0.66, 0.09, 0.03), paint("#0B7A3A"), [s * 0.34, 0.32, -0.06]));
  for (let i = 0; i < 6; i++) { const c = makeCoin(0.26); c.rotation.set(0, i * 0.9, 0); c.position.set((rnd(i) - 0.5) * 0.07, 0.08 + i * 0.085, (rnd(i * 3) - 0.5) * 0.07); moves[1].add(c); }
  const drones = [0, 1, 2].map((i) => { const g = new THREE.Group(); g.add(mesh(rbox(0.22, 0.08, 0.22, 0.035), paint("#5E0070")), mesh(ball(0.05, 12), glow(PAL.pink, 3), [0, -0.01, 0.12])); for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) g.add(mesh(cyl(0.012, 0.012, 0.2, 6), metal("#8A50FF"), [x * 0.13, 0.02, z * 0.13], [Math.PI / 2, 0, Math.PI / 4 * x * z]), mesh(new THREE.TorusGeometry(0.085, 0.012, 6, 22), glow(PAL.magenta, 1.2), [x * 0.19, 0.05, z * 0.19], [Math.PI / 2, 0, 0])); const b = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.62, 24, 1, true), new THREE.MeshBasicMaterial({ color: col(PAL.magenta, 0.45), transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })); b.position.y = -0.34; g.add(b); moves[2].add(g); void i; return g; });
  moves.forEach((m) => shadows(m));
  const diaries = ids.map((id) => {
    const g = new THREE.Group(), c = AI[id], a = ANG[id]; g.add(mesh(rbox(1.15, 0.78, 0.04, 0.06), new THREE.MeshPhysicalMaterial({ color: "#0B0450", roughness: 0.2, clearcoat: 1, transparent: true, opacity: 0.93 })), mesh(rbox(1.22, 0.85, 0.025, 0.07), glow(c.main, 1.5), [0, 0, 0.012]));
    const t = label("PRIVATE", 0.13, c.lite, 1.5, 900, 8), lock = new THREE.Group(); t.position.set(0, -0.24, -0.03); t.rotation.y = Math.PI; lock.add(mesh(rbox(0.26, 0.2, 0.06, 0.03), glow(c.lite, 1.3)), mesh(new THREE.TorusGeometry(0.085, 0.024, 8, 24, Math.PI), glow(c.lite, 1.3), [0, 0.1, 0]), mesh(cyl(0.028, 0.028, 0.07, 12), matte("#0B0450"), [0, 0, 0], [Math.PI / 2, 0, 0])); lock.position.set(0, 0.06, -0.05); g.add(t, lock); { const p = pol(a, R_STAND - 0.66, 0.78); g.position.set(p[0] + Math.cos(a) * 0.82, p[1], p[2] - Math.sin(a) * 0.82); } g.rotation.y = a - 0.35; root.add(g); return { g, lock };
  });
  // ── verdicts behind the pit ──
  const side = paint("#1A0E80", { roughness: 0.35 }), verdicts = ([["IT WORKS", PAL.green, 5944, 6006], ["HUGE WIN", PAL.cyan, 6110, 6164], ["DISASTER", PAL.magenta, 6270, 6326]] as const).map(([t, c, a, b]) => { const m = text3(t, 0.92, matte(c, { emissive: col(c, 0.42), roughness: 0.5 }), side, 0.26); m.castShadow = true; root.add(m); return { m, a, b }; });
  const noRe = text3("NO RE-ROLLS", 0.86, matte(PAL.sun, { emissive: col(PAL.sun, 0.5), roughness: 0.5 }), side, 0.24); noRe.position.set(0, 5.45, -15.3); root.add(noRe);
  const same = label("SAME MOMENT", 0.62, PAL.yellow, 1.6, 900, 10); root.add(same);
  // ── the fourth place: no AI, people, a mayor, the same dice ──
  const ha = ANG.humans, hp = (r: number, s: number, y = FLOOR): V3 => { const p = pol(ha, r, y); return [p[0] + Math.cos(ha) * s, p[1], p[2] - Math.sin(ha) * s]; };
  const noAi = text3("NO AI", 0.82, matte(PAL.cyan, { emissive: col(PAL.cyan, 0.5), roughness: 0.5 }), side, 0.24); noAi.castShadow = true; noAi.rotation.y = ha + Math.PI; root.add(noAi);
  const stand = new THREE.Group(); stand.position.set(...hp(R_STAND, 0)); stand.add(mesh(cyl(0.62, 0.7, 0.1, 40), paint("#2A1A98"), [0, 0.05, 0]), mesh(new THREE.TorusGeometry(0.62, 0.02, 8, 50), glow(PAL.cyan, 1.4), [0, 0.11, 0], [Math.PI / 2, 0, 0])); root.add(stand);
  const coats = [PAL.blue, PAL.pink, PAL.orange, "#E8ECFF", PAL.violet, PAL.azure, PAL.sun], scarves = [PAL.sun, PAL.violet, PAL.blue, PAL.pink, PAL.sun, PAL.orange, PAL.violet];
  const people = [0, 1, 2, 3, 4, 5, 6].map((i) => { const c = islander(EXTRAS[[6, 1, 7, 4, 8, 2, 9][i]], i + 70, coats[i], scarves[i], i === 2 || i === 5); c.root.rotation.y = ha + Math.PI; root.add(c.root); return c; }); // 0 = the mayor
  const sash = new THREE.Group(); sash.add(mesh(new THREE.TorusGeometry(0.205, 0.034, 8, 40), matte(PAL.sun, { emissive: col(PAL.sun, 0.25), roughness: 0.6 }), [0, 0.22, 0.0], [Math.PI / 2, 0.72, 0], [1.02, 0.78, 1.0]), mesh(new THREE.TorusGeometry(0.05, 0.018, 8, 20), metal("#E8A828"), [0.06, 0.3, 0.16])); people[0].head.parent!.add(sash);
  const mayorT = label("ELECTED MAYOR", 0.2, PAL.sun, 1.5, 900, 6); mayorT.rotation.y = ha + Math.PI; root.add(mayorT);
  const box = new THREE.Group(); box.add(mesh(rbox(0.5, 0.42, 0.36, 0.04), paint("#1A6AE0", { roughness: 0.4 }), [0, 0.21, 0]), mesh(rbox(0.54, 0.05, 0.4, 0.02), paint("#F4F6FF"), [0, 0.43, 0]), mesh(rbox(0.26, 0.02, 0.05, 0.005), matte("#05002A"), [0, 0.456, 0])); const vt = label("VOTE", 0.14, "#FFFFFF", 1.1, 900, 4); vt.position.set(0, 0.2, 0.185); box.add(vt); box.position.set(...hp(8.05, -0.95, 0.07)); box.rotation.y = ha + Math.PI; shadows(box); root.add(box);
  const slips = [0, 1, 2, 3, 4].map(() => { const m = mesh(rbox(0.16, 0.2, 0.008, 0.003), matte("#FFF1D0", { emissive: "#FFB84A", emissiveIntensity: 0.25 })); root.add(m); return m; }), mini = new Die(0.15); root.add(mini.root);

  const look = new THREE.Vector3(), v = new THREE.Vector3(), mq = new THREE.Quaternion(), me = new THREE.Euler();
  const idle = (f: number, i: number, a = 1): Pose => ({ spine: [0.012 * Math.sin(f / 34 + i) * a, 0.02 * wob(f, i, 340), 0], head: [0.02 * wob(f, i + 5, 260), 0.05 * wob(f, i + 8, 380), 0], hips: [0, -0.004 * (1 + Math.sin(f / 34 + i)), 0] });
  const pop = (o: THREE.Object3D, f: number, a: number, b = 1e9, s = 1) => { const q = sp(f, a, "SNAPPY_POP") * (1 - ss(f, b - 14, b)); o.visible = q > 0.01 && f > a; o.scale.setScalar(Math.max(0.001, q * s)); return q; };

  const update = (f: number) => {
    const lab = f >= CUT; outer.forEach((o) => (o.visible = !lab)); if (!lab) p2.update(f); root.visible = lab;
    const c = glideCam(KEYS, f, [CUT]), hand = lab ? 0.02 : 0.25; camera.position.set(c[0] + wob(f, 1, 260) * hand, c[1] + wob(f, 2, 310) * hand, c[2] + wob(f, 5, 290) * hand); look.set(c[3] + wob(f, 3, 280) * hand, c[4] + wob(f, 4, 330) * hand, c[5]);
    camera.position.y += Math.sin(f * 1.9) * (lab ? pulse(f, 6258, 8) * 0.06 + pulse(f, 6274, 9) * 0.07 + pulse(f, W.same + 1, 9) * 0.12 + pulse(f, 6392, 7) * 0.05 + pulse(f, 5892, 6) * 0.02 : 0); camera.up.set(0, 1, 0); camera.lookAt(look); camera.fov = c[6]; camera.near = 0.1;
    if (lab) camera.rotateZ(0.04 * inOut(f, 5110, 5190, 30) - 0.05 * inOut(f, 6735, 6800, 30) + 0.05 * inOut(f, 7126, 7176, 26));
    veil.visible = f < 5040; veil.material.uniforms.k.value = f < CUT ? ss(f, 4930, 4968) : 1 - ss(f, 4978, 5024); veil.material.uniforms.t.value = f; veil.material.uniforms.z.value = f < CUT ? lerp(1.5, 0.9, ss(f, 4930, 4974)) : lerp(0.9, 0.55, ss(f, 4974, 5030)); (veil.material.uniforms.a.value as THREE.Color).set(PAL.pink).lerp(new THREE.Color("#B070FF"), ss(f, 4976, 5016)); (veil.material.uniforms.b.value as THREE.Color).set("#5A1AD0").lerp(new THREE.Color("#2A12A0"), ss(f, 4976, 5016));
    if (!lab) { p2.late(); lens.aperture = 0; lens.focus = 0; return; }
    wind.value = f * 0.35; skyU.time.value = f; (scene.fog as THREE.FogExp2).density = 0; scene.environmentIntensity = 0.42;

    // ── rules of the table ──
    const turnsK = f < 5110 ? (ss(f, W.eight - 4, W.eight + 1) > 0 ? clamp01((f - (W.eight - 4)) / 60) * 8 : 0) : 8 * (1 - ss(f, 5110, 5150)) + 1 * ss(f, 5130, 5160), room = ss(f, 4974, 5010);
    const ping = (i: number) => { const h = f - 6392 - (i % 1288) * 0; return h; }; void ping;
    T.update(f, {
      room, turns: turnsK, odds: 60 * ss(f, W.writes2 - 6, W.odds + 12) * (f < 6500 ? 1 : 1) + (f > 6510 ? 10 * ss(f, 6510, 6540) : 0), fifth: ss(f, W.fifth - 4, W.fifth + 16), bad: ss(f, W.n96 - 4, W.n96 + 10) * (0.75 + 0.25 * Math.sin(f * 0.22)), throws: THROWS, pin: clamp01(sp(f, W.odds - 4, "SNAPPY_POP")) * (1 - ss(f, 6320, 6340)),
      refY: lerp(11, 2.95, ss(f, 5352, 5456)) + (lerp(0, 3.0, ss(f, 5640, 5760)) + 5 * ss(f, 6288, 6326)) + 0.05 * Math.sin(f / 26), refK: 0.45 * ss(f, 5380, 5440), vault: inOut(f, 6310, 6530, 26), tilt: 0.1 * Math.sin(f / 30) * (1 - ss(f, 5500, 5560)), lamps: [1, 1, 1, 0.5].map((q, i) => q * ss(f, 4990 + i * 6, 5010 + i * 6)),
      led: (i) => { const r = Math.floor(i / 92), q = i % 92, dist = Math.hypot((q - 46) * 1.16, (r - 6) * 0.74), w = f - 6392 - dist * 1.1; return w > 0 ? 0.35 + 1.6 * Math.exp(-w / 16) : 0.12 + 0.12 * Math.sin(i * 12.9 + f * 0.02); },
    });
    // 15 DAYS stands on the rim while the turns light
    { const s = pop(T.days15, f, W.fifteen - 8, 5126); T.days15.position.set(0, 0.04 + (1 - Math.min(1, s)) * 0.3, 5.3); T.days15.rotation.set(-0.34, 0, 0); }
    // ── the AIs ──
    const mv = [5172, 5212, 5252];
    bots.forEach((b, i) => {
      const a = ANG[ids[i]]; b.root.visible = true; b.root.position.set(...pol(a, R_STAND - (i === 2 ? 0 : 0.05), LAB[1] + FLOOR)); b.root.rotation.y = a + Math.PI; b.live(f, { blink: i !== 2 }); b.power(1);
      const lean: Pose = { ...idle(f, i), spine: [0.2, 0, 0], chest: [0.1, 0, 0], head: [0.14, 0.04 * wob(f, i + 8, 380), 0], shL: [0.62, 0, 0.3], elL: 0.55, wrL: [-0.5, 0, 0], curlL: 0.2, shR: [0.62, 0, -0.3], elR: 0.55, wrR: [-0.5, 0, 0], curlR: 0.2 }, put: Pose = { ...lean, spine: [0.34, 0, 0], shR: [1.35, 0.1, -0.02], elR: 0.16, curlR: 0.3, head: [0.2, 0, 0] }, write: Pose = { ...lean, spine: [0.06, 0, 0], head: [0.2, -0.1, 0], shL: [0.95, -0.35, 0.16], elL: 1.1, shR: [1.02 + 0.03 * Math.sin(f / 4), 0.3 + 0.05 * Math.sin(f / 9), -0.1], elR: 0.95, pointR: true, curlR: 0.9 };
      let p = blendPose(lean, put, inOut(f, mv[i] - 16, mv[i] + 8, 14)); p = blendPose(p, write, inOut(f, W.writes - 6, 5384, 18)); const watch = inOut(f, 5776, 6330, 40); p = blendPose(p, { ...lean, spine: [0.12, 0, 0], head: [0.12, 0, 0] }, watch * 0.6); b.pose(p);
      const q = sp(f, mv[i], "HEAVY_SLAM"), m = moves[i]; m.visible = f > mv[i]; m.position.y = 0.1 + (1 - q) * 1.2; m.scale.set(0.62, 0.62 * (1 - 0.2 * pulse(f, mv[i] + 8, 5)), 0.62);
      const d = diaries[i], z = pop(d.g, f, W.writes - 4 + i * 4, 5396); void z; d.g.position.y = 0.8 + 0.02 * Math.sin(f / 30 + i); d.lock.scale.setScalar(Math.max(0.001, sp(f, W.private_ - 2 + i * 3, "HEAVY_SLAM")));
      const o = T.oddsTags[i]; pop(o, f, W.everyMove - 4 + i * 9, 5764); o.quaternion.copy(camera.quaternion);
    });
    drones.forEach((d, i) => d.position.set(Math.cos(f / 34 + i * 2.1) * 0.46, 0.95 + 0.06 * Math.sin(f / 11 + i * 2), Math.sin(f / 34 + i * 2.1) * 0.3));
    verdicts.forEach(({ m, a, b }) => { const q = sp(f, a - 8, "HEAVY_SLAM"), z = pulse(f, a + 1, 6) * Math.sin((f - a) * 0.62); m.visible = f > a - 8 && f < b; m.position.set(0, 1.42 + (1 - q) * 4 + 3 * ss(f, b - 16, b), -3.3); m.scale.set((1 + z * 0.1) * (1 - 0.8 * ss(f, b - 16, b)), (1 - z * 0.15) * (1 - 0.8 * ss(f, b - 16, b)), 1); });

    // ── locked ──
    T.drawers.forEach((d, i) => { const go = 6318 + i * 11, t = ss(f, go, go + 46), shut = ss(f, go + 44, go + 58), lockAt = W.locked - 8 + i * 5, lk = sp(f, lockAt, "HEAVY_SLAM"), tug = inOut(f, W.nobody - 4, W.again + 8, 8) * (i === 1 ? 1 : 0); d.card.visible = f >= go && f < 6570; const sx = (i - 1) * 0.9; d.card.position.set(lerp(sx, (i - 1) * 2.75, t), lerp(1.7, 3.75, t) + Math.sin(t * Math.PI) * 2.2, lerp(0.6, -16.05, t) - 0.42 * shut + 0.1 * tug * Math.max(0, Math.sin(f * 0.55))); d.card.rotation.set(0, (1 - t) * 0.2 + t * (1 - t) * 5, 0); d.card.scale.setScalar(lerp(0.5, 1, t) * clamp01((f - go) / 6));
      d.g.position.z = -16.75 + 0.55 * ss(f, go + 10, go + 30) * (1 - shut) + 0.1 * tug * Math.max(0, Math.sin(f * 0.55)); d.bolt.position.x = lerp(1.6, 0, clamp01(lk)); d.bolt.visible = f > lockAt; d.led.color.set(f > lockAt ? PAL.pink : PAL.green).multiplyScalar(f > lockAt ? 1.6 + 2.5 * pulse(f, lockAt, 10) : 0.8 * ss(f, go, go + 20)); });
    { const q = sp(f, W.nobody - 6, "HEAVY_SLAM"); noRe.visible = f > W.nobody - 6 && f < 6560; noRe.position.y = 5.45 + (1 - q) * 3; }

    // ── four hordes, one throw ──
    const walk = ss(f, 6608, W.same) * 1.0, show = ss(f, 6590, 6616) * (1 - ss(f, 6752, 6780)), hit = f < W.same ? 0 : Math.exp(-(f - W.same) / 16); T.horde(f, f < W.same ? (f - 6608) / (W.same - 6608) : 1, f > 6588 ? show : 0, hit); void walk;
    T.shock(f < W.same ? lerp(0.4, 4.2, clamp01((f - 6606) / 34)) : 4.2 + (f - W.same) * 0.05, f >= 6606 && f < 6660 ? Math.exp(-(f - 6606) / 20) : hit * 0.9);
    pop(same, f, W.same - 4, 6764); same.position.set(0, 2.35, -1.2); same.quaternion.copy(camera.quaternion);

    // ── people ──
    { const q = sp(f, W.noAi - 2, "HEAVY_SLAM") * (1 - ss(f, 6950, 6972)); noAi.visible = q > 0.01 && f > W.noAi - 2 && f < 7180; noAi.scale.setScalar(Math.max(0.001, q)); noAi.position.set(...hp(R_STAND, 0, FLOOR + 1.35)); }
    const come = (i: number) => ss(f, W.people - 24 + i * 5, W.people + 34 + i * 5), L2 = [0, -1.5, 1.45, -0.75, 0.8, -2.2, 2.15], R2 = [9.35, 9.4, 9.45, 10.0, 10.05, 10.1, 10.2];
    people.forEach((c2, i) => {
      const t = come(i), r = lerp(13.4, R2[i], t), step = Math.sin((f + i * 9) * 0.16) * Math.sin(Math.PI * t); c2.root.visible = f > W.people - 30 + i * 5; c2.root.position.set(...hp(r, L2[i], FLOOR + (i === 0 ? 0.11 * t : 0))); const hail = i === 0 ? 0 : inOut(f, W.elected - 8 + i * 3, W.mayor + 22 + i * 3, 12), hold = i === 0 ? ss(f, W.sameDice - 26, W.sameDice) : 0, br = Math.sin(f / 24 + i);
      const p: CPose = { spine: [0.04 + 0.012 * br + 0.06 * t, 0, 0], head: [0.06 + (i === 0 ? -0.04 : 0), wob(f, i, 300) * 0.16 + (i === 0 ? 0 : -0.25 * Math.sign(L2[i]) * hail), 0], legL: step * 0.5, legR: -step * 0.5, knL: Math.max(0, -step) * 0.6, knR: Math.max(0, step) * 0.6, shL: [0.12 - step * 0.4 + 0.5 * hold, 0, 0.14], elL: 0.4 + 0.8 * hold, shR: [lerp(lerp(0.12 + step * 0.4, 2.7, hail), 1.42, hold), 0, lerp(-0.14, 0.12, hail)], elR: lerp(lerp(0.4, 0.2, hail), 0.75, hold) }; c2.pose(p); c2.live(f);
    });
    sash.visible = f > W.elected - 6; sash.scale.setScalar(Math.max(0.001, sp(f, W.elected - 6, "SNAPPY_POP"))); { const s = pop(mayorT, f, W.elected + 2, 7136); void s; mayorT.position.set(...hp(9.2, 0, 1.22)); }
    slips.forEach((s, i) => { const a = W.people + 26 + i * 8, t = clamp01((f - a) / 22), p = hp(8.05, -0.95 + (1 - t) * (i % 2 ? -0.5 : 0.6), lerp(1.25, 0.5, t * t)); s.visible = f > a && t < 1; s.position.set(...p); s.rotation.set((1 - t) * 1.2, ha + Math.PI + (1 - t) * 2, (1 - t) * 0.8); });
    { const s = sp(f, W.sameDice - 6, "SNAPPY_POP") * (1 - ss(f, 7150, 7170)); mini.root.visible = s > 0.01 && f > W.sameDice - 6; mini.root.scale.setScalar(Math.max(0.001, s)); mini.root.position.set(...hp(8.72, -0.24, 0.78 + 0.04 * Math.sin(f / 16))); mq.setFromEuler(me.set(f * 0.03, f * 0.045, 0)); mini.orient(mq); mini.light("#FFFFFF", 0.1); }

    // ── the four things the bars show ──
    const wl = inOut(f, 7456, 7528, 16), fd = inOut(f, 7546, 7616, 14); T.walls.forEach((w, i) => { w.visible = wl > 0.01; w.material.uniforms.k.value = 0.9 * wl; w.material.uniforms.u.value = clamp01((f - 7456 - i * 4) / 46); }); T.crates.forEach((g, i) => { g.visible = fd > 0.01; g.scale.setScalar(Math.max(0.001, fd)); g.rotation.y = f * 0.012 + i; g.position.y = 0.55 + (1 - fd) * 0.5; g.children.forEach((q, n) => (q.visible = f > 7546 + n * 4)); });

    // ── lens ──
    const foc: [V3, number] | null = f > 5120 && f < 5372 ? [[look.x * 0.78 + camera.position.x * 0.22, LAB[1] + 0.8, look.z * 0.78 + camera.position.z * 0.22], 0.28 * inOut(f, 5140, 5350, 24)] : f > 5700 && f < 6310 ? [[0, LAB[1] + 0.7, 0.2], 0.3 * inOut(f, 5730, 6290, 30)] : f > 6820 && f < 7150 ? [[...hp(9.2, 0, LAB[1] + 0.6)] as V3, 0.3 * inOut(f, 6840, 7130, 24)] : null;
    lens.aperture = foc ? foc[1] : 0; lens.focus = foc && foc[1] > 0.003 ? camera.position.distanceTo(v.set(...foc[0])) : 0; lens.ao = 0.4; lens.aoK = 0.85 * (1 - (veil.visible ? veil.material.uniforms.k.value as number : 0)); lens.exposure = 1.06; lens.bloom = 1 + 0.3 * hit; lens.fade = 0; lens.vignette = 0.66; lens.saturation = 1.1;
  };
  return { scene, camera, lens, update, late: () => { if (camera.position.y > -1000) p2.late(); }, set: { ...set, table: T } };
}
