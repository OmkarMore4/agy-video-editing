import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FRESH_FONTS } from "./fonts";

export type WordTier = "connect" | "accent" | "hero";
export type WordFontRole = "condensed" | "editorialItalic" | "sans";

export interface TimedWord {
  word: string;
  start: number;
  end: number;
  tier?: WordTier;
  fontRole?: WordFontRole;
  breakBefore?: boolean;
}

export type CaptionZone =
  | "torsoCenter"
  | "deadCenter"
  | "lowerCenter"
  | "upperCenter"
  | "splitSeam";

export interface CaptionPhrase {
  id: string;
  start: number;
  end: number;
  zone: CaptionZone;
  words: TimedWord[];
  align?: "center" | "left";
}

const ZONE_TOP_PX: Record<CaptionZone, number> = {
  upperCenter: 650,
  deadCenter: 830,
  splitSeam: 935,
  torsoCenter: 1055,
  lowerCenter: 1125,
};

function getGradientForTier(tier: WordTier, shimmerPos: number): string {
  if (tier === "hero") {
    return `linear-gradient(176deg, #FFF7AD 0%, #FFE24A ${30 + shimmerPos * 8}%, #FFAD14 ${70 + shimmerPos * 6}%, #B86505 100%)`;
  }
  if (tier === "accent") {
    return `linear-gradient(176deg, #FFF099 0%, #F5C231 ${46 + shimmerPos * 6}%, #CE7B0D 100%)`;
  }
  // Strictly champagne gold for connectors (zero plain white text)
  return `linear-gradient(180deg, #F9E8A2 0%, #E0B556 54%, #B57F1E 100%)`;
}

function getFontForWord(fontRole: WordFontRole | undefined, tier: WordTier): {
  fontFamily: string;
  fontStyle: "normal" | "italic";
  fontWeight: number;
  letterSpacing: string;
  textTransform: "uppercase" | "none";
} {
  const role: WordFontRole =
    fontRole ??
    (tier === "hero" ? "condensed" : tier === "accent" ? "editorialItalic" : "sans");

  if (role === "condensed") {
    return {
      fontFamily: FRESH_FONTS.condensed,
      fontStyle: "normal",
      fontWeight: 900,
      letterSpacing: "0.025em",
      textTransform: "uppercase",
    };
  }
  if (role === "editorialItalic") {
    return {
      fontFamily: FRESH_FONTS.editorialItalic,
      fontStyle: "italic",
      fontWeight: 700,
      letterSpacing: "0.01em",
      textTransform: "none",
    };
  }
  return {
    fontFamily: FRESH_FONTS.sans,
    fontStyle: "normal",
    fontWeight: 700,
    letterSpacing: "0.015em",
    textTransform: "none",
  };
}

function buildExtrusionShadow(depth: number, glowAlpha: number): string {
  const steps: string[] = [];
  for (let i = 1; i <= depth; i++) {
    const r = Math.max(14, 72 - i * 8);
    const g = Math.max(7, 38 - i * 5);
    const b = Math.max(1, 5 - i);
    steps.push(`0px ${i * 1.15}px 0px rgb(${r}, ${g}, ${b})`);
  }
  steps.push(`0px ${depth + 10}px ${depth * 3 + 12}px rgba(8, 4, 0, 0.9)`);
  if (glowAlpha > 0) {
    steps.push(`0px 0px 24px rgba(255, 200, 54, ${glowAlpha.toFixed(2)})`);
  }
  return steps.join(", ");
}

