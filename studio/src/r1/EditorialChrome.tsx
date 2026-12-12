import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { FONTS } from "../fonts";
import { PALETTE, ThemeMode } from "./types";

export const EditorialCanvasBg: React.FC<{ theme: ThemeMode }> = ({ theme }) => {
  if (theme === "cream") {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 50% 42%, ${PALETTE.creamBg} 0%, ${PALETTE.creamDeep} 100%)`,
        }}
      />
    );
  }
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `radial-gradient(circle at 50% 38%, #161822 0%, ${PALETTE.noirBg} 75%, #050507 100%)`,
      }}
    />
  );
};

export const BlueprintGrid: React.FC<{
  theme: ThemeMode;
  subtle?: boolean;
}> = ({ theme, subtle = false }) => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 240], [0, -18], {
    extrapolateRight: "wrap",
  });
  const lineColor =
    theme === "cream"
      ? subtle
        ? "rgba(24, 22, 21, 0.04)"
        : "rgba(24, 22, 21, 0.075)"
      : subtle
        ? "rgba(255, 255, 255, 0.045)"
        : "rgba(255, 255, 255, 0.08)";

  return (
    <div
      style={{
        position: "absolute",
        inset: -32,
        pointerEvents: "none",
        backgroundImage: `linear-gradient(to right, ${lineColor} 1px, transparent 1px), linear-gradient(to bottom, ${lineColor} 1px, transparent 1px)`,
        backgroundSize: "135px 135px",
        translate: `0 ${drift}px`,
      }}
    />
  );
};

export const MinimalBarcode: React.FC<{ theme: ThemeMode }> = ({ theme }) => {
  const fill = theme === "cream" ? "#1C1A18" : "rgba(250, 246, 240, 0.72)";
  const widths = [4, 2, 6, 3, 2, 7, 2, 4, 2, 5, 3, 2, 6, 3, 2, 4, 2, 6];
  let x = 0;

  return (
    <svg width={150} height={44} viewBox="0 0 150 44" fill="none">
      {widths.map((w, idx) => {
        const curX = x;
        x += w + (idx % 2 === 0 ? 4 : 3);
        return <rect key={idx} x={curX} y={0} width={w} height={44} fill={fill} />;
      })}
    </svg>
  );
};

export const SparkleStar: React.FC<{
  size: number;
  color: string;
  opacity?: number;
}> = ({ size, color, opacity = 0.85 }) => {
  const frame = useCurrentFrame();
  const pulse = 0.86 + Math.sin(frame * 0.1) * 0.14;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      style={{ opacity, scale: String(pulse) }}
    >
      <path
        d="M20 0 C21.2 14.5 25.5 18.8 40 20 C25.5 21.2 21.2 25.5 20 40 C18.8 25.5 14.5 21.2 0 20 C14.5 18.8 18.8 14.5 20 0 Z"
        fill={color}
      />
    </svg>
  );
};

export const ViewfinderChrome: React.FC<{
  theme: ThemeMode;
  tagLabel: string;
  indexLabel: string;
  compact?: boolean;
}> = ({ theme, tagLabel, indexLabel, compact = false }) => {
  const stroke =
    theme === "cream" ? "rgba(24, 22, 21, 0.36)" : "rgba(250, 246, 240, 0.34)";
  const metaColor =
    theme === "cream" ? "rgba(24, 22, 21, 0.62)" : "rgba(250, 246, 240, 0.62)";
  const starColor = theme === "cream" ? "#262320" : "#EAE2D7";
  const pad = compact ? 52 : 68;
  const arm = 26;

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: pad,
          left: pad,
          width: arm,
          height: arm,
          borderTop: `2.5px solid ${stroke}`,
          borderLeft: `2.5px solid ${stroke}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: pad,
          right: pad,
          width: arm,
          height: arm,
          borderTop: `2.5px solid ${stroke}`,
          borderRight: `2.5px solid ${stroke}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: pad,
          left: pad,
          width: arm,
          height: arm,
          borderBottom: `2.5px solid ${stroke}`,
          borderLeft: `2.5px solid ${stroke}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: pad,
          right: pad,
          width: arm,
          height: arm,
          borderBottom: `2.5px solid ${stroke}`,
          borderRight: `2.5px solid ${stroke}`,
        }}
      />

      <div
        style={{
          position: "absolute",
          top: pad + 10,
          left: pad + 42,
          right: pad + 42,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: FONTS.caption,
          fontSize: 18,
          fontWeight: 600,
          letterSpacing: "0.18em",
          color: metaColor,
          textTransform: "uppercase",
        }}
      >
        <span>{tagLabel}</span>
        <span>&#9658; {indexLabel}</span>
      </div>

      {!compact ? (
        <>
          <div style={{ position: "absolute", top: 430, right: 92 }}>
            <SparkleStar size={28} color={starColor} opacity={0.55} />
          </div>
          <div
            style={{
              position: "absolute",
              bottom: 84,
              left: 84,
              opacity: 0.72,
              scale: "0.78",
              transformOrigin: "bottom left",
            }}
          >
            <MinimalBarcode theme={theme} />
          </div>
        </>
      ) : null}
    </div>
  );
};

export const EditorialTextureBlock: React.FC<{
  theme: ThemeMode;
  text: string;
  position?: "bottom-right" | "bottom-center";
}> = ({ theme, text, position = "bottom-right" }) => {
  const color =
    theme === "cream" ? "rgba(24, 22, 21, 0.44)" : "rgba(250, 246, 240, 0.38)";

  return (
    <div
      style={{
        position: "absolute",
        bottom: 84,
        right: position === "bottom-right" ? 84 : 120,
        left: position === "bottom-center" ? 120 : undefined,
        maxWidth: position === "bottom-center" ? undefined : 460,
        fontFamily: FONTS.caption,
        fontSize: 17,
        fontWeight: 400,
        lineHeight: 1.35,
        letterSpacing: "-0.01em",
        color,
        textAlign: position === "bottom-center" ? "center" : "right",
        pointerEvents: "none",
      }}
    >
      {text}
    </div>
  );
};

export const MistEdge: React.FC<{ theme: ThemeMode }> = ({ theme }) => {
  const edge = theme === "cream" ? "rgba(250, 241, 228, 0.94)" : "rgba(9, 10, 13, 0.94)";
  const mid = theme === "cream" ? "rgba(250, 241, 228, 0.55)" : "rgba(9, 10, 13, 0.52)";

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        height: 290,
        background: `linear-gradient(to top, ${edge} 0%, ${mid} 45%, transparent 100%)`,
        pointerEvents: "none",
      }}
    />
  );
};
