/**
 * S63 · What We Could Become (global 39853–40717, offset 39853)
 * labViolet · her HOME LAB on Earth (night-city window) · whiteboard insert → ease out to board + wall notes → long
 * lateral dolly right past her → push into the city window.
 * "Either way, every star we cross off": red marker crosses strike four of the seven circled stars, one by one — the
 * four that turned out to be galaxies behind them (S53: G, then 1, 6, 0); the three still-warm ones stay circled.
 * "Teaches us something": three sticky notes slap onto the wall beside the board — what this hunt taught us.
 * "We're not just looking for aliens": the camera glides right; she is looking back at the board, a small proud smile.
 * "We're learning what kind of civilization is even possible": she turns to the window — the city at night, our own
 * civilization — and its lights come up a notch.
 * "And maybe, what kind we could become": chin on her hand, a dreamy smile; we push into the window where a faint
 * dotted arc of tiny gold mirrors sketches itself across the sky above the city (S19's swarm-to-build, now ours?).
 * Exit: zDive into the window sky → S64.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, Glow, POSES, springAt, springTrack, breathe, useCharacterDrive, type CharacterLook, type PoseKey, type PoseParams } from "../../../components/hybrid-kit";
import { LabWall, Chair, Radio, DeskStuff, Desk, Headphones, ThermalCam, leadPoints, LEAD_AT, CAM_REST, STARS, CIRCLED, WB } from "../props/homelab";
import { BoardIdeas } from "../props/scifi";
import { FONT } from "../props/space";
import { circlePath, SunCard } from "../props/lookback";
import { OpenLaptop } from "../props/probe";
import { LAP14 } from "./S48-ProbeLaunched";
import { P16, W16 } from "../cues";
import { LEAD } from "../lead";

const o = P16.S63.offset;
const L = (g: number) => g - o;
const BG_P = 0.85;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/** camera that centres a SUBJECT-layer point */
const C = (p: number, wx: number, wy: number) => {
  const s = Math.exp(0.9 * p);
  return { x: s * (wx - 960), y: s * (wy - 540), push: p };
};
/** camera that centres a BACKGROUND-layer point (parallax 0.85) */
const CB = (p: number, bx: number, by: number) => {
  const s = Math.exp(0.9 * p * BG_P);
  return { x: (s * (bx - 960)) / BG_P, y: (s * (by - 540)) / BG_P, push: p };
};
const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

const star = (i: number) => ({ x: WB.x + STARS[CIRCLED[i]].x * WB.w, y: WB.y + STARS[CIRCLED[i]].y * WB.h });
/** crossed off in this order: G (3), then the three more of S53 (1, 6, 0); 2, 4, 5 stay warm */
const CROSSED = [3, 1, 6, 0];
const WARM = [2, 4, 5];
const BOARD_C = { x: WB.x + WB.w / 2, y: WB.y + WB.h / 2 };
const P0 = 1.55;
const S0 = Math.exp(0.9 * P0 * BG_P);
/** S63's first frame: G's circle on the board, on screen (morph target) */
export const S63_STAR_PATH = (() => {
  const p = star(CROSSED[0]);
  return circlePath(960 + S0 * (p.x - BOARD_C.x), 540 + S0 * (p.y - BOARD_C.y), 15 * S0);
})();
export const S63_FOCUS = { x: 0.5, y: 0.5 };

const WIN = { x: 1150, y: 150, w: 400, h: 420 };
const SKY_PT = { x: 1350, y: 262 };
const NOTES = [
  { text: ["dust can", "fake a glow"], x: 700, y: 196, rot: -4, c: "#FFE36A", at: L(W16.teaches) - 4 },
  { text: ["galaxies hide", "behind stars"], x: 860, y: 236, rot: 3, c: "#7FF5EA", at: L(W16.teaches) + 12 },
  { text: ["our heat", "is tiny"], x: 726, y: 360, rot: 2, c: "#FFB0D0", at: L(W16.something) - 2 },
];
/** the dotted arc of mirrors across the window sky */
const ARC = Array.from({ length: 46 }, (_, i) => {
  const u = i / 45;
  return { x: WIN.x + 10 + u * (WIN.w - 20), y: WIN.y + 150 - Math.sin(u * Math.PI) * 96 };
});

