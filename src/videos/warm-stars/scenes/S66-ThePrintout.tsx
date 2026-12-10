/**
 * S66 · The Printout (global 41947–42347, offset 41947)
 * lavaHeat (a warm amber 1970s computer room: tape-drive cabinets with spinning reels, blinking panel lights) · the
 * readout panel of S65 morphs into the fan-fold "greenbar" paper rising out of a line printer.
 * "It was so strong": the printer chatters out the signal's column one row at a time — 6, E, Q, U, J, 5 — and a
 * strength gauge beside the paper leaps with each character (digits = weak, letters = stronger; U ≈ 30× the noise).
 * "the astronomer who found it circled it on the printout": a hand with a red felt pen rings the column.
 * "and wrote one word beside it": the pen moves to the margin and writes — the hand hides the word (S67 reveals it).
 * Camera: locked on the paper → push toward the column for the circle → slide left to the margin.
 * Exit: matchMorph(the paper → the copy in her hands) → S67.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { TactileStage, DepthLayer, Glow, springTrack, springAt, breathe, rand } from "../../../components/hybrid-kit";
import { FONT } from "../props/space";
import { Printout, LinePrinter, PenHand, ROW_H, SIG0, SIGNAL, strength, printoutWidth, sigColX, rectPath, MONO } from "../props/wow";
import { P17, W17 } from "../cues";

const o = P17.S66.offset;
const L = (g: number) => g - o;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const C = (p: number, wx: number, wy: number) => {
  const s = Math.exp(0.9 * p);
  return { x: s * (wx - 960), y: s * (wy - 540), push: p };
};
const SVG: React.CSSProperties = { position: "absolute", left: 0, top: 0, overflow: "visible" };

/** printer slot (world): paper comes out here and rises */
const SLOT = { x: 960, y: 820 };
const PX = SLOT.x - printoutWidth / 2; // paper left edge (world)
const PRE = SIG0; // rows already printed when the scene opens
/** print times (local frames) of the signal rows and two quiet rows after */
const PRINT = [6, 22, 38, 54, 70, 86, 104, 122];
const LAST_ROW = PRE + PRINT.length; // rows printed by the end
/** the column centre (world) once printing has stopped: rows r sit at y = SLOT.y − (LAST_ROW − r) · ROW_H */
const rowY = (r: number, printed: number) => SLOT.y - (printed - r) * ROW_H;
const RING_Y = rowY(SIG0, LAST_ROW) + (SIGNAL.length * ROW_H) / 2;
const COL_X = PX + sigColX;
const MARGIN_X = PX + 120;

const CAM0 = C(0.32, 960, 560);
const CAM_RING = C(0.62, COL_X + 60, RING_Y);
const CAM_WORD = C(0.66, MARGIN_X + 150, RING_Y + 10);
/** the paper at the scene's first frame (morph target from S65's panel) */
export const S66_PAPER_PATH = (() => {
  const s = Math.exp(0.9 * CAM0.push);
  const X = (wx: number) => 960 - CAM0.x + s * (wx - 960);
  const Y = (wy: number) => 540 - CAM0.y + s * (wy - 540);
  return rectPath(X(PX), Y(rowY(0, PRE) + 3 * ROW_H), X(PX + printoutWidth), Y(SLOT.y), 6);
})();
/** the paper at the scene's last camera (morph source into S67): the part around the ring */
export const S66_END_PATH = (() => {
  const s = Math.exp(0.9 * CAM_WORD.push);
  const X = (wx: number) => 960 - CAM_WORD.x + s * (wx - 960);
  const Y = (wy: number) => 540 - CAM_WORD.y + s * (wy - 540);
  return rectPath(Math.max(-40, X(PX)), Math.max(-40, Y(RING_Y - 260)), Math.min(1960, X(PX + printoutWidth)), Math.min(1120, Y(RING_Y + 240)), 6);
})();

