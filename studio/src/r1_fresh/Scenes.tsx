import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

export type SceneMode =
  | "speakerHero"
  | "brollWithPip"
  | "brollFull"
  | "splitTopBottom"
  | "splitLeftRight"
  | "finaleBlend";

export interface SceneCue {
  id: string;
  start: number;
  end: number;
  mode: SceneMode;
  brollFile?: string;
  chapterTag: string;
  speakerZoomFrom?: number;
  speakerZoomTo?: number;
  brollZoomFrom?: number;
  brollZoomTo?: number;
  brollPanY?: [number, number];
  brollPanX?: [number, number];
  brollObjectPos?: string;
}

export const R1_FRESH_SCENES: SceneCue[] = [
  {
    id: "s01_intro",
    start: 0.0,
    end: 5.65,
    mode: "speakerHero",
    chapterTag: "01 // CURIOSITY",
    speakerZoomFrom: 1.03,
    speakerZoomTo: 1.11,
  },
  {
    id: "s02_prism_pip",
    start: 5.65,
    end: 9.75,
    mode: "brollWithPip",
    brollFile: "broll_curiosity.jpg",
    chapterTag: "01 // BEYOND LIMITS",
    brollZoomFrom: 1.03,
    brollZoomTo: 1.1,
    brollPanY: [10, -15],
  },
  {
    id: "s03_prism_full",
    start: 9.75,
    end: 15.85,
    mode: "brollFull",
    brollFile: "broll_curiosity.jpg",
    chapterTag: "01 // POSSIBILITIES",
    brollZoomFrom: 1.1,
    brollZoomTo: 1.17,
    brollPanY: [-15, -35],
  },
  {
    id: "s04_experiment",
    start: 15.85,
    end: 24.63,
    mode: "speakerHero",
    chapterTag: "02 // EXPERIMENTATION",
    speakerZoomFrom: 1.02,
    speakerZoomTo: 1.11,
  },
  {
    id: "s05_confidence",
    start: 24.63,
    end: 32.87,
    mode: "speakerHero",
    chapterTag: "02 // CONFIDENCE",
    speakerZoomFrom: 1.08,
    speakerZoomTo: 1.16,
  },
  {
    id: "s06_engineer_split",
    start: 32.87,
    end: 41.03,
    mode: "splitTopBottom",
    brollFile: "broll_gears.jpg",
    chapterTag: "03 // MILESTONE 01",
    speakerZoomFrom: 1.12,
    speakerZoomTo: 1.18,
    brollZoomFrom: 1.03,
    brollZoomTo: 1.1,
    brollPanY: [10, -18],
    brollObjectPos: "50% 94%",
  },
  {
    id: "s07_market_pip",
    start: 41.03,
    end: 43.35,
    mode: "brollWithPip",
    brollFile: "broll_market.jpg",
    chapterTag: "04 // PATIENCE",
    brollZoomFrom: 1.03,
    brollZoomTo: 1.09,
    brollPanX: [12, -8],
  },
  {
    id: "s08_market_full",
    start: 43.35,
    end: 47.2,
    mode: "brollFull",
    brollFile: "broll_market.jpg",
    chapterTag: "04 // AWARENESS",
    brollZoomFrom: 1.09,
    brollZoomTo: 1.16,
    brollPanX: [-8, -28],
  },
  {
    id: "s09_creator_lens",
    start: 47.2,
    end: 51.45,
    mode: "brollFull",
    brollFile: "broll_lens.jpg",
    chapterTag: "05 // CREATIVITY",
    brollZoomFrom: 1.05,
    brollZoomTo: 1.14,
    brollPanY: [18, -18],
  },
  {
    id: "s10_dance_silhouette",
    start: 51.45,
    end: 54.75,
    mode: "brollFull",
    brollFile: "broll_dance.jpg",
    chapterTag: "06 // EXPRESSION",
    brollZoomFrom: 1.03,
    brollZoomTo: 1.12,
    brollPanY: [8, -14],
  },
  {
    id: "s11_trek_split",
    start: 54.75,
    end: 57.65,
    mode: "splitLeftRight",
    brollFile: "broll_trek.jpg",
    chapterTag: "07 // ADVENTURE",
    speakerZoomFrom: 1.16,
    speakerZoomTo: 1.22,
    brollZoomFrom: 1.06,
    brollZoomTo: 1.14,
    brollPanY: [20, -10],
  },
  {
    id: "s12_trek_full",
    start: 57.65,
    end: 63.2,
    mode: "brollFull",
    brollFile: "broll_trek.jpg",
    chapterTag: "07 // RESILIENCE",
    brollZoomFrom: 1.1,
    brollZoomTo: 1.18,
    brollPanY: [12, -22],
  },
  {
    id: "s13_reflection",
    start: 63.2,
    end: 74.4,
    mode: "speakerHero",
    chapterTag: "08 // WISDOM",
    speakerZoomFrom: 1.06,
    speakerZoomTo: 1.15,
  },
  {
    id: "s14_horizon_pip",
    start: 74.4,
    end: 79.45,
    mode: "brollWithPip",
    brollFile: "broll_horizon.jpg",
    chapterTag: "09 // BEYOND CLASSROOMS",
    brollZoomFrom: 1.03,
    brollZoomTo: 1.11,
    brollPanY: [12, -16],
  },
  {
    id: "s15_life_hero",
    start: 79.45,
    end: 85.15,
    mode: "speakerHero",
    chapterTag: "09 // LEARNING JOURNEY",
    speakerZoomFrom: 1.05,
    speakerZoomTo: 1.15,
  },
  {
    id: "s16_finale_blend",
    start: 85.15,
    end: 86.34,
    mode: "brollFull",
    brollFile: "broll_horizon.jpg",
    chapterTag: "09 // TO THE FULLEST",
    brollZoomFrom: 1.1,
    brollZoomTo: 1.19,
    brollPanY: [8, -12],
  },
];

