import { Composition } from "remotion";
import { JetaArsip } from "./JetaArsip";
import { TOTAL_DURATION } from "./timeline";

export const RemotionRoot = () => {
  return (
    <Composition
      id="JetaArsip"
      component={JetaArsip}
      durationInFrames={TOTAL_DURATION}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
