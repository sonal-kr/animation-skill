/**
 * ExperiencerCharacter3D.tsx — the same character as a real 3D capsule figure (use inside
 * <Stage3D>). Shares skeleton, poses, lip-sync and wardrobe tokens with the SVG rig, so a
 * shot can cut (match-morph / dive) between the flat and the volumetric version.
 * Matte tactile materials, rim light from the stage rig, contact shadow as AO.
 *
 * Compute the drive in the DOM tree and pass it down:
 *   const drive = useCharacterDrive("maya", reactions);
 *   <Stage3D><ExperiencerCharacter3D look={look} drive={drive} /></Stage3D>
 */
import React from "react";
import { skin as skinTone, hair as hairTone, mergeWardrobe, shade } from "./tokens";
import { Capsule3D, ContactShadow3D, RoundedSlab, Sphere3D, TactileMaterial } from "./Tactile3D";
import { BODY, skeleton, FIGURE_HEIGHT, type Pt } from "./character/rig";
import type { CharacterDrive } from "./character/poses";
import type { CharacterLook } from "./ExperiencerCharacter";

type V3 = [number, number, number];

/** Capsule spanning two 2D rig points (local units, y-down) at depth z. */
const Bone: React.FC<{ a: Pt; b: Pt; w: number; k: number; z?: number; color: string }> = ({ a, b, w, k, z = 0, color }) => {
  const ax = a.x * k, ay = -a.y * k, bx = b.x * k, by = -b.y * k;
  const len = Math.hypot(bx - ax, by - ay);
  const rot = -Math.atan2(bx - ax, by - ay);
  return <Capsule3D radius={(w / 2) * k} length={Math.max(0.001, len)} color={color} position={[(ax + bx) / 2, (ay + by) / 2, z]} rotation={[0, 0, rot]} />;
};

