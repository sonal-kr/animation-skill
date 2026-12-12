/**
 * S41 · The Long Climb (global 23882–25264, offset 23882) — one continuous crane up a mountain whose altitude is
 * time (the YEAR altimeter on the left reads the height). Archive film look (sepia, flicker, dust) that clears to
 * full colour as the story reaches 2013.
 *   "The idea began in Japan in the mid-1980s": the first violet lantern lights at the trailhead camp (JAPAN).
 *   "In the 90s, American National Labs and Intel poured money into it": up to the 1990s camp; coins pour, tents pop.
 *   "Nikon and Canon, the giants of lithography back then, chased it too": two giant camps with huge banners; their
 *   rope teams race up the trail.
 *   "ASML started its program in 1997. Back then, it was the smaller player.": down to one small tent and a little
 *   lantern; pull back: the tiny camp under the giants.
 *   "Its first production machine didn't ship until 2013": the small team climbs (the route behind it glows violet);
 *   one by one the other lanterns go out, the giants' teams turn back, through the cloud band, dawn at the summit,
 *   the colour floods in, the machine lands on the top, a Dutch flag. Push into the machine's porthole → its violet
 *   glow fills the frame (matchMorph → S42's phone box lid).
 */
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { ImpactBurst, springAt, springTrack, rand } from "../../../components/hybrid-kit";
import { Pill } from "../props/camera";
import { SVG } from "../props/cine";
import { EuvMachine } from "../props/machine";
import { circlePath } from "../props/mirrors";
import { YearGauge, FilmLook, yearOfY, yOfYear } from "../props/history";
import { SkyBack, FarRanges, Peak, Clouds, Ledge, Tent, Flag, Lantern, Climber, RopeTeam, TrailSign, Banner, CoinPour, trailSeg, trailPt, trailDir, CAMP } from "../props/mountain";
import { P11, W11 } from "../cues";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
/** camps sit on ledges beside the trail */
const JP = { x: CAMP.jp.x, y: CAMP.jp.y };
const US = { x: CAMP.us.x - 40, y: CAMP.us.y };
const AS = { x: CAMP.asml.x - 110, y: CAMP.asml.y };
const NK = { x: CAMP.nikon.x + 190, y: CAMP.nikon.y };
const CN = { x: CAMP.canon.x - 190, y: CAMP.canon.y };
const MS = 0.16;
const MXY = { x: 1000 - (1500 * MS) / 2, y: -3000 };
const PORT = { x: MXY.x + 160 * MS, y: MXY.y - 290 * MS };
export const S41_GLOW_PATH = circlePath(960, 540, 210);

const CLIMB0 = 1100, SUMMIT_F = 1272;
const yearA = (f: number) => interpolate(f, [CLIMB0, SUMMIT_F], [1997, 2013], { ...clamp, easing: ease });
/** first frame at which the small team passes `yr` */
const passF = (yr: number) => {
  for (let f = CLIMB0; f <= SUMMIT_F; f++) if (yearA(f) >= yr) return f;
  return 99999;
};

