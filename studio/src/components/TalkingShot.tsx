import type React from "react";
import { Video } from "@remotion/media";
import { interpolate, staticFile, useCurrentFrame } from "remotion";

type TalkingShotProps = {
  readonly videoTrimBefore: number;
  readonly durationInFrames: number;
  readonly zoomScale: number;
  readonly zoomPush: number;
};

export const TalkingShot: React.FC<TalkingShotProps> = ({
  videoTrimBefore,
  durationInFrames,
  zoomScale,
  zoomPush,
}) => {
  const frame = useCurrentFrame();
  const push = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, zoomPush], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const currentScale = zoomScale + push;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        overflow: "hidden",
        backgroundColor: "#0f172a",
      }}
    >
      <Video
        src={staticFile("source_clean.mp4")}
        trimBefore={videoTrimBefore}
        durationInFrames={durationInFrames}
        objectFit="cover"
        style={{
          width: "100%",
          height: "100%",
          scale: `${currentScale}`,
          transformOrigin: "50% 34%",
          filter: "contrast(1.04) saturate(1.06)",
        }}
      />
    </div>
  );
};
