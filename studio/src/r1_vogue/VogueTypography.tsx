import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { VOGUE_FONTS } from "./fonts";

export type VogueWordTier = "connect" | "accent" | "hero";
export type VogueFontRole = "displayItalic" | "editorialItalic" | "sansItalic";

export type OutfitThemeId =
  | "espressoSilver"
  | "sunsetHorizon"
  | "slateChrome"
  | "ceruleanAmber"
  | "houndstoothCouture";

export type VogueZone =
  | "torsoMid"
  | "deadCenter"
  | "lowerMid"
  | "upperSky"
  | "splitBridge";

export interface VogueTimedWord {
  word: string;
  start: number;
  end: number;
  tier?: VogueWordTier;
  fontRole?: VogueFontRole;
  breakBefore?: boolean;
}

export interface VogueCaptionPhrase {
  id: string;
  start: number;
  end: number;
  zone: VogueZone;
  theme: OutfitThemeId;
  words: VogueTimedWord[];
}

const ZONE_TOP: Record<VogueZone, number> = {
  upperSky: 635,
  deadCenter: 880,
  splitBridge: 960,
  torsoMid: 1125,
  lowerMid: 1225,
};

function getThemeGradient(
  theme: OutfitThemeId,
  tier: VogueWordTier,
  shimmer: number
): string {
  const s = shimmer * 7;
  switch (theme) {
    case "espressoSilver":
      if (tier === "hero") {
        return `linear-gradient(176deg, #FFFFFF 0%, #E7EDF5 ${34 + s}%, #A3B0C2 ${72 + s}%, #6A7688 100%)`;
      }
      if (tier === "accent") {
        return `linear-gradient(176deg, #FFFBE5 0%, #F8DF9D ${45 + s}%, #C68D34 100%)`;
      }
      return `linear-gradient(180deg, #FAF4E8 0%, #E1D5C1 55%, #A79883 100%)`;

    case "sunsetHorizon":
      if (tier === "hero") {
        return `linear-gradient(176deg, #FFF8B8 0%, #FFD64E ${34 + s}%, #DC7414 100%)`;
      }
      if (tier === "accent") {
        return `linear-gradient(176deg, #FFF3E4 0%, #FFC38B ${46 + s}%, #D1682E 100%)`;
      }
      return `linear-gradient(180deg, #FFF7EC 0%, #EED4AD 55%, #BA8B4C 100%)`;

    case "slateChrome":
      if (tier === "hero") {
        return `linear-gradient(176deg, #FFFFFF 0%, #E1E9F4 ${32 + s}%, #8E9CB0 100%)`;
      }
      if (tier === "accent") {
        return `linear-gradient(176deg, #FFF9BE 0%, #FFE052 ${48 + s}%, #CA7B0C 100%)`;
      }
      return `linear-gradient(180deg, #F4F7FC 0%, #CFD9E8 56%, #8F9CAE 100%)`;

    case "ceruleanAmber":
      if (tier === "hero") {
        return `linear-gradient(176deg, #FFF7B2 0%, #FFC92E ${34 + s}%, #E5720C 100%)`;
      }
      if (tier === "accent") {
        return `linear-gradient(176deg, #FFF5EC 0%, #FFCCA2 ${46 + s}%, #DF6B3B 100%)`;
      }
      return `linear-gradient(180deg, #FFFBE8 0%, #F5DA95 56%, #C38B24 100%)`;

    case "houndstoothCouture":
      if (tier === "hero") {
        return `linear-gradient(176deg, #FFF7AF 0%, #FFD13A ${34 + s}%, #C46E08 100%)`;
      }
      if (tier === "accent") {
        return `linear-gradient(176deg, #FFFFFF 0%, #DFE6F2 ${46 + s}%, #8A97AA 100%)`;
      }
      return `linear-gradient(180deg, #FFFDF3 0%, #ECE1C4 56%, #B49A60 100%)`;
  }
}

