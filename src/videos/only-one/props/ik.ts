/**
 * 2-bone arm IK for the lead's rig (same maths as S14's `reach`, generalised to any figure placement): returns the
 * { upper, fore } angles that put the hand on `target` (screen px of the figure's layer).
 */
import { BODY, FIGURE_HEIGHT, type PoseParams } from "../../../components/hybrid-kit";

export type Pt = { x: number; y: number };
export type Fig = { x: number; y: number; h: number };

export function reachArm(target: Pt, side: 1 | -1, pose: PoseParams, fig: Fig): { upper: number; fore: number } {
  const d = BODY.female;
  const s = fig.h / FIGURE_HEIGHT;
  const hipY = -(d.thigh + d.shin - Math.max(0, Math.min(1, pose.crouch ?? 0)) * 46);
  const lx = (target.x - fig.x) / s, ly = (target.y - fig.y) / s;
  const a = (-(pose.lean ?? 0) * Math.PI) / 180;
  const dx0 = lx, dy0 = ly - hipY;
  const qx = dx0 * Math.cos(a) - dy0 * Math.sin(a), qy = hipY + dx0 * Math.sin(a) + dy0 * Math.cos(a);
  const sh = { x: side * d.shoulderHalf, y: hipY - d.torsoLen - (pose.shrug ?? 0) * 12 };
  const Dx = side * (qx - sh.x), Dy = qy - sh.y;
  const U = d.upperArm, F = d.foreArm;
  const dist = Math.max(Math.abs(U - F) + 1, Math.min(U + F - 0.5, Math.hypot(Dx, Dy)));
  const phi = Math.atan2(Dx, Dy);
  const alpha = Math.acos(Math.max(-1, Math.min(1, (U * U + dist * dist - F * F) / (2 * U * dist))));
  // two elbow solutions: keep the natural one (elbow out to the side and down), never folded in across the chest
  const score = (u: number) => Math.sin(u) + 1.2 * Math.cos(u);
  const up = score(phi - alpha) >= score(phi + alpha) ? phi - alpha : phi + alpha;
  const ex = Math.sin(up) * U, ey = Math.cos(up) * U;
  const k = dist / Math.hypot(Dx, Dy);
  const b = Math.atan2(Dx * k - ex, Dy * k - ey);
  return { upper: (up * 180) / Math.PI, fore: ((up - b) * 180) / Math.PI };
}

/** override one or both arms of a pose with IK targets */
export function withHands(pose: PoseParams, fig: Fig, handR?: Pt, handL?: Pt): PoseParams {
  const out = { ...pose };
  if (handR) {
    const r = reachArm(handR, 1, pose, fig);
    out.armR = r.upper;
    out.foreR = r.fore;
  }
  if (handL) {
    const l = reachArm(handL, -1, pose, fig);
    out.armL = l.upper;
    out.foreL = l.fore;
  }
  return out;
}
