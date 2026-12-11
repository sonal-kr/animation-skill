/**
 * S11 · Four Times for One Layer (global 6406–7255, offset 6406). The print shop at night, one pendant lamp:
 * stamp shelves, a wall clock, a job ticket "LAYER 07" with four pass boxes, a brass cost meter on her desk.
 * "But the tricks meant printing the same layer two, three, even four times": she stamps ONE sheet four times;
 * each rubber stamp prints only every fourth line, in between the last pass's lines (that is what multi-patterning
 * does), a pass box ticks and the meter adds up. "Slow": the clock races. "Expensive": the meter rolls, $$$ flag.
 * "Error-prone": push into the sheet: pass 4 landed a hair off, red rings pulse on the clashes.
 * She: "Four times for one layer? That sounds painful." (palms up, then shakes out her stamping hand).
 * Push to the sheet → zDive (S12 lands top-down on it).
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, useCharacterDrive, springAt, springTrack, breathe } from "../../../components/hybrid-kit";
import { LEAD } from "../props/lead";
import { FocusLayer } from "../props/camera";
import { Bokeh, Grade, SVG, Motes, Shaft } from "../props/cine";
import { ShopWall, JobTicket, CostMeter, RubberStamp, Forearm, SweatDrop, armPts, sheetPt, quad, SHOP, LAMP_AMBER } from "../props/printshop";
import { P3, W3 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const HER = { x: 960, y: 1600, h: 1350 };
export const PASS_COL = ["#24307A", "#1F6E7A", "#7A2A6A", "#2A6A3A"];
export const PASS_OFF = [0, 2, 1, 3];
export const N_LINES = 16;
export const ERR_SHIFT = 0.016;
/** line i (0..15) centre on the sheet, u */
export const lineU = (i: number) => 0.12 + ((i + 0.5) * 0.76) / N_LINES;
export const LINE_W = (0.76 / N_LINES) * 0.46;

const UP = { armR: 62, foreR: 158 };
const DOWN = { armR: 55, foreR: 124 };
const MID = { armR: 58, foreR: 142 };
const HOLD_L = { armL: 40, foreL: 80 };
const STAMP_S = 1.2;

