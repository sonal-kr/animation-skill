/**
 * ExperiencerCharacter.tsx — stylised male / female human, layered-SVG 2.5D rig.
 *
 * Style lock: capsule limbs, sphere joints, no outlines, 3 tonal steps (light / base / shade),
 * accent rim light from the stage, tinted AO at neck / collar / belt / cuffs, contact shadow.
 * Face = expressive eyes + brows + clean viseme mouth only.
 *
 * Behaviour comes from useCharacterDrive(): reaction poses while the narrator talks,
 * gesture springs + nods + stressed-word squash + lip-sync while THIS speaker talks.
 * Only put a character in a scene when the script needs a human experiencer.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { useStage } from "./TactileStage";
import { skin as skinTone, hair as hairTone, mergeWardrobe, rgba, shade, light, type SkinTone, type HairTone, type Wardrobe, type WardrobeColors } from "./tokens";
import { useKinetic } from "./KineticWrapper";
import { useCharacterDrive, type PoseKey, type CharacterDrive } from "./character/poses";
import { BODY, skeleton, FIGURE_HEIGHT, type Gender, type Pt } from "./character/rig";
import { multiSquash } from "./motionPhysics";

export type HairStyle = "short" | "buzz" | "curly" | "bob" | "long" | "bun" | "ponytail" | "beanie" | "bald";
export type FacialHair = "none" | "stubble" | "beard" | "mustache";

export interface CharacterLook {
  gender: Gender;
  skin: SkinTone;
  hairStyle: HairStyle;
  hairColor: HairTone;
  wardrobe: Wardrobe;
  facialHair?: FacialHair;
  glasses?: boolean;
  skirt?: boolean;
  /** override any wardrobe colour */
  colors?: Partial<WardrobeColors>;
}

export interface Jump {
  at: number;
  height: number;
  duration: number;
}

export interface ExperiencerProps {
  /** speaker id as labelled in the script (lower-case), also used for deterministic seeds */
  id: string;
  look: CharacterLook;
  /** feet position (px, 1080p frame) */
  x: number;
  y: number;
  /** figure height in px */
  height?: number;
  facing?: 1 | -1;
  reactions?: PoseKey[];
  /** eye direction −1..1 */
  lookAt?: { x: number; y: number };
  enterAt?: number;
  exitAt?: number;
  jumps?: Jump[];
  /** global-timeline offset of the enclosing Sequence (speech lookup) */
  timelineOffset?: number;
  /** rim colour, defaults to the stage's first accent */
  rim?: string;
  /** inject a precomputed drive (e.g. shared with a 3D twin) */
  drive?: CharacterDrive;
}

const MOUTH = "#7A1E3E";
const TONGUE = "#E0566E";
const PUPIL = "#1E1030";
const SCLERA = "#FFFDF6";

const Limb: React.FC<{ a: Pt; b: Pt; w: number; color: string; hi: string; ao?: boolean }> = ({ a, b, w, color, hi, ao }) => (
  <g>
    <line x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={color} strokeWidth={w} strokeLinecap="round" />
    {/* light-side highlight (key light top-left) */}
    <line x1={a.x - w * 0.2} y1={a.y - w * 0.12} x2={b.x - w * 0.2} y2={b.y - w * 0.12} stroke={hi} strokeOpacity={0.45} strokeWidth={w * 0.32} strokeLinecap="round" />
    {ao ? <circle cx={a.x} cy={a.y} r={w * 0.46} fill={shade(color, 0.07)} opacity={0.55} /> : null}
  </g>
);

