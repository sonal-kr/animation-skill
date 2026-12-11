/**
 * S06 · Copy It (global 2684–3482, offset 2684) — Part 2 opens inside Part 1's strobing vessel.
 * "Countries have tried to copy it": a long-lens viewfinder settles over the strobe (someone is watching);
 * on "copy" the shutter snaps → white flash → the frame is a print, and the camera pulls back as it is pinned to
 * the middle of an evidence wall (corkboard, printed world map, red strings from far-off pins).
 * "Spies, sanctions, and secret labs have chased it": three cards slap on, each strings itself to the photo.
 * "So what makes this one machine so impossible to copy?": push in on the photo, the rest racks out of focus,
 * a sticky note "HOW?" is scrawled. "The answer is stranger…": the room dims and the video's title is printed
 * across the board by a sweeping violet light. Whip up into the chapter.
 */
import React from "react";
import { AbsoluteFill, Freeze, Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, ImpactBurst, springAt, springTrack, breathe } from "../../../components/hybrid-kit";
import { FocusLayer } from "../props/camera";
import { Bokeh, Grade, Shaft, SVG, Motes, FONT, Defocus } from "../props/cine";
import { OfficeWall, Corkboard, MapSheet, PushPin, RedString, SpyCard, SanctionsCard, LabCard, StickyNote, mapXY, TYPE } from "../props/evidence";
import { S05ATinyStar } from "./S05-ATinyStar";
import { P1, P2, W2 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/** the print on the board (world coords): inner image 480×270 + white border */
const PH = { x: 960, y: 520, w: 480, h: 270, b: 16, rot: -3 };
const PIN0 = { x: PH.x + 4, y: PH.y - PH.h / 2 - PH.b + 10 };
const FAR_PINS: [number, number][] = [[116, 40], [139.7, 35.7], [-106, 35], [37.6, 55.7], [77, 28]];
const CARDS = [
  { key: "spies", x: 500, y: 300, rot: -6, from: { x: -520, y: -260 } },
  { key: "sanctions", x: 1450, y: 360, rot: 5, from: { x: 560, y: -300 } },
  { key: "labs", x: 540, y: 790, rot: 4, from: { x: -480, y: 320 } },
] as const;
const NOTE = { x: 1300, y: 690, rot: 8 };

export const S06CopyIt: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P2.S06.offset;
  const L = (g: number) => g - o;
  const t = frame;

  // ── phase A: the viewfinder over the live strobe ──
  const SHUT = L(W2.copy) + 8; // shutter fully closed
  const vf = interpolate(frame, [4, 22], [0, 1], clamp);
  const hunt = springAt(frame, fps, "SNAPPY_POP", 26);
  const focusLock = frame > 56 ? 1 : 0;
  const blades = interpolate(frame, [SHUT - 4, SHUT], [0, 1], clamp);
  const board = frame >= SHUT;
  const flash = board ? Math.max(0, 1 - (frame - SHUT) / 16) : 0;

  // ── phase B+: the board ──
  const cardAt = [L(W2.spies) - 6, L(W2.sanctions) - 4, L(W2.secret) + 4];
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1920 / PH.w, c: 1, r: 0 } },
    { frame: SHUT + 4, value: { z: 1.0, c: 0.15, r: PH.rot }, preset: "TACTILE_WEIGHT" },
    { frame: L(W2.chased) - 10, value: { z: 1.08, c: 0.3, r: PH.rot }, preset: "TACTILE_WEIGHT" },
    { frame: L(W2.soWhat) - 4, value: { z: 1.75, c: 1, r: PH.rot * 0.6 }, preset: "TACTILE_WEIGHT" },
    { frame: L(W2.answer), value: { z: 2.05, c: 1, r: 0 }, preset: "TACTILE_WEIGHT" },
  ]);
  // the photo's own rotation is 0 while it fills the screen (matches the live frame), then settles to PH.rot
  const phRot = cam.r;
  const kicks = cardAt.map((a) => (frame >= a + 10 && frame < a + 22 ? (1 - (frame - a - 10) / 12) * 5 : 0));
  const kick = kicks.reduce((s, k) => s + k, 0) * Math.sin(frame * 2.1);
  const zoom = cam.z * (1 + 0.003 * breathe(frame, fps, 4, "s06"));
  const focus = { x: PH.x, y: PH.y };
  const pinLand = SHUT + 46;
  const pinIn = springAt(frame, fps, "HEAVY_SLAM", pinLand - 10);

  // rack focus: once we push in, everything but the photo goes soft
  const rack = interpolate(frame, [L(W2.soWhat), L(W2.soWhat) + 40], [0, 5], clamp);
  // strings
  const farStr = interpolate(frame, [pinLand, pinLand + 30], [0, 1], clamp);
  const taut = interpolate(frame, [L(W2.chased), L(W2.chased) + 18], [0, 1], clamp);
  const strP = cardAt.map((a) => interpolate(frame, [a + 12, a + 30], [0, 1], clamp));
  const noteAt = L(W2.impossible) - 6;
  const noteIn = springAt(frame, fps, "HEAVY_SLAM", noteAt);
  const noteInk = interpolate(frame, [noteAt + 10, noteAt + 34], [0, 1], clamp);
  const stamp = springAt(frame, fps, "HEAVY_SLAM", cardAt[1] + 18);
  const led = Math.sin(frame * 0.25) > 0 ? 1 : 0.2;

  // title
  const TT = L(W2.answer) + 12;
  const dim = interpolate(frame, [TT - 20, TT + 10], [0, 0.72], clamp);
  const scan = interpolate(frame, [TT, TT + 46], [-0.05, 1.08], clamp);
  const scan2 = interpolate(frame, [TT + 20, TT + 66], [-0.05, 1.08], clamp);
  const titleGlow = interpolate(frame, [TT + 40, TT + 70], [1, 0.55], clamp);

  const cardNode = (i: number) => {
    const c = CARDS[i];
    const p = springAt(frame, fps, "HEAVY_SLAM", cardAt[i]);
    if (frame < cardAt[i]) return null;
    const x = c.x + c.from.x * (1 - p), y = c.y + c.from.y * (1 - p);
    const s = 1 + 0.25 * (1 - Math.min(1, p));
    const r = c.rot + 28 * (1 - p) * Math.sign(c.from.x);
    return (
      <g key={c.key} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
        {c.key === "spies" ? <SpyCard /> : c.key === "sanctions" ? <SanctionsCard stamp={Math.min(1, stamp)} /> : <LabCard led={led} />}
      </g>
    );
  };
  const cardPin = (i: number) => {
    const c = CARDS[i];
    const a = (c.rot * Math.PI) / 180;
    const top = c.key === "sanctions" ? -150 : -100;
    return { x: c.x - Math.sin(a) * top, y: c.y + Math.cos(a) * top };
  };

  return (
    <AbsoluteFill style={{ backgroundColor: "#05040F" }}>
      {!board ? (
        <AbsoluteFill>
          {/* the live vessel feed continues exactly from Part 1's last frame */}
          <Sequence from={-P1.S05.duration} layout="none">
            <S05ATinyStar />
          </Sequence>
          <Viewfinder o={vf} hunt={hunt} lock={focusLock} t={t} />
          {/* shutter blades */}
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 540 * blades, background: "#020204" }} />
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 540 * blades, background: "#020204" }} />
        </AbsoluteFill>
      ) : (
        <TactileStage mode="voidNight" baseColor="#060B10" palette={{ shadow: "#03060A", accents: ["#FFC77A", "#D2232E", "#B46BFF"] }} vignette={0.62} grain={0.06}>
          <DepthLayer depth="farSky">
            <FocusLayer zoom={zoom} focus={focus} carry={cam.c} p={0.92} rot={0}>
              <Defocus px={rack * 0.9}>
                <OfficeWall />
              </Defocus>
            </FocusLayer>
          </DepthLayer>
          <DepthLayer depth="background">
            <FocusLayer zoom={zoom} focus={focus} carry={cam.c} p={1}>
              <AbsoluteFill style={{ transform: `translate(${kick}px, ${kick * 0.4}px)` }}>
                <Defocus px={rack}>
                  <Corkboard />
                  <MapSheet />
                  <svg width={1920} height={1080} style={SVG}>
                    {FAR_PINS.map((ll, i) => {
                      const q = mapXY(ll);
                      return (
                        <g key={i}>
                          <RedString a={q} b={PIN0} p={farStr} taut={taut} />
                          <PushPin x={q.x} y={q.y} s={0.8} o={interpolate(frame, [pinLand - 30 + i * 4, pinLand - 24 + i * 4], [0, 1], clamp)} />
                        </g>
                      );
                    })}
                    {CARDS.map((_, i) => cardNode(i))}
                    {CARDS.map((_, i) => (frame >= cardAt[i] + 10 ? <RedString key={`s${i}`} a={cardPin(i)} b={PIN0} p={strP[i]} taut={taut} /> : null))}
                    {CARDS.map((_, i) => (frame >= cardAt[i] + 10 ? <PushPin key={`p${i}`} x={cardPin(i).x} y={cardPin(i).y} /> : null))}
                  </svg>
                </Defocus>
              </AbsoluteFill>
            </FocusLayer>
          </DepthLayer>
          <DepthLayer depth="subject">
            <FocusLayer zoom={zoom} focus={focus} carry={cam.c} p={1} style={{ translate: `${kick}px ${kick * 0.4}px` }}>
              {/* the print */}
              <div style={{ position: "absolute", left: PH.x - PH.w / 2 - PH.b, top: PH.y - PH.h / 2 - PH.b, width: PH.w + 2 * PH.b, height: PH.h + 2 * PH.b, background: "#F4F2EC", transform: `rotate(${phRot}deg)`, boxShadow: `${10 * pinIn}px ${16 * pinIn}px ${28 * pinIn}px rgba(0,0,0,0.55)` }}>
                <div style={{ position: "absolute", left: PH.b, top: PH.b, width: PH.w, height: PH.h, overflow: "hidden", background: "#06030F" }}>
                  <div style={{ width: 1920, height: 1080, transform: `scale(${PH.w / 1920})`, transformOrigin: "0 0" }}>
                    <Freeze frame={P1.S05.duration + SHUT}>
                      <S05ATinyStar />
                    </Freeze>
                  </div>
                  {/* photographic finish: slight fade + sheen */}
                  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0) 40%, rgba(255,240,220,0.06))" }} />
                </div>
                <div style={{ position: "absolute", left: PH.b + 4, bottom: 0, height: PH.b, lineHeight: `${PH.b}px`, fontFamily: TYPE, fontSize: 11, color: "#6A6A70", letterSpacing: 1 }}>VELDHOVEN · 44.7 s</div>
              </div>
              <svg width={1920} height={1080} style={SVG}>
                <g transform={`translate(${PIN0.x} ${PIN0.y - (1 - Math.min(1, pinIn)) * 60}) scale(${1 + 0.4 * (1 - Math.min(1, pinIn))})`} opacity={frame > pinLand - 12 ? 1 : 0}>
                  <PushPin x={0} y={0} s={1.2} />
                </g>
              </svg>
              <ImpactBurst at={pinLand} x={PIN0.x} y={PIN0.y} color="#FFC77A" radius={110} flatten={1} particles={6} seed="s06pin" />
              {/* the sticky note */}
              {frame >= noteAt ? (
                <svg width={1920} height={1080} style={SVG}>
                  <g transform={`translate(${NOTE.x + 260 * (1 - noteIn)} ${NOTE.y - 120 * (1 - noteIn)}) rotate(${NOTE.rot + 20 * (1 - noteIn)}) scale(${1 + 0.2 * (1 - Math.min(1, noteIn))})`}>
                    <StickyNote text="HOW?" p={noteInk} />
                  </g>
                </svg>
              ) : null}
            </FocusLayer>
          </DepthLayer>
          <DepthLayer depth="foreground">
            {/* desk-lamp pool from the top left, dust in it */}
            <Shaft id="s06lamp" x1={260} y1={-80} x2={900} y2={760} w1={160} w2={900} color="#FFC77A" opacity={0.26 * (1 - dim)} />
            <Motes seed="s06m" n={36} color="#FFE6C8" t={t} area={{ x: 200, y: 0, w: 1100, h: 900 }} size={2.2} opacity={0.45 * (1 - dim)} />
            <Bokeh seed="s06fg" n={5} colors={["#FFC77A", "#5BE0FF"]} rMin={60} rMax={120} area={{ x: -100, y: 820, w: 2100, h: 300 }} opacity={0.22} blur={14} />
            <AbsoluteFill style={{ background: "#04020C", opacity: dim }} />
            {/* the title, printed by a sweeping violet light */}
            {frame >= TT - 2 ? <Title scan={scan} scan2={scan2} glow={titleGlow} t={t} /> : null}
            <Grade shadows="#04121A" highlights="#FFE0B8" strength={0.42} />
            <AbsoluteFill style={{ background: "#FFFFFF", opacity: flash * 0.95 }} />
          </DepthLayer>
        </TactileStage>
      )}
    </AbsoluteFill>
  );
};

