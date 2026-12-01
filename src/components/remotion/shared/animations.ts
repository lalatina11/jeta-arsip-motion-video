import {
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

export const useEnter = (delay = 0, damping = 200) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return spring({
    frame: frame - delay,
    fps,
    config: { damping, mass: 0.7, stiffness: 120 },
  });
};

export const useSceneOpacity = (inFrames = 16, outFrames = 16) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  return interpolate(
    frame,
    [0, inFrames, durationInFrames - outFrames, durationInFrames],
    [0, 1, 1, 0],
    clamp,
  );
};

export const fadeUp = (progress: number, distance = 32) => ({
  opacity: progress,
  transform: `translateY(${(1 - progress) * distance}px)`,
});

export type CursorKeyframe = {
  at: number;
  x: number;
  y: number;
};

export const useCursorPath = (points: CursorKeyframe[]) => {
  const frame = useCurrentFrame();

  const x = interpolate(
    frame,
    points.map((point) => point.at),
    points.map((point) => point.x),
    clamp,
  );
  const y = interpolate(
    frame,
    points.map((point) => point.at),
    points.map((point) => point.y),
    clamp,
  );

  return { x, y };
};
