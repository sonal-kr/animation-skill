/**
 * S02 · Mirror One (global 963–1793, offset 963)
 * lavaHeat, dim-dusk shift · worm's-eye on a ridge → camera tilts up with the canister into orbit.
 * The lead (look C) speaks "Okay. Mirror one… away!" and slams the button; in orbit the mirror is
 * measured ("paper-thin", "a few km") and unfolds tile by tile, then catches the red starlight.
 */
import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import {
  TactileStage, DepthLayer, KineticWrapper, ImpactBurst, ExperiencerCharacter, ContactShadow, Glow,
  springAt, springTrack, impactReaction, useCharacterDrive, POSES, rgba, mix, type CharacterLook, type PoseParams,
} from "../../../components/hybrid-kit";
import { Starfield, RedDwarf, Chip } from "../props/space";
import { LaunchRail, LaunchConsole, MirrorPacket, UnfoldingMirror, MIRROR } from "../props/launch";
import { W, P1 } from "../cues";
import { LEAD } from "../lead";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** The lead, with the button press blended over whatever the drive says. */
const Lead: React.FC<{ offset: number; pressAt: number; lookUpAt: number }> = ({ offset, pressAt, lookUpAt }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const drive = useCharacterDrive("viewer", [
    { frame: 0, pose: "determined" },
    { frame: lookUpAt, pose: { ...POSES.curious, headTilt: -10, armL: 14, foreL: 40 } },
  ], offset);
  const pressIn = springAt(frame, fps, "SNAPPY_POP", pressAt - 8);
  const pressOut = springAt(frame, fps, "TACTILE_WEIGHT", pressAt + 14);
  const w = Math.max(0, Math.min(1, pressIn - pressOut));
  const press: PoseParams = { ...drive.pose, lean: 12, armR: 66, foreR: -14, headTurn: 0.35, brow: -0.2, browAngle: -0.6 };
  const a = drive.pose as unknown as Record<string, number>;
  const b = press as unknown as Record<string, number>;
  const pose = Object.fromEntries(Object.keys(a).map((k) => [k, lerp(a[k], b[k], w)])) as unknown as PoseParams;
  return (
    <ExperiencerCharacter
      id="viewer"
      x={455}
      y={938}
      height={480}
      look={LEAD as CharacterLook}
      rim="#FF8A5A"
      lookAt={frame >= lookUpAt ? { x: 0.7, y: -0.8 } : { x: 0.55, y: -0.1 }}
      timelineOffset={offset}
      drive={{ ...drive, pose }}
    />
  );
};

