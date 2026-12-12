import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { OutfitThemeId } from "./VogueTypography";

const CUT_FLARES = [25.18, 36.15, 71.32, 105.55];

function getAccentHex(theme: OutfitThemeId): string {
  switch (theme) {
    case "espressoSilver":
      return "rgba(218, 226, 238, 0.28)";
    case "sunsetHorizon":
      return "rgba(255, 206, 98, 0.34)";
    case "slateChrome":
      return "rgba(220, 232, 248, 0.30)";
    case "ceruleanAmber":
      return "rgba(255, 198, 92, 0.32)";
    case "houndstoothCouture":
      return "rgba(248, 212, 128, 0.32)";
  }
}

export const VogueLook: React.FC<{ activeTheme: OutfitThemeId; isBrollFocus: boolean }> = ({
  activeTheme,
  isBrollFocus,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Compute warm/platinum flare bloom around outfit wardrobe cuts
  let flareIntensity = 0;
  for (const cutT of CUT_FLARES) {
    const dt = Math.abs(t - cutT);
    if (dt < 0.55) {
      flareIntensity = Math.max(
        flareIntensity,
        interpolate(dt, [0, 0.14, 0.55], [0.46, 0.32, 0], { extrapolateRight: "clamp" })
      );
    }
  }

  // Subtle moving grain texture coordinates (zero SVG turbulence overhead)
  const gx = ((frame * 37) % 97) - 48;
  const gy = ((frame * 53) % 89) - 44;
  const accentColor = getAccentHex(activeTheme);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 35,
      }}
    >
      {/* Clean cinema peripheral vignette (keeps skin bright in center) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: isBrollFocus
            ? "radial-gradient(ellipse 86% 80% at 50% 48%, rgba(0,0,0,0) 42%, rgba(6,7,10,0.62) 100%)"
            : "radial-gradient(ellipse 92% 84% at 50% 44%, rgba(0,0,0,0) 56%, rgba(8,8,12,0.42) 100%)",
        }}
      />

      {/* Ultralight 35mm texture patina */}
      <div
        style={{
          position: "absolute",
          inset: -60,
          opacity: 0.042,
          transform: `translate(${gx}px, ${gy}px)`,
          backgroundImage:
            "repeating-radial-gradient(circle at 23% 31%, rgba(255,255,255,0.6) 0px, rgba(0,0,0,0.4) 1px, transparent 2px)",
          backgroundSize: "7px 7px",
          mixBlendMode: "overlay",
        }}
      />

      {/* Anamorphic light streak during scene transitions & B-roll entries */}
      {flareIntensity > 0.01 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: flareIntensity,
            background:
              "radial-gradient(ellipse 75% 24% at 72% 28%, rgba(255, 224, 165, 0.72) 0%, rgba(255, 195, 110, 0.24) 44%, rgba(0, 0, 0, 0) 78%)",
            mixBlendMode: "screen",
          }}
        />
      )}

      {/* Minimal couture corner hairline reticles strictly inside Instagram 9:16 safe bounds */}
      <div
        style={{
          position: "absolute",
          top: 266,
          left: 68,
          right: 194, // x <= 886 keeps UI action rail clear
          bottom: 438, // y <= 1482 keeps bottom caption bar clear
          opacity: isBrollFocus ? 0.85 : 0.45,
        }}
      >
        <div style={{ position: "absolute", top: 0, left: 0, width: 22, height: 1.5, background: accentColor }} />
        <div style={{ position: "absolute", top: 0, left: 0, width: 1.5, height: 22, background: accentColor }} />

        <div style={{ position: "absolute", top: 0, right: 0, width: 22, height: 1.5, background: accentColor }} />
        <div style={{ position: "absolute", top: 0, right: 0, width: 1.5, height: 22, background: accentColor }} />

        <div style={{ position: "absolute", bottom: 0, left: 0, width: 22, height: 1.5, background: accentColor }} />
        <div style={{ position: "absolute", bottom: 0, left: 0, width: 1.5, height: 22, background: accentColor }} />

        <div style={{ position: "absolute", bottom: 0, right: 0, width: 22, height: 1.5, background: accentColor }} />
        <div style={{ position: "absolute", bottom: 0, right: 0, width: 1.5, height: 22, background: accentColor }} />
      </div>
    </div>
  );
};
