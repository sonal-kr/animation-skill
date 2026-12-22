/** The dice shot: one camera, one hand, one landing for all twelve rolls. */
import { K, lerp, ss, inOut, type V3 } from "../three/kit";
import { mixPose, POSE } from "../sets/mercy";
import { aimHand, DICE, mix3, railT, type Stage, wristFor } from "../stage";

export const DICE_CAM = { p: [0.905, 1.03, -14.94] as V3, l: [0.925, 0.708, -15.62] as V3, fov: 25 };
export const tableLight = (s: Stage, k: number, cool = "#5CC0FF") => { const { hall } = s; hall.face.position.set(0.62, 1.42, -14.80); hall.face.color.set("#FFE0B8"); hall.face.intensity = 0.62 * k; hall.rim.position.set(-2.6, 2.4, -16.1); hall.rim.target.position.set(0.9, 0.7, -15.6); hall.rim.intensity = 13; hall.rim.color.set(cool); };
/** from = first frame of the shot, set = [frames in which the thread moves], start = the push; lands 110 frames later */
export function diceShot(s: Stage, f: number, o: { from: number; to: number; odds0: number; odds: number; set: [number, number]; start: number; n: number; good: boolean }) {
  const { hall, dice } = s, { p, l, fov } = DICE_CAM, hit = o.start + 110, res = ss(f, hit, hit + 16), dieL: V3 = [0.075, dice.r, 0.055], die: V3 = [DICE[0] + dieL[0], DICE[1] + dieL[1], DICE[2] + dieL[2]], r = aimHand([-0.90, 0.10, -0.42], [-0.16, -0.98, 0.10]), k = ss(f, ...o.set);
  dice.root.visible = true; s.roll(f, o.start, o.n, dieL); const dip = 1 - 0.85 * Math.sin(Math.PI * k), broke = !o.good && f >= hit + 6 ? f - hit - 6 : -1; dice.update(f, { open: ss(f, o.from - 40, o.from - 4), odds: lerp(o.odds0, o.odds, k) + (o.odds > o.odds0 ? 1 : -1) * 7 * Math.sin(Math.PI * k), pinK: dip, mark: res, hum: o.good ? res * Math.exp(-Math.max(0, f - hit) / 40) : 0, snap: broke }); dice.glow(1 + (o.good ? 1.2 : -0.45) * res);
  const push = inOut(f, o.start - 30, o.start + 4, 24), rest: V3 = [1.34, 1.02, -15.40], hp = mix3(rest, [die[0] + 0.045, die[1] + 0.012, die[2]], push); s.mercyPose(f, { t: railT(1.7), drop: 2.6, lamp: 0.8 * (o.good ? 1 : 1 - 0.55 * res), tilt: [0.2, 0, -0.1], R: { p: wristFor(hp, r, false, mix3([0.107, 0.472, 0.361], [0.135, 0.92, 0.19], push)), r, pose: mixPose(mixPose(POSE.ball, POSE.pinchWide, 0.6), POSE.touch, push), elbow: [1, 0.5, 0.2] } });
  hall.cam([K(o.from, [p[0] - 0.03, p[1] + 0.012, p[2] + 0.05], l, fov + 1), K(o.start, p, l, fov), K(hit, [p[0], p[1] - 0.006, p[2] - 0.04], l, fov), K(o.to, [p[0], p[1] - 0.010, p[2] - 0.07], l, fov)], f, { focus: [DICE[0] + 0.01, 0.70, DICE[2] + 0.03], blur: 0.60, hand: 0.004 }); tableLight(s, 1 + (o.good ? 0.5 : -0.45) * res); hall.grade({ exposure: 1.02 + (o.good ? 0.10 : -0.12) * res, ao: 0.06 }); return res;
}
