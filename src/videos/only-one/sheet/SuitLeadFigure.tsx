/** The lead in her clean-room suit: rig body in white + drawn hood + gloves, sharing one pose drive. */
import React from "react";
import { ExperiencerCharacter, useCharacterDrive, type PoseKey } from "../../../components/hybrid-kit";
import { SUIT, CleanroomHood, Gloves, joints } from "../props/lead";
import { SVG } from "../props/cine";

export const SuitLeadFigure: React.FC<{ x: number; y: number; h: number; keys: PoseKey[]; lookAt?: { x: number; y: number }; facing?: 1 | -1; rim?: string; keyLight?: string; offset?: number }> = ({
  x, y, h, keys, lookAt, facing = 1, rim = "#C9A8FF", keyLight, offset = 0,
}) => {
  const drive = useCharacterDrive("viewer", keys, offset);
  const pts = joints(drive.pose, x, y, h);
  return (
    <>
      <ExperiencerCharacter id="viewer" x={x} y={y} height={h} look={SUIT} rim={rim} drive={drive} lookAt={lookAt} facing={facing} timelineOffset={offset} />
      <svg width={1920} height={1080} style={SVG}>
        <CleanroomHood head={pts.head} headR={pts.headR} tilt={pts.tilt} neck={pts.neck} keyLight={keyLight} />
        <Gloves hands={[pts.handL, pts.handR]} r={pts.headR * 0.3} />
      </svg>
    </>
  );
};
