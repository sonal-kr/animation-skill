/**
 * S08 · Can't Hide (global 5424–6416, offset 5424)
 * lavaHeat as a thermal ramp · through-frame POV: we look through the lead's thermal camera at HER side of
 * the home lab (reverse shot of S07). Everything is drawn as temperature and mapped through one heat code.
 * "machine" printer · "city" window · "living thing" dog · ripples on "leaking it as heat" · "Energy never
 * disappears": a bead runs socket → cable → laptop and leaves as an equal warm wisp (IN = OUT) · phone ·
 * laptop · "You get warm": the camera flips to a selfie, she is the warmest thing in the room, awkward wave.
 * Exit: matchMorph(her warm head → the round window of S09).
 */
import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  TactileStage, DepthLayer, ExperiencerCharacter, KineticWrapper, POSES, springAt, springTrack, breathe, useCharacterDrive,
  type CharacterLook, type PoseKey,
} from "../../../components/hybrid-kit";
import { ThermalDefs, PovRoom, SelfieWall, HudFrame, Crosshair, POV, HEAT_STOPS, g } from "../props/thermal";
import { leadPoints } from "../props/homelab";
import { Chip, FONT } from "../props/space";
import { P3, W3 } from "../cues";
import { LEAD } from "../lead";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const FILTER = "s08-heat";

/** Selfie framing: big, head upper-centre. Wardrobe values are picked for how warm they read in heat. */
export const SELFIE = { x: 960, y: 1660, h: 1380 };
const SELFIE_LOOK: CharacterLook = { ...(LEAD as CharacterLook), colors: { top: "#6E6488", bottom: "#4A4060", shoes: "#2A2440", accent: "#8A80A0" } };
const WAVE = { ...POSES.waving, smile: 0.55, headTilt: 8, brow: 0.65, browAngle: 0.35 };
const endHead = leadPoints(WAVE, SELFIE.x, SELFIE.y, SELFIE.h);
const circle = (x: number, y: number, r: number) => `M ${x - r} ${y} A ${r} ${r} 0 1 0 ${x + r} ${y} A ${r} ${r} 0 1 0 ${x - r} ${y} Z`;
export const S08_HEAD_PATH = circle(endHead.head.x, endHead.head.y, endHead.headR * 1.05);

const T = {
  wide: { x: 960, y: 520 },
  printer: { x: POV.printer.x, y: POV.printer.y },
  city: { x: POV.window.x, y: POV.window.y + 60 },
  dog: { x: POV.dog.x - 60, y: POV.dog.y - 10 },
  energy: { x: 780, y: 760 },
  phone: { x: POV.phone.x + 20, y: POV.phone.y },
  laptop: { x: POV.laptop.x, y: POV.laptop.y + 60 },
};

