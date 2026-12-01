import { Composition } from "remotion";
import { JetaArsip } from "./JetaArsip";

export const RemotionRoot = () => {
  return (
    <Composition
      id="JetaArsip"
      component={JetaArsip}
      durationInFrames={240}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
