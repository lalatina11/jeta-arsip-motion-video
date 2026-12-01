import { AbsoluteFill } from "remotion";

type BackgroundProps = {
  variant?: "plain" | "grid";
};

const GRID_SIZE = 80;

export const Background = ({ variant = "plain" }: BackgroundProps) => {
  return (
    <AbsoluteFill className="bg-background">
      {variant === "grid" ? (
        <AbsoluteFill
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
            backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px`,
            maskImage:
              "radial-gradient(ellipse at center, black 10%, transparent 70%)",
            WebkitMaskImage:
              "radial-gradient(ellipse at center, black 10%, transparent 70%)",
          }}
          className="opacity-50"
        />
      ) : null}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 4%, color-mix(in oklab, var(--primary) 24%, transparent) 0%, transparent 52%), radial-gradient(ellipse at 50% 100%, color-mix(in oklab, var(--primary) 10%, transparent) 0%, transparent 45%)",
        }}
      />
    </AbsoluteFill>
  );
};
