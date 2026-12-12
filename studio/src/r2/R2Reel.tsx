import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useCurrentFrame } from "remotion";
import { CinemaGradeAndGrain } from "./CinematicFX";
import { R2SceneRenderer } from "./R2Scenes";
import { R2_PHRASES, R2_SCENES, R2_TOTAL_FRAMES } from "./r2TimelineData";

const OVERLAP_FRAMES = 6;
const MASTER_AUDIO = staticFile("r2_assets/r2_master.mp4");
const SFX_DROP = staticFile("r2_assets/sfx_sub_drop.wav");
const SFX_WHOOSH = staticFile("assets/whoosh.wav");
const SFX_RISER = staticFile("r2_assets/sfx_riser.wav");

export const R2Reel: React.FC = () => {
  const frame = useCurrentFrame();

  const activeScene =
    R2_SCENES.find((s) => frame >= s.startFrame && frame < s.endFrame) ??
    R2_SCENES[R2_SCENES.length - 1];

  return (
    <AbsoluteFill style={{ backgroundColor: "#060504" }}>
      {/* Continuous Master Dialogue Audio (Never Resets Across Visual Cuts) */}
      <Audio src={MASTER_AUDIO} />

      {/* Impact & Transition Sound Effects Synchronized to Beat Cuts */}
      {R2_SCENES.map((scene) => {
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

      {/* Layered Visual Scenes */}
      {R2_SCENES.map((scene) => {
        const dur = Math.min(
          scene.endFrame - scene.startFrame + OVERLAP_FRAMES,
          R2_TOTAL_FRAMES - scene.startFrame,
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
            <R2SceneRenderer scene={scene} phrases={R2_PHRASES} />
          </Sequence>
        );
      })}

      {/* Global 35mm Film Grain, Vignette & Editorial Tag Header */}
      <CinemaGradeAndGrain label={activeScene.sectionTag} />
    </AbsoluteFill>
  );
};
