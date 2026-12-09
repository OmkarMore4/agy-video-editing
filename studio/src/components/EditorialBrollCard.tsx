import type React from "react";
import { Circle, CrossedOff, Highlight, Underline } from "@remotion/rough-notation";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS } from "../fonts";

export type BrollVariant =
  | "radio-era"
  | "akashvani"
  | "voice-crafting"
  | "diadem-crown"
  | "gaushala";

type ThemeConfig = {
  readonly bg: string;
  readonly gridColor: string;
  readonly textPrimary: string;
  readonly textAccent: string;
  readonly badgeBg: string;
  readonly badgeText: string;
  readonly accentColor: string;
  readonly eyebrow: string;
  readonly headlineTop: string;
  readonly headlineBottom: string;
  readonly subtitle: string;
  readonly image?: string;
  readonly annotation: "crossed-top" | "highlight-bottom" | "underline-bottom" | "circle-bottom" | "waves";
};

const THEMES: Record<BrollVariant, ThemeConfig> = {
  "radio-era": {
    bg: "#F5F1E8",
    gridColor: "rgba(24, 24, 27, 0.065)",
    textPrimary: "#18181B",
    textAccent: "#B45309",
    badgeBg: "#18181B",
    badgeText: "#FDE68A",
    accentColor: "#DC2626",
    eyebrow: "CHILDHOOD MEMORIES",
    headlineTop: "NO TV",
    headlineBottom: "ONLY RADIO",
    subtitle: "पहिल्या आमच्या घरी रेडिओ होता",
    image: "assets/vintage_radio.jpg",
    annotation: "crossed-top",
  },
  akashvani: {
    bg: "#B91C1C",
    gridColor: "rgba(255, 255, 255, 0.09)",
    textPrimary: "#FFFFFF",
    textAccent: "#FDE047",
    badgeBg: "#FEF3C7",
    badgeText: "#991B1B",
    accentColor: "#FDE047",
    eyebrow: "BROADCAST ARCHIVE",
    headlineTop: "आकाशवाणी",
    headlineBottom: "विविध भारती",
    subtitle: "बातम्या • संगीत • आठवणी",
    image: "assets/vintage_radio.jpg",
    annotation: "waves",
  },
  "voice-crafting": {
    bg: "#EFEBF8",
    gridColor: "rgba(109, 40, 217, 0.08)",
    textPrimary: "#1E1B4B",
    textAccent: "#6D28D9",
    badgeBg: "#6D28D9",
    badgeText: "#FFFFFF",
    accentColor: "rgba(253, 224, 71, 0.72)",
    eyebrow: "SKILL BUILDING",
    headlineTop: "Communication",
    headlineBottom: "VOICE CRAFTING",
    subtitle: "Voice Modulation • Mentors Guidance",
    image: "assets/broadcast_mic.jpg",
    annotation: "highlight-bottom",
  },
  "diadem-crown": {
    bg: "#FAF7F0",
    gridColor: "rgba(180, 83, 9, 0.075)",
    textPrimary: "#1C1917",
    textAccent: "#B45309",
    badgeBg: "#D97706",
    badgeText: "#FFFFFF",
    accentColor: "#D97706",
    eyebrow: "THE STAGE",
    headlineTop: "DIADEM",
    headlineBottom: "MRS. MAHARASHTRA",
    subtitle: "स्वतःला घडवण्याचं व्यासपीठ",
    image: "assets/pageant_crown.jpg",
    annotation: "underline-bottom",
  },
  gaushala: {
    bg: "#F1F4EC",
    gridColor: "rgba(20, 83, 45, 0.07)",
    textPrimary: "#14532D",
    textAccent: "#EA580C",
    badgeBg: "#14532D",
    badgeText: "#F0FDF4",
    accentColor: "#EA580C",
    eyebrow: "AT THE GAUSHALA",
    headlineTop: "BEYOND WORDS",
    headlineBottom: "HEART TO HEART",
    subtitle: "पण मी बोललेलं त्यांना नक्कीच कळतं",
    image: "assets/gaushala_cow.jpg",
    annotation: "circle-bottom",
  },
};

type EditorialBrollCardProps = {
  readonly variant: BrollVariant;
  readonly durationInFrames: number;
};