export const GoldCaptionPhrase: React.FC<{ phrase: CaptionPhrase }> = ({ phrase }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nowSec = frame / fps;

  if (nowSec < phrase.start - 0.08 || nowSec > phrase.end + 0.14) {
    return null;
  }

  const startFrame = Math.round(phrase.start * fps);
  const endFrame = Math.round(phrase.end * fps);
  const enterSpring = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 16, stiffness: 185, mass: 0.65 },
  });
  const exitProgress = interpolate(
    frame,
    [Math.max(startFrame, endFrame - 5), endFrame + 4],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const containerOpacity = Math.min(1, enterSpring * 1.35) * exitProgress;
  const containerLift = (1 - enterSpring) * 26;
  const topPx = ZONE_TOP_PX[phrase.zone];
  const align = phrase.align ?? "center";

  // Group into explicit visual lines cleanly so centered multi-tier lockups feel composed
  const lines: TimedWord[][] = [[]];
  for (const w of phrase.words) {
    if (w.breakBefore && lines[lines.length - 1].length > 0) {
      lines.push([w]);
    } else {
      lines[lines.length - 1].push(w);
    }
  }

  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        width: 812, // Right edge = 884px (< 896px Instagram UI boundary)
        top: topPx,
        transform: `translateY(calc(-50% + ${containerLift.toFixed(1)}px))`,
        opacity: containerOpacity,
        display: "flex",
        flexDirection: "column",
        alignItems: align === "left" ? "flex-start" : "center",
        gap: 6,
        pointerEvents: "none",
        zIndex: 40,
      }}
    >
      {/* Subtle ambient legibility halo behind center lockup — wide soft fade to zero so no box seam appears */}
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: align === "left" ? "flex-start" : "center",
          gap: 6,
          padding: "24px 44px",
          background:
            "radial-gradient(ellipse 72% 68% at 50% 50%, rgba(10, 6, 1, 0.44) 0%, rgba(10, 6, 1, 0.16) 46%, rgba(10, 6, 1, 0) 76%)",
        }}
      >
        {lines.map((line, li) => (
          <div
            key={li}
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: align === "left" ? "flex-start" : "center",
              alignItems: "baseline",
              columnGap: 15,
              rowGap: 6,
            }}
          >
            {line.map((w, wi) => {
              const tier: WordTier = w.tier ?? "connect";
              const wordFrame = Math.round(w.start * fps);
              const wordSp = spring({
                frame: frame - wordFrame + 2,
                fps,
                config: { damping: 14, stiffness: 210, mass: 0.55 },
              });
              const isSpoken = nowSec >= w.start && nowSec <= w.end;
              const isPast = nowSec > w.end;
              const activePulse = isSpoken
                ? 1 + 0.085 * Math.sin(Math.min(Math.PI, ((nowSec - w.start) / Math.max(0.12, w.end - w.start)) * Math.PI))
                : 1;

              const fontSpec = getFontForWord(w.fontRole, tier);
              const charLen = w.word.trim().length;
              const widthClamp = charLen > 11 ? Math.max(0, (charLen - 11) * 4.5) : 0;
              const baseSize =
                tier === "hero"
                  ? (w.fontRole === "editorialItalic" ? 112 : 118) - widthClamp
                  : tier === "accent"
                  ? (w.fontRole === "editorialItalic" ? 74 : 72) - Math.min(8, widthClamp * 0.5)
                  : 48;

              const depth = tier === "hero" ? 7 : tier === "accent" ? 5 : 3;
              const wordScale = (0.92 + 0.08 * wordSp) * activePulse;
              const wordRotX = (1 - wordSp) * 18;
              // Keep upcoming words clearly readable in rich satin gold (0.84 -> 1.0), never muddy 0.25
              const wordOpacity = interpolate(wordSp, [0, 0.35, 1], [0.84, 0.94, 1], {
                extrapolateRight: "clamp",
              });
              const shimmerOffset = isSpoken
                ? Math.sin((nowSec - w.start) * 9) * 0.5
                : isPast
                ? 0.2
                : -0.1;

              const glowAlpha = isSpoken
                ? tier === "hero"
                  ? 0.62
                  : 0.44
                : tier === "hero"
                ? 0.28
                : 0.14;

              return (
                <span
                  key={`${li}-${wi}-${w.word}`}
                  style={{
                    position: "relative",
                    display: "inline-block",
                    transformOrigin: "center bottom",
                    transform: `perspective(850px) rotateX(${wordRotX.toFixed(2)}deg) scale(${wordScale.toFixed(3)})`,
                    opacity: wordOpacity,
                    fontSize: baseSize,
                    lineHeight: tier === "hero" ? 0.93 : 1.08,
                    padding: "2px 4px",
                    filter: isSpoken ? "brightness(1.12)" : isPast ? "brightness(1.0)" : "brightness(0.95)",
                    ...fontSpec,
                  }}
                >
                  {/* Back 3D Extrusion & Deep Shadow Pass */}
                  <span
                    aria-hidden
                    style={{
                      position: "absolute",
                      inset: 0,
                      color: "rgb(48, 25, 3)",
                      textShadow: buildExtrusionShadow(depth, glowAlpha),
                      WebkitTextStroke: tier === "hero" ? "2px rgba(68, 38, 4, 0.9)" : "1px rgba(56, 30, 3, 0.8)",
                      userSelect: "none",
                    }}
                  >
                    {w.word}
                  </span>

                  {/* Front Metallic Beveled Golden-Yellow Gradient Pass */}
                  <span
                    style={{
                      position: "relative",
                      display: "inline-block",
                      backgroundImage: getGradientForTier(tier, shimmerOffset),
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                      color: "transparent",
                      WebkitTextFillColor: "transparent",
                      WebkitTextStroke:
                        tier === "hero"
                          ? "0.8px rgba(255, 246, 178, 0.55)"
                          : "0.4px rgba(255, 240, 175, 0.35)",
                      filter: isSpoken ? "brightness(1.1)" : "brightness(1.0)",
                    }}
                  >
                    {w.word}
                  </span>
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};
