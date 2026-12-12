import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FRESH_FONTS } from "./fonts";

export const FilmPolish: React.FC<{
  chapterTag?: string;
  leakIntensity?: number;
  vignetteStrength?: number;
}> = ({ chapterTag, leakIntensity = 0.14, vignetteStrength = 0.56 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // Deterministic pseudo-random grain offset stepping cleanly every 2 frames
  const grainStep = Math.floor(frame / 2);
  const gx = ((grainStep * 47) % 130) - 65;
  const gy = ((grainStep * 73) % 130) - 65;

  // Slow warm anamorphic edge glow drift
  const driftX = 50 + Math.sin(t * 0.45) * 28;
  const driftY = 22 + Math.cos(t * 0.35) * 14;
  const flicker = 0.85 + 0.15 * Math.sin(t * 1.9);

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
        zIndex: 60,
      }}
    >
      {/* Subtle luxury warm obsidian vignette keeping attention locked inward */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 76% 74% at 50% 45%, rgba(0,0,0,0) 48%, rgba(10,6,2,${vignetteStrength}) 100%)`,
        }}
      />

      {/* Subtle warm champagne bokeh / light flare veil */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: leakIntensity * flicker,
          mixBlendMode: "screen",
          background: `radial-gradient(circle 680px at ${driftX}% ${driftY}%, rgba(255, 198, 72, 0.36) 0%, rgba(212, 134, 24, 0.12) 45%, rgba(0, 0, 0, 0) 75%)`,
        }}
      />

      {/* Organic subtle 35mm film grain layer */}
      <svg
        width="1240"
        height="2080"
        style={{
          position: "absolute",
          left: -80 + gx * 0.6,
          top: -80 + gy * 0.6,
          opacity: 0.045,
          mixBlendMode: "overlay",
        }}
      >
        <filter id="r1-fresh-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.78"
            numOctaves="2"
            seed={(grainStep % 24) + 1}
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="1240" height="2080" filter="url(#r1-fresh-grain)" />
      </svg>

      {/* Hairline champagne-gold architectural frame border inside safe zone */}
      <div
        style={{
          position: "absolute",
          left: 58,
          top: 256,
          width: 836,
          height: 1228,
          borderRadius: 16,
          border: "1px solid rgba(235, 195, 92, 0.14)",
          boxShadow: "inset 0 0 0 1px rgba(255, 224, 130, 0.04)",
        }}
      />

      {/* Minimalist chapter tag pill — legible over both bright wall trim and dark obsidian */}
      {chapterTag ? (
        <div
          style={{
            position: "absolute",
            left: 74,
            top: 272,
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "6px 16px 6px 12px",
            borderRadius: 999,
            background: "rgba(10, 6, 2, 0.66)",
            border: "1px solid rgba(235, 195, 92, 0.28)",
            boxShadow: "0 4px 16px rgba(0, 0, 0, 0.45)",
            opacity: interpolate(frame % 15, [0, 14], [0.95, 0.95]),
          }}
        >
          <span
            style={{
              width: 24,
              height: 1.5,
              background: "linear-gradient(90deg, #FFE17B 0%, rgba(255,225,123,0.1) 100%)",
              display: "inline-block",
            }}
          />
          <span
            style={{
              fontFamily: FRESH_FONTS.condensed,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              backgroundImage: "linear-gradient(90deg, #FFF0AA 0%, #DFAB3B 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              color: "transparent",
              WebkitTextFillColor: "transparent",
              filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.9))",
            }}
          >
            {chapterTag}
          </span>
        </div>
      ) : null}
    </div>
  );
};