/** long-lens camera viewfinder HUD over the live feed */
const Viewfinder: React.FC<{ o: number; hunt: number; lock: number; t: number }> = ({ o, hunt, lock, t }) => {
  if (o <= 0) return null;
  const fx = 985, fy = 560, fs = 170 * (1.5 - 0.5 * Math.min(1.2, hunt));
  const col = lock ? "#7CFF9A" : "#FFFFFF";
  const corner = (x: number, y: number, sx: number, sy: number, len: number, w: number, c: string) => (
    <path d={`M ${x} ${y + sy * len} L ${x} ${y} L ${x + sx * len} ${y}`} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" />
  );
  return (
    <AbsoluteFill style={{ opacity: o }}>
      {/* lens eyecup darkening */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 62% 64% at 50% 52%, rgba(0,0,0,0) 62%, rgba(0,0,0,0.85) 100%)" }} />
      <svg width={1920} height={1080} style={SVG}>
        {corner(120, 100, 1, 1, 70, 5, "#FFFFFF")}
        {corner(1800, 100, -1, 1, 70, 5, "#FFFFFF")}
        {corner(120, 980, 1, -1, 70, 5, "#FFFFFF")}
        {corner(1800, 980, -1, -1, 70, 5, "#FFFFFF")}
        {/* focus box hunting, then locking green */}
        {corner(fx - fs / 2, fy - fs / 2, 1, 1, 28, 4, col)}
        {corner(fx + fs / 2, fy - fs / 2, -1, 1, 28, 4, col)}
        {corner(fx - fs / 2, fy + fs / 2, 1, -1, 28, 4, col)}
        {corner(fx + fs / 2, fy + fs / 2, -1, -1, 28, 4, col)}
        <line x1={960 - 24} y1={540} x2={960 + 24} y2={540} stroke="#FFFFFF" strokeOpacity={0.5} strokeWidth={2} />
        <line x1={960} y1={540 - 24} x2={960} y2={540 + 24} stroke="#FFFFFF" strokeOpacity={0.5} strokeWidth={2} />
        {/* exposure scale */}
        {Array.from({ length: 13 }, (_, i) => <rect key={i} x={760 + i * 33} y={i === 6 ? 930 : 936} width={3} height={i === 6 ? 22 : 12} fill="#FFFFFF" opacity={0.7} />)}
        <path d={`M ${960 + Math.sin(t * 0.3) * 30} 922 l -8 -10 h 16 Z`} fill="#FFC72C" />
      </svg>
      <div style={{ position: "absolute", left: 160, top: 128, fontFamily: TYPE, fontWeight: 700, fontSize: 30, color: "#FFFFFF", letterSpacing: 2, display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 18, height: 18, borderRadius: 9, background: "#FF2A2A", opacity: Math.floor(t / 20) % 2 ? 0.3 : 1 }} />
        REC
      </div>
      <div style={{ position: "absolute", right: 160, top: 128, fontFamily: TYPE, fontWeight: 700, fontSize: 28, color: "#FFFFFF", letterSpacing: 2 }}>800 mm · f/5.6</div>
      <div style={{ position: "absolute", left: 160, bottom: 118, fontFamily: TYPE, fontWeight: 700, fontSize: 26, color: "#FFFFFF", letterSpacing: 2, opacity: 0.85 }}>1/50000 s</div>
    </AbsoluteFill>
  );
};