export const S08CantHide: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P3.S08.offset;
  const L = (gf: number) => gf - o;

  // ── where the crosshair is aimed, and how the camera follows it ─────────────
  const aim = springTrack(frame, fps, [
    { frame: 0, value: T.wide },
    { frame: L(W3.machine) - 6, value: T.printer, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.city) - 6, value: T.city, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.living) - 6, value: T.dog, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.leaking) - 6, value: T.wide, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.energy2) - 8, value: T.energy, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.phone) - 6, value: T.phone, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.laptop) - 6, value: T.laptop, preset: "TACTILE_WEIGHT" },
  ]);
  const zoom = springTrack(frame, fps, [
    { frame: 0, value: { p: 0.02 } },
    { frame: L(W3.machine) - 6, value: { p: 0.1 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.leaking) - 6, value: { p: 0 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.energy2) - 8, value: { p: 0.16 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.phone) - 6, value: { p: 0.12 }, preset: "TACTILE_WEIGHT" },
  ]).p;
  const sway = { x: 10 * breathe(frame, fps, 3.1, "hx"), y: 7 * breathe(frame, fps, 2.3, "hy") };
  const cam = { x: (aim.x - 960) * 0.4 + sway.x, y: (aim.y - 540) * 0.35 + sway.y, push: zoom };
  const s = Math.exp(cam.push * 0.9);
  const cross = { x: 960 + s * (aim.x - 960) - cam.x, y: 540 + s * (aim.y - 540) - cam.y };

  // ── heat of each thing as it gets named ──────────────────────────────────────
  const every = springAt(frame, fps, "TACTILE_WEIGHT", L(W3.everything));
  const base = 0.3 + 0.12 * every;
  const named = (at: number) => springAt(frame, fps, "SNAPPY_POP", at - 4);
  const dim = 1 - 0.3 * springAt(frame, fps, "TACTILE_WEIGHT", L(W3.energy2) - 8);
  const bead = Easing.inOut(Easing.cubic)(interpolate(frame, [L(W3.energy2) + 4, L(W3.disappears) + 4], [0, 1], clamp));
  const arrive = interpolate(frame, [L(W3.disappears) + 4, L(W3.disappears) + 10, L(W3.disappears) + 40], [0, 1, 0.3], clamp);
  const wisp = interpolate(frame, [L(W3.disappears) + 8, L(W3.disappearsEnd) + 36], [0, 1], clamp);
  const heat = {
    printer: (base + (1 - base) * named(L(W3.machine))) * dim,
    city: (base + (1 - base) * named(L(W3.city))) * dim,
    dog: (base + (1 - base) * named(L(W3.living))) * dim,
    laptop: Math.min(1, base + 0.5 * arrive + (1 - base) * named(L(W3.laptop))),
    phone: base + (1 - base) * named(L(W3.phone)),
    cable: 0.25 * every + (bead > 0 && bead < 1 ? 0.6 : 0),
  };
  const ripple = interpolate(frame, [L(W3.leaking) - 4, L(W3.leaking) + 16, L(W3.energy2), L(W3.energy2) + 20], [0, 1, 1, 0.25], clamp);

  const readout = frame < L(W3.machine) - 6 ? "21°" : frame < L(W3.city) - 6 ? "61°" : frame < L(W3.living) - 6 ? "29°" : frame < L(W3.leaking) - 6 ? "38°" : frame < L(W3.energy2) - 8 ? "22°" : frame < L(W3.phone) - 6 ? "IN = OUT" : frame < L(W3.laptop) - 6 ? "35°" : "41°";

  // ── selfie flip on "You get warm" ───────────────────────────────────────────
  const flipOut = Easing.in(Easing.cubic)(interpolate(frame, [L(W3.you) - 14, L(W3.you) - 2], [0, 1], clamp));
  const flipIn = springAt(frame, fps, "SNAPPY_POP", L(W3.you) - 2);
  const selfie = frame >= L(W3.you) - 2;
  const reactions: PoseKey[] = [
    { frame: 0, pose: { ...POSES.curious, smile: 0.4 } },
    { frame: L(W3.you) + 4, pose: { ...POSES.relieved, smile: 0.5, eyeOpen: 0.9 } },
    { frame: L(W3.warm3) - 6, pose: WAVE },
  ];
  const drive = useCharacterDrive("viewer", reactions, o);
  const sp = leadPoints(drive.pose, SELFIE.x, SELFIE.y, SELFIE.h);

  const ruleIn = L(W3.heres) - 2;

  return (
    <TactileStage mode="lavaHeat" camera={selfie ? { x: 0, y: 0, push: 0 } : cam} baseColor={HEAT_STOPS[0]} palette={{ shadow: "#08031C", accents: ["#FF9A3A", "#AE2A8E", "#FFF3B0"] }} vignette={0.55} grain={0.09}>
      <ThermalDefs id={FILTER} />
      {!selfie ? (
        <DepthLayer depth="subject" parallax={1} style={{ filter: `url(#${FILTER})` }}>
          <div style={{ position: "absolute", inset: 0, transform: `scaleX(${1 - flipOut})`, transformOrigin: "960px 540px" }}>
            <PovRoom frame={frame} heat={heat} ripple={ripple} bead={bead} wisp={wisp} />
          </div>
        </DepthLayer>
      ) : (
        <DepthLayer depth="subject" parallax={0} style={{ filter: `url(#${FILTER})` }}>
          <div style={{ position: "absolute", inset: 0, transform: `scaleX(${Math.min(1, flipIn)}) translateY(${6 * breathe(frame, fps, 2.6, "sy")}px)`, transformOrigin: "960px 540px" }}>
            <SelfieWall frame={frame} />
            <ExperiencerCharacter id="viewer" x={SELFIE.x} y={SELFIE.y} height={SELFIE.h} look={SELFIE_LOOK} rim={g(0.7)} drive={drive} lookAt={{ x: 0, y: 0.15 }} />
            <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              <defs>
                <radialGradient id="s08-face">
                  <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.75} />
                  <stop offset="0.6" stopColor="#FFFFFF" stopOpacity={0.3} />
                  <stop offset="1" stopColor="#FFFFFF" stopOpacity={0} />
                </radialGradient>
                <radialGradient id="s08-body">
                  <stop offset="0" stopColor="#C8C8C8" stopOpacity={0.5} />
                  <stop offset="1" stopColor="#C8C8C8" stopOpacity={0} />
                </radialGradient>
              </defs>
              <ellipse cx={sp.neck.x} cy={sp.neck.y + sp.headR * 1.8} rx={sp.headR * 2.6} ry={sp.headR * 2.4} fill="url(#s08-body)" />
              <ellipse cx={sp.head.x} cy={sp.head.y + sp.headR * 0.15} rx={sp.headR * 1.25} ry={sp.headR * 1.3} fill="url(#s08-face)" />
            </svg>
          </div>
        </DepthLayer>
      )}

      <DepthLayer depth="overlayFx" parallax={0}>
        <HudFrame frame={frame} />
        {!selfie ? (
          <div style={{ position: "absolute", inset: 0, transform: `scaleX(${1 - flipOut})`, transformOrigin: "960px 540px" }}>
            <Crosshair x={cross.x} y={cross.y} label={readout} />
          </div>
        ) : (
          <div style={{ position: "absolute", inset: 0, transform: `scaleX(${Math.min(1, flipIn)})`, transformOrigin: "960px 540px" }}>
            <Crosshair x={sp.head.x + sp.headR * 0.62} y={sp.head.y + sp.headR * 0.55} label="37°" s={1.1} />
          </div>
        )}
        <KineticWrapper delay={ruleIn} exitAt={L(W3.energy2) - 14} preset="HEAVY_SLAM" style={{ left: 735, top: 92 }} origin="50% 50%" emphasizeAt={[L(W3.leaking)]}>
          <Chip text="Energy → Heat" color="#FFF3B0" bg="rgba(8,3,28,0.85)" size={44} />
        </KineticWrapper>
        <KineticWrapper delay={L(W3.energy2) - 6} exitAt={L(W3.phone) - 10} preset="SNAPPY_POP" style={{ left: 1290, top: 96 }} origin="50% 50%">
          <div style={{ padding: "18px 26px", borderRadius: 28, background: "rgba(8,3,28,0.85)", display: "grid", gridTemplateColumns: "auto 260px", gap: "12px 16px", alignItems: "center", fontFamily: FONT, fontWeight: 900, fontSize: 30, color: "#F2EEFF" }}>
            <span>IN</span>
            <div style={{ height: 22, borderRadius: 11, background: "#22105C" }}>
              <div style={{ width: `${bead * 100}%`, height: "100%", borderRadius: 11, background: "#FFF3B0" }} />
            </div>
            <span>OUT</span>
            <div style={{ height: 22, borderRadius: 11, background: "#22105C" }}>
              <div style={{ width: `${Math.min(1, wisp * 1.6) * 100}%`, height: "100%", borderRadius: 11, background: "#FF9A3A" }} />
            </div>
          </div>
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
