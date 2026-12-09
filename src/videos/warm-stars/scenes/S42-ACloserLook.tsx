/**
 * S42 · A Closer Look (global 29836–30408, offset 29836; Part 12 ends here)
 * labViolet · the 2024 team's astronomy lab from Part 2 (same three astronomers) · whip arrival on the wall screen →
 * slow dolly back between their consoles → shake as the posts pour in.
 * "The team was careful": the wall screen shows the seven red dwarfs on the map; the three lean in, one hand on chin.
 * "They never said aliens": a neon "ALIENS?" headline flickers onto the screen — the bearded astronomer shakes his head
 * and it is struck through in red. "They said these stars deserve a closer look": a magnifier glides over one of the
 * seven and enlarges it; the quote pops below. "But the internet did not wait": shouty post bubbles with alien avatars
 * fly in from every edge in a cascade and pile over the screen; the team recoils. Part 13 continues from here.
 *
 * Part 13 tail (local ≥ 572, so Part 12 renders unchanged): "Within weeks" — the posts fly back out, a tear-off WEEK
 * calendar pops onto the wall and sheds pages; "other astronomers pointed out" — a REPLY paper slides onto the screen
 * and a red marker arrow points at one of the seven (tagged G); "a sneaky problem" — a faint smudge glows in right
 * behind G and the paper gets a red stamp. The camera pushes onto G for the zDive into S43.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { TactileStage, DepthLayer, KineticWrapper, ExperiencerCharacter, POSES, springAt, springTrack, breathe, type CharacterLook } from "../../../components/hybrid-kit";
import { Chip, RedDwarf } from "../props/space";
import { LabBack, WallFeed, Console, WALL_CENTRE } from "../props/lab";
import { MapBackdrop, RangeRing, SunMark, IrHalo, DWARFS, HERO } from "../props/dwarfs";
import { POSTS, PostBubble, AliensHeadline, Magnifier } from "../props/buzz";
import { P12, W12, W13 } from "../cues";
import { TearCalendar, ReplyPaper, MarkerArrow, LetterTag, HotDogGalaxy, PAPER } from "../props/hotdogs";
import { WALL, SKY_SCALE, skyOffset } from "../props/lab";

const o = P12.S42.offset;
const L = (g: number) => g - o;

/** the same team as S04 (narration only: no lines, mouths closed) */
const TEAM: { id: string; look: CharacterLook; x: number; y: number; h: number; facing: 1 | -1 }[] = [
  { id: "astro-a", x: 150, y: 1190, h: 660, facing: 1, look: { gender: "female", skin: "umber", hairStyle: "curly", hairColor: "black", wardrobe: "labCoat", glasses: true } },
  { id: "astro-b", x: 1780, y: 1190, h: 660, facing: -1, look: { gender: "male", skin: "tan", hairStyle: "short", hairColor: "darkBrown", wardrobe: "labCoat", facialHair: "beard" } },
  { id: "astro-c", x: 1180, y: 930, h: 360, facing: 1, look: { gender: "male", skin: "porcelain", hairStyle: "short", hairColor: "ginger", wardrobe: "cozy", colors: { top: "#FFC93A", bottom: "#3A1E9E" } } },
];
/** the candidate under the magnifier (sky coords) */
const MAG = DWARFS[(HERO + 3) % DWARFS.length];

/** Part 13 tail: the camera ends pushed onto candidate G (the star under the magnifier) */
const MID_P = 0.8;
export const S42T_CAM = { x: -167, y: -303, push: 0.5 };
export const S42T_FOCUS = (() => {
  const wx = WALL.x0 + MAG.x * SKY_SCALE, wy = skyOffset.y + MAG.y * SKY_SCALE;
  const s = Math.exp(0.9 * S42T_CAM.push * MID_P);
  return { x: (960 - S42T_CAM.x * MID_P + s * (wx - 960)) / 1920, y: (540 - S42T_CAM.y * MID_P + s * (wy - 540)) / 1080 };
})();

