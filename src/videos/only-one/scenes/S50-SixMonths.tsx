/**
 * S50 · Six Months (global 28840–29380, offset 28840) — the whip lands in the customer fab's receiving bay: a long
 * glass wall onto the bright clean room, opened crates, foam and bubble wrap everywhere, a DAY ON SITE board with six
 * month chips. "Then it takes around 250 engineers about six months to put it back together": time-lapse behind the
 * glass: tiny engineers in white suits jump about while the machine's modules rise out of their crates and lock in
 * one by one (plinth → vacuum → electronics → optics → frame → light source → wafer stage → robotics); the DAY count
 * races to ~180, the month chips light; on "together" the machine's window glows. She stands buried in the crate
 * pile in front, reading a tiny booklet. Her line, "Six months… just to unpack it?": the camera pushes in on her; she
 * holds the booklet up. matchMorph(the booklet → the chessboard).
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, AbsoluteFill } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, useCharacterDrive, springAt, springTrack, ImpactBurst, rand } from "../../../components/hybrid-kit";
import { LEAD } from "../props/lead";
import { Grade, SVG, Motes } from "../props/cine";
import { Pill } from "../props/camera";
import { EuvMachine } from "../props/machine";
import { MODULES } from "../props/exploded";
import { withHands } from "../props/ik";
import { BayBack, BayGlass, DayBoard, MiniEngineer, OpenCrate, BubbleWrap, Booklet, CR_FLOOR, BAY_FLOOR } from "../props/unpack";
import { P13, W13 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const M = { x: 560, y: CR_FLOOR - 4, s: 0.55 };
const HER = { x: 1585, y: 1430, h: 1100 };
const BOOK_END = { x: 1388, y: 668 };
const CAM_END = { z: 1.6, fx: 1405, fy: 640 };
const BOOK_W = 72;
/** the booklet on screen at the end (matchMorph source) */
export const S50_BOOK_PATH = (() => {
  const w = BOOK_W * CAM_END.z, h = w * (84 / 64);
  const cx = 960 + (BOOK_END.x - CAM_END.fx) * CAM_END.z, cy = 540 + (BOOK_END.y - CAM_END.fy) * CAM_END.z;
  const x0 = cx - w / 2, y0 = cy - h / 2;
  return `M ${x0.toFixed(1)} ${y0.toFixed(1)} L ${(x0 + w).toFixed(1)} ${y0.toFixed(1)} L ${(x0 + w).toFixed(1)} ${(y0 + h).toFixed(1)} L ${x0.toFixed(1)} ${(y0 + h).toFixed(1)} Z`;
})();

const ORDER = ["plinth", "lowL", "lowR", "win", "top", "src", "whT", "whB"];
const N_ENG = 64;