export const S11FourTimes: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P3.S11.offset;
  const L = (g: number) => g - o;
  const t = frame;

  const PASS = [L(W3.printing) + 2, L(W3.two) - 3, L(W3.three) - 3, L(W3.four) - 3];
  const SET_DOWN = L(W3.errorEnd) + 4; // the stamp goes down on the desk, hands free for her line

  // ── her pose: arms scripted (stamping), face + lip-sync from the rig ──
  const armKeys: { frame: number; value: Record<string, number>; preset?: "SNAPPY_POP" | "HEAVY_SLAM" | "TACTILE_WEIGHT" }[] = [{ frame: 0, value: { ...MID, ...HOLD_L } }];
  PASS.forEach((p) => {
    armKeys.push({ frame: p - 12, value: { ...UP, ...HOLD_L }, preset: "SNAPPY_POP" });
    armKeys.push({ frame: p - 2, value: { ...DOWN, ...HOLD_L }, preset: "HEAVY_SLAM" });
    armKeys.push({ frame: p + 10, value: { ...MID, ...HOLD_L }, preset: "SNAPPY_POP" });
  });
  armKeys.push({ frame: SET_DOWN, value: { armR: 46, foreR: 96, armL: 40, foreL: 86 }, preset: "TACTILE_WEIGHT" });
  armKeys.push({ frame: L(W3.herFour) - 4, value: { armR: 64, foreR: -24, armL: 64, foreL: -24 }, preset: "SNAPPY_POP" });
  armKeys.push({ frame: L(W3.herThat) - 4, value: { armR: 48, foreR: 108, armL: 34, foreL: 118 }, preset: "TACTILE_WEIGHT" });
  const arms = springTrack(frame, fps, armKeys);
  const shake = frame > L(W3.herPainful) - 6 && frame < L(W3.herEnd) + 20 ? Math.sin(frame * 1.6) * 14 * Math.min(1, (frame - L(W3.herPainful) + 6) / 8) : 0;

  const KEYS = [
    { frame: 0, pose: { lean: 4, headTilt: 10, headTurn: 0.1, brow: -0.1, browAngle: -0.5, eyeOpen: 0.95, smile: 0.1, crouch: 0, shrug: 0.1 } },
    { frame: PASS[1], pose: { lean: 6, headTilt: 12, headTurn: 0.12, brow: -0.2, browAngle: -0.4, eyeOpen: 0.9, smile: -0.05, shrug: 0.25 } },
    { frame: PASS[3], pose: { lean: 7, headTilt: 14, headTurn: 0.15, brow: 0.2, browAngle: 0.5, eyeOpen: 0.85, smile: -0.25, shrug: 0.4 } },
    { frame: L(W3.slow) + 6, pose: { lean: 0, headTilt: -6, headTurn: 0.5, brow: 0.7, browAngle: 0.5, eyeOpen: 1.15, smile: -0.3, shrug: 0.2 } },
    { frame: L(W3.expensive) + 4, pose: { lean: 3, headTilt: 4, headTurn: 0.55, brow: 0.9, browAngle: 0.7, eyeOpen: 1.28, smile: -0.45, jaw: 0.2, shrug: 0.5 } },
    { frame: L(W3.error) + 4, pose: { lean: 6, headTilt: 14, headTurn: 0.12, brow: 0.6, browAngle: 0.8, eyeOpen: 1.2, smile: -0.5, jaw: 0.1, shrug: 0.4 } },
    { frame: L(W3.herFour) - 4, pose: { lean: -3, headTilt: -4, headTurn: -0.05, brow: 1, browAngle: 0.6, eyeOpen: 1.25, smile: -0.2, shrug: 0.7 } },
    { frame: L(W3.herThat) - 2, pose: { lean: 2, headTilt: 10, headTurn: 0.1, brow: 0.3, browAngle: 0.9, eyeOpen: 0.8, smile: -0.55, shrug: 0.3 } },
  ];
  const driven = useCharacterDrive("viewer", KEYS.map((k) => ({ frame: k.frame, pose: { ...k.pose, ...MID, ...HOLD_L } })), o);
  const pose = { ...driven.pose, ...arms, foreR: arms.foreR + shake };
  const drive = { ...driven, pose };
  const ap = armPts(pose, HER.x, HER.y, HER.h);

  // ── the sheet: which passes have printed ──
  const printed = PASS.map((p) => frame >= p);
  const fresh = PASS.map((p) => Math.max(0, 1 - (frame - p) / 24));
  const ticks = PASS.map((p) => interpolate(frame, [p + 4, p + 16], [0, 1], clamp));
  const errP = springAt(frame, fps, "HEAVY_SLAM", L(W3.error) - 2);

  // stamp: in her right hand until it is set down
  const setP = springAt(frame, fps, "TACTILE_WEIGHT", SET_DOWN);
  const inHand = { x: ap.handR.x, y: ap.handR.y + 6 };
  const rest = { x: 595, y: 822 }; // back on the ink pad
  const sp = setP > 0.01 ? { x: inHand.x + (rest.x - inHand.x) * Math.min(1, setP), y: inHand.y + (rest.y - inHand.y) * Math.min(1, setP) } : inHand;
  const stampRot = setP > 0.01 ? 0 : (pose.armR - 55) * 0.6;
  const impact = PASS.map((p) => (frame >= p - 1 && frame < p + 10 ? 1 - (frame - p + 1) / 11 : 0)).reduce((a, b) => Math.max(a, b), 0);

  // meter + clock
  const meter = PASS.reduce((v, p) => v + (frame >= p ? 1 : 0) * 2500, 0) + interpolate(frame, [L(W3.expensive) - 4, L(W3.expensive) + 40], [0, 88000], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 2) });
  const flag = springAt(frame, fps, "SNAPPY_POP", L(W3.expensive) + 4);
  const clock = 10.2 + frame / 3600 + interpolate(frame, [L(W3.slow) - 6, L(W3.slow) + 50], [0, 7], { ...clamp, easing: (x) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2) });

  // ── camera ──
  const DIVE = P3.S11.duration - P3.S11.out;
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.0, fx: 960, fy: 560 } },
    { frame: PASS[0] - 20, value: { z: 1.1, fx: 1000, fy: 720 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.slow) - 8, value: { z: 1.04, fx: 1260, fy: 470 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.expensive) - 8, value: { z: 1.12, fx: 1330, fy: 660 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.error) - 8, value: { z: 1.65, fx: 1090, fy: 975 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.herFour) - 14, value: { z: 1.12, fx: 960, fy: 560 }, preset: "TACTILE_WEIGHT" },
    { frame: DIVE - 26, value: { z: 1.5, fx: 1090, fy: 985 }, preset: "TACTILE_WEIGHT" },
  ]);
  const kick = impact * 5;
  const zoom = cam.z * (1 + 0.003 * breathe(frame, fps, 4, "s11"));
  const focus = { x: cam.fx, y: cam.fy + kick };

  const sweat = PASS.filter((p) => frame > p + 6).length + (frame > L(W3.error) ? 1 : 0);

  return (
    <TactileStage mode="dayBloom" baseColor="#2A140C" palette={{ shadow: "#1A0A08", accents: [LAMP_AMBER, "#B46BFF", "#5BE0FF"] }} vignette={0.55} grain={0.05}>
      <DepthLayer depth="farSky">
        <FocusLayer zoom={Math.pow(zoom, 0.85)} focus={focus} carry={1} p={1}>
          <ShopWall t={t} clock={clock} ticks={[]} />
          <svg width={1920} height={1080} style={SVG}>
            <JobTicket x={400} y={430} passes={ticks} err={errP} />
          </svg>
          <Shaft id="s11-lamp" x1={960} y1={150} x2={1000} y2={1000} w1={200} w2={900} color={LAMP_AMBER} opacity={0.22} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="subject">
        <FocusLayer zoom={zoom} focus={focus} carry={1} p={1}>
          <ExperiencerCharacter id="viewer" x={HER.x} y={HER.y} height={HER.h} look={LEAD} rim="#FFC77A" drive={drive} lookAt={frame > L(W3.slow) && frame < L(W3.error) ? { x: 0.8, y: frame < L(W3.expensive) ? -0.6 : 0.3 } : frame > L(W3.herFour) - 6 ? { x: 0.05, y: 0 } : { x: 0.25, y: 0.75 }} timelineOffset={o} />
          <svg width={1920} height={1080} style={SVG}>
            {Array.from({ length: Math.min(4, sweat) }, (_, k) => {
              const per = 70 + k * 13;
              const ph = ((frame + k * 23) % per) / per;
              const hx = 960 + (k % 2 ? 1 : -1) * (60 + k * 22);
              return <SweatDrop key={k} x={hx} y={300 + k * 18 + ph * 90} s={1.4} o={ph < 0.85 ? 1 : (1 - ph) / 0.15} />;
            })}
            {/* desk top (hides her below the far edge) */}
            <defs>
              <linearGradient id="s11-desk" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#7A4A22" />
                <stop offset="0.4" stopColor="#5A3216" />
                <stop offset="1" stopColor="#2A1408" />
              </linearGradient>
              <radialGradient id="s11-pool" cx="0.5" cy="0.2" r="0.6">
                <stop offset="0" stopColor={LAMP_AMBER} stopOpacity={0.45} />
                <stop offset="1" stopColor={LAMP_AMBER} stopOpacity={0} />
              </radialGradient>
            </defs>
            <path d={`M -300 ${SHOP.deskY} L 2220 ${SHOP.deskY} L 2600 1500 L -700 1500 Z`} fill="url(#s11-desk)" />
            <rect x={-300} y={SHOP.deskY - 6} width={2520} height={10} fill="#9A6A3A" />
            {Array.from({ length: 14 }, (_, i) => <line key={i} x1={-300 + i * 190} y1={SHOP.deskY} x2={-700 + i * 260} y2={1500} stroke="#2A1408" strokeWidth={2} opacity={0.35} />)}
            <path d={`M -300 ${SHOP.deskY} L 2220 ${SHOP.deskY} L 2600 1500 L -700 1500 Z`} fill="url(#s11-pool)" />
            {/* ink pad */}
            <path d="M 500 930 L 690 930 L 700 990 L 486 990 Z" fill="#2A2420" />
            <path d="M 516 936 L 676 936 L 684 976 L 506 976 Z" fill="#3A1A4A" />
            {/* the sheet */}
            <path d={quad(0, 0, 1, 1)} transform="translate(10 12)" fill="#000000" opacity={0.35} style={{ filter: "blur(8px)" }} />
            <path d={quad(0, 0, 1, 1)} fill="#F6EEDC" />
            <path d={quad(0.06, 0.08, 0.94, 0.92)} fill="none" stroke="#C8B898" strokeWidth={2} />
            {Array.from({ length: N_LINES }, (_, i) => {
              const k = PASS_OFF.indexOf(i % 4);
              if (!printed[k]) return null;
              const du = k === 3 ? ERR_SHIFT : 0;
              const u = lineU(i) + du;
              return (
                <g key={i}>
                  <path d={quad(u - LINE_W / 2, 0.15, u + LINE_W / 2, 0.85)} fill={PASS_COL[k]} opacity={0.9} />
                  {fresh[k] > 0 ? <path d={quad(u - LINE_W / 2, 0.15, u + LINE_W / 2, 0.85)} fill="#FFFFFF" opacity={0.5 * fresh[k]} /> : null}
                </g>
              );
            })}
            {/* error rings where pass 4 clashes with its neighbours */}
            {errP > 0.01
              ? [3, 7, 11, 15].map((idx, n) => {
                  const c = sheetPt(lineU(idx) + ERR_SHIFT + LINE_W * 0.4, 0.3 + n * 0.14);
                  const pulse = 1 + 0.12 * Math.sin((frame - L(W3.error)) * 0.35 + n);
                  return (
                    <g key={idx} transform={`translate(${c.x} ${c.y}) scale(${Math.min(1.1, errP) * pulse})`}>
                      <circle r={26} fill="none" stroke="#FF2A2A" strokeWidth={6} />
                      <circle r={36} fill="#FF2A2A" opacity={0.15} />
                    </g>
                  );
                })
              : null}
            {/* the stamp */}
            <g transform={`translate(${sp.x} ${sp.y})`}>
              <RubberStamp x={0} y={0} s={STAMP_S} rot={stampRot} />
            </g>
            {impact > 0 ? <ellipse cx={sheetPt(0.5, 0.5).x} cy={sheetPt(0.5, 0.55).y} rx={300 * (1.4 - impact * 0.4)} ry={60 * (1.4 - impact * 0.4)} fill="none" stroke="#FFF4D8" strokeWidth={4} opacity={0.5 * impact} /> : null}
            <CostMeter x={1620} y={880} value={meter} flag={flag} />
            {/* her forearms over the desk */}
            <Forearm a={ap.elbowL} b={ap.handL} w={ap.armW} handR={ap.handRad} />
            <Forearm a={ap.elbowR} b={ap.handR} w={ap.armW} handR={ap.handRad} />
          </svg>
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <FocusLayer zoom={Math.pow(zoom, 1.2)} focus={focus} carry={1} p={1}>
          <Bokeh seed="s11fg" n={7} colors={[LAMP_AMBER, "#FFE6B8"]} rMin={60} rMax={130} area={{ x: -100, y: 940, w: 2100, h: 200 }} opacity={0.22} blur={14} />
          <Motes seed="s11m" n={40} color="#FFE6B8" t={t} area={{ x: 300, y: 100, w: 1300, h: 900 }} size={2.2} opacity={0.4} />
        </FocusLayer>
        <Grade shadows="#1A0A14" highlights="#FFE0A8" strength={0.38} />
      </DepthLayer>
    </TactileStage>
  );
};
