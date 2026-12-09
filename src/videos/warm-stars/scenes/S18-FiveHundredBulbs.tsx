/**
 * S18 · Five Hundred Bulbs (global 12796–13992, offset 12796)
 * voidNight · tiny-planet close-up → colossal log pull-back (two stages) → push onto a star.
 * Out of the Earth bead: a tiny night Earth. "Every power plant, car and phone": a power plant, a road of
 * cars and a city of phones pop up on its curve and run glowing cables up to one point; "on Earth
 * together": a big light bulb screws in there and lights — all of humanity's power, "≈ 20 trillion W".
 * "Type One means at least 500 times more": the camera rockets back — our bulb is one socket on a 25 × 20
 * board of 500; the other 499 light in a ripple from ours ("× 500"), then go dark again ("that far
 * away"). "How would anyone ever build Type Two?": pull back again — the whole board is a speck beside
 * a star ringed with dashed, unbuilt collectors. "Let's go back to our alien engineer": the star cools to
 * a red dwarf → matchMorph into the red star in her window.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, springAt, springTrack, breathe } from "../../../components/hybrid-kit";
import { Starfield, Chip } from "../props/space";
import { TinyEarth, Cables, Bulb, BulbDefs, BoardPlate, TypeIIStar, BULB, BOARD, STAR2, COLS, ROWS, OURS, cellCentre } from "../props/bulbs";
import { P6, W6 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const o = P6.S18.offset;
const L = (g: number) => g - o;
const K = (z: number, cx: number, cy: number) => ({ lz: Math.log(z), cx, cy });
const CAM_KEYS = [
  { frame: 0, value: K(1.55, 0, 300) },
  { frame: L(W6.power) - 10, value: K(1.2, 0, 220), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W6.onEarth) - 8, value: K(0.82, 0, -40), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W6.type1) - 4, value: K(0.034, BOARD.x0 + BOARD.w / 2, BOARD.y0 + BOARD.h / 2 - 1500), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W6.far) - 20, value: K(0.0085, 60000, 400), preset: "TACTILE_WEIGHT" as const },
  { frame: L(W6.lets), value: K(0.0094, STAR2.x, STAR2.y), preset: "TACTILE_WEIGHT" as const },
];
const camAt = (frame: number) => {
  const c = springTrack(frame, 60, CAM_KEYS);
  return { z: Math.exp(c.lz), cx: c.cx, cy: c.cy };
};
/** the star on screen when the morph starts */
export const S18_STAR_PATH = (() => {
  const c = camAt(P6.S18.duration - P6.S18.out);
  const x = 960 + c.z * (STAR2.x - c.cx);
  const y = 540 + c.z * (STAR2.y - c.cy);
  const r = STAR2.r * c.z;
  return `M ${x - r} ${y} A ${r} ${r} 0 1 0 ${x + r} ${y} A ${r} ${r} 0 1 0 ${x - r} ${y} Z`;
})();

const CELLS = Array.from({ length: COLS * ROWS }, (_, i) => {
  const c = i % COLS;
  const r = Math.floor(i / COLS);
  return { c, r, d: Math.hypot(c - OURS.c, r - OURS.r), ...cellCentre(c, r) };
}).filter((q) => !(q.c === OURS.c && q.r === OURS.r));

