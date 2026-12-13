/**
 * S10 · Something Richer (global 5566–6272)
 * Inside the "sky" tag (13180) after the dive. Front-on macro on one tag under a soft spotlight, then a long pull-back.
 *  · "means nothing on its own" → the tag alone, three "?" bob around it; chapter card STEP 2 · WORDS BECOME PLACES.
 *  · "So each token becomes something richer" → the tag squashes, a slot lights on its edge and a tape of number cells
 *    unspools from it (value printed + a small up/down bar per cell).
 *  · "A list of thousands of numbers" → the camera pulls far back while the tape snakes row by row into a 64 × 64
 *    heat panel (palette ramp by value), counter → 4,096 NUMBERS · ONE TOKEN.
 *  · "Think of them as coordinates" → the panel slides left; a 3-axis gizmo slams in; the first three values fly onto
 *    directions 1, 2, 3; "coordinates" → the point lands with dashed guides; +4,093 more directions fan behind.
 *  · "An address for meaning" → a map pin rises from the point (word chip "sky"), the address card slams in.
 * Exit: matchMorph (this pin → the same pin standing on the meaning map).
 */
import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, ImpactBurst, springAt, springTrack, threePhaseEntry, elasticSquash, breathe, rand, rgba, mix, shade } from "../../../components/hybrid-kit";
import { Bokeh, Grade, Motes, SVG, FONT } from "../../only-one/props/cine";
import { AskDefs } from "../props/blocks";
import { MapPin, pinPath } from "../props/pin";
import { PAL } from "../props/palette";
import { P3, W3 } from "../cues";

const TAG_ID = 13180;
const TAG_C = PAL.azure;
const TS = 2;
const TAG_H = 74;
const TAG_W = String(TAG_ID).length * 26 + 56;

const COLS = 64;
const ROWS = 64;
const N = COLS * ROWS;
const PITCH = 90;
const CELL = 80;
const GX0 = 250;
const cellPos = (k: number) => {
  const r = Math.floor(k / COLS);
  const c = r % 2 === 0 ? k % COLS : COLS - 1 - (k % COLS);
  return { x: GX0 + c * PITCH + PITCH / 2, y: r * PITCH };
};
const GRID_CX = GX0 + (COLS * PITCH) / 2;
const GRID_CY = ((ROWS - 1) * PITCH) / 2;

const FIX = [0.62, 0.48, 0.71, -0.13, 0.05, -0.44, 0.27, 0.91, -0.68, 0.12, -0.31, 0.56, -0.87, 0.2, 0.38, -0.05, 0.74, -0.59];
const val = (k: number) => {
  if (k < FIX.length) return FIX[k];
  const x = rand(`s10v${k}`, -1, 1);
  return Math.sign(x) * Math.pow(Math.abs(x), 1.4);
};
const RAMP = [PAL.magenta, PAL.pink, PAL.purple, PAL.violet, PAL.blue, PAL.azure, PAL.cyan, PAL.lime];
const rampAt = (v: number) => {
  const p = ((Math.max(-1, Math.min(1, v)) + 1) / 2) * (RAMP.length - 1);
  const i = Math.min(RAMP.length - 2, Math.floor(p));
  return mix(RAMP[i], RAMP[i + 1], p - i);
};
const fmt = (v: number) => `${v < 0 ? "−" : ""}${Math.abs(v).toFixed(2)}`;

/** the coordinate gizmo (screen space) */
const O = { x: 1335, y: 690 };
const AX = [
  { d: { x: 330, y: 95 }, c: PAL.cyan, name: "1" },
  { d: { x: 0, y: -360 }, c: PAL.pink, name: "2" },
  { d: { x: -200, y: 110 }, c: PAL.yellow, name: "3" },
];
const at = (a: number[]) => ({ x: O.x + a[0] * AX[0].d.x + a[1] * AX[1].d.x + a[2] * AX[2].d.x, y: O.y + a[0] * AX[0].d.y + a[1] * AX[1].d.y + a[2] * AX[2].d.y });
const PT = at([FIX[0], FIX[1], FIX[2]]);
const PIN_R = 46;
export const S10_PIN_PATH = pinPath(PT.x, PT.y, PIN_R);

