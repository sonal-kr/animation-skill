/**
 * S42 · Twenty-Two Years (global 25234–25769, offset 25234) — Part 11's last scene, her apartment at night (S04's
 * set: rainy window, lamp, the desk globe with its single pin). The matchMorph lands on a new phone's box lid.
 * "The first phone with EUV-made chips arrived in 2019": the lid lifts, the phone rises on its insert, an x-ray
 * scan finds its chip glowing violet (EUV-made chips); the flip YEAR calendar beside it runs on from the summit's
 * 2013 to 2019. Her line: "Twenty-two years?": the calendar riffles back to 1997 and counts all the way up again,
 * 22 flips (1997 → 2019 · 22 years). "For one machine?": the camera eases right, the globe's lone pin flares.
 * Part 12 ("And the bill was so big that in 2012…") can riffle this calendar back to 2012.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, useCharacterDrive, springAt, springTrack, ImpactBurst } from "../../../components/hybrid-kit";
import { LEAD } from "../props/lead";
import { WorldGlobe, GlobePin, PLACES, pinHead } from "../props/globe";
import { ApartmentWall, Desk, GlobeStand, DESK_Y } from "../props/apartment";
import { Pill } from "../props/camera";
import { Grade, Shaft, SVG, Motes } from "../props/cine";
import { Phone, CHIP_LOCAL } from "../props/street";
import { PhoneBoxBack, PhoneBoxFront, PhoneBoxLid, FlipCalendar, lidOutline } from "../props/desk2019";
import { P11, W11, W12 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const BX = 1000, BY = DESK_Y + 40;
export const CAL = { x: 1330, y: DESK_Y + 34 };
/** S43: where the camera settles on the calendar (2012) */
export const CAL_CAM = { z: 2.5, fx: 1330, fy: 760 };
const G = { x: 1660, y: 560, r: 140, lat0: 34, lon: 725 };
const HER = { x: 470, y: 1500, h: 1250 };
const PH_S = 1.15;
const CAM0 = { z: 2.3, fx: BX, fy: BY - 112 };
/** the lid outline on screen at frame 0 (matchMorph target) */
export const S42_LID_PATH = (() => {
  const pts = lidOutline(BX, BY).map((p) => ({ x: 960 + (p.x - CAM0.fx) * CAM0.z, y: 540 + (p.y - CAM0.fy) * CAM0.z }));
  return `M ${pts.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" L ")} Z`;
})();

