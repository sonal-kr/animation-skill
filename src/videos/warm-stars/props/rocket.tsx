/**
 * S02 rocket props.
 *  LaunchPad    — gantry tower with lights and swing-away arms, pad, billowing smoke (ground, moves with the world)
 *  FlyingRocket — ONE rocket the camera follows from lift-off to orbit (screen space): the lower stage
 *                 drops away, then the payload fairing splits and releases the folded mirror.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { springAt, rand, rgba, mix } from "../../../components/hybrid-kit";

export const PAD = { x: 1330, y: 880 };
const LEN = 400; // body length (engine exit → fairing base)
const STAGE = 190; // lower stage height

const nose = (side: -1 | 1) => {
  const w = 58 * side;
  return `M 0 ${-LEN} L ${w} ${-LEN} L ${w} ${-LEN - 60} C ${w} ${-LEN - 120}, ${20 * side} ${-LEN - 160}, 0 ${-LEN - 166} Z`;
};

/** Lower stage: engine bell, fins, bottom of the body (local origin = engine exit). */
const LowerStage: React.FC = () => (
  <g>
    <path d="M -34 0 L 34 0 L 24 -40 L -24 -40 Z" fill="#3A1E6E" />
    <path d="M -34 0 L -10 0 L -8 -40 L -24 -40 Z" fill="#6E5BD0" opacity={0.5} />
    <path d="M -55 -40 L -96 -10 Q -100 -4 -94 -2 L -55 -10 Z" fill="#B3470E" stroke="#B3470E" strokeWidth={10} strokeLinejoin="round" />
    <path d="M 55 -40 L 96 -10 Q 100 -4 94 -2 L 55 -10 Z" fill="#8A3410" stroke="#8A3410" strokeWidth={10} strokeLinejoin="round" />
    <rect x={-56} y={-STAGE} width={112} height={STAGE - 36} rx={18} fill="#F2EAD3" />
    <rect x={20} y={-STAGE} width={36} height={STAGE - 36} rx={14} fill="#D9CBA8" />
    <rect x={-44} y={-STAGE + 14} width={12} height={STAGE - 70} rx={6} fill="#FFFDF6" opacity={0.85} />
    <rect x={-56} y={-150} width={112} height={30} fill="#B3A4F5" />
    <rect x={20} y={-150} width={36} height={30} fill="#8A7BD0" />
  </g>
);

/** Upper stage + payload fairing (two halves that split apart with `split` 0..1). */
const UpperStage: React.FC<{ split: number; engine: boolean; frame: number }> = ({ split, engine, frame }) => (
  <g>
    {engine ? <rect x={-12} y={-STAGE} width={24} height={30 + 8 * Math.sin(frame * 2)} rx={12} fill={rgba("#A8FFE0", 0.85)} /> : null}
    <path d={`M -22 ${-STAGE} L 22 ${-STAGE} L 16 ${-STAGE - 22} L -16 ${-STAGE - 22} Z`} fill="#3A1E6E" />
    <rect x={-56} y={-LEN} width={112} height={LEN - STAGE - 18} rx={18} fill="#F2EAD3" />
    <rect x={20} y={-LEN} width={36} height={LEN - STAGE - 18} rx={14} fill="#D9CBA8" />
    <rect x={-44} y={-LEN + 20} width={12} height={LEN - STAGE - 60} rx={6} fill="#FFFDF6" opacity={0.85} />
    <rect x={-56} y={-LEN + 14} width={112} height={12} fill="#FFC72C" />
    {([-1, 1] as const).map((side) => (
      <g key={side} transform={`translate(${side * split * 260} ${-split * 30}) rotate(${side * split * 55} ${side * 58} ${-LEN})`} opacity={split > 0.6 ? Math.max(0, 1 - (split - 0.6) * 0.4) : 1}>
        <path d={nose(side)} fill={side < 0 ? "#FFC72C" : "#E0A030"} />
        <path d={`M ${side * 30} ${-LEN - 20} L ${side * 30} ${-LEN - 70}`} stroke={side < 0 ? "#FFF3B0" : "#F5C060"} strokeWidth={8} strokeLinecap="round" opacity={0.7} />
      </g>
    ))}
    {split < 0.02 ? <line x1={0} y1={-LEN - 4} x2={0} y2={-LEN - 160} stroke="#B3470E" strokeWidth={3} opacity={0.6} /> : null}
  </g>
);

const Flame: React.FC<{ frame: number; size: number }> = ({ frame, size }) => {
  const f = 1 + 0.12 * Math.sin(frame * 1.9) + 0.06 * Math.sin(frame * 3.7);
  return (
    <g>
      <rect x={-40 * size} y={0} width={80 * size} height={220 * size * f} rx={40 * size} fill={rgba("#FF8A1A", 0.55)} />
      <rect x={-22 * size} y={0} width={44 * size} height={130 * size * f} rx={22 * size} fill="#FFE36A" />
      <rect x={-11 * size} y={0} width={22 * size} height={70 * size * f} rx={11 * size} fill="#FFFDF6" />
    </g>
  );
};

