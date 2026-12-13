/**
 * Her three late lines, all in her room (props/herRoom.tsx), each scene only as long as her line plus the push into
 * the laptop that carries us out (zDive through the screen).
 *  · S24 "So, it's just really fancy autocomplete?" → the laptop shows a phone-style keyboard with suggestion chips.
 *  · S28 "Then why does it sometimes just make things up?" → the laptop shows a confident answer with a "?" over it.
 *  · S34 "It doesn't even know how it thinks." → the laptop shows the chalkboard "carry the 1" beside the two paths.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { threePhaseEntry, rgba, shade } from "../../../components/hybrid-kit";
import { FONT } from "../../only-one/props/cine";
import { HerRoom, LAP } from "../props/herRoom";
import { PAL } from "../props/palette";
import { P7, W7 } from "../cues";

const pushKeys = (startLocal: number, endLocal: number) => [
  { frame: 0, value: { z: 1.16, x: 840, y: 500, c: 0.2 } },
  { frame: startLocal, value: { z: 1.28, x: 760, y: 470, c: 0.3 }, preset: "TACTILE_WEIGHT" as const },
  { frame: endLocal, value: { z: 2.9, x: LAP.x + LAP.w / 2, y: LAP.y + LAP.h / 2, c: 1 }, preset: "TACTILE_WEIGHT" as const },
];

export const S24FancyAutocomplete: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P7.S24.offset;
  const L = (g: number) => g - o;
  const sug = (i: number) => threePhaseEntry({ frame, fps, delay: L(W7.herFancy) - 6 + i * 5, preset: "SNAPPY_POP", from: { x: 0, y: 20 } });
  return (
    <HerRoom
      id="s24"
      offset={o}
      poses={[
        { frame: 0, pose: { lean: 4, headTilt: 6, headTurn: 0.45, brow: 0.5, browAngle: 0.2, eyeOpen: 1.0, smile: 0.2, armL: 30, foreL: 70, armR: 34, foreR: 76 } },
        { frame: L(W7.herSo) - 6, pose: { lean: -8, headTilt: 10, headTurn: 0.25, brow: 0.8, browAngle: 0.5, eyeOpen: 1.1, smile: 0.3, armL: 40, foreL: 100, armR: 40, foreR: 100, shrug: 0.5 } },
      ]}
      cam={pushKeys(L(W7.herSo) - 10, L(W7.inAWay) - 16)}
      lookAt={(f) => (f < L(W7.herSo) - 4 || f > L(W7.herEnd) ? { x: 0.9, y: 0.35 } : { x: 0.45, y: 0.05 })}
      screen={
        <g>
          <rect x={LAP.x + 40} y={LAP.y + 30} width={LAP.w - 80} height={70} rx={20} fill={rgba(PAL.ink, 0.6)} />
          <text x={LAP.x + 70} y={LAP.y + 76} fontFamily={FONT} fontWeight={900} fontSize={30} fill={PAL.white}>Why is the sky</text>
          <rect x={LAP.x + 292} y={LAP.y + 48} width={5} height={36} fill={PAL.yellow} opacity={Math.floor(frame / 18) % 2 ? 0.2 : 1} />
          {["blue", "so", "falling"].map((w, i) => {
            const e = sug(i);
            return (
              <g key={w} opacity={e.opacity} transform={`translate(${LAP.x + 110 + i * 170} ${LAP.y + 150 + e.y}) scale(${e.scale})`}>
                <rect x={-75} y={-30} width={150} height={60} rx={18} fill={i === 0 ? PAL.yellow : rgba(PAL.white, 0.15)} />
                <text y={10} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={28} fill={i === 0 ? PAL.ink : PAL.white}>{w}</text>
              </g>
            );
          })}
          {Array.from({ length: 3 }, (_, r) => Array.from({ length: 10 - r }, (_, c) => (
            <rect key={`${r}-${c}`} x={LAP.x + 40 + r * 24 + c * 49} y={LAP.y + 210 + r * 44} width={42} height={36} rx={8} fill={rgba(PAL.white, 0.12)} />
          )))}
        </g>
      }
    />
  );
};

export const S28MakeThingsUp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P7.S28.offset;
  const L = (g: number) => g - o;
  const q = threePhaseEntry({ frame, fps, delay: L(W7.herMake) - 4, preset: "HEAVY_SLAM", from: { x: 0, y: -40 } });
  return (
    <HerRoom
      id="s28"
      offset={o}
      poses={[
        { frame: 0, pose: { lean: 2, headTilt: -4, headTurn: 0.35, brow: 0.2, browAngle: -0.6, eyeOpen: 0.9, smile: -0.3, armL: 20, foreL: 80, armR: 20, foreR: 80 } },
        { frame: L(W7.herWhy) - 4, pose: { lean: -6, headTilt: 8, headTurn: 0.3, brow: 0.6, browAngle: -0.4, eyeOpen: 0.95, smile: -0.35, armL: 46, foreL: 110, armR: 46, foreR: 110, shrug: 0.5 } },
      ]}
      cam={pushKeys(4, L(W7.because2) - 14)}
      lookAt={(f) => (f < L(W7.herThen) - 4 ? { x: 0.9, y: 0.35 } : { x: 0.45, y: 0.05 })}
      screen={
        <g>
          <rect x={LAP.x + 250} y={LAP.y + 26} width={280} height={50} rx={25} fill={PAL.pink} />
          <text x={LAP.x + 390} y={LAP.y + 59} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} fill={PAL.white}>Who wrote The Glass Tides?</text>
          {["Prof. Lena Marsh wrote", "The Glass Tides in 1987.", "It won three awards."].map((l, i) => (
            <text key={i} x={LAP.x + 40} y={LAP.y + 130 + i * 44} fontFamily={FONT} fontWeight={900} fontSize={30} fill={PAL.white}>{l}</text>
          ))}
          {q.opacity > 0.01 ? (
            <g transform={`translate(${LAP.x + 440} ${LAP.y + 270 + q.y}) scale(${q.scale})`} opacity={q.opacity}>
              <circle r={50} fill={PAL.magenta} />
              <text y={26} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={76} fill={PAL.white}>?</text>
            </g>
          ) : null}
        </g>
      }
    />
  );
};

export const S34DoesntKnow: React.FC = () => {
  const o = P7.S34.offset;
  const L = (g: number) => g - o;
  return (
    <HerRoom
      id="s34"
      offset={o}
      poses={[
        { frame: 0, pose: { lean: 4, headTilt: 4, headTurn: 0.4, brow: 0.6, browAngle: 0.3, eyeOpen: 1.1, smile: 0.1, armL: 24, foreL: 80, armR: 24, foreR: 80 } },
        { frame: L(W7.herIt) - 4, pose: { lean: -10, headTilt: 12, headTurn: 0.25, brow: 0.95, browAngle: 0.5, eyeOpen: 1.3, smile: 0.15, armL: 56, foreL: 120, armR: 56, foreR: 120, shrug: 0.8 } },
      ]}
      cam={pushKeys(4, L(W7.honestly) - 16)}
      lookAt={(f) => (f < L(W7.herIt) - 4 ? { x: 0.9, y: 0.35 } : { x: 0.45, y: 0.05 })}
      screen={
        <g>
          <rect x={LAP.x + 24} y={LAP.y + 24} width={250} height={300} rx={14} fill={shade(PAL.lime, 0.75)} stroke={shade(PAL.yellow, 0.4)} strokeWidth={8} />
          {["  1", "  36", "+ 59", "——", "  95"].map((l, i) => (
            <text key={i} x={LAP.x + 70} y={LAP.y + 80 + i * 52} fontFamily={FONT} fontWeight={800} fontSize={40} fill={rgba(PAL.white, 0.9)}>{l}</text>
          ))}
          <path d={`M ${LAP.x + 330} ${LAP.y + 175} C ${LAP.x + 380} ${LAP.y + 70}, ${LAP.x + 460} ${LAP.y + 70}, ${LAP.x + 500} ${LAP.y + 175}`} stroke={PAL.sky} strokeWidth={10} fill="none" />
          <path d={`M ${LAP.x + 330} ${LAP.y + 175} C ${LAP.x + 380} ${LAP.y + 280}, ${LAP.x + 460} ${LAP.y + 280}, ${LAP.x + 500} ${LAP.y + 175}`} stroke={PAL.pink} strokeWidth={10} fill="none" />
          <circle cx={LAP.x + 500} cy={LAP.y + 175} r={26} fill={PAL.yellow} />
          <text x={LAP.x + 500} y={LAP.y + 186} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill={PAL.ink}>95</text>
        </g>
      }
    />
  );
};
