/**
 * S32 · A Third Lost (global 19238–19528, offset 19238) — Part 9 opens on S31's last frame: the endless mirror,
 * her small at centre-right (fly-back 0.58), magnifier in hand. "Even so," the pill drops away and a violet beam
 * falls out of the sky and strikes the mirror in front of her (impact: flash, ripples, she flinches). "each bounce":
 * it leaves again, up and to the right, visibly thinner and dimmer. "loses about a third of the light": the third
 * it left behind soaks into the mirror as a warm glow; chips 100 % → ≈ 67 %, −⅓. Even the flattest mirror ever
 * made keeps some light. On "the light" the camera lifts along the outgoing beam and whips after it (left: the
 * world slides left as we chase the beam right) into S33.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ContactShadow, springAt, useCharacterDrive, type PoseKey } from "../../../components/hybrid-kit";
import { FocusLayer, Pill } from "../props/camera";
import { Grade, SVG, Motes, Flare } from "../props/cine";
import { Loupe } from "../props/absorb";
import { joints } from "../props/lead";
import { MirrorPlain, HORIZON } from "../props/germany";
import { SuitLeadFigure } from "../sheet/SuitLeadFigure";
import { Beam, LossGlow, VIOLET } from "../props/lightroad";
import { P8, P9, W9 } from "../cues";

/** S31's wide-shot geometry (her, the lens, the fly-back) */
const HER = { x: 1120, y: 930, h: 460 };
const LENS_R = 62;
const PB = { x: HER.x, y: 640 };
const PBZ = 0.58;
/** the beam (screen at camera 1): in from the upper left, hits the mirror in front of her, leaves up-right */
const SRC = { x: -80, y: 40 };
const HIT = { x: 640, y: 880 };
const OUT = { x: 1600, y: -80 };

