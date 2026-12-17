/**
 * Part 3 (global frames 5197–7728): how the game works.
 *   the free seat → out through the ship's window, up into the stars (hidden hand-over at SWAP) → the arena in space
 *   → three copies of Mars (same people, machines, 125 days) → eight turns of six months on the clock floor
 *   → each AI moves and writes in private → the referee sets the odds → a true d100 rolls along the 1–100 track:
 *     31 works · 7 huge win · 98 disaster → every roll is filed and locked, and nobody (not even the narrator) touches the die again.
 */
import * as THREE from "three";
import { AI, PAL, type AiId } from "../palette";
import type { World } from "../three/engine";
import { clamp01, inOut, lerp, pulse, rnd, sp, ss, track, wob, type Key } from "../three/anim";
import { col, fresnel, glow, group, halo, label, matte, mesh, metal, paint } from "../three/mats";
import { blendPose, Robot, type Pose } from "../three/robot";
import { Arena, LIFT, makeMic, makeSpace, rollTile, TRACK, trackX } from "../three/arena";
import { Diary } from "../three/diary";
import { text3 } from "../three/text3d";
import { createPart2 } from "../part2/world";
import { W3 as W } from "../cues";

type V3 = [number, number, number];
const SWAP = 5290;
const UP = new THREE.Vector3(0, 0.905, -0.425);
const IDS: AiId[] = ["juniper", "cinder", "ledger"];
const k = (f: number, p: V3, l: V3, fov: number): Key => ({ f, v: [...p, ...l, fov] });
const along = (p: V3, s: number): V3 => [p[0], p[1] + UP.y * s, p[2] + UP.z * s];

/** still in Part 2's world */
const KA: Key[] = [
  k(5197, [0, 5.85, -60.8], [0, 5.0, -70], 46),
  k(5212, [0, 5.95, -60.2], [0, 5.15, -70], 46),
  k(5242, [0, 6.35, -67.8], [0, 8.5, -80], 52),
  k(5264, [0, 18, -88], [0, 42, -106], 58),
  k(5280, [0, 52, -106], along([0, 52, -106], 60), 60),
  k(5298, [0, 130, -143], along([0, 130, -143], 60), 60),
];
const KB: Key[] = [
  k(5282, [0, -158, 75.5], along([0, -158, 75.5], 60), 60),
  k(5290, [0, -128, 62], along([0, -128, 62], 60), 60),
  k(5306, [0, -56, 33], [0, -8, 8], 58),
  k(5322, [1.5, -8, 24.5], [0, 2, -3], 54),
  k(5344, [1.2, 6.8, 17], [0, 4.8, -6], 48),
  k(5384, [0, 5.8, 13.2], [0, 4.5, -6], 46),
  k(5480, [-1.8, 5.0, 11.4], [-0.2, 3.9, -6], 46),
  k(5736, [2.0, 4.8, 10.8], [0.2, 3.9, -6], 46),
  k(5800, [1.0, 16, 15], [0, 1, -1.5], 50),
  k(5836, [0, 25.5, 11], [0, 0, -0.4], 50),
  k(5912, [2.4, 25, 10], [0, 0, -0.4], 50),
  k(5966, [-4.6, 6.4, 11.4], [-1.2, 2.0, -2.6], 47),
  k(6020, [-3.0, 3.3, 8.8], [-0.7, 2.2, -2.8], 46),
  k(6110, [0.2, 3.0, 8.2], [0, 2.1, -2.6], 47),
  k(6206, [2.0, 2.9, 7.6], [0.5, 2.3, -3], 47),
  k(6268, [0.6, 2.9, 9.6], [0, 4.6, -0.6], 48),
  k(6356, [-0.6, 3.0, 9.4], [0, 4.3, -0.4], 46),
  k(6430, [-1.3, 3.2, 11.0], [0, 2.5, 1.4], 47),
  k(6560, [0.9, 3.0, 10.6], [0.2, 2.3, 1.6], 46),
  k(6616, [3.6, 4.5, 7.2], [4.2, 4.95, 3], 42),
  k(6700, [4.15, 4.6, 5.5], [4.4, 4.8, 3], 40),
  k(6742, [4.1, 4.2, 5.8], [4.4, 4.5, 3], 42),
  k(6788, [2.6, 2.9, 8.8], [1.8, 1.6, 2.8], 46),
  k(6884, [-1.5, 2.6, 8.5], [-1.75, 2.12, 2.7], 46),
  k(6938, [-1.9, 2.5, 8.4], [-2.0, 2.12, 2.7], 46),
  k(6978, [-3.4, 2.5, 7.4], [-3.9, 1.4, 2.8], 45),
  k(7030, [-1.0, 3.0, 10.0], [-0.9, 1.7, 2.8], 47),
  k(7084, [-3.2, 2.4, 8.3], [-3.5, 2.12, 2.7], 46),
  k(7138, [-3.0, 2.5, 8.5], [-3.3, 2.12, 2.7], 46),
  k(7186, [3.3, 2.7, 8.2], [4.2, 1.4, 2.8], 45),
  k(7236, [1.4, 3.0, 9.6], [1.8, 1.7, 2.8], 47),
  k(7284, [3.2, 2.4, 8.5], [3.3, 2.15, 2.7], 46),
  k(7330, [2.4, 2.7, 9.0], [2.4, 1.95, 2.7], 46),
  k(7396, [0.2, 3.1, 11.0], [0.1, 2.0, 2.5], 47),
  k(7446, [0, 3.0, 9.8], [0, 2.8, 2.4], 45),
  k(7532, [0.1, 3.2, 8.4], [0, 3.15, 2.2], 44),
  k(7592, [2.6, 2.6, 9.2], [3.6, 1.95, 2.8], 45),
  k(7700, [3.0, 2.5, 8.8], [3.8, 1.95, 2.8], 45),
  k(7728, [2.6, 2.7, 9.6], [3.2, 2.1, 2.6], 46),
];