/** Gantry tower, pad and smoke (ground layer). */
export const LaunchPad: React.FC<{ lightsAt: number; fireAt: number; shake: number }> = ({ lightsAt, fireAt, shake }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame - fireAt;
  const armsOut = springAt(frame, fps, "SNAPPY_POP", fireAt - 14);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <g transform={`translate(0 ${shake})`}>
        <rect x={1160} y={300} width={18} height={590} rx={9} fill="#2A0616" />
        <rect x={1222} y={300} width={18} height={590} rx={9} fill="#2A0616" />
        {Array.from({ length: 9 }, (_, i) => (
          <path key={i} d={`M 1169 ${320 + i * 64} L 1231 ${384 + i * 64} M 1231 ${320 + i * 64} L 1169 ${384 + i * 64}`} stroke="#2A0616" strokeWidth={7} strokeLinecap="round" />
        ))}
        <rect x={1150} y={286} width={100} height={22} rx={11} fill="#3A0A2E" />
        {[470, 640].map((y, i) => (
          <rect key={i} x={1236} y={y} width={52 * (1 - armsOut)} height={14} rx={7} fill="#3A0A2E" />
        ))}
        {Array.from({ length: 9 }, (_, i) => {
          const on = springAt(frame, fps, "SNAPPY_POP", lightsAt + i * 4);
          const y = 860 - i * 64;
          return (
            <g key={i} opacity={on}>
              <circle cx={1200} cy={y} r={14} fill={rgba("#FFB21E", 0.25)} />
              <circle cx={1200} cy={y} r={6} fill={i === 8 ? "#FF3D2A" : "#FFE36A"} />
            </g>
          );
        })}
        <rect x={1210} y={PAD.y - 6} width={250} height={30} rx={12} fill="#3A0A2E" />
        <rect x={1290} y={PAD.y - 4} width={80} height={14} rx={7} fill="#12020A" />
        {t > 0
          ? Array.from({ length: 22 }, (_, i) => {
              const age = t - i * 1.5;
              if (age < 0) return null;
              const dir = i % 2 ? 1 : -1;
              const sp = rand(`sm-v${i}`, 5, 11);
              const x = PAD.x + dir * sp * 14 * (1 - Math.exp(-age / 14)) + rand(`sm-x${i}`, -20, 20);
              const y = PAD.y - 10 - age * rand(`sm-u${i}`, 0.3, 1.1);
              const r = 30 + age * 2.2;
              const o = Math.max(0, 0.95 - age / 150);
              const hot = Math.max(0, 1 - age / 30);
              return <circle key={i} cx={x} cy={y} r={r} fill={mix(mix("#8A3A5A", "#C8607A", rand(`sm-c${i}`)), "#FFB27A", hot * 0.7)} opacity={o} />;
            })
          : null}
      </g>
    </svg>
  );
};

/**
 * The rocket, in screen space. Before the tilt it stands on the pad (moving with the ground via `groundY`)
 * and lifts off; as the camera tilts up (`tilt` 0..1) it is carried to the orbit position, where the
 * fairing centre sits at (orbitX, orbitY). Lower stage drops at `stageAt`; fairing splits at `splitAt`.
 */
export const FlyingRocket: React.FC<{ fireAt: number; tilt: number; groundY: number; orbitX: number; orbitY: number; stageAt: number; splitAt: number; shake: number }> = ({
  fireAt, tilt, groundY, orbitX, orbitY, stageAt, splitAt, shake,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame - fireAt;
  const lift = t > 6 ? -Math.pow(t - 6, 2) * 0.55 : 0;
  const rumble = t > 0 && t < 30 ? Math.sin(t * 2.3) * 2 : 0;
  const ground = { x: PAD.x + rumble, y: PAD.y - 10 + Math.max(lift, -260) + groundY * 0.12 + shake };
  const orbit = { x: orbitX, y: orbitY + LEN + 83 };
  const k = Math.min(1, Math.max(0, tilt));
  const base = { x: ground.x + (orbit.x - ground.x) * k, y: ground.y + (orbit.y - ground.y) * k };
  const drop = Math.max(0, frame - stageAt);
  const split = frame >= splitAt ? springAt(frame, fps, "SNAPPY_POP", splitAt) : 0;
  const after = Math.max(0, frame - splitAt);
  const upperY = after * after * 0.03;
  const upperFade = after > 50 ? Math.max(0, 1 - (after - 50) / 30) : 1;
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      {/* lower stage: burns, then separates and tumbles away */}
      {drop < 70 ? (
        <g transform={`translate(${base.x - drop * 0.6} ${base.y + drop * drop * 0.09 + drop * 2}) rotate(${-drop * 0.8})`} opacity={Math.max(0, 1 - drop / 70)}>
          {t > 0 && drop === 0 ? <Flame frame={frame} size={Math.min(1, t / 6) * (t > 6 ? 1.25 : 1)} /> : null}
          <LowerStage />
        </g>
      ) : null}
      <g transform={`translate(${base.x} ${base.y + upperY}) rotate(${after * 0.25})`} opacity={upperFade}>
        <UpperStage split={split} engine={drop > 4 && frame < splitAt - 6} frame={frame} />
      </g>
    </svg>
  );
};
