import type React from "react";
import { useMemo } from "react";
import { createTikTokStyleCaptions } from "@remotion/captions";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { CAPTIONS } from "../timelineData";
import { FONTS } from "../fonts";

export const PoppingCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTimeMs = (frame / fps) * 1000;

  const { pages } = useMemo(
    () =>
      createTikTokStyleCaptions({
        captions: CAPTIONS,
        combineTokensWithinMilliseconds: 1300,
        breakOnSilenceAfterMilliseconds: 320,
      }),
    []
  );

  const activePage = pages.find(
    (p) => currentTimeMs >= p.startMs && currentTimeMs <= p.startMs + p.durationMs + 140
  );

  if (!activePage) {
    return null;
  }

  const pageRelFrame = Math.max(0, ((currentTimeMs - activePage.startMs) / 1000) * fps);
  const pageEnter = spring({
    frame: pageRelFrame,
    fps,
    config: { damping: 16, stiffness: 220, mass: 0.6 },
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        bottom: 245,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          backgroundColor: "rgba(15, 16, 22, 0.78)",
          borderRadius: 24,
          padding: "18px 30px",
          border: "1.5px solid rgba(255, 255, 255, 0.16)",
          boxShadow: "0 16px 40px rgba(0, 0, 0, 0.45)",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "baseline",
          gap: "6px 18px",
          maxWidth: 920,
          scale: `${0.92 + 0.08 * pageEnter}`,
          opacity: pageEnter,
        }}
      >
        {activePage.tokens.map((token, idx) => {
          const isCurrent = currentTimeMs >= token.fromMs && currentTimeMs <= token.toMs + 60;
          const isPast = currentTimeMs > token.toMs + 60;
          const wordFrame = Math.max(0, ((currentTimeMs - token.fromMs) / 1000) * fps);
          const pop = isCurrent
            ? spring({
                frame: wordFrame,
                fps,
                config: { damping: 11, stiffness: 280, mass: 0.5 },
              })
            : 0;

          return (
            <span
              key={`${activePage.startMs}-${idx}`}
              style={{
                display: "inline-block",
                fontFamily: FONTS.caption,
                fontSize: 52,
                fontWeight: 800,
                lineHeight: 1.28,
                color: isCurrent ? "#FFD43B" : isPast ? "#FFFFFF" : "rgba(241, 245, 249, 0.72)",
                textShadow: isCurrent
                  ? "0 3px 16px rgba(255, 212, 59, 0.45), 0 2px 6px rgba(0,0,0,0.9)"
                  : "0 2px 6px rgba(0, 0, 0, 0.85)",
                scale: isCurrent ? `${1 + 0.08 * pop}` : "1",
                translate: isCurrent ? `0px ${-4 * pop}px` : "0px 0px",
                paddingInline: 3,
              }}
            >
              {token.text.trim()}
            </span>
          );
        })}
      </div>
    </div>
  );
};
