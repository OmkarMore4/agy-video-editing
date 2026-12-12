import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import "./fonts";
import { VogueCaptionPhrase } from "./VogueTypography";
import { VOGUE_CAPTIONS } from "./vogueCaptions";
import { VogueLook } from "./VogueLook";
import { VOGUE_BEATS, VogueVisualLayer, resolveActiveTheme } from "./VogueScenes";

const SFX_EVENTS: Array<{ time: number; file: string; volume: number; durFrames: number }> = [
  { time: 2.36, file: "r1_vogue_assets/sfx_silk_sweep.wav", volume: 0.24, durFrames: 26 },
  { time: 14.65, file: "r1_vogue_assets/sfx_silk_sweep.wav", volume: 0.2, durFrames: 26 },
  { time: 25.12, file: "r1_vogue_assets/sfx_flash_snap.wav", volume: 0.22, durFrames: 12 },
  { time: 36.10, file: "r1_vogue_assets/sfx_flash_snap.wav", volume: 0.22, durFrames: 12 },
  { time: 38.62, file: "r1_vogue_assets/sfx_velvet_drop.wav", volume: 0.28, durFrames: 36 },
  { time: 49.36, file: "r1_vogue_assets/sfx_silk_sweep.wav", volume: 0.22, durFrames: 26 },
  { time: 71.26, file: "r1_vogue_assets/sfx_flash_snap.wav", volume: 0.22, durFrames: 12 },
  { time: 80.74, file: "r1_vogue_assets/sfx_silk_sweep.wav", volume: 0.22, durFrames: 26 },
  { time: 92.30, file: "r1_vogue_assets/sfx_silk_sweep.wav", volume: 0.2, durFrames: 26 },
  { time: 105.16, file: "r1_vogue_assets/sfx_flash_snap.wav", volume: 0.24, durFrames: 12 },
  { time: 120.00, file: "r1_vogue_assets/sfx_velvet_drop.wav", volume: 0.25, durFrames: 36 },
  { time: 150.10, file: "r1_vogue_assets/sfx_silk_sweep.wav", volume: 0.24, durFrames: 26 },
  { time: 157.20, file: "r1_vogue_assets/sfx_velvet_drop.wav", volume: 0.26, durFrames: 36 },
];

export const R1_VOGUE_FPS = 30;
export const R1_VOGUE_TOTAL_FRAMES = 5047; // 168.232s

export const R1VogueComposition: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nowSec = frame / fps;

  const activeTheme = resolveActiveTheme(nowSec);
  const isBrollFocus = VOGUE_BEATS.some(
    (b) => (b.mode === "brollFull" || b.mode === "diptychSplit") && nowSec >= b.start && nowSec <= b.end
  );

  return (
    <AbsoluteFill style={{ backgroundColor: "#06070a" }}>
      {/* Clean unclipped spoken dialogue bed at -14 LUFS master */}
      <Audio src={staticFile("r1_vogue_assets/r1_vogue_master.mp4")} volume={1} />

      {/* Restrained luxury couture transition SFX */}
      {SFX_EVENTS.map((sfx, idx) => (
        <Sequence
          key={`${sfx.file}-${idx}`}
          from={Math.max(0, Math.round(sfx.time * fps))}
          durationInFrames={sfx.durFrames}
        >
          <Audio src={staticFile(sfx.file)} volume={sfx.volume} />
        </Sequence>
      ))}

      {/* Dynamic visual staging, slow motion, split diptychs, PiP cards */}
      <VogueVisualLayer />

      {/* Cinema grade finish, grain patina, and outfit-tuned frame hairline accents */}
      <VogueLook activeTheme={activeTheme} isBrollFocus={isBrollFocus} />

      {/* 100% Bold Italic Uppercase 3D Outfit-Matched Editorial Captions */}
      {VOGUE_CAPTIONS.map((phrase) => (
        <VogueCaptionPhrase key={phrase.id} phrase={phrase} />
      ))}
    </AbsoluteFill>
  );
};