/** "ONLY ONE COMPANY / CAN BUILD THIS MACHINE" revealed left→right by a violet scan line */
const Title: React.FC<{ scan: number; scan2: number; glow: number; t: number }> = ({ scan, scan2, glow, t }) => {
  const line = (text: string, size: number, top: number, s: number, track: number) => (
    <div style={{ position: "absolute", left: 0, right: 0, top, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: size, letterSpacing: track, color: "#FBF4FF", textShadow: `0 0 ${30 * glow}px rgba(180,107,255,0.9), 0 0 ${80 * glow}px rgba(122,58,224,0.7)`, clipPath: `inset(-40px ${Math.max(0, (1 - s) * 100)}% -40px 0)` }}>
      {text}
    </div>
  );
  const bar = (s: number, top: number, h: number) =>
    s > -0.02 && s < 1.04 ? (
      <div style={{ position: "absolute", left: s * 1920 - 6, top, width: 12, height: h, borderRadius: 6, background: "#FFFFFF", boxShadow: "0 0 30px 12px rgba(180,107,255,0.85), 0 0 90px 30px rgba(122,58,224,0.5)" }} />
    ) : null;
  return (
    <AbsoluteFill>
      {line("ONLY ONE COMPANY", 132, 368, scan, 6)}
      {line("CAN BUILD THIS MACHINE", 84, 540, scan2, 8)}
      {bar(scan, 360, 170)}
      {bar(scan2, 532, 120)}
      <div style={{ position: "absolute", left: 960 - 380, top: 664, width: 760, height: 4, borderRadius: 2, background: "linear-gradient(90deg, rgba(180,107,255,0), #B46BFF, rgba(180,107,255,0))", opacity: interpolate(scan2, [0.6, 1], [0, 0.8], clamp) * (0.8 + 0.2 * Math.sin(t * 0.2)) }} />
    </AbsoluteFill>
  );
};
