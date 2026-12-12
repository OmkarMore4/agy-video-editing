import React from "react";
import { Easing, Img, OffthreadVideo, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import type { OutfitThemeId } from "./VogueTypography";

export type EditorialMode = "primary" | "brollFull" | "diptychSplit" | "pipAtelier" | "slowmoFull";

export interface VogueBeatCue {
  id: string;
  start: number;
  end: number;
  mode: EditorialMode;
  asset: string;
  isVideo?: boolean;
  panDir?: "inLeft" | "inRight" | "upFloat" | "downSettle";
  splitPos?: string;
}

export const VOGUE_BEATS: VogueBeatCue[] = [
  // LOOK 1: Espresso Velvet & Silver
  { id: "b_kintsugi_full", start: 2.42, end: 7.08, mode: "brollFull", asset: "r1_vogue_assets/broll_kintsugi.jpg", panDir: "inLeft" },
  { id: "b_kintsugi_split", start: 14.70, end: 17.65, mode: "diptychSplit", asset: "r1_vogue_assets/broll_kintsugi.jpg", panDir: "upFloat", splitPos: "50% 6%" },

  // LOOK 2: Sunset Balcony Slow-Motion Turnaround
  { id: "b_sunset_slowmo", start: 34.05, end: 36.18, mode: "slowmoFull", asset: "r1_vogue_assets/sunset_turn_slowmo.mp4", isVideo: true, panDir: "inRight" },

  // LOOK 3: Garden Charcoal Slate
  { id: "b_football_full", start: 38.65, end: 46.45, mode: "brollFull", asset: "r1_vogue_assets/broll_football.jpg", panDir: "inRight" },
  { id: "b_timepiece_full", start: 49.40, end: 54.32, mode: "brollFull", asset: "r1_vogue_assets/broll_timepiece.jpg", panDir: "inLeft" },
  { id: "b_pip_watch", start: 58.20, end: 64.95, mode: "pipAtelier", asset: "r1_vogue_assets/broll_timepiece.jpg", panDir: "upFloat" },

  // LOOK 4: Cerulean Floral Dress
  { id: "b_pip_runway", start: 76.45, end: 80.74, mode: "pipAtelier", asset: "r1_vogue_assets/broll_runway.jpg", panDir: "inLeft" },
  { id: "b_runway_full", start: 80.78, end: 84.35, mode: "brollFull", asset: "r1_vogue_assets/broll_runway.jpg", panDir: "upFloat" },
  { id: "b_runway_split", start: 92.35, end: 98.75, mode: "diptychSplit", asset: "r1_vogue_assets/broll_runway.jpg", panDir: "inRight", splitPos: "50% 26%" },
  // Bridge the 5-frame flash lawn clip seamlessly into Speaker 2
  { id: "b_bridge_runway", start: 105.20, end: 106.48, mode: "brollFull", asset: "r1_vogue_assets/broll_runway.jpg", panDir: "inLeft" },

  // LOOK 5: Speaker 2 - Houndstooth Couture
  { id: "b_pip_arch", start: 111.30, end: 116.20, mode: "pipAtelier", asset: "r1_vogue_assets/broll_architecture.jpg", panDir: "downSettle" },
  { id: "b_arch_full", start: 120.05, end: 126.75, mode: "brollFull", asset: "r1_vogue_assets/broll_architecture.jpg", panDir: "inRight" },
  { id: "b_pip_grace", start: 127.00, end: 129.60, mode: "pipAtelier", asset: "r1_vogue_assets/charcoal_grace_slowmo.mp4", isVideo: true, panDir: "upFloat" },
  { id: "b_arch_split", start: 129.95, end: 138.25, mode: "diptychSplit", asset: "r1_vogue_assets/broll_architecture.jpg", panDir: "upFloat", splitPos: "50% 28%" },
  { id: "b_finale_runway", start: 150.15, end: 157.28, mode: "brollFull", asset: "r1_vogue_assets/broll_runway.jpg", panDir: "inLeft" },
];

export function resolveActiveTheme(t: number): OutfitThemeId {
  if (t < 25.15) return "espressoSilver";
  if (t < 36.15) return "sunsetHorizon";
  if (t < 71.25) return "slateChrome";
  if (t < 105.26) return "ceruleanAmber";
  return "houndstoothCouture";
}

function getBeatAtFrame(frame: number, fps: number): { beat: VogueBeatCue; sF: number; eF: number } | null {
  for (const beat of VOGUE_BEATS) {
    const sF = Math.round(beat.start * fps);
    const eF = Math.round(beat.end * fps);
    if (frame >= sF && frame < eF) {
      return { beat, sF, eF };
    }
  }
  return null;
}

function getMotionTransform(
  t: number,
  start: number,
  end: number,
  dir: VogueBeatCue["panDir"] = "inLeft",
  extraScale = 0
): string {
  const p = interpolate(t, [start, end], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const s = 1.05 + extraScale + p * 0.08;
  const x =
    dir === "inLeft" ? interpolate(p, [0, 1], [14, -14]) : dir === "inRight" ? interpolate(p, [0, 1], [-14, 14]) : 0;
  const y =
    dir === "upFloat" ? interpolate(p, [0, 1], [14, -14]) : dir === "downSettle" ? interpolate(p, [0, 1], [-12, 12]) : 0;
  return `scale(${s.toFixed(4)}) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
}

function renderAsset(beat: VogueBeatCue, transform: string): React.ReactNode {
  if (beat.isVideo) {
    return (
      <OffthreadVideo
        src={staticFile(beat.asset)}
        muted
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform,
        }}
      />
    );
  }
  return (
    <Img
      src={staticFile(beat.asset)}
      style={{
        width: "100%",
        height: "100%",
        objectFit: "cover",
        transform,
      }}
    />
  );
}

export const VogueVisualLayer: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  const hit = getBeatAtFrame(frame, fps);
  const activeBeat = hit ? hit.beat : null;
  const mode: EditorialMode = activeBeat ? activeBeat.mode : "primary";

  const punchIntervals: Array<[number, number, number]> = [
    [1.4, 2.3, 1.06],
    [19.2, 20.4, 1.05],
    [22.0, 24.8, 1.08],
    [29.8, 34.0, 1.07],
    [46.8, 49.3, 1.06],
    [54.6, 58.1, 1.05],
    [65.5, 68.4, 1.06],
    [72.6, 75.0, 1.07],
    [85.2, 91.5, 1.08],
    [100.4, 105.1, 1.07],
    [107.4, 110.8, 1.06],
    [127.0, 129.8, 1.05],
    [138.6, 144.8, 1.07],
    [158.8, 167.8, 1.09],
  ];

  let camZoom = 1.0 + 0.022 * (0.5 + 0.5 * Math.sin(t * 0.42));
  for (const [s, e, peak] of punchIntervals) {
    if (t >= s && t <= e) {
      const mid = (s + e) / 2;
      const z = interpolate(t, [s, mid, e], [1.01, peak, 1.015], {
        easing: Easing.inOut(Easing.sin),
      });
      camZoom = Math.max(camZoom, z);
    }
  }
  const camX = Math.sin(t * 0.65) * 4.5;
  const camY = Math.cos(t * 0.48) * 3.5;

  const beatOpacity = hit
    ? interpolate(
        frame,
        [hit.sF, Math.min(hit.sF + 7, hit.eF), Math.max(hit.sF, hit.eF - 7), hit.eF],
        [0, 1, 1, 0],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.cubic) }
      )
    : 0;

  const primaryFilter =
    mode === "brollFull" && beatOpacity > 0.15 ? `blur(${(beatOpacity * 6).toFixed(1)}px) brightness(${(1 - beatOpacity * 0.3).toFixed(2)})` : undefined;

  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: "#06070a", overflow: "hidden" }}>
      {/* Continuous muted primary footage track */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: mode === "diptychSplit" ? 980 : 1920,
          overflow: "hidden",
          filter: primaryFilter,
        }}
      >
        <OffthreadVideo
          src={staticFile("r1_vogue_assets/r1_vogue_master.mp4")}
          muted
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: mode === "diptychSplit" ? activeBeat?.splitPos ?? "50% 24%" : "50% 50%",
            transform: `scale(${camZoom.toFixed(4)}) translate(${camX.toFixed(1)}px, ${camY.toFixed(1)}px)`,
            transformOrigin: "50% 42%",
          }}
        />
      </div>

      {/* Mode: Fullscreen B-Roll Cutaway or Slow-Motion Takeover */}
      {hit && (mode === "brollFull" || mode === "slowmoFull") && (
        <Sequence from={hit.sF} durationInFrames={Math.max(1, hit.eF - hit.sF)}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: beatOpacity,
              clipPath: `inset(0px ${Math.max(0, (1 - Math.min(1, beatOpacity * 1.4)) * 18).toFixed(1)}% 0px 0px)`,
              overflow: "hidden",
            }}
          >
            {renderAsset(hit.beat, getMotionTransform(t, hit.beat.start, hit.beat.end, hit.beat.panDir))}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  mode === "slowmoFull"
                    ? "linear-gradient(180deg, rgba(12,8,4,0.12) 0%, rgba(12,8,4,0.05) 45%, rgba(6,6,8,0.48) 100%)"
                    : "linear-gradient(180deg, rgba(5,6,9,0.28) 0%, rgba(5,6,9,0.48) 52%, rgba(5,6,9,0.58) 100%)",
              }}
            />
          </div>
        </Sequence>
      )}

      {/* Mode: Bottom-Half Diptych Split Panel (Faces locked cleanly in top 980px; captions float in bottom B-roll half) */}
      {hit && mode === "diptychSplit" && (
        <Sequence from={hit.sF} durationInFrames={Math.max(1, hit.eF - hit.sF)}>
          <div
            style={{
              position: "absolute",
              top: 980,
              left: 0,
              width: 1080,
              height: 940,
              opacity: beatOpacity,
              overflow: "hidden",
              borderTop: "2.5px solid rgba(255, 224, 150, 0.72)",
              boxShadow: "0 -14px 36px rgba(0, 0, 0, 0.72)",
            }}
          >
            {renderAsset(hit.beat, getMotionTransform(t, hit.beat.start, hit.beat.end, hit.beat.panDir, 0.04))}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg, rgba(8,8,12,0.52) 0%, rgba(8,8,12,0.24) 48%, rgba(6,6,8,0.56) 100%)",
              }}
            />
          </div>
        </Sequence>
      )}

      {/* Mode: Floating Frosted Atelier Card in top-left safe margin */}
      {hit && mode === "pipAtelier" && (
        <Sequence from={hit.sF} durationInFrames={Math.max(1, hit.eF - hit.sF)}>
          <div
            style={{
              position: "absolute",
              top: 268,
              left: 62,
              width: 220,
              height: 320,
              opacity: beatOpacity * 0.96,
              borderRadius: 16,
              overflow: "hidden",
              border: "1.5px solid rgba(255, 224, 155, 0.65)",
              boxShadow: "0 18px 40px rgba(0, 0, 0, 0.68), 0 0 24px rgba(255, 210, 120, 0.16)",
              transform: `translateY(${((1 - beatOpacity) * -18).toFixed(1)}px) scale(${(0.95 + 0.05 * beatOpacity).toFixed(3)})`,
              zIndex: 28,
            }}
          >
            {renderAsset(hit.beat, getMotionTransform(t, hit.beat.start, hit.beat.end, hit.beat.panDir, 0.06))}
            <div
              style={{
                position: "absolute",
                inset: 0,
                boxShadow: "inset 0 0 22px rgba(0,0,0,0.35)",
                pointerEvents: "none",
              }}
            />
          </div>
        </Sequence>
      )}

      {/* Clean cinematic fade out at end of reel */}
      {t >= 167.55 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: "#040407",
            opacity: interpolate(t, [167.55, 168.15], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            zIndex: 42,
          }}
        />
      )}
    </div>
  );
};
