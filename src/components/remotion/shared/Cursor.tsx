import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { clamp } from "./animations";

type CursorProps = {
  x: number;
  y: number;
  clickFrames?: number[];
  scale?: number;
};

export const Cursor = ({ x, y, clickFrames = [], scale = 1 }: CursorProps) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lastClick = clickFrames
    .filter((clickFrame) => frame >= clickFrame)
    .sort((a, b) => b - a)[0];

  const press =
    lastClick === undefined
      ? 0
      : spring({
          frame: frame - lastClick,
          fps,
          config: { damping: 12, stiffness: 320, mass: 0.4 },
          durationInFrames: 10,
        });

  const ripple =
    lastClick === undefined
      ? 0
      : interpolate(frame, [lastClick, lastClick + 18], [0, 1], clamp);

  return (
    <div
      className="pointer-events-none absolute z-50"
      style={{
        left: x,
        top: y,
        transform: `translate(-7px, -4px) scale(${scale})`,
      }}
    >
      {ripple > 0 && ripple < 1 ? (
        <span
          className="absolute rounded-full border-2 border-primary"
          style={{
            left: -34,
            top: -34,
            width: 68,
            height: 68,
            opacity: 1 - ripple,
            transform: `scale(${0.35 + ripple * 1.1})`,
          }}
        />
      ) : null}
      <svg
        width={36}
        height={40}
        viewBox="0 0 36 40"
        style={{
          transform: `scale(${1 - press * 0.14})`,
          transformOrigin: "top left",
          filter: "drop-shadow(0 4px 6px rgba(0, 0, 0, 0.3))",
        }}
      >
        <path
          d="M4 3 L4 30 L12 22 L17 35 L23 33 L18 20 L28 20 Z"
          fill="#111111"
          stroke="white"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