function torsoPath(top: number, waist: number, bottom: number, y0: number, y1: number): string {
  const ym = (y0 + y1) / 2 + 10;
  const r = 22;
  return [
    `M ${-top + r} ${y0}`,
    `L ${top - r} ${y0}`,
    `Q ${top} ${y0} ${top} ${y0 + r}`,
    `C ${top} ${ym - 30} ${waist} ${ym - 10} ${waist} ${ym}`,
    `C ${waist} ${ym + 20} ${bottom} ${y1 - 40} ${bottom} ${y1 - r}`,
    `Q ${bottom} ${y1} ${bottom - r} ${y1}`,
    `L ${-bottom + r} ${y1}`,
    `Q ${-bottom} ${y1} ${-bottom} ${y1 - r}`,
    `C ${-bottom} ${y1 - 40} ${-waist} ${ym + 20} ${-waist} ${ym}`,
    `C ${-waist} ${ym - 10} ${-top} ${ym - 30} ${-top} ${y0 + r}`,
    `Q ${-top} ${y0} ${-top + r} ${y0}`,
    "Z",
  ].join(" ");
}

function hairLayers(style: HairStyle, r: number, color: string): { back: React.ReactNode; front: React.ReactNode } {
  const hi = light(color, 0.14);
  const streak = (
    <path d={`M ${-0.55 * r} ${-0.78 * r} Q ${-0.1 * r} ${-1.02 * r} ${0.35 * r} ${-0.86 * r}`} stroke={hi} strokeWidth={0.09 * r} strokeLinecap="round" fill="none" opacity={0.6} />
  );
  const cap = (depth: number) =>
    `M ${-1.02 * r} ${-0.05 * r} C ${-1.06 * r} ${-1.3 * r}, ${1.06 * r} ${-1.3 * r}, ${1.02 * r} ${-0.05 * r} C ${0.8 * r} ${-depth * r}, ${0.25 * r} ${-(depth + 0.22) * r}, ${-0.3 * r} ${-depth * r} C ${-0.62 * r} ${-(depth - 0.1) * r}, ${-0.9 * r} ${-0.45 * r}, ${-1.02 * r} ${-0.05 * r} Z`;
  switch (style) {
    case "bald":
      return { back: null, front: null };
    case "buzz":
      return { back: null, front: <path d={cap(0.62)} fill={color} opacity={0.85} /> };
    case "short":
      return { back: null, front: <g><path d={cap(0.52)} fill={color} />{streak}</g> };
    case "curly": {
      const blobs = Array.from({ length: 11 }, (_, i) => {
        const a = Math.PI * (1.02 + (i / 10) * 0.96);
        return <circle key={i} cx={Math.cos(a) * 0.86 * r} cy={Math.sin(a) * 0.86 * r - 0.08 * r} r={0.34 * r} fill={i % 2 ? color : shade(color, 0.05)} />;
      });
      return { back: null, front: <g>{blobs}<circle cx={0} cy={-0.95 * r} r={0.42 * r} fill={color} /></g> };
    }
    case "bob":
      return {
        back: <rect x={-1.14 * r} y={-1.05 * r} width={2.28 * r} height={2.05 * r} rx={0.9 * r} fill={shade(color, 0.06)} />,
        front: (
          <g>
            <path d={`M ${-1.08 * r} ${0.1 * r} C ${-1.15 * r} ${-1.35 * r}, ${1.15 * r} ${-1.35 * r}, ${1.08 * r} ${0.1 * r} L ${0.92 * r} ${0.1 * r} C ${0.9 * r} ${-0.3 * r}, ${0.7 * r} ${-0.42 * r}, ${0.2 * r} ${-0.42 * r} L ${-0.6 * r} ${-0.4 * r} C ${-0.9 * r} ${-0.35 * r}, ${-0.92 * r} ${-0.2 * r}, ${-0.92 * r} ${0.1 * r} Z`} fill={color} />
            {streak}
          </g>
        ),
      };
    case "long":
      return {
        back: <path d={`M ${-1.1 * r} ${-0.3 * r} C ${-1.25 * r} ${-1.4 * r}, ${1.25 * r} ${-1.4 * r}, ${1.1 * r} ${-0.3 * r} L ${1.18 * r} ${2.2 * r} Q ${1.15 * r} ${2.6 * r} ${0.75 * r} ${2.55 * r} L ${-0.75 * r} ${2.55 * r} Q ${-1.15 * r} ${2.6 * r} ${-1.18 * r} ${2.2 * r} Z`} fill={shade(color, 0.06)} />,
        front: (
          <g>
            <path d={`M ${-1.02 * r} ${0.4 * r} C ${-1.12 * r} ${-1.3 * r}, ${1.12 * r} ${-1.3 * r}, ${1.02 * r} ${0.4 * r} C ${0.95 * r} ${-0.25 * r}, ${0.55 * r} ${-0.62 * r}, ${-0.05 * r} ${-0.66 * r} C ${-0.45 * r} ${-0.5 * r}, ${-0.85 * r} ${-0.2 * r}, ${-1.02 * r} ${0.4 * r} Z`} fill={color} />
            {streak}
          </g>
        ),
      };
    case "bun":
      return {
        back: <circle cx={0} cy={-1.12 * r} r={0.44 * r} fill={shade(color, 0.05)} />,
        front: <g><path d={cap(0.6)} fill={color} />{streak}</g>,
      };
    case "ponytail":
      return {
        back: <path d={`M ${0.55 * r} ${-0.7 * r} C ${1.5 * r} ${-0.6 * r}, ${1.45 * r} ${0.8 * r}, ${1.05 * r} ${1.6 * r}`} stroke={shade(color, 0.05)} strokeWidth={0.42 * r} strokeLinecap="round" fill="none" />,
        front: <g><path d={cap(0.58)} fill={color} />{streak}</g>,
      };
    case "beanie":
      return {
        back: null,
        front: (
          <g>
            <path d={`M ${-1.05 * r} ${-0.35 * r} C ${-1.1 * r} ${-1.55 * r}, ${1.1 * r} ${-1.55 * r}, ${1.05 * r} ${-0.35 * r} Z`} fill="#2F55FF" />
            <rect x={-1.1 * r} y={-0.5 * r} width={2.2 * r} height={0.3 * r} rx={0.15 * r} fill="#1E3BFF" />
            {[-0.6, -0.2, 0.2, 0.6].map((k) => (
              <line key={k} x1={k * r} y1={-0.47 * r} x2={k * r} y2={-0.24 * r} stroke="#6FAEFF" strokeWidth={0.05 * r} strokeLinecap="round" />
            ))}
            <path d={`M ${-1.02 * r} ${-0.2 * r} q ${-0.08 * r} ${0.25 * r} ${0.12 * r} ${0.32 * r}`} stroke={color} strokeWidth={0.18 * r} strokeLinecap="round" fill="none" />
            <path d={`M ${1.02 * r} ${-0.2 * r} q ${0.08 * r} ${0.25 * r} ${-0.12 * r} ${0.32 * r}`} stroke={color} strokeWidth={0.18 * r} strokeLinecap="round" fill="none" />
          </g>
        ),
      };
  }
}