export const BrollBackdrop: React.FC<{
  cue: SceneCue;
  clipTop?: number;
  clipHeight?: number;
  clipLeft?: number;
  clipWidth?: number;
}> = ({ cue, clipTop = 0, clipHeight = 1920, clipLeft = 0, clipWidth = 1080 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (!cue.brollFile) return null;

  const sFrame = cue.start * fps;
  const eFrame = Math.max(sFrame + 1, cue.end * fps);
  const tNorm = interpolate(frame, [sFrame, eFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Smooth ease-in-out curve
  const eased = tNorm < 0.5 ? 2 * tNorm * tNorm : 1 - Math.pow(-2 * tNorm + 2, 2) / 2;

  const z0 = cue.brollZoomFrom ?? 1.04;
  const z1 = cue.brollZoomTo ?? 1.14;
  const scale = z0 + (z1 - z0) * eased;
  const px0 = cue.brollPanX?.[0] ?? 0;
  const px1 = cue.brollPanX?.[1] ?? 0;
  const py0 = cue.brollPanY?.[0] ?? 0;
  const py1 = cue.brollPanY?.[1] ?? 0;
  const tx = px0 + (px1 - px0) * eased;
  const ty = py0 + (py1 - py0) * eased;

  // Soft 8-frame dissolve on entrance
  const enterOp = interpolate(frame, [sFrame - 3, sFrame + 7], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: clipLeft,
        top: clipTop,
        width: clipWidth,
        height: clipHeight,
        overflow: "hidden",
        opacity: enterOp,
        backgroundColor: "#0c0804",
      }}
    >
      <Img
        src={staticFile(`r1_fresh_assets/${cue.brollFile}`)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: cue.brollObjectPos ?? "50% 50%",
          transform: `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) scale(${scale.toFixed(4)})`,
          filter: "contrast(1.06) brightness(0.92)",
        }}
      />
      {/* Subtle warm dark gradient scrim tuned for gold readability */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 85% 65% at 50% 48%, rgba(12,8,3,0.18) 0%, rgba(10,6,2,0.52) 100%)",
        }}
      />
    </div>
  );
};
