import React from "react";
import {
  AbsoluteFill,
  Easing,
  Freeze,
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AnamorphicLightLeak, GoldenBokehOverlay } from "./CinematicFX";
import { BehindSubjectHero3D, Foreground3DCaptions } from "./Typography3D";
import { R2_TOTAL_FRAMES } from "./r2TimelineData";
import { R2PhraseCard, R2Scene } from "./types";

export const R2SceneRenderer: React.FC<{
  scene: R2Scene;
  phrases: R2PhraseCard[];
  masterVideoPath?: string;
  totalFrames?: number;
  speakerYPosPct?: number;
  splitHorizontalYPosPct?: number;
  splitHorizontalCaptionBottom?: number;
  splitHorizontalTopHeight?: number;
}> = ({
  scene,
  phrases,
  masterVideoPath = "r2_assets/r2_master.mp4",
  totalFrames = R2_TOTAL_FRAMES,
  speakerYPosPct = 18,
  splitHorizontalYPosPct,
  splitHorizontalCaptionBottom = 185,
  splitHorizontalTopHeight = 928,
}) => {
  const localFrame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const masterVideo = staticFile(masterVideoPath);

  const duration = Math.max(1, scene.endFrame - scene.startFrame);
  const videoDur = Math.max(
    1,
    Math.min(duration + 10, totalFrames - scene.startFrame),
  );
  const globalFrame = scene.startFrame + localFrame;

  const easedProgress = interpolate(localFrame, [0, duration], [0, 1], {
    easing: Easing.bezier(0.22, 1, 0.36, 1),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const zoom = interpolate(easedProgress, [0, 1], [scene.zoomFrom, scene.zoomTo]);
  const panX = interpolate(
    easedProgress,
    [0, 1],
    [scene.panXFrom ?? 0, scene.panXTo ?? 0],
  );

  // Subtle organic handheld camera breathing/micro-drift
  const shakeAmt = scene.cameraShake ?? 1.0;
  const driftX = Math.sin(globalFrame * 0.045) * 2.8 * shakeAmt;
  const driftY = Math.cos(globalFrame * 0.038) * 2.2 * shakeAmt;
  const driftRot = Math.sin(globalFrame * 0.03) * 0.18 * shakeAmt;

  // Transition entrance envelope (8 frames for crisp cinema whip/dissolve/wipe)
  const isFirst = scene.startFrame === 0;
  const transT = isFirst
    ? 1
    : interpolate(localFrame, [0, 9], [0, 1], {
        easing: Easing.out(Easing.cubic),
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  const tType = scene.transitionType ?? "dissolve";
  const transClipPath =
    tType === "wipe-left" && !isFirst
      ? `inset(0 ${(1 - transT) * 100}% 0 0)`
      : tType === "wipe-up" && !isFirst
        ? `inset(${(1 - transT) * 100}% 0 0 0)`
        : undefined;

  const transOpacity =
    tType === "wipe-left" || tType === "wipe-up" || isFirst ? 1 : transT;

  const whipZoom =
    tType === "whip" && !isFirst
      ? interpolate(transT, [0, 1], [1.14, 1.0])
      : 1.0;

  const flashAlpha =
    tType === "flash" && !isFirst
      ? interpolate(localFrame, [0, 4, 12], [0, 0.72, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // Scope phrases strictly to this scene's timeline window
  const sceneStartMs = (scene.startFrame / fps) * 1000;
  const sceneEndMs = (scene.endFrame / fps) * 1000;
  const scenePhrases = React.useMemo(
    () =>
      phrases.filter(
        (p) => p.startMs >= sceneStartMs - 25 && p.startMs < sceneEndMs - 15,
      ),
    [phrases, sceneStartMs, sceneEndMs],
  );

  const cameraStyle: React.CSSProperties = {
    width: "100%",
    height: "100%",
    transformOrigin: "50% 38%",
    transform: `translate3d(${panX + driftX}px, ${driftY}px, 0px) scale(${zoom * whipZoom}) rotate(${driftRot}deg)`,
  };

  const renderCameraSpeaker = (blurBg = false) => (
    <OffthreadVideo
      src={masterVideo}
      muted
      trimBefore={scene.startFrame}
      durationInFrames={videoDur}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        filter: blurBg
          ? "brightness(0.46) contrast(1.12) saturate(0.85) blur(8px)"
          : undefined,
      }}
    />
  );

  const renderMattedForeground = () => {
    if (!scene.alphaClip) {
      return null;
    }
    return (
      <OffthreadVideo
        src={staticFile(scene.alphaClip)}
        transparent
        muted
        trimBefore={0}
        durationInFrames={duration}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
    );
  };

  const renderBrollContent = (extraFilter?: string) => {
    if (scene.brollVideo) {
      return (
        <OffthreadVideo
          src={staticFile(scene.brollVideo)}
          muted
          trimBefore={scene.brollVideoStartFrame ?? 0}
          durationInFrames={duration + 14}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: extraFilter,
          }}
        />
      );
    }
    if (scene.brollImage) {
      return (
        <Img
          src={staticFile(scene.brollImage)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: extraFilter,
          }}
        />
      );
    }
    return null;
  };

  return (
    <AbsoluteFill
      style={{
        opacity: transOpacity,
        clipPath: transClipPath,
        overflow: "hidden",
        backgroundColor: "#070605",
      }}
    >
      {/* 1. HERO BEHIND-SUBJECT 3D LAYERED MODE */}
      {scene.mode === "hero-behind-text" && (
        <>
          <div style={{ position: "absolute", inset: 0, ...cameraStyle }}>
            {renderCameraSpeaker(true)}
          </div>
          {scene.brollImage || scene.brollVideo ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: 0.24,
                mixBlendMode: "screen",
                ...cameraStyle,
              }}
            >
              {renderBrollContent()}
            </div>
          ) : null}
          <GoldenBokehOverlay intensity={1.15} />
          {scene.behindHero ? (
            <div style={{ position: "absolute", inset: 0, zIndex: 5 }}>
              <BehindSubjectHero3D
                spec={scene.behindHero}
                localFrame={localFrame}
                durationInFrames={duration}
              />
            </div>
          ) : null}
          <div style={{ position: "absolute", inset: 0, zIndex: 10, ...cameraStyle }}>
            {renderMattedForeground()}
          </div>
          <AnamorphicLightLeak localFrame={localFrame} strength={0.32} />
          <Foreground3DCaptions phrases={scenePhrases} globalFrame={globalFrame} bottomPx={255} />
        </>
      )}

      {/* 2. SPEAKER PUNCH-IN / DYNAMIC CLOSEUP */}
      {scene.mode === "speaker-punch" && (
        <>
          <div style={{ position: "absolute", inset: 0, ...cameraStyle }}>
            {renderCameraSpeaker(false)}
          </div>
          <GoldenBokehOverlay intensity={0.45} />
          <AnamorphicLightLeak localFrame={localFrame} strength={0.25} />
          <Foreground3DCaptions phrases={scenePhrases} globalFrame={globalFrame} bottomPx={255} />
        </>
      )}

      {/* 3. HORIZONTAL SPLIT-SCREEN (Motion/Macro B-Roll TOP + Crisp Speaker BOTTOM) */}
      {scene.mode === "split-horizontal" && (
        <>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: splitHorizontalTopHeight,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                transform: `scale(${interpolate(easedProgress, [0, 1], [1.0, 1.1])}) translateX(${driftX}px)`,
              }}
            >
              {renderBrollContent()}
            </div>
            {scene.behindHero ? (
              <div style={{ position: "absolute", inset: 0, zIndex: 6 }}>
                <BehindSubjectHero3D
                  spec={{
                    ...scene.behindHero,
                    fontSize: scene.behindHero.fontSize ?? 165,
                    yOffset: scene.behindHero.yOffset ?? 145,
                  }}
                  localFrame={localFrame}
                  durationInFrames={duration}
                />
              </div>
            ) : null}
          </div>

          <div
            style={{
              position: "absolute",
              top: splitHorizontalTopHeight,
              left: 0,
              right: 0,
              height: 5,
              zIndex: 25,
              background: "linear-gradient(to right, #FFE047 0%, #EA580C 50%, #FFE047 100%)",
              boxShadow: "0 0 22px rgba(245, 158, 11, 0.85)",
            }}
          />

          <div
            style={{
              position: "absolute",
              top: splitHorizontalTopHeight + 5,
              left: 0,
              right: 0,
              bottom: 0,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                transformOrigin: "50% 25%",
                transform: `scale(${zoom}) translate(${driftX * 0.7}px, ${driftY * 0.7}px)`,
              }}
            >
              <OffthreadVideo
                src={masterVideo}
                muted
                trimBefore={scene.startFrame}
                durationInFrames={videoDur}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: `50% ${splitHorizontalYPosPct ?? speakerYPosPct}%`,
                }}
              />
            </div>
          </div>

          <AnamorphicLightLeak localFrame={localFrame} strength={0.28} />
          <Foreground3DCaptions
            phrases={scenePhrases}
            globalFrame={globalFrame}
            bottomPx={splitHorizontalCaptionBottom}
          />
        </>
      )}

      {/* 4. VERTICAL SPLIT-SCREEN DIPTYCH (Speaker Left + B-Roll Right) */}
      {scene.mode === "split-vertical" && (
        <>
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: 0,
              width: 558,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                transformOrigin: "52% 28%",
                transform: `scale(${zoom}) translateY(${driftY}px)`,
              }}
            >
              <OffthreadVideo
                src={masterVideo}
                muted
                trimBefore={scene.startFrame}
                durationInFrames={videoDur}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: `52% ${Math.min(24, speakerYPosPct + 4)}%`,
                }}
              />
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: 558,
              width: 4,
              zIndex: 25,
              background: "linear-gradient(to bottom, #FFE047, #EA580C)",
              boxShadow: "0 0 24px rgba(245, 158, 11, 0.8)",
            }}
          />

          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: 562,
              right: 0,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: "100%",
                height: "100%",
                transform: `scale(${interpolate(easedProgress, [0, 1], [1.12, 1.0])})`,
              }}
            >
              {renderBrollContent()}
            </div>
            <GoldenBokehOverlay intensity={0.8} />
          </div>

          <AnamorphicLightLeak localFrame={localFrame} strength={0.28} />
          <Foreground3DCaptions phrases={scenePhrases} globalFrame={globalFrame} bottomPx={255} />
        </>
      )}

      {/* 5. PICTURE-IN-PICTURE LAYERED DEPTH */}
      {scene.mode === "pip-broll" && (
        <>
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: `scale(${interpolate(easedProgress, [0, 1], [1.0, 1.09])})`,
            }}
          >
            {renderBrollContent("brightness(0.86) contrast(1.06)")}
          </div>
          <GoldenBokehOverlay intensity={0.9} />

          {/* Floating Layered Subject PiP Card */}
          <div
            style={{
              position: "absolute",
              top: 150,
              right: 54,
              width: 530,
              height: 820,
              borderRadius: 34,
              overflow: "hidden",
              border: "3px solid rgba(255, 212, 71, 0.65)",
              boxShadow:
                "0 28px 80px rgba(0, 0, 0, 0.78), 0 0 36px rgba(245, 158, 11, 0.28)",
              zIndex: 14,
              transform: `translate3d(${driftX}px, ${interpolate(
                spring({ fps, frame: localFrame, config: { damping: 16, stiffness: 180 } }),
                [0, 1],
                [60, 0],
              )}px, 0px)`,
            }}
          >
            <OffthreadVideo
              src={masterVideo}
              muted
              trimBefore={scene.startFrame}
              durationInFrames={videoDur}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: `50% ${speakerYPosPct}%`,
                transform: `scale(${zoom})`,
              }}
            />
          </div>

          <AnamorphicLightLeak localFrame={localFrame} strength={0.3} />
          <Foreground3DCaptions phrases={scenePhrases} globalFrame={globalFrame} bottomPx={255} />
        </>
      )}

      {/* 6. FULL-SCREEN CINEMATIC B-ROLL (PHOTO OR VIDEO) WITH 3D TYPOGRAPHY */}
      {(scene.mode === "broll-full-photo" || scene.mode === "broll-full-video") && (
        <>
          <div style={{ position: "absolute", inset: 0, ...cameraStyle }}>
            {renderBrollContent("brightness(0.88) contrast(1.08)")}
          </div>
          <GoldenBokehOverlay intensity={0.85} />
          {scene.behindHero ? (
            <div style={{ position: "absolute", inset: 0, zIndex: 12 }}>
              <BehindSubjectHero3D
                spec={{ ...scene.behindHero, yOffset: scene.behindHero.yOffset ?? 180 }}
                localFrame={localFrame}
                durationInFrames={duration}
              />
            </div>
          ) : null}
          <AnamorphicLightLeak localFrame={localFrame} strength={0.36} />
          <Foreground3DCaptions phrases={scenePhrases} globalFrame={globalFrame} bottomPx={255} />
        </>
      )}

      {/* 7. DRAMATIC FREEZE-FRAME SUBJECT POP-OUT WITH 3D BACK-STAMP */}
      {scene.mode === "freeze-highlight" && (
        <>
          <div
            style={{
              position: "absolute",
              inset: 0,
              transformOrigin: "50% 36%",
              transform: `scale(${interpolate(easedProgress, [0, 1], [1.0, 1.07])})`,
            }}
          >
            <Freeze frame={scene.startFrame}>
              <OffthreadVideo
                src={masterVideo}
                muted
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  filter: "grayscale(0.88) brightness(0.42) contrast(1.32) blur(4px)",
                }}
              />
            </Freeze>
          </div>
          <GoldenBokehOverlay intensity={1.35} />
          {scene.behindHero ? (
            <div style={{ position: "absolute", inset: 0, zIndex: 5 }}>
              <BehindSubjectHero3D
                spec={scene.behindHero}
                localFrame={localFrame}
                durationInFrames={duration}
              />
            </div>
          ) : null}
          <div
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 10,
              transformOrigin: "50% 36%",
              transform: `scale(${interpolate(easedProgress, [0, 1], [1.03, 1.11])})`,
            }}
          >
            {scene.alphaFreezeImage ? (
              <Img
                src={staticFile(scene.alphaFreezeImage)}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : scene.alphaClip ? (
              <Freeze frame={0}>
                <OffthreadVideo
                  src={staticFile(scene.alphaClip)}
                  transparent
                  muted
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </Freeze>
            ) : null}
          </div>
          <AnamorphicLightLeak localFrame={localFrame} strength={0.55} />
          <Foreground3DCaptions phrases={scenePhrases} globalFrame={globalFrame} bottomPx={255} />
        </>
      )}

      {/* Golden Impact Flash on Beat Cuts */}
      {flashAlpha > 0 ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(circle, #FFF3B0 0%, #F59E0B 60%, transparent 100%)",
            opacity: flashAlpha,
            mixBlendMode: "screen",
            pointerEvents: "none",
            zIndex: 35,
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};
