import React from "react";
import { interpolate, spring, useVideoConfig } from "remotion";
import { FONTS } from "../fonts";
import { BehindHeroSpec, R2PhraseCard, R2WordToken } from "./types";

const GRADIENTS = {
  gold: "linear-gradient(172deg, #FFF7C8 0%, #FFE047 26%, #F59E0B 66%, #DC4A11 100%)",
  lemon: "linear-gradient(175deg, #FFFFFF 0%, #FFF37A 35%, #FFBF24 78%, #EA580C 100%)",
  metallicWhite: "linear-gradient(175deg, #FFFFFF 0%, #EFECE6 45%, #B8B2A6 100%)",
};

const EXTRUDE_SHADOW = [
  "1px 1px 0px #8B4107",
  "2px 2px 0px #7F3906",
  "3px 3px 0px #723105",
  "4px 4px 0px #652A04",
  "5px 6px 0px #592303",
  "6px 7px 0px #4C1C03",
  "7px 9px 0px #3F1502",
  "8px 11px 0px #321002",
  "9px 13px 0px #250B01",
  "10px 15px 0px #1A0701",
  "12px 20px 36px rgba(0, 0, 0, 0.85)",
  "0px 0px 44px rgba(245, 158, 11, 0.35)",
].join(", ");

const CAPTION_GOLD_EXTRUDE = [
  "1px 1px 0px #8C3E08",
  "2px 2px 0px #723105",
  "3px 3px 0px #542103",
  "4px 5px 0px #391402",
  "5px 7px 14px rgba(0, 0, 0, 0.88)",
  "0px 0px 26px rgba(255, 188, 36, 0.38)",
].join(", ");

const CAPTION_WHITE_SHADOW =
  "1px 2px 0px rgba(0,0,0,0.9), 2px 4px 0px rgba(0,0,0,0.75), 0px 8px 22px rgba(0,0,0,0.9)";

const hasDevanagari = (str: string) => /[\u0900-\u097F]/.test(str);