export const S41TheLongClimb: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const L = (g: number) => g - P11.S41.offset;
  const t = frame;

  // ── camera ──
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { z: 0.25, fx: 1000, fy: -1050 } },
    { frame: 14, value: { z: 1.15, fx: JP.x - 160, fy: JP.y - 90 } },
    { frame: L(W11.nineties) - 14, value: { z: 0.88, fx: US.x - 160, fy: US.y - 120 } },
    { frame: L(W11.nikon) - 26, value: { z: 0.66, fx: 950, fy: -1360 } },
    { frame: L(W11.chased) - 6, value: { z: 0.6, fx: 960, fy: -1640 } },
    { frame: L(W11.asml) - 10, value: { z: 1.25, fx: AS.x - 20, fy: AS.y - 80 } },
    { frame: L(W11.backThen2) - 6, value: { z: 0.5, fx: 1000, fy: -1180 } },
    { frame: CLIMB0, value: { z: 0.62, fx: 900, fy: -1000 } },
    { frame: CLIMB0 + 50, value: { z: 0.62, fx: 1000, fy: yOfYear(2003.5) } },
    { frame: CLIMB0 + 100, value: { z: 0.64, fx: 1000, fy: yOfYear(2009) } },
    { frame: CLIMB0 + 145, value: { z: 0.72, fx: 990, fy: -2880 } },
    { frame: SUMMIT_F - 4, value: { z: 0.98, fx: 990, fy: -3060 } },
    { frame: 1316, value: { z: 2.6, fx: PORT.x, fy: PORT.y } },
  ]);
  const z = cam.z * (1 + 0.003 * Math.sin(frame / 37));
  const world: React.CSSProperties = { transform: `translate(${960 - cam.fx * z}px, ${540 - cam.fy * z}px) scale(${z})`, transformOrigin: "0 0" };
  const fs = 0.62 + 0.38 * Math.pow(z, 0.3);
  const far: React.CSSProperties = { transform: `translate(${960 - (960 + (cam.fx - 960) * 0.3) * fs}px, ${540 - (300 + (cam.fy - 300) * 0.18) * fs}px) scale(${fs})`, transformOrigin: "0 0" };
  const toScreen = (p: { x: number; y: number }) => ({ x: 960 + (p.x - cam.fx) * z, y: 540 + (p.y - cam.fy) * z });

  // ── story state ──
  const camYear = Math.max(1984, Math.min(2013, yearOfY(cam.fy)));
  const dawn = interpolate(frame, [SUMMIT_F - 50, SUMMIT_F + 20], [0, 1], clamp);
  const sep = Math.min(interpolate(camYear, [1984, 2005, 2012.8], [0.9, 0.8, 0.05], clamp), 1 - dawn);
  const ya = yearA(frame);
  const lightUp = (at: number) => springAt(frame, fps, "SNAPPY_POP", at);
  const out = (f: number) => (frame >= f ? Math.max(0, 1 - (frame - f) / 8) : 1);
  const fJP = passF(1998), fUS = passF(1999.5), fNK = passF(2002.2), fCN = passF(2003.6), fTurn = passF(2006.6);
  const litJP = lightUp(L(W11.japan) - 4) * out(fJP);
  const litUS = lightUp(L(W11.american)) * out(fUS);
  const litNK = lightUp(L(W11.nikon)) * out(fNK);
  const litCN = lightUp(L(W11.canon)) * out(fCN);
  const litAS = lightUp(L(W11.asml) + 6);
  const lowerNK = interpolate(frame, [fNK, fNK + 30], [0, 1], clamp), lowerCN = interpolate(frame, [fCN, fCN + 30], [0, 1], clamp);
  // the giants' rope teams: race up on "chased", turn back during the climb
  const chase = springAt(frame, fps, "TACTILE_WEIGHT", L(W11.chased) - 10);
  const creep = Math.max(0, frame - L(W11.tooEnd)) * 0.004;
  const back = interpolate(frame, [fTurn, fTurn + 80], [0, 2.4], clamp);
  const leadNK = CAMP.nikon.year + 5.6 * chase + creep - back, leadCN = CAMP.canon.year + 5.0 * chase + creep - back;
  const teamsOn = frame >= L(W11.chased) - 10;
  // money: coins pour, the camp grows
  const pourK = frame - (L(W11.poured) - 8);
  const usTents = [0, 1, 2].map((i) => springAt(frame, fps, "SNAPPY_POP", L(W11.money) + 14 + i * 5));
  // signs, banners, pills
  const signJP = lightUp(L(W11.mid1980s) - 8), signUS = lightUp(L(W11.national) - 8), signAS = lightUp(L(W11.y1997) - 8);
  const banNK = springAt(frame, fps, "HEAVY_SLAM", L(W11.nikon) - 6), banCN = springAt(frame, fps, "HEAVY_SLAM", L(W11.canon) - 6);
  const ring = lightUp(L(W11.smaller) - 6) * interpolate(frame, [CLIMB0 - 10, CLIMB0 + 10], [1, 0], clamp);
  // the summit
  const land = springAt(frame, fps, "HEAVY_SLAM", SUMMIT_F - 10);
  const flagUp = springAt(frame, fps, "SNAPPY_POP", SUMMIT_F + 2);
  const bloom = interpolate(frame, [1322, 1374], [0, 1], { ...clamp, easing: (x) => x * x });
  const sumS = toScreen({ x: 1000, y: -3060 });
  const sun = { x: sumS.x + 330, y: sumS.y + 60 - 220 * dawn };
  const snowAmt = interpolate(camYear, [2003, 2006.5, 2010.5, 2012.4], [0, 1, 1, 0], clamp) * (1 - dawn);

  const idle = (x: number, y: number, jacket: string, n: number, seed: string, h = 44) =>
    Array.from({ length: n }, (_, k) => (
      <Climber key={k} x={x + rand(`${seed}x${k}`, -1, 1) * h * 1.6} y={y} h={h} dir={k % 2 ? -1 : 1} jacket={jacket} step={Math.sin(t / 20 + k) * 0.6} t={t} />
    ));

  return (
    <AbsoluteFill style={{ backgroundColor: "#140E18" }}>
      <AbsoluteFill style={{ filter: `sepia(${sep}) saturate(${1 - 0.25 * sep + 0.15 * dawn}) contrast(${1 + 0.06 * sep}) brightness(${1 + 0.035 * sep * Math.sin(frame * 1.7) * Math.sin(frame * 0.41)})` }}>
        <SkyBack dawn={dawn} t={t} sun={sun} />
        <AbsoluteFill style={far}>
          <FarRanges dawn={dawn} />
        </AbsoluteFill>
        <AbsoluteFill style={world}>
          <Peak dawn={dawn} trailLit={0} t={t} />
          <svg width={1920} height={1080} style={SVG}>
            {/* JAPAN, mid-1980s */}
            <g transform={`translate(${JP.x} ${JP.y}) scale(1.6) translate(${-JP.x} ${-JP.y})`}>
<Ledge x={JP.x} y={JP.y} w={200} />
            <Tent x={JP.x - 80} y={JP.y} w={92} color="#C8B49A" glow={litJP * 0.6} />
            <Tent x={JP.x + 30} y={JP.y} w={78} color="#B89A86" glow={litJP * 0.4} />
            <Flag x={JP.x + 130} y={JP.y} pole={150} w={74} kind="jp" t={t} />
            <Lantern x={JP.x - 150} y={JP.y} lit={litJP} t={t} snuff={frame - fJP} />
            {idle(JP.x - 10, JP.y + 2, "#E8E2D8", 3, "jpi")}
            </g>
            <TrailSign x={JP.x - 420} y={JP.y + 60} title="JAPAN" sub="mid-1980s" size={46} p={signJP} flag="jp" />
            {frame >= L(W11.japan) - 4 && frame < L(W11.japan) + 30 ? <circle cx={JP.x - 150} cy={JP.y - 68} r={(frame - L(W11.japan) + 4) * 6} fill="none" stroke="#D9B8FF" strokeWidth={4} opacity={1 - (frame - L(W11.japan) + 4) / 34} /> : null}

            {/* US NATIONAL LABS + INTEL, 1990s */}
            <g transform={`translate(${US.x} ${US.y}) scale(1.5) translate(${-US.x} ${-US.y})`}>
<Ledge x={US.x} y={US.y} w={300} />
            <Tent x={US.x - 150} y={US.y} w={110} color="#8A9AB8" glow={litUS * 0.5} />
            <Tent x={US.x - 30} y={US.y} w={96} color="#7A88A8" glow={litUS * 0.4} />
            <Tent x={US.x + 80} y={US.y} w={104} color="#9AA6C0" glow={litUS * 0.5} />
            {usTents.map((p, i) => (p > 0.01 ? <g key={i} transform={`translate(${US.x - 250 + i * 70} ${US.y + 40}) scale(${Math.min(1.08, p)})`}><Tent x={0} y={0} w={84} color="#A8B4CC" glow={litUS * 0.4} /></g> : null))}
            <Flag x={US.x + 200} y={US.y} pole={190} w={96} kind="us" t={t} />
            <Lantern x={US.x - 230} y={US.y} lit={litUS} t={t} snuff={frame - fUS} />
            {idle(US.x, US.y + 2, "#3A5AA8", 4, "usi")}
            <CoinPour x={US.x + 330} y={US.y + 20} k={pourK} />
            </g>
            <TrailSign x={US.x - 820} y={US.y + 60} title="US NATIONAL LABS + INTEL" sub="1990s" size={44} p={signUS} flag="us" />

            {/* ASML, 1997: the smaller player */}
            <g transform={`translate(${AS.x} ${AS.y}) scale(1.35) translate(${-AS.x} ${-AS.y})`}>
<Ledge x={AS.x} y={AS.y} w={110} />
            <Tent x={AS.x - 20} y={AS.y} w={60} color="#E8A060" glow={litAS * 0.6} />
            <Flag x={AS.x + 50} y={AS.y} pole={86} w={42} kind="nl" t={t} />
            <Lantern x={AS.x - 70} y={AS.y} lit={frame < CLIMB0 ? litAS : 0.25} t={t} s={0.8} />
            {frame < CLIMB0 ? idle(AS.x + 10, AS.y + 2, "#FF8A3A", 3, "asi", 40) : null}
            </g>
            <TrailSign x={AS.x - 250} y={AS.y + 44} title="ASML" sub="1997" size={40} p={signAS} flag="nl" />
            {ring > 0.01 ? <ellipse cx={AS.x} cy={AS.y - 50} rx={260 * Math.min(1.08, ring)} ry={180 * Math.min(1.08, ring)} fill="none" stroke="#FFD27A" strokeWidth={10} strokeDasharray="34 20" strokeDashoffset={-frame * 2} opacity={Math.min(1, ring)} /> : null}

            {/* NIKON (2000) and CANON (2001.5): the giants */}
            <g transform={`translate(${(NK.x + CN.x) / 2} ${(NK.y + CN.y) / 2}) scale(1.12) translate(${-(NK.x + CN.x) / 2} ${-(NK.y + CN.y) / 2})`}>
<Ledge x={NK.x} y={NK.y} w={330} snow />
            <Ledge x={CN.x} y={CN.y} w={330} snow />
            {[[-200, 120, "#D8B860"], [-60, 136, "#C8A850"], [90, 124, "#E0C070"], [220, 112, "#C8A850"]].map(([dx, w, c], i) => <Tent key={`n${i}`} x={NK.x + (dx as number)} y={NK.y} w={w as number} color={c as string} glow={litNK * 0.5} />)}
            {[[-220, 118, "#C86A5A"], [-80, 134, "#B85A4A"], [70, 126, "#D07A6A"], [200, 110, "#B85A4A"]].map(([dx, w, c], i) => <Tent key={`c${i}`} x={CN.x + (dx as number)} y={CN.y} w={w as number} color={c as string} glow={litCN * 0.5} />)}
            <Banner x={NK.x} y={NK.y - 20} w={440} h={92} text="NIKON" stripe="#D8B040" t={t} p={banNK} lower={lowerNK} />
            <Banner x={CN.x} y={CN.y - 20} w={440} h={92} text="CANON" stripe="#C84A3A" t={t} p={banCN} lower={lowerCN} />
            <Flag x={NK.x + 300} y={NK.y} pole={210} w={100} kind="jp" t={t} lower={lowerNK} />
            <Flag x={CN.x - 300} y={CN.y} pole={210} w={100} kind="jp" t={t} lower={lowerCN} dir={-1} />
            <Lantern x={NK.x - 300} y={NK.y} lit={litNK} t={t} s={1.2} snuff={frame - fNK} />
            <Lantern x={CN.x + 300} y={CN.y} lit={litCN} t={t} s={1.2} snuff={frame - fCN} />
            {!teamsOn ? idle(NK.x, NK.y + 2, "#D8A830", 6, "nki") : null}
            {!teamsOn ? idle(CN.x, CN.y + 2, "#C84A3A", 6, "cni") : null}
            {teamsOn ? <RopeTeam lead={leadNK} n={6} gap={0.28} h={44} jacket="#D8A830" t={t} lantern={litNK} down={back > 0.05} floor={CAMP.nikon.year} /> : null}
            {teamsOn ? <RopeTeam lead={leadCN} n={6} gap={0.28} h={44} jacket="#C84A3A" t={t} lantern={litCN} down={back > 0.05} floor={CAMP.canon.year} /> : null}

            </g>
            {/* the small team climbs */}
            {frame >= CLIMB0 ? <RopeTeam lead={ya} n={3} gap={0.35} h={42} jacket="#FF8A3A" t={t} lantern={1} floor={1997} /> : null}

            {/* the summit: the machine lands, the flag goes up */}
            {land > 0.001 ? (
              <g transform={`translate(0 ${(1 - Math.min(1, land)) * -420})`}>
                <EuvMachine x={MXY.x} y={MXY.y} s={MS} t={t} glow={1.1} keyLight="#FFE2B0" ambient="#FFB27A" id="s41m" pipes={false} />
              </g>
            ) : null}
            {flagUp > 0.01 ? <g transform={`translate(${MXY.x + 1500 * MS + 24} ${MXY.y}) scale(1 ${Math.min(1.08, flagUp)}) translate(${-(MXY.x + 1500 * MS + 24)} ${-MXY.y})`}><Flag x={MXY.x + 1500 * MS + 24} y={MXY.y} pole={120} w={56} kind="nl" t={t} /></g> : null}
          </svg>
          <ImpactBurst at={SUMMIT_F} x={1000} y={-3000} color="#FFF2E0" radius={260} flatten={0.4} particles={12} seed="s41sum" />
          <Clouds t={t} y0={-2720} y1={-2300} o={0.9} seed="s41c" />
        </AbsoluteFill>
        {/* wind-blown snow in the high years */}
        {snowAmt > 0.01 ? (
          <svg width={1920} height={1080} style={{ ...SVG, opacity: snowAmt }}>
            {Array.from({ length: 90 }, (_, i) => {
              const x = (rand(`sw${i}`, 0, 2400) - frame * rand(`swv${i}`, 9, 18)) % 2400, y = (rand(`sy${i}`, 0, 1080) + frame * rand(`syv${i}`, 2, 6)) % 1080;
              const xx = x < 0 ? x + 2400 : x;
              return <line key={i} x1={xx} y1={y} x2={xx + 26} y2={y - 6} stroke="#FFFFFF" strokeWidth={rand(`swr${i}`, 2, 4)} strokeLinecap="round" opacity={0.6} />;
            })}
          </svg>
        ) : null}
        {/* the porthole's glow fills the frame (matchMorph source) */}
        {bloom > 0.001 ? (
          <svg width={1920} height={1080} style={SVG}>
            <circle cx={960} cy={540} r={260 * bloom} fill="#B46BFF" opacity={0.35 * bloom} style={{ filter: "blur(30px)" }} />
            <circle cx={960} cy={540} r={210 * bloom} fill="#9A4AF0" />
            <circle cx={960} cy={540} r={120 * bloom} fill="#E9D4FF" opacity={0.7} />
          </svg>
        ) : null}
      </AbsoluteFill>
      {/* the violet idea keeps its colour through the archive film: lanterns + the small team's route */}
      <AbsoluteFill style={world}>
        {/* the small team's route glows behind it */}
          {ya > 1997.05 ? (
            <svg width={1920} height={1080} style={{ ...SVG, mixBlendMode: "screen" }}>
              <path d={trailSeg(1997, ya)} fill="none" stroke="#B46BFF" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
              <path d={trailSeg(1997, ya)} fill="none" stroke="#B46BFF" strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" opacity={0.18} style={{ filter: "blur(6px)" }} />
            </svg>
          ) : null}
          <svg width={1920} height={1080} style={{ ...SVG, mixBlendMode: "screen" }}>
            {[
              { p: { x: JP.x - 150 * 1.6, y: JP.y - 68 * 1.6 }, lit: litJP, r: 90 },
              { p: { x: US.x - 230 * 1.5, y: US.y - 68 * 1.5 }, lit: litUS, r: 90 },
              { p: { x: AS.x - 70 * 1.35, y: AS.y - 55 * 1.35 }, lit: frame < CLIMB0 ? litAS : 0, r: 60 },
              { p: { x: (NK.x + CN.x) / 2 + (NK.x - 300 - (NK.x + CN.x) / 2) * 1.12, y: (NK.y + CN.y) / 2 + (NK.y - 80 - (NK.y + CN.y) / 2) * 1.12 }, lit: litNK, r: 100 },
              { p: { x: (NK.x + CN.x) / 2 + (CN.x + 300 - (NK.x + CN.x) / 2) * 1.12, y: (NK.y + CN.y) / 2 + (CN.y - 80 - (NK.y + CN.y) / 2) * 1.12 }, lit: litCN, r: 100 },
              ...(frame >= CLIMB0 ? [{ p: { x: trailPt(ya).x + 13 * trailDir(ya), y: trailPt(ya).y - 36 }, lit: 1, r: 70 }] : []),
            ].map((l, i) => (l.lit > 0.01 ? (
              <g key={i}>
                <circle cx={l.p.x} cy={l.p.y} r={l.r * l.lit * (0.9 + 0.1 * Math.sin(t * 0.9 + i))} fill="#B46BFF" opacity={0.4} style={{ filter: "blur(16px)" }} />
                <circle cx={l.p.x} cy={l.p.y} r={l.r * 0.22 * l.lit} fill="#C98CFF" opacity={0.9} />
              </g>
            ) : null))}
          </svg>
      </AbsoluteFill>
      <FilmLook frame={frame} amount={sep} />
      <YearGauge year={camYear} p={springAt(frame, fps, "SNAPPY_POP", 24) * interpolate(frame, [1300, 1330], [1, 0], clamp)} hot={dawn} />
      <Pill frame={frame} fps={fps} at={L(W11.giants) - 6} out={L(W11.asml) - 24} x={980} y={130} color="#FFE6B0" bg="rgba(40,22,6,0.88)" size={44}>
        the giants of lithography
      </Pill>
      <Pill frame={frame} fps={fps} at={L(W11.smaller) - 6} out={CLIMB0 - 8} x={toScreen(AS).x} y={Math.min(1000, toScreen(AS).y + 120)} color="#FFE2A0" bg="rgba(40,22,6,0.88)" size={42}>
        the smaller player
      </Pill>
      <Pill frame={frame} fps={fps} at={L(W11.y2013) - 6} out={1326} x={960} y={150} color="#F2E2FF" bg="rgba(20,10,44,0.88)" size={46}>
        2013 · first production machine ships
      </Pill>
    </AbsoluteFill>
  );
};
