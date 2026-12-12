import { Composition } from "remotion";
import { CaptionsAiReel } from "./CaptionsAiReel";
import { R1FreshComposition, R1_FRESH_FPS, R1_FRESH_TOTAL_FRAMES } from "./r1_fresh/R1FreshComposition";
import { R1VogueComposition, R1_VOGUE_FPS, R1_VOGUE_TOTAL_FRAMES } from "./r1_vogue/R1VogueComposition";
import { R1Video } from "./r1/R1Video";
import { R1_FPS, R1_TOTAL_FRAMES } from "./r1/r1TimelineData";
import { R1Cinematic } from "./r1c/R1Cinematic";
import { R1C_FPS, R1C_TOTAL_FRAMES } from "./r1c/r1cTimelineData";
import { R2Reel } from "./r2/R2Reel";
import { R2_FPS, R2_TOTAL_FRAMES } from "./r2/r2TimelineData";
import { R3Reel } from "./r3/R3Reel";
import { R3_FPS, R3_TOTAL_FRAMES } from "./r3/r3TimelineData";
import { FPS, TOTAL_DURATION_FRAMES } from "./timelineData";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="CaptionsAiReel"
        component={CaptionsAiReel}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="R1Video"
        component={R1Video}
        durationInFrames={R1_TOTAL_FRAMES}
        fps={R1_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="R2Reel"
        component={R2Reel}
        durationInFrames={R2_TOTAL_FRAMES}
        fps={R2_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="R3Reel"
        component={R3Reel}
        durationInFrames={R3_TOTAL_FRAMES}
        fps={R3_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="R1Cinematic"
        component={R1Cinematic}
        durationInFrames={R1C_TOTAL_FRAMES}
        fps={R1C_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="R1Fresh"
        component={R1FreshComposition}
        durationInFrames={R1_FRESH_TOTAL_FRAMES}
        fps={R1_FRESH_FPS}
        width={1080}
        height={1920}
      />
      <Composition
        id="R1Vogue"
        component={R1VogueComposition}
        durationInFrames={R1_VOGUE_TOTAL_FRAMES}
        fps={R1_VOGUE_FPS}
        width={1080}
        height={1920}
      />
    </>
  );
};