export const S50SixMonths: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P13.S50.offset;
  const L = (g: number) => g - o;
  const t = frame + 900;

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.0, fx: 960, fy: 520 } },
    { frame: L(W13.n250b) - 12, value: { z: 1.12, fx: 920, fy: 470 } },
    { frame: L(W13.put) - 14, value: { z: 1.0, fx: 960, fy: 500 } },
    { frame: L(W13.herSix) - 26, value: { z: 1.48, fx: 1420, fy: 630 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W13.herUnpack) - 12, value: CAM_END },
  ]);
  const breath = interpolate(frame, [400, 470], [0.003, 0], clamp);
  const z = cam.z * (1 + breath * Math.sin(frame / 37));
  const world: React.CSSProperties = { transform: `translate(${960 - cam.fx * z}px, ${540 - cam.fy * z}px) scale(${z})`, transformOrigin: "0 0" };
  const toScreen = (p: { x: number; y: number }) => ({ x: 960 + (p.x - cam.fx) * z, y: 540 + (p.y - cam.fy) * z });

  // ── time-lapse ──
  const TL0 = 8, TL1 = L(W13.together);
  const day = interpolate(frame, [TL0, TL1], [1, 182], clamp);
  const months = Math.min(6, Math.ceil(day / 30.4));
  const done = frame >= TL1;
  const doneP = springAt(frame, fps, "SNAPPY_POP", TL1);
  const lands = ORDER.map((_, i) => 20 + i * 32);
  const step = Math.floor(frame / 4);

  const engineers = Array.from({ length: N_ENG }, (_, i) => {
    const seed = done ? `fin${i}` : `e${i}-${step}`;
    const onTop = i < 8 && frame >= lands[4] + 10;
    const x = done ? 380 + (i / N_ENG) * 1180 : onTop ? M.x + 230 + rand(`${seed}x`) * 420 : 360 + rand(`${seed}x`) * 1240;
    const y = onTop && !done ? M.y - 0.55 * 660 + 4 : CR_FLOOR + 6 + (done ? (i % 3) * 10 : rand(`${seed}y`) * 46);
    const h = 30 + (y - CR_FLOOR) * 0.25 + (onTop ? 0 : 6);
    return { x, y, h, face: rand(`${seed}f`) > 0.5 ? 1 : -1, arm: done ? 0.4 + 0.6 * doneP * (i % 2) : rand(`${seed}a`), tone: i % 3 === 0 ? 1 : 0 };
  });
  const crewIn = interpolate(frame, [0, 16], [0, 1], clamp);

  // ── her ──
  const keys = [
    { frame: 0, pose: { lean: 7, headTilt: 16, headTurn: -0.45, brow: 0.7, browAngle: 0.4, eyeOpen: 1.0, smile: 0.05, shrug: 0.1 } },
    { frame: L(W13.engineers) - 10, pose: { lean: 2, headTilt: -6, headTurn: -0.55, brow: 0.9, browAngle: 0.2, eyeOpen: 1.3, smile: 0.1, shrug: 0 } },
    { frame: L(W13.together) - 6, pose: { lean: 0, headTilt: 2, headTurn: -0.5, brow: 1, browAngle: 0.35, eyeOpen: 1.35, smile: -0.05, shrug: 0.2 } },
    { frame: L(W13.herSix) - 8, pose: { lean: -3, headTilt: -4, headTurn: -0.12, brow: 1, browAngle: 0.55, eyeOpen: 1.38, smile: -0.1, jaw: 0.15, shrug: 0.45 } },
    { frame: L(W13.herUnpack) - 6, pose: { lean: -5, headTilt: 8, headTurn: -0.08, brow: 1, browAngle: 0.65, eyeOpen: 1.3, smile: 0.15, shrug: 0.6 } },
  ];
  const driven = useCharacterDrive("viewer", keys, o);
  const lerpKeys = (pts: [number, { x: number; y: number }][]) => {
    const xs = pts.map((p) => p[0]);
    return { x: interpolate(frame, xs, pts.map((p) => p[1].x), { ...clamp, easing: (k) => k * k * (3 - 2 * k) }), y: interpolate(frame, xs, pts.map((p) => p[1].y), { ...clamp, easing: (k) => k * k * (3 - 2 * k) }) };
  };
  const book = lerpKeys([
    [0, { x: 1400, y: 742 }],
    [L(W13.engineers) - 10, { x: 1404, y: 750 }],
    [L(W13.herSix) - 14, { x: 1396, y: 740 }],
    [L(W13.herSix) + 6, { x: 1384, y: 684 }],
    [L(W13.herUnpack) - 4, { x: 1380, y: 676 }],
    [L(W13.herIt) - 4, BOOK_END],
  ]);
  // a slow, small waggle of the booklet on "just to unpack it" (no fast shaking)
  const wagK = interpolate(frame, [L(W13.herJust) - 4, L(W13.herJust) + 8, L(W13.herIt) - 16, L(W13.herIt) - 4], [0, 1, 1, 0], clamp);
  const shake = wagK * Math.sin((frame - L(W13.herJust)) * 0.2) * 7;
  const bk = { x: book.x + shake, y: book.y };
  const handR = lerpKeys([
    // resting on the crate in front of her, an open-palm lift on "just", back to the crate
    [0, { x: 1790, y: 814 }],
    [L(W13.herJust) - 10, { x: 1792, y: 812 }],
    [L(W13.herJust) + 6, { x: 1828, y: 764 }],
    [L(W13.herIt) - 2, { x: 1822, y: 772 }],
    [L(W13.herIt) + 22, { x: 1796, y: 812 }],
  ]);
  const pose = withHands(driven.pose, HER, handR, { x: bk.x + 4, y: bk.y + 36 });
  const drive = { ...driven, pose };
  const lookAt = frame < L(W13.engineers) - 10 ? { x: -0.7, y: 0.75 } : frame < L(W13.herSix) - 8 ? { x: -0.85, y: -0.15 } : { x: -0.12, y: 0.02 };
  const rot = interpolate(frame, [0, L(W13.herSix), L(W13.herIt)], [-10, -4, 0], clamp);
  const bookGlow = interpolate(frame, [P13.S50.duration - 40, P13.S50.duration - 20], [0, 1], clamp);

  return (
    <TactileStage mode="labViolet" baseColor="#1A2236" palette={{ shadow: "#0A0E1A", accents: ["#5BE0FF", "#FFD9A0", "#B46BFF"] }} vignette={0.45} grain={0.05}>
      <DepthLayer depth="subject">
        <AbsoluteFill style={world}>
          <svg width={1920} height={1080} style={SVG}>
            <BayBack t={t} />
            {/* the clean room: crates on its floor, the machine rebuilt module by module, the crew */}
            {[{ x: 260, w: 120 }, { x: 1640, w: 140 }].map((c, i) => <OpenCrate key={i} x={c.x} y={CR_FLOOR + 30} w={c.w} h={c.w * 0.6} lid={0} seed={`cr${i}`} />)}
            {ORDER.map((id, i) => {
              const m = MODULES.find((q) => q.id === id)!;
              const k = springAt(frame, fps, "HEAVY_SLAM", lands[i] - 18);
              if (k <= 0.001) return null;
              const dx = m.off.x * 1.3 * (1 - k), dy = (260 + Math.abs(m.off.y)) * (1 - k);
              return (
                <g key={id} transform={`translate(${dx} ${dy})`} opacity={Math.min(1, k * 3)}>
                  <defs>
                    <clipPath id={`s50-${id}`}>
                      <rect x={M.x + m.x0 * M.s} y={M.y + m.y0 * M.s} width={(m.x1 - m.x0) * M.s} height={(m.y1 - m.y0) * M.s} />
                    </clipPath>
                  </defs>
                  <g clipPath={`url(#s50-${id})`}>
                    <EuvMachine x={M.x} y={M.y} s={M.s} t={t} glow={done ? 0.4 + 0.6 * doneP : 0} pipes={false} id={`s50${id}`} keyLight="#FFFFFF" ambient="#9AB0D8" />
                  </g>
                </g>
              );
            })}
            <g opacity={crewIn}>
              {engineers.map((e, i) => <MiniEngineer key={i} {...e} />)}
            </g>
            <BayGlass />
            <DayBoard x={960} y={18} day={day} months={months} hot={done ? 1 : 0} />
            {/* the bay floor mess, left */}
            <OpenCrate x={240} y={BAY_FLOOR + 150} w={300} h={170} seed="b1" />
            <OpenCrate x={620} y={BAY_FLOOR + 210} w={240} h={130} lid={0} seed="b2" />
            <BubbleWrap id="w1" d={`M 40 ${BAY_FLOOR + 210} C 160 ${BAY_FLOOR + 120} 360 ${BAY_FLOOR + 140} 470 ${BAY_FLOOR + 230} L 420 ${BAY_FLOOR + 300} C 300 ${BAY_FLOOR + 240} 140 ${BAY_FLOOR + 250} 60 ${BAY_FLOOR + 300} Z`} />
            <Motes seed="s50m" n={24} color="#E6F0FF" t={t} area={{ x: 100, y: 160, w: 1700, h: 540 }} size={2} opacity={0.3} />
          </svg>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <ImpactBurst key={i} at={lands[i]} x={M.x + ((MODULES.find((q) => q.id === ORDER[i])!.x0 + MODULES.find((q) => q.id === ORDER[i])!.x1) / 2) * M.s} y={M.y - 20} color="#BFE8FF" radius={150} flatten={0.4} particles={4} seed={`s50l${i}`} />
          ))}
          <ImpactBurst at={TL1} x={M.x + 750 * M.s} y={M.y - 380 * M.s} color="#C99BFF" radius={420} flatten={0.6} particles={10} seed="s50done" />
          {/* her, buried in the crate pile */}
          <ExperiencerCharacter id="viewer" x={HER.x} y={HER.y} height={HER.h} look={LEAD} rim="#7FD8FF" drive={drive} lookAt={lookAt} timelineOffset={o} />
          <svg width={1920} height={1080} style={SVG}>
            <Booklet x={bk.x} y={bk.y} w={BOOK_W} rot={rot} glow={bookGlow} />
            {/* the pile in front of her */}
            <OpenCrate x={1440} y={1000} w={330} h={190} lid={0} seed="h1" />
            <OpenCrate x={1800} y={1010} w={300} h={210} seed="h2" />
            <OpenCrate x={1620} y={1090} w={360} h={170} lid={0} seed="h3" />
            <BubbleWrap id="w2" d="M 1300 880 C 1420 820 1560 850 1640 900 C 1720 870 1840 860 1960 900 L 1960 1000 C 1820 960 1700 990 1620 1010 C 1520 960 1400 950 1290 990 Z" />
            <BubbleWrap id="w3" d="M 1500 1040 C 1600 990 1760 1000 1900 1050 L 1900 1120 L 1480 1120 Z" o={0.9} />
          </svg>
        </AbsoluteFill>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Pill frame={frame} fps={fps} at={L(W13.n250b) - 4} out={L(W13.six) - 8} x={toScreen({ x: 960, y: 230 }).x} y={toScreen({ x: 960, y: 230 }).y} color="#DFF4FF" bg="rgba(10,16,30,0.88)" size={46}>
          ≈ 250 engineers
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W13.six) - 4} out={L(W13.herSix) - 20} x={toScreen({ x: 960, y: 230 }).x} y={toScreen({ x: 960, y: 230 }).y} color="#DFF4FF" bg="rgba(10,16,30,0.88)" size={46}>
          ≈ 6 months to rebuild
        </Pill>
        <Grade shadows="#0E1630" highlights="#FFF0D8" strength={0.2} />
      </DepthLayer>
    </TactileStage>
  );
};
