import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from "remotion";
import { CinemaGradeAndGrain } from "../r2/CinematicFX";
import { R2SceneRenderer } from "../r2/R2Scenes";
import { R1C_PHRASES, R1C_SCENES, R1C_TOTAL_FRAMES } from "./r1cTimelineData";

const OVERLAP_FRAMES = 6;
const MASTER_AUDIO = staticFile("r1_assets/r1_master.mp4");
const SFX_DROP = staticFile("r3_assets/sfx_sub_drop.wav");
const SFX_WHOOSH = staticFile("assets/whoosh.wav");
const SFX_RISER = staticFile("r3_assets/sfx_riser.wav");

export const R1Cinematic: React.FC = () => {
  const frame = useCurrentFrame();

  const activeScene =
    R1C_SCENES.find((s) => frame >= s.startFrame && frame < s.endFrame) ??
    R1C_SCENES[R1C_SCENES.length - 1];

  return (
    <AbsoluteFill style={{ backgroundColor: "#060504" }}>
      {/* Continuous Master Dialogue Audio */}
      <Audio src={MASTER_AUDIO} />

      {/* Beat-Synced Transition SFX */}
      {R1C_SCENES.map((scene) => {
        if (!scene.sfx) return null;
        const src =
          scene.sfx === "drop"
            ? SFX_DROP
            : scene.sfx === "riser"
              ? SFX_RISER
              : SFX_WHOOSH;
        const vol = scene.sfx === "drop" ? 0.34 : scene.sfx === "riser" ? 0.24 : 0.26;
        return (
          <Sequence
            key={`sfx-${scene.id}`}
            from={scene.startFrame || undefined}
            durationInFrames={36}
          >
            <Audio src={src} volume={vol} />
          </Sequence>
        );
      })}

      {/* 8-Mode Layered Cinematic Scenes + Masked Hero Typography */}
      {R1C_SCENES.map((scene) => {
        const dur = Math.min(
          scene.endFrame - scene.startFrame + OVERLAP_FRAMES,
          R1C_TOTAL_FRAMES - scene.startFrame,
        );
        if (frame < scene.startFrame - 2 || frame > scene.endFrame + OVERLAP_FRAMES) {
          return null;
        }
        return (
          <Sequence
            key={scene.id}
            from={scene.startFrame || undefined}
            durationInFrames={dur}
          >
            <R2SceneRenderer
              scene={scene}
              phrases={R1C_PHRASES}
              masterVideoPath="r1_assets/r1_master.mp4"
              totalFrames={R1C_TOTAL_FRAMES}
              speakerYPosPct={55}
              splitHorizontalYPosPct={66}
              splitHorizontalCaptionBottom={135}
              splitHorizontalTopHeight={800}
            />
          </Sequence>
        );
      })}

      <CinemaGradeAndGrain label={activeScene.sectionTag} />
    </AbsoluteFill>
  );
};