/** die along the track: x position keys; where it rests IS the number */
const R1 = 31, R2 = 7, R3 = 98;
const DX: Key[] = [
  { f: 6768, v: [4.4] }, { f: 6790, v: [2.9] }, { f: 6836, v: [-0.6] }, { f: 6866, v: [trackX(R1) - 0.12] }, { f: 6882, v: [trackX(R1) + 0.05] }, { f: 6892, v: [trackX(R1)] },
  { f: 6990, v: [trackX(R1)] }, { f: 7008, v: [0.4] }, { f: 7024, v: [2.1] }, { f: 7048, v: [-1.6] }, { f: 7070, v: [trackX(R2) - 0.1] }, { f: 7080, v: [trackX(R2) + 0.03] }, { f: 7086, v: [trackX(R2)] },
  { f: 7190, v: [trackX(R2)] }, { f: 7210, v: [-1.8] }, { f: 7238, v: [2.4] }, { f: 7262, v: [4.5] }, { f: 7272, v: [trackX(R3) + 0.06] }, { f: 7280, v: [trackX(R3)] },
];

export function createPart3(renderer: THREE.WebGLRenderer, env: THREE.Texture) {
  let before: World | null = null;
  const scene = new THREE.Scene(); scene.environment = env; scene.environmentIntensity = 0.75;
  const camera = new THREE.PerspectiveCamera(46, 16 / 9, 0.12, 1400), lens = { focus: 10, aperture: 0.1, bloom: 0.8, exposure: 1.08, fade: 0, vignette: 0.6, saturation: 1.08, lift: new THREE.Color("#2A0090").multiplyScalar(0.02) };
  const space = makeSpace(renderer); scene.add(space);
  const A = new Arena(); scene.add(A.root);
  const bots = IDS.map((id) => { const b = new Robot(id); b.root.scale.setScalar(1.25); scene.add(b.root); return b; });
  const books = IDS.map((id) => { const d = new Diary({ title: `${AI[id].name}'S DIARY`, day: "TURN 1", main: AI[id].main, lite: AI[id].lite, paper: [0.05, 0.02, 0.1], size: 0.2, rows: [["Private"]], hot: ["Private"] }); d.root.scale.setScalar(1.15); scene.add(d.root); return d; });
  const refName = label("REFEREE", 0.5, PAL.white, 1.3, 900, 14); scene.add(refName);
  const big = (t: string, size: number, c: string) => { const m = text3(t, size, matte(c, { emissive: col(c, 0.14), roughness: 0.8 }), paint("#3A0E9E", { roughness: 0.35 })); m.castShadow = true; scene.add(m); return m; };
  const V = [big("IT WORKS", 0.6, PAL.green), big("HUGE WIN", 0.66, PAL.cyan), big("DISASTER", 0.68, PAL.magenta)], noRe = big("NO RE-ROLLS", 0.56, PAL.orange);
  const nums = Array.from({ length: 100 }, (_, i) => { const l = label(String(i + 1), 0.62, PAL.white, 1.35); l.visible = false; scene.add(l); return l; });
  const burst = Array.from({ length: 54 }, () => { const s = halo(PAL.white, 0.3, 0); scene.add(s); return s; });
  // the file: a rack for saved rolls, with a bar that locks it
  const rack = new THREE.Group(), lav = metal("#5A30C8", { roughness: 0.25 }), dark = metal("#180848"); rack.add(mesh(new THREE.BoxGeometry(6.6, 0.16, 0.5), lav, [0, -0.72, 0]), mesh(new THREE.BoxGeometry(6.6, 1.5, 0.1), matte("#14063A"), [0, 0, -0.2]), mesh(new THREE.BoxGeometry(6.7, 0.05, 0.06), glow(PAL.azure, 2), [0, 0.8, -0.1])); for (let i = 0; i < 6; i++) rack.add(mesh(new THREE.BoxGeometry(0.08, 1.5, 0.36), dark, [-3.2 + i * 1.28, 0, -0.04])); scene.add(rack);
  const bar = group(mesh(new THREE.BoxGeometry(6.9, 0.2, 0.16), paint(PAL.orange), [0, 0, 0]), mesh(new THREE.BoxGeometry(6.9, 0.04, 0.17), glow(PAL.yellow, 2), [0, 0, 0.01])), lock = group(mesh(new THREE.BoxGeometry(0.62, 0.52, 0.26), paint(PAL.yellow), [0, -0.1, 0]), mesh(new THREE.TorusGeometry(0.19, 0.055, 10, 30, Math.PI), paint("#F0E8FF"), [0, 0.16, 0]), mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.28, 18), dark, [0, -0.06, 0.01], [Math.PI / 2, 0, 0])); rack.add(bar, lock);
  const tiles = [[R1, PAL.green], [R2, PAL.cyan], [R3, PAL.magenta]].map(([n, c]) => { const t = rollTile(n as number, c as string); scene.add(t); return t; }), old = [49, 26].map((n, i) => { const t = rollTile(n, PAL.green); rack.add(t); t.position.set(i ? 2.56 : -2.56, 0, 0.06); return t; }); // real rolls from the log: Ledger's lease, Cinder's drain
  const mic = makeMic(), micN = label("ME", 0.3, PAL.cyan, 1.5, 900, 6); scene.add(mic, micN);
  const cage = group(mesh(new THREE.SphereGeometry(0.82, 44, 24, 0, 6.3, 0, 1.75), fresnel(PAL.cyan, 1.7, 2.1, 0.03)), mesh(new THREE.TorusGeometry(0.81, 0.05, 10, 56), paint(PAL.orange), [0, -0.14, 0], [Math.PI / 2, 0, 0])); scene.add(cage);
  const look = new THREE.Vector3(), q0 = new THREE.Quaternion(), q1 = new THREE.Quaternion(), zAx = new THREE.Vector3(0, 0, 1), tmp = new THREE.Vector3(), SHOW = new THREE.Vector3(0, 0.34, 0.94);
  const r = A.die.r, rollQ = (x: number, n: number, out: THREE.Quaternion) => out.setFromAxisAngle(zAx, -(x - trackX(n)) / r).multiply(A.die.face(n, SHOW));
  const fly = halo(PAL.cyan, 60, 0);

  const drive = (c: THREE.PerspectiveCamera, keys: Key[], f: number, shake: number) => {
    const q = track(keys, f), h = lerp(0.012, 0.014, ss(f, 5197, 5260)); c.position.set(q[0] + wob(f, 1, 260) * h, q[1] + wob(f, 2, 310) * h + Math.sin(f * 1.9) * shake, q[2]); look.set(q[3] + wob(f, 3, 280) * h, q[4] + wob(f, 4, 330) * h, q[5]);
    c.up.set(0, 1, 0); c.lookAt(look); c.rotateZ(0.22 * Math.sin(clamp01((f - 5232) / 96) * Math.PI) + 0.03 * inOut(f, 5790, 5950, 50)); c.fov = q[6];
  };
  const idle = (f: number, i: number, amp = 1): Pose => ({ spine: [0.012 * Math.sin(f / 34 + i) * amp, 0.02 * wob(f, i, 340), 0], head: [0.02 * wob(f, i + 5, 260), 0.06 * wob(f, i + 8, 380), 0], hips: [0, -0.004 * (1 + Math.sin(f / 34 + i)), 0] });

  const world: World = { scene, camera, lens, update: () => undefined };
  world.update = (f: number) => {
    if (f < SWAP) {
      if (!before) { before = createPart2(env); before.scene.add(fly); }
      before.update(f); drive(before.camera, KA, f, 0); world.scene = before.scene; world.camera = before.camera; world.lens = before.lens;
      const g = ss(f, 5262, SWAP); fly.position.copy(before.camera.position).add(tmp.copy(UP).multiplyScalar(140)); fly.scale.setScalar(2 + 22 * g); (fly.material as THREE.SpriteMaterial).color.copy(col(PAL.cyan, 1.3 * g)); before.lens.exposure *= 1 + 0.5 * ss(f, 5276, SWAP); before.lens.focus = lerp(27, 60, ss(f, 5197, 5240)); before.lens.aperture = lerp(0.05, 0.04, ss(f, 5197, 5240));
      return;
    }
    world.scene = scene; world.camera = camera; world.lens = lens;
    const hits = [[W.works1 + 2, 0.05], [W.win - 6, 0.07], [W.disaster - 4, 0.16], [W.locked + 2, 0.05], [7664, 0.06], [6766, 0.06]].reduce((s, [a, m]) => s + pulse(f, a, 8) * m, 0);
    drive(camera, KB, f, hits); space.rotation.y = f * 0.00008; space.position.copy(camera.position); (space.userData.sky as THREE.MeshBasicMaterial).color.setScalar(lerp(0.16, 1, ss(f, SWAP, 5346)));

    // ── three copies of one Mars ──
    const copy = sp(f, W.copy - 6, "HEAVY_SLAM"), gy = lerp(4.9, 6.1, ss(f, 5930, 6000)), low = ss(f, 5738, 5790), away = ss(f, 5920, 5990), bad = inOut(f, W.disaster - 6, 7396, 14);
    A.globes.forEach((g, i) => {
      const s = i - 1, x = s * 7.4 * copy, grow = i === 1 ? ss(f, 5292, 5330) : clamp01(copy); g.root.visible = grow > 0.02; g.root.scale.setScalar(Math.max(0.01, (i === 1 ? lerp(1.35, 1, clamp01(copy)) : 1) * grow) * lerp(1, 0.82, away));
      g.root.position.set(x * lerp(1, 1.12, away), gy + 0.12 * Math.sin(f / 44 + i * 1.7) + (i === 1 ? 0.5 * away : 0), -7 - 1.6 * away - 7 * inOut(f, 5742, 5916, 44)); g.update(f, 1, 0, clamp01(copy));
      const t = A.trays[i], tr = sp(f, W.mars + 8 + i * 4, "SNAPPY_POP") * (1 - low); t.g.visible = tr > 0.01; t.g.position.set(s * 6.5, 1.75, -2.9); t.g.scale.setScalar(Math.max(0.001, tr * 1.1)); t.g.rotation.y = -s * 0.3;
      [W.people, W.machines, W.n125].forEach((at, j) => { const p = sp(f, at - 8 + i * 5, "SNAPPY_POP"), b = 1 + 0.1 * pulse(f, at + 4 + i * 5, 9); t.items[j].visible = p > 0.01; t.items[j].scale.setScalar(Math.max(0.001, p * b)); t.items[j].rotation.y = j === 1 ? Math.sin(f / 40) * 0.2 : 0; });
    });

    // ── the clock, the track, the light ──
    const turns = track([{ f: W.eight - 14, v: [0] }, { f: W.eight + 8, v: [2.2] }, { f: W.turns + 14, v: [5.2] }, { f: W.six + 8, v: [8] }], f)[0], show = f < 5950 ? turns : lerp(8, 1, ss(f, 5950, 5976));
    const odds = lerp(0, 50, ss(f, W.odds - 12, W.odds + 26)) + 40 * ss(f, W.whatever - 2, W.odds3);
    A.update(f, { turns: show, handK: ss(f, 5770, 5810) * (1 - ss(f, 6230, 6260)), eight: clamp01(sp(f, W.eight - 6, "SNAPPY_POP")) * (1 - ss(f, 5956, 5976)), six: clamp01(sp(f, W.six - 6, "SNAPPY_POP")) * (1 - ss(f, 5956, 5976)), lift: [0, 1, 2].map((i) => ss(f, W.each - 8 + i * 6, W.each + 20 + i * 6)), trackUp: sp(f, W.sets - 8, "HEAVY_SLAM"), odds: Math.max(0, odds), oddsK: clamp01(sp(f, W.odds - 4, "SNAPPY_POP")) * (1 - ss(f, 7412, 7432)), fifth: ss(f, W.fifth - 2, W.fifth + 18) * (1 - ss(f, 7146, 7166)), bad: ss(f, W.n96 - 2, W.n96 + 12), alarm: bad });

    // ── the AIs: rise, move, write ──
    IDS.forEach((id, i) => {
      const b = bots[i], L = LIFT[id], up = sp(f, W.each - 4 + i * 6, "TACTILE_WEIGHT"); b.root.visible = f > W.each - 6; b.root.position.set(L[0], L[1] + 0.3 - 4.2 * (1 - up), L[2]); b.root.rotation.y = [0.42, 0, -0.42][i]; A.lifts[i].position.y = L[1] - 4.2 * (1 - up); b.power(ss(f, W.each, W.each + 24 + i * 6), 1 - 0.35 * bad);
      const mv = inOut(f, W.moves - 36 + i * 9, W.moves + 18 + i * 6, 14), wr = inOut(f, W.writes - 8 + i * 4, 6236, 20), gaze = inOut(f, 6240, 6400, 24), watch = ss(f, 6590, 6640), shock = inOut(f, W.disaster - 2, 7400, 10), off = inOut(f, W.nobody - 6, 7640, 16), cheer = inOut(f, W.huge + 2, 7150, 12);
      const dx = f < 6768 ? 4.4 : track(DX, f)[0], turn = Math.atan2(dx - L[0], TRACK.z - L[2]) - [0.42, 0, -0.42][i];
      let p: Pose = idle(f, i, i === 1 ? 0.6 : 1);
      p = blendPose(p, { ...idle(f, i), shL: [1.25, 0, 0.12], elL: 0.25, curlL: 0.1, shR: [0.1, 0, -0.2], elR: 0.4, spine: [0.12, 0, 0] }, mv);
      p = blendPose(p, { ...idle(f, i), shR: [1.1 + 0.05 * Math.sin(f / 4 + i), 0.15 * Math.sin(f / 9 + i), -0.12], elR: 1.0, pointR: true, curlR: 0.85, shL: [0.7, -0.3, 0.1], elL: 1.35, curlL: 0.2, head: [0.16, -0.12, 0] }, wr);
      p = blendPose(p, { ...idle(f, i), head: [-0.28, [0.5, 0, -0.5][i], 0] }, gaze);
      p = blendPose(p, { ...p, head: [0.14, Math.max(-0.9, Math.min(0.9, turn * 0.8)), 0], chest: [0, Math.max(-0.35, Math.min(0.35, turn * 0.25)), 0], shL: [0.1, 0, 0.18], shR: [0.1, 0, -0.18], elL: 0.35, elR: 0.35 }, watch);
      p = blendPose(p, { ...p, shL: [2.5, 0, 0.35], elL: 0.35, shR: [2.5, 0, -0.35], elR: 0.35, hips: [0, 0.05 * Math.abs(Math.sin(f / 8 + i)), 0] }, cheer * (i === 1 ? 0.25 : 1));
      p = blendPose(p, { ...p, chest: [-0.16, 0, 0], shL: [1.0, -0.3, 0.25], elL: 1.9, curlL: 0.2, shR: [1.0, 0.3, -0.25], elR: 1.9, curlR: 0.2, hips: [0, -0.03, -0.08] }, shock * (i === 1 ? 0.3 : 1));
      p = blendPose(p, { ...p, shL: [0.75, 0, 0.55], elL: 1.75, wrL: [-0.5, 0, 0], curlL: 0, shR: [0.75, 0, -0.55], elR: 1.75, wrR: [-0.5, 0, 0], curlR: 0 }, off);
      b.pose(p); b.live(f, { blink: i !== 1 });
      const tk = A.tokens[i], go = ss(f, W.moves - 22 + i * 9, W.moves + 14 + i * 9), sunk = ss(f, W.sets - 26, W.sets - 8), tx = lerp(L[0] * 0.86, (i - 1) * 2.1, go), tz = lerp(L[2] + 1.9, 2.2, go); tk.visible = f > W.ai - 6 && sunk < 1; tk.position.set(tx, 0.02 - sunk * 1.3, tz); tk.scale.setScalar(Math.max(0.001, sp(f, W.ai - 4 + i * 5, "SNAPPY_POP")) * 1.25); tk.rotation.y = f * 0.02;
      const bk = books[i]; bk.update(clamp01(sp(f, W.writes - 6 + i * 4, "SNAPPY_POP")) * (1 - ss(f, 6226, 6250)), [clamp01(sp(f, W.private - 3 + i * 4, "SNAPPY_POP"))]); bk.root.position.set(L[0] + [1.25, 1.35, -1.25][i], 2.75 + 0.03 * Math.sin(f / 33 + i), L[2] + 0.9); bk.root.rotation.y = [0.12, -0.04, -0.12][i];
    });

    // ── the referee ──
    const rd = sp(f, W.separate - 12, "TACTILE_WEIGHT"), hold = inOut(f, 6590, 6762, 24), ry = lerp(4.7, 5.35, ss(f, 7420, 7470)); A.ref.root.visible = f > W.separate - 14; A.ref.root.position.set(lerp(0, 2.4, hold), ry + (1 - rd) * 14 + 0.1 * Math.sin(f / 37), -0.9); A.ref.update(f, { k: rd, tilt: 0.06 * Math.sin(f / 28) + 0.3 * pulse(f, W.disaster - 2, 30) * Math.sin(f / 7) - 0.16 * inOut(f, W.works1, 6940, 14), c: bad > 0.4 ? PAL.magenta : PAL.cyan });
    const rn = clamp01(sp(f, W.referee - 6, "SNAPPY_POP")) * (1 - ss(f, 6396, 6414)); refName.visible = rn > 0.01; refName.scale.setScalar(Math.max(0.001, rn)); refName.position.set(0, ry + 2.15, -0.8);

    // ── the die ──
    const D = A.die, y0 = TRACK.y + r - 0.16; D.root.visible = f > 6584;
    let x = 4.4, y = y0, n = 0;
    if (f < 6768) { const ap = sp(f, 6588, "HEAVY_SLAM"), fall = clamp01((f - 6744) / 22); y = lerp(4.8 + 0.06 * Math.sin(f / 22), y0, fall * fall); D.root.scale.setScalar(Math.max(0.01, ap)); q0.setFromEuler(new THREE.Euler(f * 0.021, f * 0.034, f * 0.012)); if (f > 6744) { rollQ(4.4, R1, q1); q0.slerp(q1, fall); } D.orient(q0); }
    else { D.root.scale.setScalar(1); x = track(DX, f)[0]; n = f < 6985 ? R1 : f < 7188 ? R2 : R3; rollQ(x, n, q1); const hop = f >= 6985 && f < 7008 ? (f - 6985) / 23 : f >= 7188 && f < 7211 ? (f - 7188) / 23 : -1; if (hop >= 0) { rollQ(trackX(n === R2 ? R1 : R2), n === R2 ? R1 : R2, q0); q0.slerp(q1, ss(hop, 0, 1)); D.orient(q0); y += Math.sin(hop * Math.PI) * 0.7; } else D.orient(q1); y += 0.34 * Math.abs(Math.sin(clamp01((f - 6768) / 26) * Math.PI)) * (f < 6794 ? 1 : 0); }
    D.root.position.set(x, y, TRACK.z); const rest = [6892, 7086, 7280].some((a, i) => f >= a && f < [6985, 7188, 1e9][i]); D.light(n === R3 && f > 7272 ? PAL.magenta : n === R2 && f > 7080 ? PAL.cyan : n === R1 && f > 6886 ? PAL.green : PAL.white, rest ? 0.5 : 0.22);
    // the number is simply where it is
    const cur = Math.max(1, Math.min(100, Math.round(((x + TRACK.len / 2) / TRACK.len) * 100 + 0.5))), nv = f >= 6772 && f < 7426; nums.forEach((l, i) => { l.visible = nv && i + 1 === cur; if (l.visible) { const pk = 1 + 0.35 * (pulse(f, 6890, 8) + pulse(f, 7084, 8) + pulse(f, 7278, 8)); l.position.set(x, y + 0.98, TRACK.z + 0.1); l.scale.setScalar(pk * (rest ? 1.12 : 0.86) * (1 - ss(f, 7412, 7426))); l.material.color.copy(col(rest ? (n === R1 ? PAL.green : n === R2 ? PAL.cyan : PAL.magenta) : PAL.white, 1.05)); } });
    // verdicts
    ([[W.works1 - 6, 6962, -1.75, 3.2], [W.huge - 2, 7150, -3.2, 3.2], [W.disaster - 5, 7410, 2.9, 3.25]] as const).forEach(([a, b, vx, vy], i) => { const m = V[i], kk = sp(f, a, "HEAVY_SLAM"), o = ss(f, b, b + 18), qk = pulse(f, a + 8, 8) * Math.sin((f - a) * 0.6); m.visible = f > a && o < 1; m.position.set(vx, vy + o * 3 + (1 - kk) * 2.6, 2.2); m.scale.set((1 + qk * 0.1) * (1 - o * 0.6), (1 - qk * 0.15) * (1 - o * 0.6), 1); m.rotation.z = i === 2 ? 0.03 * Math.sin(f * 1.1) * pulse(f, a + 4, 22) : 0; });
    const bs = [[W.works1 - 2, trackX(R1), PAL.green, 0.8], [W.huge + 2, trackX(R2), PAL.cyan, 1.35], [W.disaster - 2, trackX(R3), PAL.magenta, 1.5], [7662, trackX(R3), PAL.orange, 0.55]] as const; const cb = [...bs].reverse().find((q) => f >= q[0] && f < q[0] + 60);
    burst.forEach((s, i) => { s.visible = !!cb; if (!cb) return; const t = (f - cb[0]) / (34 + rnd(i) * 26); if (t >= 1) { s.visible = false; return; } const a = (i / 54) * 6.283 + rnd(i) * 0.3, e = 1 - (1 - t) ** 2.4, d = e * (1.1 + rnd(i + 5) * 2.2) * cb[3]; s.position.set(cb[1] + Math.cos(a) * d, y0 + 0.2 + Math.abs(Math.sin(a)) * d * 0.9 + e * 0.3 - t * t * 0.7, TRACK.z + (rnd(i + 9) - 0.3) * d * 0.8); s.scale.setScalar((0.16 + rnd(i + 3) * 0.3) * (1 - t) * (0.7 + cb[3] * 0.5)); (s.material as THREE.SpriteMaterial).color.copy(col(i % 4 === 0 ? PAL.white : i % 4 === 1 ? PAL.yellow : cb[2], 2.6 * (1 - t))); });

    // ── filed and locked ──
    const ru = sp(f, W.everyRoll - 10, "HEAVY_SLAM"), RY = 3.45; rack.visible = f > W.everyRoll - 12; rack.position.set(0, RY + (1 - ru) * 6, 1.7);
    tiles.forEach((t, i) => { const a = W.everyRoll + 4 + i * 11, p = ss(f, a, a + 26), sx = [trackX(R1), trackX(R2), trackX(R3)][i]; t.visible = f > a; t.position.set(lerp(sx, -1.28 + i * 1.28, p), lerp(1.7, RY, p) + Math.sin(p * Math.PI) * 0.9, lerp(TRACK.z + 0.4, 1.76, p)); t.rotation.set(0, (1 - p) * 6.283, 0); t.scale.setScalar(Math.max(0.01, 0.3 + 0.7 * p)); }); void old;
    const lk = sp(f, W.locked - 8, "HEAVY_SLAM"); bar.position.set(0, lerp(2.6, -0.56, lk), 0.24); lock.position.set(0, lerp(3.4, -0.92, sp(f, W.locked - 2, "HEAVY_SLAM")), 0.36); bar.visible = lock.visible = f > W.locked - 10;

    // ── not even me ──
    const inn = ss(f, W.including - 14, W.me + 8), reach = inOut(f, W.me + 6, 7660, 18), bounce = f > 7660 ? Math.exp(-(f - 7660) / 26) : 0, back = ss(f, 7660, 7690); mic.visible = micN.visible = f > W.including - 16; const mx = lerp(12, 6.75, inn) - reach * 0.75 + back * 0.55 + bounce * 0.5 * Math.sin((f - 7660) / 4); mic.position.set(mx, 2.0 + 0.1 * Math.sin(f / 17) + back * 0.1, TRACK.z + 0.2); mic.rotation.set(0.1, -0.45, 0.14 + reach * 0.42 - back * 0.36 + bounce * 0.3 * Math.sin(f / 5)); mic.scale.setScalar(0.95);
    const mk = clamp01(sp(f, W.me - 4, "SNAPPY_POP")); micN.position.set(mx, 3.35, TRACK.z + 0.2); micN.scale.setScalar(Math.max(0.001, mk));
    const ck = clamp01((f - 7646) / 16), cq = pulse(f, 7662, 8) * Math.sin((f - 7662) * 0.7); cage.visible = f > 7640; cage.position.set(trackX(R3), lerp(8, y0 - 0.02, ck * ck), TRACK.z); cage.scale.set(1 + cq * 0.1, 1 - cq * 0.14, 1 + cq * 0.1);
    const nk = sp(f, W.roll4 - 6, "HEAVY_SLAM"); noRe.visible = f > W.roll4 - 8; noRe.position.set(2.9, 3.0 + (1 - nk) * 3, 2.3); noRe.scale.setScalar(1);
    if (f > 7590) { V[2].visible = false; rack.position.y += 3.4 * ss(f, 7560, 7600); tiles.forEach((t) => (t.position.y += 3.4 * ss(f, 7560, 7600))); }

    const F = track([{ f: 5290, v: [60, 0.03] }, { f: 5344, v: [22, 0.06] }, { f: 5480, v: [16, 0.08] }, { f: 5736, v: [15, 0.08] }, { f: 5836, v: [27, 0.05] }, { f: 5912, v: [27, 0.05] }, { f: 6020, v: [12, 0.1] }, { f: 6206, v: [11, 0.12] }, { f: 6300, v: [10.6, 0.14] }, { f: 6430, v: [8.6, 0.1] }, { f: 6616, v: [4.6, 0.26] }, { f: 6700, v: [2.9, 0.34] }, { f: 6742, v: [3.1, 0.3] }, { f: 6788, v: [6, 0.14] }, { f: 6884, v: [5.4, 0.14] }, { f: 7030, v: [7, 0.12] }, { f: 7084, v: [5, 0.14] }, { f: 7236, v: [6.7, 0.12] }, { f: 7284, v: [5.1, 0.14] }, { f: 7396, v: [8.2, 0.1] }, { f: 7532, v: [6.6, 0.12] }, { f: 7592, v: [6.3, 0.14] }, { f: 7728, v: [6.6, 0.12] }], f);
    lens.focus = F[0]; lens.aperture = F[1]; lens.exposure = 1.08 * (1 + 0.55 * Math.max(0, 1 - (f - SWAP) / 14) + 0.25 * pulse(f, W.huge + 2, 8)); lens.bloom = 0.8;
  };
  return Object.assign(world, { arenaScene: scene, A, bots, books, mic, micN, cage, noRe, burst, rack, tiles, nums, V, space, idle });
}
