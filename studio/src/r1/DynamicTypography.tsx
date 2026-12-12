import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { FONTS } from "../fonts";
import { FontRole, PALETTE, PhraseCard, ThemeMode, WordToken } from "./types";

const getRoleStyle = (
  role: FontRole,
  theme: ThemeMode,
  isActive: boolean,
  charCount: number,
): React.CSSProperties => {
  const onCream = theme === "cream";

  if (role === "bold") {
    const size = charCount > 14 ? 56 : charCount > 9 ? 66 : 78;
    return {
      fontFamily: FONTS.displaySans,
      fontWeight: 800,
      fontSize: size,
      lineHeight: 1.02,
      letterSpacing: "-0.03em",
      textTransform: "uppercase",
      color: isActive ? PALETTE.accentOrangeBright : PALETTE.accentOrange,
      textShadow: onCream
        ? "0 6px 24px rgba(232, 91, 37, 0.25)"
        : "0 6px 28px rgba(232, 91, 37, 0.45)",
    };
  }

  if (role === "script") {
    const size = charCount > 16 ? 52 : 64;
    return {
      fontFamily: FONTS.handScript,
      fontWeight: 700,
      fontSize: size,
      lineHeight: 0.98,
      letterSpacing: "0.01em",
      color: onCream ? "#221D1A" : "#FAF3EA",
      textShadow: onCream
        ? "0 2px 10px rgba(250, 241, 228, 0.8)"
        : "0 4px 18px rgba(0, 0, 0, 0.7)",
      rotate: "-1.5deg",
    };
  }

  if (role === "italicSerif") {
    const size = charCount > 16 ? 46 : 56;
    return {
      fontFamily: FONTS.editorialItalic,
      fontStyle: "italic",
      fontWeight: 600,
      fontSize: size,
      lineHeight: 1.06,
      letterSpacing: "-0.015em",
      color: isActive ? PALETTE.accentOrange : onCream ? "#1D1A18" : "#F7F1E8",
    };
  }

  const size = charCount > 24 ? 42 : 48;
  return {
    fontFamily: FONTS.caption,
    fontWeight: 500,
    fontSize: size,
    lineHeight: 1.15,
    letterSpacing: "-0.02em",
    color: onCream ? "#151312" : PALETTE.inkLight,
    textShadow: onCream
      ? "0 2px 14px rgba(250, 241, 228, 0.75)"
      : "0 3px 16px rgba(0, 0, 0, 0.65)",
  };
};

const AnimatedWord: React.FC<{
  token: WordToken;
  theme: ThemeMode;
  lineChars: number;
  currentTimeMs: number;
  currentFrameGlobal: number;
}> = ({ token, theme, lineChars, currentTimeMs, currentFrameGlobal }) => {
  const { fps } = useVideoConfig();

  const tokenStartFrame = Math.floor((token.startMs / 1000) * fps);
  const rel = Math.max(0, currentFrameGlobal - tokenStartFrame);
  const hasSpoken = currentTimeMs >= token.startMs - 55;
  const isActive =
    currentTimeMs >= token.startMs - 30 && currentTimeMs <= token.endMs + 45;

  const enter = spring({
    fps,
    frame: rel,
    config: { damping: 17, stiffness: 280, mass: 0.55 },
  });

  // Dimmed pre-reveal keeps triad centered without layout jumps, then pops crisply on speech
  const ghostOpacity = theme === "noir" && token.role === "bold" ? 0.34 : 0.25;
  const wordOpacity = hasSpoken ? interpolate(enter, [0, 1], [ghostOpacity, 1]) : ghostOpacity;
  const yOffset = hasSpoken ? interpolate(enter, [0, 1], [8, 0]) : 0;
  const activeBoost = isActive ? 1.06 : 1;
  const enterScale = hasSpoken ? interpolate(enter, [0, 1], [0.95, 1]) : 0.96;
  const roleStyle = getRoleStyle(token.role, theme, isActive, lineChars);

  return (
    <span
      style={{
        display: "inline-block",
        ...roleStyle,
        opacity: wordOpacity,
        translate: `0 ${yOffset}px`,
        scale: String(enterScale * activeBoost),
      }}
    >
      {token.text}
    </span>
  );
};

