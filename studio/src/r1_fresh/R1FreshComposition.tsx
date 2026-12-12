import React from "react";
import {
  AbsoluteFill,
  Audio,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { R1_FRESH_CAPTIONS } from "./captionsData";
import { FilmPolish } from "./FilmPolish";
import { GoldCaptionPhrase } from "./GoldTypography";
import { BrollBackdrop, R1_FRESH_SCENES, type SceneCue } from "./Scenes";
import "./fonts";

export const R1_FRESH_FPS = 30;
export const R1_FRESH_DURATION_SEC = 86.333;
export const R1_FRESH_TOTAL_FRAMES = Math.round(R1_FRESH_DURATION_SEC * R1_FRESH_FPS); // 2590

interface SfxTrigger {
  atSec: number;
  file: string;
  volume: number;
  durationSec: number;
}

const SFX_CUES: SfxTrigger[] = [
  { atSec: 5.55, file: "sfx_whoosh_soft.wav", volume: 0.28, durationSec: 0.72 },
  { atSec: 15.75, file: "sfx_whoosh_soft.wav", volume: 0.25, durationSec: 0.72 },
  { atSec: 32.8, file: "sfx_tick_shutter.wav", volume: 0.34, durationSec: 0.22 },
  { atSec: 32.85, file: "sfx_impact_warm.wav", volume: 0.36, durationSec: 1.05 },
  { atSec: 40.98, file: "sfx_impact_warm.wav", volume: 0.34, durationSec: 1.05 },
  { atSec: 47.12, file: "sfx_tick_shutter.wav", volume: 0.32, durationSec: 0.22 },
  { atSec: 47.18, file: "sfx_whoosh_soft.wav", volume: 0.26, durationSec: 0.72 },
  { atSec: 54.68, file: "sfx_whoosh_soft.wav", volume: 0.28, durationSec: 0.72 },
  { atSec: 63.12, file: "sfx_whoosh_soft.wav", volume: 0.24, durationSec: 0.72 },
  { atSec: 74.34, file: "sfx_impact_warm.wav", volume: 0.36, durationSec: 1.05 },
  { atSec: 85.1, file: "sfx_impact_warm.wav", volume: 0.32, durationSec: 1.05 },
];

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

function getActiveScene(nowSec: number): SceneCue {
  for (let i = R1_FRESH_SCENES.length - 1; i >= 0; i--) {
    if (nowSec >= R1_FRESH_SCENES[i].start) {
      return R1_FRESH_SCENES[i];
    }
  }
  return R1_FRESH_SCENES[0];
}

export const R1FreshComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nowSec = frame / fps;
  const activeScene = getActiveScene(nowSec);

  const sceneProgress = interpolate(
    nowSec,
    [activeScene.start, Math.max(activeScene.start + 0.05, activeScene.end)],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const easedScene = easeInOutQuad(sceneProgress);

  const enterSp = spring({
    frame: frame - Math.round(activeScene.start * fps),
    fps,
    config: { damping: 18, stiffness: 140, mass: 0.8 },
  });

  // Subtle organic shoulder-rig breathing drift during speaker segments
  const organicX = Math.sin(nowSec * 0.75) * 4;
  const organicY = Math.cos(nowSec * 0.55) * 3;

  // Dynamic speaker frame geometry keyed cleanly to current scene mode
  let wrapStyle: React.CSSProperties = {
    position: "absolute",
    left: 0,
    top: 0,
    width: 1080,
    height: 1920,
    overflow: "hidden",
    opacity: 1,
    zIndex: 20,
  };
  let videoTransform = `scale(${(
    (activeScene.speakerZoomFrom ?? 1.03) +
    ((activeScene.speakerZoomTo ?? 1.11) - (activeScene.speakerZoomFrom ?? 1.03)) * easedScene
  ).toFixed(4)}) translate(${organicX.toFixed(1)}px, ${organicY.toFixed(1)}px)`;
  let videoObjectPos = "50% 44%";

  if (activeScene.mode === "brollWithPip") {
    const pipSlideY = (1 - enterSp) * -32;
    wrapStyle = {
      position: "absolute",
      left: 72,
      top: 334 + pipSlideY,
      width: 292,
      height: 398,
      borderRadius: 20,
      overflow: "hidden",
      opacity: Math.min(1, enterSp * 1.25),
      boxShadow:
        "0 20px 52px rgba(0,0,0,0.78), 0 0 0 1.5px rgba(244, 206, 100, 0.65)",
      zIndex: 30,
    };
    videoObjectPos = "50% 22%";
    videoTransform = `scale(${(1.24 + 0.05 * easedScene).toFixed(4)})`;
  } else if (activeScene.mode === "brollFull") {
    wrapStyle = {
      ...wrapStyle,
      opacity: 0,
      pointerEvents: "none",
      zIndex: 5,
    };
  } else if (activeScene.mode === "splitTopBottom") {
    wrapStyle = {
      position: "absolute",
      left: 0,
      top: 0,
      width: 1080,
      height: 868,
      overflow: "hidden",
      opacity: 1,
      zIndex: 22,
    };
    const sz =
      (activeScene.speakerZoomFrom ?? 1.12) +
      ((activeScene.speakerZoomTo ?? 1.18) - (activeScene.speakerZoomFrom ?? 1.12)) * easedScene;
    videoObjectPos = "50% 24%";
    videoTransform = `scale(${sz.toFixed(4)}) translateY(-28px)`;
  } else if (activeScene.mode === "splitLeftRight") {
    wrapStyle = {
      position: "absolute",
      left: 0,
      top: 0,
      width: 556,
      height: 1920,
      overflow: "hidden",
      opacity: 1,
      zIndex: 22,
    };
    const sz =
      (activeScene.speakerZoomFrom ?? 1.16) +
      ((activeScene.speakerZoomTo ?? 1.22) - (activeScene.speakerZoomFrom ?? 1.16)) * easedScene;
    videoObjectPos = "50% 35%";
    videoTransform = `scale(${sz.toFixed(4)})`;
  } else if (activeScene.mode === "finaleBlend") {
    const blendOp = interpolate(easedScene, [0, 0.85, 1], [0.58, 0.22, 0.14]);
    wrapStyle = {
      ...wrapStyle,
      opacity: blendOp,
      zIndex: 18,
    };
    videoTransform = `scale(${(1.12 + 0.08 * easedScene).toFixed(4)})`;
  }

  // Subtle transition golden gleam burst at scene switch
  const sceneElapsed = nowSec - activeScene.start;
  const gleamFlash =
    activeScene.start > 0.5 && sceneElapsed < 0.38
      ? interpolate(sceneElapsed, [0, 0.12, 0.38], [0, 0.28, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // Tail vignette settle over final 0.5s
  const endCurtain = interpolate(nowSec, [85.85, 86.33], [0, 0.38], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0602" }}>
      {/* Backdrop B-roll layers synced cleanly per scene */}
      {activeScene.brollFile && activeScene.mode === "splitTopBottom" ? (
        <>
          <BrollBackdrop cue={activeScene} clipTop={868} clipHeight={1052} />
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 867,
              width: 1080,
              height: 3,
              background:
                "linear-gradient(90deg, rgba(255,220,110,0.12) 0%, rgba(255,225,130,0.92) 50%, rgba(255,220,110,0.12) 100%)",
              boxShadow: "0 0 18px rgba(255, 200, 72, 0.6)",
              zIndex: 28,
            }}
          />
        </>
      ) : null}

      {activeScene.brollFile && activeScene.mode === "splitLeftRight" ? (
        <>
          <BrollBackdrop cue={activeScene} clipLeft={556} clipWidth={524} />
          <div
            style={{
              position: "absolute",
              left: 555,
              top: 0,
              width: 3,
              height: 1920,
              background:
                "linear-gradient(180deg, rgba(255,220,110,0.1) 0%, rgba(255,225,130,0.88) 50%, rgba(255,220,110,0.1) 100%)",
              boxShadow: "0 0 18px rgba(255, 200, 72, 0.55)",
              zIndex: 28,
            }}
          />
        </>
      ) : null}

      {activeScene.brollFile &&
      activeScene.mode !== "splitTopBottom" &&
      activeScene.mode !== "splitLeftRight" ? (
        <BrollBackdrop cue={activeScene} />
      ) : null}

      {/* Continuous primary speaker video & master dialogue spine */}
      <div style={wrapStyle}>
        <OffthreadVideo
          src={staticFile("r1_fresh_assets/r1_fresh_master.mp4")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: videoObjectPos,
            transform: videoTransform,
          }}
        />
      </div>

      {/* Sound design accents (music + ducking mastered cleanly post-render via ffmpeg-skill) */}
      {SFX_CUES.map((sfx, idx) => {
        const sf = Math.max(0, Math.round(sfx.atSec * fps));
        const durFrames = Math.max(1, Math.round(sfx.durationSec * fps));
        return (
          <Sequence key={`${sfx.file}-${idx}`} from={sf} durationInFrames={durFrames}>
            <Audio src={staticFile(`r1_fresh_assets/${sfx.file}`)} volume={sfx.volume} />
          </Sequence>
        );
      })}

      {/* Editorial vignette, grain & safe chapter indicator */}
      <FilmPolish
        chapterTag={activeScene.chapterTag}
        leakIntensity={0.13 + gleamFlash}
        vignetteStrength={0.54 + endCurtain * 0.45}
      />

      {/* Golden-yellow 3D beveled multi-font center-focused captions */}
      {R1_FRESH_CAPTIONS.map((phrase) => (
        <GoldCaptionPhrase key={phrase.id} phrase={phrase} />
      ))}

      {/* Subtle warm closing fade */}
      {endCurtain > 0 ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: `rgba(8, 5, 1, ${endCurtain.toFixed(3)})`,
            pointerEvents: "none",
            zIndex: 80,
          }}
        />
      ) : null}
    </AbsoluteFill>
  );
};
