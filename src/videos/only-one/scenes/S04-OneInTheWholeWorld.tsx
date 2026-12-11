/**
 * S04 · One in the Whole World (global 1690–2390, offset 1690)
 * Her apartment at night: rainy city in the window, warm desk lamp, her phone glowing on the desk, a desk globe on
 * a brass stand. "On Earth" → the globe spins to Europe; "build it" → ONE violet pin slams into the Netherlands.
 * She: "One?" (leans in) and spins the globe hunting for another pin, "In the whole world?" (a second, bigger spin).
 * The globe coasts to a stop with the lone pin facing us exactly on the narrator's "One."; the pin flares.
 * "A Dutch company called ASML": push in, a flag tag unfurls from the pin (name + Veldhoven · the Netherlands).
 * "…something absurd": the tag folds away, the pin head starts to strobe violet; push into it → zDive.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, useCharacterDrive, ImpactBurst, springAt, springTrack, breathe, threePhaseEntry, elasticSquash } from "../../../components/hybrid-kit";
import { LEAD } from "../props/lead";
import { WorldGlobe, GlobePin, pinHead, PLACES } from "../props/globe";
import { ApartmentWall, Desk, GlobeStand, DESK_Y } from "../props/apartment";
import { FocusLayer } from "../props/camera";
import { Bokeh, Grade, Shaft, SVG, Motes, FONT } from "../props/cine";
import { Rain } from "../props/street";
import { P1, W1 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const G = { x: 1210, y: 450, r: 250, lat0: 34 };
const FINAL_LON = 725; // 5° + two full turns: the Netherlands faces us
const PIN_SIZE = 1.4;
const HERX = 520, HERY = 1500, HERH = 1250;

export const S04_PIN = pinHead(G.x, G.y, G.r, FINAL_LON, G.lat0, PLACES.veldhoven, PIN_SIZE);

export const S04OneInTheWholeWorld: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P1.S04.offset;
  const L = (g: number) => g - o;
  const t = frame;

  // globe spin
  const spin1 = L(W1.herOne) + 18, spin2 = L(W1.herIn) + 4;
  const lon0 = springTrack(frame, fps, [
    { frame: 0, value: { v: -80 } },
    { frame: 4, value: { v: 5 }, preset: "TACTILE_WEIGHT" },
    { frame: spin1, value: { v: 185 }, preset: "TACTILE_WEIGHT", anticipation: 0.03 },
    { frame: spin2, value: { v: FINAL_LON }, preset: "TACTILE_WEIGHT", anticipation: 0.02 },
  ]).v;

  // pin
  const dropAt = L(W1.build) - 6;
  const drop = springAt(frame, fps, "HEAVY_SLAM", dropAt);
  const landF = dropAt + 12;
  const sq = elasticSquash(frame, fps, landF, 0.3);
  const oneAt = L(W1.one);
  const flare = springAt(frame, fps, "SNAPPY_POP", oneAt - 2) * Math.max(0.35, 1 - (frame - oneAt) / 60);
  const strobeStart = L(W1.work);
  const strobe = frame > strobeStart ? (() => {
    const k = frame - strobeStart;
    const ph = k * (0.18 + k * 0.0016);
    return 0.6 + 0.4 * Math.max(0, Math.sin(ph)) ** 2;
  })() : 0;
  const pinGlow = Math.max(frame >= dropAt + 10 ? 0.35 : 0, flare, strobe, frame > oneAt + 40 ? 0.5 : 0);

  // her
  const drive = useCharacterDrive("viewer", [
    { frame: 0, pose: { ...{ lean: 3, headTilt: 6, headTurn: 0.35, brow: 0.4, browAngle: 0.15, eyeOpen: 1.05, smile: 0.25, armL: 10, foreL: 20, armR: 18, foreR: 40 } } },
    { frame: L(W1.herOne) - 6, pose: { lean: 7, headTilt: 9, headTurn: 0.4, brow: 0.95, browAngle: 0.35, eyeOpen: 1.22, smile: 0.05, jaw: 0.1, armL: 12, foreL: 30, armR: 46, foreR: 40 } },
    { frame: spin1 - 8, pose: { lean: 9, headTilt: 6, headTurn: 0.45, brow: 0.9, browAngle: 0.3, eyeOpen: 1.2, smile: 0.1, armL: 14, foreL: 30, armR: 86, foreR: -8 } },
    { frame: spin1 + 10, pose: { lean: 5, headTilt: 4, headTurn: 0.4, brow: 0.9, browAngle: 0.4, eyeOpen: 1.2, smile: 0.0, armL: 14, foreL: 40, armR: 52, foreR: 50 } },
    { frame: spin2 - 8, pose: { lean: 10, headTilt: 6, headTurn: 0.45, brow: 1, browAngle: 0.45, eyeOpen: 1.25, smile: -0.05, armL: 18, foreL: 40, armR: 90, foreR: -12 } },
    { frame: spin2 + 12, pose: { lean: 6, headTilt: -2, headTurn: 0.4, brow: 1, browAngle: 0.5, eyeOpen: 1.3, smile: -0.1, armL: 30, foreL: 120, armR: 40, foreR: 110, shrug: 0.5 } },
    { frame: oneAt + 2, pose: { lean: -2, headTilt: -4, headTurn: 0.35, brow: 1, browAngle: 0.3, eyeOpen: 1.36, smile: 0.15, jaw: 0.25, armL: 20, foreL: 130, armR: 20, foreR: 130, shrug: 0.3 } },
    { frame: L(W1.dutch), pose: "curious" },
    { frame: L(W1.absurd) - 10, pose: { lean: 4, headTilt: 12, headTurn: 0.35, brow: 0.55, browAngle: -0.25, eyeOpen: 1.1, smile: 0.2, armL: 12, foreL: 145, armR: 20, foreR: 80 } },
  ], o);

  // camera
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.0, c: 0 } },
    { frame: L(W1.dutch) - 12, value: { z: 1.65, c: 0.45 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W1.absurd) - 44, value: { z: 3.4, c: 1 }, preset: "TACTILE_WEIGHT" },
  ]);
  const zoom = cam.z * (1 + 0.004 * breathe(frame, fps, 4.5, "s04z"));
  const focus = { x: S04_PIN.x, y: S04_PIN.y };

  // the flag tag
  const tagE = threePhaseEntry({ frame, fps, delay: L(W1.dutch) - 4, preset: "SNAPPY_POP", from: { x: -60, y: 10 } });
  const tagX = threePhaseEntry({ frame, fps, delay: L(W1.andTo) + 6, preset: "SNAPPY_POP", mode: "exit", from: { x: -80, y: 20 } });
  const nameE = threePhaseEntry({ frame, fps, delay: L(W1.asml) - 4, preset: "HEAVY_SLAM", mode: "emphasis" });
  const head = pinHead(G.x, G.y, G.r, lon0, G.lat0, PLACES.veldhoven, PIN_SIZE);
  const tagO = tagE.opacity * tagX.opacity;

  const lampOn = 1;

  return (
    <TactileStage mode="labViolet" baseColor="#120E3A" palette={{ shadow: "#0A0828", accents: ["#B46BFF", "#FFC77A", "#5BE0FF"] }} vignette={0.5} grain={0.05}>
      <DepthLayer depth="farSky">
        <FocusLayer zoom={zoom} focus={focus} carry={cam.c} p={0.35}>
          <ApartmentWall t={t} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="background">
        <FocusLayer zoom={zoom} focus={focus} carry={cam.c} p={0.6}>
          <Shaft id="s04lamp" x1={200} y1={DESK_Y - 400} x2={420} y2={DESK_Y + 80} w1={120} w2={620} color="#FFD08A" opacity={0.28 * lampOn} />
          <Motes seed="s04m" n={40} color="#FFE6C8" t={t} area={{ x: 0, y: 100, w: 1920, h: 760 }} size={2.2} opacity={0.4} />
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="subject">
        <FocusLayer zoom={zoom} focus={focus} carry={cam.c} p={1}>
          <Desk t={t} lamp={lampOn} />
          <svg width={1920} height={1080} style={SVG}>
            <GlobeStand cx={G.x} cy={G.y} r={G.r} front={false} />
            {/* globe shadow on the desk */}
            <ellipse cx={G.x + 60} cy={DESK_Y + 40} rx={220} ry={22} fill="#1A0C30" opacity={0.35} />
            <WorldGlobe id="s04" cx={G.x} cy={G.y} r={G.r} lon0={lon0} lat0={G.lat0} lightDir={{ x: -0.7, y: -0.45 }} rim="#B46BFF" />
            <GlobePin cx={G.x} cy={G.y} r={G.r} lon0={lon0} lat0={G.lat0} at={PLACES.veldhoven} size={PIN_SIZE} drop={drop} glow={pinGlow} squash={frame > landF ? (1 - sq.scaleY) * 3 : 0} />
            <GlobeStand cx={G.x} cy={G.y} r={G.r} front />
          </svg>
          <ImpactBurst at={landF} x={head.x} y={head.y + 54 * PIN_SIZE} color="#C77BFF" radius={120} flatten={0.45} particles={8} seed="s04pin" />
          <ImpactBurst at={oneAt} x={head.x} y={head.y} color="#E9C4FF" radius={200} flatten={1} particles={0} seed="s04one" />
          {/* her, behind the desk (clipped at the desk edge) */}
          <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 0 ${1080 - DESK_Y - 4}px 0)` }}>
            <ExperiencerCharacter id="viewer" x={HERX} y={HERY} height={HERH} look={LEAD} rim="#C77BFF" drive={drive} lookAt={{ x: 0.75, y: 0.15 }} timelineOffset={o} />
          </div>
          {/* the flag tag on the pin */}
          {tagO > 0.01 ? (
            <div style={{ position: "absolute", left: head.x + 26, top: head.y - 8, transform: `translate(${tagE.x + tagX.x}px, ${tagE.y + tagX.y}px) scale(${tagE.scale * tagX.scale})`, transformOrigin: "0 50%", opacity: tagO }}>
              <div style={{ position: "absolute", left: 0, top: 0, width: 40, height: 4, background: "#E9C4FF", borderRadius: 2 }} />
              <div style={{ position: "absolute", left: 38, top: -52, padding: "10px 22px 12px 18px", borderRadius: 18, background: "rgba(16,8,44,0.85)", border: "3px solid #C77BFF", boxShadow: "0 0 30px rgba(180,107,255,0.45)", fontFamily: FONT, color: "#FFFFFF", whiteSpace: "nowrap" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ display: "flex", flexDirection: "column", width: 30, height: 22, borderRadius: 4, overflow: "hidden" }}>
                    <div style={{ flex: 1, background: "#E8394A" }} />
                    <div style={{ flex: 1, background: "#FFFFFF" }} />
                    <div style={{ flex: 1, background: "#2A4AA8" }} />
                  </div>
                  <div style={{ fontWeight: 900, fontSize: 44, letterSpacing: 3, transform: `scale(${nameE.scale})`, transformOrigin: "0 50%" }}>ASML</div>
                </div>
                <div style={{ fontWeight: 800, fontSize: 20, letterSpacing: 1.5, opacity: 0.8 }}>Veldhoven · the Netherlands</div>
              </div>
            </div>
          ) : null}
        </FocusLayer>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <FocusLayer zoom={zoom} focus={focus} carry={cam.c} p={1.3}>
          <Bokeh seed="s04fg" n={6} colors={["#FFC77A", "#B46BFF"]} rMin={50} rMax={110} area={{ x: -100, y: 860, w: 2100, h: 260 }} opacity={0.3} blur={12} />
        </FocusLayer>
        <Rain t={t} n={18} opacity={0.08} seed="s04r" />
        {/* violet bloom on the pin as we close in */}
        <svg width={1920} height={1080} style={{ ...SVG, mixBlendMode: "screen", pointerEvents: "none" }}>
          <circle cx={960} cy={540} r={300} fill="rgba(180,107,255,0.16)" opacity={interpolate(zoom, [2.2, 3.4], [0, 1], clamp) * pinGlow} />
        </svg>
        <Grade shadows="#14064A" highlights="#FFE0C8" strength={0.4} />
      </DepthLayer>
    </TactileStage>
  );
};
