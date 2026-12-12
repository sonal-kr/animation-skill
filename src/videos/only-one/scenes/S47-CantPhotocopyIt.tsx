/**
 * S47 · Can't Photocopy It (global 27405–28159, offset 27405) — a night office copy room, a big floor copier with a
 * scale model of the machine on its glass. "So to copy it": the lid swings down and props on the model, START.
 * "you wouldn't copy one machine": the display reads COPY · 1 MACHINE, the scan light sweeps… and gets struck out.
 * "You'd have to copy Zeiss": the first copy is a factory, ZEISS (Oberkochen), held up to us; "and Trumpf": a second,
 * TRUMPF (Ditzingen); "and hundreds of tiny specialist companies": the copier goes into overdrive, sheets of small
 * workshops (valves, sensors, ceramics, magnets…) burst into the air and pile up across the room, COPIES counting.
 * "and 40 years of mistakes": the display reads 40 YEARS OF MISTAKES, one more scan, a sheet rises with that header…
 * "nobody wrote down": its page is blank; the display turns amber, ORIGINAL NOT FOUND, blank sheets flutter down.
 * Part 13 ("Even delivering it is an operation.") opens on the last frame.
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, springAt, springTrack, ImpactBurst, rand } from "../../../components/hybrid-kit";
import { Grade, SVG, Motes, FONT } from "../props/cine";
import { Pill } from "../props/camera";
import { EuvMachine } from "../props/machine";
import { CopyRoom, CopierBody, CopierLid, CopySheet, CP, SLOT, DISPLAY, FLOOR_Y, type SheetKind } from "../props/copier";
import { P12, W12 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const NAMES = ["valves", "sensors", "ceramics", "magnets", "bearings", "cables", "pumps", "glass", "coatings", "motors", "seals", "software", "lenses", "filters", "bolts", "clamps"];
const N = 64;
type Flight = { t0: number; d: number; end: { x: number; y: number }; peak: number; w: number; spin: number; name: string };

export const S47CantPhotocopyIt: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P12.S47.offset;
  const L = (g: number) => g - o;
  const t = frame + 2100;

  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 1.3, fx: 1060, fy: 600 } },
    { frame: L(W12.youd) + 20, value: { z: 1.0, fx: 960, fy: 540 } },
    { frame: L(W12.hundreds) - 6, value: { z: 0.94, fx: 960, fy: 560 } },
    { frame: L(W12.mistakes) - 6, value: { z: 1.08, fx: 960, fy: 520 } },
  ]);
  const z = cam.z * (1 + 0.003 * Math.sin(frame / 33));
  const world: React.CSSProperties = { transform: `translate(${960 - cam.fx * z}px, ${540 - cam.fy * z}px) scale(${z})`, transformOrigin: "0 0" };
  const toScreen = (p: { x: number; y: number }) => ({ x: 960 + (p.x - cam.fx) * z, y: 540 + (p.y - cam.fy) * z });

  // ── lid, start, scans ──
  const close = springAt(frame, fps, "HEAVY_SLAM", L(W12.copy) - 8);
  const lidDeg = 90 - 52 * close;
  const start = interpolate(frame, [L(W12.copy) + 10, L(W12.copy) + 16, L(W12.copy) + 50], [0, 1, 0.2], clamp);
  const sweep = (f0: number, f1: number) => {
    const k = interpolate(frame, [f0, f1], [0, 1], clamp);
    return { on: k > 0 && k < 1 ? Math.sin(k * Math.PI) ** 0.4 : 0, x: CP.x0 + 40 + (CP.x1 - CP.x0 - 120) * k };
  };
  const scans = [sweep(L(W12.wouldnt) - 4, L(W12.machine3)), sweep(L(W12.youd), L(W12.zeiss) - 18), sweep(L(W12.forty) + 4, L(W12.mistakes) - 12)];
  const scan = scans.reduce((a, s) => (s.on > a.on ? s : a), { on: 0, x: CP.x0 });
  const overdrive = interpolate(frame, [L(W12.hundreds) - 6, L(W12.hundreds) + 10, L(W12.forty) - 8, L(W12.forty)], [0, 1, 1, 0], clamp);
  const shake = Math.sin(frame * 2.1) * (0.3 * scan.on + 1.2 * overdrive);
  const NOBODY = L(W12.nobody) - 2;
  const beacon = frame >= NOBODY ? 0.5 + 0.5 * Math.cos(((frame - NOBODY) / 24) * Math.PI * 2) : 0;

  // ── the copies ──
  const hero = (word: number, to: { x: number; y: number }, rot: number) => {
    const k = springAt(frame, fps, "HEAVY_SLAM", L(word) - 16);
    const away = springAt(frame, fps, "TACTILE_WEIGHT", L(W12.hundreds) - 4);
    const x = SLOT.x + (to.x - SLOT.x) * k;
    const y = SLOT.y + (to.y - SLOT.y) * k - Math.sin(Math.min(1, k) * Math.PI) * 80 + away * 760;
    return { x, y, w: 60 + 270 * Math.min(1.08, k), rot: rot * k + away * rot * 3, o: k > 0.02 ? 1 : 0 };
  };
  const zeiss = hero(W12.zeiss, { x: 600, y: 470 }, -6);
  const trumpf = hero(W12.trumpf, { x: 1320, y: 470 }, 5);
  const B0 = L(W12.hundreds) - 6, B1 = L(W12.forty) - 10;
  const flights: Flight[] = Array.from({ length: N }, (_, i) => ({
    t0: B0 + (B1 - B0) * Math.sqrt(i / N),
    d: 44 + rand(`s47d${i}`) * 18,
    end: { x: -160 + rand(`s47x${i}`) * 2240, y: 840 + rand(`s47y${i}`) * 300 },
    peak: 120 + rand(`s47p${i}`) * 300,
    w: 110 + rand(`s47w${i}`) * 70,
    spin: (rand(`s47s${i}`) - 0.5) * 720,
    name: NAMES[i % NAMES.length],
  }));
  const copies = Math.round(2 + flights.filter((f) => frame >= f.t0).length * 4.7);
  const mist = springAt(frame, fps, "HEAVY_SLAM", L(W12.mistakes) - 10);
  const blankGlow = interpolate(frame, [NOBODY, NOBODY + 10, NOBODY + 60], [0, 1, 0.3], clamp);
  const flutter = [0, 1, 2, 3].map((i) => ({ t0: NOBODY + 8 + i * 16, x0: 320 + i * 420, rot: (i % 2 ? 1 : -1) * 20 }));

  // ── the display ──
  const D = (lines: string[], color = "#7FFFD0", size = 15) => (
    <g>
      {lines.map((s, i) => (
        <text key={i} x={DISPLAY.x + DISPLAY.w / 2} y={DISPLAY.y + DISPLAY.h / 2 + 6 + (i - (lines.length - 1) / 2) * (size + 4)} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={size} letterSpacing={1} fill={color}>{s}</text>
      ))}
    </g>
  );
  const display =
    frame >= NOBODY ? (
      <g>
        <rect x={DISPLAY.x} y={DISPLAY.y} width={DISPLAY.w} height={DISPLAY.h} rx={6} fill="#3A2400" />
        {D(["ORIGINAL", "NOT FOUND"], beacon > 0.4 ? "#FFD27A" : "#FFB030", 16)}
      </g>
    ) : frame >= L(W12.forty) - 4 ? D(["40 YEARS OF", "MISTAKES"], "#7FFFD0", 15)
    : frame >= B0 ? D(["COPIES", String(copies)], "#7FFFD0", 17)
    : frame >= L(W12.youd) ? D(["COPYING…"], "#7FFFD0", 18)
    : frame >= L(W12.wouldnt) - 4 ? (
      <g>
        {D(["COPY ×1", "1 MACHINE"], "#7FFFD0", 15)}
        {frame >= L(W12.machine3) ? <line x1={DISPLAY.x + 22} y1={DISPLAY.y + DISPLAY.h / 2 + 15} x2={DISPLAY.x + DISPLAY.w - 22} y2={DISPLAY.y + DISPLAY.h / 2 + 4} stroke="#FF5A6A" strokeWidth={4} strokeLinecap="round" /> : null}
      </g>
    )
    : D(["READY"], "#7FFFD0", 18);

  const sheetAt = (f: Flight, i: number) => {
    const k = interpolate(frame, [f.t0, f.t0 + f.d], [0, 1], clamp);
    if (k <= 0) return null;
    const x = SLOT.x + (f.end.x - SLOT.x) * k;
    const y = SLOT.y + (f.end.y - SLOT.y) * k - Math.sin(k * Math.PI) * f.peak * 1.6;
    const sheet: SheetKind = { kind: "factory", name: f.name };
    return <CopySheet key={i} x={x} y={y} w={f.w * (0.5 + 0.5 * Math.min(1, k * 3))} rot={f.spin * k} tilt={k >= 1 ? 0.7 : 0.2 * Math.sin(k * 9)} sheet={sheet} />;
  };

  return (
    <TactileStage mode="voidNight" baseColor="#0E1A1E" palette={{ shadow: "#081012", accents: ["#BFFFE6", "#FFB830", "#B46BFF"] }} vignette={0.5} grain={0.05}>
      <DepthLayer depth="subject">
        <AbsoluteFill style={world}>
          <svg width={1920} height={1080} style={SVG}>
            <CopyRoom t={t} tube={0.85 + 0.15 * Math.sin(t * 0.9) * Math.sin(t * 0.31)} />
            {/* landed sheets lie on the floor behind the copier's front */}
            {flights.map((f, i) => (frame >= f.t0 + f.d && f.end.y < FLOOR_Y + 20 ? sheetAt(f, i) : null))}
            <CopierBody scan={scan.on} scanX={scan.x} shake={shake} display={display} beacon={beacon} start={start} />
            <CopierLid deg={lidDeg} leak={scan.on} shake={shake} />
            <g transform={`translate(${shake * 3} ${-Math.abs(shake) * 2})`}>
              <EuvMachine x={948} y={562} s={0.15} t={t} pipes={false} id="s47m" keyLight="#DFFFF0" ambient="#7FC8C0" />
            </g>
            {/* the pile on the output tray */}
            {Array.from({ length: Math.min(22, Math.max(0, Math.round((copies - 2) / 14))) }, (_, i) => (
              <polygon key={i} points={`${SLOT.x - 30},${SLOT.y + 22 - i * 3} ${SLOT.x - 210},${SLOT.y + 52 - i * 3} ${SLOT.x - 190},${SLOT.y + 58 - i * 3} ${SLOT.x - 12},${SLOT.y + 28 - i * 3}`} fill={i % 2 ? "#F4F6F0" : "#E6EAE2"} />
            ))}
            {flights.map((f, i) => (frame < f.t0 + f.d || f.end.y >= FLOOR_Y + 20 ? sheetAt(f, i) : null))}
            <Motes seed="s47m" n={30} color="#DFFFF0" t={t} area={{ x: 200, y: 60, w: 1520, h: 800 }} size={2} opacity={0.3} />
          </svg>
          <ImpactBurst at={L(W12.copy) + 6} x={1100} y={500} color="#DFFFF0" radius={200} flatten={0.6} particles={6} seed="s47lid" />
        </AbsoluteFill>
      </DepthLayer>
      <DepthLayer depth="foreground">
        <svg width={1920} height={1080} style={SVG}>
          <CopySheet x={toScreen(zeiss).x} y={toScreen(zeiss).y} w={zeiss.w * z} rot={zeiss.rot} sheet={{ kind: "factory", name: "ZEISS", town: "Oberkochen · Germany", big: true }} o={zeiss.o} />
          <CopySheet x={toScreen(trumpf).x} y={toScreen(trumpf).y} w={trumpf.w * z} rot={trumpf.rot} sheet={{ kind: "factory", name: "TRUMPF", town: "Ditzingen · Germany", big: true }} o={trumpf.o} />
          {mist > 0.01 ? (
            <CopySheet
              x={toScreen({ x: SLOT.x + (960 - SLOT.x) * Math.min(1, mist), y: SLOT.y + (470 - SLOT.y) * mist - Math.sin(Math.min(1, mist) * Math.PI) * 90 }).x}
              y={toScreen({ x: SLOT.x + (960 - SLOT.x) * Math.min(1, mist), y: SLOT.y + (470 - SLOT.y) * mist - Math.sin(Math.min(1, mist) * Math.PI) * 90 }).y}
              w={(70 + 300 * Math.min(1.08, mist)) * z}
              rot={-3 * mist + Math.sin(frame / 20) * 1.5}
              sheet={{ kind: "blank", header: "MISTAKES · 40 YEARS" }}
              glow={blankGlow}
            />
          ) : null}
          {flutter.map((f, i) => {
            const k = interpolate(frame, [f.t0, f.t0 + 120], [0, 1], clamp);
            if (k <= 0) return null;
            const p = toScreen({ x: f.x0 + Math.sin(k * 7 + i) * 60, y: 120 + k * 900 });
            return <CopySheet key={i} x={p.x} y={p.y} w={150 * z} rot={f.rot + Math.sin(k * 9 + i) * 25} tilt={0.3 + 0.3 * Math.sin(k * 11 + i)} sheet={{ kind: "blank", header: "MISTAKES" }} o={0.95} />;
          })}
        </svg>
        <Pill frame={frame} fps={fps} at={L(W12.wouldnt)} out={L(W12.youd) + 4} x={toScreen({ x: 1255, y: 470 }).x} y={toScreen({ x: 1255, y: 470 }).y} color="#DFFFF0" bg="rgba(8,20,22,0.9)" size={40}>
          copy 1 machine?
        </Pill>
        <Pill frame={frame} fps={fps} at={L(W12.hundreds) + 6} out={L(W12.forty) - 10} x={960} y={110} color="#DFFFF0" bg="rgba(8,20,22,0.9)" size={44}>
          + hundreds of tiny specialists
        </Pill>
        <Pill frame={frame} fps={fps} at={NOBODY + 4} x={960} y={110} color="#FFD27A" bg="rgba(40,24,4,0.92)" size={46}>
          nobody wrote it down
        </Pill>
        <Grade shadows="#081418" highlights="#DFFFF0" strength={0.2} />
      </DepthLayer>
    </TactileStage>
  );
};
