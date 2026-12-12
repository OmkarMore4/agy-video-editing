import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONTS } from "../fonts";

const BOKEH_ORBS = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  x: ((i * 193 + 71) % 980) + 50,
  yStart: ((i * 277 + 140) % 1680) + 120,
  size: 8 + (i % 5) * 9,
  speed: 0.4 + (i % 4) * 0.25,
  hue: i % 3 === 0 ? "#FFE26A" : i % 3 === 1 ? "#F59E0B" : "#FF7B29",
  blur: (i % 3) * 5 + 3,
  alpha: 0.14 + (i % 4) * 0.06,
}));

export const GoldenBokehOverlay: React.FC<{ intensity?: number }> = ({
  intensity = 1,
}) => {
  const frame = useCurrentFrame();

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
      {BOKEH_ORBS.map((orb) => {
        const y = ((orb.yStart - frame * orb.speed * 1.4) % 1920 + 1920) % 1920;
        const x = orb.x + Math.sin(frame * 0.03 + orb.id) * 18;
        const flicker = 0.72 + Math.sin(frame * 0.08 + orb.id * 1.7) * 0.28;
        return (
          <div
            key={orb.id}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: orb.size,
              height: orb.size,
              borderRadius: "50%",
              backgroundColor: orb.hue,
              opacity: orb.alpha * flicker * intensity,
              filter: `blur(${orb.blur}px)`,
              mixBlendMode: "screen",
            }}
          />
        );
      })}
    </div>
  );
};

export const AnamorphicLightLeak: React.FC<{
  localFrame: number;
  strength?: number;
}> = ({ localFrame, strength = 0.34 }) => {
  const sweep = interpolate(localFrame, [0, 32], [-420, 1280], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fade = interpolate(localFrame, [0, 10, 26, 36], [0, 1, 0.7, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  if (localFrame > 40) {
    return null;
  }

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        mixBlendMode: "screen",
        opacity: fade * strength,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -150,
          bottom: -150,
          left: sweep,
          width: 440,
          transform: "rotate(-16deg)",
          background:
            "radial-gradient(ellipse at center, rgba(255,214,98,0.85) 0%, rgba(235,98,28,0.45) 45%, transparent 78%)",
          filter: "blur(24px)",
        }}
      />
      {/* Horizontal Anamorphic Streaky Lens Flare */}
      <div
        style={{
          position: "absolute",
          top: 390,
          left: 0,
          right: 0,
          height: 8,
          background:
            "linear-gradient(to right, transparent 0%, rgba(255,232,145,0.75) 50%, transparent 100%)",
          filter: "blur(6px)",
        }}
      />
    </div>
  );
};

export const CinemaGradeAndGrain: React.FC<{ label?: string }> = ({ label }) => {
  const frame = useCurrentFrame();
  const grainOffsetX = (frame * 37) % 128;
  const grainOffsetY = (frame * 53) % 128;

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 40 }}>
      {/* Soft Cinematic Lens Vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 45%, transparent 52%, rgba(8, 6, 4, 0.56) 100%)",
        }}
      />

      {/* Subtle 35mm SVG Film Grain Texture */}
      <svg
        width="1080"
        height="1920"
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.055,
          mixBlendMode: "overlay",
          transform: `translate(${grainOffsetX % 16}px, ${grainOffsetY % 16}px)`,
        }}
      >
        <filter id="cinemaNoise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves={2}
            seed={frame % 24}
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="1080" height="1920" filter="url(#cinemaNoise)" />
      </svg>

      {/* Top Luxury Editorial Micro-Header */}
      {label ? (
        <div
          style={{
            position: "absolute",
            top: 66,
            left: 72,
            right: 72,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            style={{
              fontFamily: FONTS.oswaldCondensed,
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.26em",
              color: "rgba(255, 240, 200, 0.72)",
              textShadow: "0 2px 10px rgba(0,0,0,0.8)",
              textTransform: "uppercase",
            }}
          >
            {label}
          </div>
          <div
            style={{
              width: 34,
              height: 2,
              background: "linear-gradient(to right, #FFE047, #EA580C)",
            }}
          />
        </div>
      ) : null}
    </div>
  );
};