export const S32AThirdLost: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P9.S32.offset;
  const L = (g: number) => g - o;
  const t = frame + 1200 + P8.S31.duration;

  // her: from S31's last pose → flinch at the strike → follows the beam out, a little worried
  const strike = L(W9.even) + 22;
  const keys: PoseKey[] = [
    { frame: -60, pose: { lean: 3, headTilt: -4, headTurn: 0.25, brow: 0.9, browAngle: 0.1, eyeOpen: 1.2, smile: 0.85, stance: 12, armL: 36, foreL: 40, armR: 60, foreR: 20 } },
    { frame: strike + 2, pose: { lean: -7, headTilt: 8, headTurn: -0.35, brow: 1.1, browAngle: 0.35, eyeOpen: 1.32, smile: 0.05, jaw: 0.2, stance: 14, armL: 40, foreL: 44, armR: 26, foreR: 70 } },
    { frame: L(W9.loses), pose: { lean: -3, headTilt: 10, headTurn: -0.3, brow: 0.7, browAngle: 0.5, eyeOpen: 1.1, smile: -0.15, jaw: 0.05, stance: 12, armL: 38, foreL: 42, armR: 14, foreR: 34 } },
    { frame: L(W9.light) - 10, pose: { lean: 2, headTilt: -12, headTurn: 0.3, brow: 0.8, browAngle: 0.3, eyeOpen: 1.15, smile: 0.0, stance: 12, armL: 38, foreL: 42, armR: 14, foreR: 34 } },
  ];
  const drive = useCharacterDrive("viewer", keys, o);
  const pts = joints(drive.pose, HER.x, HER.y, HER.h);
  const hand = pts.handL;
  const lens = { x: hand.x - 2.4 * LENS_R * 0.79, y: hand.y - 2.4 * LENS_R * 0.62 };
  const lookAt = frame < strike ? { x: 0.5, y: -0.1 } : frame < L(W9.light) - 10 ? { x: -0.8, y: 0.6 } : { x: 0.5, y: -0.8 };

  // the beam
  const inP = springAt(frame, fps, "HEAVY_SLAM", L(W9.even) + 6);
  const inReveal = Math.min(1, inP * 1.0);
  const hitAt = strike;
  const outReveal = Math.min(1, springAt(frame, fps, "TACTILE_WEIGHT", L(W9.bounce) - 10));
  const flash = frame >= hitAt ? Math.exp(-(frame - hitAt) / 9) : 0;
  const loss = springAt(frame, fps, "TACTILE_WEIGHT", L(W9.loses) - 6);
  const ripple = (k: number) => {
    const s = frame - hitAt - k * 5;
    if (s < 0) return null;
    const r = s * 9;
    const op = Math.max(0, 1 - s / 70);
    return <ellipse key={k} cx={HIT.x} cy={HIT.y} rx={r} ry={r * 0.16} fill="none" stroke={k === 0 ? "#FFFFFF" : VIOLET} strokeWidth={4 - k} opacity={op * 0.8} />;
  };

  // camera: settle push toward the strike, then lift along the outgoing beam
  const push = springAt(frame, fps, "TACTILE_WEIGHT", strike - 6);
  const lift = springAt(frame, fps, "TACTILE_WEIGHT", L(W9.light) - 8);
  const zoom = 1 + 0.12 * push + 0.06 * lift;
  const focus = { x: interpolate(lift, [0, 1], [HIT.x, 1000]), y: interpolate(lift, [0, 1], [HIT.y, 640]) };
  const carry = 0.18 * push + 0.12 * lift;
  const shake = frame >= hitAt && frame < hitAt + 14 ? Math.sin((frame - hitAt) * 2.4) * 6 * Math.exp(-(frame - hitAt) / 5) : 0;

  const herLayer = (
    <>
      <ContactShadow x={HER.x} y={HER.y} width={200} color="#1A3A70" opacity={0.3} />
      <SuitLeadFigure x={HER.x} y={HER.y} h={HER.h} keys={keys} lookAt={lookAt} facing={1} rim="#B46BFF" keyLight="#FFFFFF" offset={o} />
      <svg width={1920} height={1080} style={SVG}>
        <Loupe id="s32l" x={lens.x} y={lens.y} R={LENS_R} lift={0.4} />
      </svg>
    </>
  );

  return (
    <TactileStage mode="dayBloom" baseColor="#8CC0F0" palette={{ shadow: "#1A3A70", accents: ["#B46BFF", "#FFE36A", "#FFFFFF"] }} vignette={0.35} grain={0.04}>
      <DepthLayer depth="subject">
        <FocusLayer zoom={zoom} focus={focus} carry={carry}>
          <AbsoluteFill style={{ transform: `translateY(${shake}px)` }}>
            {/* the plain grows with the push so its edges never show (identical to S31 at frame 0) */}
            <AbsoluteFill style={{ transform: `scale(${1 + 0.35 * push + 0.1 * lift})`, transformOrigin: `960px ${HORIZON}px` }}>
              <MirrorPlain t={t} horizon={HORIZON} />
            </AbsoluteFill>
            <FocusLayer zoom={PBZ} focus={PB} p={1}>
              <AbsoluteFill style={{ transform: `translateY(${2 * HER.y}px) scaleY(-1)`, transformOrigin: "0 0", opacity: 0.38 }}>{herLayer}</AbsoluteFill>
              {herLayer}
            </FocusLayer>
            <svg width={1920} height={1080} style={SVG}>
              {/* the third it keeps: soaking into the mirror */}
              <LossGlow x={HIT.x} y={HIT.y + 6} rx={360} ry={74} p={loss * 0.8} id="s32loss" t={frame} normal />
              <LossGlow x={HIT.x} y={HIT.y + 6} rx={300} ry={60} p={loss} id="s32loss2" t={frame} />
              <LossGlow x={HIT.x} y={HIT.y + 4} rx={90} ry={22} p={flash * 2 + loss * 0.6} id="s32core" t={frame} />
              {[0, 1, 2].map(ripple)}
              <Beam a={SRC} b={HIT} I={1} reveal={inReveal} id="s32in" />
              <Beam a={HIT} b={OUT} I={0.45} reveal={outReveal} id="s32out" minW={4} o={0.85} />
            </svg>
            {flash > 0.02 ? <Flare x={HIT.x} y={HIT.y} color={VIOLET} size={1.4} streak={1100} opacity={Math.min(1, flash * 1.4)} /> : null}
          </AbsoluteFill>
        </FocusLayer>
        <Motes seed="s32" n={20} color="#FFFFFF" t={t} area={{ x: 0, y: 100, w: 1920, h: 700 }} size={2} opacity={0.35} />
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Pill frame={frame} fps={fps} at={-200} out={L(W9.even) - 6} x={960} y={96} color="#FFE36A" bg="rgba(10,20,50,0.85)" size={48}>
          1 mm over ≈ 870 km
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W9.each) - 8} x={170} y={580} color="#FFFFFF" bg="rgba(40,16,90,0.85)" size={50}>
          100 %
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W9.loses) + 6} x={1500} y={300} color="#E9C4FF" bg="rgba(40,16,90,0.85)" size={50}>
          ≈ 67 %
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W9.third) - 6} x={HIT.x + 40} y={1000} color="#FFC48A" bg="rgba(60,20,30,0.85)" size={56}>
          − ⅓ lost
        </Pill>
        <Grade shadows="#1A3A70" highlights="#FFFFFF" strength={0.18} />
      </DepthLayer>
    </TactileStage>
  );
};