function getThemeExtrudeRgb(theme: OutfitThemeId): { r: number; g: number; b: number; glow: string } {
  switch (theme) {
    case "espressoSilver":
    case "slateChrome":
      return { r: 22, g: 24, b: 32, glow: "220, 232, 248" };
    case "ceruleanAmber":
      return { r: 28, g: 16, b: 8, glow: "255, 200, 72" };
    case "sunsetHorizon":
      return { r: 42, g: 18, b: 4, glow: "255, 198, 86" };
    case "houndstoothCouture":
      return { r: 24, g: 16, b: 4, glow: "255, 212, 82" };
  }
}

function buildExtrusion(
  depth: number,
  extrude: { r: number; g: number; b: number; glow: string },
  glowAlpha: number
): string {
  const shadows: string[] = [];
  for (let i = 1; i <= depth; i++) {
    const k = Math.max(0.35, 1 - i * 0.1);
    shadows.push(
      `0px ${(i * 1.25).toFixed(1)}px 0px rgb(${Math.round(extrude.r * k)}, ${Math.round(extrude.g * k)}, ${Math.round(extrude.b * k)})`
    );
  }
  shadows.push(`0px ${depth + 11}px ${depth * 3 + 14}px rgba(0, 0, 0, 0.92)`);
  if (glowAlpha > 0) {
    shadows.push(`0px 0px 26px rgba(${extrude.glow}, ${glowAlpha.toFixed(2)})`);
  }
  return shadows.join(", ");
}

function resolveFont(role: VogueFontRole | undefined, tier: VogueWordTier): {
  fontFamily: string;
  fontWeight: number;
  letterSpacing: string;
} {
  const resolved: VogueFontRole =
    role ?? (tier === "hero" ? "displayItalic" : tier === "accent" ? "editorialItalic" : "sansItalic");

  if (resolved === "displayItalic") {
    return { fontFamily: VOGUE_FONTS.displayItalic, fontWeight: 900, letterSpacing: "0.025em" };
  }
  if (resolved === "editorialItalic") {
    return { fontFamily: VOGUE_FONTS.editorialItalic, fontWeight: 900, letterSpacing: "0.02em" };
  }
  return { fontFamily: VOGUE_FONTS.sansItalic, fontWeight: 800, letterSpacing: "0.03em" };
}