const ARMS = { armL: 8, foreL: 26, armR: 8, foreR: 26 };
const BACK: PoseParams = { ...POSES.idle, ...ARMS, lean: -2, headTilt: 4, headTurn: -0.55, brow: 0.5, browAngle: 0.1, eyeOpen: 1.0, smile: 0.45 };
const PROUD: PoseParams = { ...BACK, lean: -4, headTilt: -4, smile: 0.7, eyeOpen: 0.85 };
const TURN: PoseParams = { ...POSES.idle, ...ARMS, lean: 4, headTilt: -8, headTurn: 0.5, brow: 0.75, browAngle: 0.25, eyeOpen: 1.12, smile: 0.35 };
const DREAM: PoseParams = { ...POSES.curious, lean: 5, headTilt: -10, headTurn: 0.45, brow: 0.6, browAngle: 0.3, eyeOpen: 0.9, smile: 0.7 };

export const S63WhatWeCouldBecome: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = (a: number, b: number, ease = Easing.inOut(Easing.quad)) => interpolate(frame, [a, b], [0, 1], { ...clamp, easing: ease });

  const keys: PoseKey[] = [
    { frame: 0, pose: BACK },
    { frame: L(W16.were) - 4, pose: PROUD },
    { frame: L(W16.learning) - 10, pose: TURN },
    { frame: L(W16.maybe4) - 8, pose: DREAM },
  ];
  const drive = useCharacterDrive("viewer", keys, o);
  const pts = leadPoints(drive.pose, LEAD_AT.x, LEAD_AT.y, LEAD_AT.h);
  const lookAt = frame < L(W16.learning) - 10 ? { x: -0.9, y: -0.55 } : { x: 0.9, y: -0.6 };

  const cam = springTrack(frame, fps, [
    { frame: 0, value: CB(P0, BOARD_C.x, BOARD_C.y) },
    { frame: L(W16.off) - 4, value: CB(0.95, 640, 330), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W16.were) - 6, value: C(0.32, 1000, 560), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W16.learning) - 4, value: C(0.5, 1180, 470), preset: "TACTILE_WEIGHT" as const },
    { frame: L(W16.kind2) - 30, value: CB(1.75, SKY_PT.x, SKY_PT.y), preset: "TACTILE_WEIGHT" as const },
  ]);

  const cityUp = prog(L(W16.civilization) - 10, L(W16.possible) + 10);
  const arc = prog(L(W16.kind2) - 10, L(W16.becomeEnd));

  return (
    <TactileStage mode="labViolet" camera={{ ...cam, roll: 0.25 * breathe(frame, fps, 7, "s63roll") }} baseColor="#1E1650" palette={{ shadow: "#120C34", accents: ["#E0303A", "#FFE36A", "#7FF5EA"] }} vignette={0.5}>
      <DepthLayer depth="background" parallax={BG_P}>
        <LabWall frame={frame} />
        <BoardIdeas rings={CIRCLED.map((_, i) => (CROSSED.includes(i) ? 1 - 0.6 * prog(L(W16.cross) - 30 + CROSSED.indexOf(i) * 16, L(W16.cross) - 16 + CROSSED.indexOf(i) * 16) : 1))} bolt={1} q={1} frame={frame} />
        <svg width={1920} height={1080} style={SVG}>
          <defs>
            <clipPath id="s63-win">
              <rect x={WIN.x} y={WIN.y} width={WIN.w} height={WIN.h} rx={28} />
            </clipPath>
            <linearGradient id="s63-city" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#FFC56A" stopOpacity={0} />
              <stop offset="1" stopColor="#FFC56A" stopOpacity={0.5} />
            </linearGradient>
          </defs>
          {/* the three still-warm stars pulse */}
          {WARM.map((i) => {
            const p = star(i);
            return <circle key={i} cx={p.x} cy={p.y} r={30 + 4 * Math.sin(frame / 9 + i)} fill="#FF9A3A" opacity={0.14} />;
          })}
          {/* red marker crosses */}
          {CROSSED.map((i, j) => {
            const p = star(i);
            const t0 = L(W16.cross) - 30 + j * 16;
            const a = prog(t0, t0 + 7, Easing.out(Easing.quad));
            const b = prog(t0 + 6, t0 + 13, Easing.out(Easing.quad));
            const R = 20;
            return (
              <g key={i} stroke="#E0303A" strokeWidth={6} strokeLinecap="round">
                {a > 0.01 ? <line x1={p.x - R} y1={p.y - R} x2={p.x - R + 2 * R * a} y2={p.y - R + 2 * R * a} /> : null}
                {b > 0.01 ? <line x1={p.x + R} y1={p.y - R} x2={p.x + R - 2 * R * b} y2={p.y - R + 2 * R * b} /> : null}
              </g>
            );
          })}
          {/* the lessons, on the wall beside the board */}
          {NOTES.map((n, i) => {
            const s = Math.min(1.08, springAt(frame, fps, "HEAVY_SLAM", n.at));
            if (s <= 0.01) return null;
            return (
              <g key={i} transform={`translate(${n.x + 80} ${n.y + 60}) rotate(${n.rot}) scale(${2 - Math.min(1, s)})`} opacity={Math.min(1, s * 2)}>
                <rect x={-84} y={-60} width={168} height={120} rx={6} fill="#120C34" opacity={0.35} transform="translate(5 7)" />
                <rect x={-84} y={-60} width={168} height={120} rx={6} fill={n.c} />
                <rect x={-84} y={-60} width={168} height={22} rx={6} fill="#FFFFFF" opacity={0.3} />
                <circle cx={0} cy={-50} r={7} fill="#E0303A" />
                {n.text.map((t, k) => (
                  <text key={k} x={0} y={-4 + k * 34} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={25} fill="#2A0E44">{t}</text>
                ))}
              </g>
            );
          })}
          <g clipPath="url(#s63-win)">
            {/* our civilization's lights come up */}
            <rect x={WIN.x} y={WIN.y + WIN.h * 0.45} width={WIN.w} height={WIN.h * 0.55} fill="url(#s63-city)" opacity={cityUp * (0.8 + 0.2 * Math.sin(frame / 13))} />
            {/* what we could become: a dotted arc of tiny mirrors sketches itself across the sky */}
            {ARC.map((q, i) => {
              const on = interpolate(arc, [i / ARC.length, (i + 3) / ARC.length], [0, 1], clamp);
              if (on <= 0.01) return null;
              const tw = 0.7 + 0.3 * Math.sin(frame / 6 + i * 1.3);
              return (
                <g key={i} opacity={on * tw}>
                  <circle cx={q.x} cy={q.y} r={9} fill="#FFE9A6" opacity={0.12} />
                  <rect x={q.x - 3.5} y={q.y - 2} width={7} height={4} rx={1.5} fill="#FFF3C8" transform={`rotate(${-30 + i * 4} ${q.x} ${q.y})`} />
                </g>
              );
            })}
          </g>
        </svg>
        <Glow x={400} y={330} radius={200} color="#FF9A3A" core="#FFE9C2" intensity={0.45} halo={2.2} />
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <Chair x={LEAD_AT.x} />
        <ExperiencerCharacter id="viewer" x={LEAD_AT.x} y={LEAD_AT.y} height={LEAD_AT.h} look={LEAD as CharacterLook} rim={frame < L(W16.learning) ? "#FFB45A" : "#FFD98A"} drive={drive} lookAt={lookAt} />
        <Headphones head={pts.head} headR={pts.headR} tilt={pts.tilt} down={1} neck={pts.neck} />
        <Desk />
        <Radio frame={frame} staticAmp={0.12} antennaTilt={70} />
        <DeskStuff frame={frame} noLaptop />
        <ThermalCam x={CAM_REST.x} y={CAM_REST.y} s={0.46} rot={-12} />
        <OpenLaptop x={LAP14.x} y={LAP14.y} id="s63lap">
          <g transform="scale(0.72)" opacity={0.75}>
            <SunCard frame={frame} ring={1} id="s63card" title={false} />
          </g>
        </OpenLaptop>
      </DepthLayer>
    </TactileStage>
  );
};