export const S02MirrorOne: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const o = P1.S02.offset;
  const L = (g: number) => g - o;
  const fire = L(W.away) + 4;
  const tiltAt = fire + 24;

  // ── camera: a kick on launch, a slow worm's-eye drift, then a slow orbit drift ──
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { x: 0, y: 0, push: 0.3, tilt: -6, roll: 0 } },
    { frame: 2, value: { x: 0, y: 0, push: 0, tilt: -6, roll: 0 } },
    { frame: L(W.launching), value: { x: 30, y: -10, push: 0.05, tilt: -6, roll: 0.5 } },
    { frame: tiltAt, value: { x: 0, y: 0, push: 0.08, tilt: 0, roll: 0 } },
    { frame: L(W.unfolds), value: { x: 20, y: 0, push: 0.12, tilt: 0, roll: -0.6 }, preset: "TACTILE_WEIGHT" },
  ]);
  const kick = impactReaction(frame, fire, 0, 1.6);
  const shake = kick.lift * 0.6;

  // ── the tilt-up: ground slides down, orbit slides in from above ─────────────
  const tilt = springAt(frame, fps, "TACTILE_WEIGHT", tiltAt);
  const groundY = tilt * 1250;
  const orbitY = (tilt - 1) * 1150;

  // ── orbit beats ─────────────────────────────────────────────────────────────
  const arrive = springAt(frame, fps, "TACTILE_WEIGHT", tiltAt + 4);
  const can = { x: lerp(1300, MIRROR.cx, arrive), y: lerp(2500, MIRROR.cy, arrive) };
  const splitAt = tiltAt + 46;
  const split = springAt(frame, fps, "SNAPPY_POP", splitAt);
  const packet = springAt(frame, fps, "SNAPPY_POP", splitAt + 3);
  const unfoldAt = L(W.itUnfolds) + 6;
  const packetGone = frame >= unfoldAt + 2;
  const sweep = interpolate(frame, [L(W.catching), L(W.starlightEnd) + 10], [0, 1], clamp);
  const lit = interpolate(frame, [L(W.catching), L(W.starlightEnd)], [0, 1], clamp);
  const beam = interpolate(frame, [L(W.starlight), L(W.starlight) + 20], [0, 1], clamp);
  const skyMix = tilt;

  return (
    <TactileStage mode="lavaHeat" camera={cam} baseColor="#1A0410" palette={{ shadow: "#2A0616", accents: ["#FF8A5A", "#2FE0D0", "#FFC72C"] }} vignette={0.5}>
      <DepthLayer depth="farSky">
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, ${mix("#2A0412", "#0A0208", skyMix)} 0%, ${mix("#6A0E2E", "#1A0410", skyMix)} 50%, ${mix("#C21A3A", "#2A0616", skyMix)} 82%, ${mix("#F0583C", "#3A0A1E", skyMix)} 100%)` }} />
        <Starfield count={90} seed="s02" opacity={0.25 + 0.75 * tilt} colors={["#FFE9D6", "#F5B3A0"]} />
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${groundY * 0.45}px)` }}>
          <Glow x={1300} y={760} radius={150} color="#FF3D2A" core="#FFB27A" intensity={0.45} halo={3} />
          <div style={{ position: "absolute", left: 1300 - 340, top: 760 - 340, width: 680, height: 680, borderRadius: 340, background: "radial-gradient(circle at 42% 38%, #FF9A5A 0%, #F0402E 55%, #B8122E 100%)", opacity: 0.9 }} />
        </div>
        {/* orbit: the red star itself, small and high */}
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${orbitY * 0.6}px)`, opacity: tilt }}>
          <RedDwarf x={300} y={200} r={92} glow={0.75} heat={1} id="s02star" />
        </div>
      </DepthLayer>

      <DepthLayer depth="background">
        <svg width={1920} height={1080} style={{ position: "absolute", transform: `translateY(${groundY * 0.8}px)` }}>
          <path d="M0 850 C 300 790, 520 830, 760 802 S 1260 770, 1500 816 S 1800 790, 1920 810 L1920 1200 L0 1200 Z" fill="#5A0A24" />
          <path d="M0 850 C 300 790, 520 830, 760 802 S 1260 770, 1500 816 S 1800 790, 1920 810" stroke="#FF6A3A" strokeOpacity={0.35} strokeWidth={5} fill="none" />
        </svg>
        {/* orbit: the home world's limb below */}
        <svg width={1920} height={1800} style={{ position: "absolute", transform: `translateY(${(1 - tilt) * 700}px)`, opacity: tilt }}>
          <defs>
            <radialGradient id="limb" cx="50%" cy="0%" r="70%">
              <stop offset="0" stopColor="#2A8A9A" />
              <stop offset="1" stopColor="#13105A" />
            </radialGradient>
          </defs>
          <circle cx={960} cy={2420} r={1520} fill={rgba("#FF6A4A", 0.25)} />
          <circle cx={960} cy={2430} r={1500} fill="url(#limb)" />
          <circle cx={960} cy={2430} r={1494} fill="none" stroke="#FF8A5A" strokeWidth={8} strokeDasharray="900 3000" strokeDashoffset={-1900} strokeLinecap="round" opacity={0.7} />
        </svg>
      </DepthLayer>

      <DepthLayer depth="midground">
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${groundY}px)` }}>
          <svg width={1920} height={1080} style={{ position: "absolute" }}>
            <path d="M0 905 C 420 875, 800 910, 1180 885 S 1700 875, 1920 897 L1920 1300 L0 1300 Z" fill="#2A0616" />
            <path d="M0 905 C 420 875, 800 910, 1180 885 S 1700 875, 1920 897" fill="none" stroke="#FF6A3A" strokeOpacity={0.6} strokeWidth={6} strokeLinecap="round" />
          </svg>
          <LaunchRail lightsAt={L(W.soToday) + 6} fireAt={fire} shake={shake} />
          <ImpactBurst at={fire + 2} x={1110} y={870} color="#FFB27A" dust="#6A1A3E" radius={260} particles={18} seed="launch" />
        </div>
      </DepthLayer>

      <DepthLayer depth="subject">
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${groundY}px)` }}>
          <ContactShadow x={455} y={938} width={170} color="#12020A" />
          <LaunchConsole x={560} y={822} pressAt={fire - 2} shake={shake * 0.5} />
          <Glow x={640} y={760} radius={40} color="#34E8F5" intensity={0.22} />
          {frame < tiltAt + 80 ? <Lead offset={o} pressAt={fire - 2} lookUpAt={fire + 16} /> : null}
        </div>

        {/* ── orbit stage ── */}
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${orbitY}px)` }}>
          {/* beam back to the planet */}
          {beam > 0 ? (
            <svg width={1920} height={1080} style={{ position: "absolute" }}>
              <line x1={MIRROR.cx} y1={MIRROR.cy + 230} x2={MIRROR.cx - 40} y2={1080} stroke={rgba("#FFB21E", 0.35)} strokeWidth={40 * beam} strokeLinecap="round" />
              <line x1={MIRROR.cx} y1={MIRROR.cy + 230} x2={MIRROR.cx - 40} y2={1080} stroke="#FFE36A" strokeWidth={10 * beam} strokeLinecap="round" strokeDasharray="30 26" strokeDashoffset={-frame * 6} />
            </svg>
          ) : null}
          {/* canister halves */}
          {frame >= tiltAt && frame < splitAt + 50 ? (
            <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
              {[-1, 1].map((sgn) => (
                <g key={sgn} transform={`translate(${can.x + sgn * split * 340} ${can.y - split * 40}) rotate(${sgn * split * 70 - 45})`} opacity={1 - Math.max(0, frame - splitAt - 30) / 20}>
                  <rect x={sgn < 0 ? -95 : 0} y={-36} width={95} height={72} rx={30} fill="#F2EAD3" />
                  <rect x={sgn < 0 ? -95 : 0} y={6} width={95} height={30} rx={15} fill="#D9CBA8" />
                </g>
              ))}
            </svg>
          ) : null}
          {!packetGone && frame >= splitAt ? <MirrorPacket x={can.x} y={can.y} s={packet} /> : null}

          {/* paper-thin callout */}
          <KineticWrapper delay={L(W.paperThin) + 8} exitAt={L(W.aFew)} preset="SNAPPY_POP" style={{ left: 0, top: 0 }} origin="1180px 400px">
            <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
              <line x1={MIRROR.cx + 50} y1={MIRROR.cy - 20} x2={1270} y2={370} stroke="#FFE9D6" strokeWidth={5} strokeDasharray="4 14" strokeLinecap="round" />
              <circle cx={1380} cy={330} r={150} fill="#1A0410" />
              <circle cx={1380} cy={330} r={150} fill="none" stroke="#FFC72C" strokeWidth={10} />
              <rect x={1250} y={326} width={260} height={8} rx={4} fill="#FFF5E0" />
              <rect x={1250} y={318} width={260} height={24} rx={12} fill={rgba("#FFE36A", 0.25)} />
            </svg>
            <div style={{ position: "absolute", left: 1280, top: 500 }}>
              <Chip text="Paper-thin" color="#FFE36A" bg="rgba(26,4,16,0.85)" size={30} />
            </div>
          </KineticWrapper>

          {/* a-few-km ghost outline + scale bracket */}
          <KineticWrapper delay={L(W.aFew)} exitAt={unfoldAt + 50} preset="HEAVY_SLAM" style={{ left: 0, top: 0 }} origin={`${MIRROR.cx}px ${MIRROR.cy}px`}>
            <svg width={1920} height={1080} style={{ position: "absolute", overflow: "visible" }}>
              <rect x={MIRROR.cx - 510} y={MIRROR.cy - 225} width={1020} height={450} rx={24} fill="none" stroke="#FFE9D6" strokeWidth={5} strokeDasharray="14 16" strokeLinecap="round" opacity={0.75} />
              <path d={`M ${MIRROR.cx - 510} ${MIRROR.cy - 262} v -24 M ${MIRROR.cx - 510} ${MIRROR.cy - 274} H ${MIRROR.cx + 510} M ${MIRROR.cx + 510} ${MIRROR.cy - 262} v -24`} stroke="#FFC72C" strokeWidth={8} strokeLinecap="round" fill="none" />
              {/* a whole city for scale, tucked into one corner */}
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <rect key={i} x={MIRROR.cx - 480 + i * 11} y={MIRROR.cy + 196 - (10 + ((i * 7) % 18))} width={9} height={10 + ((i * 7) % 18)} rx={3} fill="#34E8F5" opacity={0.9} />
              ))}
            </svg>
            <div style={{ position: "absolute", left: MIRROR.cx - 110, top: MIRROR.cy - 345 }}>
              <Chip text="A few km" color="#FFC72C" bg="rgba(26,4,16,0.85)" size={32} />
            </div>
          </KineticWrapper>

          {frame >= unfoldAt ? <UnfoldingMirror unfoldAt={unfoldAt} sweep={sweep} lit={lit} /> : null}
          {lit > 0 ? <Glow x={MIRROR.cx} y={MIRROR.cy} radius={230} color="#FFB21E" core="#FFE36A" intensity={0.16 * lit} halo={2.6} /> : null}
        </div>
      </DepthLayer>

      <DepthLayer depth="foreground">
        {/* ground: dark rock lip + cable coil (bottom-left) */}
        <div style={{ position: "absolute", inset: 0, transform: `translateY(${groundY * 1.35}px)` }}>
          <div style={{ position: "absolute", left: -180, top: 930, width: 560, height: 300, borderRadius: 200, background: "radial-gradient(circle at 70% 20%, #3A0A1E 0%, #12020A 40%)" }} />
          <svg width={1920} height={1080} style={{ position: "absolute" }}>
            <path d="M -20 1070 C 200 1040, 420 1075, 600 1000 S 650 980, 660 972" stroke="#3A0A2E" strokeWidth={16} strokeLinecap="round" fill="none" />
          </svg>
        </div>
        {/* orbit: station truss framing the top-right corner */}
        <div style={{ position: "absolute", inset: 0, transform: `translate(${(1 - tilt) * 300}px, ${orbitY * 1.3}px)` }}>
          <svg width={1920} height={1080} style={{ position: "absolute" }}>
            <line x1={1560} y1={-40} x2={2000} y2={300} stroke="#12020A" strokeWidth={70} strokeLinecap="round" />
            <line x1={1700} y1={-40} x2={1700} y2={150} stroke="#12020A" strokeWidth={34} strokeLinecap="round" />
            <circle cx={1700} cy={160} r={34} fill="#12020A" />
            <circle cx={1700} cy={160} r={10} fill="#FF8A5A" opacity={0.6 + 0.4 * Math.sin(frame / 9)} />
          </svg>
        </div>
      </DepthLayer>
    </TactileStage>
  );
};