/** `tail`: S43 plays this scene on past its end; from local frame `tail` the calendar riffles back to 2012. */
export const S42TwentyTwoYears: React.FC<{ tail?: number }> = ({ tail }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P11.S42.offset;
  const L = (g: number) => g - o;
  const t = frame + 600;

  // ── camera ──
  const cam = springTrack(frame, fps, [
    { frame: 0, value: CAM0 },
    { frame: L(W11.the) - 6, value: { z: 1.7, fx: BX + 20, fy: BY - 190 } },
    { frame: L(W11.euvMade) - 16, value: { z: 2.0, fx: BX + 110, fy: BY - 230 } },
    { frame: L(W11.y2019) - 34, value: { z: 1.08, fx: 1050, fy: 560 } },
    { frame: L(W11.herTwentyTwo) - 22, value: { z: 1.28, fx: 900, fy: 540 } },
    { frame: L(W11.herFor) - 8, value: { z: 1.12, fx: 1070, fy: 545 } },
    ...(tail !== undefined
      ? [
          { frame: tail + 16, value: { z: 1.45, fx: 1150, fy: 640 } },
          { frame: L(W12.y2012) - 44, value: CAL_CAM },
        ]
      : []),
  ]);
  const z = cam.z * (1 + 0.003 * Math.sin(frame / 41));
  const world: React.CSSProperties = { transform: `translate(${960 - cam.fx * z}px, ${540 - cam.fy * z}px) scale(${z})`, transformOrigin: "0 0" };
  const toScreen = (p: { x: number; y: number }) => ({ x: 960 + (p.x - cam.fx) * z, y: 540 + (p.y - cam.fy) * z });

  // ── the box + phone ──
  const lid = springAt(frame, fps, "TACTILE_WEIGHT", L(W11.the) - 2);
  const rise = springAt(frame, fps, "HEAVY_SLAM", L(W11.phone) - 14);
  const phoneY = BY - 40 - 150 * rise;
  const xray = interpolate(frame, [L(W11.euvMade) - 8, L(W11.euvMade) + 34], [0, 1], clamp);
  const chipGlow = springAt(frame, fps, "SNAPPY_POP", L(W11.euvMade) + 26);
  const chip = { x: BX + CHIP_LOCAL.x * PH_S, y: phoneY + CHIP_LOCAL.y * PH_S };

  // ── the calendar ──
  const value = (() => {
    if (tail !== undefined && frame >= L(W12.y2012) - 36) return interpolate(frame, [L(W12.y2012) - 36, L(W12.y2012) + 2], [2019, 2012], { ...clamp, easing: (x) => 1 - Math.pow(1 - x, 2.2) });
    if (frame < L(W11.y2019) - 26) return 2013;
    if (frame < L(W11.herTwentyTwo) - 30) return interpolate(frame, [L(W11.y2019) - 26, L(W11.y2019) + 4], [2013, 2019], { ...clamp, easing: (x) => 1 - (1 - x) * (1 - x) });
    if (frame < L(W11.herTwentyTwo) - 4) return interpolate(frame, [L(W11.herTwentyTwo) - 30, L(W11.herTwentyTwo) - 8], [2019, 1997], clamp);
    return interpolate(frame, [L(W11.herTwentyTwo) - 4, L(W11.herYearsEnd) + 8], [1997, 2019], { ...clamp, easing: (x) => Math.pow(x, 0.85) });
  })();
  const calHi = Math.max(
    interpolate(frame, [L(W11.y2019) - 6, L(W11.y2019) + 6, L(W11.y2019) + 40], [0, 1, 0.3], clamp),
    tail !== undefined ? interpolate(frame, [L(W12.y2012) - 2, L(W12.y2012) + 8, L(W12.y2012End) + 20], [0, 1, 0.6], clamp) : 0,
  );
  const spanP = springAt(frame, fps, "SNAPPY_POP", L(W11.herYearsEnd) + 8);

  // ── globe pin ──
  const pinFlare = springAt(frame, fps, "SNAPPY_POP", L(W11.herOne) - 4);
  const lon0 = G.lon + 2 * Math.sin(frame / 60);
  const head = pinHead(G.x, G.y, G.r, lon0, G.lat0, PLACES.veldhoven, 1.1);

  // ── her ──
  const drive = useCharacterDrive("viewer", [
    { frame: 0, pose: { lean: 6, headTilt: 8, headTurn: 0.45, brow: 0.5, browAngle: 0.15, eyeOpen: 1.08, smile: 0.25, armL: 12, foreL: 30, armR: 22, foreR: 50 } },
    { frame: L(W11.euvMade) - 10, pose: { lean: 9, headTilt: 10, headTurn: 0.5, brow: 0.8, browAngle: 0.3, eyeOpen: 1.2, smile: 0.45, armL: 12, foreL: 40, armR: 26, foreR: 70 } },
    { frame: L(W11.y2019) - 8, pose: { lean: 4, headTilt: 4, headTurn: 0.55, brow: 0.7, browAngle: 0.25, eyeOpen: 1.15, smile: 0.3, armL: 12, foreL: 30, armR: 20, foreR: 50 } },
    { frame: L(W11.herTwentyTwo) - 8, pose: { lean: -4, headTilt: -4, headTurn: 0.3, brow: 1, browAngle: 0.5, eyeOpen: 1.38, smile: -0.05, jaw: 0.2, armL: 24, foreL: 110, armR: 24, foreR: 110, shrug: 0.4 } },
    { frame: L(W11.herFor) - 6, pose: { lean: 3, headTilt: 10, headTurn: 0.35, brow: 0.9, browAngle: 0.45, eyeOpen: 1.25, smile: 0.1, armL: 20, foreL: 60, armR: 30, foreR: 80, shrug: 0.6 } },
    ...(tail !== undefined
      ? [{ frame: tail + 30, pose: { lean: 7, headTilt: 6, headTurn: 0.55, brow: 0.75, browAngle: 0.3, eyeOpen: 1.15, smile: 0.15, armL: 14, foreL: 40, armR: 22, foreR: 55 } }]
      : []),
  ], o);
  const lookAt = tail !== undefined && frame >= tail + 20 ? { x: 0.92, y: 0.2 } : frame < L(W11.y2019) - 10 ? { x: 0.75, y: 0.35 } : frame < L(W11.herTwentyTwo) - 8 ? { x: 0.9, y: 0.15 } : frame < L(W11.herFor) - 6 ? { x: 0.25, y: 0 } : { x: 0.6, y: 0.05 };

  return (
    <TactileStage mode="labViolet" baseColor="#120E3A" palette={{ shadow: "#0A0828", accents: ["#B46BFF", "#FFC77A", "#5BE0FF"] }} vignette={0.5} grain={0.05}>
      <DepthLayer depth="subject">
        <AbsoluteFill style={world}>
          <ApartmentWall t={t} />
          <Shaft id="s42lamp" x1={200} y1={DESK_Y - 400} x2={420} y2={DESK_Y + 80} w1={120} w2={620} color="#FFD08A" opacity={0.26} />
          <Motes seed="s42m" n={40} color="#FFE6C8" t={t} area={{ x: 0, y: 100, w: 1920, h: 760 }} size={2.2} opacity={0.4} />
          <Desk t={t} phone={false} books={false} />
          {/* her, behind the desk */}
          <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 0 ${1080 - DESK_Y - 4}px 0)` }}>
            <ExperiencerCharacter id="viewer" x={HER.x} y={HER.y} height={HER.h} look={LEAD} rim="#C77BFF" drive={drive} lookAt={lookAt} timelineOffset={o} />
          </div>
          <svg width={1920} height={1080} style={SVG}>
            {/* the globe, its lone pin */}
            <GlobeStand cx={G.x} cy={G.y} r={G.r} front={false} />
            <ellipse cx={G.x + 50} cy={DESK_Y + 40} rx={150} ry={18} fill="#1A0C30" opacity={0.35} />
            <WorldGlobe id="s42" cx={G.x} cy={G.y} r={G.r} lon0={lon0} lat0={G.lat0} lightDir={{ x: -0.7, y: -0.45 }} rim="#B46BFF" />
            <GlobePin cx={G.x} cy={G.y} r={G.r} lon0={lon0} lat0={G.lat0} at={PLACES.veldhoven} size={1.1} drop={1} glow={0.4 + 0.6 * pinFlare * Math.max(0.5, 1 - Math.max(0, frame - L(W11.herOne)) / 80)} squash={0} />
            <GlobeStand cx={G.x} cy={G.y} r={G.r} front />
            {/* the calendar */}
            <FlipCalendar x={CAL.x} y={CAL.y} value={value} hi={calHi} />
            {/* the box, the phone rising out of it */}
            <PhoneBoxBack x={BX} y={BY} />
            <defs><clipPath id="s42-inbox"><rect x={BX - 400} y={-400} width={800} height={BY - 110 + 400 + 4} /></clipPath></defs>
            <g clipPath="url(#s42-inbox)">
              <g transform={`translate(${BX} ${phoneY}) scale(${PH_S}) translate(${-BX} ${-phoneY})`}>
                <Phone x={BX} y={phoneY} xray={xray} chipGlow={chipGlow} t={t} />
              </g>
            </g>
            <PhoneBoxFront x={BX} y={BY} />
            <PhoneBoxLid x={BX} y={BY} lift={lid} glow={interpolate(frame, [L(W11.the) - 2, L(W11.the) + 30], [1, 0], clamp)} />
            {chipGlow > 0.01 ? <circle cx={chip.x} cy={chip.y} r={60 * chipGlow} fill="#B46BFF" opacity={0.3} style={{ filter: "blur(12px)", mixBlendMode: "screen" }} /> : null}
          </svg>
          <ImpactBurst at={L(W11.herOne) - 2} x={head.x} y={head.y} color="#E9C4FF" radius={160} flatten={1} particles={0} seed="s42pin" />
        </AbsoluteFill>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Pill frame={frame} fps={fps} at={L(W11.euvMade) + 20} out={L(W11.y2019) - 30} x={toScreen(chip).x + 300} y={toScreen(chip).y} color="#E9D4FF" bg="rgba(20,10,44,0.88)" size={42}>
          EUV-made chips
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W11.y2019) - 4} out={L(W11.herTwentyTwo) - 34} x={toScreen({ x: CAL.x - 80, y: CAL.y - 300 }).x} y={toScreen({ x: CAL.x - 80, y: CAL.y - 300 }).y} color="#FFE2B0" bg="rgba(30,16,40,0.88)" size={38}>
          first phone with EUV-made chips
        </Pill>
        {spanP > 0.01 ? (
          <Pill frame={frame} fps={fps} at={L(W11.herYearsEnd) + 8} out={tail !== undefined ? tail + 4 : undefined} x={toScreen({ x: CAL.x, y: CAL.y - 240 }).x} y={toScreen({ x: CAL.x, y: CAL.y - 240 }).y} color="#FFE2B0" bg="rgba(30,16,40,0.9)" size={44} mono>
            1997 → 2019 · 22 years
          </Pill>
        ) : null}
        <Grade shadows="#1A0C40" highlights="#FFE6C8" strength={0.25} />
      </DepthLayer>
    </TactileStage>
  );
};