export const S42ACloserLook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sp = (at: number, preset: "SNAPPY_POP" | "HEAVY_SLAM" | "TACTILE_WEIGHT" | "ELASTIC_SQUASH" = "SNAPPY_POP") => springAt(frame, fps, preset, at);

  const headline = Math.min(1.08, sp(L(W12.aliens) - 10, "HEAVY_SLAM"));
  const strike = Math.min(1, sp(L(W12.aliensEnd) - 22, "SNAPPY_POP"));
  const headlineGone = Math.min(1, sp(L(W12.said2) - 4, "TACTILE_WEIGHT"));
  const mag = Math.min(1.08, sp(L(W12.these) - 8, "HEAVY_SLAM"));
  const magSlide = Math.min(1, sp(L(W12.these) - 8, "TACTILE_WEIGHT"));
  const magX = MAG.x + (1 - magSlide) * 700;
  const zoomIn = Math.min(1, sp(L(W12.closer) - 6, "TACTILE_WEIGHT"));
  const postAt = (i: number) => L(W12.internet) - 6 + i * 6;
  // Part 13 tail
  const calm = Math.min(1, sp(L(W13.within) - 6, "TACTILE_WEIGHT"));
  const cal = Math.min(1.08, sp(L(W13.within) - 2, "HEAVY_SLAM"));
  const flips = [L(W13.weeks) - 8, L(W13.weeks) + 6, L(W13.other) - 4];
  const paper = Math.min(1.06, sp(L(W13.other) - 4, "HEAVY_SLAM"));
  const arrow = Math.max(0, Math.min(1, (frame - (L(W13.pointed) - 6)) / 24));
  const gTag = Math.min(1.1, sp(L(W13.pointed) + 14, "ELASTIC_SQUASH"));
  const fig = Math.min(1, sp(L(W13.sneaky) - 10, "TACTILE_WEIGHT"));
  const smudge = Math.min(1, sp(L(W13.sneaky) - 4, "TACTILE_WEIGHT"));
  const stamp = sp(L(W13.sneaky) + 2, "HEAVY_SLAM");

  const pose = (k: number) => {
    const shake = (a: number) => ({ ...POSES.explaining, headTurn: a, brow: 0.3, browAngle: -0.4, smile: -0.1, armL: 30, foreL: 20, armR: 40, foreR: -30 });
    const look = [
      [
        { frame: 0, pose: { ...POSES.thinking, headTurn: 0.4, headTilt: -6 } },
        { frame: L(W12.never), pose: { ...POSES.thinking, headTurn: 0.45, browAngle: -0.5, smile: -0.2 } },
        { frame: L(W12.these) - 6, pose: { ...POSES.curious, headTurn: 0.5, headTilt: -8, smile: 0.3 } },
        { frame: postAt(1) + 2, pose: { ...POSES.shocked, headTurn: 0.3 } },
        { frame: postAt(5), pose: { ...POSES.overwhelmed, headTurn: 0.2 } },
        { frame: L(W13.within) + 4, pose: { ...POSES.curious, headTurn: 0.5, headTilt: -6, smile: 0.1 } },
        { frame: L(W13.sneaky) - 8, pose: { ...POSES.thinking, headTurn: 0.5, browAngle: 0.4, brow: 0.7, smile: -0.15 } },
      ],
      [
        { frame: 0, pose: { ...POSES.curious, headTurn: -0.4, headTilt: -6 } },
        { frame: L(W12.aliens) - 6, pose: shake(-0.55) },
        { frame: L(W12.aliens) + 8, pose: shake(-0.1) },
        { frame: L(W12.aliens) + 22, pose: shake(-0.55) },
        { frame: L(W12.aliens) + 36, pose: shake(-0.15) },
        { frame: L(W12.said2) - 2, pose: { ...POSES.pointing, headTurn: -0.4, armR: 8, foreR: 6, armL: 95, foreL: 0 } },
        { frame: postAt(0) + 4, pose: { ...POSES.shocked, headTurn: -0.3 } },
        { frame: L(W13.within) + 8, pose: { ...POSES.curious, headTurn: -0.5, headTilt: -6 } },
        { frame: L(W13.pointed) - 6, pose: { ...POSES.thinking, headTurn: -0.5, browAngle: 0.4, brow: 0.7 } },
      ],
      [
        { frame: 0, pose: { ...POSES.curious, headTilt: -10 } },
        { frame: L(W12.careful), pose: { ...POSES.thinking, headTilt: -10, headTurn: -0.2 } },
        { frame: L(W12.these), pose: { ...POSES.curious, headTilt: -12, smile: 0.4 } },
        { frame: postAt(2), pose: { ...POSES.shocked } },
        { frame: L(W13.within) + 6, pose: { ...POSES.curious, headTilt: -10 } },
        { frame: L(W13.sneaky) - 6, pose: { ...POSES.curious, lean: 9, headTilt: -14, brow: 0.9, browAngle: 0.45, smile: -0.1 } },
      ],
    ];
    return look[k];
  };

  const lastPost = postAt(POSTS.length - 1);
  const shake = (1 - calm) * (frame > postAt(0) ? 4 * Math.sin(frame * 1.7) * Math.max(0, 1 - ((frame - postAt(0)) % 6) / 6) * Math.min(1, (frame - postAt(0)) / 40) : 0);
  const cam = springTrack(frame, fps, [
    { frame: 0, value: { x: 0, y: -70, push: 0.34 } },
    { frame: 10, value: { x: -20, y: -10, push: 0.08 }, preset: "TACTILE_WEIGHT" as const },
    { frame: L(W12.never) - 10, value: { x: 10, y: -10, push: 0.06 }, preset: "TACTILE_WEIGHT" as const },
    { frame: L(W12.these) - 10, value: { x: 20, y: -40, push: 0.16 }, preset: "TACTILE_WEIGHT" as const },
    { frame: L(W12.internet) - 10, value: { x: 0, y: 0, push: 0.02 }, preset: "TACTILE_WEIGHT" as const },
    { frame: L(W13.other) - 6, value: S42T_CAM, preset: "TACTILE_WEIGHT" as const },
  ]);

  const map = (
    <>
      <MapBackdrop frame={frame} o={1} />
      <RangeRing draw={1} radius={0} ang={150} />
      <SunMark s={1} frame={frame} />
      {DWARFS.map((d, i) => (
        <IrHalo key={`h${i}`} x={d.x} y={d.y} expect={0} ir={1} frame={frame} k={40 + i} />
      ))}
      {smudge > 0.01 ? (
        <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <HotDogGalaxy id="s42t-smudge" x={MAG.x + 20} y={MAG.y - 10} r={46 + 6 * Math.sin(frame / 10)} rot={-14} o={0.75 * smudge} heat={0.4} frame={frame} />
        </svg>
      ) : null}
      {DWARFS.map((d, i) => (
        <RedDwarf key={i} x={d.x} y={d.y} r={15} glow={0.8} id={`s42d${i}`} />
      ))}
    </>
  );

  return (
    <TactileStage mode="labViolet" camera={{ ...cam, x: cam.x + shake, roll: 0.3 * breathe(frame, fps, 7, "s42roll") }} baseColor="#05040F" palette={{ shadow: "#1E0C66", accents: ["#2FE8F5", "#FF6A3A", "#5CFF4A"] }} vignette={0.45}>
      <DepthLayer depth="midground" parallax={0.8}>
        <LabBack frame={frame} fps={fps} />
        <WallFeed>
          {map}
          <Magnifier x={magX} y={MAG.y} r={150 + 40 * zoomIn} o={mag * (1 - calm)}>
            <g transform={`translate(${magX} ${MAG.y}) scale(${2.6 + 0.8 * zoomIn}) translate(${-MAG.x} ${-MAG.y})`}>
              <circle cx={MAG.x} cy={MAG.y} r={300} fill="#0A0626" />
              <circle cx={MAG.x} cy={MAG.y} r={46} fill="#FF6A3A" opacity={0.35} />
              <circle cx={MAG.x} cy={MAG.y} r={15} fill="#E8402A" />
              <circle cx={MAG.x - 4} cy={MAG.y - 4} r={7} fill="#FF8A5A" />
              <circle cx={MAG.x} cy={MAG.y} r={34} fill="none" stroke="#FFE9A6" strokeWidth={2} strokeDasharray="4 5" opacity={0.8} />
            </g>
          </Magnifier>
          <div style={{ position: "absolute", inset: 0, opacity: 1 - headlineGone }}>
            <AliensHeadline s={headline} strike={strike} frame={frame} />
          </div>
          <MarkerArrow a={{ x: PAPER.x - PAPER.w / 2 + 10, y: PAPER.y - 60 }} b={{ x: MAG.x + 52, y: MAG.y - 12 }} bend={150} draw={arrow} />
          <LetterTag x={MAG.x - 62} y={MAG.y - 66} s={gTag} text="G" />
          <ReplyPaper s={paper} fig={fig} stamp={stamp} frame={frame} />
        </WallFeed>
        {cal > 0.01 ? <TearCalendar x={262} y={168} s={cal} frame={frame} flips={flips} labels={["1", "2", "3", "4"]} /> : null}
        <ExperiencerCharacter id={TEAM[2].id} x={TEAM[2].x} y={TEAM[2].y} height={TEAM[2].h} facing={TEAM[2].facing} look={TEAM[2].look} rim="#2FE8F5" timelineOffset={o} reactions={pose(2)} lookAt={{ x: -0.3, y: -0.9 }} />
      </DepthLayer>
      <DepthLayer depth="foreground" parallax={1.1}>
        {[0, 1].map((k) => (
          <ExperiencerCharacter key={TEAM[k].id} id={TEAM[k].id} x={TEAM[k].x} y={TEAM[k].y} height={TEAM[k].h} facing={TEAM[k].facing} look={TEAM[k].look} rim="#2FE8F5" timelineOffset={o} reactions={pose(k)} lookAt={{ x: k === 0 ? 0.7 : -0.7, y: -0.6 }} />
        ))}
        <Console side={-1} frame={frame} bump={1} />
        <Console side={1} frame={frame} bump={1} />
      </DepthLayer>
      <DepthLayer depth="overlayFx" parallax={0}>
        <KineticWrapper delay={L(W12.careful) - 6} exitAt={L(W12.aliens) - 8} preset="SNAPPY_POP" style={{ left: 110, top: 92 }} origin="0% 50%">
          <div style={{ transform: "translate(0, -50%)" }}>
            <Chip text="the 2024 team: careful" size={44} color="#A8FFF8" bg="rgba(30,12,102,0.9)" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W12.aliensEnd) - 18} exitAt={L(W12.said2) + 4} preset="HEAVY_SLAM" style={{ left: WALL_CENTRE.x, top: 560 }} origin="50% 50%">
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="✗ never said “aliens”" size={50} color="#FFF3DE" bg="#E0303A" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        <KineticWrapper delay={L(W12.deserve) - 8} exitAt={postAt(3)} preset="HEAVY_SLAM" style={{ left: WALL_CENTRE.x, top: 560 }} origin="50% 50%">
          <div style={{ transform: "translate(-50%, -50%)" }}>
            <Chip text="“these stars deserve a closer look”" size={50} color="#1E0C66" bg="#A8FFF8" style={{ textTransform: "none" }} />
          </div>
        </KineticWrapper>
        {POSTS.map((p, i) => (
          <KineticWrapper key={i} delay={postAt(i)} exitAt={L(W13.within) - 8 + i * 3} exitTo={p.from} preset="HEAVY_SLAM" style={{ left: p.x, top: p.y }} origin="50% 50%" from={p.from} impacts={i === POSTS.length - 1 ? [lastPost + 8] : undefined}>
            <PostBubble p={p} frame={frame} />
          </KineticWrapper>
        ))}
      </DepthLayer>
    </TactileStage>
  );
};
