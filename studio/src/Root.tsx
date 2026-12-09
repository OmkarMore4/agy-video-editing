import { Composition } from "remotion";
import { CaptionsAiReel } from "./CaptionsAiReel";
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
    </>
  );
};
