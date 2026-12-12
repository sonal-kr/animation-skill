/**
 * S58 · Waiting On Europe (global 32390–32654, offset 32390) — the whip lands on a pale overcast morning in Europe: a
 * paved plaza, belt stanchions in switchback lanes, and a queue of person-sized chess-piece figures (the CHAPTER FIVE
 * pieces, plain grey or flag-coloured: US, JP, KR) waiting in single file all the way to the horizon, where three
 * small factories carry plain-text tags (TRUMPF, ASML, ZEISS). A deli-style sign: NOW SERVING 48. She stands at the
 * very back of the queue with a paper ticket. Her line, "So the whole world's waiting on a few factories in Europe?":
 * she turns from the queue to us, shows the ticket, and opens her other hand toward the factories. Part 15
 * ("Pretty much.") opens on the last frame.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, AbsoluteFill } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, useCharacterDrive, springAt, springTrack } from "../../../components/hybrid-kit";
import { LEAD } from "../props/lead";
import { Grade, SVG } from "../props/cine";
import { withHands } from "../props/ik";
import { MorningSky, Factories, FactoryTag, FACTORIES, Plaza, LaneBelts, QueuePiece, ServingSign, Ticket, along, whoAt, LANES, TOTAL } from "../props/queue";
import { P14, W14, W15 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const S58_HER = { x: 1410, y: 1024, h: 600 };
/** the camera at the end of Part 14 (Part 15 continues from it) */
export const S58_CAM_END = { z: 1.12, fx: 1080, fy: 560 };

