import React from "react";
import { Video } from "@remotion/media";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { FONTS } from "../fonts";
import { DynamicTypography } from "./DynamicTypography";
import {
  BlueprintGrid,
  EditorialCanvasBg,
  EditorialTextureBlock,
  MistEdge,
  SparkleStar,
  ViewfinderChrome,
} from "./EditorialChrome";
import { PALETTE, PhraseCard, R1Scene, ThemeMode } from "./types";

const SPEAKER_SRC = staticFile("r1_assets/r1_hd_voice.mp4");

const SpeakerFrameMedia: React.FC<{
  scene: R1Scene;
  zoom: number;
}> = ({ scene, zoom }) => {
  const duration = Math.max(1, scene.endFrame - scene.startFrame);
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        scale: String(zoom),
        transformOrigin: "50% 42%",
      }}
    >
      <Video
        src={SPEAKER_SRC}
        muted
        trimBefore={scene.startFrame}
        durationInFrames={duration}
        objectFit="cover"
        style={{ width: "100%", height: "100%" }}
      />
    </div>
  );
};

export const SceneRenderer: React.FC<{
  scene: R1Scene;
  phrases: PhraseCard[];
}> = ({ scene, phrases }) => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const globalFrame = scene.startFrame + localFrame;
  const duration = Math.max(1, scene.endFrame - scene.startFrame);
  const sceneStartMs = (scene.startFrame / fps) * 1000;
  const sceneEndMs = (scene.endFrame / fps) * 1000;
  const scenePhrases = React.useMemo(
    () =>
      phrases.filter(
        (p) => p.startMs >= sceneStartMs - 20 && p.startMs < sceneEndMs - 10,
      ),
    [phrases, sceneStartMs, sceneEndMs],
  );
  const progress = Math.min(1, Math.max(0, localFrame / duration));
  const zoom = interpolate(progress, [0, 1], [scene.zoomFrom, scene.zoomTo]);
  const panX = interpolate(
    progress,
    [0, 1],
    [scene.panXFrom ?? 0, scene.panXTo ?? 0],
  );
  const panY = interpolate(
    progress,
    [0, 1],
    [scene.panYFrom ?? 0, scene.panYTo ?? 0],
  );

  // Smooth transition dissolve at entry (except opening frame 0)
  const isFirst = scene.startFrame === 0;
  const entrySpring = spring({
    fps,
    frame: Math.max(0, localFrame),
    config: { damping: 20, stiffness: 200, mass: 0.7 },
  });
  const entryOpacity = isFirst
    ? 1
    : interpolate(localFrame, [0, 8], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
  const entryScale = isFirst ? 1 : interpolate(entrySpring, [0, 1], [1.035, 1]);

  if (scene.mode === "broll-cream" || scene.mode === "broll-noir") {
    const theme: ThemeMode = scene.mode === "broll-cream" ? "cream" : "noir";
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: entryOpacity,
          scale: String(entryScale),
        }}
      >
        <EditorialCanvasBg theme={theme} />
        <BlueprintGrid theme={theme} />
        {scene.brollFile ? (
          <Img
            src={staticFile(scene.brollFile)}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              scale: String(zoom),
              translate: `${panX}px ${panY}px`,
            }}
          />
        ) : null}
        <MistEdge theme={theme} />
        <ViewfinderChrome
          theme={theme}
          tagLabel={scene.tagLabel}
          indexLabel={scene.indexLabel}
        />
        {scene.textureQuote ? (
          <EditorialTextureBlock
            theme={theme}
            text={scene.textureQuote}
            position={scene.captionSlot === "bottom" ? "bottom-right" : "bottom-right"}
          />
        ) : null}
        <DynamicTypography
          phrases={scenePhrases}
          theme={theme}
          slot={scene.captionSlot}
          currentFrameGlobal={globalFrame}
          overVideo={false}
        />
      </div>
    );
  }

  if (scene.mode === "speaker-card" || scene.mode === "speaker-noir-card") {
    const theme: ThemeMode = scene.mode === "speaker-noir-card" ? "noir" : "cream";
    const cardBorder =
      theme === "cream" ? "#161413" : "rgba(255, 255, 255, 0.22)";
    const labelColor =
      theme === "cream" ? "rgba(24, 22, 21, 0.45)" : "rgba(250, 246, 240, 0.5)";

    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: entryOpacity,
          scale: String(entryScale),
        }}
      >
        <EditorialCanvasBg theme={theme} />
        <BlueprintGrid theme={theme} subtle />
        <ViewfinderChrome
          theme={theme}
          tagLabel={scene.tagLabel}
          indexLabel={scene.indexLabel}
        />

        <div
          style={{
            position: "absolute",
            top: 192,
            left: "50%",
            translate: "-50% 0",
            width: 550,
            height: 978,
            borderRadius: 46,
            border: `10px solid ${cardBorder}`,
            overflow: "hidden",
            boxShadow:
              theme === "cream"
                ? "0 36px 90px rgba(24, 20, 16, 0.24)"
                : "0 36px 100px rgba(232, 91, 37, 0.18)",
            backgroundColor: "#141414",
          }}
        >
          <SpeakerFrameMedia scene={scene} zoom={zoom} />
          <div
            style={{
              position: "absolute",
              top: 20,
              left: 34,
              right: 34,
              display: "flex",
              justifyContent: "space-between",
              fontFamily: FONTS.caption,
              fontSize: 15,
              fontWeight: 600,
              letterSpacing: "0.14em",
              color: "rgba(255,255,255,0.75)",
              textShadow: "0 1px 6px rgba(0,0,0,0.45)",
            }}
          >
            <span>REC // 30FPS</span>
            <span>HD</span>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: 146,
            width: "100%",
            textAlign: "center",
            fontFamily: FONTS.caption,
            fontSize: 16,
            fontWeight: 600,
            letterSpacing: "0.26em",
            color: labelColor,
          }}
        >
          {scene.textureQuote}
        </div>

        <DynamicTypography
          phrases={scenePhrases}
          theme={theme}
          slot="bottom"
          currentFrameGlobal={globalFrame}
          overVideo={false}
        />
      </div>
    );
  }

  if (scene.mode === "split-showcase") {
    const horizonY = 860;
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: entryOpacity,
          scale: String(entryScale),
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: horizonY,
            background: `linear-gradient(to bottom, ${PALETTE.creamBg} 0%, ${PALETTE.creamDeep} 100%)`,
            overflow: "hidden",
          }}
        >
          <BlueprintGrid theme="cream" subtle />
          <div
            style={{
              position: "absolute",
              inset: 58,
              border: "2px dashed rgba(24, 22, 21, 0.22)",
            }}
          />
          <ViewfinderChrome
            theme="cream"
            tagLabel={scene.tagLabel}
            indexLabel={scene.indexLabel}
            compact
          />
          <div style={{ position: "absolute", bottom: 72, left: 74 }}>
            <SparkleStar size={32} color="#1C1A18" opacity={0.65} />
          </div>
          <DynamicTypography
            phrases={scenePhrases}
            theme="cream"
            slot="split-top"
            currentFrameGlobal={globalFrame}
          />
        </div>

        <div
          style={{
            position: "absolute",
            top: horizonY,
            left: 0,
            right: 0,
            bottom: 0,
            background: "#08090C",
            overflow: "hidden",
          }}
        >
          {scene.brollFile ? (
            <Img
              src={staticFile(scene.brollFile)}
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                width: "100%",
                height: 1320,
                objectFit: "cover",
                objectPosition: "50% 72%",
                scale: String(zoom),
              }}
            />
          ) : null}
          <div
            style={{
              position: "absolute",
              inset: 38,
              borderRadius: 42,
              border: "1.5px solid rgba(255, 255, 255, 0.22)",
              pointerEvents: "none",
            }}
          />
          {scene.splitGhostWord ? (
            <div
              style={{
                position: "absolute",
                top: 90,
                width: "100%",
                textAlign: "center",
                fontFamily: FONTS.displaySans,
                fontWeight: 900,
                fontSize: 155,
                letterSpacing: "0.06em",
                color: "transparent",
                WebkitTextStroke: "2px rgba(255, 255, 255, 0.28)",
                pointerEvents: "none",
              }}
            >
              {scene.splitGhostWord}
            </div>
          ) : null}
        </div>
      </div>
    );
  }

  if (scene.mode === "noir-outro") {
    const outroIn = interpolate(localFrame, [0, 12], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const outFade = interpolate(localFrame, [duration - 10, duration], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 62%, #24163D 0%, #0D0A14 48%, #040406 100%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
          opacity: entryOpacity * outroIn * outFade,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.displaySans,
            fontWeight: 800,
            fontSize: 64,
            letterSpacing: "0.04em",
            color: PALETTE.accentOrangeBright,
          }}
        >
          DIVA PAGEANT
        </div>
        <div
          style={{
            fontFamily: FONTS.handScript,
            fontWeight: 700,
            fontSize: 52,
            color: "#FAF1E4",
          }}
        >
          experience beyond the crown
        </div>
      </div>
    );
  }

  // Default: speaker-full (upscaled HD color-graded full-frame + warm editorial viewfinder + top caption wall zone)
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: entryOpacity,
        scale: String(entryScale),
        overflow: "hidden",
      }}
    >
      <SpeakerFrameMedia scene={scene} zoom={zoom} />
      <ViewfinderChrome
        theme="cream"
        tagLabel={scene.tagLabel}
        indexLabel={scene.indexLabel}
        compact
      />
      <DynamicTypography
        phrases={scenePhrases}
        theme="cream"
        slot={scene.captionSlot}
        currentFrameGlobal={globalFrame}
        overVideo
      />
    </div>
  );
};