export const S10SomethingRicher: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P3.S10.offset;
  const t = frame;

  // ── camera (log zoom so the pull-back feels like one steady dolly)
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { fx: 0, fy: 0, lz: Math.log(1.25) } },
    { frame: L(W3.becomes) - 12, value: { fx: 470, fy: 0, lz: Math.log(1.0) }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.list) - 22, value: { fx: GRID_CX, fy: GRID_CY - 420, lz: Math.log(0.145) }, preset: "TACTILE_WEIGHT" },
    { frame: L(W3.think) - 16, value: { fx: GRID_CX + 2450, fy: GRID_CY - 330, lz: Math.log(0.13) }, preset: "TACTILE_WEIGHT" },
  ]);
  const z = Math.exp(cam.lz) * (1 + 0.004 * breathe(frame, fps, 4, "s10z"));
  const toScreen = (x: number, y: number) => ({ x: 960 + (x - cam.fx) * z, y: 540 + (y - cam.fy) * z });

  // ── tape length
  const aA = L(W3.something) - 4;
  const bB = L(W3.list) - 12;
  const eB = L(W3.numbersEnd);
  const pA = Math.max(0, Math.min(1, (frame - aA) / 80));
  const nA = 18 * (1 - Math.pow(1 - pA, 2));
  const pB = Math.max(0, Math.min(1, (frame - bB) / (eB - bB)));
  const nF = frame < bB ? nA : 18 + (N - 18) * Math.pow(pB, 1.8);
  const n = Math.floor(nF);
  const full = n >= N;

  // ── tag
  const sq = elasticSquash(frame, fps, L(W3.becomes) - 2, 0.12);
  const slot = springAt(frame, fps, "SNAPPY_POP", L(W3.becomes));
  const qOut = springAt(frame, fps, "TACTILE_WEIGHT", L(W3.so) - 4);

  // ── chapter card
  const titleOut = springAt(frame, fps, "TACTILE_WEIGHT", L(W3.ownEnd) + 6);
  const dim = Math.max(0, 1 - titleOut) * Math.min(1, Math.max(0, frame - (L(W3.nothing) - 10)) / 6);

  // ── counter
  const cntE = threePhaseEntry({ frame, fps, delay: L(W3.list) - 6, preset: "HEAVY_SLAM", from: { x: 0, y: -40 } });
  const cntPop = threePhaseEntry({ frame, fps, delay: eB, preset: "SNAPPY_POP", mode: "emphasis" });

  // ── gizmo
  const gz = springAt(frame, fps, "HEAVY_SLAM", L(W3.think) - 12);
  const gzE = threePhaseEntry({ frame, fps, delay: L(W3.think) - 12, preset: "HEAVY_SLAM", from: { x: 120, y: 0 } });
  const DEP = [L(W3.think) - 4, L(W3.them) - 4, L(W3.as) - 2];
  const ptE = threePhaseEntry({ frame, fps, delay: L(W3.coordinates) - 4, preset: "HEAVY_SLAM" });
  const guides = springAt(frame, fps, "SNAPPY_POP", L(W3.coordinates) - 2);
  const fan = springAt(frame, fps, "TACTILE_WEIGHT", L(W3.coordinates) + 8);
  const pinE = threePhaseEntry({ frame, fps, delay: L(W3.address) - 10, preset: "HEAVY_SLAM", from: { x: 0, y: -90 } });
  const chip = springAt(frame, fps, "SNAPPY_POP", L(W3.address) + 6);
  const card = threePhaseEntry({ frame, fps, delay: L(W3.for) - 6, preset: "HEAVY_SLAM", from: { x: 0, y: 60 } });
  const mean = Math.max(0, 1 - Math.abs(frame - (L(W3.meaning) + 6)) / 24);
  const meant = frame >= L(W3.meaning) - 2;

  const textOn = z > 0.42;
  const tapeHead = cellPos(Math.min(N - 1, n));

  return (
    <TactileStage mode="voidNight" baseColor={PAL.ink} palette={{ shadow: PAL.ink, accents: [PAL.cyan, PAL.pink, PAL.yellow] }} vignette={0.55} grain={0.05}>
      <AbsoluteFill style={{ background: `radial-gradient(ellipse at 60% 42%, ${rgba(PAL.violet, 0.8)} 0%, ${rgba(PAL.blue, 0.55)} 34%, ${PAL.ink} 74%)` }} />
      {/* far plane: faint giant values drifting (barely moves with the camera) */}
      <svg width={1920} height={1080} style={SVG}>
        <g transform={`translate(960 540) scale(${Math.pow(z, 0.25)}) translate(${-cam.fx * 0.04} ${-cam.fy * 0.04})`}>
          {Array.from({ length: 36 }, (_, i) => {
            const x = rand(`s10fx${i}`, -1500, 1500);
            const y = rand(`s10fy${i}`, -900, 900) + Math.sin(t / 90 + i) * 12;
            const v = rand(`s10fv${i}`, -1, 1);
            return (
              <text key={i} x={x} y={y} fontFamily={FONT} fontWeight={900} fontSize={rand(`s10fs${i}`, 50, 150)} fill={i % 3 ? PAL.azure : PAL.purple} opacity={rand(`s10fo${i}`, 0.05, 0.12)}>{fmt(v)}</text>
            );
          })}
        </g>
      </svg>
      <Bokeh seed="s10b" n={24} colors={[PAL.cyan, PAL.pink, PAL.purple]} rMin={8} rMax={22} opacity={0.32} blur={5} />

      {/* world: tag + tape/panel */}
      <svg width={1920} height={1080} style={SVG}>
        <AskDefs />
        <defs>
          <radialGradient id="s10spot">
            <stop offset="0" stopColor={rgba(PAL.azure, 0.55)} />
            <stop offset="0.5" stopColor={rgba(PAL.violet, 0.2)} />
            <stop offset="1" stopColor={rgba(PAL.violet, 0)} />
          </radialGradient>
        </defs>
        <g transform={`translate(960 540) scale(${z}) translate(${-cam.fx} ${-cam.fy})`}>
          <ellipse cx={0} cy={0} rx={560} ry={420} fill="url(#s10spot)" />
          {/* panel backing (appears as the snake fills) */}
          {pB > 0 ? (
            <rect x={GX0 - 40} y={-PITCH / 2 - 40} width={COLS * PITCH + 80} height={ROWS * PITCH + 80} rx={60} fill={rgba(PAL.night, 0.75 * Math.min(1, pB * 4))} stroke={rgba(PAL.azure, 0.6 * Math.min(1, pB * 4))} strokeWidth={14} />
          ) : null}
          {/* cells */}
          {Array.from({ length: frame < aA ? 0 : Math.min(N, Math.ceil(nF)) }, (_, k) => {
            const p = cellPos(k);
            const v = val(k);
            const age = nF - k;
            const sc = textOn ? Math.min(1, 0.45 + age * 0.25) : 1;
            const c = rampAt(v);
            const hiI = [0, 1, 2].indexOf(k);
            const hi = hiI >= 0 ? Math.max(0, Math.min(1, (frame - (DEP[hiI] - 10)) / 6)) : 0;
            if (!textOn) {
              return <rect key={k} x={p.x - CELL / 2} y={p.y - CELL / 2} width={CELL} height={CELL} rx={14} fill={c} opacity={0.92} stroke={hi > 0 ? PAL.white : "none"} strokeWidth={hi > 0 ? 26 * hi : 0} />;
            }
            const bh = Math.abs(v) * 20;
            return (
              <g key={k} transform={`translate(${p.x} ${p.y}) scale(${sc})`}>
                <rect x={-CELL / 2 + 4} y={-CELL / 2 + 7} width={CELL} height={CELL} rx={14} fill={shade(c, 0.55)} />
                <rect x={-CELL / 2} y={-CELL / 2} width={CELL} height={CELL} rx={14} fill={mix(PAL.night, c, 0.35)} stroke={c} strokeWidth={4} />
                <text x={0} y={-6} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={24} fill={PAL.white} style={{ fontVariantNumeric: "tabular-nums" }}>{fmt(v)}</text>
                <path d="M -26 22 L 26 22" stroke={rgba(PAL.white, 0.3)} strokeWidth={2} />
                <rect x={-7} y={v >= 0 ? 22 - bh : 22} width={14} height={Math.max(2, bh)} rx={4} fill={v >= 0 ? PAL.cyan : PAL.pink} />
              </g>
            );
          })}
          {/* spool at the head of the tape (close-up only) */}
          {frame >= aA && textOn && !full ? (
            <g transform={`translate(${tapeHead.x + PITCH * 0.55} ${tapeHead.y})`}>
              <rect x={-22} y={-62} width={44} height={124} rx={22} fill={PAL.deep} stroke={PAL.cyan} strokeWidth={4} />
              {[0, 1, 2, 3].map((s) => {
                const yy = (((t * 9 + s * 31) % 124) - 62);
                return <path key={s} d={`M -14 ${yy} L 14 ${yy}`} stroke={rgba(PAL.cyan, 0.6)} strokeWidth={4} strokeLinecap="round" />;
              })}
              <rect x={-26} y={-70} width={52} height={140} rx={26} fill={rgba(PAL.cyan, 0.25)} filter="url(#ab-blur12)" />
            </g>
          ) : null}
          {/* the tag */}
          <g transform={`translate(0 0) scale(${TS * sq.scaleX} ${TS * sq.scaleY})`}>
            <rect x={-TAG_W / 2 - 12} y={-TAG_H / 2 - 12} width={TAG_W + 24} height={TAG_H + 24} rx={(TAG_H + 24) / 2} fill={rgba(TAG_C, 0.35 + 0.3 * slot)} filter="url(#ab-blur12)" />
            <rect x={-TAG_W / 2 + 4} y={-TAG_H / 2 + 8} width={TAG_W} height={TAG_H} rx={TAG_H / 2} fill={shade(TAG_C, 0.45)} />
            <rect x={-TAG_W / 2} y={-TAG_H / 2} width={TAG_W} height={TAG_H} rx={TAG_H / 2} fill={PAL.ink} stroke={TAG_C} strokeWidth={5} />
            <text x={0} y={14} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill={TAG_C} style={{ fontVariantNumeric: "tabular-nums" }}>{TAG_ID}</text>
            <text x={0} y={-TAG_H / 2 - 16} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} fill={rgba(PAL.white, 0.55)}>token “sky”</text>
            {slot > 0.01 ? <rect x={TAG_W / 2 - 10} y={-TAG_H / 2 + 12} width={8} height={(TAG_H - 24) * Math.min(1, slot)} rx={4} fill={PAL.cyan} /> : null}
          </g>
          {/* "?" around the lone tag */}
          {[{ x: -330, y: -170, c: PAL.pink }, { x: 320, y: -190, c: PAL.yellow }, { x: 360, y: 130, c: PAL.cyan }].map((q, i) => {
            const e = threePhaseEntry({ frame, fps, delay: L(W3.means) - 4 + i * 4, preset: "SNAPPY_POP", from: { x: 0, y: 30 } });
            const o = e.opacity * (1 - Math.min(1, qOut));
            if (o < 0.01) return null;
            return (
              <text key={i} x={q.x + e.x} y={q.y + e.y + Math.sin(t / 14 + i * 2) * 10} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={110 * e.scale} fill={q.c} opacity={o} transform={`rotate(${(i - 1) * 12} ${q.x} ${q.y})`}>?</text>
            );
          })}
        </g>
      </svg>

      {/* gizmo + pin (screen space) */}
      <svg width={1920} height={1080} style={SVG}>
        <AskDefs />
        {gz > 0.01 ? (
          <g transform={`translate(${gzE.x} ${gzE.y})`} opacity={gzE.opacity}>
            {/* ground parallelogram (directions 1 × 3) */}
            <path d={`M ${O.x} ${O.y} L ${O.x + AX[0].d.x} ${O.y + AX[0].d.y} L ${O.x + AX[0].d.x + AX[2].d.x} ${O.y + AX[0].d.y + AX[2].d.y} L ${O.x + AX[2].d.x} ${O.y + AX[2].d.y} Z`} fill={rgba(PAL.blue, 0.35)} stroke={rgba(PAL.azure, 0.4)} strokeWidth={2} />
            {[0.25, 0.5, 0.75].map((k) => (
              <g key={k} stroke={rgba(PAL.azure, 0.25)} strokeWidth={2}>
                <path d={`M ${O.x + AX[0].d.x * k} ${O.y + AX[0].d.y * k} l ${AX[2].d.x} ${AX[2].d.y}`} />
                <path d={`M ${O.x + AX[2].d.x * k} ${O.y + AX[2].d.y * k} l ${AX[0].d.x} ${AX[0].d.y}`} />
              </g>
            ))}
            {/* more directions, fanned behind */}
            {fan > 0.01
              ? Array.from({ length: 12 }, (_, i) => {
                  const a = -Math.PI * (0.08 + i * 0.075);
                  const len = 300 * Math.min(1, fan) * (0.75 + 0.25 * Math.sin(i * 2.1));
                  return <path key={i} d={`M ${O.x} ${O.y} l ${Math.cos(a) * len} ${Math.sin(a) * len}`} stroke={[PAL.purple, PAL.sky, PAL.lime, PAL.magenta][i % 4]} strokeWidth={3} strokeDasharray="6 10" opacity={0.45} />;
                })
              : null}
            {AX.map((a, i) => {
              const p = Math.min(1, Math.max(0, gz - i * 0.08));
              const ex = O.x + a.d.x * 1.08 * p;
              const ey = O.y + a.d.y * 1.08 * p;
              const ang = Math.atan2(a.d.y, a.d.x);
              return (
                <g key={i}>
                  <path d={`M ${O.x} ${O.y} L ${ex} ${ey}`} stroke={shade(a.c, 0.45)} strokeWidth={16} strokeLinecap="round" />
                  <path d={`M ${O.x} ${O.y} L ${ex} ${ey}`} stroke={a.c} strokeWidth={9} strokeLinecap="round" />
                  <polygon points={`0,-16 30,0 0,16`} fill={a.c} transform={`translate(${ex} ${ey}) rotate(${(ang * 180) / Math.PI})`} />
                  {[0.25, 0.5, 0.75, 1].map((k) => (
                    <circle key={k} cx={O.x + a.d.x * k * p} cy={O.y + a.d.y * k * p} r={5} fill={PAL.white} opacity={0.7 * p} />
                  ))}
                  <g transform={`translate(${O.x + a.d.x * 1.3} ${O.y + a.d.y * 1.3})`} opacity={p}>
                    <circle r={30} fill={PAL.ink} stroke={a.c} strokeWidth={5} />
                    <text y={12} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={34} fill={a.c}>{a.name}</text>
                  </g>
                </g>
              );
            })}
            <circle cx={O.x} cy={O.y} r={12} fill={PAL.white} />
            {fan > 0.3 ? (
              <text x={O.x + 70} y={O.y - 300} fontFamily={FONT} fontWeight={900} fontSize={30} fill={rgba(PAL.white, 0.75 * Math.min(1, (fan - 0.3) * 2))} letterSpacing={3}>+ 4,093 MORE DIRECTIONS</text>
            ) : null}
            <text x={O.x + 40} y={O.y + 230} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill={rgba(PAL.cyan, 0.85)} letterSpacing={5} opacity={Math.min(1, gz) * (1 - card.opacity)}>DIRECTIONS</text>
          </g>
        ) : null}
        {/* dashed guides from the point to each axis */}
        {guides > 0.01 ? (
          (() => {
            const foot = at([FIX[0], 0, FIX[2]]);
            const segs = [
              [PT, foot],
              [foot, at([FIX[0], 0, 0])],
              [foot, at([0, 0, FIX[2]])],
              [PT, at([0, FIX[1], 0])],
            ];
            const g = Math.min(1, guides);
            return segs.map(([a, b], i) => (
              <path key={i} d={`M ${a.x} ${a.y} L ${a.x + (b.x - a.x) * g} ${a.y + (b.y - a.y) * g}`} stroke={PAL.white} strokeWidth={4} strokeDasharray="10 9" opacity={0.75} />
            ));
          })()
        ) : null}
        {/* values flying from the panel onto the three directions */}
        {DEP.map((d, i) => {
          if (frame < d) return null;
          const s = springAt(frame, fps, "HEAVY_SLAM", d);
          const from = toScreen(cellPos(i).x, cellPos(i).y);
          const onAxis = at(i === 0 ? [FIX[0], 0, 0] : i === 1 ? [0, FIX[1], 0] : [0, 0, FIX[2]]);
          const off = [{ x: 10, y: 52 }, { x: -78, y: 0 }, { x: -10, y: 52 }][i];
          const to = { x: onAxis.x + off.x, y: onAxis.y + off.y };
          const p = Math.min(1.04, s);
          const x = from.x + (to.x - from.x) * p;
          const y = from.y + (to.y - from.y) * p - Math.sin(Math.min(1, p) * Math.PI) * 140;
          const c = AX[i].c;
          const w = 108;
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${0.3 + 0.7 * Math.min(1, s)})`}>
              <rect x={-w / 2 - 8} y={-30} width={w + 16} height={60} rx={30} fill={rgba(c, 0.35)} filter="url(#ab-blur12)" />
              <rect x={-w / 2} y={-26} width={w} height={52} rx={26} fill={PAL.ink} stroke={c} strokeWidth={4} />
              <text y={11} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill={c} style={{ fontVariantNumeric: "tabular-nums" }}>{fmt(FIX[i])}</text>
            </g>
          );
        })}
        {/* the point → the pin */}
        {ptE.opacity > 0.01 && pinE.opacity < 0.99 ? (
          <g opacity={ptE.opacity * (1 - pinE.opacity)}>
            <circle cx={PT.x} cy={PT.y} r={30 * ptE.scale} fill={rgba(PAL.white, 0.35)} filter="url(#ab-blur12)" />
            <circle cx={PT.x} cy={PT.y} r={16 * ptE.scale} fill={PAL.white} stroke={PAL.cyan} strokeWidth={5} />
          </g>
        ) : null}
        {pinE.opacity > 0.01 ? (
          <MapPin x={PT.x} tipY={PT.y} r={PIN_R * pinE.scale} color={PAL.cyan} icon="sky" word="sky" chip={Math.min(1.08, chip)} glow={0.4 + mean} lift={-pinE.y} opacity={pinE.opacity} />
        ) : null}
      </svg>
      <ImpactBurst at={L(W3.coordinates) + 5} x={PT.x} y={PT.y} color={PAL.white} radius={130} flatten={0.5} particles={10} seed="s10pt" />
      <ImpactBurst at={L(W3.address) + 2} x={PT.x} y={PT.y} color={PAL.cyan} radius={170} flatten={0.4} particles={12} seed="s10pin" />

      {/* counter + address card */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {cntE.opacity > 0.01 ? (
          <div style={{ position: "absolute", left: frame > L(W3.think) - 16 ? 960 - 300 * Math.min(1, gz) : 960, top: 64, transform: `translate(-50%, 0) translate(${cntE.x}px, ${cntE.y}px) scale(${cntE.scale * (full ? cntPop.scale : 1)})`, opacity: cntE.opacity, padding: "10px 36px 12px", borderRadius: 26, background: rgba(PAL.ink, 0.85), border: `4px solid ${full ? PAL.lime : PAL.cyan}`, boxShadow: `0 0 50px ${rgba(full ? PAL.lime : PAL.cyan, 0.4)}`, fontFamily: FONT, fontWeight: 900, textAlign: "center", whiteSpace: "nowrap" }}>
            <span style={{ fontSize: 56, color: full ? PAL.lime : PAL.white, fontVariantNumeric: "tabular-nums" }}>{Math.min(N, n).toLocaleString("en-US")}</span>
            <span style={{ fontSize: 30, color: PAL.cyan, letterSpacing: 4, marginLeft: 18 }}>{full ? "NUMBERS · ONE TOKEN" : "NUMBERS"}</span>
          </div>
        ) : null}
        {card.opacity > 0.01 ? (
          <div style={{ position: "absolute", left: 1390, top: 990, transform: `translate(-50%, -50%) translate(${card.x}px, ${card.y}px) scale(${card.scale})`, opacity: card.opacity, padding: "12px 34px 14px", borderRadius: 24, background: rgba(PAL.ink, 0.9), border: `4px solid ${meant ? PAL.lime : PAL.cyan}`, boxShadow: `0 0 ${40 + 40 * mean}px ${rgba(meant ? PAL.lime : PAL.cyan, 0.45)}`, fontFamily: FONT, fontWeight: 900, whiteSpace: "nowrap", textAlign: "center" }}>
            <div style={{ fontSize: 24, color: PAL.cyan, letterSpacing: 5 }}>ADDRESS OF “sky”</div>
            <div style={{ fontSize: 36, color: PAL.white, fontVariantNumeric: "tabular-nums" }}>0.62 · 0.48 · 0.71 · −0.13 · 0.05 · …</div>
          </div>
        ) : null}
      </AbsoluteFill>

      {/* chapter card */}
      <AbsoluteFill style={{ pointerEvents: "none", background: rgba(PAL.ink, 0.6 * dim) }} />
      {(() => {
        const e1 = threePhaseEntry({ frame, fps, delay: L(W3.nothing) - 8, preset: "HEAVY_SLAM", from: { x: 0, y: -50 } });
        const e2 = threePhaseEntry({ frame, fps, delay: L(W3.nothing) - 2, preset: "HEAVY_SLAM", from: { x: 0, y: 60 } });
        const e3 = threePhaseEntry({ frame, fps, delay: L(W3.onItsOwn) - 4, preset: "SNAPPY_POP", from: { x: 0, y: 30 } });
        const up = -titleOut * 700;
        if (frame < L(W3.nothing) - 8 || titleOut > 0.999) return null;
        return (
          <AbsoluteFill style={{ pointerEvents: "none", transform: `translateY(${up}px)`, opacity: 1 - Math.max(0, titleOut - 0.6) * 2.5 }}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 40, letterSpacing: 10, color: PAL.pink, opacity: e1.opacity, transform: `translate(${e1.x}px, ${e1.y}px) scale(${e1.scale})` }}>STEP 2 · MEANING MAP</div>
            <div style={{ position: "absolute", left: 0, right: 0, top: 390, textAlign: "center", fontFamily: FONT, fontWeight: 900, fontSize: 132, letterSpacing: 4, color: PAL.white, opacity: e2.opacity, transform: `translate(${e2.x}px, ${e2.y}px) scale(${e2.scale})`, textShadow: `0 6px 0 ${shade(PAL.pink, 0.4)}, 0 12px 0 ${shade(PAL.violet, 0.5)}, 0 0 60px ${rgba(PAL.pink, 0.6)}` }}>WORDS BECOME PLACES</div>
            <div style={{ position: "absolute", left: 960, top: 620, transform: `translate(-50%, 0) translate(${e3.x}px, ${e3.y}px) scale(${e3.scale})`, opacity: e3.opacity, padding: "10px 34px", borderRadius: 999, background: PAL.pink, color: PAL.ink, fontFamily: FONT, fontWeight: 900, fontSize: 40, letterSpacing: 4 }}>STATION 2 OF 7</div>
          </AbsoluteFill>
        );
      })()}
      <Motes seed="s10m" n={46} color={PAL.sky} t={t} size={2.4} opacity={0.4} />
      <Grade shadows={PAL.plum} highlights={PAL.cyan} strength={0.28} />
    </TactileStage>
  );
};