export const S66ThePrintout: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const prog = (a: number, b: number, ease = Easing.inOut(Easing.quad)) => interpolate(frame, [a, b], [0, 1], { ...clamp, easing: ease });

  // paper feed: each printed row steps the paper up with a snappy spring
  const fed = PRINT.reduce((a, t) => a + Math.min(1.02, springAt(frame, fps, "SNAPPY_POP", t)), 0);
  const printed = PRE + fed;
  const lastIdx = PRINT.filter((t) => frame >= t).length - 1; // newest printed row index (in PRINT)
  const chatter = PRINT.some((t) => frame >= t - 2 && frame < t + 8) ? 1 : 0;
  // the gauge follows the newest signal character
  const sigK = Math.min(SIGNAL.length - 1, lastIdx);
  const level = lastIdx < 0 ? 0.03 : lastIdx >= SIGNAL.length ? 0.06 : strength(SIGNAL[sigK]) / 35;
  const levelS = springTrack(frame, fps, [
    { frame: 0, value: { v: 0.03 } },
    ...PRINT.map((t, k) => ({ frame: t, value: { v: k >= SIGNAL.length ? 0.06 : strength(SIGNAL[k]) / 35 }, preset: "SNAPPY_POP" as const })),
  ]).v;
  const gaugeIn = Math.min(1.04, springAt(frame, fps, "SNAPPY_POP", 0));
  const gaugeOut = prog(L(W17.astronomer) - 10, L(W17.astronomer) + 10);
  const loud = Math.min(1.06, springAt(frame, fps, "HEAVY_SLAM", PRINT[3] + 2)) * (1 - gaugeOut);

  const cam = springTrack(frame, fps, [
    { frame: 0, value: CAM0 },
    { frame: L(W17.found) - 6, value: CAM_RING, preset: "TACTILE_WEIGHT" as const },
    { frame: L(W17.wrote) - 12, value: CAM_WORD, preset: "TACTILE_WEIGHT" as const },
  ]);

  // the pen: in from the right on "astronomer", rings the column, then to the margin to write
  const ring = prog(L(W17.circled) - 6, L(W17.circledEnd) + 6, Easing.inOut(Easing.cubic));
  const word = prog(L(W17.wrote) + 4, L(W17.besideEnd) - 4, Easing.linear);
  const penIn = prog(L(W17.astronomer) - 8, L(W17.found) + 6, Easing.out(Easing.cubic));
  const ringRx = 40, ringRy = (SIGNAL.length * ROW_H) / 2 + 22;
  const ringA = -Math.PI / 2 + ring * Math.PI * 2;
  const ringTip = { x: COL_X + Math.cos(ringA) * ringRx, y: RING_Y + Math.sin(ringA) * ringRy };
  const toMargin = prog(L(W17.circledEnd) + 10, L(W17.wrote) + 2, Easing.inOut(Easing.cubic));
  const writeTip = { x: MARGIN_X - 70 + 170 * word, y: RING_Y + 14 - 26 * word + 10 * Math.sin(word * 26) };
  const tipRest = { x: PX - 160, y: RING_Y + 150 };
  const tipIn = { x: tipRest.x - 900 * (1 - penIn), y: tipRest.y + 300 * (1 - penIn) };
  const onRing = ring > 0 && toMargin === 0;
  const tip = toMargin > 0
    ? { x: ringTip.x + (writeTip.x - ringTip.x) * toMargin, y: ringTip.y + (writeTip.y - ringTip.y) * toMargin - 40 * Math.sin(toMargin * Math.PI) }
    : onRing ? ringTip : { x: tipIn.x + (ringTip.x - tipIn.x) * prog(L(W17.circled) - 16, L(W17.circled) - 6), y: tipIn.y + (ringTip.y - tipIn.y) * prog(L(W17.circled) - 16, L(W17.circled) - 6) };

  const r0 = -14;
  const r1 = PRE + lastIdx + 1;
  const paperTop = rowY(r0, printed);

  return (
    <TactileStage mode="lavaHeat" camera={{ ...cam, roll: 0.25 * breathe(frame, fps, 8, "s66roll") }} baseColor="#2A140A" palette={{ shadow: "#140804", accents: ["#FFB43A", "#D8202A", "#7FF5EA"] }} vignette={0.5}>
      <DepthLayer depth="background" parallax={0.55}>
        <svg width={1920} height={1080} style={SVG}>
          <defs>
            <linearGradient id="s66-wall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3A1E10" />
              <stop offset="1" stopColor="#6A3A1C" />
            </linearGradient>
          </defs>
          <rect x={-900} y={-700} width={3720} height={2600} fill="url(#s66-wall)" />
          {/* tape-drive cabinets with spinning reels */}
          {Array.from({ length: 7 }, (_, i) => {
            const x = -560 + i * 440;
            return (
              <g key={i} transform={`translate(${x} 60)`}>
                <rect x={0} y={0} width={360} height={760} rx={16} fill={i % 2 ? "#C9B48E" : "#BFA67E"} />
                <rect x={30} y={40} width={300} height={300} rx={14} fill="#2A1A10" />
                {[0, 1].map((k) => (
                  <g key={k} transform={`translate(${110 + k * 140} 150) rotate(${(frame * (k ? -3 : 4) + i * 40) % 360})`}>
                    <circle r={58} fill="#4A3A2A" />
                    <circle r={50} fill="#1A120C" />
                    {[0, 120, 240].map((a) => (
                      <rect key={a} x={-6} y={-46} width={12} height={30} rx={4} fill="#6A5A48" transform={`rotate(${a})`} />
                    ))}
                    <circle r={14} fill="#8A7A64" />
                  </g>
                ))}
                {Array.from({ length: 10 }, (_, k) => (
                  <circle key={k} cx={50 + (k % 5) * 64} cy={400 + Math.floor(k / 5) * 40} r={9} fill={rand(`s66l${i}-${k}-${Math.floor(frame / 12)}`) > 0.5 ? "#FFB43A" : "#5A3A1A"} />
                ))}
                <rect x={30} y={500} width={300} height={10} rx={5} fill="#8A7458" />
                <rect x={30} y={530} width={300} height={10} rx={5} fill="#8A7458" />
              </g>
            );
          })}
          <rect x={-900} y={820} width={3720} height={800} fill="#4A2A16" />
          <rect x={-900} y={820} width={3720} height={14} fill="#7A4A26" />
        </svg>
        <Glow x={960} y={300} radius={420} color="#FFB45A" core="#FFE2B0" intensity={0.18} halo={2} />
      </DepthLayer>
      <DepthLayer depth="subject" parallax={1}>
        <svg width={1920} height={1080} style={SVG}>
          {/* the paper, rising out of the slot */}
          <defs>
            <clipPath id="s66-slot">
              <rect x={-2000} y={-4000} width={6000} height={4000 + SLOT.y} />
            </clipPath>
          </defs>
          <g clipPath="url(#s66-slot)">
            <g transform={`translate(${PX} ${paperTop})`}>
              <Printout r0={r0} r1={r1} id="s66po" circle={ring} word={word} fresh={lastIdx >= 0 && frame - PRINT[lastIdx] < 18 ? PRE + lastIdx : -1} />
            </g>
          </g>
          <g transform={`translate(${SLOT.x} ${SLOT.y})`}>
            <LinePrinter frame={frame} chatter={chatter} />
          </g>
          {/* the strength gauge beside the paper */}
          {gaugeIn > 0.01 && gaugeOut < 0.99 ? (
            <g transform={`translate(${PX + printoutWidth + 70} ${SLOT.y - 560}) scale(${gaugeIn})`} opacity={1 - gaugeOut}>
              <rect x={-20} y={-70} width={200} height={600} rx={22} fill="rgba(20,8,4,0.85)" stroke="#FFB43A" strokeWidth={4} />
              <text x={80} y={-28} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={22} letterSpacing="0.1em" fill="#FFB43A">STRENGTH</text>
              <rect x={30} y={0} width={40} height={500} rx={14} fill="#3A2010" />
              <rect x={30} y={500 - 500 * levelS} width={40} height={500 * levelS} rx={14} fill={levelS > 0.6 ? "#FF4A3A" : levelS > 0.3 ? "#FFB43A" : "#7FF5EA"} />
              {[["Z", 35], ["U", 30], ["Q", 26], ["J", 19], ["E", 14], ["A", 10], ["5", 5], ["1", 1]].map(([c, v]) => (
                <g key={c}>
                  <line x1={74} y1={500 - (500 * (v as number)) / 35} x2={92} y2={500 - (500 * (v as number)) / 35} stroke="#C9A878" strokeWidth={3} />
                  <text x={100} y={510 - (500 * (v as number)) / 35} fontFamily={MONO} fontWeight={700} fontSize={26} fill={lastIdx >= 0 && lastIdx < SIGNAL.length && SIGNAL[sigK] === c ? "#FFFFFF" : "#C9A878"}>{c}</text>
                </g>
              ))}
              <text x={150} y={520} fontFamily={FONT} fontWeight={800} fontSize={16} fill="#8A7458" textAnchor="middle">weak</text>
            </g>
          ) : null}
          {/* the pen hand */}
          {/* the side of the writing hand rests on the paper and hides the word as it is written */}
          {toMargin > 0.4 ? (
            <g transform={`translate(${tip.x - 118} ${tip.y + 4}) rotate(-12)`} opacity={Math.min(1, (toMargin - 0.4) * 4)}>
              <ellipse cx={0} cy={0} rx={142} ry={60} fill="#B87A50" />
              <ellipse cx={-6} cy={-10} rx={124} ry={42} fill="#C98A5E" />
              <path d="M -110 -18 Q -20 -52 90 -26" stroke="#E2A882" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} />
            </g>
          ) : null}
          {penIn > 0.01 ? <PenHand x={tip.x} y={tip.y} rot={6} s={1.05} flip /> : null}
        </svg>
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        {loud > 0.01 ? (
          <div style={{ position: "absolute", left: 36, top: 380, transform: `scale(${loud}) rotate(-3deg)`, transformOrigin: "50% 50%", fontFamily: FONT, fontWeight: 900, fontSize: 44, color: "#FFFFFF", padding: "8px 24px", borderRadius: 16, background: "#D8202A", boxShadow: "0 8px 0 rgba(0,0,0,0.3)" }}>
            ≈ 30× the noise
          </div>
        ) : null}
        {level < 0 ? null : null}
      </DepthLayer>
    </TactileStage>
  );
};