export const S58WaitingOnEurope: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P14.S58.offset;
  const L = (g: number) => g - o;
  const t = frame + 7000;

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.0, fx: 900, fy: 540 } },
    { frame: L(W14.herSo) - 26, value: { z: 1.17, fx: 1150, fy: 590 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W14.herFew) - 12, value: S58_CAM_END, preset: "TACTILE_WEIGHT" },
  ]);
  const z = cam.z * (1 + 0.003 * Math.sin(frame / 37));
  const world: React.CSSProperties = { transform: `translate(${960 - cam.fx * z}px, ${540 - cam.fy * z}px) scale(${z})`, transformOrigin: "0 0" };

  // ── the queue: figures along the path; one small shuffle forward while she waits ──
  const shuffle = 0.4 * springAt(frame, fps, "TACTILE_WEIGHT", L(W14.herWaiting) - 6);
  const items: { Z: number; node: React.ReactNode }[] = [];
  for (let i = 0, s = 2.4; s < TOTAL - 1; i++, s += 1.15 + (s > 150 ? 0.6 : 0)) {
    const q = along(s - shuffle);
    const sway = 1.2 * Math.sin(t * 0.05 + i * 1.3);
    items.push({ Z: q.Z, node: <QueuePiece key={`p${i}`} X={q.X} Z={q.Z} who={whoAt(i)} sway={sway} id={`q${i}`} /> });
  }
  LANES.forEach((Zl, i) => items.push({ Z: Zl + 0.7, node: <LaneBelts key={`b${i}`} lane={i} /> }));
  items.push({ Z: 9.6, node: <ServingSign key="sign" X={5.6} Z={9.6} value="48" blink={0.5 + 0.5 * Math.sin(t * 0.12)} /> });
  items.sort((a, b) => b.Z - a.Z);

  const tagP = (i: number) => springAt(frame, fps, "SNAPPY_POP", 8 + i * 5);

  // ── her ──
  const keys = [
    { frame: 0, pose: { lean: -2, headTilt: 3, headTurn: -0.5, brow: 0.3, browAngle: 0.1, eyeOpen: 1.0, smile: 0 } },
    { frame: L(W14.herSo) - 8, pose: { lean: -3, headTilt: -2, headTurn: -0.12, brow: 0.8, browAngle: 0.4, eyeOpen: 1.25, smile: -0.05, shrug: 0.2 } },
    { frame: L(W14.herFew) - 4, pose: { lean: -4, headTilt: 2, headTurn: -0.28, brow: 1, browAngle: 0.5, eyeOpen: 1.3, smile: -0.05, shrug: 0.45 } },
    { frame: L(W14.herEurope), pose: { lean: -3, headTilt: 7, headTurn: -0.14, brow: 1, browAngle: 0.65, eyeOpen: 1.3, smile: -0.1, shrug: 0.55 } },
    // Part 15 plays S58 on (S59): "Pretty much.": she sags a little and looks back up the queue
    { frame: L(W15.much) - 6, pose: { lean: -1, headTilt: -3, headTurn: -0.45, brow: 0.55, browAngle: -0.25, eyeOpen: 0.95, smile: -0.2, shrug: 0.1 } },
  ];
  const driven = useCharacterDrive("viewer", keys, o);
  const sm = (k: number) => k * k * (3 - 2 * k);
  const track = (pts: [number, { x: number; y: number }][]) => {
    const xs = pts.map((q) => q[0]);
    return { x: interpolate(frame, xs, pts.map((q) => q[1].x), { ...clamp, easing: sm }), y: interpolate(frame, xs, pts.map((q) => q[1].y), { ...clamp, easing: sm }) };
  };
  const H = S58_HER;
  const idle = Math.sin(frame / 38) * 2;
  // screen-right hand holds the ticket (rest → shown at chest height on "waiting")
  const handR = track([
    [0, { x: H.x + 60, y: 762 }],
    [L(W14.herWaiting) - 14, { x: H.x + 60, y: 760 }],
    [L(W14.herWaiting) + 6, { x: H.x + 84, y: 722 }],
    [L(W15.much) - 6, { x: H.x + 84, y: 722 }],
    [L(W15.muchEnd) + 10, { x: H.x + 66, y: 752 }],
  ]);
  // screen-left hand opens toward the factories on "a few factories in Europe", then settles
  const handL = track([
    [0, { x: H.x - 60, y: 762 }],
    [L(W14.herFew) - 10, { x: H.x - 60, y: 762 }],
    [L(W14.herFactories), { x: H.x - 168, y: 728 }],
    [L(W14.herEnd) - 2, { x: H.x - 160, y: 734 }],
    [L(W14.herEnd) + 16, { x: H.x - 92, y: 730 }],
  ]);
  const pose = withHands(driven.pose, H, { x: handR.x, y: handR.y + idle }, { x: handL.x, y: handL.y - idle });
  const drive = { ...driven, pose };
  const lookAt = frame < L(W14.herSo) - 8 || frame > L(W15.much) - 4 ? { x: -0.9, y: -0.05 } : { x: -0.12, y: 0 };
  const show = springAt(frame, fps, "SNAPPY_POP", L(W14.herWaiting) - 8);

  return (
    <TactileStage mode="dayBloom" baseColor="#D8D4D0" palette={{ shadow: "#4A4038", accents: ["#C99BFF", "#C8303A", "#FFD49A"] }} vignette={0.35} grain={0.05}>
      <DepthLayer depth="subject">
        <AbsoluteFill style={world}>
          <svg width={1920} height={1080} style={SVG}>
            <MorningSky t={t} />
            <Factories t={t} lit={1} />
            <Plaza />
            {items.map((it) => it.node)}
            {FACTORIES.map((f, i) => <FactoryTag key={i} f={f} p={tagP(i)} />)}
            {/* her contact shadow */}
            <ellipse cx={H.x + 20} cy={H.y} rx={110} ry={20} fill="#4A4038" opacity={0.35} />
          </svg>
          <ExperiencerCharacter id="viewer" x={H.x} y={H.y} height={H.h} look={LEAD} rim="#FFF2DA" drive={drive} lookAt={lookAt} timelineOffset={o} />
          <svg width={1920} height={1080} style={SVG}>
            <Ticket x={handR.x + 8} y={handR.y + idle - 22} rot={-8 + 6 * (1 - Math.min(1, show))} s={0.9 + 0.12 * Math.min(1.08, show)} num="97" />
          </svg>
        </AbsoluteFill>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Grade shadows="#4A4038" highlights="#FFF2DA" strength={0.2} />
      </DepthLayer>
    </TactileStage>
  );
};

