import type React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, Track } from "remotion";
import { KEPT_SEGMENTS } from "./timelineData";
import { TalkingShot } from "./components/TalkingShot";
import { EditorialBrollCard, type BrollVariant } from "./components/EditorialBrollCard";
import { FollowCtaOverlay, HookBanner, RadioLegendsCard } from "./components/FloatingOverlays";
import { PoppingCaptions } from "./components/PoppingCaptions";

type BrollCue = {
  readonly name: string;
  readonly variant: BrollVariant;
  readonly from: number;
  readonly durationInFrames: number;
};

// Synced directly to output timeline timestamps from build_remotion_data.py (30 fps)
const BROLL_CUES: BrollCue[] = [
  { name: "No TV Only Radio Card", variant: "radio-era", from: 108, durationInFrames: 138 },
  { name: "Akashvani Vividh Bharati Card", variant: "akashvani", from: 336, durationInFrames: 138 },
  { name: "Voice Crafting Mic Card", variant: "voice-crafting", from: 1266, durationInFrames: 174 },
  { name: "Diadem Mrs Maharashtra Card", variant: "diadem-crown", from: 1746, durationInFrames: 162 },
  { name: "Gaushala Heart Card", variant: "gaushala", from: 2210, durationInFrames: 135 },
];

export const CaptionsAiReel: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0f172a" }}>
      {/* Track 1: Continuous jump-cut talking head with alternating Captions.ai-style punch-in zooms */}
      <Track name="TalkingHead">
        {KEPT_SEGMENTS.map((seg) => (
          <Sequence
            key={seg.index}
            name={`Cut ${seg.index + 1}`}
            from={seg.outputStartFrame}
            durationInFrames={seg.durationInFrames}
            layout="absolute-fill"
          >
            <TalkingShot
              videoTrimBefore={seg.trimBeforeFrames}
              durationInFrames={seg.durationInFrames}
              zoomScale={seg.zoomScale}
              zoomPush={seg.zoomPush}
            />
          </Sequence>
        ))}
      </Track>

      {/* Track 2: Editorial & paper-collage B-roll cutaways (voice keeps playing underneath) */}
      <Track name="BRollCards">
        {BROLL_CUES.map((cue) => (
          <Sequence
            key={cue.name}
            name={cue.name}
            from={cue.from}
            durationInFrames={cue.durationInFrames}
            layout="absolute-fill"
          >
            <EditorialBrollCard variant={cue.variant} durationInFrames={cue.durationInFrames} />
          </Sequence>
        ))}
      </Track>

      {/* Track 3: Floating callouts & CTA */}
      <Track name="FloatingOverlays">
        <Sequence name="Intro Hook Banner" durationInFrames={68} layout="none">
          <HookBanner />
        </Sequence>
        <Sequence name="Radio Legends Stack" from={585} durationInFrames={170} layout="none">
          <RadioLegendsCard />
        </Sequence>
        <Sequence name="Outro Follow CTA" from={2565} durationInFrames={218} layout="none">
          <FollowCtaOverlay />
        </Sequence>
      </Track>

      {/* Track 4: Persistent Captions.ai-style word-by-word popping captions */}
      <PoppingCaptions />

      {/* Track 5: Subtle transition whoosh & pop SFX */}
      <Track name="SFX">
        {BROLL_CUES.map((cue) => (
          <Audio
            key={`sfx-${cue.from}`}
            name={`Whoosh ${cue.name}`}
            src={staticFile("assets/whoosh.wav")}
            from={Math.max(0, cue.from - 3)}
            durationInFrames={14}
            volume={0.35}
          />
        ))}
        <Audio
          name="Intro Hook Pop"
          src={staticFile("assets/pop.wav")}
          durationInFrames={6}
          volume={0.3}
        />
        <Audio
          name="Outro CTA Pop"
          src={staticFile("assets/pop.wav")}
          from={2565}
          durationInFrames={6}
          volume={0.35}
        />
      </Track>
    </AbsoluteFill>
  );
};