export const BehindSubjectHero3D: React.FC<{
  spec: BehindHeroSpec;
  localFrame: number;
  durationInFrames: number;
}> = ({ spec, localFrame, durationInFrames }) => {
  const { fps } = useVideoConfig();
  const enter = spring({
    fps,
    frame: localFrame,
    config: { damping: 18, stiffness: 150, mass: 0.9 },
  });

  const slowDrift = interpolate(localFrame, [0, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dir = spec.slideDirection ?? "zoom";
  const tx =
    dir === "left"
      ? interpolate(enter, [0, 1], [-180, 0]) + interpolate(slowDrift, [0, 1], [0, 26])
      : dir === "right"
        ? interpolate(enter, [0, 1], [180, 0]) - interpolate(slowDrift, [0, 1], [0, 26])
        : interpolate(slowDrift, [0, 1], [-12, 12]);

  const baseScale =
    dir === "zoom"
      ? interpolate(enter, [0, 1], [1.28, 1]) * interpolate(slowDrift, [0, 1], [1, 1.08])
      : interpolate(enter, [0, 1], [0.92, 1]) * interpolate(slowDrift, [0, 1], [0.99, 1.07]);

  const rotY = interpolate(slowDrift, [0, 1], [-4, 4]);
  const fontSize = spec.fontSize ?? (hasDevanagari(spec.primaryWord) ? 245 : 320);
  const secondarySize = Math.min(54, Math.max(38, Math.round(fontSize * 0.2)));
  const yPos = spec.yOffset ?? 310;
  const grad = GRADIENTS[spec.gradient ?? "gold"];
  const heroFont = hasDevanagari(spec.primaryWord)
    ? FONTS.devanagariHero
    : FONTS.condensedHero;

  const sweepPct = interpolate(slowDrift, [0, 1], [-40, 140]);

  return (
    <div
      style={{
        position: "absolute",
        top: yPos,
        left: 48,
        right: 48,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
        perspective: "1100px",
        opacity: interpolate(localFrame, [0, 6], [0, 0.98], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        transform: `translate3d(${tx}px, 0px, 0px) scale(${baseScale}) rotateY(${rotY}deg) rotate(${spec.tiltDeg ?? -2}deg)`,
      }}
    >
      {spec.secondaryWord ? (
        <div
          style={{
            position: "relative",
            marginBottom: 8,
            maxWidth: 940,
            textAlign: "center",
            fontFamily: hasDevanagari(spec.secondaryWord)
              ? FONTS.devanagariHero
              : FONTS.oswaldCondensed,
            fontWeight: 700,
            fontSize: secondarySize,
            letterSpacing: hasDevanagari(spec.secondaryWord) ? "0.02em" : "0.14em",
            textTransform: "uppercase",
            color: "#FFF4D2",
            textShadow: "0 4px 18px rgba(0,0,0,0.92), 0 0 24px rgba(255,200,80,0.45)",
            opacity: 0.95,
          }}
        >
          {spec.secondaryWord}
        </div>
      ) : null}

      <div style={{ position: "relative", whiteSpace: "nowrap" }}>
        {/* 3D Extruded Depth Layer */}
        <span
          aria-hidden
          style={{
            display: "block",
            fontFamily: heroFont,
            fontWeight: 900,
            fontSize,
            lineHeight: 0.92,
            letterSpacing: hasDevanagari(spec.primaryWord) ? "0.01em" : "-0.02em",
            textTransform: "uppercase",
            color: "#8B4107",
            textShadow: EXTRUDE_SHADOW,
          }}
        >
          {spec.primaryWord}
        </span>

        {/* Gradient + Specular Bevel Face Layer */}
        <span
          style={{
            position: "absolute",
            inset: 0,
            display: "block",
            fontFamily: heroFont,
            fontWeight: 900,
            fontSize,
            lineHeight: 0.92,
            letterSpacing: hasDevanagari(spec.primaryWord) ? "0.01em" : "-0.02em",
            textTransform: "uppercase",
            backgroundImage: grad,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {spec.primaryWord}
        </span>

        {/* Metallic Sheen Reflection */}
        <span
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            display: "block",
            fontFamily: heroFont,
            fontWeight: 900,
            fontSize,
            lineHeight: 0.92,
            letterSpacing: hasDevanagari(spec.primaryWord) ? "0.01em" : "-0.02em",
            textTransform: "uppercase",
            backgroundImage: `linear-gradient(108deg, transparent ${sweepPct - 18}%, rgba(255,255,255,0.68) ${sweepPct}%, transparent ${sweepPct + 18}%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {spec.primaryWord}
        </span>
      </div>
    </div>
  );
};

const ForegroundWord: React.FC<{
  token: R2WordToken;
  currentTimeMs: number;
  globalFrame: number;
  lineLen: number;
}> = ({ token, currentTimeMs, globalFrame, lineLen }) => {
  const { fps } = useVideoConfig();
  const startFrame = Math.floor((token.startMs / 1000) * fps);
  const rel = Math.max(0, globalFrame - startFrame);
  const hasSpoken = currentTimeMs >= token.startMs - 55;
  const isActive =
    currentTimeMs >= token.startMs - 30 && currentTimeMs <= token.endMs + 65;

  const pop = spring({
    fps,
    frame: rel,
    config: { damping: 14, stiffness: 360, mass: 0.5 },
  });
  const revealAlpha = hasSpoken ? Math.min(1, Math.max(0.92, pop * 1.8)) : 0;

  const dir = token.slideDir ?? "up";
  const enterX =
    dir === "left"
      ? interpolate(pop, [0, 1], [-28, 0])
      : dir === "right"
        ? interpolate(pop, [0, 1], [28, 0])
        : 0;
  const enterY = dir === "up" ? interpolate(pop, [0, 1], [16, 0]) : 0;
  const popScale = hasSpoken
    ? interpolate(pop, [0, 0.7, 1], [0.84, 1.07, 1.0]) * (isActive ? 1.08 : 1.0)
    : 0.85;

  const isDev = hasDevanagari(token.text);

  if (token.role === "heroGold") {
    const size = lineLen > 18 ? 72 : lineLen > 11 ? 82 : 94;
    const fontFamily = isDev ? FONTS.devanagariHero : FONTS.oswaldCondensed;
    return (
      <span
        style={{
          position: "relative",
          display: "inline-block",
          opacity: revealAlpha,
          filter: "drop-shadow(0px 5px 14px rgba(0,0,0,0.92))",
          transform: `translate3d(${enterX}px, ${enterY}px, 0px) scale(${popScale})`,
        }}
      >
        {/* 3D Depth Extrusion */}
        <span
          aria-hidden
          style={{
            display: "block",
            fontFamily,
            fontWeight: 800,
            fontSize: size,
            lineHeight: 1.06,
            letterSpacing: isDev ? "0em" : "0.02em",
            textTransform: isDev ? "none" : "uppercase",
            color: "#8C3E08",
            textShadow: CAPTION_GOLD_EXTRUDE,
          }}
        >
          {token.text}
        </span>
        {/* Radiant Gold-Orange Gradient Face */}
        <span
          style={{
            position: "absolute",
            inset: 0,
            display: "block",
            fontFamily,
            fontWeight: 800,
            fontSize: size,
            lineHeight: 1.06,
            letterSpacing: isDev ? "0em" : "0.02em",
            textTransform: isDev ? "none" : "uppercase",
            backgroundImage: isActive ? GRADIENTS.lemon : GRADIENTS.gold,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {token.text}
        </span>
      </span>
    );
  }

  if (token.role === "editorialItalic") {
    const size = lineLen > 22 ? 56 : 64;
    const fontFamily = isDev ? FONTS.marathiSerif : FONTS.editorialItalic;
    return (
      <span
        style={{
          display: "inline-block",
          fontFamily,
          fontStyle: isDev ? "normal" : "italic",
          fontWeight: 700,
          fontSize: size,
          lineHeight: 1.12,
          color: isActive ? "#FFE46B" : "#FFF8EA",
          textShadow: CAPTION_WHITE_SHADOW,
          opacity: revealAlpha,
          transform: `translate3d(${enterX}px, ${enterY}px, 0px) scale(${popScale})`,
        }}
      >
        {token.text}
      </span>
    );
  }

  // Supporting modern crisp sans words
  const size = lineLen > 24 ? 48 : 56;
  return (
    <span
      style={{
        display: "inline-block",
        fontFamily: FONTS.caption,
        fontWeight: 700,
        fontSize: size,
        lineHeight: 1.14,
        letterSpacing: isDev ? "0em" : "-0.01em",
        color: isActive ? "#FFFFFF" : "#EAE3D5",
        textShadow: CAPTION_WHITE_SHADOW,
        opacity: revealAlpha,
        transform: `translate3d(${enterX}px, ${enterY}px, 0px) scale(${popScale})`,
      }}
    >
      {token.text}
    </span>
  );
};

export const Foreground3DCaptions: React.FC<{
  phrases: R2PhraseCard[];
  globalFrame: number;
  bottomPx?: number;
}> = ({ phrases, globalFrame, bottomPx = 245 }) => {
  const { fps } = useVideoConfig();
  const currentTimeMs = (globalFrame / fps) * 1000;

  const active = phrases.find(
    (p) => currentTimeMs >= p.startMs - 70 && currentTimeMs <= p.displayEndMs,
  );
  if (!active) {
    return null;
  }

  const exitRem = Math.max(0, (active.displayEndMs - currentTimeMs) / (1000 / fps));
  const opacity = interpolate(exitRem, [0, 3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: bottomPx < 120 ? 340 : 540,
          background:
            "linear-gradient(to top, rgba(6,5,5,0.88) 0%, rgba(6,5,5,0.45) 54%, transparent 100%)",
          pointerEvents: "none",
          zIndex: 20,
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: bottomPx,
          left: 44,
          right: 44,
          zIndex: 30,
          opacity,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 6,
          pointerEvents: "none",
        }}
      >
        {active.lines.map((line, li) => {
          const lineLen = line.tokens.map((t) => t.text).join(" ").length;
          return (
            <div
              key={li}
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "baseline",
                justifyContent: "center",
                columnGap: 22,
                rowGap: 6,
              }}
            >
              {line.tokens.map((tok, ti) => (
                <ForegroundWord
                  key={`${active.id}-${li}-${ti}`}
                  token={tok}
                  currentTimeMs={currentTimeMs}
                  globalFrame={globalFrame}
                  lineLen={lineLen}
                />
              ))}
            </div>
          );
        })}
      </div>
    </>
  );
};