export const ExperiencerCharacter: React.FC<ExperiencerProps> = ({
  id,
  look,
  x,
  y,
  height = 520,
  facing = 1,
  reactions,
  lookAt = { x: 0.15, y: 0 },
  enterAt,
  exitAt,
  jumps = [],
  timelineOffset = 0,
  rim,
  drive: driveProp,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { palette } = useStage();
  const ownDrive = useCharacterDrive(id, reactions, timelineOffset);
  const drive = driveProp ?? ownDrive;
  const kin = useKinetic({ delay: enterAt ?? -1000, exitAt, from: { x: 0, y: 70 }, preset: "HEAVY_SLAM", ambient: false });

  // jumps: anticipation crouch → parabola → landing squash
  let lift = 0;
  let jumpCrouch = 0;
  const landings: number[] = [];
  for (const j of jumps) {
    const t = (frame - j.at) / j.duration;
    if (t >= 0 && t <= 1) lift += 4 * j.height * t * (1 - t);
    const pre = j.at - frame;
    if (pre >= 0 && pre < 6) jumpCrouch += Math.sin(((6 - pre) / 6) * Math.PI * 0.5) * 0.35;
    landings.push(j.at + j.duration);
  }
  const land = multiSquash(frame, fps, landings, 0.16);
  const sx = drive.squash.scaleX * land.scaleX;
  const sy = drive.squash.scaleY * land.scaleY;

  // breathing (continuous living motion)
  const breath = Math.sin((frame / (fps * 3.4)) * Math.PI * 2 + id.length);
  const p = { ...drive.pose, shrug: drive.pose.shrug + breath * 0.08 };
  const d = BODY[look.gender];
  const sk = skeleton(p, d, { crouch: jumpCrouch });
  const S = skinTone(look.skin);
  const W = mergeWardrobe(look.wardrobe, look.colors);
  const hc = hairTone(look.hairColor);
  const rimC = rim ?? palette.accents[0];
  const ao = palette.shadow;
  const top = W.top;
  const topHi = light(top, 0.12);
  const bottom = W.bottom;
  const g = `chr-${id}`;
  const scale = height / FIGURE_HEIGHT;
  const r = d.headR;
  const turn = p.headTurn * r * 0.16;
  const eyeOpen = Math.max(0, p.eyeOpen * (1 - drive.blink));
  const mouthOpen = Math.max(drive.mouth.open, p.jaw);
  const coat = look.wardrobe === "labCoat";
  const suit = look.wardrobe === "spaceSuit";

  const legW = d.legW;
  const shoeW = legW * 1.5;

  // mouth geometry
  const mw = 0.36 * r * drive.mouth.width * (1 + p.smile * 0.15);
  const mh = 0.36 * r * mouthOpen;
  const mouthD = `M ${-mw / 2} 0 Q 0 ${-p.smile * 0.06 * r - drive.mouth.round * mh * 0.35} ${mw / 2} 0 C ${mw / 2} ${mh * 1.15} ${-mw / 2} ${mh * 1.15} ${-mw / 2} 0 Z`;

  const hairL = hairLayers(look.hairStyle, r, hc);
  const browC = shade(hc, 0.08);

  return (
    <div style={{ position: "absolute", left: x, top: y - lift, transformOrigin: "0 0", opacity: kin.opacity, transform: kin.transform }}>
      <svg width={1} height={1} style={{ overflow: "visible", position: "absolute" }}>
        <defs>
          <linearGradient id={`${g}-torso`} x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor={topHi} />
            <stop offset="0.45" stopColor={top} />
            <stop offset="1" stopColor={shade(top, 0.1)} />
          </linearGradient>
          <radialGradient id={`${g}-head`} cx="0.36" cy="0.32" r="0.75">
            <stop offset="0" stopColor={S.light} />
            <stop offset="0.55" stopColor={S.base} />
            <stop offset="1" stopColor={S.shade} />
          </radialGradient>
          <clipPath id={`${g}-mouth`}>
            <path d={mouthD} />
          </clipPath>
        </defs>
        {/* contact shadow stays on the ground while the body lifts */}
        <ellipse cx={0} cy={lift} rx={(d.hipHalf + 70) * scale * (1 / (1 + lift / 300)) * land.scaleX} ry={18 * scale * (1 / (1 + lift / 300))} fill={rgba(ao, 0.38)} />
        <g transform={`scale(${scale * facing}, ${scale}) scale(${sx}, ${sy})`}>
          {/* legs */}
          {(
            [
              [sk.hipL, sk.kneeL, sk.footL],
              [sk.hipR, sk.kneeR, sk.footR],
            ] as const
          ).map(([h, k, f], i) => (
            <g key={i}>
              <Limb a={h} b={k} w={legW} color={bottom} hi={light(bottom, 0.1)} />
              <Limb a={k} b={{ x: f.x, y: f.y - shoeW * 0.25 }} w={legW * 0.92} color={look.skirt ? S.base : bottom} hi={look.skirt ? S.light : light(bottom, 0.1)} ao />
              <rect x={f.x - shoeW / 2 + (i ? 6 : -6)} y={f.y - shoeW * 0.42} width={shoeW} height={shoeW * 0.48} rx={shoeW * 0.24} fill={W.shoes} />
              <rect x={f.x - shoeW / 2 + (i ? 6 : -6)} y={f.y - shoeW * 0.42} width={shoeW * 0.6} height={shoeW * 0.12} rx={shoeW * 0.06} fill={light(W.shoes, 0.15)} opacity={0.7} />
            </g>
          ))}
          {/* upper body (lean about the hip) */}
          <g transform={`rotate(${sk.lean} ${sk.hip.x} ${sk.hip.y})`}>
            {/* torso */}
            {look.skirt ? (
              <path d={`M ${-d.hipHalf - 4} ${sk.hip.y - 10} L ${d.hipHalf + 4} ${sk.hip.y - 10} L ${d.hipHalf + 34} ${sk.hip.y + 110} Q 0 ${sk.hip.y + 126} ${-d.hipHalf - 34} ${sk.hip.y + 110} Z`} fill={bottom} />
            ) : (
              <rect x={-d.hipHalf - 2} y={sk.hip.y - 30} width={(d.hipHalf + 2) * 2} height={62} rx={26} fill={bottom} />
            )}
            <path d={torsoPath(d.shoulderHalf + 10, d.waistHalf + 6, d.hipHalf + 6, sk.shoulderL.y - 14, sk.hip.y + 16)} fill={coat ? W.inner ?? top : `url(#${g}-torso)`} />
            {coat ? (
              <>
                <path d={`M ${-d.shoulderHalf - 10} ${sk.shoulderL.y - 10} L -10 ${sk.shoulderL.y - 4} L -14 ${sk.hip.y + 120} Q ${-d.hipHalf - 30} ${sk.hip.y + 128} ${-d.hipHalf - 26} ${sk.hip.y + 100} Z`} fill={top} />
                <path d={`M ${d.shoulderHalf + 10} ${sk.shoulderL.y - 10} L 10 ${sk.shoulderL.y - 4} L 14 ${sk.hip.y + 120} Q ${d.hipHalf + 30} ${sk.hip.y + 128} ${d.hipHalf + 26} ${sk.hip.y + 100} Z`} fill={shade(top, 0.06)} />
                <rect x={d.shoulderHalf * 0.35} y={sk.hip.y - 70} width={26} height={8} rx={4} fill={W.accent} />
              </>
            ) : null}
            {/* belt-line AO and rim light on the shaded edge */}
            {!coat ? <rect x={-d.hipHalf - 4} y={sk.hip.y + 4} width={(d.hipHalf + 4) * 2} height={10} rx={5} fill={shade(bottom, 0.1)} opacity={0.7} /> : null}
            <path
              d={
                coat
                  ? `M ${d.shoulderHalf + 9} ${sk.shoulderL.y + 4} L ${d.hipHalf + 25} ${sk.hip.y + 98}`
                  : `M ${d.shoulderHalf + 6} ${sk.shoulderL.y + 10} C ${d.waistHalf + 10} ${sk.hip.y - 90}, ${d.waistHalf + 4} ${sk.hip.y - 40}, ${d.hipHalf + 4} ${sk.hip.y}`
              }
              stroke={rimC}
              strokeWidth={5}
              strokeLinecap="round"
              fill="none"
              opacity={0.55}
            />
            {suit ? <rect x={-30} y={sk.shoulderL.y + 40} width={60} height={46} rx={14} fill={W.inner} /> : null}
            {/* neck + collar AO */}
            <rect x={-0.2 * r} y={sk.neckTop.y - 8} width={0.4 * r} height={sk.neckBase.y - sk.neckTop.y + 16} rx={0.18 * r} fill={S.shade} />
            <ellipse cx={0} cy={sk.neckBase.y + 2} rx={0.36 * r} ry={0.12 * r} fill={shade(coat ? W.inner ?? top : top, 0.14)} opacity={0.8} />
            {/* both arms sit in front of the torso in a front view */}
            <Limb a={sk.shoulderL} b={sk.elbowL} w={d.armW + 4} color={top} hi={topHi} />
            <Limb a={sk.elbowL} b={sk.handL} w={d.armW} color={top} hi={topHi} ao />
            <circle cx={sk.handL.x} cy={sk.handL.y} r={d.handR} fill={suit ? W.inner ?? S.base : S.base} />
            {/* head */}
            <g transform={`rotate(${p.headTilt} ${sk.neckTop.x} ${sk.neckTop.y}) translate(${sk.head.x} ${sk.head.y})`}>
              {hairL.back}
              <circle cx={-0.98 * r - turn * 0.4} cy={0.06 * r} r={0.17 * r} fill={S.base} />
              <circle cx={0.98 * r - turn * 0.4} cy={0.06 * r} r={0.17 * r} fill={S.shade} />
              <ellipse cx={0} cy={0} rx={r} ry={r * 1.04} fill={`url(#${g}-head)`} />
              {/* chin AO + rim */}
              <path d={`M ${0.62 * r} ${-0.7 * r} A ${r} ${r * 1.04} 0 0 1 ${0.55 * r} ${0.85 * r}`} stroke={rimC} strokeWidth={0.07 * r} strokeLinecap="round" fill="none" opacity={0.55} />
              <g transform={`translate(${turn} 0)`}>
                {/* cheeks */}
                <ellipse cx={-0.55 * r} cy={0.28 * r} rx={0.16 * r} ry={0.1 * r} fill="#FF6F8A" opacity={0.18 + Math.max(0, p.smile) * 0.15} />
                <ellipse cx={0.55 * r} cy={0.28 * r} rx={0.16 * r} ry={0.1 * r} fill="#FF6F8A" opacity={0.18 + Math.max(0, p.smile) * 0.15} />
                {/* eyes */}
                {[-1, 1].map((side) => {
                  const ex = side * 0.36 * r;
                  const ey = -0.02 * r;
                  const ry = 0.22 * r * eyeOpen;
                  if (ry < 0.03 * r) {
                    return <path key={side} d={`M ${ex - 0.17 * r} ${ey} Q ${ex} ${ey + 0.08 * r} ${ex + 0.17 * r} ${ey}`} stroke={PUPIL} strokeWidth={0.06 * r} strokeLinecap="round" fill="none" />;
                  }
                  const pr = 0.115 * r * p.pupil;
                  const px = ex + lookAt.x * 0.07 * r + p.headTurn * 0.05 * r;
                  const py = ey + lookAt.y * 0.06 * r;
                  return (
                    <g key={side}>
                      <ellipse cx={ex} cy={ey} rx={0.19 * r} ry={ry} fill={SCLERA} />
                      <ellipse cx={px} cy={py} rx={pr} ry={Math.min(pr, ry * 0.85)} fill={PUPIL} />
                      <circle cx={px - pr * 0.35} cy={py - pr * 0.4} r={pr * 0.3} fill="#ffffff" />
                      {look.gender === "female" ? (
                        <path d={`M ${ex + side * 0.15 * r} ${ey - ry * 0.75} l ${side * 0.08 * r} ${-0.07 * r}`} stroke={PUPIL} strokeWidth={0.045 * r} strokeLinecap="round" />
                      ) : null}
                    </g>
                  );
                })}
                {/* brows — the main emotion carrier */}
                {[-1, 1].map((side) => (
                  <line
                    key={side}
                    x1={side * 0.36 * r - 0.15 * r}
                    x2={side * 0.36 * r + 0.15 * r}
                    y1={-0.4 * r - p.brow * 0.11 * r}
                    y2={-0.4 * r - p.brow * 0.11 * r}
                    stroke={browC}
                    strokeWidth={0.085 * r}
                    strokeLinecap="round"
                    transform={`rotate(${side * p.browAngle * 16} ${side * 0.36 * r} ${-0.4 * r - p.brow * 0.11 * r})`}
                  />
                ))}
                {/* nose */}
                <ellipse cx={turn * 0.4} cy={0.2 * r} rx={0.075 * r} ry={0.09 * r} fill={S.shade} opacity={0.75} />
                {/* facial hair */}
                {look.facialHair === "beard" || look.facialHair === "stubble" ? (
                  <path
                    d={`M ${-0.92 * r} ${0.05 * r} C ${-0.9 * r} ${1.05 * r}, ${0.9 * r} ${1.05 * r}, ${0.92 * r} ${0.05 * r} C ${0.7 * r} ${0.5 * r}, ${-0.7 * r} ${0.5 * r}, ${-0.92 * r} ${0.05 * r} Z`}
                    fill={hc}
                    opacity={look.facialHair === "beard" ? 1 : 0.25}
                  />
                ) : null}
                {look.facialHair === "mustache" || look.facialHair === "beard" ? (
                  <path d={`M ${-0.22 * r} ${0.36 * r} Q 0 ${0.26 * r} ${0.22 * r} ${0.36 * r}`} stroke={hc} strokeWidth={0.1 * r} strokeLinecap="round" fill="none" />
                ) : null}
                {/* mouth */}
                <g transform={`translate(0 ${0.47 * r})`}>
                  {mouthOpen > 0.04 ? (
                    <>
                      <path d={mouthD} fill={MOUTH} />
                      <g clipPath={`url(#${g}-mouth)`}>
                        {drive.mouth.teeth > 0.05 ? <rect x={-mw} y={-mh} width={mw * 2} height={mh * (1.08 + 0.3 * drive.mouth.teeth)} fill={SCLERA} /> : null}
                        <ellipse cx={0} cy={mh * 0.95} rx={mw * 0.32} ry={mh * 0.38 * Math.max(0.2, drive.mouth.tongue)} fill={TONGUE} />
                      </g>
                    </>
                  ) : (
                    <path
                      d={`M ${-mw / 2} 0 Q 0 ${p.smile * 0.16 * r} ${mw / 2} 0`}
                      stroke={look.gender === "female" ? "#A0284E" : MOUTH}
                      strokeWidth={0.07 * r}
                      strokeLinecap="round"
                      fill="none"
                    />
                  )}
                </g>
                {look.glasses ? (
                  <g fill="none" stroke={W.accent} strokeWidth={0.06 * r}>
                    <rect x={-0.62 * r} y={-0.24 * r} width={0.5 * r} height={0.42 * r} rx={0.14 * r} />
                    <rect x={0.12 * r} y={-0.24 * r} width={0.5 * r} height={0.42 * r} rx={0.14 * r} />
                    <line x1={-0.12 * r} y1={-0.06 * r} x2={0.12 * r} y2={-0.06 * r} />
                  </g>
                ) : null}
              </g>
              {hairL.front}
              {look.wardrobe === "explorer" ? (
                <g>
                  <path d={`M ${-0.95 * r} ${-0.45 * r} C ${-0.9 * r} ${-1.45 * r}, ${0.9 * r} ${-1.45 * r}, ${0.95 * r} ${-0.45 * r} Z`} fill={W.hat ?? W.accent} />
                  <rect x={-1.35 * r} y={-0.55 * r} width={2.7 * r} height={0.22 * r} rx={0.11 * r} fill={shade(W.hat ?? W.accent, 0.08)} />
                </g>
              ) : null}
              {suit ? (
                <g>
                  <circle cx={0} cy={0} r={1.42 * r} fill={rgba(W.visor ?? "#FFB596", 0.16)} stroke={W.top} strokeWidth={0.16 * r} />
                  <path d={`M ${-0.95 * r} ${-0.7 * r} A ${1.3 * r} ${1.3 * r} 0 0 1 ${-0.2 * r} ${-1.25 * r}`} stroke="#ffffff" strokeWidth={0.09 * r} strokeLinecap="round" fill="none" opacity={0.7} />
                </g>
              ) : null}
            </g>
            {/* front arm (screen-right) */}
            <Limb a={sk.shoulderR} b={sk.elbowR} w={d.armW + 4} color={coat ? shade(top, 0.06) : top} hi={topHi} />
            <Limb a={sk.elbowR} b={sk.handR} w={d.armW} color={top} hi={topHi} ao />
            <circle cx={sk.handR.x} cy={sk.handR.y} r={d.handR} fill={suit ? W.inner ?? S.base : S.base} />
            <circle cx={sk.handR.x - d.handR * 0.3} cy={sk.handR.y - d.handR * 0.3} r={d.handR * 0.4} fill={S.light} opacity={0.5} />
          </g>
        </g>
      </svg>
    </div>
  );
};
