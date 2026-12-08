/**
 * Character + colour review sheet for Part 1 (stills only, not part of the video).
 * Three candidate looks for the lead (the "viewer" voice, who plays the engineer),
 * each shown in a launch-ready pose and a shocked pose, standing on the dim red-dwarf world.
 */
import React from "react";
import { AbsoluteFill } from "remotion";
import { TactileStage, DepthLayer, ExperiencerCharacter, Glow, ContactShadow, FONT_STACK, type CharacterLook } from "../../../components/hybrid-kit";

export const LEAD_OPTIONS: { key: string; title: string; look: CharacterLook }[] = [
  {
    key: "A",
    title: "Teal flight suit",
    look: { gender: "female", skin: "bronze", hairStyle: "ponytail", hairColor: "darkBrown", wardrobe: "casualModern", colors: { top: "#18B8B0", bottom: "#0E6E78", shoes: "#062E36", accent: "#FFC72C" } },
  },
  {
    key: "B",
    title: "Cream work suit",
    look: { gender: "female", skin: "umber", hairStyle: "curly", hairColor: "black", wardrobe: "casualModern", colors: { top: "#F2EAD3", bottom: "#3A1E9E", shoes: "#1E1030", accent: "#34E8F5" } },
  },
  {
    key: "C",
    title: "Lavender suit",
    look: { gender: "female", skin: "peach", hairStyle: "bun", hairColor: "auburn", wardrobe: "casualModern", colors: { top: "#B3A4F5", bottom: "#3A1E9E", shoes: "#1E0C66", accent: "#2FE8F5" } },
  },
];

const Chip: React.FC<{ x: number; y: number; text: string; big?: boolean }> = ({ x, y, text, big }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: "translate(-50%, 0)",
      padding: big ? "10px 26px" : "8px 20px",
      borderRadius: 999,
      background: "rgba(26,4,18,0.78)",
      color: "#FFE9D6",
      fontFamily: FONT_STACK,
      fontWeight: big ? 900 : 700,
      fontSize: big ? 34 : 22,
      letterSpacing: big ? 1 : 3,
      textTransform: "uppercase",
      whiteSpace: "nowrap",
    }}
  >
    {text}
  </div>
);

export const CharacterSheet: React.FC = () => (
  <TactileStage mode="lavaHeat" baseColor="#3A0614" grain={0.05} vignette={0.45}>
    <DepthLayer depth="farSky">
      <AbsoluteFill style={{ background: "linear-gradient(180deg, #2A0412 0%, #6A0E2E 48%, #C21A3A 78%, #F0583C 100%)" }} />
      {/* the dim red dwarf, huge and soft in this world's sky */}
      <Glow x={960} y={760} radius={170} color="#FF3D2A" core="#FFB27A" intensity={0.5} />
      <div style={{ position: "absolute", left: 960 - 300, top: 760 - 300, width: 600, height: 600, borderRadius: 300, background: "radial-gradient(circle at 42% 38%, #FF9A5A 0%, #F0402E 55%, #B8122E 100%)", opacity: 0.85 }} />
    </DepthLayer>
    <DepthLayer depth="background">
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <path d="M0 860 C 300 800, 520 840, 760 812 S 1260 780, 1500 826 S 1800 800, 1920 820 L1920 1080 L0 1080 Z" fill="#5A0A24" />
        <path d="M0 900 C 420 870, 800 905, 1180 880 S 1700 870, 1920 892 L1920 1080 L0 1080 Z" fill="#2A0616" />
        <path d="M0 900 C 420 870, 800 905, 1180 880 S 1700 870, 1920 892" fill="none" stroke="#FF6A3A" strokeOpacity={0.55} strokeWidth={6} strokeLinecap="round" />
      </svg>
    </DepthLayer>
    <DepthLayer depth="subject">
      {LEAD_OPTIONS.map((o, i) => {
        const cx = 330 + i * 630;
        return (
          <React.Fragment key={o.key}>
            <ContactShadow x={cx - 105} y={918} width={150} color="#12020A" />
            <ContactShadow x={cx + 105} y={918} width={150} color="#12020A" />
            <ExperiencerCharacter id={`lead-${o.key}-a`} x={cx - 105} y={918} height={420} look={o.look} rim="#FFB27A" reactions={[{ frame: 0, pose: "determined" }]} lookAt={{ x: 0.4, y: -0.1 }} />
            <ExperiencerCharacter id={`lead-${o.key}-b`} x={cx + 105} y={918} height={420} look={o.look} rim="#FFB27A" facing={-1} reactions={[{ frame: 0, pose: "shocked" }]} lookAt={{ x: -0.3, y: -0.2 }} />
            <Chip x={cx} y={78} text={`${o.key} · ${o.title}`} big />
          </React.Fragment>
        );
      })}
      <Chip x={960} y={1000} text="lead · determined (launch)  /  shocked (“actual aliens?”)" />
    </DepthLayer>
  </TactileStage>
);