export const ExperiencerCharacter3D: React.FC<{
  look: CharacterLook;
  drive: CharacterDrive;
  /** world position of the feet */
  position?: V3;
  /** figure height in world units */
  height?: number;
  /** y-axis turn in radians (0 = facing camera) */
  yaw?: number;
  shadowColor?: string;
}> = ({ look, drive, position = [0, -1.6, 0], height = 3.2, yaw = 0, shadowColor = "#07052A" }) => {
  const p = drive.pose;
  const d = BODY[look.gender];
  const sk = skeleton(p, d);
  const k = height / FIGURE_HEIGHT;
  const S = skinTone(look.skin);
  const W = mergeWardrobe(look.wardrobe, look.colors);
  const hc = hairTone(look.hairColor);
  const r = d.headR * k;
  const hip: V3 = [sk.hip.x * k, -sk.hip.y * k, 0];
  const head: V3 = [sk.head.x * k, -sk.head.y * k, 0];
  const eyeOpen = Math.max(0.04, p.eyeOpen * (1 - drive.blink));
  const mouthOpen = Math.max(drive.mouth.open, p.jaw);
  const deg = Math.PI / 180;
  const torsoH = (sk.hip.y - sk.shoulderL.y) * k;

  return (
    <group position={position} rotation={[0, yaw, 0]} scale={[drive.squash.scaleX, drive.squash.scaleY, drive.squash.scaleX]}>
      <ContactShadow3D color={shadowColor} width={1.4 * height * 0.4} position={[0, 0.005, 0]} opacity={0.5} />
      {/* legs + shoes */}
      <Bone a={sk.hipL} b={sk.kneeL} w={d.legW} k={k} color={W.bottom} />
      <Bone a={sk.kneeL} b={sk.footL} w={d.legW * 0.92} k={k} color={look.skirt ? S.base : W.bottom} />
      <Bone a={sk.hipR} b={sk.kneeR} w={d.legW} k={k} color={W.bottom} />
      <Bone a={sk.kneeR} b={sk.footR} w={d.legW * 0.92} k={k} color={look.skirt ? S.base : W.bottom} />
      <RoundedSlab size={[d.legW * 1.5 * k, d.legW * 0.6 * k, d.legW * 2 * k]} radius={d.legW * 0.28 * k} color={W.shoes} position={[sk.footL.x * k, d.legW * 0.3 * k, d.legW * 0.4 * k]} />
      <RoundedSlab size={[d.legW * 1.5 * k, d.legW * 0.6 * k, d.legW * 2 * k]} radius={d.legW * 0.28 * k} color={W.shoes} position={[sk.footR.x * k, d.legW * 0.3 * k, d.legW * 0.4 * k]} />
      {/* upper body leans about the hip */}
      <group position={hip} rotation={[0, 0, -p.lean * deg]}>
        <group position={[-hip[0], -hip[1], 0]}>
          {/* pelvis + torso */}
          <Sphere3D radius={d.hipHalf * k * 1.05} color={W.bottom} position={[0, hip[1] + 0.02, 0]} scale={[1.05, 0.62, 0.7]} />
          <mesh position={[0, hip[1] + torsoH / 2, 0]} scale={[(d.shoulderHalf + 10) * k, torsoH / 2 + 0.05, d.waistHalf * k * 0.85]}>
            <sphereGeometry args={[1, 40, 28]} />
            <TactileMaterial color={W.top} />
          </mesh>
          {look.wardrobe === "labCoat" ? (
            <RoundedSlab size={[0.16 * height * 0.35, torsoH * 0.9, 0.02]} radius={0.008} color={W.inner ?? W.accent} position={[0, hip[1] + torsoH * 0.55, d.waistHalf * k * 0.86]} />
          ) : null}
          {/* neck (shade tone = built-in AO) */}
          <Bone a={sk.neckBase} b={sk.neckTop} w={0.4 * d.headR} k={k} color={S.shade} />
          {/* arms */}
          <Bone a={sk.shoulderL} b={sk.elbowL} w={d.armW + 4} k={k} color={W.top} />
          <Bone a={sk.elbowL} b={sk.handL} w={d.armW} k={k} color={W.top} />
          <Sphere3D radius={d.handR * k} color={S.base} position={[sk.handL.x * k, -sk.handL.y * k, 0]} />
          <Bone a={sk.shoulderR} b={sk.elbowR} w={d.armW + 4} k={k} color={W.top} />
          <Bone a={sk.elbowR} b={sk.handR} w={d.armW} k={k} color={W.top} />
          <Sphere3D radius={d.handR * k} color={S.base} position={[sk.handR.x * k, -sk.handR.y * k, 0]} />
          {/* head */}
          <group position={head} rotation={[0, p.headTurn * 0.45, -p.headTilt * deg]}>
            <Sphere3D radius={r} color={S.base} scale={[1, 1.04, 0.95]} />
            <Sphere3D radius={r * 0.17} color={S.base} position={[-r * 0.98, r * -0.05, 0]} />
            <Sphere3D radius={r * 0.17} color={S.base} position={[r * 0.98, r * -0.05, 0]} />
            {/* hair cap (top hemisphere) */}
            {look.hairStyle !== "bald" ? (
              <mesh position={[0, r * 0.06, -r * 0.02]} scale={[1.07, 1.08, 1.04]}>
                <sphereGeometry args={[r, 40, 20, 0, Math.PI * 2, 0, look.hairStyle === "long" || look.hairStyle === "bob" ? Math.PI * 0.62 : Math.PI * 0.42]} />
                <TactileMaterial color={look.hairStyle === "beanie" ? "#2F55FF" : hc} />
              </mesh>
            ) : null}
            {look.hairStyle === "long" ? <RoundedSlab size={[r * 2.2, r * 2.6, r * 0.5]} radius={r * 0.24} color={shade(hc, 0.06)} position={[0, -r * 0.9, -r * 0.55]} /> : null}
            {look.hairStyle === "bun" ? <Sphere3D radius={r * 0.42} color={hc} position={[0, r * 1.12, -r * 0.2]} /> : null}
            {look.hairStyle === "ponytail" ? <Capsule3D radius={r * 0.2} length={r * 1.4} color={hc} position={[0, -r * 0.2, -r * 1.05]} rotation={[0.35, 0, 0]} /> : null}
            {look.hairStyle === "curly"
              ? Array.from({ length: 9 }, (_, i) => {
                  const a = Math.PI * (0.05 + (i / 8) * 0.9);
                  return <Sphere3D key={i} radius={r * 0.32} color={hc} position={[Math.cos(a) * r * 0.85, Math.sin(a) * r * 0.85, -r * 0.1]} />;
                })
              : null}
            {/* face: eyes, pupils, brows, nose, mouth — flattened primitives on the face plane */}
            {[-1, 1].map((side) => (
              <group key={side} position={[side * r * 0.36, r * 0.02, r * 0.88]}>
                <mesh scale={[r * 0.19, r * 0.22 * eyeOpen, r * 0.08]}>
                  <sphereGeometry args={[1, 24, 16]} />
                  <meshStandardMaterial color="#FFFDF6" roughness={0.5} />
                </mesh>
                <mesh position={[0, 0, r * 0.06]} scale={[r * 0.115 * p.pupil, Math.min(r * 0.115 * p.pupil, r * 0.2 * eyeOpen), r * 0.04]}>
                  <sphereGeometry args={[1, 20, 12]} />
                  <meshStandardMaterial color="#1E1030" roughness={0.3} />
                </mesh>
                <Capsule3D
                  radius={r * 0.04}
                  length={r * 0.24}
                  color={shade(hc, 0.08)}
                  position={[0, r * (0.4 + p.brow * 0.11), r * 0.06]}
                  rotation={[0, 0, Math.PI / 2 + side * p.browAngle * 16 * deg]}
                />
              </group>
            ))}
            <Sphere3D radius={r * 0.08} color={S.shade} position={[0, -r * 0.2, r * 0.96]} />
            <mesh position={[0, -r * 0.47, r * 0.9]} scale={[r * 0.18 * drive.mouth.width * (1 + p.smile * 0.15), Math.max(r * 0.025, r * 0.18 * mouthOpen), r * 0.06]}>
              <sphereGeometry args={[1, 24, 12]} />
              <meshStandardMaterial color="#7A1E3E" roughness={0.6} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
};