export const EditorialBrollCard: React.FC<EditorialBrollCardProps> = ({
  variant,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const theme = THEMES[variant];

  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 165, mass: 0.75 },
  });
  const exit = interpolate(frame, [durationInFrames - 10, durationInFrames], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const annotateProgress = interpolate(frame, [10, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const floatY = Math.sin((frame / fps) * Math.PI * 1.4) * 8;
  const subtleDrift = interpolate(frame, [0, durationInFrames], [1.0, 1.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const isMarathiHero = variant === "akashvani";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.bg,
        backgroundImage: `linear-gradient(${theme.gridColor} 1.5px, transparent 1.5px), linear-gradient(90deg, ${theme.gridColor} 1.5px, transparent 1.5px)`,
        backgroundSize: "54px 54px",
        opacity: Math.min(enter * 1.2, 1) * exit,
        justifyContent: "flex-start",
        alignItems: "center",
        paddingTop: 150,
        paddingLeft: 80,
        paddingRight: 80,
      }}
    >
      {/* Subtle editorial paper frame border */}
      <div
        style={{
          position: "absolute",
          inset: 32,
          border: `2px solid ${theme.gridColor}`,
          borderRadius: 36,
          pointerEvents: "none",
        }}
      />

      {/* Eyebrow pill */}
      <div
        style={{
          backgroundColor: theme.badgeBg,
          color: theme.badgeText,
          fontFamily: FONTS.displaySans,
          fontSize: 24,
          fontWeight: 800,
          letterSpacing: "0.14em",
          padding: "10px 26px",
          borderRadius: 999,
          marginBottom: 30,
          scale: `${0.85 + 0.15 * enter}`,
          boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
        }}
      >
        {theme.eyebrow}
      </div>

      {/* Editorial headline */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 8,
          marginBottom: 34,
          translate: `0px ${(1 - enter) * 28}px`,
        }}
      >
        <div
          style={{
            fontFamily: isMarathiHero ? FONTS.marathiSerif : FONTS.editorialItalic,
            fontSize: 78,
            fontWeight: 700,
            lineHeight: 1.08,
            color: theme.textPrimary,
          }}
        >
          {theme.annotation === "crossed-top" ? (
            <CrossedOff
              color={theme.accentColor}
              strokeWidth={7}
              progress={annotateProgress}
            >
              {theme.headlineTop}
            </CrossedOff>
          ) : (
            theme.headlineTop
          )}
        </div>

        <div
          style={{
            fontFamily: isMarathiHero ? FONTS.caption : FONTS.displaySans,
            fontSize: variant === "diadem-crown" || variant === "gaushala" ? 66 : 82,
            fontWeight: 900,
            lineHeight: 1.08,
            marginTop: variant === "gaushala" ? 10 : 0,
            marginBottom: variant === "gaushala" ? 8 : 0,
            color: theme.textAccent,
            letterSpacing: isMarathiHero ? "0em" : "-0.02em",
          }}
        >
          {theme.annotation === "highlight-bottom" ? (
            <Highlight
              color={theme.accentColor}
              progress={annotateProgress}
              padding={{ top: 6, bottom: 6, left: 16, right: 16 }}
            >
              {theme.headlineBottom}
            </Highlight>
          ) : theme.annotation === "underline-bottom" ? (
            <Underline
              color={theme.accentColor}
              strokeWidth={6}
              progress={annotateProgress}
            >
              {theme.headlineBottom}
            </Underline>
          ) : theme.annotation === "circle-bottom" ? (
            <Circle
              color={theme.accentColor}
              strokeWidth={6}
              progress={annotateProgress}
              padding={{ top: 6, bottom: 6, left: 16, right: 16 }}
            >
              {theme.headlineBottom}
            </Circle>
          ) : (
            theme.headlineBottom
          )}
        </div>

        <div
          style={{
            marginTop: 14,
            fontFamily: FONTS.caption,
            fontSize: 34,
            fontWeight: 700,
            color: theme.textPrimary,
            opacity: 0.85,
          }}
        >
          {theme.subtitle}
        </div>
      </div>

      {/* Hero Paper-Collage Artwork Card */}
      <div
        style={{
          position: "relative",
          width: 680,
          height: 680,
          borderRadius: 42,
          overflow: "hidden",
          backgroundColor: "#FFFFFF",
          border:
            variant === "akashvani"
              ? "8px solid #FEF3C7"
              : "6px solid rgba(255, 255, 255, 0.9)",
          boxShadow: "0 28px 65px rgba(0, 0, 0, 0.24)",
          scale: `${(0.88 + 0.12 * enter) * subtleDrift}`,
          translate: `0px ${floatY}px`,
          rotate: variant === "radio-era" ? "-1.5deg" : variant === "voice-crafting" ? "1.2deg" : "0deg",
        }}
      >
        {theme.image ? (
          <Img
            src={staticFile(theme.image)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        ) : null}

        {/* Animated broadcast pulse rings for Akashvani card */}
        {theme.annotation === "waves" ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at 63% 48%, rgba(253,224,71,0.28) 0%, rgba(185,28,28,0.12) 60%, rgba(185,28,28,0.35) 100%)",
              display: "flex",
              justifyContent: "center",
              alignItems: "flex-end",
              paddingBottom: 28,
              gap: 10,
            }}
          >
            {[0.4, 0.75, 1.0, 0.6, 0.9, 0.5, 0.85, 0.45].map((amp, i) => {
              const barScale =
                0.45 + 0.55 * Math.abs(Math.sin((frame / fps) * 6 + i * 0.9) * amp);
              return (
                <div
                  key={i}
                  style={{
                    width: 16,
                    height: 76 * barScale,
                    borderRadius: 99,
                    backgroundColor: "#FDE047",
                    boxShadow: "0 0 16px rgba(253, 224, 71, 0.65)",
                  }}
                />
              );
            })}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};
