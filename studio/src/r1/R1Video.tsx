import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from "remotion";
import { SceneRenderer } from "./R1Scenes";
import { R1_PHRASES, R1_SCENES, R1_TOTAL_FRAMES } from "./r1TimelineData";

const SCENE_OVERLAP = 8;

export const R1Video: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#090A0D" }}>
      <Audio src={staticFile("r1_assets/r1_hd_voice.mp4")} />

      {R1_SCENES.map((scene) => {
        const dur = scene.endFrame - scene.startFrame + SCENE_OVERLAP;
        const clampedDur = Math.min(dur, R1_TOTAL_FRAMES - scene.startFrame);
        if (frame < scene.startFrame - 2 || frame > scene.endFrame + SCENE_OVERLAP) {
          return null;
        }
        return (
          <Sequence
            key={scene.id}
            from={scene.startFrame || undefined}
            durationInFrames={clampedDur}
          >
            <SceneRenderer scene={scene} phrases={R1_PHRASES} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
