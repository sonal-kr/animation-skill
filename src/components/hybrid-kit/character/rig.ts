/**
 * rig.ts — one skeleton, two renderers. Joint positions in LOCAL units: origin between the
 * feet, y pointing DOWN (SVG convention), total height ≈ 615 (5.2 heads).
 * The 2D SVG rig and the 3D rig both consume this, so a character looks and moves the same
 * whether it is drawn flat or built from capsules.
 */
import type { PoseParams } from "./poses";

export type Gender = "female" | "male";

export interface BodyDims {
  headR: number;
  shoulderHalf: number;
  waistHalf: number;
  hipHalf: number;
  armW: number;
  legW: number;
  upperArm: number;
  foreArm: number;
  thigh: number;
  shin: number;
  neckLen: number;
  torsoLen: number;
  handR: number;
}

export const BODY: Record<Gender, BodyDims> = {
  male: { headR: 58, shoulderHalf: 66, waistHalf: 50, hipHalf: 44, armW: 30, legW: 40, upperArm: 112, foreArm: 104, thigh: 136, shin: 134, neckLen: 30, torsoLen: 200, handR: 17 },
  female: { headR: 56, shoulderHalf: 54, waistHalf: 40, hipHalf: 48, armW: 25, legW: 34, upperArm: 106, foreArm: 98, thigh: 134, shin: 132, neckLen: 30, torsoLen: 188, handR: 15 },
};

export type Pt = { x: number; y: number };

export interface Skeleton {
  hip: Pt;
  hipL: Pt;
  hipR: Pt;
  kneeL: Pt;
  kneeR: Pt;
  footL: Pt;
  footR: Pt;
  shoulderL: Pt;
  shoulderR: Pt;
  elbowL: Pt;
  elbowR: Pt;
  handL: Pt;
  handR: Pt;
  neckBase: Pt;
  neckTop: Pt;
  head: Pt;
  /** upper-body lean (deg) about `hip` — renderers apply it as a rotation */
  lean: number;
}

const rad = (d: number) => (d * Math.PI) / 180;

/**
 * Arm convention: angles in degrees measured from hanging straight down.
 *   upper (armL/armR): + swings the elbow outward / up (180 = straight up)
 *   fore  (foreL/foreR): + bends the forearm INWARD across the body (hand to chest / chin);
 *                        negative bends it outward (open-palm gestures, waving).
 */
export function skeleton(p: PoseParams, d: BodyDims, extra: { crouch?: number; lift?: number } = {}): Skeleton {
  const crouch = Math.max(0, Math.min(1, p.crouch + (extra.crouch ?? 0)));
  const legLen = d.thigh + d.shin;
  const hipY = -(legLen - crouch * 46);
  const stance = rad(p.stance);
  const footHalf = d.hipHalf * 0.62 + Math.sin(stance) * legLen;
  const footL = { x: -footHalf, y: 0 };
  const footR = { x: footHalf, y: 0 };
  const hipL = { x: -d.hipHalf * 0.62, y: hipY };
  const hipR = { x: d.hipHalf * 0.62, y: hipY };
  const knee = (h: Pt, f: Pt, side: number): Pt => ({ x: (h.x + f.x) / 2 + side * crouch * 20, y: (h.y + f.y) / 2 - crouch * 6 });
  const shrug = p.shrug * 12;
  const shoulderY = hipY - d.torsoLen + shrug * -1;
  const shoulderL = { x: -d.shoulderHalf, y: shoulderY };
  const shoulderR = { x: d.shoulderHalf, y: shoulderY };
  const arm = (s: Pt, side: number, upper: number, fore: number) => {
    const a = rad(upper);
    const elbow = { x: s.x + side * Math.sin(a) * d.upperArm, y: s.y + Math.cos(a) * d.upperArm };
    const b = rad(upper - fore);
    const hand = { x: elbow.x + side * Math.sin(b) * d.foreArm, y: elbow.y + Math.cos(b) * d.foreArm };
    return { elbow, hand };
  };
  const L = arm(shoulderL, -1, p.armL, p.foreL);
  const R = arm(shoulderR, 1, p.armR, p.foreR);
  const neckBase = { x: 0, y: shoulderY - 6 + shrug * 0.6 };
  const neckTop = { x: 0, y: neckBase.y - d.neckLen };
  return {
    hip: { x: 0, y: hipY },
    hipL,
    hipR,
    kneeL: knee(hipL, footL, -1),
    kneeR: knee(hipR, footR, 1),
    footL,
    footR,
    shoulderL,
    shoulderR,
    elbowL: L.elbow,
    elbowR: R.elbow,
    handL: L.hand,
    handR: R.hand,
    neckBase,
    neckTop,
    head: { x: 0, y: neckTop.y - d.headR * 0.82 },
    lean: p.lean,
  };
}

/** Total figure height in local units (for scaling to a target pixel height). */
export const FIGURE_HEIGHT = 615;
