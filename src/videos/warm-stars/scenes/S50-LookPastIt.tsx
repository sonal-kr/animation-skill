/**
 * S50 · Look Past It (global 33760–34260, offset 33760)
 * magentaPlasma · the probe camera's POV through a ROUND viewfinder: a pan right off the star → lock-on → a crash zoom
 * (×1 → ×1,000, stars streak outward) → the infrared switch. (S47's HUD was a square, locked sensor; this one moves.)
 * "Then you look past it": the big calm red star slides out of the left of the viewfinder as the camera pans into the
 * dark. "And there": a faint speck at the centre; lock brackets clamp onto it. "Far in the background": crash zoom, the
 * zoom readout spins up to ×1,000, the background stars streak outward. "Is a galaxy": a dusty edge-on galaxy fills the
 * view — a HOT DOG tag. "Blazing away in infrared": the mode flips VISIBLE → INFRARED, the ring turns warm and the
 * galaxy blazes in the heat colour code; a chip "blazing in infrared".
 * Exit: matchMorph(the blazing galaxy → the hot dog in her hand) → S51.
 */
import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, Glow, springAt, rand } from "../../../components/hybrid-kit";
import { Chip, RedDwarf } from "../props/space";
import { HotDogGalaxy, HotDogTag, galaxyPath } from "../props/hotdogs";
import { Viewfinder, VIEW } from "../props/probe";
import { P14, W14 } from "../cues";

const o = P14.S50.offset;
const L = (g: number) => g - o;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const GAL = { r: 300, rot: -8, base: 4.5 };

/** the galaxy on screen at S50's end — the match-morph to S51 starts here */
export const S50_GALAXY_PATH = galaxyPath(VIEW.x, VIEW.y, GAL.r, GAL.rot);

const SKY = Array.from({ length: 260 }, (_, i) => ({ x: rand(`s50x${i}`, -1400, 1400), y: rand(`s50y${i}`, -800, 800), r: rand(`s50r${i}`, 0.8, 2.4), c: i % 7 ? "#E9E4FF" : "#FFE9C8" }));

export const S50LookPastIt: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sp = (at: number, preset: "SNAPPY_POP" | "HEAVY_SLAM" | "TACTILE_WEIGHT" | "ELASTIC_SQUASH" = "TACTILE_WEIGHT") => springAt(frame, fps, preset, at);

  // pan right past the star
  const pan = interpolate(frame, [0, L(W14.past) + 40], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const starX = VIEW.x - 260 - 980 * pan;
  // crash zoom
  const zt = interpolate(frame, [L(W14.far) - 6, L(W14.background) + 40], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const zt1 = interpolate(frame - 2, [L(W14.far) - 6, L(W14.background) + 40], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const Zm = Math.pow(GAL.r / GAL.base, zt);
  const Zm1 = Math.pow(GAL.r / GAL.base, zt1);
  const zoomText = `×${Math.round(1 + 999 * zt).toLocaleString("en-US")}`;
  const lock = Math.min(1.08, sp(L(W14.there2) - 6, "HEAVY_SLAM")) * (1 - interpolate(frame, [L(W14.galaxy) - 10, L(W14.galaxy) + 6], [0, 1], clamp));
  const speck = interpolate(frame, [L(W14.there2) - 20, L(W14.there2)], [0, 1], clamp);
  const ir = interpolate(frame, [L(W14.infrared) - 10, L(W14.infrared) + 10], [0, 1], clamp);
  const blaze = Math.min(1.1, sp(L(W14.infrared) - 4, "ELASTIC_SQUASH"));
  const galR = GAL.base * Zm;
  const skyO = 1 - 0.6 * zt;

  return (
    <TactileStage mode="magentaPlasma" camera={{ x: 0, y: 0, push: 0, roll: 0 }} baseColor="#0A0420" palette={{ shadow: "#12062A", accents: ["#FF9A3A", "#E2368F", "#A8FFF8"] }} vignette={0.3}>
      <DepthLayer depth="background" parallax={0}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <defs>
            <radialGradient id="s50-bg">
              <stop offset="0" stopColor={ir > 0.5 ? "#3A0A2E" : "#1A0C4A"} />
              <stop offset="1" stopColor="#0A0420" />
            </radialGradient>
          </defs>
          <rect x={-200} y={-200} width={2320} height={1480} fill="url(#s50-bg)" />
          {/* background stars: drift with the pan, streak outward during the zoom */}
          {SKY.map((s, i) => {
            const px = s.x - 520 * pan;
            const x = VIEW.x + px * Zm, y = VIEW.y + s.y * Zm;
            const x1 = VIEW.x + px * Zm1, y1 = VIEW.y + s.y * Zm1;
            if (Math.abs(x - VIEW.x) > 1400 && Math.abs(x1 - VIEW.x) > 1400) return null;
            const streak = Math.hypot(x - x1, y - y1) > 3;
            return streak ? (
              <line key={i} x1={x1} y1={y1} x2={x} y2={y} stroke={s.c} strokeWidth={s.r * 1.4} strokeLinecap="round" opacity={0.6 * skyO} />
            ) : (
              <circle key={i} cx={x} cy={y} r={s.r} fill={s.c} opacity={(0.4 + 0.3 * Math.abs(Math.sin(frame / 40 + i))) * skyO} />
            );
          })}
        </svg>
      </DepthLayer>
      <DepthLayer depth="subject" parallax={0}>
        {/* the star we just passed, sliding out of view */}
        {starX > -500 ? <RedDwarf x={starX} y={VIEW.y + 40} r={300} glow={0.8} id="s50g" loops={0.3} /> : null}
        {/* the distant galaxy: a speck, then the crash zoom, then blazing in infrared */}
        <Glow x={VIEW.x} y={VIEW.y} radius={Math.max(26, galR * 0.75)} color={ir > 0.5 ? "#FF6A3A" : "#C9A8FF"} core={ir > 0.5 ? "#FFE9A6" : "#FFFFFF"} intensity={(0.25 + 0.35 * (1 - zt) + 0.6 * ir * blaze) * speck} halo={2} />
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <HotDogGalaxy id="s50gal" x={VIEW.x} y={VIEW.y} r={galR} rot={GAL.rot} heat={ir * Math.min(1, blaze)} o={speck * (0.55 + 0.45 * Math.max(zt, ir))} frame={frame} />
        </svg>
        <Viewfinder frame={frame} zoomText={zoomText} mode={ir > 0.5 ? "INFRARED" : "VISIBLE"} hot={ir} lock={lock} lockAt={{ x: VIEW.x, y: VIEW.y }} />
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <KineticWrapper delay={L(W14.galaxy) - 6} exitAt={L(W14.infrared) - 12} preset="HEAVY_SLAM" style={{ left: 470, top: 240 }} origin="100% 50%">
          <div style={{ transform: "translate(-100%, -50%)" }}>
            <HotDogTag size={34} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W14.infrared) - 2} preset="HEAVY_SLAM" style={{ left: 470, top: 240 }} origin="100% 50%" impacts={[L(W14.infraredEnd) - 10]}>
          <div style={{ transform: "translate(-100%, -50%)" }}>
            <Chip text="blazing in infrared" size={36} color="#1E0A0E" bg="#FFC56A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
      </DepthLayer>
    </TactileStage>
  );
};