export const DynamicTypography: React.FC<{
  phrases: PhraseCard[];
  theme: ThemeMode;
  slot: "top" | "bottom" | "split-top";
  currentFrameGlobal: number;
  overVideo?: boolean;
}> = ({ phrases, theme, slot, currentFrameGlobal, overVideo = false }) => {
  const { fps } = useVideoConfig();
  const currentTimeMs = (currentFrameGlobal / fps) * 1000;

  const activePhrase = phrases.find(
    (p) => currentTimeMs >= p.startMs - 70 && currentTimeMs <= p.displayEndMs,
  );

  if (!activePhrase) {
    return null;
  }

  const phraseStartFrame = Math.floor((activePhrase.startMs / 1000) * fps);
  const exitFramesRemaining = Math.max(
    0,
    (activePhrase.displayEndMs - currentTimeMs) / (1000 / fps),
  );
  const fadeOut = interpolate(exitFramesRemaining, [0, 3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const enterProgress = spring({
    fps,
    frame: Math.max(0, currentFrameGlobal - phraseStartFrame),
    config: { damping: 20, stiffness: 220, mass: 0.7 },
  });

  const containerStyle: React.CSSProperties =
    slot === "split-top"
      ? {
          position: "absolute",
          top: 235,
          left: 84,
          right: 84,
          zIndex: 30,
        }
      : slot === "top"
        ? {
            position: "absolute",
            top: 175,
            left: 80,
            right: 80,
            zIndex: 30,
          }
        : {
            position: "absolute",
            bottom: 315,
            left: 80,
            right: 80,
            zIndex: 30,
          };

  const scrimGradient =
    overVideo && slot === "top"
      ? theme === "cream"
        ? "linear-gradient(to bottom, rgba(250,241,228,0.88) 0%, rgba(250,241,228,0.55) 68%, transparent 100%)"
        : "linear-gradient(to bottom, rgba(9,10,13,0.86) 0%, rgba(9,10,13,0.5) 70%, transparent 100%)"
      : overVideo && slot === "bottom"
        ? theme === "cream"
          ? "linear-gradient(to top, rgba(250,241,228,0.92) 0%, rgba(250,241,228,0.62) 72%, transparent 100%)"
          : "linear-gradient(to top, rgba(9,10,13,0.9) 0%, rgba(9,10,13,0.55) 72%, transparent 100%)"
        : undefined;

  return (
    <>
      {scrimGradient ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            ...(slot === "top" ? { top: 0, height: 500 } : { bottom: 0, height: 480 }),
            background: scrimGradient,
            pointerEvents: "none",
            zIndex: 20,
          }}
        />
      ) : null}

      <div
        style={{
          ...containerStyle,
          opacity: fadeOut,
          translate: `0 ${interpolate(enterProgress, [0, 1], [12, 0])}px`,
          display: "flex",
          flexDirection: "column",
          gap: 6,
          pointerEvents: "none",
        }}
      >
        {activePhrase.lines.map((line, li) => {
          const lineTextLen = line.tokens.map((t) => t.text).join(" ").length;
          const justify =
            line.align === "left"
              ? "flex-start"
              : line.align === "right"
                ? "flex-end"
                : "center";

          return (
            <div
              key={li}
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "baseline",
                justifyContent: justify,
                columnGap: 16,
                rowGap: 4,
                paddingRight: line.align === "right" ? 18 : 0,
                paddingLeft: line.align === "left" ? 18 : 0,
              }}
            >
              {line.tokens.map((tok, ti) => (
                <AnimatedWord
                  key={`${activePhrase.id}-${li}-${ti}`}
                  token={tok}
                  theme={theme}
                  lineChars={lineTextLen}
                  currentTimeMs={currentTimeMs}
                  currentFrameGlobal={currentFrameGlobal}
                />
              ))}
            </div>
          );
        })}
      </div>
    </>
  );
};