export const VogueCaptionPhrase: React.FC<{ phrase: VogueCaptionPhrase }> = ({ phrase }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nowSec = frame / fps;

  if (nowSec < phrase.start - 0.08 || nowSec > phrase.end + 0.14) {
    return null;
  }

  const sFrame = Math.round(phrase.start * fps);
  const eFrame = Math.round(phrase.end * fps);
  const enterSp = spring({
    frame: frame - sFrame,
    fps,
    config: { damping: 16, stiffness: 190, mass: 0.65 },
  });
  const exitOp = interpolate(
    frame,
    [Math.max(sFrame, eFrame - 5), eFrame + 4],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const lines: VogueTimedWord[][] = [[]];
  for (const w of phrase.words) {
    if (w.breakBefore && lines[lines.length - 1].length > 0) {
      lines.push([w]);
    } else {
      lines[lines.length - 1].push(w);
    }
  }

  const extrude = getThemeExtrudeRgb(phrase.theme);

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        width: 830, // Right edge at 894px, inside Instagram right safe-zone (x <= 896)
        top: ZONE_TOP[phrase.zone],
        transform: `translateY(calc(-50% + ${((1 - enterSp) * 24).toFixed(1)}px))`,
        opacity: Math.min(1, enterSp * 1.35) * exitOp,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        pointerEvents: "none",
        zIndex: 45,
      }}
    >
      {/* Subtle wide-feathered scrim avoiding boxy outlines while sharpening metallic contrast */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          padding: "22px 26px",
          background:
            "radial-gradient(ellipse 72% 68% at 50% 50%, rgba(8, 8, 12, 0.52) 0%, rgba(8, 8, 12, 0.18) 48%, rgba(8, 8, 12, 0) 76%)",
        }}
      >
        {lines.map((line, li) => (
          <div
            key={li}
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "baseline",
              columnGap: 16,
              rowGap: 6,
            }}
          >
            {line.map((w, wi) => {
              const tier: VogueWordTier = w.tier ?? "connect";
              const wFrame = Math.round(w.start * fps);
              const wSp = spring({
                frame: frame - wFrame + 2,
                fps,
                config: { damping: 14, stiffness: 215, mass: 0.55 },
              });
              const isSpoken = nowSec >= w.start && nowSec <= w.end;
              const isPast = nowSec > w.end;
              const pulse = isSpoken
                ? 1 + 0.085 * Math.sin(Math.min(Math.PI, ((nowSec - w.start) / Math.max(0.12, w.end - w.start)) * Math.PI))
                : 1;

              const fontSpec = resolveFont(w.fontRole, tier);
              const upper = w.word.toUpperCase();
              const len = upper.trim().length;
              const wideTrim = len > 11 ? Math.max(0, (len - 11) * 4.5) : 0;

              const baseSize =
                tier === "hero"
                  ? (w.fontRole === "editorialItalic" ? 98 : 108) - wideTrim
                  : tier === "accent"
                  ? (w.fontRole === "editorialItalic" ? 68 : 66) - Math.min(8, wideTrim * 0.5)
                  : 44;

              const depth = tier === "hero" ? 7 : tier === "accent" ? 5 : 3;
              const scale = (0.93 + 0.07 * wSp) * pulse;
              const rotX = (1 - wSp) * 16;
              const wordOp = interpolate(wSp, [0, 0.35, 1], [0.85, 0.94, 1], {
                extrapolateRight: "clamp",
              });
              const shimmer = isSpoken ? Math.sin((nowSec - w.start) * 9) * 0.55 : isPast ? 0.18 : -0.1;
              const glowAlpha = isSpoken ? (tier === "hero" ? 0.55 : 0.38) : tier === "hero" ? 0.24 : 0.1;

              return (
                <span
                  key={`${li}-${wi}-${upper}`}
                  style={{
                    position: "relative",
                    display: "inline-block",
                    transformOrigin: "center bottom",
                    transform: `perspective(900px) rotateX(${rotX.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
                    opacity: wordOp,
                    fontSize: baseSize,
                    lineHeight: tier === "hero" ? 0.94 : 1.08,
                    fontStyle: "italic",
                    textTransform: "uppercase",
                    padding: "2px 6px",
                    filter: isSpoken ? "brightness(1.1)" : "brightness(1.0)",
                    ...fontSpec,
                  }}
                >
                  {/* Back 3D Extruded Bevel & Drop Shadow Pass */}
                  <span
                    aria-hidden
                    style={{
                      position: "absolute",
                      inset: 0,
                      color: `rgb(${extrude.r}, ${extrude.g}, ${extrude.b})`,
                      textShadow: buildExtrusion(depth, extrude, glowAlpha),
                      WebkitTextStroke:
                        tier === "hero"
                          ? `2px rgba(${extrude.r}, ${extrude.g}, ${extrude.b}, 0.92)`
                          : `1px rgba(${extrude.r}, ${extrude.g}, ${extrude.b}, 0.85)`,
                      userSelect: "none",
                    }}
                  >
                    {upper}
                  </span>

                  {/* Front Metallic Beveled Gradient Pass (Always Italic, Always Bold, Always Uppercase) */}
                  <span
                    style={{
                      position: "relative",
                      display: "inline-block",
                      backgroundImage: getThemeGradient(phrase.theme, tier, shimmer),
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                      color: "transparent",
                      WebkitTextFillColor: "transparent",
                      WebkitTextStroke:
                        tier === "hero"
                          ? "0.7px rgba(255, 255, 255, 0.45)"
                          : "0.35px rgba(255, 255, 255, 0.3)",
                    }}
                  >
                    {upper}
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
