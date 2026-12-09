import type React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS } from "../fonts";

export const HookBanner: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 190, mass: 0.7 },
  });
  const exit = interpolate(frame, [52, 66], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 155,
        left: 80,
        right: 80,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity: enter * exit,
        translate: `0px ${(1 - enter) * -28}px`,
        scale: `${0.9 + 0.1 * enter}`,
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(250, 247, 240, 0.94)",
          borderRadius: 999,
          padding: "16px 34px",
          boxShadow: "0 14px 36px rgba(0,0,0,0.28)",
          border: "2px solid rgba(217, 119, 6, 0.45)",
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <span
          style={{
            width: 14,
            height: 14,
            borderRadius: "50%",
            backgroundColor: "#D97706",
            display: "inline-block",
          }}
        />
        <span
          style={{
            fontFamily: FONTS.displaySans,
            fontSize: 32,
            fontWeight: 800,
            letterSpacing: "0.03em",
            color: "#18181B",
          }}
        >
          RADIO MAGIC TO VOICE CRAFTING
        </span>
      </div>
    </div>
  );
};

const LEGENDS = [
  { name: "अमीन सयानी सर", role: "Binaca Geetmala", delayFrames: 0 },
  { name: "रेणू बन्सल मॅडम", role: "Vividh Bharati", delayFrames: 42 },
  { name: "राजेश्वरी मॅडम", role: "Akashvani", delayFrames: 92 },
];

export const RadioLegendsCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeOut = interpolate(frame, [150, 168], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 165,
        left: 72,
        display: "flex",
        flexDirection: "column",
        gap: 14,
        pointerEvents: "none",
        opacity: fadeOut,
      }}
    >
      {LEGENDS.map((item) => {
        const local = Math.max(0, frame - item.delayFrames);
        if (frame < item.delayFrames) return null;
        const pop = spring({
          frame: local,
          fps,
          config: { damping: 14, stiffness: 200, mass: 0.65 },
        });
        return (
          <div
            key={item.name}
            style={{
              backgroundColor: "rgba(24, 24, 27, 0.86)",
              borderLeft: "6px solid #FFD43B",
              borderRadius: 16,
              padding: "14px 24px",
              boxShadow: "0 12px 28px rgba(0, 0, 0, 0.35)",
              translate: `${(1 - pop) * -40}px 0px`,
              opacity: pop,
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            <span
              style={{
                fontFamily: FONTS.caption,
                fontSize: 34,
                fontWeight: 800,
                color: "#FFFFFF",
              }}
            >
              {item.name}
            </span>
            <span
              style={{
                fontFamily: FONTS.displaySans,
                fontSize: 22,
                fontWeight: 600,
                color: "#FFD43B",
                letterSpacing: "0.04em",
                textTransform: "uppercase",
              }}
            >
              {item.role}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export const FollowCtaOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 13, stiffness: 180, mass: 0.7 },
  });
  const pulse = 1 + 0.03 * Math.sin((frame / fps) * Math.PI * 3);

  return (
    <div
      style={{
        position: "absolute",
        top: 170,
        left: 80,
        right: 80,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity: enter,
        translate: `0px ${(1 - enter) * -30}px`,
        scale: `${(0.85 + 0.15 * enter) * pulse}`,
      }}
    >
      <div
        style={{
          background: "linear-gradient(135deg, #FFD43B 0%, #F59E0B 100%)",
          borderRadius: 999,
          padding: "18px 42px",
          boxShadow: "0 16px 38px rgba(245, 158, 11, 0.45)",
          border: "3px solid #FFFFFF",
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <span
          style={{
            fontFamily: FONTS.displaySans,
            fontSize: 36,
            fontWeight: 900,
            color: "#111827",
            letterSpacing: "0.04em",
          }}
        >
          FOLLOW FOR MORE
        </span>
        <span
          style={{
            fontFamily: FONTS.displaySans,
            fontSize: 34,
            fontWeight: 900,
            color: "#111827",
          }}
        >
          +
        </span>
      </div>
    </div>
  );
};