export const S18FiveHundredBulbs: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = (at: number, p: "HEAVY_SLAM" | "SNAPPY_POP" | "TACTILE_WEIGHT" = "HEAVY_SLAM") => springAt(frame, fps, p, at);
  const prog = (a: number, b: number) => interpolate(frame, [a, b], [0, 1], clamp);

  // ── camera (own world transform) ─────────────────────────────────────────
  const live = camAt(frame);
  const drift = 1 - prog(L(W6.lets) - 30, L(W6.lets));
  const cx = live.cx + (8 / live.z) * breathe(frame, fps, 6, "s18x") * drift;
  const cy = live.cy + (5 / live.z) * breathe(frame, fps, 7.5, "s18y") * drift;
  const z = live.z;
  const toScreen = (wx: number, wy: number) => ({ x: 960 + z * (wx - cx), y: 540 + z * (wy - cy) });

  // ── the tiny Earth and its bulb ──────────────────────────────────────────
  const plant = pop(L(W6.power) - 6);
  const road = pop(L(W6.car) - 6, "SNAPPY_POP");
  const city = pop(L(W6.phone) - 10);
  const phones = [0, 1, 2].map((k) => pop(L(W6.phone) + k * 4, "SNAPPY_POP"));
  const draw = [prog(L(W6.power) + 8, L(W6.power) + 40), prog(L(W6.car) + 6, L(W6.car) + 36), prog(L(W6.phone) + 8, L(W6.phone) + 40)];
  const bulbPop = pop(L(W6.together) - 8);
  const lit = prog(L(W6.together) + 4, L(W6.together) + 20);
  const flow = prog(L(W6.together), L(W6.together) + 16);

  // ── the board ─────────────────────────────────────────────────────────────
  const tB = L(W6.type1) + 6;
  const plate = prog(tB - 10, tB + 20);
  const header = pop(L(W6.type1) + 30);
  const tOn = L(W6.x500) - 4;
  const tOff = L(W6.so) - 4;
  const boardLit = (d: number) => prog(tOn + d * 2.6, tOn + d * 2.6 + 6) * (1 - prog(tOff + d * 1.6, tOff + d * 1.6 + 10));

  // ── Type II ───────────────────────────────────────────────────────────────
  const rise = pop(L(W6.how) - 14);
  const ring = prog(L(W6.build) - 6, L(W6.two) + 30);
  const red = prog(L(W6.lets) + 6, L(W6.alien) + 10);

  const bs = toScreen(BULB.x, BULB.y);
  const bulbR = BULB.r * z;
  const showChipsNear = z > 0.3;
  const st = toScreen(STAR2.x, STAR2.y);
  const sr = STAR2.r * z * Math.min(1, rise);
  const boardTop = toScreen(BOARD.x0 + BOARD.w / 2, BOARD.y0 + BOARD.h + 900);

  return (
    <TactileStage mode="voidNight" camera={{ x: 0, y: 0, push: 0, roll: 0.3 * breathe(frame, fps, 9, "s18roll") }} baseColor="#07061C" palette={{ shadow: "#05040F", accents: ["#FFB45A", "#7FE0FF", "#E2368F"] }} vignette={0.55}>
      <DepthLayer depth="farSky" parallax={0}>
        <Starfield count={190} seed="s18" opacity={0.9} />
      </DepthLayer>
      <DepthLayer depth="subject" parallax={0}>
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
          <BulbDefs />
          <g transform={`translate(960 540) scale(${z}) translate(${-cx} ${-cy})`}>
            <BoardPlate o={plate} header={header * Math.max(0, Math.min(1, (z - 0.014) / 0.01))} />
            {plate > 0.01
              ? CELLS.map((q, i) => {
                  const p = Math.min(1.08, springAt(frame, fps, "SNAPPY_POP", tB + q.d * 1.6));
                  if (p <= 0.01) return null;
                  const l = boardLit(q.d);
                  const by = q.y + BULB.y;
                  return (
                    <g key={i} transform={`translate(${q.x} ${by}) scale(${p})`}>
                      {l > 0.02 ? <circle cx={0} cy={0} r={BULB.r * 2.4} fill="url(#bl-halo-s)" opacity={l} /> : null}
                      <rect x={-BULB.r * 0.35} y={BULB.r * 0.8} width={BULB.r * 0.7} height={BULB.r * 0.7} rx={BULB.r * 0.12} fill="#5A4BB0" />
                      <circle cx={0} cy={0} r={BULB.r} fill={l > 0.02 ? `rgb(${42 + 213 * l},${33 + 200 * l},${96 + 70 * l})` : "#2A2160"} />
                      <circle cx={-BULB.r * 0.35} cy={-BULB.r * 0.35} r={BULB.r * 0.22} fill="#FFFFFF" opacity={0.18 + 0.3 * l} />
                    </g>
                  );
                })
              : null}
            <TinyEarth frame={frame} plant={plant} road={road} city={city} phones={phones} />
            <Cables draw={draw} flow={flow} frame={frame} />
            <Bulb x={BULB.x} y={BULB.y} r={BULB.r} lit={lit} pop={Math.min(1.08, bulbPop)} frame={frame} />
            <TypeIIStar rise={rise} red={red} ring={ring} frame={frame} />
          </g>
        </svg>
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        {showChipsNear ? (
          <>
            <KineticWrapper delay={L(W6.uses) + 4} exitAt={L(W6.type1) - 6} preset="SNAPPY_POP" style={{ left: bs.x + bulbR * 1.25, top: bs.y - 110 }} origin="0% 50%" from={{ x: -30, y: 0 }}>
              <Chip text="all of humanity" size={30} color="#2A0E44" bg="#B3A4F5" />
            </KineticWrapper>
            <KineticWrapper delay={L(W6.tw20) - 4} exitAt={L(W6.type1) - 6} preset="HEAVY_SLAM" style={{ left: bs.x + bulbR * 1.25, top: bs.y - 40 }} origin="0% 50%" from={{ x: -40, y: 0 }}>
              <Chip text="≈ 20 trillion W" size={54} color="#2A0E44" bg="#FFE36A" />
            </KineticWrapper>
          </>
        ) : null}
        {frame > tB ? (
          <KineticWrapper delay={tB + 20} preset="SNAPPY_POP" style={{ left: bs.x - 42, top: bs.y - Math.max(70, bulbR * 2.2) - 40 }} origin="50% 100%" from={{ x: 0, y: -24 }}>
            <Chip text="us" size={30} color="#2A0E44" bg="#7FE0FF" />
          </KineticWrapper>
        ) : null}
        <KineticWrapper delay={L(W6.x500)} exitAt={tOff} preset="HEAVY_SLAM" style={{ left: 1560, top: 480 }} origin="50% 50%" from={{ x: 0, y: 40 }}>
          <Chip text="× 500" size={62} color="#2A0E44" bg="#FFE36A" />
        </KineticWrapper>
        {frame > L(W6.far) - 20 ? (
          <KineticWrapper delay={L(W6.far) - 6} exitAt={L(W6.lets) + 4} preset="SNAPPY_POP" style={{ left: boardTop.x - 62, top: boardTop.y }} origin="50% 0%" from={{ x: 0, y: -20 }}>
            <Chip text="type I" size={30} color="#FFF3F8" bg="#E2368F" />
          </KineticWrapper>
        ) : null}
        {rise > 0.01 ? (
          <>
            <KineticWrapper delay={L(W6.type2) - 2} exitAt={L(W6.lets) + 4} preset="HEAVY_SLAM" style={{ left: st.x + sr * 0.62, top: st.y - sr * 1.12 }} origin="0% 100%" from={{ x: -30, y: 20 }}>
              <Chip text="type II" size={48} color="#2A0E44" bg="#FFB45A" />
            </KineticWrapper>
            <KineticWrapper delay={L(W6.twoEnd) - 8} exitAt={L(W6.lets) + 4} preset="HEAVY_SLAM" style={{ left: st.x - 60, top: st.y - 110 }} origin="50% 50%" from={{ x: 0, y: -30 }}>
              <div style={{ fontFamily: "Nunito, ui-rounded, system-ui, sans-serif", fontWeight: 900, fontSize: 180, color: "#2A0E44", lineHeight: 1, opacity: 0.85 }}>?</div>
            </KineticWrapper>
          </>
        ) : null}
      </DepthLayer>
    </TactileStage>
  );
};
