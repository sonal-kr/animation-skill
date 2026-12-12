/**
 * S57 · No Chips Yet (global 31905–32420, offset 31905) — the zDive lands inside the prototype lab: concrete walls,
 * fluorescent tubes (one flickering), a bolted vacuum vessel, an open aluminium-frame beamline held together with
 * cables and tape. "It can make the light": the vessel's porthole ignites violet (light ✓). "but it hasn't made chips
 * yet": the camera tracks along the beamline to the wafer stage; the wafer is blank and the chip tray's slots stay
 * empty (chips: 0). "The target is 2028": the split-flap board flips FIRST CHIPS 2028. "many experts say later": the
 * year flips on to 2029, then 20??, and the status flips to LATER, blinking amber. whip(left) to Europe.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, AbsoluteFill } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack, ImpactBurst } from "../../../components/hybrid-kit";
import { Grade, SVG, Flare, Motes } from "../props/cine";
import { Pill } from "../props/camera";
import { LabRoom, Prototype, ChipTray, FlapBoard, PORT, TRAY, type FlapRow } from "../props/prototype";
import { P14, W14 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const S57NoChipsYet: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P14.S57.offset;
  const L = (g: number) => g - o;
  const t = frame + 6000;

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.12, fx: 470, fy: 600 } },
    { frame: L(W14.light) - 14, value: { z: 1.34, fx: 440, fy: 600 } },
    { frame: L(W14.but) - 10, value: { z: 1.26, fx: 1390, fy: 660 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W14.target) - 16, value: { z: 1.18, fx: 1420, fy: 300 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W14.many) - 8, value: { z: 1.3, fx: 1440, fy: 262 } },
  ]);
  const z = cam.z * (1 + 0.003 * Math.sin(frame / 41));
  const world: React.CSSProperties = { transform: `translate(${960 - cam.fx * z}px, ${540 - cam.fy * z}px) scale(${z})`, transformOrigin: "0 0" };
  const toScreen = (p: { x: number; y: number }) => ({ x: 960 + (p.x - cam.fx) * z, y: 540 + (p.y - cam.fy) * z });

  const IGN = L(W14.light) - 4;
  const light = Math.min(1, springAt(frame, fps, "HEAVY_SLAM", IGN));
  const flash = interpolate(frame, [IGN, IGN + 4, IGN + 40], [0, 1, 0.25], clamp);
  const beam = interpolate(frame, [L(W14.but) - 18, L(W14.made) + 4], [0, 1], clamp);
  const trayHi = interpolate(frame, [L(W14.chips3) - 6, L(W14.chips3) + 6], [0, 1], clamp);

  // ── the board ──
  const flipAt = (at: number) => interpolate(frame, [at, at + 10], [0, 1], clamp);
  const Y1 = L(W14.y2028) - 4, Y2 = L(W14.many) + 2, Y3 = L(W14.experts) + 18;
  const year = frame < Y1 ? "----" : frame < Y2 ? "2028" : frame < Y3 ? "2029" : "20??";
  const flipV = frame < Y2 ? flipAt(Y1) : frame < Y3 ? flipAt(Y2) : flipAt(Y3);
  const S1 = L(W14.target) - 4, S2 = L(W14.later) - 8;
  const status = frame < S1 ? "" : frame < S2 ? "TARGET" : "LATER";
  const flipS = frame < S2 ? flipAt(S1) : flipAt(S2);
  const blink = frame >= S2 + 10 ? (Math.sin((frame - S2) * 0.35) > 0 ? 1 : 0) : undefined;
  const lightOn = frame >= L(W14.light);
  const rows: FlapRow[] = [
    { label: "LIGHT", value: lightOn ? "  ON" : "----", flipV: lightOn ? flipAt(L(W14.light)) : 1, status: lightOn ? "✓" : "", flipS: flipAt(L(W14.light) + 4), statusColor: "#7AFF9A" },
    { label: "FIRST CHIPS", value: year, flipV, status, flipS, statusColor: status === "LATER" ? "#FFC24A" : "#FFFFFF", blink },
  ];
  const boardHi = interpolate(frame, [S2, S2 + 8], [0, 1], clamp);

  const port = toScreen(PORT);
  const tray = toScreen({ x: TRAY.x, y: TRAY.y - 80 });

  return (
    <TactileStage mode="labViolet" baseColor="#1E2826" palette={{ shadow: "#0A0E0E", accents: ["#B46BFF", "#D8FFF0", "#FFC24A"] }} vignette={0.5} grain={0.06}>
      <DepthLayer depth="subject">
        <AbsoluteFill style={world}>
          <svg width={1920} height={1080} style={SVG}>
            <LabRoom t={t} />
            <FlapBoard rows={rows} hi={boardHi} />
            <Prototype light={light} beam={beam} t={t} />
            <ChipTray hi={trayHi} t={t} />
            {/* the violet spill on the floor once lit */}
            <ellipse cx={PORT.x} cy={890} rx={340} ry={30} fill="#B46BFF" opacity={0.18 * light} style={{ filter: "blur(16px)" }} />
          </svg>
          <ImpactBurst at={IGN} x={PORT.x} y={PORT.y} color="#E6D2FF" radius={260} particles={10} seed="s57ign" />
          <Motes seed="s57m" n={40} color="#D8FFF0" t={t} area={{ x: -200, y: 100, w: 2200, h: 760 }} size={2} opacity={0.3} />
        </AbsoluteFill>
        {flash > 0.01 ? <Flare x={port.x} y={port.y} color="#B46BFF" size={1.2} streak={1100} opacity={flash} /> : null}
      </DepthLayer>
      <DepthLayer depth="foreground">
        <Pill frame={frame} fps={fps} at={L(W14.light) + 2} out={L(W14.but) - 12} x={port.x + 250} y={port.y - 170} color="#7AFF9A" bg="rgba(8,24,14,0.9)" size={44}>
          light ✓
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W14.chips3) - 2} out={L(W14.target) - 18} x={tray.x} y={tray.y - 60} color="#FF8A8A" bg="rgba(30,8,10,0.9)" size={44} mono>
          chips: 0
        </Pill>
        <Grade shadows="#081010" highlights="#E8FFF4" strength={0.2} />
      </DepthLayer>
    </TactileStage>
  );
};
